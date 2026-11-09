# tools/ — dev utilities (not shipped)

These are developer-machine scripts for maintaining the data in `data/world.js`.
They are **not** part of the deployed static site and require Python 3 +
`requests` + `beautifulsoup4` (`pip install requests beautifulsoup4`).

## `verify_ground_truth.py`

A non-LLM cross-check of `data/world.js` against two independent ground-truth
sources:

| Source | Gives us | URL |
| --- | --- | --- |
| 極限攻略 wiki | region **adjacency** (`隣接地域`), the **map listing** per continent, a **version hint** | `https://xn--10-yg4a1a3kyh.jp/dq10_map.html` |
| dqx-translation-project `glossary.csv` | **English names** (JP→EN, GOSPEL) | [glossary.csv](https://github.com/dqx-translation-project/dqx-custom-translations/blob/main/csv/glossary.csv) |

Adjacency is matched by **canonical Japanese name** (which is what `world.js`
keys on); neighbours on the wiki are resolved by URL, not link text. English
names are matched by exact `name_jp` lookup in the glossary.

The wiki has no explicit version field, so `wiki_version_hint` is derived from
the continent index a zone is listed under plus version-prefixed zone URLs
(`dq10_map_v3_01.html` → Ver.3). It is reported as a **hint to check, never as
proof** — version flags are leads, not corrections.

### Usage

```bash
python3 tools/verify_ground_truth.py                  # scrape (cached) + verify
python3 tools/verify_ground_truth.py --force-glossary # re-pull glossary (new-version day, e.g. v8)
python3 tools/verify_ground_truth.py --force-wiki      # re-pull all wiki pages
python3 tools/verify_ground_truth.py --force           # re-pull everything
python3 tools/verify_ground_truth.py --no-crawl        # offline: cached pages only
```

Pages are cached under `tools/.cache/` so re-runs are instant and kind to the
wiki. The glossary is expected to churn around new-version releases — use
`--force-glossary` to refresh it.

### Output

* `tools/ground-truth-report.md` — human-readable discrepancy report, grouped:
  * **A1/A2** map coverage (world nodes with no wiki zone / wiki zones with no node)
  * **A4** location evidence from supplemental sources for places outside the
    wiki map inputs
  * **B1/B2** adjacency (unsupported walks / missing connections). The check
    matches fields and named stops that share a map. It checks the actual travel
    type for reviewed ferry and portal crossings. **B3** lists walks with a
    missing map match and no supplemental source.
  * **C1/C2** English names (mismatches vs glossary / names absent from glossary)
  * **D1** version-hint flags (approximate)
  * **E1/E2** story steps from map pages and reviewed walkthroughs, with a flag
    when the graph allows access earlier than the cited step
* `tools/ground-truth-report.json` — machine-readable scrape + diff (the raw
  ground truth: every scraped zone, the full adjacency map, and the diff).

Each finding is a **lead to review by hand**, not an automatic edit — the tool
never writes to `world.js`.

The [adjacency audit](../research/world-map.md#adjacency-audit) records the
decisions and sources for the 17 walking links, 54 candidate connections, and
14 walks that previously lacked a map match.

### Known limitations

* **Shared wiki pages.** `SHARED_MAP_PAGES` records reviewed cases such as
  `入り江の集落` and `ギルザッド地方`. Additional shared pages can appear in A1.
* **`wiki_version_hint` is a hint.** The wiki has no version field. The most
  useful signal it produces is a base-continent zone whose page URL is
  version-prefixed (`…_v3_…`), i.e. content *added to an old continent by an
  expansion* — a strong lead that a `v1` tag in world.js is wrong, but confirm
  before changing.
* **A2 is large by design.** world.js models expansion worlds at region
  granularity, so most expansion sub-zones legitimately have no node.
