# Dragon Quest X (DQX / ドラゴンクエストX オンライン) — Travel Mechanics Inventory

Research compiled 2026-06-21 for the DQX Wayfinder pathfinding graph project. Sourced from
real DQX wikis and fan resources (Japanese: official `hiroba.dqx.jp`, `wikiwiki.jp/dq10dic2nd`,
`dragon-quest.jp/ten`, `dq10.i-k-e.net`, `dq10data.com`; English: Dragon Quest fan wikis,
Dragon's Den). Where a fact is version-dependent or I could not fully confirm, it is flagged.

> **Game version context:** DQX Online is an MMO that has shipped through Version 7.x as of 2026.
> The offline single-player remake ("ドラクエ10オフライン") shares most travel concepts but differs
> in details (no Bashikko NPC daily caps, simplified registration, etc.). This document targets the
> **online MMO** unless noted. Several game8/gamewith pages in the sources are about the *offline*
> version and were treated as secondary.

---

## Quick answers to the three user questions

1. **"Lulastone"** = **ルーラストーン (Luula Stone / Zoomstone)** — a registration *item*, not a spell.
   In DQX the classic Zoom (ルーラ) spell does **not exist** — it is "a lost ancient spell," and the
   Zoomstone item replaces it. Each individual stone holds **exactly one** registered destination,
   rewritten at any church. See §1.

2. **"Train system"** = **大陸間鉄道 (Intercontinental Railway)** — a real, scheduled rail network
   that loops around the five continents. Confirmed real. See §6.

3. **"Boom girl"** = **バシッ娘 (Bashikko)** — NPCs who cast バシルーラ (Bashik / "Kabuff"-family
   teleport-away spell, here repurposed as a warp service) to send you to any Zoomstone-registerable
   location for 50G. The user is half-remembering "Bashik" → "boom." Confirmed. See §3.

---

## 1. Zoomstone / ルーラストーン (Luula Stone)

- **English fan name:** Zoomstone (some English players also say "Lula stone" / "Luula stone").
- **Japanese:** ルーラストーン.
- **How it works:** A held item. You **register a destination** by praying at the **church (教会)**
  in/near the place you want to bind, or by examining roadside **いざないの石碑 (Beckoning Stelae /
  guide stelae)**. Using the stone from the field warps you to its single registered point. Works
  outdoors (no ceiling) only — like classic Zoom, you cannot use it in caves/indoors.
- **Connectivity model:** **Player-registered destination, point-to-anywhere.** Each stone =
  1 saved point. You can own **many stones**, each independently registered, effectively giving you
  multiple personal warp anchors. Travel is one-way *to* the registered point (re-register to change).
- **Cost:** Free to use. Free to re-register at a church.
- **Unlock / acquisition:** No single unlock; the classic Zoom spell is gone by design, so stones are
  core from early on. Stones are obtained from **many sources**: 冒険ゼミナール (adventure seminar),
  ちいさなメダル exchange (3 medals), Yellow Diary completion, story-clear rewards via the 旅の
  コンシェルジュ, and login/continuous-play bonuses (more stones at 30 / … / 2520 day milestones).
- **Sharing:** You can warp together using **a party member's Zoomstone** (なかまのルーラストーン) —
  relevant for group travel edges.
- **Still exists?** Yes — the fundamental personal fast-travel item.

### 1a. Mega Zoomstone / メガルーラストーン
- **Japanese:** メガルーラストーン.
- **How it works:** A single special stone that opens a **menu of fixed destinations** (no rewriting).
  Pick from a list of major towns / camps.
- **Connectivity model:** **Hub-and-spoke / multi-destination picker** — one item, many preset exits.
- **Cost:** Free.
- **Unlock:** Added in **Version 3.5**; unlocked via **Quest 447** (after relevant story). Destination
  list is **expanded by later quests** to cover Rendacia (レンダーシア), Nadragand (ナドラガンド,
  the Demon World / V5), and Great Eterne Island (大エテーネ島). English sources note quest-gated
  upgrades: Quest 455 → "V2 locations," Quest 495 → "V3 locations," Quest 770 → upgrades to
  **Bazoomstone**. *(Quest-number specifics flagged: English vs JP numbering may differ slightly.)*
- **Still exists?** Yes; the everyday "go anywhere major" tool.

### 1b. Bazoomstone / バシッルーラストーン
- **Japanese:** バシッルーラストーン.
- **How it works:** A late-game upgrade (Version 7.0+) granted via quests from the Bashikko NPC line.
  Lets you warp to the broad Bashikko/Mega list **without paying or visiting the NPC** — effectively a
  personal, free, unlimited version of the Bashikko service, making the NPC service largely redundant.
- **Cost:** Free. **Unlock:** Version 7.0 quest chain (Quest ~770 "バシっ娘を継ぐ石" and follow-ups).
- **Still exists?** Yes (current end-state convenience item).

---

## 2. Version-specific area-entry warp items (Zoomstone equivalents for new worlds)

Each major expansion's world cannot use the normal Zoomstone; it ships a parallel item. Once you
progress further, the older item's function is **folded into the Zoomstone menu**.

| Item (JP) | World / Version | Notes |
|---|---|---|
| エテーネルキューブ (Eternal Cube) | V4 — the past (5000 years ago) | Warp within/to the past world. Later merges into the Zoomstone command. |
| アビスジュエル (Abyss Jewel) | V5 — 魔界 (Demon World / Nadragand) | Travel to/within the Demon World. |
| 魂の燭台 (Soul Candlestick) | V6 — 天界 / 天星郷 (Celestial Realm) | Register points by touching 転移の聖火台 (transfer braziers); warp among them. |
| 星封の結晶 (Hoshifū Crystal) | V7 | V7-world travel item. |

- **Connectivity:** Player-registered/preset warp within that expansion's map set; gateway between
  current Astoltia and the new world. **Cost:** free. **Unlock:** progressing that version's story.
- **Still exists?** Yes, all retained (older ones accessed through the Zoomstone interface).

---

## 3. Bashikko (the "boom girl") / バシッ娘 — バシルーラ屋

- **English fan name:** Bashikko (no standard English name; "boom girl" is the user's mishearing of
  **バシ**ルーラ → "Bashi/boom").
- **Japanese:** バシッ娘 (the NPCs); the service/shop is バシルーラ屋.
- **How it works:** Talk to the NPC; she casts **バシルーラ** and flings you to **any location your
  Zoomstone could be registered to** (five continents, towns, camps).
- **Connectivity model:** **NPC hub → many destinations (one-way warp out).** You go *from* her city
  *to* a chosen place.
- **Cost:** **50 G per trip.** Daily cap: **3 trips/day** for most destinations, **but unlimited** to
  Version-1 areas (five continents, 娯楽島ラッカラン / Rakkaran, 港町レンドア / Port Lendor). From
  **V5.2** (破界篇 cleared), Rendacia (レンダーシア) also became unlimited. The 3/day cap is shared
  across the Bashikko NPCs.
- **Where the NPCs are (and when added):**
  - 港町レンドア南 (Port Lendor South) — **バンリィ (Banly)**, added **Ver 2.3 late**.
  - メギストリスの都 (Megistris) — **ランリィ (Ranly)**, added **Ver 3.1 late**.
  - 新エテーネの村 (New Eterne Village) — **ルンリィ (Runly)**, added **Ver 4.1** (quest required).
  - ドルワーム王国 (Dwarven kingdom Dolworm) — **シンリィ (Shinly)**, added **Ver 7.0**.
- **Coverage / exclusions:** Reaches the five continents, Rakkaran, Port Lendor, Rendacia, Nadragand.
  **Not** housing villages (住宅村) or certain past/special maps.
- **Unlock:** Available once the NPC's city is reachable (V2.3+); Runly/Shinly need their quests.
- **Still exists?** Yes, but **partly superseded** by the Bazoomstone (§1b) for V7 players.

---

## 4. Dolboard / ドルボード (hoverboard mount)

- **English fan name:** Dolboard (hoverboard).
- **Japanese:** ドルボード.
- **How it works:** A personal hover-board mount. Summon by **holding the auto-run button** in fields
  and dungeons (not usable in towns/cities/some interiors). You stay mounted while picking up sparkle
  nodes (キラキラ) and opening chests. Auto-dismounts for battle, re-mounts after.
- **Connectivity model:** **Free-roam speed boost** (not a warp) — it's a continuous-movement edge
  multiplier, not point-to-point.
- **Speed:** ~**1.7×** walking (was 1.4× in older versions — version-dependent).
- **Fuel:** Runs on **ドルセリン (Dolsoline)**; a full tank ≈ **30 min**. Tank capacity upgradable to
  **3 tanks (~90 min)** via quests (Quest 219 and Quest 552 add tanks). Refuel cost cited as ~500 G
  for Dolsoline. *(Exact refuel price flagged as version-dependent.)*
- **Boost:** "ドルボードブースト" — temporary sprint; unlocked by a Lv40+ quest (Quest 446 / "ドル
  ボードブースト！"). Trigger by pressing the action button at full energy during auto-run.
- **Flight:** **Since Version 6.2**, certain Dolboard forms can **fly within specific areas**.
- **Cost / unlock:** **Free rental** for newcomers from 乗り物係 NPCs in starter villages (ランガーオ村,
  レーンの村, プクレットの村, ツスクル村, アグラニの町, etc.) — rentals can't be customized/raced.
  Your **own** Dolboard comes from the quest **「ライドオン ドルボード！」** (from メンメ in 岳都
  ガタラ; requires 一人前の証 / "Proof of Adulthood"). English sources label this **Quest 199**.
- **Appearance:** Customizable with appearance prisms (cosmetic only, though some forms = flight).
- **Still exists?** Yes — the standard ground mount.

---

## 5. Travel Doors / 旅の扉

- **English fan name:** Travel Door / Travel Gate.
- **Japanese:** 旅の扉.
- **How it works:** A fixed door/portal object. In DQX a single Travel Door presents a **menu of
  destinations**, and **version updates keep adding destinations** to existing doors.
- **Connectivity model:** **Fixed-location hub with a destination picker.** (Classic DQ travel doors
  were often one-way paired portals; DQX's are menu-select from a fixed node.)
- **Cost:** Free (no fee documented).
- **Unlock:** Generally available; specific destinations may be story/version-gated.
- **Notable recent change:** In **Version 7.0**, the Travel Doors in **オルフェアの町 (Orphea)**,
  **岳都ガタラ (Gartlin)**, and **グレン城下町 (Glen)** gained **"housing village entrance" (住宅村
  の入口)** as a new destination — relevant for housing fast-travel edges.
- **Still exists?** Yes.

---

## 6. Intercontinental Railway / 大陸間鉄道 (the "train")

- **English fan name:** Intercontinental Railway / Railroad.
- **Japanese:** 大陸間鉄道.
- **How it works:** A scheduled rail line. Board at a **駅 (station)** in a town, pay the fare, ride
  to another station. Each station also has a shop selling regional specialty items.
- **Connectivity model:** **Ring line (環状線) connecting fixed station nodes** — the track loops all
  the way around Astoltia. **Bidirectional.** Connects the **five continents** plus **娯楽島ラッカラン
  (Rakkaran)** and **港町レンドア (Port Lendor)**. **Rendacia is NOT on the rail network** (only
  reachable from Rakkaran/Lendor by other means).
- **Stations include:** グレン城下町, 岳都ガタラ (after the red 紋章), オルフェアの町, メギストリス
  の都 (after the purple 紋章), ジュレットの町, ヴェリナード城下町 (after the silver 紋章), 風の町
  アズラン, 王都カミハルムイ (after the sakura 紋章). (Some stations gate on story emblems / 紋章.)
- **Cost:** **25 G per ride.**
- **Unlock:** Obtain the **大陸間鉄道パス (Intercontinental Railway Pass)** (tied to acquiring the
  first key emblem / 紋章). Additional continents open as you earn more emblems.
- **Still exists?** Yes (lore: completed long ago by founder Izak's successors; runs reliably now).

---

## 7. Boats / ferries / ships

DQX has **no free-sailing player ship** (unlike older DQ titles). Water travel = NPC-operated.

### 7a. Ferry / 渡し舟 (watari-bune)
- **How it works:** Hand-paddled / twin-hull sailboats run by a 渡し守 (ferryman). Talk to him; each
  dock has a **single fixed destination**; a short cutscene plays.
- **Connectivity:** **Point-to-point, fixed pairs**, essential for getting around the **ウェナ諸島
  (Wena Islands)** and a few other spots (e.g., 王都カミハルムイ north/south moat crossing; ジュレット
  → ラボアフ → 紅玉館; 古オーグリード ↔ ドランド平原).
- **Cost:** **Free.** **Unlock:** available as you reach the area. **Still exists?** Yes.

### 7b. Scheduled liner — グランドタイタス号 (Grand Titus)
- **How it works:** A large passenger ship running a regular service introduced in **Version 2**. Its
  interior is a single walkable map where player events occasionally occur.
- **Connectivity:** Connects **港町レンドア (Port Lendor) ↔ Rendacia continent (レンダーシア)** — the
  canonical way other races reach Rendacia.
- **Cost:** A fare (one source cites a ~200 G ship route for レンドア南 ⇔ 偽ココラタ). *(Exact Grand
  Titus fare flagged.)* **Unlock:** Version 2 story. **Still exists?** Yes.

> The IKE move guide also lists **勇気の石塔 (Tower of Courage stone)** for moving between fake/true
> Rendacia, and **いざないの間** as a warp room into V3 areas — both are story-area connectors.

---

## 8. Flying mount — 飛竜 (Flying Dragon / Wyvern)

- **Japanese:** 飛竜. Summoned with the **竜笛 (dragon flute)** from key items.
- **How it works:** Mount that flies over a designated overworld sky map. Aim the reticle at a region
  and confirm to get a **list of landing spots**; pick where to descend.
- **Connectivity model:** **Aerial hub → choose-your-landing-point** over a specific zone.
- **Coverage:** Originally **真のレンダーシア上空 (True Rendacia sky)** only; later (夢現篇 finale
  "悪夢の終焉" first-clear reward) also usable over **偽りのレンダーシア (False Rendacia)**.
- **Cost:** Free. **Unlock:** Quest **「飛竜の巣へ」** (Version 2.3 story); receive 竜炎石セット, name
  the dragon, use 竜笛. **Still exists?** Yes, but limited to Rendacia skies.
- **Speed note:** Version 7.0 increased flying-dragon (and in-town) movement speed by **1.5×**.

---

## 9. Content Guide warp / コンテンツガイド

- **How it works:** A menu (さくせん → 遊び方ガイド → コンテンツガイド) listing game content/facilities;
  selecting one **warps you to its start point**. Searchable by version/purpose/status. Can be bound to
  よく使うセリフ for one-press access.
- **Connectivity model:** **Universal menu → content/facility nodes** (subject to "you must be able to
  enter that map," same rule as Zoomstone). V6.3+ lets you pick among multiple entry windows.
- **Cost:** **Free, unlimited.** **Unlock:** Added **Version 5.3**; ~86 content entries as of V7.5; a
  facility-guide tab was later added. **Still exists?** Yes — a major modern convenience.

---

## 10. Housing / My Town fast travel

- **Warp Crystal / ワープクリスタル:** Placeable in your My Town; up to **6 colored crystals**. Choose a
  warp target via マイタウン設定 → タウン内の移動. Intra-town fast travel. (V5.1 housing/My-Town update.)
- **Warp Device & similar furniture (ワープ装置 / フェスタ):** Housing items providing warp points.
- **Travel Door → housing village (V7.0):** Orphea/Gartlin/Glen Travel Doors can now send you to the
  **housing village entrance** (see §5).
- **Connectivity:** Within housing/My-Town; plus town→housing-village via Travel Doors.
- **Cost:** Free (after placing furniture). **Unlock:** own a house/My Town; V5.1+ for crystals.
- **Still exists?** Yes.

---

## 11. Other / minor movement

- **リレミト (Evac) / おもいでのすず:** Exit-warp out of a dungeon to its entrance (classic Evac).
- **キメラのつばさ-equivalent:** When using a monster companion, warps to revival point. (No classic
  Chimaera Wing item for the player; the Zoomstone replaced it.)
- **馬車 (carriage):** Intra-continent NPC transport, **~25 G**. *(Listed by IKE move guide; confirm
  current availability — flagged.)*
- **In-town/dragon speed buff:** V7.0 global 1.5× movement speed in towns and on the flying dragon.

---

## Summary table

| Mechanic (EN / JP) | Connects what | Cost | Unlock / requirement | Confidence |
|---|---|---|---|---|
| Zoomstone / ルーラストーン | Anywhere → 1 player-registered point (own many stones) | Free | Core; stones from many sources (no Zoom spell exists) | High |
| Mega Zoomstone / メガルーラストーン | Anywhere → menu of major towns/camps | Free | V3.5, Quest 447 (expanded by later quests) | High |
| Bazoomstone / バシッルーラストーン | Personal free Bashikko-list warp | Free | V7.0 quest chain (~Q770) | Med-High |
| Version warp items (Eternal Cube, Abyss Jewel, Soul Candlestick, Hoshifū Crystal) | Within & into each expansion world | Free | That version's story (V4/V5/V6/V7) | High |
| Bashikko / バシッ娘 (バシルーラ屋) | NPC city → any Zoomstone-able place | 50 G/trip; 3/day (V1 areas unlimited) | NPC's city reachable (V2.3+); some need quests | High |
| Dolboard / ドルボード (mount) | Free-roam speed ~1.7×; flight in some areas (V6.2+) | Free (rental); Dolsoline fuel ~500G | Rental free; own via Quest 「ライドオン ドルボード！」(Q199) | High |
| Travel Door / 旅の扉 | Fixed door → destination menu (incl. housing village V7.0) | Free | Available; destinations version-gated | High |
| Intercontinental Railway / 大陸間鉄道 | 5 continents + Rakkaran + Port Lendor (ring line, bidir.; NOT Rendacia) | 25 G/ride | 大陸間鉄道パス (1st emblem); more via emblems | High |
| Ferry / 渡し舟 | Fixed dock pairs (Wena Islands, moat crossings, etc.) | Free | Reach the area | High |
| Grand Titus / グランドタイタス号 (liner) | Port Lendor ↔ Rendacia | Fare (~200G cited; exact unclear) | Version 2 story | Med |
| Flying Dragon / 飛竜 | Sky over (True, later False) Rendacia → choose landing | Free | Quest 「飛竜の巣へ」(V2.3) | High |
| Content Guide warp / コンテンツガイド | Anywhere → content/facility start points | Free, unlimited | V5.3+ | High |
| Housing Warp Crystal / ワープクリスタル | Within My Town (up to 6 points) | Free after placing | Own My Town; V5.1+ | High |
| Evac / リレミト, おもいでのすず | Dungeon interior → entrance | Free | Available | High |
| Carriage / 馬車 | Intra-continent NPC transport | ~25 G | (Confirm current availability) | Low-Med |

---

## Flags / uncertainties for the graph builder

- **Quest numbers** (199 Dolboard, 447 Mega Zoomstone, 446 Boost, 770 Bazoomstone, etc.) come from
  English fan compilations; JP sources confirm the *features and versions* but I did not verify every
  quest ID one-to-one. Treat numbers as approximate.
- **Dolboard speed (1.4× vs 1.7×) and fuel/refuel cost** are version-dependent; current value cited
  is ~1.7× with V7.0 adding a 1.5× town/dragon buff on top.
- **Grand Titus / ship fares** — exact gold cost not firmly confirmed (one route cited at 200 G).
- **Carriage (馬車)** appears in one move guide; confirm it still operates in the current MMO build.
- **Offline vs Online:** several cited pages (game8, gamewith) describe the *offline* remake; daily
  caps, NPC names, and unlock items can differ there. This doc targets the **online MMO**.
- **Rendacia rail exclusion** confirmed: the railway loops the five continents only; reach Rendacia via
  Grand Titus, Mega Zoomstone, Bashikko, or flying dragon.

## Sources
- Official play guides: https://hiroba.dqx.jp/sc/public/playguide/guide_4_27/ (Dolboard)
- ルーラストーン・バシッ娘 (攻略の虎): https://dragon-quest.jp/ten/other/rura.php
- バシルーラ屋 (DQ10大辞典): https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E3%83%90%E3%82%B7%E3%83%AB%E3%83%BC%E3%83%A9%E5%B1%8B%E3%80%91
- 大陸間鉄道 (DQ10大辞典): https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E5%A4%A7%E9%99%B8%E9%96%93%E9%89%84%E9%81%93%E3%80%91
- 渡し舟 (DQ10大辞典): https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E6%B8%A1%E3%81%97%E8%88%9F%E3%80%91
- コンテンツガイド (DQ10大辞典): https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E3%82%B3%E3%83%B3%E3%83%86%E3%83%B3%E3%83%84%E3%82%AC%E3%82%A4%E3%83%89%E3%80%91
- 移動手段 (IKE初心者ガイド): https://dq10.i-k-e.net/begin/move/
- 移動の緩和 Ver7.0 (IKE): https://dq10.i-k-e.net/guide/move_7_0
- ルーラストーン入手法 (dq10data): https://dq10data.com/guide_stone.html
- 旅の扉 (pixiv百科): https://dic.pixiv.net/a/%E6%97%85%E3%81%AE%E6%89%89
- Zoom / Zoomstone (English): https://dragon-quest.org/wiki/Zoom , https://ethene.wiki/wiki/Zoomstone (403 on fetch; via search snippets)
- 飛竜 (DQ10大辞典 / 攻略の虎): https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E9%A3%9B%E7%AB%9C%E3%80%91 , https://dragon-quest.jp/ten/map/fild_t/r_up.php
- Version warp items (極限攻略): https://xn--10-yg4a1a3kyh.jp/dq10_eternal_cube.html , dq10_abiss.html , dq10_tamashi.html , dq10_seihuu.html
