/*
 * DQX Wayfinder — world data (the travel graph).
 *
 * Loaded as a classic <script> assigning window.DQX_WORLD (no modules / no
 * fetch, so the page works from disk and from a static host alike).
 *
 * Built from community-wiki research (see research/*.md). Japanese names are
 * canonical; English names follow the DQXClarity fan translation / Ethene wiki
 * where a source exists (see research/english-names-*.md), falling back to
 * descriptive romanizations for obscure zones with no community name.
 *
 * ----------------------------------------------------------------------------
 * SCHEMA  (see also js/graph.js)
 * ----------------------------------------------------------------------------
 * node:  { id, name_en, name_jp, type, continent, version, ...flags }
 *   type:     'town' | 'field' | 'dungeon' | 'hub' | 'port' | 'station' | 'region'
 *   version:  content-pack id required to reach it (null = base/always)
 *   storyReq: optional 'N.M' minor-version story step required *within* that
 *             pack (e.g. '2.3' — you have Ver.2 but must have progressed its
 *             story to 2.3). Major part must match `version`. Sourced from the
 *             wiki body ("バージョンN.Mのストーリーで…"); see tools/.
 *   flags:    zoomable      can register a personal Zoomstone here (auto: true
 *                           for everything except dungeons)
 *             megaZoom      on the Mega Zoomstone destination menu
 *             contentGuide  reachable via the free Content Guide warp
 *             bashikko      a Bashikko ("boom girl") NPC stands here
 *             station       a railway station
 *             hub           a major zoom-priority town
 *
 * edge:  { from, to, type, bidirectional?, cost?, version?, note_en? }
 *   type:     'walk' | 'carriage' | 'boat' | 'train' | 'travel_door' | 'portal'
 *   bidirectional defaults to true.
 *
 * warpRules: broad "warp to a class of places" services (Zoomstone / Mega
 *   Zoomstone / Content Guide / Bashikko). Turned into virtual edges by the
 *   engine when the player has the matching ability.
 *
 * NOTE ON COMPLETENESS: the node list for the base game (Ver.1) + Rendacia
 * (Ver.2) is comprehensive; expansion worlds (Ver.3+) are represented at
 * region granularity for now. Walk-adjacency edges are a well-confirmed subset
 * around the major hubs — enough to route between towns/continents — and can be
 * extended freely without touching the app code.
 */
(function (global) {
  'use strict';

  // `minors` lists the sub-version (.x) story steps that exist within a major
  // pack, oldest first. They drive the horizontal "minor timeline" under the
  // current major in the UI, and gate nodes that carry a `storyReq` (see mk()).
  const versions = [
    { id: 'v1', order: 1, short: '1.x', name_en: 'Awakening of the Five Tribes (1.x)', name_jp: '目覚めし五つの種族', minors: [0, 1, 2, 3, 4, 5] },
    { id: 'v2', order: 2, short: '2.x', name_en: 'The Sleeping Hero and the Guiding Ally (2.x)', name_jp: '眠れる勇者と導きの盟友', minors: [0, 1, 2, 3, 4] },
    { id: 'v3', order: 3, short: '3.x', name_en: 'Lore of the Ancient Dragon (3.x)', name_jp: 'いにしえの竜の伝承', minors: [0, 1, 2, 3, 4, 5] },
    { id: 'v4', order: 4, short: '4.x', name_en: '5000-Year Journey to a Faraway Hometown (4.x)', name_jp: '5000年の旅路 遥かなる故郷へ', minors: [0, 1, 2, 3, 4, 5] },
    { id: 'v5', order: 5, short: '5.x', name_en: 'The Thorny Maiden and the God of Destruction (5.x)', name_jp: 'いばらの巫女と滅びの神', minors: [0, 1, 2, 3, 4, 5] },
    { id: 'v6', order: 6, short: '6.x', name_en: 'Heroes of the Heavens (6.x)', name_jp: '天星の英雄たち', minors: [0, 1, 2, 3, 4, 5] },
    { id: 'v7', order: 7, short: '7.x', name_en: 'The Door to the Future and the Slumbering Girl (7.x)', name_jp: '未来への扉とまどろみの少女', minors: [0, 1, 2, 3, 4, 5] },
    { id: 'v8', order: 8, short: '8.x', name_en: 'The Lost Children of Time & Space (8.x)', name_jp: '時空の迷い子たち', minors: [0] },
  ];

  const continents = [
    { id: 'ogreed', name_en: 'Ogreed', name_jp: 'オーグリード大陸' },
    { id: 'eltona', name_en: 'Eltona', name_jp: 'エルトナ大陸' },
    { id: 'dwachakka', name_en: 'Dwachakka', name_jp: 'ドワチャッカ大陸' },
    { id: 'pukland', name_en: 'Pukuland', name_jp: 'プクランド大陸' },
    { id: 'wena', name_en: 'Wena Islands', name_jp: 'ウェナ諸島' },
    { id: 'central', name_en: 'Central Astoltia', name_jp: '中央エリア' },
    { id: 'rendacia', name_en: 'Lendersia', name_jp: 'レンダーシア' },
    { id: 'nadragand', name_en: 'Nadragand', name_jp: 'ナドラガンド' },
    { id: 'etene-past', name_en: 'Ancient Ethene', name_jp: '古代エテーネ' },
    { id: 'makai', name_en: 'Demon World', name_jp: '魔界' },
    { id: 'forlion', name_en: 'Fourion', name_jp: '天星郷フォーリオン' },
    { id: 'zenias', name_en: 'Zeniath', name_jp: '果ての大地ゼニアス' },
  ];

  // node helper — zoomable defaults true except for dungeons; merge extra flags.
  function mk(id, name_en, name_jp, type, continent, version, extra) {
    const node = { id, name_en, name_jp, type, continent, version: version || null };
    node.zoomable = type !== 'dungeon' && type !== 'region' ? true : (type === 'region');
    return Object.assign(node, extra || {});
  }
  // Expansion-world node — the surface Zoomstone/Bashikko can't reach inside an
  // expansion world (each world has its own internal travel item), so these are
  // never surface-zoomable; you reach them via the entry gateway + in-world hub.
  function mkx(id, name_en, name_jp, type, continent, version, extra) {
    return mk(id, name_en, name_jp, type, continent, version,
      Object.assign({ zoomable: false }, extra || {}));
  }
  // common flag bundles
  const HUB = { hub: true, megaZoom: true, contentGuide: true, station: true };
  const HUBNS = { hub: true, megaZoom: true, contentGuide: true }; // hub, no station

  const nodes = [
    // ===== Ogreed (Ver.1) =====
    mk('langao-village', 'Langao Village', 'ランガーオ村', 'town', 'ogreed', 'v1'),
    mk('glen', 'Glen Castle Town', 'グレン城下町', 'town', 'ogreed', 'v1', HUB),
    mk('glen-castle', 'Glen Castle', 'グレン城', 'town', 'ogreed', 'v1'),
    mk('gartlant', 'Gartlant Castle Town', 'ガートラント城下町', 'town', 'ogreed', 'v1', Object.assign({ railEmblem: 'red' }, HUB)),
    mk('gartlant-castle', 'Gartlant Castle', 'ガートラント城', 'town', 'ogreed', 'v1'),
    mk('lions-gate', 'Lion Gate', '獅子門', 'town', 'ogreed', 'v1'),
    mk('cove-settlement', 'Cove Village', '入り江の集落', 'town', 'ogreed', 'v1'),
    mk('langao-highlands', 'Langao Mountains', 'ランガーオ山地', 'field', 'ogreed', 'v1'),
    mk('glen-east', 'Glen East', 'グレン領東', 'field', 'ogreed', 'v1'),
    mk('glen-west', 'Glen West', 'グレン領西', 'field', 'ogreed', 'v1'),
    mk('bekon-ravine', 'Becon Valley', 'ベコン渓谷', 'field', 'ogreed', 'v1'),
    mk('landon-foot', 'Landonfoot', 'ランドンフット', 'field', 'ogreed', 'v1'),
    mk('landon-mountains', 'Landon Mountains', 'ランドン山脈', 'field', 'ogreed', 'v1'),
    mk('zama-pass', 'Zama Pass', 'ザマ峠', 'field', 'ogreed', 'v1'),
    mk('gartlant-territory', 'Gartlant Territory', 'ガートラント領', 'field', 'ogreed', 'v1'),
    mk('gilzad-region', 'Gilzad Region', 'ギルザッド地方', 'field', 'ogreed', 'v1'),
    mk('orseco-heights', 'Orseco Highlands', 'オルセコ高地', 'field', 'ogreed', 'v1'),
    mk('badley-rocky', 'Budley Rock Zone', 'バドリー岩石地帯', 'field', 'ogreed', 'v1'),
    mk('lagi-snowfield', 'Ragi Snowfield', 'ラギ雪原', 'field', 'ogreed', 'v1'),
    mk('gelt-strait', 'Gert Strait', 'ゲルト海峡', 'field', 'ogreed', 'v1'),
    mk('goz-ravine', 'Goz Valley', 'ゴズ渓谷', 'field', 'ogreed', 'v3'),
    mk('ronda-ice-cave', 'Rhonda Ice Cave', 'ロンダの氷穴', 'dungeon', 'ogreed', 'v1'),
    mk('nagua-cave', 'Nagua Caves', 'ナグアの洞くつ', 'dungeon', 'ogreed', 'v1'),
    mk('daz-rock-cave', 'Daz Grotto', 'ダズの岩穴', 'dungeon', 'ogreed', 'v1'),
    mk('pirates-hideout', "Pirate's Hideout", '海賊のアジト跡', 'dungeon', 'ogreed', 'v1'),
    mk('orseco-colosseum', 'Old Orseco Arena', '古代オルセコ闘技場', 'dungeon', 'ogreed', 'v1'),
    mk('hunters-cave', "Hunter's Den", '狩人のほら穴', 'dungeon', 'ogreed', 'v1'),
    mk('togas-rock-path', 'Togas Trail', 'トガス岩道', 'dungeon', 'ogreed', 'v1'),
    mk('gazbaran-sealed-cave', 'Gazbalan Sealed Cave', 'ガズバランの封洞', 'dungeon', 'ogreed', 'v1'),

    // ===== Eltona (Ver.1) =====
    mk('tsuskuru-village', 'Tsuskuru Village', 'ツスクルの村', 'town', 'eltona', 'v1'),
    mk('kamiharumui', 'Kamiharmui City', '王都カミハルムイ', 'town', 'eltona', 'v1', Object.assign({ railEmblem: 'sakura' }, HUB)),
    mk('kamiharumui-castle', 'Kamiharmui Castle', 'カミハルムイ城', 'town', 'eltona', 'v1'),
    mk('azuran', 'Azlan', '風の町アズラン', 'town', 'eltona', 'v1', HUB),
    mk('kokage-settlement', 'Treeshade Village', '木かげの集落', 'town', 'eltona', 'v1'),
    mk('mountain-checkpoint', 'Mountain Pass', '山間の関所', 'town', 'eltona', 'v1'),
    mk('cliff-edge-village', 'Precipice Village', 'ガケっぷち村', 'town', 'eltona', 'v1'),
    mk('tsuskuru-plains', 'Tsuskuru Plains', 'ツスクル平野', 'field', 'eltona', 'v1'),
    mk('eternal-forest', 'Forest of Eternity', '久遠の森', 'field', 'eltona', 'v1'),
    mk('kirika-grassland', 'Kirika Steppe', 'キリカ草原', 'field', 'eltona', 'v1'),
    mk('azuran-region', 'Azlan Region', 'アズラン地方', 'field', 'eltona', 'v1'),
    mk('inamino-highway', 'Inamino Highway', 'イナミノ街道', 'field', 'eltona', 'v1'),
    mk('suizen-wetland', 'Suizen Marsh', 'スイゼン湿原', 'field', 'eltona', 'v1'),
    mk('kamiharumui-south', 'Kamiharmui South', 'カミハルムイ領南', 'field', 'eltona', 'v1'),
    mk('kamiharumui-north', 'Kamiharmui North', 'カミハルムイ領北', 'field', 'eltona', 'v1'),
    mk('dream-forest', 'Dream Forest', '夢幻の森', 'field', 'eltona', 'v1'),
    mk('sunset-grassland', 'Sunset Meadow', '落陽の草原', 'field', 'eltona', 'v1'),
    mk('cursed-land', 'Cursed Land', '呪われた大地', 'field', 'eltona', 'v1'),
    mk('morinara-forest', 'Molinara Forest', 'モリナラ大森林', 'field', 'eltona', 'v1'),
    mk('sui-tower', 'Sui Tower', 'スイの塔', 'dungeon', 'eltona', 'v1'),
    mk('sui-shrine', 'Sui Shrine', 'スイのやしろ', 'dungeon', 'eltona', 'v3'),
    mk('abandoned-castle', 'Abandoned Castle', '捨てられた城', 'dungeon', 'eltona', 'v1'),
    mk('morinara-underground', 'Molinara Underground', 'モリナラ地下洞', 'dungeon', 'eltona', 'v1'),
    mk('mysterious-labyrinth', 'Underground Maze', '謎の地下迷宮', 'dungeon', 'eltona', 'v1'),

    // ===== Dwachakka (Ver.1) =====
    mk('agrani', 'Agrani', 'アグラニの町', 'town', 'dwachakka', 'v1'),
    mk('gatara', 'Mount Gatara', '岳都ガタラ', 'town', 'dwachakka', 'v1', HUB),
    mk('dolworm', 'Dolworm Kingdom', 'ドルワーム王国', 'town', 'dwachakka', 'v1', Object.assign({ railEmblem: 'gold' }, HUB)),
    mk('mogare-camp', 'Mogare Camp', 'モガレキャンプ', 'town', 'dwachakka', 'v1'),
    mk('oasis-inn', 'Oasis Caravan', 'オアシスの隊商宿', 'town', 'dwachakka', 'v1'),
    mk('merchants-tent', "Merchants' Tents", '商人たちのテント', 'town', 'dwachakka', 'v1'),
    mk('raniakka-fault', 'Raniakka Fault Zone', 'ラニアッカ断層帯', 'field', 'dwachakka', 'v1'),
    mk('mogarim-highway', 'Mogarim Highway', 'モガリム街道', 'field', 'dwachakka', 'v1'),
    mk('gatara-moor', 'Gatara Fields', 'ガタラ原野', 'field', 'dwachakka', 'v1'),
    mk('caldea-path', 'Chaldea Mountain Road', 'カルデア山道', 'field', 'dwachakka', 'v1'),
    mk('goble-desert-east', 'Goble Desert East', 'ゴブル砂漠東', 'field', 'dwachakka', 'v1'),
    mk('goble-desert-west', 'Goble Desert West', 'ゴブル砂漠西', 'field', 'dwachakka', 'v1'),
    mk('boronus-lava', 'Boronus Lava Flow', 'ボロヌス溶岩流', 'field', 'dwachakka', 'v1'),
    mk('zaguban-hills', 'Zagban Hills', 'ザグバン丘陵', 'field', 'dwachakka', 'v1'),
    mk('ezesol-gorge', 'Ezesol Canyon', 'エゼソル峡谷', 'field', 'dwachakka', 'v1'),
    mk('thermari-highlands', 'Samary Plateau', 'サーマリ高原', 'field', 'dwachakka', 'v1'),
    mk('daraz-mine-field', 'Daraz Quarry', 'ダラズ採掘場', 'field', 'dwachakka', 'v1'),
    mk('dematode-heights', 'Dematode Highlands', 'デマトード高地', 'field', 'dwachakka', 'v1'),
    mk('acronia-mine', 'Acronia Mine', 'アクロニア鉱山', 'dungeon', 'dwachakka', 'v1'),
    mk('caldea-cave', 'Chaldea Cave', 'カルデア洞穴', 'dungeon', 'dwachakka', 'v1'),
    mk('urbea-ruins', 'Ruins of Urbea', 'ウルベア地下遺跡', 'dungeon', 'dwachakka', 'v1'),
    mk('calsadra-volcano', 'Calsadora Volcano', 'カルサドラ火山', 'dungeon', 'dwachakka', 'v1'),
    mk('boronus-pit', 'Boronus Hole', 'ボロヌスの穴', 'dungeon', 'dwachakka', 'v1'),
    mk('rani-cave', 'Lani Caves', 'ラニ大洞穴', 'dungeon', 'dwachakka', 'v1'),
    mk('mogare-cave', 'Mogare Cave', 'モガレの洞くつ', 'dungeon', 'dwachakka', 'v1'),
    mk('gurug-underpass', 'Gulug Underpass', 'グルグ地下道', 'dungeon', 'dwachakka', 'v1'),
    mk('sandstone-cave', 'Sandstone Cave', '砂岩の洞くつ', 'dungeon', 'dwachakka', 'v1'),
    mk('farthest-ruins', 'Deepest Depths', '最果ての地下遺跡', 'dungeon', 'dwachakka', 'v1'),
    mk('dalaria-ruins', 'Daleria Sandstone Ruins', 'ダラリア砂岩遺跡', 'dungeon', 'dwachakka', 'v3'),

    // ===== Pukland (Ver.1) =====
    mk('pukuretto-village', 'Pukulet Village', 'プクレットの村', 'town', 'pukland', 'v1'),
    mk('megistris', 'Megistris City', 'メギストリスの都', 'town', 'pukland', 'v1', Object.assign({ bashikko: true, railEmblem: 'purple' }, HUB)),
    mk('megistris-castle', 'Megistris Castle', 'メギストリス城', 'town', 'pukland', 'v1'),
    mk('orfea', 'Orphea', 'オルフェアの町', 'town', 'pukland', 'v1', HUB),
    mk('fairy-library', 'Fairy Library', '妖精図書館', 'town', 'pukland', 'v1'),
    mk('pipi-inn', "Pippi's Inn", 'ピィピのお宿', 'town', 'pukland', 'v1'),
    mk('windmill-tower', 'Wondrous Windmill Tower', 'キラキラ大風車塔', 'town', 'pukland', 'v1'),
    mk('wilderness-rest', 'Wilderness Rest Stop', '荒野の休憩所', 'town', 'pukland', 'v1'),
    mk('pukuretto-region', 'Pukulet Region', 'プクレット地方', 'field', 'pukland', 'v1'),
    mk('popora-region', 'Popola Region', 'ポーポラ地方', 'field', 'pukland', 'v1'),
    mk('orfea-east', 'Orphea Region East', 'オルフェア地方東', 'field', 'pukland', 'v1'),
    mk('orfea-west', 'Orphea Region West', 'オルフェア地方西', 'field', 'pukland', 'v1'),
    mk('rinkle-region', 'Wrinkle Region', 'リンクル地方', 'field', 'pukland', 'v1'),
    mk('windmill-hill', 'Windmill Way', '風車の丘', 'field', 'pukland', 'v1'),
    mk('megistris-territory', 'Megistris Territory', 'メギストリス領', 'field', 'pukland', 'v1'),
    mk('poporia-mushroom', 'Popolia Mushroom Mountain', 'ポポリアきのこ山', 'field', 'pukland', 'v1'),
    mk('ephistesa-hills', 'Epistesa Hills', 'エピステーサ丘陵', 'field', 'pukland', 'v1'),
    mk('choppi-wasteland', 'Choppi Wilderness', 'チョッピ荒野', 'field', 'pukland', 'v1'),
    mk('sages-hideaway', "Sage's Lair", '賢者の隠れ家', 'dungeon', 'pukland', 'v1'),
    mk('valley-defilement', 'Defiled Valley', 'けがれの谷', 'dungeon', 'pukland', 'v1'),
    mk('myruel-forest', 'Muruel Forest', 'ミュルエルの森', 'dungeon', 'pukland', 'v1'),
    mk('poporapa-cave', 'Popolapa Cave', 'ポポラパの洞くつ', 'dungeon', 'pukland', 'v1'),
    mk('peshuya-cavity', 'Peshuya Underground Cave', 'ペシュヤ地下空洞', 'dungeon', 'pukland', 'v1'),
    mk('oruppa-cave', 'Orppa Cavern', 'オルッパ地下洞くつ', 'dungeon', 'pukland', 'v1'),
    mk('feruaba-cave', 'Felaba Cave', 'フェルアバの洞くつ', 'dungeon', 'pukland', 'v1'),
    mk('pupera-tunnel', 'Pupella Tunnel', 'プペラトンネル', 'dungeon', 'pukland', 'v1'),
    mk('megiraza-cave', 'Megilaza Cave', 'メギラザの洞くつ', 'dungeon', 'pukland', 'v1'),

    // ===== Wena Isles (Ver.1) =====
    mk('lein-village', 'Rane Village', 'レーンの村', 'town', 'wena', 'v1'),
    mk('jurette', 'Julet', 'ジュレットの町', 'town', 'wena', 'v1', HUB),
    mk('verinard', 'Verinard Castle Town', 'ヴェリナード城下町', 'town', 'wena', 'v1', Object.assign({ railEmblem: 'silver' }, HUB)),
    mk('verinard-castle', 'Verinard Castle', 'ヴェリナード城', 'town', 'wena', 'v1'),
    mk('prayer-inn', 'Prayer Inn', '祈りの宿', 'town', 'wena', 'v1'),
    mk('seaside-trading', 'Beach Trading Post', '海辺の交易所', 'town', 'wena', 'v1'),
    mk('jungle-encampment', 'Jungle Camp', '密林の野営地', 'town', 'wena', 'v1'),
    mk('korutto-region', 'Colt Region', 'コルット地方', 'field', 'wena', 'v1'),
    mk('lenam-field', 'Lenam Fields', 'レーナム緑野', 'field', 'wena', 'v1'),
    mk('sierra-pilgrimage', 'Sierra Shrinelands', 'シエラ巡礼地', 'field', 'wena', 'v1'),
    mk('muse-coast', 'Muse Coast', 'ミューズ海岸', 'field', 'wena', 'v1'),
    mk('ladis-isle', 'Ladis Island', 'ラーディス王島', 'field', 'wena', 'v1'),
    mk('cat-island', 'Cat Island', '猫島', 'field', 'wena', 'v1'),
    mk('juree-upper', 'Upper Jule Island', 'ジュレー島上層', 'field', 'wena', 'v1'),
    mk('kyurarana-coast', 'Kyurarana Coast', 'キュララナ海岸', 'field', 'wena', 'v1'),
    mk('verinard-south', 'Verinard South', 'ヴェリナード領南', 'field', 'wena', 'v1'),
    mk('verinard-north', 'Verinard North', 'ヴェリナード領北', 'field', 'wena', 'v1'),
    mk('verinard-west', 'Verinard West', 'ヴェリナード領西', 'field', 'wena', 'v1'),
    mk('verth-forest', 'Verse Mountain Forest', 'ヴァース大山林', 'field', 'wena', 'v1'),
    mk('buner-rainforest', 'Booner Rainforest', 'ブーナー熱帯雨林', 'field', 'wena', 'v1'),
    mk('quedo-hills', 'Kuedo Hill', 'クエド丘陵', 'field', 'wena', 'v6'),
    mk('keracona-forest', 'Keracona Primeval', 'ケラコーナ原生林', 'field', 'wena', 'v1'),
    mk('beach-cave', 'Beach Cave', '浜辺の洞くつ', 'dungeon', 'wena', 'v1'),
    mk('underground-lake-cave', 'Underground Lake Cave', '地底湖の洞くつ', 'dungeon', 'wena', 'v1'),
    mk('juree-lower-cavern', 'Lower Jule Island Caverns', 'ジュレー島下層大空洞', 'dungeon', 'wena', 'v1'),
    mk('sleeping-wisdom-ruins', 'Sleeping Wisdom Ruins', '知恵の眠る遺跡', 'dungeon', 'wena', 'v1'),
    mk('eternal-labyrinth', 'Labyrinth of Eternity', '永遠の地下迷宮', 'dungeon', 'wena', 'v1'),
    mk('poetry-ruins', 'Poetry Ruins', '詩歌の遺跡', 'dungeon', 'wena', 'v1'),
    mk('jureria-mine', 'Juleria Underground Mine', 'ジュレリア地下廃坑', 'dungeon', 'wena', 'v1'),
    mk('sea-melting-cave', 'Sea Melting Cave', '海のとける洞くつ', 'dungeon', 'wena', 'v1'),
    mk('jureida-tower-ruins', 'Juleida Tower Remains', 'ジュレイダ連塔遺跡', 'dungeon', 'wena', 'v3'),

    // ===== Central hubs (Ver.1 — reachable by railway, not gated by Rendacia story) =====
    mk('port-rendor', 'Port Lendor', '港町レンドア', 'port', 'central', 'v1', Object.assign({ bashikko: true }, HUB)),
    mk('rakkaran', 'Luckland Island', '娯楽島ラッカラン', 'hub', 'central', 'v1', HUB),

    // ===== Rendacia (Ver.2) — surface continent; Zoomstone works here =====
    mk('granzdoora', 'Gran Zedora Kingdom', 'グランゼドーラ王国', 'town', 'rendacia', 'v2', HUBNS),
    mk('granzdoora-castle', 'Gran Zedora Castle', 'グランゼドーラ城', 'town', 'rendacia', 'v2'),
    mk('arahagiro', 'Kingdom of Al-Ahagiro', 'アラハギーロ王国', 'town', 'rendacia', 'v2'),
    mk('sered', 'Town of Celed', 'セレドの町', 'town', 'rendacia', 'v2'),
    mk('mersandi', 'Melsandy Village', 'メルサンディ村', 'town', 'rendacia', 'v2'),
    mk('cocorata-beach', 'Cocolata Beach', 'ココラタの浜辺', 'town', 'rendacia', 'v2'),
    mk('three-gate-checkpoint', 'Three Way Gate', '三門の関所', 'town', 'rendacia', 'v2'),
    mk('dharma-temple', 'Alltrades Abbey', 'ダーマ神殿', 'town', 'rendacia', 'v2'),
    mk('narubia', 'Nalbia', 'ナルビアの町', 'town', 'rendacia', 'v2', { storyReq: '2.3' }),
    mk('new-etene-village', 'New Ethene Village', '新エテーネの村', 'town', 'rendacia', 'v2', HUBNS),
    mk('coniuear-plain', 'Coniware Plain', 'コニウェア平原', 'field', 'rendacia', 'v2'),
    mk('granzdoora-domain', 'Gran Zedora Territory', 'グランゼドーラ領', 'field', 'rendacia', 'v2'),
    mk('mersandi-granary', 'Melsandy Millfields', 'メルサンディ穀倉帯', 'field', 'rendacia', 'v2'),
    mk('arahagiro-region', 'Al-Ahagiro Region', 'アラハギーロ地方', 'field', 'rendacia', 'v2'),
    mk('rinjahal-coast', 'Linjahar Coast', 'リンジャハル海岸', 'field', 'rendacia', 'v2'),
    mk('pyramid', 'Pyramid', 'ピラミッド', 'dungeon', 'rendacia', 'v2'),
    mk('zedra-cavern', 'Zedra Cave', 'ゼドラ洞', 'dungeon', 'rendacia', 'v2'),

    // ===== Ver.3 Nadragand — dragon world (own travel item; not surface-zoomable) =====
    mkx('nadragand-gate', 'Abyss Gate', '奈落の門', 'dungeon', 'nadragand', 'v3'),
    mkx('izanai-chamber', 'Hall of Invitation', 'いざないの間', 'hub', 'nadragand', 'v3'),
    mkx('ejalerna', 'Ejarna City', '聖都エジャルナ', 'town', 'nadragand', 'v3'),
    mkx('apeka-village', 'Apeka Village', 'アペカの村', 'town', 'nadragand', 'v3'),
    mkx('eesa-village', 'Ether Village', 'イーサの村', 'town', 'nadragand', 'v3'),
    mkx('caramora-village', 'Carlamora Village', 'カーラモーラ村', 'town', 'nadragand', 'v3'),
    mkx('lushuka', 'Undersea City Ruska', '海底都市ルシュカ', 'town', 'nadragand', 'v3'),
    mkx('musto-town', 'Morst', 'ムストの町', 'town', 'nadragand', 'v3'),
    mkx('red-hot-wasteland', 'Red Hot Desert', '赤熱の荒野', 'field', 'nadragand', 'v3'),
    mkx('eternal-ice-field', 'Permafrost Plains', 'とこしえの氷原', 'field', 'nadragand', 'v3'),
    mkx('mt-fezarius', 'Featherias Mountain', 'フェザリアス山', 'dungeon', 'nadragand', 'v3'),
    mkx('nadragram', 'Nadragram Shrine', '神墟ナドラグラム', 'dungeon', 'nadragand', 'v3'),

    // ===== Ver.4 the past — Ancient Etene (own travel item) =====
    mkx('kiinberg', 'Kimbel City', '王都キィンベル', 'town', 'etene-past', 'v4'),
    mkx('free-people-settlement', 'Freedom Village', '自由人の集落', 'town', 'etene-past', 'v4'),
    mkx('etene-territory', 'Ethene Kingdom Area', 'エテーネ王国領', 'field', 'etene-past', 'v4'),
    mkx('bantoliyu', 'Bantryu Region', 'バントリユ地方', 'field', 'etene-past', 'v4'),
    mkx('tiplorone', 'Tiplone Highlands', 'ティプローネ高地', 'field', 'etene-past', 'v4', { storyReq: '4.5' }),
    mkx('ruined-domineus', 'Abandoned Domineus Mansion', '廃墟のドミネウス邸', 'dungeon', 'etene-past', 'v4'),
    mkx('ill-labyrinth', 'Il Maze', 'イル・ラビリンス', 'dungeon', 'etene-past', 'v4'),

    // ===== Ver.5 Makai — Demon World (Abyss Jewel travel) =====
    mkx('gamirgo-island', "Gamilgo's Shield", 'ガミルゴの盾島', 'field', 'makai', 'v5'),
    mkx('daishinmon', 'Demongate', '大審門', 'hub', 'makai', 'v5'),
    mkx('zekrais', 'Zechres', 'ゼクレス魔導国', 'town', 'makai', 'v5'),
    mkx('baldista', 'Fortress Valdista', 'バルディスタ要塞', 'town', 'makai', 'v5'),
    mkx('pharazard', 'Farazard', '砂の都ファラザード', 'town', 'makai', 'v5'),
    mkx('topol-village', 'Topol Village', 'トポルの村', 'town', 'makai', 'v5', { storyReq: '5.2' }),
    mkx('great-demon-castle', "Demon Lord's Castle", '大魔王城', 'town', 'makai', 'v5'),
    mkx('gelhena-field', 'Gerhena Field', 'ゲルヘナ幻野', 'field', 'makai', 'v5'),
    mkx('jarimbaha-desert', 'Jyarimbaha Desert', 'ジャリムバハ砂漠', 'field', 'makai', 'v5'),
    mkx('zard-ruins', 'Zard Ruins', 'ザード遺跡', 'dungeon', 'makai', 'v5'),

    // ===== Ver.6 Forlion — sky realm (Soul Candelabra + transfer devices) =====
    mkx('forlion-capital', 'Fourion', '神都フォーリオン', 'town', 'forlion', 'v6'),
    mkx('forlion-outer', 'Outer Fourion', 'フォーリオン・外郭', 'hub', 'forlion', 'v6'),
    mkx('wasteland-trials', 'Wilderness of Trials', '試みの荒野', 'field', 'forlion', 'v6'),
    mkx('radiant-meadows', 'Shining Meadow', '輝きの草原', 'field', 'forlion', 'v6'),
    mkx('abundant-jungle', 'Forest of Fertility', '豊穣の密林', 'field', 'forlion', 'v6'),
    mkx('heaven-tears-source', 'Tears of Heaven', '天涙の大水源', 'field', 'forlion', 'v6'),
    mkx('eternal-temple', 'Temple of Eternity', 'とこしえの神殿', 'field', 'forlion', 'v6'),
    mkx('fabol-mine', 'Fabol Mine', 'ファボル鉱山', 'dungeon', 'forlion', 'v6'),

    // ===== Ver.7 Zenias — Land at World's End =====
    // Surface approach (on Ogreed, sealed until Ver.7) — Zoomstone works here.
    mk('bakan-path', 'Bakan Mountain Pass', 'バカン山道', 'field', 'ogreed', 'v7'),
    mk('bakanugure-ruins', 'Bakangre Ruins', 'バカンウグレ遺跡', 'dungeon', 'ogreed', 'v7'),
    // Zenias itself (own travel item)
    mkx('hajimari', 'Land of Beginnings', 'はじまりの地', 'hub', 'zenias', 'v7'),
    mkx('amaraak', 'Amarak Kingdom', 'アマラーク王国', 'town', 'zenias', 'v7'),
    mkx('amaraak-castle', 'Amarak Castle', 'アマラーク城', 'dungeon', 'zenias', 'v7'),
    mkx('menet-village', 'Menet Village', 'メネト村', 'town', 'zenias', 'v7'),
    mkx('munieka', 'Munieka', 'ムニエカの町', 'town', 'zenias', 'v7'),
    mkx('restoria-plains', 'Restoria Plains', 'レストリア平野', 'field', 'zenias', 'v7'),
    mkx('crystal-forest', 'Crystalline Forest', '結晶の森', 'field', 'zenias', 'v7'),
    mkx('twilight-temple', 'Temple of Twilight', '宵の神殿', 'dungeon', 'zenias', 'v7'),
  ];

  // Railway stations form the inter-continent backbone (大陸間鉄道, 25G ring).
  // Modeled as a fully-connected set so the pathfinder can hop between any two.
  const STATIONS = [
    'glen', 'gartlant', 'jurette', 'verinard', 'azuran', 'kamiharumui',
    'gatara', 'dolworm', 'orfea', 'megistris', 'port-rendor', 'rakkaran',
  ];

  const e = (from, to, type, extra) => Object.assign({ from, to, type }, extra || {});

  const walkEdges = [
    // --- Ogreed ---
    e('langao-village', 'langao-highlands', 'walk'),
    e('langao-highlands', 'lions-gate', 'walk'),
    e('langao-highlands', 'lagi-snowfield', 'walk'),
    e('lions-gate', 'glen-east', 'walk'),
    e('glen-east', 'glen', 'walk'),
    e('glen-east', 'glen-west', 'walk'),
    e('glen-east', 'gelt-strait', 'walk'),
    e('glen', 'glen-west', 'walk'),
    e('glen', 'glen-castle', 'walk', { cost: 1 }),
    e('glen-west', 'bekon-ravine', 'walk'),
    e('gelt-strait', 'landon-foot', 'walk'),
    e('gelt-strait', 'landon-mountains', 'walk'),
    e('glen-west', 'zama-pass', 'walk', { note_en: 'approximate' }),
    e('gartlant', 'gartlant-territory', 'walk', { note_en: 'approximate' }),
    e('gartlant', 'gartlant-castle', 'walk', { cost: 1 }),

    // --- Eltona ---
    e('tsuskuru-village', 'tsuskuru-plains', 'walk'),
    e('tsuskuru-plains', 'kirika-grassland', 'walk'),
    e('tsuskuru-plains', 'eternal-forest', 'walk'),
    e('kirika-grassland', 'azuran-region', 'walk'),
    e('kirika-grassland', 'morinara-forest', 'walk'),
    e('azuran', 'azuran-region', 'walk'),
    e('azuran-region', 'suizen-wetland', 'walk'),
    e('azuran-region', 'kamiharumui-south', 'walk'),
    e('azuran-region', 'inamino-highway', 'walk'),
    e('azuran-region', 'kokage-settlement', 'walk'),
    e('inamino-highway', 'kamiharumui-south', 'walk'),
    e('kamiharumui-south', 'kamiharumui-north', 'walk'),
    e('suizen-wetland', 'sunset-grassland', 'walk'),
    e('kamiharumui', 'kamiharumui-south', 'walk', { note_en: 'approximate' }),
    e('kamiharumui', 'kamiharumui-castle', 'walk', { cost: 1 }),

    // --- Dwachakka ---
    e('gatara', 'gatara-moor', 'walk'),
    e('gatara-moor', 'caldea-path', 'walk'),
    e('caldea-path', 'goble-desert-east', 'walk'),
    e('goble-desert-east', 'dolworm', 'walk'),
    e('goble-desert-east', 'oasis-inn', 'walk'),
    e('agrani', 'raniakka-fault', 'walk', { note_en: 'approximate' }),

    // --- Pukland ---
    e('orfea', 'orfea-west', 'walk'),
    e('orfea', 'orfea-east', 'walk', { note_en: 'approximate' }),
    e('orfea-west', 'windmill-hill', 'walk'),
    e('windmill-hill', 'windmill-tower', 'walk', { note_en: 'approximate' }),
    e('windmill-hill', 'megistris-territory', 'walk'),
    e('megistris-territory', 'megistris', 'walk'),
    e('megistris', 'megistris-castle', 'walk', { cost: 1 }),
    e('pukuretto-village', 'pukuretto-region', 'walk', { note_en: 'approximate' }),

    // --- Wena ---
    e('jurette', 'juree-upper', 'walk'),
    e('juree-upper', 'kyurarana-coast', 'walk'),
    e('juree-upper', 'jureria-mine', 'walk'),
    e('kyurarana-coast', 'verinard-south', 'walk'),
    e('lenam-field', 'korutto-region', 'walk'),
    e('lenam-field', 'sierra-pilgrimage', 'walk'),
    e('korutto-region', 'lein-village', 'walk'),
    e('verinard', 'verinard-south', 'walk'),
    e('verinard', 'verinard-north', 'walk'),
    e('verinard', 'verinard-castle', 'walk', { cost: 1 }),
    e('verinard-south', 'verinard-west', 'walk'),
    e('verinard-north', 'verth-forest', 'walk'),
    e('verth-forest', 'buner-rainforest', 'walk'),
    e('buner-rainforest', 'keracona-forest', 'walk'),
  ];

  const otherEdges = [
    // Carriages (馬車, ~25G intra-continent)
    e('jurette', 'lein-village', 'carriage'),
    e('mountain-checkpoint', 'kamiharumui-south', 'carriage'),

    // --- Ver.2 Rendacia: ship in (Grand Titus), then walk / 馬車 hub at Granzdoora ---
    e('port-rendor', 'cocorata-beach', 'boat', { version: 'v2', note_en: 'Grand Titus liner' }),
    e('cocorata-beach', 'coniuear-plain', 'walk', { version: 'v2' }),
    e('coniuear-plain', 'three-gate-checkpoint', 'walk', { version: 'v2' }),
    e('coniuear-plain', 'granzdoora-domain', 'walk', { version: 'v2' }),
    e('granzdoora-domain', 'granzdoora', 'walk', { version: 'v2' }),
    e('granzdoora', 'granzdoora-castle', 'walk', { version: 'v2', cost: 1 }),
    e('three-gate-checkpoint', 'mersandi-granary', 'walk', { version: 'v2' }),
    e('mersandi-granary', 'mersandi', 'walk', { version: 'v2' }),
    e('granzdoora-domain', 'zedra-cavern', 'walk', { version: 'v2' }),
    e('arahagiro-region', 'arahagiro', 'walk', { version: 'v2' }),
    e('arahagiro-region', 'rinjahal-coast', 'walk', { version: 'v2' }),
    e('rinjahal-coast', 'pyramid', 'walk', { version: 'v2' }),
    e('granzdoora', 'mersandi', 'carriage', { version: 'v2' }),
    e('granzdoora', 'sered', 'carriage', { version: 'v2' }),
    e('granzdoora', 'arahagiro', 'carriage', { version: 'v2' }),
    e('granzdoora', 'dharma-temple', 'carriage', { version: 'v2' }),
    e('granzdoora', 'narubia', 'carriage', { version: 'v2' }),
    e('granzdoora', 'new-etene-village', 'carriage', { version: 'v2', note_en: 'in True Rendacia' }),

    // --- Ver.3 Nadragand: flying dragon to the Gate of the Abyss, then a travel-door hub ---
    e('granzdoora', 'nadragand-gate', 'travel_door', { version: 'v3', note_en: 'by flying dragon to the Gate of the Abyss' }),
    e('nadragand-gate', 'ejalerna', 'travel_door', { version: 'v3', note_en: 'into the Fire Realm' }),
    e('ejalerna', 'izanai-chamber', 'walk', { version: 'v3' }),
    e('izanai-chamber', 'apeka-village', 'travel_door', { version: 'v3' }),
    e('izanai-chamber', 'eesa-village', 'travel_door', { version: 'v3' }),
    e('izanai-chamber', 'caramora-village', 'travel_door', { version: 'v3' }),
    e('izanai-chamber', 'lushuka', 'travel_door', { version: 'v3' }),
    e('izanai-chamber', 'musto-town', 'travel_door', { version: 'v3' }),
    e('izanai-chamber', 'nadragram', 'travel_door', { version: 'v3' }),
    e('ejalerna', 'red-hot-wasteland', 'walk', { version: 'v3' }),
    e('red-hot-wasteland', 'mt-fezarius', 'walk', { version: 'v3' }),
    e('eesa-village', 'eternal-ice-field', 'walk', { version: 'v3' }),

    // --- Ver.4 the past: Etenel Cube time-jump from New Etene Village ---
    e('new-etene-village', 'kiinberg', 'travel_door', { version: 'v4', note_en: 'Etenel Cube time-jump' }),
    e('kiinberg', 'etene-territory', 'walk', { version: 'v4' }),
    e('etene-territory', 'bantoliyu', 'walk', { version: 'v4' }),
    e('bantoliyu', 'ruined-domineus', 'walk', { version: 'v4' }),
    e('kiinberg', 'tiplorone', 'walk', { version: 'v4' }),
    e('etene-territory', 'free-people-settlement', 'walk', { version: 'v4' }),
    e('kiinberg', 'ill-labyrinth', 'walk', { version: 'v4' }),

    // --- Ver.5 Makai: ferry from the Windmill Tower, hub at Daishinmon ---
    e('windmill-tower', 'gamirgo-island', 'boat', { version: 'v5', note_en: 'ferry into the Makai' }),
    e('gamirgo-island', 'daishinmon', 'walk', { version: 'v5' }),
    e('daishinmon', 'gelhena-field', 'walk', { version: 'v5' }),
    e('daishinmon', 'zekrais', 'walk', { version: 'v5' }),
    e('daishinmon', 'baldista', 'walk', { version: 'v5' }),
    e('daishinmon', 'pharazard', 'walk', { version: 'v5' }),
    e('daishinmon', 'great-demon-castle', 'walk', { version: 'v5' }),
    e('daishinmon', 'topol-village', 'walk', { version: 'v5' }),
    e('pharazard', 'jarimbaha-desert', 'walk', { version: 'v5' }),
    e('zekrais', 'zard-ruins', 'walk', { version: 'v5' }),

    // --- Ver.6 Forlion: story-gateway up, transfer-device spokes from the Outer District ---
    e('granzdoora', 'forlion-capital', 'travel_door', { version: 'v6', note_en: 'ascend with the Soul Candelabra' }),
    e('forlion-capital', 'forlion-outer', 'walk', { version: 'v6' }),
    e('forlion-outer', 'wasteland-trials', 'portal', { version: 'v6', note_en: 'transfer device' }),
    e('forlion-outer', 'radiant-meadows', 'portal', { version: 'v6', note_en: 'transfer device' }),
    e('forlion-outer', 'abundant-jungle', 'portal', { version: 'v6', note_en: 'transfer device' }),
    e('forlion-outer', 'heaven-tears-source', 'portal', { version: 'v6', note_en: 'transfer device' }),
    e('forlion-outer', 'eternal-temple', 'portal', { version: 'v6', note_en: 'transfer device' }),
    e('wasteland-trials', 'fabol-mine', 'walk', { version: 'v6' }),

    // --- Ver.7 Zenias: sealed path on Ogreed -> transfer device -> hub spokes ---
    e('zama-pass', 'bakan-path', 'walk', { version: 'v7', note_en: 'a path sealed until Version 7' }),
    e('bakan-path', 'bakanugure-ruins', 'walk', { version: 'v7' }),
    e('bakanugure-ruins', 'hajimari', 'travel_door', { version: 'v7', note_en: 'transfer device to Zenias' }),
    e('hajimari', 'amaraak', 'walk', { version: 'v7' }),
    e('hajimari', 'menet-village', 'walk', { version: 'v7' }),
    e('hajimari', 'munieka', 'walk', { version: 'v7' }),
    e('hajimari', 'restoria-plains', 'walk', { version: 'v7' }),
    e('amaraak', 'amaraak-castle', 'walk', { version: 'v7' }),
    e('restoria-plains', 'crystal-forest', 'walk', { version: 'v7' }),
    e('munieka', 'twilight-temple', 'walk', { version: 'v7' }),
  ];

  // Railway clique among stations.
  const railEdges = [];
  for (let i = 0; i < STATIONS.length; i++) {
    for (let j = i + 1; j < STATIONS.length; j++) {
      railEdges.push(e(STATIONS[i], STATIONS[j], 'train'));
    }
  }

  // Full base-game (Ver.1) walk/carriage/ferry adjacency, researched per
  // continent (see research/adjacency-*.md) so every field and dungeon is
  // reachable on foot rather than warp-only. Deduped against walkEdges above.
  const baseAdjacencyEdges = [
    // --- Dwachakka ---
    e('raniakka-fault', 'mogarim-highway', 'walk'),
    e('raniakka-fault', 'zaguban-hills', 'walk'),
    e('mogarim-highway', 'mogare-camp', 'walk'),
    e('mogarim-highway', 'gatara-moor', 'walk'),
    e('mogarim-highway', 'ezesol-gorge', 'walk'),
    e('gatara-moor', 'thermari-highlands', 'walk'),
    e('caldea-path', 'ezesol-gorge', 'walk'),
    e('caldea-path', 'daraz-mine-field', 'walk'),
    e('goble-desert-east', 'goble-desert-west', 'walk'),
    e('goble-desert-east', 'dematode-heights', 'walk'),
    e('goble-desert-west', 'merchants-tent', 'walk'),
    e('goble-desert-west', 'boronus-lava', 'walk'),
    e('zaguban-hills', 'thermari-highlands', 'walk'),
    e('acronia-mine', 'raniakka-fault', 'walk'),
    e('rani-cave', 'raniakka-fault', 'walk'),
    e('mogare-cave', 'mogarim-highway', 'walk'),
    e('urbea-ruins', 'gatara-moor', 'walk'),
    e('gurug-underpass', 'gatara-moor', 'walk'),
    e('caldea-cave', 'caldea-path', 'walk'),
    e('calsadra-volcano', 'goble-desert-east', 'walk'),
    e('sandstone-cave', 'goble-desert-west', 'walk'),
    e('boronus-pit', 'boronus-lava', 'walk'),
    e('farthest-ruins', 'boronus-lava', 'walk'),
    e('dalaria-ruins', 'daraz-mine-field', 'walk'),
    e('gatara-moor', 'agrani', 'carriage'),
    e('gatara-moor', 'oasis-inn', 'carriage'),
    e('goble-desert-east', 'agrani', 'carriage'),
    e('goble-desert-east', 'mogarim-highway', 'carriage'),
    // --- Eltona ---
    e('mountain-checkpoint', 'inamino-highway', 'walk'),
    e('cliff-edge-village', 'sunset-grassland', 'walk'),
    e('kamiharumui', 'kamiharumui-north', 'walk'),
    e('kamiharumui-castle', 'kamiharumui-north', 'walk', { note_en: 'approximate' }),
    e('azuran-region', 'morinara-forest', 'walk'),
    e('inamino-highway', 'suizen-wetland', 'walk'),
    e('kamiharumui-north', 'dream-forest', 'walk'),
    e('kamiharumui-north', 'sunset-grassland', 'walk'),
    e('sunset-grassland', 'cursed-land', 'walk'),
    e('sui-tower', 'suizen-wetland', 'walk'),
    e('sui-shrine', 'sui-tower', 'walk'),
    e('abandoned-castle', 'dream-forest', 'walk'),
    e('morinara-underground', 'morinara-forest', 'walk'),
    e('mysterious-labyrinth', 'tsuskuru-village', 'walk'),
    // --- Ogreed ---
    e('cove-settlement', 'gilzad-region', 'walk', { note_en: 'approximate' }),
    e('glen-east', 'bekon-ravine', 'walk'),
    e('landon-foot', 'landon-mountains', 'walk'),
    e('landon-foot', 'zama-pass', 'walk'),
    e('landon-foot', 'goz-ravine', 'walk'),
    e('zama-pass', 'gartlant-territory', 'walk'),
    e('gartlant-territory', 'gilzad-region', 'walk'),
    e('gartlant-territory', 'orseco-heights', 'walk'),
    e('gartlant-territory', 'badley-rocky', 'walk'),
    e('ronda-ice-cave', 'langao-highlands', 'walk'),
    e('nagua-cave', 'langao-highlands', 'walk'),
    e('daz-rock-cave', 'langao-highlands', 'walk'),
    e('pirates-hideout', 'gilzad-region', 'walk'),
    e('hunters-cave', 'gilzad-region', 'walk'),
    e('togas-rock-path', 'gilzad-region', 'walk'),
    e('orseco-colosseum', 'orseco-heights', 'walk'),
    e('gazbaran-sealed-cave', 'badley-rocky', 'walk'),
    e('glen-east', 'langao-village', 'carriage'),
    e('glen-east', 'zama-pass', 'carriage'),
    // --- Pukland ---
    e('pukuretto-region', 'popora-region', 'walk'),
    e('popora-region', 'orfea-east', 'walk'),
    e('orfea-east', 'poporia-mushroom', 'walk'),
    e('orfea-west', 'rinkle-region', 'walk'),
    e('megistris-territory', 'choppi-wasteland', 'walk'),
    e('megistris-territory', 'ephistesa-hills', 'walk'),
    e('choppi-wasteland', 'ephistesa-hills', 'walk'),
    e('orfea-east', 'pipi-inn', 'walk'),
    e('choppi-wasteland', 'wilderness-rest', 'walk'),
    e('megistris', 'fairy-library', 'walk'),
    e('megistris-castle', 'windmill-tower', 'walk'),
    e('pukuretto-region', 'valley-defilement', 'walk'),
    e('popora-region', 'sages-hideaway', 'walk'),
    e('popora-region', 'poporapa-cave', 'walk'),
    e('popora-region', 'peshuya-cavity', 'walk'),
    e('orfea-east', 'oruppa-cave', 'walk'),
    e('orfea-west', 'myruel-forest', 'walk'),
    e('orfea-west', 'feruaba-cave', 'walk'),
    e('megistris-territory', 'megiraza-cave', 'walk'),
    e('megistris-territory', 'pupera-tunnel', 'walk'),
    // --- Wena Isles ---
    e('prayer-inn', 'lenam-field', 'walk'),
    e('jurette', 'muse-coast', 'walk'),
    e('jurette', 'juree-lower-cavern', 'walk'),
    e('seaside-trading', 'verinard-south', 'walk'),
    e('jungle-encampment', 'buner-rainforest', 'walk'),
    e('verinard-castle', 'verinard-south', 'walk'),
    e('verinard-castle', 'verinard-north', 'boat'),
    e('lenam-field', 'muse-coast', 'walk'),
    e('muse-coast', 'ladis-isle', 'walk'),
    e('muse-coast', 'cat-island', 'walk'),
    e('muse-coast', 'juree-lower-cavern', 'walk'),
    e('verinard-south', 'verinard-north', 'walk'),
    e('verinard-west', 'quedo-hills', 'walk'),
    e('beach-cave', 'korutto-region', 'walk'),
    e('underground-lake-cave', 'korutto-region', 'walk'),
    e('underground-lake-cave', 'lenam-field', 'walk'),
    e('juree-lower-cavern', 'lenam-field', 'walk'),
    e('jureida-tower-ruins', 'juree-lower-cavern', 'walk'),
    e('sleeping-wisdom-ruins', 'ladis-isle', 'walk'),
    e('sea-melting-cave', 'kyurarana-coast', 'walk'),
    e('eternal-labyrinth', 'verinard-north', 'walk'),
    e('poetry-ruins', 'buner-rainforest', 'walk'),
  ];

  const edges = walkEdges.concat(otherEdges, baseAdjacencyEdges, railEdges);

  // Broad "warp to a class of places" services -> virtual edges in the engine.
  const warpRules = [
    { ability: 'zoom', type: 'zoom', registered: true },
    { ability: 'mega_zoom', type: 'portal', toFlag: 'megaZoom' },
    { ability: 'content_guide', type: 'portal', toFlag: 'contentGuide' },
    { ability: 'bashikko', type: 'npc_warp', fromFlag: 'bashikko', toFlag: 'zoomable', cost: 3 },
  ];

  global.DQX_WORLD = { versions, continents, nodes, edges, warpRules };
})(window);
