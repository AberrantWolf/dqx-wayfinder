#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
verify_ground_truth.py — non-LLM ground-truth check for data/world.js.

Two independent ground-truth sources are scraped/cached and then diffed against
the hand-built travel graph in data/world.js:

  1. ADJACENCY + MAP LISTING + VERSION HINT  ── 極限攻略 (xn--10-yg4a1a3kyh.jp)
     The best-structured DQX wiki for this purpose. Each continent has an index
     page (dq10_map_<X>.html) that lists every map grouped into フィールド /
     ダンジョン / 町, and every per-zone page carries a「隣接地域」(adjacent
     regions) row that enumerates its neighbours as hyperlinks. Neighbours are
     resolved by URL (not by link text — the visible text sometimes differs from
     the canonical zone name, e.g. 獅子門の集落・北 → o5 = 獅子門).

     The wiki has no explicit version field, but its own organisation is a strong
     signal: which continent index a zone is listed under, plus version-prefixed
     URLs (dq10_map_v3_*, _v6_*, …). We emit this as `wiki_version_hint` and treat
     it as a HINT, never as gospel — a ground-truth tool should under-claim rather
     than assert a version it cannot prove.

  2. ENGLISH NAMES  ── DQXClarity / dqx-translation-project glossary.csv (GOSPEL)
     https://raw.githubusercontent.com/dqx-translation-project/dqx-custom-translations/main/csv/glossary.csv
     Exact-match JP→EN. Cached locally; pass --force-glossary to re-pull (it is
     expected to churn around new-version releases, e.g. v8).

Everything is cached under <cache-dir> (default tools/.cache) so re-runs are
instant and kind to the wiki. Use --force-wiki / --force-glossary / --force to
bypass the cache.

Outputs:
  * <out>.md   — human-readable discrepancy report (default tools/ground-truth-report.md)
  * <out>.json — machine-readable scrape + diff (the raw ground truth)

Dev utility only — NOT part of the deployed static app. Requires `requests` and
`beautifulsoup4` (dev machine has both).

Usage:
  python3 tools/verify_ground_truth.py                 # scrape (cached) + verify
  python3 tools/verify_ground_truth.py --force-glossary # re-pull glossary (e.g. v8 day)
  python3 tools/verify_ground_truth.py --force          # re-pull everything
  python3 tools/verify_ground_truth.py --no-crawl       # use only cached pages
"""

import argparse
import csv
import json
import os
import re
import sys
import time
import unicodedata
import urllib.parse
from collections import defaultdict

try:
    import requests
    from bs4 import BeautifulSoup
except ImportError as exc:  # pragma: no cover
    sys.exit("Missing dependency (%s). Install with: pip install requests beautifulsoup4" % exc)

# --------------------------------------------------------------------------- #
# Configuration                                                               #
# --------------------------------------------------------------------------- #

WIKI_BASE = "https://xn--10-yg4a1a3kyh.jp/"          # 極限攻略 (punycode for ドラクエ10…)
GLOSSARY_URL = (
    "https://raw.githubusercontent.com/dqx-translation-project/"
    "dqx-custom-translations/main/csv/glossary.csv"
)

# Continent index pages on 極限攻略, mapped to the continent id used in world.js
# and the version we are CONFIDENT about. `None` version => expansion content
# whose version we will not assert (only hint at). Order matters for reporting.
#
#   index_url          continent_id (world.js)   confident base version
CONTINENT_INDEX = [
    ("dq10_map_o.html",     "ogreed",    "v1"),
    ("dq10_map_e.html",     "eltona",    "v1"),
    ("dq10_map_d.html",     "dwachakka", "v1"),
    ("dq10_map_p.html",     "pukland",   "v1"),
    ("dq10_map_w.html",     "wena",      "v1"),
    ("dq10_map_l.html",     "rendacia",  "v2"),   # レンダーシア
    ("dq10_map_tl.html",    "rendacia",  "v2"),   # 真レンダーシア (end of Ver.2)
    # --- expansion worlds: version intentionally left as a hint, not asserted ---
    ("dq10_map_n.html",     "nadragand", None),   # ナドラガンド
    ("dq10_map_old_o.html", "etene-past", None),  # 過去 / 古代エテーネ
    ("dq10_map_k.html",     "etene-past", None),  # キュルルと行く世界
    ("dq10_map_m.html",     "makai",     None),   # 魔界
    ("dq10_map_v6.html",    "forlion",   None),   # 天星郷フォーリオン
    ("dq10_map_v7.html",    "zenias",    None),   # 果ての大地ゼニアス
]

# Version-prefixed URL stems → version hint (the wiki's own naming convention for
# zones added by an expansion). Used only to enrich `wiki_version_hint`.
URL_VERSION_PREFIX = {
    "dq10_map_v3": "v3",
    "dq10_map_v4": "v4",
    "dq10_map_v5": "v5",
    "dq10_map_v6": "v6",
    "dq10_map_v7": "v7",
    "dq10_map_v8": "v8",
}

# Known JP spelling variants between the wiki and world.js. The whole point of the
# tool is to SURFACE such differences, so keep this list tiny and only add aliases
# that are confirmed to be the same place spelled differently (kana/okurigana),
# never genuinely different names. Maps world.js name_jp -> wiki name_jp.
JP_ALIASES = {
    # e.g. "ナグアの洞くつ": "ナグアの洞窟",  # uncomment once confirmed identical place
}

# world.js edge type that corresponds to physical「隣接地域」adjacency on the wiki.
# Only `walk` is true physical adjacency. Carriage (馬車) is a hub-jump service
# whose destinations are usually NOT adjacent, and boat/train/portal/travel_door
# are likewise travel services — none of them appear in a 隣接地域 list, so they
# are excluded from the adjacency diff (carriage edges are counted separately).
ADJACENCY_EDGE_TYPES = {"walk"}

# A ZONE page URL: a letter-prefix index plus a number (dq10_map_o6.html,
# dq10_map_z2.html) OR a version-prefixed expansion zone (dq10_map_v3_01.html).
# This deliberately EXCLUDES bare index/nav links (dq10_map_o.html, _v6.html,
# _old_o.html, _v8.html) so the site-wide navigation bar never pollutes results.
ZONE_LINK_RE = re.compile(r"dq10_map_(?:[a-z]+\d+|v\d+_\d+)\.html$")

# --------------------------------------------------------------------------- #
# HTTP + cache                                                                #
# --------------------------------------------------------------------------- #


class Fetcher:
    def __init__(self, cache_dir, delay=0.8, force=False, allow_network=True):
        self.cache_dir = cache_dir
        self.delay = delay
        self.force = force
        self.allow_network = allow_network
        self.session = requests.Session()
        self.session.headers.update({
            "User-Agent": "dqx-wayfinder ground-truth verifier (research, contact via repo)",
            "Accept-Language": "ja",
        })
        self._last_hit = 0.0
        os.makedirs(cache_dir, exist_ok=True)

    def _cache_path(self, key):
        safe = re.sub(r"[^\w.\-]", "_", key)
        return os.path.join(self.cache_dir, safe)

    def get(self, url, key=None, force=None):
        """Return text for `url`, using the on-disk cache when possible."""
        key = key or url
        force = self.force if force is None else force
        path = self._cache_path(key)
        if not force and os.path.exists(path):
            with open(path, encoding="utf-8") as fh:
                return fh.read(), True  # (text, from_cache)
        if not self.allow_network:
            if os.path.exists(path):
                with open(path, encoding="utf-8") as fh:
                    return fh.read(), True
            raise RuntimeError("--no-crawl set but no cache for %s" % url)
        # polite rate-limit
        wait = self.delay - (time.monotonic() - self._last_hit)
        if wait > 0:
            time.sleep(wait)
        resp = self.session.get(url, timeout=30)
        self._last_hit = time.monotonic()
        resp.raise_for_status()
        resp.encoding = resp.apparent_encoding or "utf-8"
        text = resp.text
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(text)
        return text, False

    def cache_age_days(self, key):
        path = self._cache_path(key)
        if not os.path.exists(path):
            return None
        return (time.time() - os.path.getmtime(path)) / 86400.0


# --------------------------------------------------------------------------- #
# Wiki scraping                                                               #
# --------------------------------------------------------------------------- #

CATEGORY_BY_HEADING = [
    ("フィールド", "field"),
    ("ダンジョン", "dungeon"),
    ("町", "town"),
]


def classify_heading(text):
    for needle, cat in CATEGORY_BY_HEADING:
        if needle in text:
            return cat
    return None


def url_version_hint(url):
    stem = url.rsplit("/", 1)[-1]
    for prefix, ver in URL_VERSION_PREFIX.items():
        if stem.startswith(prefix):
            return ver
    return None


def parse_index(html, index_url, continent_id, base_version):
    """Yield zone records {url, name_jp, category, continent, wiki_version_hint}.

    Base-continent indexes group maps under フィールド / ダンジョン / 町 headings,
    so we read links scoped to those headings (precise — no nav contamination).
    Expansion indexes (Nadragand, 魔界, フォーリオン, …) group by 領界 / other
    headings instead, so when no category heading is present we fall back to every
    ZONE_LINK on the page; category is then 'unknown' but the version-prefixed URL
    still pins the version.
    """
    soup = BeautifulSoup(html, "html.parser")

    def record(full, name, cat):
        return {
            "url": full,
            "name_jp": name,
            "category": cat,
            "continent": continent_id,
            "wiki_version_hint": url_version_hint(full) or base_version,
        }

    out = {}
    for heading in soup.find_all(["h2", "h3", "h4"]):
        cat = classify_heading(heading.get_text())
        if not cat:
            continue
        ul = heading.find_next("ul")
        if not ul:
            continue
        for a in ul.find_all("a", href=True):
            href = a["href"].strip()
            if not ZONE_LINK_RE.search(href):
                continue
            full = urllib.parse.urljoin(WIKI_BASE, href)
            name = a.get_text(strip=True)
            if name:
                out[full] = record(full, name, cat)

    if out:
        return out  # base-continent style: categorised, contamination-free

    # Expansion style: no フィールド/ダンジョン/町 headings — take all zone links.
    self_url = urllib.parse.urljoin(WIKI_BASE, index_url)
    for a in soup.find_all("a", href=True):
        href = a["href"].strip()
        if not ZONE_LINK_RE.search(href):
            continue
        full = urllib.parse.urljoin(WIKI_BASE, href)
        if full == self_url:
            continue
        name = a.get_text(strip=True)
        if name:
            out.setdefault(full, record(full, name, "unknown"))
    return out


def parse_zone_neighbors(html):
    """Return (neighbor_urls, neighbor_texts, first_route_text).

    Two page layouts exist on 極限攻略 and both must be handled:

    * TABLE layout (オーグリード, 魔界, フォーリオン …): a `<table class=table2>`
      with a `<td>隣接地域</td>` row whose sibling cell holds the neighbour links
      (and 初回 / メガルーラ access rows).
    * INLINE layout (エルトナ, ウェナ, ドワチャッカ, プクランド, レンダーシア,
      ゼニアス …): an `<h2>…への行き方／隣接地域</h2>` heading followed directly by
      the neighbour `<a>` links, terminated by the first `<br>` (no table).
    """
    soup = BeautifulSoup(html, "html.parser")
    neigh_urls, neigh_texts, first_route = [], [], None

    def add(href, text):
        href = href.strip()
        if ZONE_LINK_RE.search(href):
            neigh_urls.append(urllib.parse.urljoin(WIKI_BASE, href))
            neigh_texts.append(text)

    # --- TABLE layout ---
    for cell in soup.find_all(["td", "th"]):
        label = cell.get_text(strip=True)
        if label == "隣接地域":
            sib = cell.find_next_sibling(["td", "th"])
            if sib:
                for a in sib.find_all("a", href=True):
                    add(a["href"], a.get_text(strip=True))
        elif label == "初回" and first_route is None:
            sib = cell.find_next_sibling(["td", "th"])
            if sib:
                first_route = sib.get_text(" ", strip=True)

    # --- INLINE layout (only if the table layout found nothing) ---
    if not neigh_urls:
        heading = next((h for h in soup.find_all(["h2", "h3", "h4"])
                        if "隣接地域" in h.get_text()), None)
        if heading:
            for sib in heading.next_siblings:
                name = getattr(sib, "name", None)
                if name == "br":
                    break  # neighbours end at the first line break; prose follows
                if name == "a" and sib.get("href"):
                    add(sib["href"], sib.get_text(strip=True))

    return neigh_urls, neigh_texts, first_route


# Strip scripts/styles then tags, for prose scanning.
_SCRIPT_RE = re.compile(r"<(script|style)[^>]*>.*?</\1>", re.S)

# A story-gate clause: バージョンN.M followed by a "you (can) visit / progress to
# here" verb. Captures the minor version (the granular gate) and the verb so the
# report can quote the wiki. Deliberately conservative — only fires on the gating
# phrasings actually seen in the corpus, not bare version mentions or nav links.
STORY_GATE_RE = re.compile(
    r"バージョン\s*(\d+)\.(\d+)\s*(?:[^。、]{0,10})?"
    r"("
    r"のストーリーで(?:訪れ|来れ|行け|来る|行く)"
    r"|で行ける"
    r"|で訪れる"
    r"|まで(?:ストーリーを)?進める"
    r"|のストーリーを進める"
    r")"
)


def plain_text(html):
    html = _SCRIPT_RE.sub(" ", html)
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", html))


def extract_story_gate(html):
    """Return {major, minor, version, phrase} for the first story-gate clause in
    the page body, or None. `minor > 0` means intra-version story progress is
    required (e.g. you have Ver.4 but the zone needs the 4.2 story)."""
    t = plain_text(html)
    for m in STORY_GATE_RE.finditer(t):
        if "コチラ" in t[m.start():m.start() + 30]:
            continue  # spoiler/navigation link, not a gating statement
        major, minor = int(m.group(1)), int(m.group(2))
        phrase = ("バージョン%d.%d%s" % (major, minor, m.group(3)))
        return {"major": major, "minor": minor,
                "version": "%d.%d" % (major, minor), "phrase": phrase}
    return None


def crawl_wiki(fetcher, max_zones=None):
    """Crawl all continent indexes + their zone pages. Return (zones, adjacency)."""
    zones = {}            # url -> zone record
    for index_url, continent_id, base_version in CONTINENT_INDEX:
        full = urllib.parse.urljoin(WIKI_BASE, index_url)
        try:
            html, cached = fetcher.get(full)
        except Exception as exc:  # noqa: BLE001
            print("  ! index %s failed: %s" % (index_url, exc), file=sys.stderr)
            continue
        found = parse_index(html, full, continent_id, base_version)
        # First continent to list a zone wins its continent/version attribution.
        for url, rec in found.items():
            zones.setdefault(url, rec)
        print("  index %-22s %-10s %3d zones  %s"
              % (index_url, continent_id, len(found), "(cache)" if cached else "(net)"))

    zone_urls = list(zones)
    if max_zones:
        zone_urls = zone_urls[:max_zones]

    adjacency = defaultdict(set)   # url -> set(neighbour url)
    external = {}                  # url not in any index -> link text seen
    routes = {}                    # url -> first-time route text
    for i, url in enumerate(zone_urls, 1):
        try:
            html, cached = fetcher.get(url)
        except Exception as exc:  # noqa: BLE001
            print("  ! zone %s failed: %s" % (url, exc), file=sys.stderr)
            continue
        nurls, ntexts, first_route = parse_zone_neighbors(html)
        if first_route:
            routes[url] = first_route
        gate = extract_story_gate(html)
        if gate and url in zones:
            zones[url]["story_version"] = gate["version"]
            zones[url]["story_phrase"] = gate["phrase"]
        for nurl, ntext in zip(nurls, ntexts):
            adjacency[url].add(nurl)
            adjacency[nurl].add(url)  # treat 隣接地域 as undirected
            if nurl not in zones and nurl not in external:
                external[nurl] = ntext
        if i % 25 == 0 or i == len(zone_urls):
            print("  zones %d/%d %s" % (i, len(zone_urls), "(cache)" if cached else "(net)"))

    # Record external (sub-map) zones we saw only as neighbours, by link text.
    for url, text in external.items():
        zones.setdefault(url, {
            "url": url, "name_jp": text, "category": "external",
            "continent": None, "wiki_version_hint": url_version_hint(url),
        })

    for url in zones:
        zones[url]["first_route"] = routes.get(url)

    return zones, adjacency


# --------------------------------------------------------------------------- #
# Glossary (English-name ground truth)                                        #
# --------------------------------------------------------------------------- #


def load_glossary(fetcher, force=False):
    text, cached = fetcher.get(GLOSSARY_URL, key="glossary.csv", force=force)
    age = fetcher.cache_age_days("glossary.csv")
    rows = list(csv.reader(text.splitlines()))
    jp_to_en = {}
    dupes = 0
    start = 0
    if rows and rows[0] and rows[0][0].strip().lower() in ("ja", "jp", "japanese", "source"):
        start = 1  # skip header
    for row in rows[start:]:
        if len(row) < 2:
            continue
        jp, en = row[0].strip(), row[1].strip()
        if not jp:
            continue
        if jp in jp_to_en:
            dupes += 1
            continue  # first occurrence wins
        jp_to_en[jp] = en
    print("  glossary: %d entries (%d dup keys skipped) %s%s"
          % (len(jp_to_en), dupes, "(cache)" if cached else "(net)",
             "" if age is None else " age=%.1fd" % age))
    return jp_to_en


# --------------------------------------------------------------------------- #
# world.js parsing                                                            #
# --------------------------------------------------------------------------- #

# A quoted string in either ' or " form.
_QS = r"""(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")"""
_NODE_RE = re.compile(
    r"\bmkx?\(\s*" + _QS + r"\s*,\s*" + _QS + r"\s*,\s*" + _QS +
    r"\s*,\s*" + _QS + r"\s*,\s*" + _QS + r"\s*,\s*(?:" + _QS + r"|(null))"
)
_EDGE_RE = re.compile(
    r"\be\(\s*'([^']*)'\s*,\s*'([^']*)'\s*,\s*'([^']*)'([^\n]*)"
)


def _pick(*groups):
    for g in groups:
        if g is not None:
            return g
    return None


def parse_world_js(path):
    src = open(path, encoding="utf-8").read()
    nodes = {}      # id -> {id, name_en, name_jp, type, continent, version}
    for m in _NODE_RE.finditer(src):
        g = m.groups()
        nid = _pick(g[0], g[1])
        name_en = _pick(g[2], g[3])
        name_jp = _pick(g[4], g[5])
        typ = _pick(g[6], g[7])
        cont = _pick(g[8], g[9])
        ver = _pick(g[10], g[11])  # g[12] is the literal `null` marker
        nodes[nid] = {
            "id": nid, "name_en": name_en, "name_jp": name_jp,
            "type": typ, "continent": cont, "version": ver,
        }
    edges = []
    for m in _EDGE_RE.finditer(src):
        frm, to, typ, tail = m.groups()
        ver = None
        mv = re.search(r"version:\s*'([^']*)'", tail)
        if mv:
            ver = mv.group(1)
        bidir = "bidirectional: false" not in tail and "bidirectional:false" not in tail
        edges.append({"from": frm, "to": to, "type": typ,
                      "version": ver, "bidirectional": bidir})
    return nodes, edges


# --------------------------------------------------------------------------- #
# Verification / diff                                                         #
# --------------------------------------------------------------------------- #


def normalize_jp(s):
    """Canonicalise JP for tolerant matching: NFKC, drop spaces, unify the
    common 洞くつ / 洞窟 (hiragana vs kanji 'cave') spelling split that differs
    systematically between world.js and the wiki."""
    s = unicodedata.normalize("NFKC", s or "")
    s = s.replace("洞クツ", "洞窟").replace("洞くつ", "洞窟")
    return re.sub(r"\s+", "", s)


def build_jp_index(zones):
    """Return (by_jp, by_norm): exact and normalised JP -> zone (first wins)."""
    by_jp, by_norm = {}, {}
    for z in zones.values():
        by_jp.setdefault(z["name_jp"], z)
        by_norm.setdefault(normalize_jp(z["name_jp"]), z)
    return by_jp, by_norm


def match_world_to_wiki(nodes, wiki_by_jp, wiki_by_norm):
    """world node id -> (wiki zone, kind). kind: 'exact' | 'alias' | 'normalized'.
    Returns (matched, unmatched) where matched maps id -> {"zone", "kind"}."""
    matched, unmatched = {}, []
    for nid, n in nodes.items():
        jp = n["name_jp"]
        if jp in wiki_by_jp:
            matched[nid] = {"zone": wiki_by_jp[jp], "kind": "exact"}
        elif JP_ALIASES.get(jp) in wiki_by_jp:
            matched[nid] = {"zone": wiki_by_jp[JP_ALIASES[jp]], "kind": "alias"}
        elif normalize_jp(jp) in wiki_by_norm:
            matched[nid] = {"zone": wiki_by_norm[normalize_jp(jp)], "kind": "normalized"}
        else:
            unmatched.append(nid)
    return matched, unmatched


def verify(nodes, edges, zones, adjacency, glossary):
    wiki_by_jp, wiki_by_norm = build_jp_index(zones)
    matched, unmatched = match_world_to_wiki(nodes, wiki_by_jp, wiki_by_norm)

    def zone_of(nid):
        return matched[nid]["zone"]

    # url -> set(url) adjacency is keyed by wiki url; build name_jp pair set.
    wiki_pairs = set()
    url_to_jp = {u: z["name_jp"] for u, z in zones.items()}
    for u, neighbours in adjacency.items():
        for v in neighbours:
            a, b = url_to_jp.get(u), url_to_jp.get(v)
            if a and b:
                wiki_pairs.add(frozenset((a, b)))

    # ---- A. map coverage --------------------------------------------------- #
    world_jp = {n["name_jp"] for n in nodes.values()}
    world_norm = {normalize_jp(n["name_jp"]) for n in nodes.values()}
    # only compare wiki zones that are real index zones (skip 'external' subs)
    indexed = {z["name_jp"]: z for z in zones.values() if z["category"] != "external"}
    unmatched_set = set(unmatched)
    nodes_without_wiki = sorted(
        (n["id"], n["name_jp"], n["continent"], n["version"])
        for nid, n in nodes.items() if nid in unmatched_set
    )
    wiki_without_node = sorted(
        (jp, z["continent"], z["url"])
        for jp, z in indexed.items()
        if jp not in world_jp and normalize_jp(jp) not in world_norm
    )

    # nodes that only matched via normalisation/alias — same place, JP spelling
    # differs between world.js and the wiki. A finding, not an error.
    spelling_diffs = sorted(
        (nid, nodes[nid]["name_jp"], zone_of(nid)["name_jp"], zone_of(nid)["url"])
        for nid, m in matched.items() if m["kind"] != "exact"
    )

    # ---- B. adjacency (walk only) ------------------------------------------ #
    world_pairs = {}   # frozenset(jpA,jpB) -> edge meta
    unverifiable = 0
    carriage_excluded = 0
    for ed in edges:
        if ed["type"] == "carriage":
            carriage_excluded += 1
            continue
        if ed["type"] not in ADJACENCY_EDGE_TYPES:
            continue
        na, nb = nodes.get(ed["from"]), nodes.get(ed["to"])
        if not na or not nb:
            continue
        if ed["from"] not in matched or ed["to"] not in matched:
            unverifiable += 1
            continue
        # compare using the wiki's own name for each endpoint
        ja = zone_of(ed["from"])["name_jp"]
        jb = zone_of(ed["to"])["name_jp"]
        world_pairs[frozenset((ja, jb))] = ed

    edges_unsupported = sorted(
        tuple(sorted(pair)) for pair in world_pairs
        if pair not in wiki_pairs and len(pair) == 2
    )

    # wiki adjacencies between two zones that BOTH map to a world node but have
    # no world.js walk edge — candidate missing edges.
    jp_to_node = {}
    for nid in matched:
        jp_to_node.setdefault(zone_of(nid)["name_jp"], nid)
    missing_edges = []
    for pair in wiki_pairs:
        if len(pair) != 2:
            continue
        a, b = tuple(pair)
        if a in jp_to_node and b in jp_to_node and pair not in world_pairs:
            missing_edges.append(tuple(sorted((a, b))))
    missing_edges = sorted(set(missing_edges))

    # ---- C. english names -------------------------------------------------- #
    name_mismatches, name_missing = [], []
    for n in nodes.values():
        jp = n["name_jp"]
        gold = glossary.get(jp)
        if gold is None:
            name_missing.append((n["id"], jp, n["name_en"]))
        elif gold.strip() != (n["name_en"] or "").strip():
            name_mismatches.append((n["id"], jp, n["name_en"], gold))
    name_mismatches.sort()
    name_missing.sort()

    # ---- D. version hint --------------------------------------------------- #
    version_flags = []
    for nid, m in matched.items():
        z = m["zone"]
        hint = z.get("wiki_version_hint")
        n = nodes[nid]
        if hint and n["version"] and hint != n["version"]:
            version_flags.append((nid, n["name_jp"], n["version"], hint, z["continent"]))
    version_flags.sort()

    # ---- E. story-progress gate (minor version from wiki body) ------------- #
    def vmajor(v):
        mm = re.match(r"v(\d+)", v or "")
        return int(mm.group(1)) if mm else None

    story_have = []     # every matched node that carries a wiki story_version
    story_flags = []    # the actionable subset
    for nid, m in matched.items():
        z = m["zone"]
        sv = z.get("story_version")
        if not sv:
            continue
        smaj, smin = (int(x) for x in sv.split("."))
        n = nodes[nid]
        nmaj = vmajor(n["version"])
        story_have.append((nid, n["name_jp"], n["version"], sv, z.get("story_phrase")))
        if nmaj is None:
            kind = "node has no version but wiki story-gates it"
        elif smaj > nmaj:
            kind = "wiki requires a HIGHER major version (world.js under-gates)"
        elif smaj == nmaj and smin > 0:
            kind = "intra-version story gate (need the %s story, not just Ver.%d)" % (sv, nmaj)
        else:
            continue  # major version already covers it (minor 0, or world over-gates)
        story_flags.append((nid, n["name_jp"], n["version"], sv, kind, z.get("story_phrase")))
    story_have.sort()
    story_flags.sort()

    return {
        "counts": {
            "world_nodes": len(nodes),
            "world_edges": len(edges),
            "wiki_zones_indexed": len(indexed),
            "wiki_zones_total": len(zones),
            "wiki_adjacency_pairs": len(wiki_pairs),
            "matched_nodes": len(matched),
            "matched_via_spelling_normalization": len(spelling_diffs),
            "unmatched_nodes": len(unmatched),
            "glossary_entries": len(glossary),
            "walk_edges_unverifiable": unverifiable,
            "carriage_edges_excluded": carriage_excluded,
            "nodes_with_wiki_story_version": len(story_have),
            "story_progress_flags": len(story_flags),
        },
        "nodes_without_wiki": nodes_without_wiki,
        "wiki_without_node": wiki_without_node,
        "jp_spelling_differences": spelling_diffs,
        "edges_unsupported_by_wiki": edges_unsupported,
        "wiki_adjacencies_missing_from_world": missing_edges,
        "english_name_mismatches": name_mismatches,
        "english_name_missing_from_glossary": name_missing,
        "version_hint_flags": version_flags,
        "story_progress_flags": story_flags,
        "nodes_with_story_version": story_have,
    }


# --------------------------------------------------------------------------- #
# Reporting                                                                   #
# --------------------------------------------------------------------------- #


def write_report(report, zones, out_md):
    c = report["counts"]
    L = []
    w = L.append
    w("# DQX Wayfinder — ground-truth verification report\n")
    w("Generated by `tools/verify_ground_truth.py`. Sources: 極限攻略 wiki "
      "(adjacency / map listing / version hint) and the dqx-translation-project "
      "glossary.csv (English names, GOSPEL).\n")
    w("## Summary\n")
    w("| metric | value |")
    w("| --- | ---: |")
    for k, v in c.items():
        w("| %s | %s |" % (k.replace("_", " "), v))
    w("")
    w("> Version comparison is a **hint only** — the wiki has no explicit version "
      "field, so `wiki_version_hint` is derived from continent grouping + "
      "version-prefixed URLs. Treat flags as leads to check, not proof.\n")

    def section(title, note, rows, fmt):
        w("## %s — %d\n" % (title, len(rows)))
        if note:
            w(note + "\n")
        if not rows:
            w("_none_\n")
            return
        for r in rows:
            w("- " + fmt(r))
        w("")

    section(
        "A1. world.js nodes with NO matching wiki zone",
        "Node `name_jp` not found on the wiki (spelling variant, fan-named, or "
        "wiki gap). Each blocks adjacency verification for its edges.",
        report["nodes_without_wiki"],
        lambda r: "`%s` — %s (%s / %s)" % (r[0], r[1], r[2], r[3]),
    )
    section(
        "A2. wiki zones with NO matching world.js node",
        "Indexed wiki maps absent from world.js — candidate missing nodes.",
        report["wiki_without_node"],
        lambda r: "%s (%s) — %s" % (r[0], r[1], r[2]),
    )
    section(
        "A3. JP spelling differs between world.js and wiki",
        "Same place, matched via normalisation/alias (e.g. 洞くつ vs 洞窟). Decide "
        "which spelling is canonical; not a missing zone.",
        report["jp_spelling_differences"],
        lambda r: "`%s` world=%s wiki=%s — %s" % (r[0], r[1], r[2], r[3]),
    )
    section(
        "B1. world.js walk edges NOT supported by wiki 隣接地域",
        "Both endpoints matched to the wiki, but the wiki does not list them as "
        "adjacent. Suspicious walk edges — verify or remove. (Carriage/boat/train "
        "edges are excluded — they are travel services, not physical adjacency.)",
        report["edges_unsupported_by_wiki"],
        lambda r: "%s ↔ %s" % (r[0], r[1]),
    )
    section(
        "B2. wiki adjacencies MISSING from world.js",
        "Wiki lists these as adjacent and both zones exist as world.js nodes, but "
        "there is no walk/carriage edge — candidate missing edges.",
        report["wiki_adjacencies_missing_from_world"],
        lambda r: "%s ↔ %s" % (r[0], r[1]),
    )
    section(
        "C1. English-name mismatches vs glossary (GOSPEL)",
        "world.js `name_en` differs from glossary exact-match on `name_jp`.",
        report["english_name_mismatches"],
        lambda r: "`%s` %s — world=%r glossary=%r" % (r[0], r[1], r[2], r[3]),
    )
    section(
        "C2. nodes whose name_jp is absent from glossary",
        "No JP→EN ground truth (obscure zone, or JP spelling differs from glossary "
        "key). English name is unverifiable for these.",
        report["english_name_missing_from_glossary"],
        lambda r: "`%s` %s — world=%r" % (r[0], r[1], r[2]),
    )
    section(
        "D1. version-hint flags",
        "world.js version disagrees with the wiki hint. APPROXIMATE — confirm "
        "manually before changing anything.",
        report["version_hint_flags"],
        lambda r: "`%s` %s — world=%s hint=%s (%s)" % (r[0], r[1], r[2], r[3], r[4]),
    )
    section(
        "E1. story-progress gates (minor version from wiki body)",
        "The wiki body cites a specific バージョンN.M story step to reach this zone. "
        "Our model gates by MAJOR version only, so a player who just unlocked Ver.N "
        "may not actually be able to get here yet. The wiki has no quest IDs, so this "
        "minor version + phrase is the most precise gate available.",
        report["story_progress_flags"],
        lambda r: "`%s` %s — world=%s, wiki story=%s → %s  〔%s〕"
                  % (r[0], r[1], r[2], r[3], r[4], r[5]),
    )
    section(
        "E2. all nodes with a wiki story-version (reference)",
        "Every matched node whose wiki page states a バージョンN.M story step "
        "(includes the E1 subset). Useful as raw data for a 'story requirement' note.",
        report["nodes_with_story_version"],
        lambda r: "`%s` %s — world=%s, wiki story=%s  〔%s〕"
                  % (r[0], r[1], r[2], r[3], r[4]),
    )

    with open(out_md, "w", encoding="utf-8") as fh:
        fh.write("\n".join(L))
    print("\nWrote %s" % out_md)


# --------------------------------------------------------------------------- #
# Main                                                                        #
# --------------------------------------------------------------------------- #


def main():
    here = os.path.dirname(os.path.abspath(__file__))
    root = os.path.dirname(here)
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--world", default=os.path.join(root, "data", "world.js"))
    ap.add_argument("--cache-dir", default=os.path.join(here, ".cache"))
    ap.add_argument("--out", default=os.path.join(here, "ground-truth-report.md"),
                    help="markdown report path; a .json sibling is also written")
    ap.add_argument("--delay", type=float, default=0.8, help="polite delay between wiki hits (s)")
    ap.add_argument("--max-zones", type=int, default=None, help="cap zone pages (debug)")
    ap.add_argument("--force-wiki", action="store_true", help="re-fetch wiki pages")
    ap.add_argument("--force-glossary", action="store_true",
                    help="re-fetch glossary.csv (use on a new-version release day)")
    ap.add_argument("--force", action="store_true", help="re-fetch everything")
    ap.add_argument("--no-crawl", action="store_true", help="use only cached pages, no network")
    args = ap.parse_args()

    force_wiki = args.force or args.force_wiki
    force_gloss = args.force or args.force_glossary

    print("Parsing %s ..." % args.world)
    nodes, edges = parse_world_js(args.world)
    print("  %d nodes, %d edges" % (len(nodes), len(edges)))

    wiki_fetch = Fetcher(os.path.join(args.cache_dir, "wiki"), delay=args.delay,
                         force=force_wiki, allow_network=not args.no_crawl)
    gloss_fetch = Fetcher(args.cache_dir, delay=args.delay,
                          force=force_gloss, allow_network=not args.no_crawl)

    print("Loading glossary ...")
    glossary = load_glossary(gloss_fetch, force=force_gloss)

    print("Crawling 極限攻略 ...")
    zones, adjacency = crawl_wiki(wiki_fetch, max_zones=args.max_zones)
    print("  %d zones total, adjacency over %d zones" % (len(zones), len(adjacency)))

    print("Verifying ...")
    report = verify(nodes, edges, zones, adjacency, glossary)

    out_json = os.path.splitext(args.out)[0] + ".json"
    with open(out_json, "w", encoding="utf-8") as fh:
        json.dump({
            "report": report,
            "wiki_zones": list(zones.values()),
            "wiki_adjacency": {u: sorted(vs) for u, vs in adjacency.items()},
        }, fh, ensure_ascii=False, indent=2)
    print("Wrote %s" % out_json)

    write_report(report, zones, args.out)

    c = report["counts"]
    print("\n== headline ==")
    print("  unmatched world nodes:        %d" % c["unmatched_nodes"])
    print("  edges unsupported by wiki:    %d" % len(report["edges_unsupported_by_wiki"]))
    print("  wiki adjacencies missing:     %d" % len(report["wiki_adjacencies_missing_from_world"]))
    print("  english-name mismatches:      %d" % len(report["english_name_mismatches"]))
    print("  version-hint flags:           %d" % len(report["version_hint_flags"]))


if __name__ == "__main__":
    main()
