# Dragon Quest X (ドラゴンクエストX オンライン) — World Map Research

Research for a travel-pathfinding web app. World is modeled as a graph: **nodes = places**, **edges = connections**.

- Research date: 2026-06-21
- Confidence tags: **CONFIRMED** = taken from a source page actually fetched/searched; **APPROXIMATE** = inferred, memory, or unofficial gloss.
- **Naming policy (IMPORTANT):** DQX never received a full official English localization. **Japanese names are the canonical keys.** English names below are descriptive translations / fan romanizations and are **APPROXIMATE** — do not treat them as canonical. Fan sources vary (e.g. Verinard/Verinerd, Jurette/Jurei/Jewelet).
- World name: **アストルティア (Astoltia)** — the surface world of the five starting continents plus the central continent Rendacia.

## Sources fetched (representative)

- Japanese Wikipedia: https://ja.wikipedia.org/wiki/ドラゴンクエストX_目覚めし五つの種族_オンライン (version list, races, continents, central hub)
- Official offline site (world/stage): https://www.dqx.jp/offline/world/stage/ (continents, Rendacia sub-areas, Grand Titus ship)
- 攻略の虎 5-continent map index: https://dragon-quest.jp/ten/map/fild/ (zone/town/dungeon lists)
- 極限攻略 continent maps: https://xn--10-yg4a1a3kyh.jp/dq10_map_o.html (+ _e/_d/_p/_w variants)
- 極限攻略 railway guide: https://kyokugen.info/dq10_offline/dq10off_memo03.html (12 station list)
- IKE movement guide: https://dq10.i-k-e.net/begin/move/ (Zoom Stone, railway, ship, Whoosh)
- Official Ver.6/Ver.7 pages: https://hiroba.dqx.jp/sc/public/ver6 , https://hiroba.dqx.jp/sc/public/ver7
- English Wikipedia: https://en.wikipedia.org/wiki/Dragon_Quest_X (English subtitle translations)

---

## 1. VERSION / CONTENT-PACK GATING

The app filters by which expansion packs the player completed. Each version's new region(s) should be gated behind that version's flag.

| Ver. | Japanese subtitle | English (approx.) | Year | New region(s) unlocked | Conf. |
|------|-------------------|-------------------|------|------------------------|-------|
| **1.x** | 目覚めし五つの種族 | Awakening of the Five Tribes | 2012 | アストルティア base: 5 continents (Ogreed, Eltona, Dwachakka, Pukland, Wena Isles) | CONFIRMED |
| **2.x** | 眠れる勇者と導きの盟友 | The Sleeping Hero and the Guiding Ally | 2013 | **レンダーシア (Rendacia)** central continent (story-split into 表/裏, front/back) | CONFIRMED |
| **3.x** | いにしえの竜の伝承 | Lore of the Ancient Dragon | 2015 | **ナドラガンド (Nadragand)** — dragon world, 5 領界 (realms): 炎/氷/闇/水/嵐 (Fire/Ice/Dark/Water/Storm), reached via 奈落の門 | CONFIRMED |
| **4.x** | 5000年の旅路 遥かなる故郷へ | The 5000-Year Journey, To a Faraway Homeland | 2017 | Time-travel: the **past (~5000 yrs prior)**, 古代エテーネ王国 (Ancient Etene Kingdom), capital 王都キィンベル (Kiinberg) | CONFIRMED |
| **5.x** | いばらの巫女と滅びの神 | The Priestess of Thorns and the God of Destruction | 2019 | **魔界 (Makai / Demon World)**; travel via エテーネルキューブ / アビスジュエル | CONFIRMED |
| **6.x** | 天星の英雄たち | Heroes of the Celestial Stars | 2021 | **天星郷フォーリオン (Forlion)** — floating sky city above Astoltia | CONFIRMED |
| **7.x** | 未来への扉とまどろみの少女 | The Door to the Future and the Slumbering Girl | 2024 | **果ての大地ゼニアス (Zenias, Land at World's End)**; towns アマラーク王国, メネト村, ムニエカの町, キューロピア | CONFIRMED |
| **8.x** | 時空の迷い子たち | The Lost Children of Time and Space | 2026 | Announced as final main-story version; specific new regions not yet verified | APPROXIMATE |

**Premise corrections vs. the original task brief:**
- いにしえの竜の伝承 is **Ver.3**, NOT 2.x. Ver.2 is 眠れる勇者と導きの盟友. (CONFIRMED)
- Ver.4 official spelling: 5000年の旅路 **遥かなる**故郷へ (kanji 遥). (CONFIRMED)
- Ver.7 exists and is 未来への扉とまどろみの少女; there is also a Ver.8.
- ガタラ (Gatara) is on **Dwachakka**, NOT Pukland. (CONFIRMED — see §4)

---

## 2. CONTINENTS / REGIONS OVERVIEW (base game, Ver.1)

All five landmasses are Ver.1. Each is the homeland of one playable race.

| Continent (JP / EN approx.) | Race | Main hub town(s) | Race start village |
|---|---|---|---|
| オーグリード大陸 / Ogreed (mountainous) | オーガ / Ogre | グレン城下町 (Glen), ガートラント城下町 (Gartlant) | ランガーオ村 (Langao) |
| エルトナ大陸 / Eltona (forests, marshes) | エルフ / Elf | 王都カミハルムイ (Kamiharumui), 風の町アズラン (Azuran) | ツスクルの村 (Tsuskuru) |
| ドワチャッカ大陸 / Dwachakka (deserts, volcanos) | ドワーフ / Dwarf | 岳都ガタラ (Gatara), ドルワーム王国 (Dolworm) | アグラニの町 (Agrani) |
| プクランド大陸 / Pukland (flowery, quiet) | プクリポ / Pukripo | メギストリスの都 (Megistris), オルフェアの町 (Orfea) | プクレットの村 (Pukuretto) |
| ウェナ諸島 / Wena Isles (archipelago) | ウェディ / Weddie (Wetling) | ヴェリナード城下町 (Verinard), ジュレットの町 (Jurette) | レーンの村 (Lein) |
| レンダーシア / Rendacia (central, human) — **Ver.2** | (Hero/human) | グランゼドーラ王国 (Granzdoora) | — |

Rendacia (Ver.2) sub-areas: グランゼドーラエリア, アラハギーロエリア, セレドエリア, メルサンディエリア. (CONFIRMED)

---

## 3. CONNECTIVITY MECHANISMS

### Travel systems (CONFIRMED)
- **Adjacent field walk** — fields connect to neighboring fields/towns by physically walking through map exits. This is the base graph adjacency.
- **大陸間鉄道 (Continental Railway)** — 25G. The **inter-continent backbone**. Runs on 大地の箱舟 (the "Ark of the Land"), encircling Astoltia. 12 stations (see below). This is the primary way players move BETWEEN continents.
- **船 / 定期船 (Ship)** — 200G; connects the five continents and Rendacia. The **グランドタイタス号 (Grand Titus)** ferry runs port town **レンドア (Rendor)** ⇄ **レンダーシア (Rendacia)** (boarding pass from 船舶管理局 chief スギム at レンドア南).
- **ルーラストーン (Zoom Stone)** — instant teleport to ONE registered location (registered at churches / いざないの石碑). Player's primary fast-travel.
- **メガルーラストーン (Mega Zoom Stone)** — multi-destination zoom; グランゼドーラ inn serves as the registration hub (also unlocks Rendacia zoom).
- **バシルーラ屋 (Whoosh service)** — 50G, flies you to any Zoom-registered location. NPCs: バシっ娘バンリィ at **レンドア南**, バシっ娘ランリィ at **メギストリスの都**.
- **旅の扉 / コンテンツガイド warp (Travel Door)** — content-guide teleport (door-effect) to event/content destinations.
- **馬車 (Stagecoach/Carriage)** — INTRA-continental transport, 25G (free in Rendacia, which has no railway). Connects town gates to nearby villages/field rest-stops (e.g. ジュレットの町 ⇄ レーンの村).
- **旅の扉 also exist as localized shortcuts** inside dungeons and within towns (神カラクリ); they are NOT the inter-continent method.

### Inter-continent backbone: railway stations (CONFIRMED, 12 stations)
Each continent has 2 stations (a small-nation town + a great-nation capital). Rendacia line has レンドア + ラッカラン.

| Continent | Station 1 | Station 2 (gated by key emblem) |
|---|---|---|
| Ogreed | グレン城下町駅 | ガートラント城駅 (赤エンブレム) |
| Wena | ジュレット駅 | ヴェリナード城駅 (銀エンブレム) |
| Eltona | アズラン駅 | 王都カミハルムイ駅 (桜エンブレム) |
| Dwachakka | 岳都ガタラ駅 | ドルワーム王国駅 (金エンブレム) |
| Pukland | オルフェア駅 | メギストリスの都駅 (紫エンブレム) |
| Rendacia line | 港町レンドア駅 | 娯楽島ラッカラン駅 |

### Central hub(s)
- **娯楽島ラッカラン (Rakkaran entertainment island)** — casino/colosseum island, central railway node; reachable only by railway.
- **港町レンドア (Rendor)** — ferry hub to Rendacia (Grand Titus) + Whoosh NPC + railway station.
- **グランゼドーラ (Granzdoora)** — Rendacia capital; inn is the Mega-Zoom registration hub.

---

## 4. KEY HUB TOWNS (zoom-to destinations)

Five race-start villages + the two-town pair per continent + central hubs. These are the high-priority nodes a player would "zoom to":
グレン城下町, ガートラント城下町, 王都カミハルムイ, 風の町アズラン, 岳都ガタラ, ドルワーム王国, メギストリスの都, オルフェアの町, ヴェリナード城下町, ジュレットの町, plus 港町レンドア, 娯楽島ラッカラン, グランゼドーラ王国.

---

## NODES

Format: `JP name | EN (approx.) | type | continent | version | confidence`

Types: town, field, dungeon, hub, station, port.

### Ogreed (Ver.1)
- ランガーオ村 | Langao Village | town | Ogreed | 1.x | CONFIRMED
- グレン城下町 | Glen Castle Town | town/hub | Ogreed | 1.x | CONFIRMED
- グレン城 | Glen Castle | town | Ogreed | 1.x | CONFIRMED
- ガートラント城下町 | Gartlant Castle Town | town/hub | Ogreed | 1.x | CONFIRMED
- ガートラント城 | Gartlant Castle | town | Ogreed | 1.x | CONFIRMED
- 獅子門 | Lion's Gate | town(minor) | Ogreed | 1.x | CONFIRMED
- 入り江の集落 | Cove Settlement | town(minor) | Ogreed | 1.x | CONFIRMED
- ランガーオ山地 | Langao Highlands | field | Ogreed | 1.x | CONFIRMED
- グレン領東 | Glen Territory East | field | Ogreed | 1.x | CONFIRMED
- グレン領西 | Glen Territory West | field | Ogreed | 1.x | CONFIRMED
- ベコン渓谷 | Bekon Ravine | field | Ogreed | 1.x | CONFIRMED
- ランドンフット | Landon Foot | field | Ogreed | 1.x | CONFIRMED
- ランドン山脈 | Landon Mountains | field | Ogreed | 1.x | CONFIRMED
- ザマ峠 | Zama Pass | field | Ogreed | 1.x | CONFIRMED
- ガートラント領 | Gartlant Territory | field | Ogreed | 1.x | CONFIRMED
- ギルザッド地方 | Gilzad Region | field | Ogreed | 1.x | CONFIRMED
- オルセコ高地 | Orseco Heights | field | Ogreed | 1.x | CONFIRMED
- バドリー岩石地帯 | Badley Rocky Zone | field | Ogreed | 1.x | CONFIRMED
- ラギ雪原 | Lagi Snowfield | field | Ogreed | 1.x | CONFIRMED
- ゲルト海峡 | Gelt Strait | field | Ogreed | 1.x | CONFIRMED
- ゴズ渓谷 | Goz Ravine | field | Ogreed | 1.x | CONFIRMED
- ロンダの氷穴 | Ronda Ice Cave | dungeon | Ogreed | 1.x | CONFIRMED
- ナグアの洞くつ | Nagua Cave | dungeon | Ogreed | 1.x | CONFIRMED
- ダズの岩穴 | Daz Rock Cave | dungeon | Ogreed | 1.x | CONFIRMED
- 海賊のアジト跡 | Pirates' Hideout Ruins | dungeon | Ogreed | 1.x | CONFIRMED
- 古代オルセコ闘技場 | Ancient Orseco Colosseum | dungeon | Ogreed | 1.x | CONFIRMED
- 狩人のほら穴 | Hunter's Cave | dungeon | Ogreed | 1.x | CONFIRMED
- トガス岩道 | Togas Rock Path | dungeon | Ogreed | 1.x | CONFIRMED
- ガズバランの封洞 | Gazbaran Sealed Cave | dungeon | Ogreed | 1.x | CONFIRMED

### Eltona (Ver.1)
- ツスクルの村 | Tsuskuru Village | town | Eltona | 1.x | CONFIRMED
- 王都カミハルムイ | Royal Capital Kamiharumui | town/hub | Eltona | 1.x | CONFIRMED
- カミハルムイ城 | Kamiharumui Castle | town | Eltona | 1.x | CONFIRMED
- 風の町アズラン | Wind Town Azuran | town/hub | Eltona | 1.x | CONFIRMED
- 木かげの集落 | Kokage Settlement | town(minor) | Eltona | 1.x | CONFIRMED
- 山間の関所 | Mountain Checkpoint | town(minor) | Eltona | 1.x | CONFIRMED
- ガケっぷち村 | Cliff-Edge Village | town(minor) | Eltona | 1.x | CONFIRMED
- ツスクル平野 | Tsuskuru Plains | field | Eltona | 1.x | CONFIRMED
- 久遠の森 | Eternal Forest | field | Eltona | 1.x | CONFIRMED
- キリカ草原 | Kirika Grassland | field | Eltona | 1.x | CONFIRMED
- アズラン地方 | Azuran Region | field | Eltona | 1.x | CONFIRMED
- イナミノ街道 | Inamino Highway | field | Eltona | 1.x | CONFIRMED
- スイゼン湿原 | Suizen Wetland | field | Eltona | 1.x | CONFIRMED
- カミハルムイ領南 | Kamiharumui Dom. South | field | Eltona | 1.x | CONFIRMED
- カミハルムイ領北 | Kamiharumui Dom. North | field | Eltona | 1.x | CONFIRMED
- 夢幻の森 | Dream Forest | field | Eltona | 1.x | CONFIRMED
- 落陽の草原 | Sunset Grassland | field | Eltona | 1.x | CONFIRMED
- 呪われた大地 | Cursed Land | field | Eltona | 1.x | CONFIRMED
- モリナラ大森林 | Morinara Great Forest | field | Eltona | 1.x | CONFIRMED
- スイの塔 | Sui Tower | dungeon | Eltona | 1.x | CONFIRMED
- スイのやしろ | Sui Shrine | dungeon | Eltona | 1.x | CONFIRMED
- 捨てられた城 | Abandoned Castle | dungeon | Eltona | 1.x | CONFIRMED
- モリナラ地下洞 | Morinara Underground Cave | dungeon | Eltona | 1.x | CONFIRMED
- 謎の地下迷宮 | Mysterious Underground Labyrinth | dungeon | Eltona | 1.x | CONFIRMED

### Dwachakka (Ver.1)
- アグラニの町 | Agrani | town | Dwachakka | 1.x | CONFIRMED
- 岳都ガタラ | Mountain City Gatara | town/hub | Dwachakka | 1.x | CONFIRMED
- ドルワーム王国 | Dolworm Kingdom | town/hub | Dwachakka | 1.x | CONFIRMED
- モガレキャンプ | Mogare Camp | town(minor) | Dwachakka | 1.x | CONFIRMED
- オアシスの隊商宿 | Oasis Caravan Inn | town(minor) | Dwachakka | 1.x | CONFIRMED
- 商人たちのテント | Merchants' Tent | town(minor) | Dwachakka | 1.x | CONFIRMED
- ラニアッカ断層帯 | Raniakka Fault Zone | field | Dwachakka | 1.x | CONFIRMED
- モガリム街道 | Mogarim Highway | field | Dwachakka | 1.x | CONFIRMED
- ガタラ原野 | Gatara Moor | field | Dwachakka | 1.x | CONFIRMED
- カルデア山道 | Caldea Mountain Path | field | Dwachakka | 1.x | CONFIRMED
- ゴブル砂漠東 | Goble Desert East | field | Dwachakka | 1.x | CONFIRMED
- ゴブル砂漠西 | Goble Desert West | field | Dwachakka | 1.x | CONFIRMED
- ボロヌス溶岩流 | Boronus Lava Flow | field | Dwachakka | 1.x | CONFIRMED
- ザグバン丘陵 | Zaguban Hills | field | Dwachakka | 1.x | CONFIRMED
- エゼソル峡谷 | Ezesol Gorge | field | Dwachakka | 1.x | CONFIRMED
- サーマリ高原 | Thermari Highlands | field | Dwachakka | 1.x | CONFIRMED
- ダラズ採掘場 | Daraz Mine | field | Dwachakka | 1.x | CONFIRMED
- デマトード高地 | Dematode Heights | field | Dwachakka | 1.x | CONFIRMED
- アクロニア鉱山 | Acronia Mine | dungeon | Dwachakka | 1.x | CONFIRMED
- カルデア洞穴 | Caldea Cave | dungeon | Dwachakka | 1.x | CONFIRMED
- ウルベア地下遺跡 | Urbea Underground Ruins | dungeon | Dwachakka | 1.x | CONFIRMED
- カルサドラ火山 | Calsadra Volcano | dungeon | Dwachakka | 1.x | CONFIRMED
- ボロヌスの穴 | Boronus Pit | dungeon | Dwachakka | 1.x | CONFIRMED
- ラニ大洞穴 | Rani Great Cave | dungeon | Dwachakka | 1.x | CONFIRMED
- モガレの洞くつ | Mogare Cave | dungeon | Dwachakka | 1.x | CONFIRMED
- グルグ地下道 | Gurug Underpass | dungeon | Dwachakka | 1.x | CONFIRMED
- 砂岩の洞くつ | Sandstone Cave | dungeon | Dwachakka | 1.x | CONFIRMED
- 最果ての地下遺跡 | Farthest Underground Ruins | dungeon | Dwachakka | 1.x | CONFIRMED
- ダラリア砂岩遺跡 | Dalaria Sandstone Ruins | dungeon | Dwachakka | 1.x | CONFIRMED

### Pukland (Ver.1)
- プクレットの村 | Pukuretto Village | town | Pukland | 1.x | CONFIRMED
- メギストリスの都 | Megistris City | town/hub | Pukland | 1.x | CONFIRMED
- メギストリス城 | Megistris Castle | town | Pukland | 1.x | CONFIRMED
- オルフェアの町 | Orfea Town | town/hub | Pukland | 1.x | CONFIRMED
- 妖精図書館 | Fairy Library | town(minor) | Pukland | 1.x | CONFIRMED
- ピィピのお宿 | Pipi's Inn | town(minor) | Pukland | 1.x | CONFIRMED
- キラキラ大風車塔 | Kirakira Great Windmill Tower | town(minor) | Pukland | 1.x | CONFIRMED
- 荒野の休憩所 | Wilderness Rest Stop | town(minor) | Pukland | 1.x | CONFIRMED
- プクレット地方 | Pukuretto Region | field | Pukland | 1.x | CONFIRMED
- ポーポラ地方 | Popora Region | field | Pukland | 1.x | CONFIRMED
- オルフェア地方東 | Orfea Region East | field | Pukland | 1.x | CONFIRMED
- オルフェア地方西 | Orfea Region West | field | Pukland | 1.x | CONFIRMED
- リンクル地方 | Rinkle Region | field | Pukland | 1.x | CONFIRMED
- 風車の丘 | Windmill Hill | field | Pukland | 1.x | CONFIRMED
- メギストリス領 | Megistris Territory | field | Pukland | 1.x | CONFIRMED
- ポポリアきのこ山 | Poporia Mushroom Mtn | field | Pukland | 1.x | CONFIRMED
- エピステーサ丘陵 | Ephistesa Hills | field | Pukland | 1.x | CONFIRMED
- チョッピ荒野 | Choppi Wasteland | field | Pukland | 1.x | CONFIRMED
- 賢者の隠れ家 | Sage's Hideaway | dungeon | Pukland | 1.x | CONFIRMED
- けがれの谷 | Valley of Defilement | dungeon | Pukland | 1.x | CONFIRMED
- ミュルエルの森 | Myruel Forest | dungeon | Pukland | 1.x | CONFIRMED
- ポポラパの洞くつ | Poporapa Cave | dungeon | Pukland | 1.x | CONFIRMED
- ペシュヤ地下空洞 | Peshuya Underground Cavity | dungeon | Pukland | 1.x | CONFIRMED
- オルッパ地下洞くつ | Oruppa Underground Cave | dungeon | Pukland | 1.x | CONFIRMED
- フェルアバの洞くつ | Feruaba Cave | dungeon | Pukland | 1.x | CONFIRMED
- プペラトンネル | Pupera Tunnel | dungeon | Pukland | 1.x | CONFIRMED
- メギラザの洞くつ | Megiraza Cave | dungeon | Pukland | 1.x | CONFIRMED

### Wena Isles (Ver.1)
- レーンの村 | Lein Village | town | Wena | 1.x | CONFIRMED
- ジュレットの町 | Jurette Town | town/hub | Wena | 1.x | CONFIRMED
- ヴェリナード城下町 | Verinard Castle Town | town/hub | Wena | 1.x | CONFIRMED
- ヴェリナード城 | Verinard Castle | town | Wena | 1.x | CONFIRMED
- 祈りの宿 | Prayer Inn | town(minor) | Wena | 1.x | CONFIRMED
- 海辺の交易所 | Seaside Trading Post | town(minor) | Wena | 1.x | CONFIRMED
- 密林の野営地 | Jungle Encampment | town(minor) | Wena | 1.x | CONFIRMED
- コルット地方 | Korutto Region | field | Wena | 1.x | CONFIRMED
- レーナム緑野 | Lenam Green Field | field | Wena | 1.x | CONFIRMED
- シエラ巡礼地 | Sierra Pilgrimage Site | field | Wena | 1.x | CONFIRMED
- ミューズ海岸 | Muse Coast | field | Wena | 1.x | CONFIRMED
- ラーディス王島 | Ladis Royal Isle | field | Wena | 1.x | CONFIRMED
- 猫島 | Cat Island | field | Wena | 1.x | CONFIRMED
- ジュレー島上層 | Juree Island Upper | field | Wena | 1.x | CONFIRMED
- キュララナ海岸 | Kyurarana Coast | field | Wena | 1.x | CONFIRMED
- ヴェリナード領南 | Verinard Dom. South | field | Wena | 1.x | CONFIRMED
- ヴェリナード領北 | Verinard Dom. North | field | Wena | 1.x | CONFIRMED
- ヴェリナード領西 | Verinard Dom. West | field | Wena | 1.x | CONFIRMED
- ヴァース大山林 | Verth Great Forest | field | Wena | 1.x | CONFIRMED
- ブーナー熱帯雨林 | Buner Rainforest | field | Wena | 1.x | CONFIRMED
- クエド丘陵 | Quedo Hills | field | Wena | 1.x | CONFIRMED
- ケラコーナ原生林 | Keracona Primeval Forest | field | Wena | 1.x | CONFIRMED
- 浜辺の洞くつ | Beach Cave | dungeon | Wena | 1.x | CONFIRMED
- 地底湖の洞くつ | Underground Lake Cave | dungeon | Wena | 1.x | CONFIRMED
- ジュレー島下層大空洞 | Juree Island Lower Cavern | dungeon | Wena | 1.x | CONFIRMED
- 知恵の眠る遺跡 | Ruins of Sleeping Wisdom | dungeon | Wena | 1.x | CONFIRMED
- 永遠の地下迷宮 | Eternal Underground Labyrinth | dungeon | Wena | 1.x | CONFIRMED
- 詩歌の遺跡 | Poetry Ruins | dungeon | Wena | 1.x | CONFIRMED
- ジュレリア地下廃坑 | Jureria Abandoned Mine | dungeon | Wena | 1.x | CONFIRMED
- 海のとける洞くつ | Sea-Melting Cave | dungeon | Wena | 1.x | CONFIRMED
- ジュレイダ連塔遺跡 | Jureida Tower Ruins | dungeon | Wena | 1.x | CONFIRMED

### Central / Rendacia (Ver.2)
- 港町レンドア | Port Town Rendor | port/hub/station | Rendacia | 2.x | CONFIRMED
- 娯楽島ラッカラン | Rakkaran Entertainment Island | hub/station | Rendacia | 2.x | CONFIRMED
- グランゼドーラ王国 | Granzdoora Kingdom | town/hub | Rendacia | 2.x | CONFIRMED
- アラハギーロ王国 | Arahagiro Kingdom | town | Rendacia | 2.x | CONFIRMED
- セレドの町 | Sered Town | town | Rendacia | 2.x | CONFIRMED
- メルサンディ村 | Mersandi Village | town | Rendacia | 2.x | CONFIRMED

### Expansion regions (region-level nodes; sub-zones not enumerated here)
- ナドラガンド | Nadragand (5 realms: 炎/氷/闇/水/嵐) | region | — | 3.x | CONFIRMED
- 古代エテーネ王国 / 王都キィンベル | Ancient Etene Kingdom / Kiinberg | region | — | 4.x | CONFIRMED
- 魔界 | Makai (Demon World) | region | — | 5.x | CONFIRMED
- 天星郷フォーリオン | Forlion (sky city) | region | — | 6.x | CONFIRMED
- 果ての大地ゼニアス | Zenias (Land at World's End) | region | — | 7.x | CONFIRMED

---

## EDGES

Format: `Place A — Place B | mechanism | confidence`

### Inter-continent backbone — railway (大陸間鉄道, 25G)
All 12 stations are mutually reachable on the railway loop. Model as a hub-clique among stations (or a ring; the line "encircles" Astoltia). Stations:
グレン城下町, ガートラント城下町, ジュレットの町, ヴェリナード城下町, 風の町アズラン, 王都カミハルムイ, 岳都ガタラ, ドルワーム王国, オルフェアの町, メギストリスの都, 港町レンドア, 娯楽島ラッカラン.
- (each station) — (each station) | railway 大陸間鉄道 | CONFIRMED

### Inter-continent ship
- 港町レンドア — レンダーシア(グランゼドーラ) | ship グランドタイタス号 (定期船) | CONFIRMED
- (five continents) — レンダーシア | ship 200G | CONFIRMED (exact per-port endpoints APPROXIMATE)

### Whoosh / Zoom (global teleport — not adjacency, but reachability)
- (any Zoom-registered town) — (player position) | ルーラストーン / メガルーラストーン | CONFIRMED
- バシっ娘 (レンドア南 / メギストリスの都) — (any Zoom-registered place) | バシルーラ 50G | CONFIRMED

### Ogreed adjacency (walk)
- ランガーオ村 — ランガーオ山地 | adjacent field | CONFIRMED
- ランガーオ山地 — 獅子門 | adjacent field | CONFIRMED
- 獅子門 — グレン領東 | adjacent field | CONFIRMED
- グレン領東 — グレン城下町 | adjacent (town exit) | CONFIRMED
- グレン城下町 — グレン領西 | adjacent (town exit) | CONFIRMED
- グレン領西 — ベコン渓谷 | adjacent field | CONFIRMED
- グレン領東 — グレン領西 | adjacent field | CONFIRMED
- グレン領東 — ゲルト海峡 | adjacent field | CONFIRMED
- グレン領東 — 獅子門 | adjacent (関所) | CONFIRMED
- ランガーオ山地 — ラギ雪原 | adjacent field | CONFIRMED
- ゲルト海峡 — ランドンフット | adjacent (town) | CONFIRMED
- ゲルト海峡 — ランドン山脈 | adjacent field | CONFIRMED
- グレン城下町 — グレン城 | internal | CONFIRMED
- ガートラント城下町 — ガートラント領 | adjacent (town exit) | APPROXIMATE
- ガートラント城下町 — ガートラント城 | internal | CONFIRMED

### Eltona adjacency (walk)
- ツスクルの村 — ツスクル平野 | adjacent (town exit) | CONFIRMED
- ツスクル平野 — キリカ草原 | adjacent field | CONFIRMED
- ツスクル平野 — 久遠の森 | adjacent field | CONFIRMED
- キリカ草原 — アズラン地方 | adjacent field | CONFIRMED
- キリカ草原 — モリナラ大森林 | adjacent field | CONFIRMED
- イナミノ街道 — カミハルムイ領南 | adjacent field | CONFIRMED
- カミハルムイ領南 — カミハルムイ領北 | adjacent field | CONFIRMED
- 木かげの集落(アズラン地方) — キリカ草原 | adjacent (NE) | CONFIRMED
- 木かげの集落(アズラン地方) — モリナラ大森林 | adjacent (N) | CONFIRMED
- 木かげの集落(アズラン地方) — スイゼン湿原 | adjacent (SE) | CONFIRMED
- 木かげの集落(アズラン地方) — イナミノ街道 | adjacent (SW) | CONFIRMED
- 風の町アズラン — アズラン地方 | adjacent (town exit) | CONFIRMED
- 山間の関所 — カミハルムイ領南 | adjacent (stagecoach/gate) | CONFIRMED
- カミハルムイ領南 — アズラン地方 | adjacent field | CONFIRMED
- アズラン地方 — スイゼン湿原 | adjacent field | CONFIRMED
- スイゼン湿原 — 落陽の草原 | adjacent field | CONFIRMED
- 王都カミハルムイ — カミハルムイ領南 | adjacent (town exit) | APPROXIMATE
- 王都カミハルムイ — カミハルムイ城 | internal | CONFIRMED

### Dwachakka adjacency (walk)
- 岳都ガタラ — ガタラ原野 | adjacent (town exit) | CONFIRMED
- ガタラ原野 — カルデア山道 | adjacent field | CONFIRMED
- カルデア山道 — ゴブル砂漠東 | adjacent field | CONFIRMED
- ゴブル砂漠東 — ドルワーム王国 | adjacent (town entrance) | CONFIRMED
- ゴブル砂漠東 — オアシスの隊商宿 | internal/adjacent | CONFIRMED
- アグラニの町 — (Dwachakka field) | adjacent (town exit) | APPROXIMATE

### Pukland adjacency (walk)
- オルフェアの町 — オルフェア地方西 | adjacent (town exit) | CONFIRMED
- オルフェア地方西 — 風車の丘 | adjacent field | CONFIRMED
- 風車の丘 — メギストリス領 | adjacent field | CONFIRMED
- メギストリス領 — メギストリスの都 | adjacent (town entrance) | CONFIRMED
- メギストリスの都 — メギストリス城 | internal | CONFIRMED
- オルフェアの町 — オルフェア地方東 | adjacent (town exit) | APPROXIMATE
- プクレットの村 — プクレット地方 | adjacent (town exit) | APPROXIMATE

### Wena adjacency (walk)
- ジュレットの町 — ジュレー島上層 | adjacent (east town exit) | CONFIRMED
- ジュレットの町 — レーンの村 | 馬車 stagecoach | CONFIRMED
- ジュレー島上層 — キュララナ海岸 | adjacent (N) | CONFIRMED
- ジュレー島上層 — ジュレリア地下廃坑 | adjacent (N) | CONFIRMED
- キュララナ海岸 — ヴェリナード領南 | adjacent field | CONFIRMED
- レーナム緑野 — コルット地方 | adjacent field | CONFIRMED
- レーナム緑野 — シエラ巡礼地 | adjacent field | CONFIRMED
- コルット地方 — レーンの村 | adjacent (village) | CONFIRMED
- ヴェリナード城下町 — ヴェリナード領南 | adjacent (town exit) | CONFIRMED
- ヴェリナード城下町 — ヴェリナード領北 | adjacent (town exit) | CONFIRMED
- ヴェリナード領南 — ヴェリナード領西 | adjacent field | CONFIRMED
- ヴェリナード領北 — ヴァース大山林 | adjacent field | CONFIRMED
- ブーナー熱帯雨林 — ヴァース大山林 | adjacent field | CONFIRMED
- ブーナー熱帯雨林 — ケラコーナ原生林 | adjacent field | CONFIRMED
- ヴェリナード城下町 — ヴェリナード城 | internal | CONFIRMED
- ラーディス王島 — (Wena network) | UNCONFIRMED (separate island; likely ship/旅の扉) | APPROXIMATE

### Rendacia (no railway; stagecoach 馬車 from town gates)
- 港町レンドア — グランゼドーラ王国 | ship (Grand Titus) | CONFIRMED
- グランゼドーラ王国 — (Rendacia field) | adjacent / 馬車 stagecoach | CONFIRMED (Rendacia uses stagecoaches, not rail)
- (Rendacia towns) — (Rendacia fields) | 馬車 stagecoach from town gates | CONFIRMED (specific pairings APPROXIMATE)

---

## Modeling notes for the app
- **Two edge classes:** (a) physical adjacency (walk between neighboring map cells) and (b) fast-travel (railway / ship / Zoom / Whoosh). Pathfinding cost differs: rail is cheap and cross-continent; Zoom is near-instant but limited to registered points.
- **Treat the railway as the inter-continent backbone.** Without rail/Zoom, continents are only linked to Rendacia by ship; the five continents are NOT walkable to each other.
- **Key-emblem gating:** the second station per continent (and some progression) is gated behind story key emblems. If the app models early-game vs. completed players, the gated stations (ガートラント, ヴェリナード, カミハルムイ, ドルワーム, メギストリス) should carry a key-emblem flag.
- **Castle towns vs. castles:** sources list 城下町 (castle town) and 城 (castle) as separate map nodes; keep them distinct if pathfinding routes to specific destinations.
- **Adjacency completeness:** the adjacency edges above are a well-confirmed representative subset around the major hubs (per task scope). Full per-field adjacency for all ~60+ base fields is not exhaustively enumerated here; the 攻略の虎 / 極限攻略 per-field map pages give exits for each remaining field if full coverage is later needed.
- **Expansion sub-zones** (Ver.3–7 internal fields) are represented at region granularity only; expand per-version if the app needs them.
