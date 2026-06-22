# Dragon Quest X (ドラゴンクエストX オンライン) — Expansion Zones Research (Ver.2–Ver.7)

Companion to `world-map.md`. This file breaks the **expansion worlds** out into their actual sub-zones (towns, fields, dungeons), with connectivity and entry points. Region-level placeholders in `world-map.md` (§NODES "Expansion regions") are expanded here.

- Research date: 2026-06-21
- Confidence tags: **CONFIRMED** = taken from a source page actually fetched/searched; **APPROXIMATE** = inferred from map geography, naming, or memory.
- **Naming policy (IMPORTANT):** DQX never received a full official English localization. **Japanese names are the canonical keys.** English names below are descriptive translations / fan romanizations and are **APPROXIMATE** — do not treat them as canonical.
- Node format: `JP name | EN (approx) | type | region | version | confidence`
- Edge format: `A — B | mechanism | confidence`
- Types: town, field, dungeon, hub, port, gate, station.

## Sources fetched (representative, across all regions)
- 攻略の虎 map index + per-version: https://dragon-quest.jp/ten/map/ (fild_r, fild_n, ver5/6/7, city_t, other/cube)
- 極限攻略 (kyokugen) per-region maps: https://xn--10-yg4a1a3kyh.jp/ (dq10_map_l / _tl / _n / _k / _m / _v4_* / _v6 / _v7, story charts, abiss/eternal_cube)
- wikiwiki dq10dic2nd (大辞典 第二版): https://wikiwiki.jp/dq10dic2nd/ (per-region, 奈落の門, いざないの間, アビスジュエル, etc.)
- Official: https://hiroba.dqx.jp/sc/public/ver6 , /ver7
- draquex zone lists: https://draquex.com/map/ ; IKE: https://dq10.i-k-e.net/

---

## Cross-region travel-item summary (each expansion replaces ルーラストーン inside its world)

| Region | Version | Entry from | Entry mechanism | In-world fast-travel item / device |
|---|---|---|---|---|
| レンダーシア (Rendacia) | 2.x | 港町レンドア | ship グランドタイタス号 → ココラタの浜辺 | 馬車 (no rail); later メガルーラストーン |
| ナドラガンド (Nadragand) | 3.x | 真レンダーシア inner-sea airspace | 飛竜 high-altitude flight → **奈落の門** + 竜の聖印 | 旅の扉 at いざないの間; メガルーラストーン |
| 古代エテーネ王国 (past) | 4.x | 新エテーネの村 (present) | **エテーネルキューブ** time-jump ~5000 yrs | エテーネルキューブ + 時空のしるべ markers |
| 魔界 (Makai) | 5.x | キラキラ大風車塔 (surface) | 渡し舟 ferry → ガミルゴの盾島 | **アビスジュエル** + アビスゲート markers |
| 天星郷フォーリオン (Forlion) | 6.x | Astoltia surface (story) | story-gateway + **魂の燭台** | 転送装置 between islands |
| 果ての大地ゼニアス (Zenias) | 7.x | オーグリード大陸 (ザマ峠→バカン山道) | **バカンウグレ遺跡** transfer device | 星封の結晶 (APPROX); ルーラ「勇者姫の石」 to surface |

**Key correction:** the original task brief paired Ver.5 Makai with "エテーネルキューブ / アビスジュエル". The canonical Ver.5 entry/travel item is **アビスジュエル** (the エテーネルキューブ belongs to Ver.4). On entering the Makai, the エテーネルキューブ relocates into the ルーラストーン command menu and アビスジュエル takes over as the Makai travel item.

---

# 1. Ver.2 レンダーシア (Rendacia) — central continent

## Layer terminology (important)
Rendacia exists in two parallel layers:
- **偽りのレンダーシア** (False Rendacia) — reached in **Ver.2.0**; this is where the already-mapped towns live (グランゼドーラ王国, アラハギーロ王国, セレドの町, メルサンディ村). Loosely the "front/表" layer.
- **真のレンダーシア** (True Rendacia) — the "real" mirror layer unlocked from **Ver.2.1**; zone names are prefixed 真の. Loosely the "back/裏" layer. New エテーネの村 and the Ver.3 奈落の門 airspace both sit here.

## ENTRY POINT (CONFIRMED)
From base アストルティア, go to **港町レンドア (Port Rendore)**. At レンドア南's 船舶管理局 exchange the 乗船パス引換券 for a タイタス号乗船パス, board **グランドタイタス号 (Grand Titus)**, and the story event lands you on **ココラタの浜辺 (Cocorata Beach)** in グランゼドーラ領 — the foothold on the continent. Rendacia has **no inter-continental railway**; intra-continent travel is by **馬車 (stagecoach)** hubbed at グランゼドーラ王国.

## NODES — 偽りのレンダーシア (Ver.2.0)

### Towns / hubs / rest areas
- ココラタの浜辺 | Cocorata Beach | town(landing) | 偽Rendacia | 2.0 | CONFIRMED
- 三門の関所 | Three-Gate Checkpoint | hub | 偽Rendacia | 2.0 | CONFIRMED
- 湖上の休息所 | Lakeside Rest Stop | town(rest) | 偽Rendacia | 2.0 | CONFIRMED
- メルン水車郷 | Melun Watermill Hamlet | town | 偽Rendacia | 2.0 | CONFIRMED
- メルサンディ村 | Mersandi Village | town | 偽Rendacia | 2.0 | CONFIRMED (already mapped)
- 黄葉商店 | Kouyou Shop | town(shop stop) | 偽Rendacia | 2.0 | CONFIRMED
- セレドの町 | Seredo Town | town | 偽Rendacia | 2.0 | CONFIRMED (already mapped)
- ダーマ神殿 | Dharma Temple | town | 偽Rendacia | 2.0 | CONFIRMED
- 滝を臨む集落 | Waterfall-View Village | town | 偽Rendacia | 2.0 | CONFIRMED
- アラハギーロ王国 | Arahagiro Kingdom | town | 偽Rendacia | 2.0 | CONFIRMED (already mapped)
- グランゼドーラ王国 | Granzedora Kingdom | town/hub | 偽Rendacia | 2.0 | CONFIRMED (already mapped; 馬車 hub)
- グランゼドーラ城 | Granzedora Castle | town(castle) | 偽Rendacia | 2.0 | CONFIRMED

### Fields
- コニウェア平原 | Coniuear Plain | field | 偽Rendacia | 2.0 | CONFIRMED
- ワルド水源 | Waldo Headwaters | field | 偽Rendacia | 2.0 | CONFIRMED
- メルサンディ穀倉帯 | Mersandi Granary Belt | field | 偽Rendacia | 2.0 | CONFIRMED
- ローヌ樹林帯 | Rohne Woodland Belt | field | 偽Rendacia | 2.0 | CONFIRMED
- 魔女の森 | Witch's Forest | field | 偽Rendacia | 2.0 | CONFIRMED
- セレドット山道 | Seredot Mountain Path | field | 偽Rendacia | 2.0 | CONFIRMED
- リンジャハル海岸 | Rinjahal Coast | field | 偽Rendacia | 2.0 | CONFIRMED
- リャナ荒涼地帯 | Lyana Desolate Lands | field | 偽Rendacia | 2.0 | CONFIRMED
- ソーラリア峡谷 | Solaria Gorge | field | 偽Rendacia | 2.0 | CONFIRMED
- アラハギーロ地方 | Arahagiro Region | field | 偽Rendacia | 2.0 | CONFIRMED
- デフェル荒野 | Defel Wasteland | field | 偽Rendacia | 2.0 | CONFIRMED
- ジャイラ密林 | Jaira Jungle | field | 偽Rendacia | 2.0 | CONFIRMED
- レビュール街道南 | Revur Highway South | field | 偽Rendacia | 2.0 | CONFIRMED
- レビュール街道北 | Revur Highway North | field | 偽Rendacia | 2.0 | CONFIRMED
- グランゼドーラ領 | Granzedora Domain | field | 偽Rendacia | 2.0 | CONFIRMED
- ロヴォス高地 | Rovos Highlands | field | 偽Rendacia | 2.0 | CONFIRMED

### Dungeons
- 謎の地下水路 | Mysterious Underground Waterway | dungeon | 偽Rendacia | 2.0 | CONFIRMED
- リンジャの塔 | Rinja Tower | dungeon | 偽Rendacia | 2.0 | CONFIRMED
- ナシームの洞窟 | Naseem Cave | dungeon | 偽Rendacia | 2.0 | CONFIRMED
- ゼドラ洞 | Zedra Cavern | dungeon | 偽Rendacia | 2.0 | CONFIRMED
- 海風の洞窟 | Sea-Breeze Cave | dungeon | 偽Rendacia | 2.0 | CONFIRMED
- 創世の邪洞 | Genesis Evil Cave | dungeon | 偽Rendacia | 2.0 | CONFIRMED
- 古き神の遺跡 | Ruins of the Old God | dungeon | 偽Rendacia | 2.0 | CONFIRMED
- ピラミッド | Pyramid | dungeon | 偽Rendacia | 2.0 | CONFIRMED

## NODES — 真のレンダーシア (Ver.2.1+)
Most 真 fields are 真の-prefixed mirrors of the 偽 fields (真のグランゼドーラ領, 真のコニウェア平原, etc.). New/notable nodes:
- モンセロ温泉峡 | Monsero Hot-Spring Gorge | field | 真Rendacia | 2.1+ | CONFIRMED
- ドラクロン山地 | Dracron Mountains | field | 真Rendacia | 2.x | CONFIRMED
- マデ島 | Made Island | field | 真Rendacia | 2.x | CONFIRMED
- スレア海岸 | Surea Coast | field | 真Rendacia | 2.x | CONFIRMED
- サザミレ草原 | Sazamire Grassland | field | 真Rendacia | 2.x | CONFIRMED
- ポルネア山 | Pornea Mountain | field | 真Rendacia | 2.x | CONFIRMED
- 谷間の広場 | Valley Plaza | field | 真Rendacia | 2.x | CONFIRMED
- ナルビアの町 | Narubia Town | town | 真Rendacia | 2.x | CONFIRMED
- 新エテーネの村 | New Etene Village | town | 真Rendacia | 2.x | CONFIRMED (Ver.4 hub; see §3)
- ラバニの穴 | Ravani Hole | dungeon | 真Rendacia | 2.x | CONFIRMED
- ラゼアの風穴 | Razea Wind Cave | dungeon | 真Rendacia | 2.x | CONFIRMED
- 魔幻宮殿 | Magic-Illusion Palace | dungeon | 真Rendacia | 2.x | CONFIRMED
- ブオーンの体内 (謎の島) | Inside Buon | dungeon | 真Rendacia | 2.x | CONFIRMED

## EDGES — Rendacia

### Entry + Ver.2.0 story route chain (walk)
- 港町レンドア — グランドタイタス号 | ship (Grand Titus) | CONFIRMED
- グランドタイタス号 — ココラタの浜辺 | ship landing (story) | CONFIRMED
- ココラタの浜辺 — コニウェア平原 | walk (east) | CONFIRMED
- コニウェア平原 — 三門の関所 | walk (east) | CONFIRMED
- 三門の関所 — ワルド水源 | walk | CONFIRMED
- ワルド水源 — メルサンディ穀倉帯 | walk | CONFIRMED
- メルサンディ穀倉帯 — メルサンディ村 | walk | CONFIRMED
- コニウェア平原 — グランゼドーラ領 | walk | CONFIRMED
- グランゼドーラ領 — グランゼドーラ王国/城 | walk | CONFIRMED

### Stagecoach 馬車 (CONFIRMED — グランゼドーラ is the hub, 25G)
- グランゼドーラ王国 — メルサンディ村 | 馬車 stagecoach | CONFIRMED
- グランゼドーラ王国 — セレドの町 | 馬車 stagecoach | CONFIRMED
- グランゼドーラ王国 — アラハギーロ王国 | 馬車 stagecoach | CONFIRMED

### Field adjacency (APPROXIMATE — inferred from geography/naming, not an explicit exit table)
- セレドット山道 — セレドの町 / ダーマ神殿 | walk | APPROXIMATE
- ローヌ樹林帯 — 魔女の森 | walk | APPROXIMATE
- アラハギーロ地方 — アラハギーロ王国 | walk | APPROXIMATE
- リャナ荒涼地帯 — 滝を臨む集落 | walk | APPROXIMATE
- リンジャハル海岸 — リンジャの塔 | walk | APPROXIMATE
- リンジャハル海岸 — 海風の洞窟 | walk | APPROXIMATE
- デフェル荒野 — ピラミッド / ナシームの洞窟 | walk | APPROXIMATE
- グランゼドーラ領 — ゼドラ洞 | walk | APPROXIMATE
- レビュール街道南/北 — グランゼドーラ領 | walk | APPROXIMATE
- ソーラリア峡谷 — リャナ荒涼地帯 / ジャイラ密林 | walk | APPROXIMATE

---

# 2. Ver.3 ナドラガンド (Nadragand) — dragon world, 5 領界

## ENTRY POINT (CONFIRMED)
The **奈落の門 (Gate of the Abyss)** floats in the **sky above the inner sea of 真のレンダーシア (True Rendacia)** (~map cell E5). You reach it on the **飛竜 (flying dragon mount)** by climbing to high altitude (the gate is hidden by illusion until you have the tools). In **Ver.3.1**, after repairing the **竜の聖印 (Dragon Holy Seal)** and using it at the gate, the door opens and drops you into the **炎の領界 (Fire Realm)** — the first realm entered.

Realm unlock order by sub-version: 炎 (3.1) → 氷 (3.2) → 闇 (3.3) → 水 (3.4) → 嵐 (3.5).

## REALM CONNECTIVITY / HUB
The 5 realms are story-described as "five severed realms" (分断された5つの領界), originally sealed apart. The practical central hub is the **いざないの間 (Beckoning Chamber)**: its south door connects to a back alley of **聖都エジャルナ** (in the Fire Realm), and its center has per-realm pedestals with **旅の扉 (travel doors)** leading to each realm — an internal Nadragand teleport hub. **聖都エジャルナ** is the Nadraga Sect HQ / main story hub. Late-game, いざないの間 also opens **神墟ナドラグラム** for the final confrontation.

## NODES
- ナドラガンド | Nadragand (dragon world) | hub-world | (all) | 3.x | CONFIRMED
- 奈落の門 | Gate of the Abyss | gate | entry (above 真Rendacia) | 3.1 | CONFIRMED
- いざないの間 | Beckoning Chamber | hub | central (links to エジャルナ) | 3.x | CONFIRMED
- 神墟ナドラグラム | Divine Ruins Nadragram | dungeon | endgame | 3.5 | CONFIRMED

### 炎の領界 (Fire Realm)
- アペカの村 | Apeka Village | town | 炎の領界 | 3.1 | CONFIRMED
- 聖都エジャルナ | Holy City Ejalerna | town/hub | 炎の領界 | 3.1 | CONFIRMED
- 赤熱の荒野 | Red-Hot Wasteland | field | 炎の領界 | 3.1 | CONFIRMED
- 炎樹の丘 | Flame-Tree Hill | field | 炎の領界 | 3.1 | CONFIRMED
- 烈火の渓谷 | Blazing Ravine | field | 炎の領界 | 3.1 | CONFIRMED
- 煉獄の谷 | Inferno Valley | dungeon | 炎の領界 | 3.1 | CONFIRMED
- フェザリアス山 | Mt. Fezarius | dungeon | 炎の領界 | 3.1 | CONFIRMED
- 業炎の聖塔 | Holy Tower of Karmic Flame | dungeon | 炎の領界 | 3.x | CONFIRMED
- 大神殿 | Grand Temple (& basement) | dungeon | 炎の領界 | 3.x | CONFIRMED

### 氷の領界 (Ice Realm)
- イーサの村 | Eesa Village | town | 氷の領界 | 3.2 | CONFIRMED
- とこしえの氷原 | Eternal Ice Field | field | 氷の領界 | 3.2 | CONFIRMED
- 白霜の流氷野 | Hoarfrost Drift-Ice Field | field | 氷の領界 | 3.2 | CONFIRMED
- 恵みの木 | Tree of Bounty | field | 氷の領界 | 3.2 | CONFIRMED
- アヴィーロ遺跡 | Aviiro Ruins | dungeon | 氷の領界 | 3.2 | CONFIRMED
- カーレルの氷雪洞 | Carrel Ice-Snow Cavern | dungeon | 氷の領界 | 3.2 | CONFIRMED
- 氷晶の聖塔 | Holy Tower of Ice Crystal | dungeon | 氷の領界 | 3.x | CONFIRMED

### 闇の領界 (Dark Realm)
- カーラモーラ村 | Caramora Village | town | 闇の領界 | 3.3 | CONFIRMED
- 闇の辺獄 | Limbo of Darkness | field | 闇の領界 | 3.3 | CONFIRMED
- 影の谷 | Valley of Shadow | field | 闇の領界 | 3.3 | CONFIRMED
- 楽園 | Paradise | field | 闇の領界 | 3.3 | CONFIRMED
- 冥闇の聖塔 | Holy Tower of Dark Gloom | dungeon | 闇の領界 | 3.x | CONFIRMED

### 水の領界 (Water Realm)
- 海底都市ルシュカ | Undersea City Lushuka | town/city | 水の領界 | 3.4 | CONFIRMED
- オーフィーヌの海 | Sea of Orphine | field | 水の領界 | 3.4 | CONFIRMED
- オーフィーヌ海底 | Orphine Seabed | field | 水の領界 | 3.4 | CONFIRMED
- ガイオス古海 | Gaios Ancient Sea | field/dungeon | 水の領界 | 3.4 | CONFIRMED
- 沈没船 | Sunken Ship | dungeon | 水の領界 | 3.4 | CONFIRMED
- ブオーンの体内 | Inside Buon (leviathan) | dungeon | 水の領界 | 3.4 | CONFIRMED
- 天水の聖塔 | Holy Tower of Heavenly Water | dungeon | 水の領界 | 3.x | CONFIRMED

### 嵐の領界 (Storm Realm)
- ムストの町 | Musto Town (& underground) | town | 嵐の領界 | 3.5 | CONFIRMED
- 迅雷の丘 | Thunderbolt Hill | field | 嵐の領界 | 3.5 | CONFIRMED
- 天ツ風の原 | Plain of Heavenly Wind | field | 嵐の領界 | 3.5 | CONFIRMED
- 神獣の森 | Forest of the Divine Beast | dungeon | 嵐の領界 | 3.5 | CONFIRMED
- 翠嵐の聖塔 | Holy Tower of Verdant Storm | dungeon | 嵐の領界 | 3.x | CONFIRMED

## EDGES — Nadragand
- 真レンダーシア内海上空 — 奈落の門 | walk/飛竜 high-altitude flight | CONFIRMED
- 奈落の門 — 炎の領界 | 奈落の門 gate + 竜の聖印 (story-gateway, Ver.3.1) | CONFIRMED
- 聖都エジャルナ — いざないの間 | walk (back-alley door) | CONFIRMED
- いざないの間 — 炎の領界 areas | 旅の扉 (travel door) | CONFIRMED
- いざないの間 — 氷の領界 areas | 旅の扉 (travel door) | CONFIRMED
- いざないの間 — 闇の領界 areas | 旅の扉 (travel door) | CONFIRMED
- いざないの間 — 水の領界 areas | 旅の扉 (travel door) | CONFIRMED
- いざないの間 — 嵐の領界 areas | 旅の扉 (travel door) | CONFIRMED
- いざないの間 — 神墟ナドラグラム | story-gateway (endgame) | CONFIRMED
- アペカの村 — 聖都エジャルナ — 炎 fields/dungeons | walk | CONFIRMED
- イーサの村 — 氷 fields/dungeons | walk | CONFIRMED
- カーラモーラ村 — 闇 fields/dungeons | walk | CONFIRMED
- 海底都市ルシュカ — 水 fields/dungeons | walk | CONFIRMED
- ムストの町 — 嵐 fields/dungeons | walk | CONFIRMED
- 各領界の村/町 — overworld | メガルーラストーン teleport (post-unlock) | CONFIRMED

(メガルーラストーン destinations confirmed: アペカの村, 聖都エジャルナ・東, イーサの村, カーラモーラ村, 海底都市ルシュカ, ムストの町・地下.)

---

# 3. Ver.4 古代エテーネ王国 — the past (~5000 yrs prior)

## Premise (CONFIRMED)
Ver.4 (2017-11-16) sends the hero ~5000 years into the **past**, to the **古代エテーネ王国 (Ancient Etene Kingdom)**. The companion creature **キュルル (Kyururu)** lends power for the journey. The present-day **新エテーネの村 (New Etene Village)** is the staging hub; the **エテーネルキューブ (Etenel Cube)** is the travel device linking present and past, and it replaces ルーラストーン in the past (where Lura Stones don't work).

## ENTRY POINT (CONFIRMED; some sub-version detail APPROXIMATE)
**Where 新エテーネの村 sits:** the present-day rebuilt village (formerly 真のエテーネの村) on 真のエテーネの島 in **真のレンダーシア** — introduced in Ver.2.3, reborn as 新エテーネの村. Historically reached from existing Astoltia via the **飛竜** (with the 竜笛). In Ver.4 it becomes the base/hub for the past-world adventure.

**Time-travel:** the **エテーネルキューブ** performs the ~5000-year jump to the 古代エテーネ王国. In the past, ルーラストーン does not function; the Cube replaces it. New warp destinations are registered by touching **時空のしるべ (Time-Space Markers)**. First on-foot entry into the past runs **廃墟のドミネウス邸 → バントリユ地方 → エテーネ王国領 → 王都キィンベル** (the capital, the main adventuring base).

## NODES
- 新エテーネの村 | New Etene Village | town/hub | 新エテーネ (present) | 4.0 | CONFIRMED
- 王都キィンベル | Royal Capital Kiinberg | town/hub | 古代エテーネ (past) | 4.0 | CONFIRMED
- 自由人の集落 | Free People's Settlement | town | 古代エテーネ (past) | 4.0 | CONFIRMED
- エテーネ王国領 | Etene Kingdom Territory | field | 古代エテーネ (past) | 4.0 | CONFIRMED
- バントリユ地方 | Bantoliyu Region | field | 古代エテーネ (past) | 4.0 | CONFIRMED
- ティプローネ高地 | Tiplorone Highlands | field | 古代エテーネ (past) | 4.0 | CONFIRMED
- 残響の海蝕洞 | Echoing Sea-Cave | field/cave | 古代エテーネ (past) | 4.0 | CONFIRMED
- ラウラリエの丘 | Laurarie Hill | field | 古代エテーネ (past) | 4.0 | CONFIRMED
- 廃墟のドミネウス邸 | Ruined Domineus Manor | dungeon/gateway | 古代エテーネ (past) | 4.0 | CONFIRMED (first access route)
- ドミネウス邸 | Domineus Manor | building/dungeon | 古代エテーネ (past) | 4.0 | CONFIRMED
- パドレア邸 | Padrea Manor | building | 古代エテーネ (past, in キィンベル) | 4.0 | CONFIRMED
- エテーネ王宮 | Etene Royal Palace | building/hub | 古代エテーネ (past, in キィンベル) | 4.0 | CONFIRMED
- 王立アルケミア | Royal Alchemia | building | 古代エテーネ (past) | 4.x | CONFIRMED (sub-version APPROXIMATE)
- 辺境警備隊詰所 | Frontier Guard Post | building | 古代エテーネ (past) | 4.x | CONFIRMED (sub-version APPROXIMATE)
- イル・ラビリンス | Ill Labyrinth | dungeon | 古代エテーネ (past) | 4.x | CONFIRMED (sub-version APPROXIMATE)
- 時見の神殿 | Temple of Time-Sight | dungeon | 古代エテーネ (past) | 4.x | CONFIRMED (sub-version APPROXIMATE)

## EDGES — Ver.4 past
- 既存アストルティア — 新エテーネの村 | walk / 飛竜 (竜笛) from True Rendacia airspace | CONFIRMED
- 新エテーネの村 — 古代エテーネ王国 (past) | **エテーネルキューブ time-travel** (present↔past) | CONFIRMED
- 廃墟のドミネウス邸 — バントリユ地方 | walk (story-gateway, first past-field entry) | CONFIRMED
- バントリユ地方 — エテーネ王国領 | walk | CONFIRMED
- エテーネ王国領 — 王都キィンベル | walk | CONFIRMED
- エテーネ王国領 — 残響の海蝕洞 | walk | CONFIRMED
- 王都キィンベル — ティプローネ高地 | walk | CONFIRMED
- 王都キィンベル — エテーネ王国領 | walk | CONFIRMED
- 王都キィンベル(王国軍区画) — エテーネ王宮 / パドレア邸 | 転送の門 (story-gateway) | CONFIRMED
- 王都キィンベル — ラウラリエの丘 | walk (story chart) | CONFIRMED
- any registered point — any registered point (past) | エテーネルキューブ warp via 時空のしるべ | CONFIRMED

---

# 4. Ver.5 魔界 (Makai / Demon World)

## ENTRY POINT (CONFIRMED)
Ver.5 begins after clearing the Ver.4.5 main story; a letter arrives from アンルシア (Anlucia). The player goes to the **キラキラ大風車塔 (Sparkling Windmill Tower)** — 2F, D-4 — speaks with the 気球受付係, goes to the 橋上の宿, descends a ladder, and boards a **渡し舟 (ferry)** into the 魔界. First Makai location reached is **ガミルゴの盾島 (Gamirgo Shield Island)** (boss on arrival).

**Item mechanism:** in the Makai, ルーラストーン and エテーネルキューブ do **not** work — travel uses the **アビスジュエル (Abyss Jewel)**, obtained partway through the Ver.5 story (usable after exiting the initial dungeon). It is Ver.5's equivalent of Ver.4's Cube. Destinations register by touching **アビスゲート (Abyss Gates)**. On obtaining the Jewel, the エテーネルキューブ relocates into the ルーラストーン command menu; the アビスジュエル (used from the どうぐ inventory) handles アストルティア↔魔界 and intra-Makai travel.

## NODES
- 大審門 | Great Tribunal Gate | town/hub | 魔界 | 5.0 | CONFIRMED (central hub town)
- ゼクレス魔導国 | Zekrais Magic Nation | town (nation) | 魔界 | 5.0 | CONFIRMED
- バルディスタ要塞 | Baldista Fortress | town (nation) | 魔界 | 5.0 | CONFIRMED
- 砂の都ファラザード | Pharazard, City of Sand | town (nation) | 魔界 | 5.0 | CONFIRMED
- トポルの村 | Topol Village | town | 魔界 | 5.x | CONFIRMED
- 大魔王城 | Great Demon King's Castle (player's castle) | town/hub | 魔界 | 5.3+ | CONFIRMED
- 王都ネクロデア跡 | Royal Capital Necrodea Ruins | town | 魔界 | 5.x | CONFIRMED
- 月明かりの谷 | Moonlight Valley | town/settlement | 魔界 | 5.x | APPROXIMATE
- 光の郷フィネトカ | Finetoka, Hamlet of Light | town/settlement | 魔界 | 5.x | APPROXIMATE
- ガミルゴの盾島 | Gamirgo Shield Island | field/port (entry) | 魔界 | 5.0 | CONFIRMED
- ゲルヘナ幻野 | Gelhena Phantom Field | field | 魔界 | 5.0 | CONFIRMED
- ベルヴァインの森 西/東 | Belvine Forest West/East | field | 魔界 | 5.0 | CONFIRMED
- バルディア山岳地帯 | Baldia Mountain Region | field | 魔界 | 5.0 | CONFIRMED
- ターボル峡谷 | Turbol Gorge | field | 魔界 | 5.0 | CONFIRMED
- ジャリムバハ砂漠 | Jarimbaha Desert | field | 魔界 | 5.0 | CONFIRMED
- デスディオ暗黒荒原 | Desdio Dark Wasteland | field | 魔界 | 5.x | CONFIRMED
- ガウシア樹海 | Gausia Forest Sea | field | 魔界 | 5.x | CONFIRMED
- ザハディガル岩峰 | Zahadigar Crags | field | 魔界 | 5.x | CONFIRMED
- ゼクレス城・宝物庫 | Zekrais Castle Treasury | dungeon | 魔界 | 5.0 | CONFIRMED
- ブラニック採石場 | Branick Quarry | dungeon | 魔界 | 5.0 | CONFIRMED
- ザード遺跡 | Zard Ruins | dungeon | 魔界 | 5.0 | CONFIRMED
- 魔幻園マデッサンス | Magical Garden Madessance | dungeon | 魔界 | 5.x | CONFIRMED
- ジャゴヌバ神殿 | Jagonuba Temple | dungeon | 魔界 | 5.x | CONFIRMED (ジャゴヌバ = the evil deity, NOT the hub town)
- 魔ルクスガルン大空洞 / 盾ルクスガルン大空洞 | Luxgarn Great Cavern | dungeon | 魔界 | 5.x | CONFIRMED
- 滅星の邪園 / 滅星の深淵 | Garden/Abyss of the Doomed Star | dungeon | 魔界 | 5.x | CONFIRMED

Note: the **three great nations** of the Makai are ゼクレス魔導国 (oldest), バルディスタ要塞 (iron-blood), 砂の都ファラザード (chaotic newcomer). The central hub town is **大審門**, NOT ジャゴヌバ (a deity) or エテーネ (Ver.4 surface).

## EDGES — Makai
- キラキラ大風車塔 (surface) — ガミルゴの盾島 (魔界) | story-gateway (渡し舟 ferry, Ver.5 trigger) | CONFIRMED
- ガミルゴの盾島 — 大審門 | walk / story progression | APPROXIMATE
- 大審門 — ゲルヘナ幻野 | walk (adjacent field) | CONFIRMED
- any registered アビスゲート — any other アビスゲート | アビスジュエル warp | CONFIRMED
- 魔界 location — アストルティア (surface) | アビスジュエル | CONFIRMED
- ゼクレス魔導国 — ゼクレス城・宝物庫 / 地下 | walk (story dungeon) | CONFIRMED
- バルディスタ要塞 — バルディア山岳地帯 / ターボル峡谷 | walk (adjacent fields) | CONFIRMED
- 砂の都ファラザード — ジャリムバハ砂漠 / ファラザード城 | walk (adjacent field / city) | CONFIRMED
- 大魔王城 — (Ver.5.3+ story start) | walk / アビスゲート warp | CONFIRMED

---

# 5. Ver.6 天星郷フォーリオン (Forlion) — sky realm

## Structure (CONFIRMED)
Forlion is a celestial realm: a **central island** holding the main town 神都フォーリオン, **surrounded by 5 outlying islands** linked by **転送装置 (transfer/teleport devices)** — not open-world traversal. At Ver.6.0 four islands are reachable (試みの荒野 / 輝きの草原 / 豊穣の密林 / 天涙の大水源); the 5th, とこしえの神殿, opens in Ver.6.2.

## ENTRY POINT (CONFIRMED)
You first reach Forlion **by progressing the Ver.6 main story** ("バージョン6のストーリーを開始すると天星郷フォーリオンへ行けるようになる"). Forlion floats above the Astoltia surface. Travel is **not** via the normal ルーラストーン — the player uses the **魂の燭台 (Soul Candelabra)**, proof of being "chosen by the angels." Non-angels who approach without it are attacked. (Lore: フォーリオン derives from 天の船, an ancient celestial vessel.)

## NODES
- 神都フォーリオン | Divine Capital Forlion | town (main hub) | 天星郷フォーリオン | 6.0 | CONFIRMED
- フォーリオン・外郭 | Forlion Outer District | hub (transfer area) | 天星郷フォーリオン | 6.0 | CONFIRMED
- フォーリオン聖天区画 | Forlion Sacred-Heaven District | town district (story-gated) | 天星郷フォーリオン | 6.0 | CONFIRMED
- そなえの場 | Place of Offering | town area | 天星郷フォーリオン | 6.0 | CONFIRMED
- 生誕の花園 | Garden of Birth | town area | 天星郷フォーリオン | 6.0 | CONFIRMED
- 試みの荒野 | Wasteland of Trials | field | 天星郷フォーリオン | 6.0 | CONFIRMED
- 輝きの草原 | Radiant Meadows | field | 天星郷フォーリオン | 6.0 | CONFIRMED
- 豊穣の密林 | Abundant Jungle | field | 天星郷フォーリオン | 6.0 | CONFIRMED
- 天涙の大水源 | Great Water-Source of Heaven's Tears | field | 天星郷フォーリオン | 6.0 | CONFIRMED
- とこしえの神殿 | Eternal Temple | field (sealed at launch) | 天星郷フォーリオン | 6.2 | CONFIRMED
- 儀礼場への洞くつ | Cave to the Ritual Grounds | dungeon | 天星郷フォーリオン | 6.0 | CONFIRMED
- ファボル鉱山 | Fabol Mine | dungeon | 天星郷フォーリオン | 6.0 | CONFIRMED
- 命脈の神殿 | Temple of the Lifeline | dungeon | 天星郷フォーリオン | 6.0 | CONFIRMED
- 神代の遺構 | Ruins of the Divine Age | dungeon | 天星郷フォーリオン | 6.0 | CONFIRMED
- 魔窟アラモンド | Demon-Den Aramond | town/dungeon | 天星郷フォーリオン | 6.3 | CONFIRMED (later sub-version)
- 古フォーリオン | Old Forlion | town | 天星郷フォーリオン | 6.4 | CONFIRMED (later sub-version)

## EDGES — Forlion
- アストルティア地上 (surface) — 神都フォーリオン | story-gateway + 魂の燭台 (Soul Candelabra warp item; replaces ルーラストーン) | CONFIRMED
- 神都フォーリオン — フォーリオン・外郭 | walk (outer district wraps the town) | CONFIRMED
- 神都フォーリオン — フォーリオン聖天区画 | walk, story-gated | CONFIRMED
- フォーリオン・外郭 — 試みの荒野 | 転送装置 (central island → outlying island) | mechanism CONFIRMED; pairing APPROXIMATE
- フォーリオン・外郭 — 輝きの草原 | 転送装置 | mechanism CONFIRMED; pairing APPROXIMATE
- フォーリオン・外郭 — 豊穣の密林 | 転送装置 | mechanism CONFIRMED; pairing APPROXIMATE
- フォーリオン・外郭 — 天涙の大水源 | 転送装置 | mechanism CONFIRMED; pairing APPROXIMATE
- 転送 — とこしえの神殿 | 転送装置, unlocked Ver.6.2 | CONFIRMED
- 各フィールド — 各ダンジョン (ファボル鉱山 / 儀礼場への洞くつ / 命脈の神殿 / 神代の遺構) | walk (dungeon entrance within field) | mechanism CONFIRMED; exact field→dungeon pairing APPROXIMATE

---

# 6. Ver.7 果ての大地ゼニアス (Zenias) — Land at World's End

## Town-list correction
- **アマラーク王国 = アマラーク城下町** (same place; confirmed town).
- **メネト村**, **ムニエカの町** — confirmed towns.
- **キューロピア (Curopia)** is **NOT a Ver.7.0 town** — it is a separate **world/realm** that becomes the setting of **Ver.7.4** (時の妖精 world; birthplace of キュルル). Its in-world town is **マキュリ集落 (Macuri Settlement)**. Reclassify キューロピア as a region, not a Ver.7.0 town.
- The genuine Ver.7.0 arrival hub the brief omitted is **はじまりの地 (Land of Beginning)**.

## ENTRY POINT (CONFIRMED)
You first reach ゼニアス from the **Astoltia surface, オーグリード大陸**: route **ザマ峠 → バカン山道 (a previously-sealed mountain path west of グレン領) → バカンウグレ遺跡 (Bacanugure Ruins)**. Inside the ruins is a **転送装置 (transfer device)** — a relic of the **ジア・クト念晶体** — which, activated during the Ver.7.0 story, transports the party to Zenias, arriving at the hub town **はじまりの地**. From there the アマラーク / メネト / ムニエカ regions can be tackled in any order. Surface convenience warp: ルーラ「勇者姫の石」 and a バシッルーラ point at "バカンウグレ遺跡前."

## NODES
- バカンウグレ遺跡 | Bacanugure Ruins | dungeon/port (transfer gateway) | オーグリード (surface) | 7.0 | CONFIRMED
- はじまりの地 | Land of Beginning | hub town | ゼニアス | 7.0 | CONFIRMED
- アマラーク王国 (＝アマラーク城下町) | Amaraak Kingdom / Castle Town | town | ゼニアス (アマラーク地方) | 7.0 | CONFIRMED
- アマラーク城 | Amaraak Castle | dungeon | ゼニアス (アマラーク地方) | 7.0 | CONFIRMED
- メネト村 | Menet Village | town | ゼニアス | 7.0 | CONFIRMED
- ムニエカの町 | Munieka Town | town | ゼニアス (ムニエカ地方) | 7.0 | CONFIRMED
- キューロピア | Curopia | world/region (NOT 7.0 town) | キューロピア | 7.4 | CONFIRMED as world; APPROXIMATE as "town"
- マキュリ集落 | Macuri Settlement | town | キューロピア | 7.4 | CONFIRMED
- バカン山道 | Bacan Mountain Path | field | ゼニアス (approach) | 7.0 | CONFIRMED
- レストリア平野 | Restoria Plains | field | ゼニアス | 7.0 | CONFIRMED
- シュタール鉱野 | Stahl Ore-field | field | ゼニアス | 7.0 | CONFIRMED
- タービア草原 | Tarbia Grassland | field | ゼニアス | 7.0 | CONFIRMED
- ラランブラ山道 | Laranbra Mountain Path | field | ゼニアス | 7.0 | CONFIRMED
- 結晶の森 | Crystal Forest | field | ゼニアス | 7.0 | CONFIRMED
- ムニエカ地方 / ウォルド地方 | Munieka / Wold regions | field | ゼニアス | 7.0 | CONFIRMED
- ハディン採石場 | Hadin Quarry | dungeon | ゼニアス | 7.0 | CONFIRMED
- 宵の神殿 | Twilight Temple | dungeon | ゼニアス | 7.0 | CONFIRMED
- ゼニスの封宮 | Sealed Shrine of Zenis | dungeon | ゼニアス | 7.0 | CONFIRMED
- 聖湖ゼニート | Sacred Lake Zenith | field/landmark | ゼニアス | 7.0 | CONFIRMED

## EDGES — Zenias
- オーグリード ザマ峠 — バカン山道 — バカンウグレ遺跡 | walk / dolboard (surface travel) | CONFIRMED
- バカンウグレ遺跡 — はじまりの地 (Zenias) | story-gateway: 転送装置 (ジア・クト念晶体 relic) | CONFIRMED
- はじまりの地 — アマラーク王国 | walk (field) / story | CONFIRMED
- はじまりの地 — メネト村 | walk (field) | CONFIRMED
- はじまりの地 — ムニエカの町 | walk (field) | CONFIRMED
- アマラーク王国 — アマラーク城 | walk (story dungeon entry) | CONFIRMED
- アマラーク / メネト / ムニエカ | any-order branching (after hub item received) | CONFIRMED
- intra-Zenias fast travel | 星封の結晶 used instead of ルーラストーン | APPROXIMATE (movement item; from search summary)
- ゼニアス — キューロピア | story-gateway (Ver.7.4, separate world) | CONFIRMED

---

## Modeling notes for the app
- **Each expansion world has its own travel item** that replaces ルーラストーン internally (see cross-region table). Model these as a per-world fast-travel layer; the surface ルーラ network does not reach inside expansion worlds.
- **Entry is a single story-gateway edge per region** from a specific surface anchor (port レンドア / 真Rendacia airspace 奈落の門 / 新エテーネの村 / キラキラ大風車塔 / story-gate to Forlion / バカンウグレ遺跡). Gate these behind the corresponding version flag.
- **Hub topologies differ:** Rendacia = 馬車 hub at グランゼドーラ; Nadragand = travel-door hub いざないの間; Forlion = 転送装置 spokes from フォーリオン・外郭; Zenias = はじまりの地 spokes. Makai/past = mostly walkable field chains + gate-warp.
- **Layer duplication:** Rendacia (偽/真) and the past (present 新エテーネ / past 古代エテーネ) each have mirror/parallel layers. If the app routes to a specific layer, keep 偽/真 and present/past nodes distinct.
- **APPROXIMATE field-to-dungeon adjacencies** (Rendacia second block; Forlion island pairings; Makai ガミルゴ→大審門) were inferred from geography/naming; the per-zone map-image pages on 攻略の虎 / 極限攻略 give exact exits if full adjacency is later needed.
