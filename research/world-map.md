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


## Adjacency audit

Reviewed the 17 B1 and 54 B2 findings in the previous verifier report. A named
stop can be a searchable destination within a larger map. In those cases the
route crosses the field boundary and continues to the stop. Story requirements
within a patch are included in route instructions where the graph has no
individual quest tracking.

### Existing walk links (B1)

| # | Pair | Decision | Sources |
| --- | --- | --- | --- |
| 1 | はじまりの地 ↔ ムニエカの町 | Route through Restoria Plains and Munieka Region. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_02.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_05.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_03.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_04.html) |
| 2 | はじまりの地 ↔ メネト村 | Route through Restoria Plains and Larambla Trail. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_02.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_14.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_03.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_13.html) |
| 3 | アラハギーロ地方 ↔ リンジャハル海岸 | Route through Waterfall Village and Celedot Mountain Pass. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_l23.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_l14.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_l19.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_l16.html) |
| 4 | エテーネ王国領 ↔ 自由人の集落 | Route through Tiplone Highlands, which is available in 4.0. The 4.5 requirement on its map page applies to Mades Temple. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v4_04.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v4_10.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v4_07.html) |
| 5 | カミハルムイ城 ↔ カミハルムイ領北 | Walk through Kamiharmui City between the castle and the northern field. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e12.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e13.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_e11.html) |
| 6 | グランゼドーラ領 ↔ コニウェア平原 | Route through Three Way Gate and the two Revule highways. The checkpoint gate requires the three butterflies. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_l27.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_l5.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_l6.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_l25.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_l26.html) |
| 7 | グランゼドーラ領 ↔ ゼドラ洞 | Enter Zedra Cave from Rovos Highlands. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_l27.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_l32.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_l28.html) |
| 8 | ザード遺跡 ↔ ゼクレス魔導国 | Enter Zard Ruins from Jyarimbaha Desert. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_16.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_05.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_13.html) |
| 9 | ゼクレス魔導国 ↔ 大審門 | Route through Gerhena Field and both halves of Belvain Forest. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_05.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_02.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_01.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_03.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_04.html) |
| 10 | ツスクルの村 ↔ 謎の地下迷宮 | Keep the village entrance and add the Quest 191 note. The wiki’s dungeon link points to Tsuskuru Plains even though its text says Tsuskuru Village. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e1.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e20.html), [Quest](https://xn--10-yg4a1a3kyh.jp/dq10_quest_no191.html) |
| 11 | トポルの村 ↔ 大審門 | Route through Gerhena Field, Belvain Forest West, and Gaussia Woodlands. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_28.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_02.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_01.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_03.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_27.html) |
| 12 | バルディスタ要塞 ↔ 大審門 | Route through Gerhena Field and Valdia Mountains. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_11.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_02.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_01.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_07.html) |
| 13 | ファボル鉱山 ↔ 試みの荒野 | Enter Fabol Mine from Shining Meadow. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v6_09.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v6_02.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v6_03.html) |
| 14 | フェザリアス山 ↔ 赤熱の荒野 | Enter Featherias Mountain from the Valley of Fire. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v3_12.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v3_06.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v3_11.html) |
| 15 | ムニエカの町 ↔ 宵の神殿 | Route through Munieka Region, Restoria Plains, and Larambla Trail. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_05.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_15.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_04.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_03.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_13.html) |
| 16 | メルサンディ穀倉帯 ↔ 三門の関所 | Route through Wald Headwaters. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_l8.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_l6.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_l7.html) |
| 17 | レストリア平野 ↔ 結晶の森 | Enter Crystalline Forest from Munieka Region. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_03.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_06.html), [Route](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_04.html) |

### Candidate missing connections (B2)

| # | Pair | Decision | Sources |
| --- | --- | --- | --- |
| 1 | はじまりの地 ↔ バカン山道 | Keep the route through Bakangre Ruins and its transfer device. The Bakan map links to the device’s destination. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_02.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_01.html), [Guide](https://dq10.i-k-e.net/story/ver7_0/) |
| 2 | アクロニア鉱山 ↔ アグラニの町 | Add the entrance from the lower level of Agrani. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d3.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d1.html) |
| 3 | アペカの村 ↔ 赤熱の荒野 | Add the direct walk in the Fire Realm, available in 3.1. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v3_07.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v3_06.html), [Guide](https://dragon-quest.jp/ten/chart/ver3_1/01.php) |
| 4 | エゼソル峡谷 ↔ モガレキャンプ | The camp shares the Mogarim Highway map. The field already connects to Ezesol Canyon. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d19.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d4.html) |
| 5 | エピステーサ丘陵 ↔ 荒野の休息所 | The retreat shares the Choppi Wilderness map, which already connects to Epistesa Hills. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_p22.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_p20.html) |
| 6 | オアシスの隊商宿 ↔ カルサドラ火山 | The inn shares Goble Desert East. The volcano entrance is in that desert. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d10.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d13.html) |
| 7 | オアシスの隊商宿 ↔ カルデア山道 | The inn shares Goble Desert East, which already connects to Chaldea Mountain Road. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d10.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d7.html) |
| 8 | オアシスの隊商宿 ↔ デマトード高地 | The inn shares Goble Desert East, which already connects to Dematode Highlands. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d10.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d24.html) |
| 9 | オアシスの隊商宿 ↔ ドルワーム王国 | The inn shares Goble Desert East, which already connects to Dolworm. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d10.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d11.html) |
| 10 | オアシスの隊商宿 ↔ 商人たちのテント | The two stops are on opposite Goble Desert maps. Keep the route across the desert border. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d10.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d14.html) |
| 11 | オルッパ地下洞窟 ↔ ピィピのお宿 | The inn is within Orphea Region East. The cave entrance is on that field map. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_p6.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_p3.html) |
| 12 | オルフェアの町 ↔ ピィピのお宿 | Keep the walk through Orphea Region East. The carriage from outside town serves the inn after a prior visit. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_p7.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_p3.html), [Guide](https://hiroba.dqx.jp/sc/public/playguide/guide_4_3) |
| 13 | カミハルムイ領北 ↔ ガケっぷち村 | Precipice Village is in Sunset Meadow. The northern territory connects to the meadow. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e13.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e16.html) |
| 14 | カミハルムイ領南 ↔ 山間の関所 | The checkpoint is on Inamino Highway. Walk via the highway and remove the unsupported carriage between these nodes. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e10.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e9.html) |
| 15 | ガケっぷち村 ↔ 呪われた大地 | Precipice Village is in Sunset Meadow. The meadow connects to the Cursed Land. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e16.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e17.html) |
| 16 | ガタラ原野 ↔ モガレキャンプ | The camp shares Mogarim Highway. The highway already connects to Gatara Fields. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d5.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d4.html) |
| 17 | ガートラント領 ↔ 入り江の集落 | Cove Village is in Gilzad Region. Gartlant Territory connects to the region. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_o24.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_o27.html) |
| 18 | キュララナ海岸 ↔ 海辺の交易所 | Route across the ferry from Culalana Coast to the pier by Beach Trading Post. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w12.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w13.html), [Guide](https://gameranbu.jp/dqx/6f6675ba8c0f423e8630) |
| 19 | キリカ草原 ↔ 木かげの集落 | Treeshade Village is in Azlan Region. Kirika Steppe connects to the region. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e4.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e5.html) |
| 20 | グレン領西 ↔ バカン山道 | Add the walking entrance from Glen West at A-8, gated to Version 7. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_o9.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_01.html), [Guide](https://kinok.blog/guren_ryou_nishi/) |
| 21 | ケラコーナ原生林 ↔ 密林の野営地 | Jungle Camp is in Booner Rainforest. Change the rainforest crossing to the ferry at G-7. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w23.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w19.html), [Guide](https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E6%B8%A1%E3%81%97%E5%AE%88%E3%80%91) |
| 22 | コルット地方 ↔ 祈りの宿 | Prayer Inn is in Lenam Fields. Colt Region already connects to the fields. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w2.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w4.html) |
| 23 | ザード遺跡 ↔ ジャリムバハ砂漠 | Add the cave entrance from Jyarimbaha Desert. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_16.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v5_13.html) |
| 24 | シエラ巡礼地 ↔ 祈りの宿 | Prayer Inn is in Lenam Fields. Sierra Shrinelands connects to the fields. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w24.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w4.html) |
| 25 | スイゼン湿原 ↔ 山間の関所 | The checkpoint is on Inamino Highway. Suizen Marsh connects to the highway. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e7.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e9.html) |
| 26 | スイゼン湿原 ↔ 木かげの集落 | Treeshade Village is in Azlan Region. Suizen Marsh connects to the region. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e7.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e5.html) |
| 27 | セレドの町 ↔ ダーマ神殿 | Add the walk from Celed to the Abbey in False Rendacia. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_l17.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_l18.html), [Guide](https://xn--10-yg4a1a3kyh.jp/dq10_chart_l6.html) |
| 28 | ツスクル平野 ↔ 謎の地下迷宮 | Keep the Quest 191 entrance through Tsuskuru Village. The wiki’s href points to the plains. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e2.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e20.html), [Guide](https://dq10.i-k-e.net/quest/ostory/tsusu/) |
| 29 | ティプローネ高地 ↔ バントリユ地方 | Add the Bantryu Region exit from Tiplone Highlands. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v4_07.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v4_02.html) |
| 30 | ティプローネ高地 ↔ 自由人の集落 | Add the Freedom Village exit from Tiplone Highlands. Both are accessible in 4.0. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v4_07.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v4_10.html), [Guide](https://dragon-quest.jp/ten/chart/ver4_0/05.php) |
| 31 | トガス岩道 ↔ 入り江の集落 | Cove Village is in Gilzad Region. Togas Trail connects to the region. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_o37.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_o27.html) |
| 32 | ピィピのお宿 ↔ ポポリアきのこ山 | The inn is in Orphea Region East. Mushroom Mountain connects to the field. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_p3.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_p4.html) |
| 33 | ピィピのお宿 ↔ ポーポラ地方 | The inn is in Orphea Region East. Popola Region connects to the field. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_p3.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_p2.html) |
| 34 | ファボル鉱山 ↔ 輝きの草原 | Add the mine entrance from Shining Meadow. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v6_09.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v6_03.html) |
| 35 | フォーリオン外郭 ↔ 天涙の大水源 | Keep the existing blue transfer gate from Outer Fourion. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v6_13.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v6_05.html) |
| 36 | フォーリオン外郭 ↔ 豊穣の密林 | Keep the existing green transfer gate from Outer Fourion. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v6_13.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v6_04.html) |
| 37 | フォーリオン外郭 ↔ 輝きの草原 | Keep the existing yellow transfer gate from Outer Fourion. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v6_13.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v6_03.html) |
| 38 | ボロヌス溶岩流 ↔ 商人たちのテント | The tents are in Goble Desert West. Boronus Lava Flow connects to the desert. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d15.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d14.html) |
| 39 | メギストリス領 ↔ 荒野の休息所 | The retreat is in Choppi Wilderness. Megistris Territory connects to the wilderness. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_p17.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_p20.html) |
| 40 | モガレの洞くつ ↔ モガレキャンプ | The camp is on Mogarim Highway. Mogare Cave connects to the highway. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d18.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d4.html) |
| 41 | モガレキャンプ ↔ ラニアッカ断層帯 | The camp is on Mogarim Highway. Raniakka Fault connects to the highway. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d4.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d2.html) |
| 42 | モリナラ大森林 ↔ 木かげの集落 | Treeshade Village is in Azlan Region. Molinara Forest connects to the region. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e18.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e5.html) |
| 43 | ヴァース大山林 ↔ 密林の野営地 | Jungle Camp is in Booner Rainforest. Verse Mountain Forest connects to the rainforest. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w18.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w19.html) |
| 44 | ヴェリナード城下町 ↔ 海辺の交易所 | Walk through Verinard South to the northern pier, then take the ferry to town. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w14.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w13.html), [Guide](https://draquex.com/map/w-16.php) |
| 45 | ヴェリナード領北 ↔ 海辺の交易所 | Beach Trading Post is in Verinard South. The map adjacency is at field level. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w16.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w13.html) |
| 46 | ヴェリナード領西 ↔ 海辺の交易所 | Use the ferry at C-3 in Verinard South to reach Verinard West. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w21.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w13.html), [Guide](https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E6%B8%A1%E3%81%97%E5%AE%88%E3%80%91) |
| 47 | 入り江の集落 ↔ 海賊のアジト跡 | Cove Village is in Gilzad Region. Pirate’s Hideout connects to the region. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_o27.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_o28.html) |
| 48 | 入り江の集落 ↔ 狩人のほら穴 | Cove Village is in Gilzad Region. Hunter’s Den connects to the region. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_o27.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_o34.html) |
| 49 | 商人たちのテント ↔ 砂岩の洞くつ | The tents are in Goble Desert West. Sandstone Cave connects to the desert. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d14.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_d25.html) |
| 50 | 地底湖の洞窟 ↔ 祈りの宿 | Prayer Inn is in Lenam Fields. Underground Lake Cave connects to the fields. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w3.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w4.html) |
| 51 | 密林の野営地 ↔ 詩歌の遺跡 | Jungle Camp is in Booner Rainforest. Poetry Ruins connects to the rainforest. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w19.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_w20.html) |
| 52 | 山間の関所 ↔ 木かげの集落 | The stops are in separate fields. Keep the route through Inamino Highway and Azlan Region. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e9.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e5.html) |
| 53 | 木かげの集落 ↔ 風の町アズラン | Treeshade Village is in Azlan Region. Azlan town connects to the region. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e5.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_e6.html) |
| 54 | 神墟ナドラグラム ↔ 聖都エジャルナ | Use the central Travel Door in Ejarna’s Hall of Invitation. Its destination opens during the 3.5 finale. | [First map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v3_47.html), [Second map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v3_08.html), [Guide](https://dq10.i-k-e.net/story/ver3_l/) |

### Walks without a map match

| Previous edge | Finding | Sources |
| --- | --- | --- |
| Glen West ↔ Zama Pass | Remove the direct walk. Version 7 connects both areas through Bakan Mountain Pass. Earlier routes go via Glen East, Gert Strait, and Landonfoot. | [Bakan Mountain Pass](https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E3%83%90%E3%82%AB%E3%83%B3%E5%B1%B1%E9%81%93%E3%80%91), [Gartlant route](https://dq1030.com/907.html) |
| Defel Desert ↔ Pyramid | Keep the entrance at G-2 in False Defel Desert. | [Pyramid quest guide](https://xn--10-yg4a1a3kyh.jp/dq10_quest_ver2.0_3.html), [Pyramid guide](https://dq10.i-k-e.net/pyramid/) |
| Demongate ↔ Demon Lord’s Castle | Route via Gerhena Field, Jyarimbaha Desert, Zard Ruins, and Deathdio Darklands. The Darklands and castle open during 5.2. | [5.2 walkthrough](https://dragon-quest.jp/ten/chart/ver5_2/03.php), [Castle and its adjacent field](https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E5%A4%A7%E9%AD%94%E7%8E%8B%E5%9F%8E%E3%80%91) |
| Zama Pass ↔ Bakan Mountain Pass | Keep the Version 7 walk from C-1. The index uses the beacon’s name for the Zama Pass map. | [7.0 walkthrough](https://dq10.i-k-e.net/story/ver7_0/), [Zama Pass map](https://xn--10-yg4a1a3kyh.jp/dq10_map_o32.html) |
| Bakan Mountain Pass ↔ Bakangre Ruins | Keep the walk to the lower level of the pass. The transfer device is inside the ruins. | [7.0 walkthrough](https://dq10.i-k-e.net/story/ver7_0/), [Land of Beginnings access](https://dq10.news/62062) |
| Land of Beginnings ↔ Amarak | Route via Restoria Plains, Stahl Minefield, Riverside Rest Area, and Turbia Meadows. | [Amarak walkthrough](https://dragon-quest.jp/ten/chart/ver7_0/02.php), [Riverside Rest Area route](https://quucha.com/story-70-amarakuzyou/) |
| Amarak ↔ Amarak Castle | Keep the walk. Use the map name Amarak Castle Town for the town node. | [Castle walkthrough](https://dragon-quest.jp/ten/chart/ver7_0/02.php), [Castle map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v7_11.html) |
| Landonfoot ↔ Zama Pass | Keep the walk. | [Gartlant route](https://dq1030.com/907.html), [Zama Pass map](https://xn--10-yg4a1a3kyh.jp/dq10_map_o32.html) |
| Zama Pass ↔ Gartlant Territory | Keep the walk. | [Gartlant route](https://dq1030.com/907.html), [Zama Pass map](https://xn--10-yg4a1a3kyh.jp/dq10_map_o32.html) |
| Budley Rock Zone ↔ Gazbalan Sealed Cave | Keep the C-7 entrance. Note Quest 719 and its Version 6 package requirement in the route. | [Quest walkthrough](https://dragon-quest.jp/ten/update/10th/quest.php), [Official quest requirements](https://hiroba.dqx.jp/sc/news/detail/7f2cba89a7116c7c6b0a769572d5fad9/) |
| Megistris ↔ Fairy Library | Keep the entrance through the B-3 well and use Megistris as the warp destination. | [Square Enix quest guide](https://hiroba.dqx.jp/sc/topics/detail/390e982518a50e280d8e2b535462ec1f/), [Library walkthrough](https://dq10t.i-k-e.net/quest/ylib/) |
| Julet ↔ Lower Jule Island Caverns | The D-2 exit from Julet leads to Lower Jule Island Ruins. The cavern uses the entrance on Muse Coast. The two areas share a map and have separate passages. | [Lower Jule Island map and exits](https://kinok.blog/jure-tou_kasou/), [Online access guide](https://draquex.com/monster/field/w-6.php) |
| Muse Coast ↔ Lower Jule Island Caverns | Keep the cavern entrance at D-4 on Muse Coast. | [Muse Coast exits](https://kinok.blog/myu-zu_kaigan/), [Weddie walkthrough](https://dq10photo.com/ver1_ren) |
| Lower Jule Island Caverns ↔ Juleida Tower Remains | Move the tower link to Lower Jule Island Ruins. Its door opens during the Version 3.0 story. | [Tower map](https://xn--10-yg4a1a3kyh.jp/dq10_map_v3_02.html), [3.0 walkthrough](https://dqxdb.net/blog/dq10_12425.html) |

### Remaining map matches and version hint

| Location | Finding | Sources |
| --- | --- | --- |
| Bakangre Ruins | The ruins are on the lower level of Bakan Mountain Pass. The 7.0 story uses their transfer device to reach Zeniath. | [7.0 walkthrough](https://dq10.i-k-e.net/story/ver7_0/), [Land of Beginnings access](https://dq10.news/62062) |
| Temple of Eternity | Gate access to 6.2. The transfer gate is on the E-1 island in Outer Fourion. | [6.2 walkthrough](https://dq10.i-k-e.net/story/ver6_2/), [In-game route images](https://quucha.com/story-62-last-boss/) |
| Fairy Library | Square Enix lists the B-3 well in Megistris and gives the first quest no prerequisites. Keep the local entrance. | [Official quest guide](https://hiroba.dqx.jp/sc/topics/detail/024d7f84fff11dd7e8d9c510137a2381/), [Library walkthrough](https://dq10t.i-k-e.net/quest/ylib/) |
| Gamilgo’s Shield | The island is off Gert Strait in Ogreed. Its ferry begins operating in 5.0. | [5.0 walkthrough](https://xn--10-yg4a1a3kyh.jp/dq10_chart_5.0.html), [Gert Strait entry](https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E3%82%B2%E3%83%AB%E3%83%88%E6%B5%B7%E5%B3%A1%E3%80%91) |
| Gazbalan Sealed Cave | The entrance is at C-7 in Budley Rock Zone. Quest 719 requires the Version 6 package and the preceding anniversary quest. | [Quest walkthrough](https://dragon-quest.jp/ten/update/10th/quest.php), [Official requirements](https://hiroba.dqx.jp/sc/news/detail/7f2cba89a7116c7c6b0a769572d5fad9/) |
| Demon Lord’s Castle | The castle opens in 5.2, north of Deathdio Darklands. Its in-game display name can include the player’s name. | [5.2 walkthrough](https://dragon-quest.jp/ten/chart/ver5_2/03.php), [Castle entry](https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E5%A4%A7%E9%AD%94%E7%8E%8B%E5%9F%8E%E3%80%91) |
| Lower Jule Island Ruins | The ruins are accessed from Julet. Their passage leads to Juleida Tower and is separate from the cavern. | [Ruins and cavern exits](https://kinok.blog/jure-tou_kasou/), [Tower map](https://dq10.i-k-e.net/map/%E3%82%B8%E3%83%A5%E3%83%AC%E3%82%A4%E3%83%80%E9%80%A3%E5%A1%94%E9%81%BA%E8%B7%A1) |
| Abyss Gate | The gate is in True Rendacia and first reached in 2.4 via the Temple of Light and its corridor. Its passage into the Fire Realm opens in 3.1. | [2.4 walkthrough](https://dq10.i-k-e.net/story/ver2_4/), [3.1 walkthrough](https://dragon-quest.jp/ten/chart/ver3_1/01.php) |
| Port Lendor | The graph represents the station and both sides of the port as one stop. The Grand Titus boards on the south side. | [Port and railway guide](https://dq10.org/chart-rendoa.html), [North port map](https://xn--10-yg4a1a3kyh.jp/dq10_map_l1.html), [Grand Titus walkthrough](https://kyokugen.info/dq10_offline/dq10off_chart_l1.html) |
| Luckland Island | The wiki has a standalone page outside the index sections the verifier reads. Include it directly as a Version 1 central hub. | [Wiki map](https://xn--10-yg4a1a3kyh.jp/dq10_map_l3.html), [Independent map](https://dq10.i-k-e.net/map/%E5%A8%AF%E6%A5%BD%E5%B3%B6%E3%83%A9%E3%83%83%E3%82%AB%E3%83%A9%E3%83%B3) |
| Pyramid | The graph represents the Pyramid in False Defel Desert. The treasure guide confirms the entrance there. | [Pyramid guide](https://dq10.i-k-e.net/pyramid/), [Quest and entrance guide](https://xn--10-yg4a1a3kyh.jp/dq10_quest_ver2.0_3.html) |
| New Ethene Village | True Ethene Village is visited in 2.3. The rebuilt New Ethene Village and its Zoomstone registration open through Quest 465 after the 3.5 finale. The route notes the quest because the graph tracks patch progress. | [2.3 walkthrough](https://dq10.i-k-e.net/story/ver2_3/), [Quest 465 walkthrough](https://dq10.i-k-e.net/story/ver3_l/q465), [Zoomstone registration](https://dq10photo.com/quest465) |

### Missing locations selected for routing

The coverage review prioritized map boundaries needed to reach an existing destination, repeatable travel hubs, and routes through major story regions. The graph includes a few separately named entrances and map sections where combining them would skip a real step. The remaining entries stay in [the verifier’s coverage list](../tools/ground-truth-report.md). They include unmodeled regional branches, one-off story maps, interiors, and destinations whose approach needs more source work.

| Region | Route and requirements | Sources |
| --- | --- | --- |
| True Rendacia | Enter True Gran Zedora Castle during the 2.1 West Tower event. The Gran Zedora castle-gate Pillar of Courage was added in 2.4 and the pillar by Three Way Gate in late 3.3. The graph follows both Revule highways and uses the Dragon Flute for Nalbia and Made Isle from 2.3. Reach Surea Coast on foot from Nalbia. | [2.1 walkthrough](https://dq10.i-k-e.net/story/ver2_1/), [Pillar history](https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E5%8B%87%E6%B0%97%E3%81%AE%E7%9F%B3%E5%A1%94%E3%80%91), [2.3 walkthrough](https://dq10.i-k-e.net/story/ver2_3/) |
| Nadragand | Route through the Tree of Grace and Frosty Floes in 3.2, then through the Disc Ruins to the Dark Edge in 3.3 after Quest 412. Follow the Water Realm from Utopia in 3.4 through Ruska and its temple. The Water Tower opens the way to Thundering Hills and Morst in 3.5. The Hall of Invitation shortcuts open after both neighboring realms are linked. | [3.2 walkthrough](https://dq10.i-k-e.net/story/ver3_2/), [3.3 walkthrough](https://dq10.news/71135), [3.4 walkthrough](https://dq10.i-k-e.net/story/ver3_4/), [3.5 route to Morst](https://quucha.com/dq10/story-musuto), [Hall of Invitation](https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E3%81%84%E3%81%96%E3%81%AA%E3%81%84%E3%81%AE%E9%96%93%E3%80%91) |
| Ancient Ethene | Enter the abandoned mansion after charging the Etenel Cube at Surea Coast and returning to the sage’s office. Add the Frontier Guard Post, Echoing Sea Cave, and the Royal Army transfer gate to Padrea Mansion. The story closes access to the royal palace and laboratory after their chapter. | [4.0 prologue](https://dq10photo.com/ver4_00), [4.0 walkthrough](https://dq10.i-k-e.net/story/ver4_0/), [Transfer gate history](https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E8%BB%A2%E9%80%81%E3%81%AE%E9%96%80%E3%80%91) |
| Demon World | Open the sealed B-7 gate in Gerhena Field with the 5.1 story scroll. Walk through Old Necrodea to its capital ruins and Bloody Beach. The beach route enters the Farazard Castle dungeon via the ladder after activating the Sand Shrine device. The regular castle entrance opens during the 5.0 Farazard story. | [5.0 Farazard walkthrough](https://dq10photo.com/ver5_02), [5.1 Necrodea walkthrough](https://dq10photo.com/ver5_11), [Beach and castle route](https://dragon-quest.jp/ten/chart/ver5_1/03.php) |
| Fourion | The 6.0 prologue starts in South Port Lendor and takes the player to the Place of Preparation from Rhonda Cape. The Cave to the Court links the upper and lower Wilderness of Trials, so the graph routes through it to reach the Court of Warriors. Its trial opens the way to Outer Fourion. The 6.2 worksite uses the transfer gate on the B-3 island. | [Rhonda Ice Cave map and walkthrough](https://dragon-quest.jp/ten/chart/o01.php), [6.0 prologue and trial](https://dragon-quest.jp/ten/chart/ver6_0/01.php), [Gate to Outer Fourion](https://xn--10-yg4a1a3kyh.jp/dq10_chart_6.0_02.html), [6.2 walkthrough](https://dq10.i-k-e.net/story/ver6_2/) |
| Zeniath and Kyropia | The checkpoint between Restoria Plains and Angelfall opens after the three regional stories in 7.0. Enter the Palace of Zenith via the waterfall after opening the south gate of Lake Zenit. The 7.4 route uses Timeseer Spring on Made Isle after Quest 825 and the headquarters event, then follows Makyuri Village, Kyuron Hills, and Kyuron Marshlands to Kyurongrass Garden. | [7.0 finale walkthrough](https://xn--10-yg4a1a3kyh.jp/dq10_chart_7.0_05.html), [7.4 walkthrough](https://dq10.i-k-e.net/story/ver7_4/), [Kyropia field route](https://dragon-quest.jp/ten/chart/ver7_4/01.php) |
| Yumagram | First enter via the Hero’s Altar in True Gran Zedora Castle and the Kyropia story event. Square Enix requires the early 7.6 main story and Quests 514 and 826. Follow Calamad Plateau through Solbern and Calsadora to Ranikalka and Volzaad. The Dalmurd Ruins entry drops through quicksand. The 8.1 prologue takes the player to Hourai Plains from Calamad after clearing the 8.0 main story. Registered Chime points support return visits. | [Official 8.0 requirements](https://hiroba.dqx.jp/sc/topics/detail/608b30e45f4b60adb254a8127a6da8ef/), [8.0 walkthrough](https://dq10.i-k-e.net/story/ver8_0/), [Chime destinations](https://www.xn--10-yg4a1a3kyh.jp/dq10_tokiwatari.html), [8.1 walkthrough](https://dq10.i-k-e.net/story/ver8_1/) |

The timeline enforces patch thresholds on locations and on shortcuts introduced in a later patch. Within a patch, quest, registration, and story-event requirements appear in the route instructions.
