# DQX Travel-Feature Gating: "Introduced in" vs "Required story"

**Date:** 2026-06-21
**Question:** For each travel feature, can a player who has only **cleared the Version 1 main story** (but runs the current Ver.7 client) obtain/use it? Or does it genuinely require completing a **later version's MAIN STORY**?

**Core modeling correction this confirms:** The patch that *introduced* a travel feature is NOT the same as the story progress *required* to use it. Most "Ver.2/3/5" travel conveniences live in Ver.1-accessible places or are unlocked by side quests / are global UI, so a Ver.1-story player on the modern client has them.

---

## Summary table

| Feature | Available to V1-story player? | Real gate | Source | Confidence |
|---|---|---|---|---|
| **バシッ娘 (Bashikko / Basiluura-ya)** — バンリィ@港町レンドア南, ランリィ@メギストリスの都 | **YES** | **No story prerequisite.** Usable simply by reaching the town. Both towns are Ver.1-reachable (see rows 2 & below). NPC was *added* Ver.2.3/3.1 but lives in a Ver.1 place. | [大辞典: バシルーラ屋](https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E3%83%90%E3%82%B7%E3%83%AB%E3%83%BC%E3%83%A9%E5%B1%8B%E3%80%91) | High |
| **港町レンドア (Port Lendor)** | **YES** | Ver.1 launch hub. Reach by railway after **1 key emblem** (clear the town after your home village) — very early Ver.1, NOT Ver.2 story. | [極限攻略 station search](https://xn--10-yg4a1a3kyh.jp/dq10_map_l1.html); [station list](https://dragon-quest.jp/ten/system/station.php) | High |
| **娯楽島ラッカラン (Rakkaran casino island)** | **YES** | Same as Lendor: a Ver.1.0 railway destination (Rendacia line). Reachable with 1 key emblem, not gated by Ver.2 story. | [station list](https://dragon-quest.jp/ten/system/station.php); [大辞典: ラッカラン](https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E5%A8%AF%E6%A5%BD%E5%B3%B6%E3%83%A9%E3%83%83%E3%82%AB%E3%83%A9%E3%83%B3%E3%80%91) | High |
| **メガルーラストーン (Mega Zoomstone) — item via Quest 447** | **NO** | **Requires Ver.2.1 story** — quest 447 is received at 真グランゼドーラ王国, unreachable until Ver.2.1. (Plus ≥6 Zoomstones.) Destination MENU keeps expanding with later progress, but the *item itself* needs Ver.2.1. | [IKE: Quest 447](https://dq10.i-k-e.net/quest/func/ruler/q447); [極限攻略](https://xn--10-yg4a1a3kyh.jp/dq10_quest_ver3.5_02.html) | High |
| **コンテンツガイド (Content Guide warp)** | **YES** | Global UI menu (さくせん→遊び方ガイド), all players. Per-content warp only needs you to *meet that content's join conditions* + own/install that version. Not main-story-gated. | [大辞典: コンテンツガイド](https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E3%82%B3%E3%83%B3%E3%83%86%E3%83%B3%E3%83%84%E3%82%AC%E3%82%A4%E3%83%89%E3%80%91); [IKE](https://dq10.i-k-e.net/guide/contents) | High |
| **大陸間鉄道 (Intercontinental Railway) pass** | **YES** | Obtained very early Ver.1: clear the town after your home village → first **key emblem** unlocks the pass/railway. (Grandzedora-area stations need a later emblem, but the railway itself is Ver.1.) | [大辞典: 大陸間鉄道](https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E5%A4%A7%E9%99%B8%E9%96%93%E9%89%84%E9%81%93%E3%80%91); [極限攻略](https://xn--10-yg4a1a3kyh.jp/dq10_map_l1.html) | High |
| **ドルボード (Dolboard)** | **YES** | Ver.1.4 feature. Free **rental** from 乗り物係 in starter-race villages; own board via quest「ライドオン ドルボード！」(needs 一人前の証, an early Ver.1 milestone). Not gated beyond that early quest. | [極限攻略: Ver.1.4 quest](https://xn--10-yg4a1a3kyh.jp/dq10_quest_ver1.4_3.html); [広場プレイガイド](https://hiroba.dqx.jp/sc/public/playguide/guide_4_27/) | High |

---

## Detail per feature

### 1. バシッ娘 (Bashikko) — the KEY question
- **Verdict: available to Ver.1-story players. The real player's report is CORRECT.**
- 大辞典 (バシルーラ屋) states **no story prerequisite** for バンリィ or ランリィ — you can use them "each time you reach those towns" (受注場所に着くたび利用可).
- バンリィ lives at **港町レンドア南** (a Ver.1 railway hub) and ランリィ at **メギストリスの都** (a Ver.1 Pukland capital, reachable on foot or by railway from Glen, etc.). Both towns are Ver.1-reachable, so the NPC is reachable.
- The Bashikko's free unlimited destinations are exactly the **Ver.1 world**: the five continents + 港町レンドア + 娯楽島ラッカラン. Beyond-Ver.1 destinations share a 3/day cap until story unlocks them (e.g. 破魂の審判 = Ver.2 makes Rendershia unlimited). So a Ver.1 player gets full free Bashikko coverage of all Ver.1 areas.
- Note: the NPC was *introduced* later (バンリィ Ver.2.3後期, ランリィ Ver.3.1後期, ルンリィ Ver.4.1) — a textbook case of "added in a later patch but usable by a Ver.1-story player on the modern client." Only ルンリィ (新エテーネの村) needs a quest first.

### 2. 港町レンドア & 娯楽島ラッカラン
- **Verdict: both available to Ver.1-story players — tag as Ver.1 nodes, NOT Ver.2.**
- Both are original Ver.1.0 railway destinations on the Rendacia line. Port Lendor is the base-game central hub (bank, auction house, magic labyrinth entrance); Rakkaran is the casino island opposite Lendor on the loop.
- Reachable by railway once you hold **one key emblem** = "clear the town after your home village," a very early Ver.1 step. (Source explicitly: you cannot ride the railway from the literal start of Ver.1.0, but a Ver.1-*story-cleared* player is far past that.)
- The confusion likely came from the **Ver.2.0 story** also routing you through Port Lendor (スギム/クレイン at レンドア南) to set sail for Rendershia — but that's the story *using* an already-existing Ver.1 location, not the location being Ver.2-gated.

### 3. メガルーラストーン (item)
- **Verdict: requires Ver.2 story (specifically Ver.2.1). NOT obtainable by a Ver.1-only player.**
- Quest 447「当選！メガルーラストーン」is received from リンクス at the inn in **真グランゼドーラ王国**, which only opens after Ver.2.1 main story. IKE page carries the explicit note: 「Ver2.1ストーリーまで進めてないと、受注場所に行けない」.
- Also needs ≥6 ordinary Zoomstones. The stone's destination *menu* keeps growing with later progress, but the **item acquisition gate is Ver.2.1**, not Ver.3.

### 4. コンテンツガイド
- **Verdict: available to ALL players, including Ver.1.**
- Global UI (Ver.5.3) under さくせん→遊び方ガイド, shortcut-assignable. The per-content "move near this content" warp only requires you to **satisfy that content's own participation conditions** and own+install the relevant version. It is not main-story-gated; a Ver.1 player has the menu and can warp to anything they personally qualify for.

### 5. 大陸間鉄道 pass
- **Verdict: available to Ver.1-story players.** Obtained alongside the **first key emblem** (clear the town after your home village) — early Ver.1. Grandzedora-Kingdom stations need a later emblem, but the pass and the Ver.1 station network are all Ver.1.

### 6. ドルボード
- **Verdict: available to Ver.1-story players; not story-gated beyond the early quest/rental.**
- Ver.1.4 feature. Free rental from 乗り物係 in the starter-race villages (ランガーオ/レーン/プクレット/ツスクル/アグラニ) until you own one. Own board via 「ライドオン ドルボード！」(メンメ@岳都ガタラ), requiring 一人前の証 — an early Ver.1 milestone, long before Ver.1 story clear.

---

## Modeling guidance for the tool
- Do **NOT** tag a node/feature by its introduction patch. Tag by **actual reachability/story gate**.
- Ver.1-story-cleared player on modern client effectively has: full railway (all Ver.1 stations incl. Lendor & Rakkaran), Bashikko free over all Ver.1 areas, Dolboard, Content Guide, Zoomstones — everything **except** features whose acquisition sits behind a later main story (e.g. Mega Zoomstone @ Ver.2.1, Nadragand/Rendershia free travel @ Ver.2+).
- Suggested gate field values: `v1_story_cleared` (Lendor, Rakkaran, railway, Bashikko, Dolboard, Content Guide) vs `requires_vN_main_story` (Mega Zoomstone = v2.1).
