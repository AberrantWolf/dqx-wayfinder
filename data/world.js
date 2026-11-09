/*
 * DQX Wayfinder — world data (the travel graph).
 *
 * Loaded as a classic <script> assigning window.DQX_WORLD (no modules / no
 * fetch, so the page works from disk and from a static host alike).
 *
 * Built from community-wiki research (see research/*.md). Japanese names are
 * canonical; English names follow the DQXClarity fan translation / Ethene wiki
 * where a source exists, falling back to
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
 * edge:  { from, to, type, bidirectional?, cost?, version?, storyReq?, note_en? }
 *   type:     'walk' | 'carriage' | 'boat' | 'train' | 'fly' | 'travel_door' | 'portal'
 *   bidirectional defaults to true.
 *
 * warpRules: broad "warp to a class of places" services (Zoomstone / Mega
 *   Zoomstone / Content Guide / Bashikko). Turned into virtual edges by the
 *   engine when the player has the matching ability.
 *
 * Coverage is strongest in the base game. Expansion maps and routes are partial.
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
    { id: 'v7', order: 7, short: '7.x', name_en: 'The Door to the Future and the Slumbering Girl (7.x)', name_jp: '未来への扉とまどろみの少女', minors: [0, 1, 2, 3, 4, 5, 6] },
    { id: 'v8', order: 8, short: '8.x', name_en: 'The Lost Children of Time & Space (8.x)', name_jp: '時空の迷い子たち', minors: [0, 1] },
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
    { id: 'yumagram', name_en: 'Yumagram', name_jp: 'ユーマグラム' },
  ];

  // node helper — zoomable defaults true except for dungeons; merge extra flags.
  function mk(id, name_en, name_jp, type, continent, version, extra) {
    const node = { id, name_en, name_jp, type, continent, version: version || null };
    node.zoomable = type !== 'dungeon';
    return Object.assign(node, extra || {});
  }
  // Other worlds have their own travel destinations, separate from personal
  // Zoomstone registrations and Bashikko destinations in Astoltia.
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
    mkx('ronda-cape', 'Rhonda Cape', 'ロンダ岬', 'field', 'ogreed', 'v1'),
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
    mk('raniakka-fault', 'Raniakka Fault', 'ラニアッカ断層帯', 'field', 'dwachakka', 'v1'),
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
    mk('fairy-library', 'Fairy Library', '妖精図書館', 'town', 'pukland', 'v1', { zoomable: false }),
    mk('pipi-inn', "Pippi's Inn", 'ピィピのお宿', 'town', 'pukland', 'v1'),
    mk('windmill-tower', 'Wondrous Windmill Tower', 'キラキラ大風車塔', 'town', 'pukland', 'v1'),
    mk('wilderness-rest', 'Wilderness Retreat', '荒野の休息所', 'town', 'pukland', 'v1'),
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
    mk('kyurarana-coast', 'Culalana Coast', 'キュララナ海岸', 'field', 'wena', 'v1'),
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
    mk('juree-lower-ruins', 'Lower Jule Island Ruins', 'ジュレー島下層遺跡', 'dungeon', 'wena', 'v1'),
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
    mk('new-etene-village', 'New Ethene Village', '新エテーネの村', 'town', 'rendacia', 'v3', { storyReq: '3.5', hub: true, chimeReturn: true }),
    mkx('nadragand-gate', 'Abyss Gate', '奈落の門', 'dungeon', 'rendacia', 'v2', { storyReq: '2.4' }),
    mk('coniuear-plain', 'Coniware Plain', 'コニウェア平原', 'field', 'rendacia', 'v2'),
    mk('granzdoora-domain', 'Gran Zedora Territory', 'グランゼドーラ領', 'field', 'rendacia', 'v2'),
    mk('mersandi-granary', 'Melsandy Millfields', 'メルサンディ穀倉帯', 'field', 'rendacia', 'v2'),
    mk('arahagiro-region', 'Al-Ahagiro Region', 'アラハギーロ地方', 'field', 'rendacia', 'v2'),
    mk('rinjahal-coast', 'Linjahar Coast', 'リンジャハル海岸', 'field', 'rendacia', 'v2'),
    mk('wald-headwaters', 'Wald Headwaters', 'ワルド水源', 'field', 'rendacia', 'v2'),
    mk('revule-south', 'Revule Highway South', 'レビュール街道南', 'field', 'rendacia', 'v2'),
    mk('revule-north', 'Revule Highway North', 'レビュール街道北', 'field', 'rendacia', 'v2'),
    mk('rovos-highlands', 'Rovos Highlands', 'ロヴォス高地', 'field', 'rendacia', 'v2'),
    mk('defel-desert', 'Defel Desert', 'デフェル荒野', 'field', 'rendacia', 'v2'),
    mk('waterfall-village', 'Waterfall Village', '滝を臨む集落', 'town', 'rendacia', 'v2'),
    mk('celedot-pass', 'Celedot Mountain Pass', 'セレドット山道', 'field', 'rendacia', 'v2'),
    mk('pyramid', 'Pyramid', 'ピラミッド', 'dungeon', 'rendacia', 'v2'),
    mk('zedra-cavern', 'Zedra Cave', 'ゼドラ洞', 'dungeon', 'rendacia', 'v2'),

    mk('true-granzdoora', 'True Gran Zedora', '真グランゼドーラ王国', 'town', 'rendacia', 'v2', { storyReq: '2.1', hub: true }),
    mk('true-granzdoora-castle', 'True Gran Zedora Castle', '真のグランゼドーラ城', 'town', 'rendacia', 'v2', { storyReq: '2.1' }),
    mkx('true-granzdoora-domain', 'True Gran Zedora Territory', '真のグランゼドーラ領', 'field', 'rendacia', 'v2', { storyReq: '2.1' }),
    mkx('true-revule-north', 'True Revule Highway North', '真のレビュール街道北', 'field', 'rendacia', 'v2', { storyReq: '2.1' }),
    mkx('true-revule-south', 'True Revule Highway South', '真のレビュール街道南', 'field', 'rendacia', 'v2', { storyReq: '2.1' }),
    mk('true-three-gate-checkpoint', 'True Three Way Gate', '真の三門の関所', 'town', 'rendacia', 'v2', { storyReq: '2.1' }),
    mk('made-isle', 'Made Isle', 'マデ島', 'field', 'rendacia', 'v2', { storyReq: '2.3' }),
    mkx('surea-coast', 'Surea Coast', 'スレア海岸', 'field', 'rendacia', 'v2', { storyReq: '2.3' }),

    // ===== Ver.3 Nadragand — dragon world (own travel item; not surface-zoomable) =====
    mkx('izanai-chamber', 'Hall of Invitation', 'いざないの間', 'hub', 'nadragand', 'v3', { storyReq: '3.2' }),
    mkx('ejalerna', 'Ejarna City', '聖都エジャルナ', 'town', 'nadragand', 'v3', { storyReq: '3.1' }),
    mkx('apeka-village', 'Apeka Village', 'アペカの村', 'town', 'nadragand', 'v3', { storyReq: '3.1' }),
    mkx('eesa-village', 'Ether Village', 'イーサの村', 'town', 'nadragand', 'v3', { storyReq: '3.2' }),
    mkx('caramora-village', 'Carlamora Village', 'カーラモーラ村', 'town', 'nadragand', 'v3', { storyReq: '3.3' }),
    mkx('lushuka', 'Undersea City Ruska', '海底都市ルシュカ', 'town', 'nadragand', 'v3', { storyReq: '3.4' }),
    mkx('musto-town', 'Morst', 'ムストの町', 'town', 'nadragand', 'v3', { storyReq: '3.5' }),
    mkx('red-hot-wasteland', 'Red Hot Desert', '赤熱の荒野', 'field', 'nadragand', 'v3', { storyReq: '3.1' }),
    mkx('eternal-ice-field', 'Permafrost Plains', 'とこしえの氷原', 'field', 'nadragand', 'v3', { storyReq: '3.2' }),
    mkx('valley-of-fire', 'Valley of Fire', '烈火の渓谷', 'field', 'nadragand', 'v3', { storyReq: '3.1' }),
    mkx('mt-fezarius', 'Featherias Mountain', 'フェザリアス山', 'dungeon', 'nadragand', 'v3', { storyReq: '3.1' }),
    mkx('carrel-ice-cave', 'Carrel Ice Cave', 'カーレルの氷雪洞', 'dungeon', 'nadragand', 'v3', { storyReq: '3.2' }),
    mkx('tree-of-grace', 'Tree of Grace', '恵みの木', 'field', 'nadragand', 'v3', { storyReq: '3.2' }),
    mkx('frosty-floes', 'Frosty Floes', '白霜の流氷野', 'field', 'nadragand', 'v3', { storyReq: '3.2' }),
    mkx('ice-tower', 'Ice Tower', '氷晶の聖塔', 'dungeon', 'nadragand', 'v3', { storyReq: '3.2' }),
    mkx('dark-edge', 'Dark Edge', '闇の辺獄', 'field', 'nadragand', 'v3', { storyReq: '3.3' }),
    mkx('vale-of-shadow', 'Vale of Shadow', '影の谷', 'dungeon', 'nadragand', 'v3', { storyReq: '3.3' }),
    mkx('utopia', 'Utopia', '楽園', 'field', 'nadragand', 'v3', { storyReq: '3.3' }),
    mkx('dark-tower', 'Dark Tower', '冥闇の聖塔', 'dungeon', 'nadragand', 'v3', { storyReq: '3.3' }),
    mkx('orfine-sea', 'Orfine Sea', 'オーフィーヌの海', 'field', 'nadragand', 'v3', { storyReq: '3.4' }),
    mkx('orfine-seabed', 'Orfine Seabed', 'オーフィーヌ海底', 'field', 'nadragand', 'v3', { storyReq: '3.4' }),
    mkx('kashal-temple', 'Kashal Undersea Temple', 'カシャル海底神殿', 'town', 'nadragand', 'v3', { storyReq: '3.4' }),
    mkx('water-tower', 'Water Tower', '天水の聖塔', 'dungeon', 'nadragand', 'v3', { storyReq: '3.4' }),
    mkx('thundering-hills', 'Thundering Hills', '迅雷の丘', 'field', 'nadragand', 'v3', { storyReq: '3.5' }),
    mkx('nadragram', 'Nadragram Remains', '神墟ナドラグラム', 'dungeon', 'nadragand', 'v3', { storyReq: '3.5' }),

    // ===== Ver.4 the past — Ancient Etene (own travel item) =====
    mkx('kiinberg', 'Kimbel City', '王都キィンベル', 'town', 'etene-past', 'v4'),
    mkx('free-people-settlement', 'Freedom Village', '自由人の集落', 'town', 'etene-past', 'v4'),
    mkx('etene-territory', 'Ethene Kingdom Area', 'エテーネ王国領', 'field', 'etene-past', 'v4'),
    mkx('bantoliyu', 'Bantryu Region', 'バントリユ地方', 'field', 'etene-past', 'v4'),
    mkx('tiplorone', 'Tiplone Highlands', 'ティプローネ高地', 'field', 'etene-past', 'v4'),
    mkx('ruined-domineus', 'Abandoned Domineus Mansion', '廃墟のドミネウス邸', 'dungeon', 'etene-past', 'v4'),
    mkx('ill-labyrinth', 'Illusory Labyrinth', 'イル・ラビリンス', 'dungeon', 'etene-past', 'v4'),
    mkx('frontier-guard-post', 'Frontier Guard Post', '辺境警備隊詰所', 'town', 'etene-past', 'v4', { storyReq: '4.0' }),
    mkx('echoing-sea-cave', 'Echoing Sea Cave', '残響の海蝕洞', 'dungeon', 'etene-past', 'v4', { storyReq: '4.0' }),
    mkx('padrea-mansion', 'Padrea Mansion', 'パドレア邸', 'town', 'etene-past', 'v4', { storyReq: '4.0' }),

    // ===== Ver.5 Makai — Demon World (Abyss Jewel travel) =====
    mk('gamirgo-island', "Gamilgo's Shield", 'ガミルゴの盾島', 'field', 'ogreed', 'v5', { zoomable: false }),
    mkx('daishinmon', 'Demongate', '大審門', 'hub', 'makai', 'v5'),
    mkx('zekrais', 'Zechres', 'ゼクレス魔導国', 'town', 'makai', 'v5'),
    mkx('baldista', 'Fortress Valdista', 'バルディスタ要塞', 'town', 'makai', 'v5'),
    mkx('pharazard', 'Farazard', '砂の都ファラザード', 'town', 'makai', 'v5'),
    mkx('topol-village', 'Topol Village', 'トポルの村', 'town', 'makai', 'v5', { storyReq: '5.2' }),
    mkx('great-demon-castle', "Demon Lord's Castle", '大魔王城', 'town', 'makai', 'v5', { storyReq: '5.2' }),
    mkx('deathdio-darklands', 'Deathdio Darklands', 'デスディオ暗黒荒原', 'field', 'makai', 'v5', { storyReq: '5.2' }),
    mkx('gelhena-field', 'Gerhena Field', 'ゲルヘナ幻野', 'field', 'makai', 'v5'),
    mkx('belvain-west', 'Belvain Forest West', 'ベルヴァインの森西', 'field', 'makai', 'v5'),
    mkx('belvain-east', 'Belvain Forest East', 'ベルヴァインの森東', 'field', 'makai', 'v5'),
    mkx('valdia-mountains', 'Valdia Mountains', 'バルディア山岳地帯', 'field', 'makai', 'v5'),
    mkx('gaussia-woodlands', 'Gaussia Woodlands', 'ガウシア樹海', 'field', 'makai', 'v5', { storyReq: '5.2' }),
    mkx('jarimbaha-desert', 'Jyarimbaha Desert', 'ジャリムバハ砂漠', 'field', 'makai', 'v5'),
    mkx('zard-ruins', 'Zard Ruins', 'ザード遺跡', 'dungeon', 'makai', 'v5'),

    mkx('old-necrodea', 'Old Necrodea Area', '旧ネクロデア領', 'field', 'makai', 'v5', { storyReq: '5.1' }),
    mkx('necrodea-capital-ruins', 'Necrodea Capital Ruins', '王都ネクロデア跡', 'field', 'makai', 'v5', { storyReq: '5.1' }),
    mkx('bloody-beach', 'Bloody Beach', '血潮の浜辺', 'field', 'makai', 'v5', { storyReq: '5.1' }),
    mkx('farazard-castle', 'Farazard Castle', 'ファラザード城', 'town', 'makai', 'v5'),

    // ===== Ver.6 Forlion — sky realm (Soul Candelabra + transfer devices) =====
    mkx('place-of-preparation', 'Place of Preparation', 'そなえの場', 'hub', 'forlion', 'v6', { storyReq: '6.0' }),
    mkx('cave-to-the-court', 'Cave to the Court', '儀礼場への洞くつ', 'dungeon', 'forlion', 'v6', { storyReq: '6.0' }),
    mkx('wasteland-trials-lower', 'Wilderness of Trials (Lower)', '試みの荒野 下層', 'field', 'forlion', 'v6', { storyReq: '6.0' }),
    mkx('court-of-warriors', 'Court of Warriors', '戦士の儀礼場', 'dungeon', 'forlion', 'v6', { storyReq: '6.0' }),
    mkx('fourion-worksite', 'Fourion Worksite', 'フォーリオン造成地', 'field', 'forlion', 'v6', { storyReq: '6.2' }),
    mkx('forlion-capital', 'Fourion', '神都フォーリオン', 'town', 'forlion', 'v6'),
    mkx('forlion-outer', 'Outer Fourion', 'フォーリオン外郭', 'hub', 'forlion', 'v6'),
    mkx('wasteland-trials', 'Wilderness of Trials', '試みの荒野', 'field', 'forlion', 'v6'),
    mkx('radiant-meadows', 'Shining Meadow', '輝きの草原', 'field', 'forlion', 'v6'),
    mkx('abundant-jungle', 'Forest of Fertility', '豊穣の密林', 'field', 'forlion', 'v6'),
    mkx('heaven-tears-source', 'Tears of Heaven', '天涙の大水源', 'field', 'forlion', 'v6'),
    mkx('eternal-temple', 'Temple of Eternity', 'とこしえの神殿', 'field', 'forlion', 'v6', { storyReq: '6.2' }),
    mkx('fabol-mine', 'Fabol Mine', 'ファボル鉱山', 'dungeon', 'forlion', 'v6'),

    // ===== Ver.7 Zenias — Land at World's End =====
    // Surface approach (on Ogreed, sealed until Ver.7) — Zoomstone works here.
    mk('bakan-path', 'Bakan Mountain Pass', 'バカン山道', 'field', 'ogreed', 'v7'),
    mk('bakanugure-ruins', 'Bakangre Ruins', 'バカンウグレ遺跡', 'dungeon', 'ogreed', 'v7'),
    // Zenias itself (own travel item)
    mkx('hajimari', 'Land of Beginnings', 'はじまりの地', 'hub', 'zenias', 'v7'),
    mkx('amaraak', 'Amarak Castle Town', 'アマラーク城下町', 'town', 'zenias', 'v7'),
    mkx('amaraak-castle', 'Amarak Castle', 'アマラーク城', 'dungeon', 'zenias', 'v7'),
    mkx('menet-village', 'Menet Village', 'メネト村', 'town', 'zenias', 'v7'),
    mkx('munieka', 'Munieka', 'ムニエカの町', 'town', 'zenias', 'v7'),
    mkx('restoria-plains', 'Restoria Plains', 'レストリア平野', 'field', 'zenias', 'v7'),
    mkx('stahl-minefield', 'Stahl Minefield', 'シュタール鉱野', 'field', 'zenias', 'v7'),
    mkx('riverside-rest-area', 'Riverside Rest Area', '川辺の休憩所', 'field', 'zenias', 'v7'),
    mkx('turbia-meadows', 'Turbia Meadows', 'タービア草原', 'field', 'zenias', 'v7'),
    mkx('munieka-region', 'Munieka Region', 'ムニエカ地方', 'field', 'zenias', 'v7'),
    mkx('larambla-trail', 'Larambla Trail', 'ラランブラ山道', 'field', 'zenias', 'v7'),
    mkx('crystal-forest', 'Crystalline Forest', '結晶の森', 'field', 'zenias', 'v7'),
    mkx('twilight-temple', 'Temple of Twilight', '宵の神殿', 'dungeon', 'zenias', 'v7'),

    mkx('angelfall-region', 'Angelfall Region', 'ウォルド地方', 'field', 'zenias', 'v7', { storyReq: '7.0' }),
    mkx('lake-zenit', 'Lake Zenit', '聖湖ゼニート', 'town', 'zenias', 'v7', { storyReq: '7.0' }),
    mkx('palace-of-zenith', 'Palace of Zenith', 'ゼニスの封宮', 'dungeon', 'zenias', 'v7', { storyReq: '7.0' }),

    mkx('timeseer-spring', 'Timeseer Spring', '時見の泉', 'field', 'rendacia', 'v7', { storyReq: '7.4' }),
    mkx('makyuri-village', 'Makyuri Village', 'マキュリ集落', 'town', 'zenias', 'v7', { storyReq: '7.4' }),
    mkx('kyuron-hills', 'Kyuron Hills', 'キュロン丘陵', 'field', 'zenias', 'v7', { storyReq: '7.4' }),
    mkx('kyuron-marshlands', 'Kyuron Marshlands', 'キュロン湿原', 'field', 'zenias', 'v7', { storyReq: '7.4' }),
    mkx('kyurongrass-garden', 'Kyurongrass Garden', 'キュロン草園', 'field', 'zenias', 'v7', { storyReq: '7.4' }),

    // ===== Ver.8 Yumagram — Chime of Time destinations and nearby maps =====
    mkx('emerging-coast', 'Emerging Coast', 'エマージュ海岸', 'field', 'yumagram', 'v8', { inYumagram: true, chimePoint: true }),
    mkx('emerging-forest', 'Emerging Forest', 'エマージュの森', 'field', 'yumagram', 'v8', { inYumagram: true }),
    mkx('calamad-plateau', 'Calamad Plateau', 'カラマド高原', 'field', 'yumagram', 'v8', { inYumagram: true, chimePoint: true }),
    mkx('calamad', 'Calamad', 'カラマドの町', 'town', 'yumagram', 'v8', { inYumagram: true, chimePoint: true }),
    mkx('lost-vestige', 'Lost Vestige', '亡国の遺構', 'dungeon', 'yumagram', 'v8', { inYumagram: true, chimePoint: true, storyReq: '8.0' }),
    mkx('solbern-region', 'Solbern Region', 'ソルベルム領', 'field', 'yumagram', 'v8', { inYumagram: true, chimePoint: true, storyReq: '8.0' }),
    mkx('solbern-kingdom', 'Solbern Kingdom', 'ソルベルム王国', 'town', 'yumagram', 'v8', { inYumagram: true, chimePoint: true, storyReq: '8.0' }),
    mkx('solbern-palace', 'Solbern Palace', 'ソルベルム宮殿', 'town', 'yumagram', 'v8', { inYumagram: true, chimePoint: true, storyReq: '8.0' }),
    mkx('calsadora-camp', 'Calsadora Camp', 'カルサドラキャンプ', 'town', 'yumagram', 'v8', { inYumagram: true, chimePoint: true, storyReq: '8.0' }),
    mkx('calsadora-channel', 'Calsadora Channel', 'カルサドラ溶岩窟', 'dungeon', 'yumagram', 'v8', { inYumagram: true, chimePoint: true, storyReq: '8.0' }),
    mkx('shifting-sands', 'The Shifting Sands', '流砂の海原', 'field', 'yumagram', 'v8', { inYumagram: true, chimePoint: true, storyReq: '8.0' }),
    mkx('dalmurd-ruins', 'Dalmurd Ruins', 'ダラマッド遺跡', 'dungeon', 'yumagram', 'v8', { inYumagram: true, chimePoint: true, storyReq: '8.0' }),
    mkx('ranikalka-area', 'Ranikalka Area', 'ラニカルカ地帯', 'field', 'yumagram', 'v8', { inYumagram: true, chimePoint: true, storyReq: '8.0' }),
    mkx('agrah-village', 'Agrah Village', 'アグーラ廃村', 'town', 'yumagram', 'v8', { inYumagram: true, chimePoint: true, storyReq: '8.0' }),
    mkx('saltona-canyon', 'Saltona Canyon', 'ソルトナ峡谷', 'field', 'yumagram', 'v8', { inYumagram: true, chimePoint: true, storyReq: '8.0' }),
    mkx('fort-volzaad', 'Fort Volzaad', 'ヴォルザッド要塞', 'dungeon', 'yumagram', 'v8', { inYumagram: true, chimePoint: true, storyReq: '8.0' }),
    mkx('volzaad-tower', 'Volzaad Central Tower', 'ヴォルザッド中央塔', 'dungeon', 'yumagram', 'v8', { inYumagram: true, chimePoint: true, storyReq: '8.0' }),
    mkx('volzaad-underkeep', 'Volzaad Underkeep', 'ヴォルザッド地下迷宮', 'dungeon', 'yumagram', 'v8', { inYumagram: true, chimePoint: true, storyReq: '8.0' }),
    mkx('hourai-plains', 'Hourai Plains', 'ホウライ平野', 'field', 'yumagram', 'v8', { inYumagram: true, chimePoint: true, storyReq: '8.1' }),
    mkx('hakonami', 'Hakonami', 'ハコナミの町', 'town', 'yumagram', 'v8', { inYumagram: true, storyReq: '8.1' }),
    mkx('kanami-prairie', 'Kanami Prairie', 'カナミ草原', 'field', 'yumagram', 'v8', { inYumagram: true, storyReq: '8.1' }),
    mkx('miasma-laboratory', 'Miasma Laboratory', '魔瘴研究所', 'dungeon', 'yumagram', 'v8', { inYumagram: true, storyReq: '8.1' }),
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
    e('azuran-region', 'inamino-highway', 'walk'),
    e('azuran-region', 'kokage-settlement', 'walk'),
    e('inamino-highway', 'kamiharumui-south', 'walk'),
    e('kamiharumui-south', 'kamiharumui-north', 'walk'),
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
    e('windmill-hill', 'windmill-tower', 'walk'),
    e('windmill-hill', 'megistris-territory', 'walk'),
    e('megistris-territory', 'megistris', 'walk'),
    e('megistris', 'megistris-castle', 'walk', { cost: 1 }),
    e('pukuretto-village', 'pukuretto-region', 'walk', { note_en: 'approximate' }),

    // --- Wena ---
    e('jurette', 'juree-upper', 'walk'),
    e('juree-upper', 'kyurarana-coast', 'walk'),
    e('juree-upper', 'jureria-mine', 'walk'),
    e('lenam-field', 'korutto-region', 'walk'),
    e('lenam-field', 'sierra-pilgrimage', 'walk'),
    e('korutto-region', 'lein-village', 'walk'),
    e('verinard', 'verinard-castle', 'walk', { cost: 1 }),
    e('verinard-south', 'verinard-west', 'boat', { note_en: 'take the ferry at C-3 in Verinard South' }),
    e('verinard-north', 'verth-forest', 'walk'),
    e('verth-forest', 'buner-rainforest', 'walk'),
    e('buner-rainforest', 'keracona-forest', 'boat', { note_en: 'take the ferry at G-7 in Booner Rainforest' }),
  ];

  const otherEdges = [
    // Carriages (馬車, ~25G intra-continent)
    e('jurette', 'lein-village', 'carriage'),

    // --- Ver.2 Rendacia: ship in (Grand Titus), then walk / 馬車 hub at Granzdoora ---
    e('port-rendor', 'cocorata-beach', 'boat', { version: 'v2', note_en: 'Grand Titus liner at South Port Lendor' }),
    e('cocorata-beach', 'coniuear-plain', 'walk', { version: 'v2' }),
    e('coniuear-plain', 'three-gate-checkpoint', 'walk', { version: 'v2' }),
    e('three-gate-checkpoint', 'revule-south', 'walk', { version: 'v2', note_en: 'the gate opens after collecting all three butterflies' }),
    e('revule-south', 'revule-north', 'walk', { version: 'v2' }),
    e('revule-north', 'granzdoora-domain', 'walk', { version: 'v2' }),
    e('revule-north', 'rovos-highlands', 'walk', { version: 'v2' }),
    e('granzdoora-domain', 'rovos-highlands', 'walk', { version: 'v2' }),
    e('rovos-highlands', 'zedra-cavern', 'walk', { version: 'v2' }),
    e('three-gate-checkpoint', 'wald-headwaters', 'walk', { version: 'v2' }),
    e('wald-headwaters', 'mersandi-granary', 'walk', { version: 'v2' }),
    e('wald-headwaters', 'defel-desert', 'walk', { version: 'v2' }),
    e('defel-desert', 'pyramid', 'walk', { version: 'v2', note_en: 'Pyramid entrance at G-2 in False Defel Desert' }),
    e('defel-desert', 'arahagiro-region', 'walk', { version: 'v2' }),
    e('arahagiro-region', 'waterfall-village', 'walk', { version: 'v2' }),
    e('waterfall-village', 'celedot-pass', 'walk', { version: 'v2' }),
    e('celedot-pass', 'rinjahal-coast', 'walk', { version: 'v2' }),
    e('celedot-pass', 'sered', 'walk', { version: 'v2' }),
    e('sered', 'dharma-temple', 'walk', { version: 'v2' }),
    e('granzdoora-domain', 'granzdoora', 'walk', { version: 'v2' }),
    e('granzdoora', 'granzdoora-castle', 'walk', { version: 'v2', cost: 1 }),
    e('mersandi-granary', 'mersandi', 'walk', { version: 'v2' }),
    e('arahagiro-region', 'arahagiro', 'walk', { version: 'v2' }),
    e('granzdoora-domain', 'mersandi', 'carriage', { version: 'v2', bidirectional: false, note_en: 'board outside Gran Zedora after visiting the destination' }),
    e('granzdoora-domain', 'sered', 'carriage', { version: 'v2', bidirectional: false, note_en: 'board outside Gran Zedora after visiting the destination' }),
    e('granzdoora-domain', 'arahagiro', 'carriage', { version: 'v2', bidirectional: false, note_en: 'board outside Gran Zedora after visiting the destination' }),

    // --- True Rendacia, reached during the 2.1 prologue ---
    e('granzdoora-castle', 'true-granzdoora-castle', 'portal', { version: 'v2', bidirectional: false, note_en: 'start the West Tower story event during the 2.1 prologue' }),
    e('granzdoora', 'true-granzdoora', 'portal', { version: 'v2', storyReq: '2.4', note_en: 'use the Brave Stone at the Pillar of Courage beside the castle gate' }),
    e('true-granzdoora-castle', 'true-granzdoora', 'walk', { version: 'v2', cost: 1 }),
    e('true-granzdoora', 'true-granzdoora-domain', 'walk', { version: 'v2' }),
    e('true-granzdoora-domain', 'true-revule-north', 'walk', { version: 'v2' }),
    e('true-revule-north', 'true-revule-south', 'walk', { version: 'v2' }),
    e('true-revule-south', 'true-three-gate-checkpoint', 'walk', { version: 'v2' }),
    e('three-gate-checkpoint', 'true-three-gate-checkpoint', 'portal', { version: 'v3', storyReq: '3.3', note_en: 'use the Brave Stone at the Revule Highway entrance. This pillar was added in late 3.3' }),
    e('true-granzdoora-domain', 'true-three-gate-checkpoint', 'carriage', { version: 'v2', bidirectional: false, note_en: 'board outside True Gran Zedora after visiting the destination' }),
    e('true-granzdoora-domain', 'narubia', 'fly', { note_en: 'use the Dragon Flute after obtaining it in the 2.3 story and land at Nalbia' }),
    e('true-granzdoora-domain', 'made-isle', 'fly', { note_en: 'use the Dragon Flute after obtaining it in the 2.3 story and land at Made Isle' }),
    e('narubia', 'surea-coast', 'walk', { version: 'v2' }),

    // --- True Rendacia destinations reached by flying dragon ---
    e('true-granzdoora-domain', 'new-etene-village', 'fly', { note_en: 'use the flying dragon in True Rendacia after rebuilding the village in Quest 465' }),
    e('true-granzdoora-domain', 'nadragand-gate', 'fly', { note_en: 'route via the Temple of Light and its corridor in True Rendacia' }),

    // --- Ver.3 Nadragand: entry through the Abyss Gate and Hall of Invitation ---
    e('nadragand-gate', 'apeka-village', 'travel_door', { version: 'v3', bidirectional: false, note_en: 'enter the Fire Realm during the Version 3.1 prologue' }),
    e('apeka-village', 'red-hot-wasteland', 'walk', { version: 'v3' }),
    e('ejalerna', 'valley-of-fire', 'walk', { version: 'v3' }),
    e('valley-of-fire', 'mt-fezarius', 'walk', { version: 'v3' }),
    e('valley-of-fire', 'eternal-ice-field', 'travel_door', { version: 'v3', note_en: 'use the gate at the Disc Ruins' }),
    e('nadragand-gate', 'izanai-chamber', 'travel_door', { version: 'v3', note_en: 'use the gate unlocked by Quest 412' }),
    e('ejalerna', 'izanai-chamber', 'travel_door', { version: 'v3', note_en: 'use the gate unlocked by Quest 412' }),
    e('izanai-chamber', 'eesa-village', 'travel_door', { version: 'v3' }),
    e('izanai-chamber', 'dark-edge', 'travel_door', { version: 'v3', storyReq: '3.4', note_en: 'use after linking the Dark and Water realms' }),
    e('izanai-chamber', 'orfine-seabed', 'travel_door', { version: 'v3', storyReq: '3.5', note_en: 'use after linking the Water and Storm realms' }),
    e('izanai-chamber', 'thundering-hills', 'travel_door', { version: 'v3', note_en: 'use after linking the Storm and Fire realms' }),
    e('eternal-ice-field', 'carrel-ice-cave', 'walk', { version: 'v3', note_en: 'use the D-8 entrance after visiting the Tree of Grace in the 3.2 story' }),
    e('eternal-ice-field', 'tree-of-grace', 'walk', { version: 'v3' }),
    e('tree-of-grace', 'frosty-floes', 'walk', { version: 'v3', note_en: 'the passage opens after clearing Carrel Ice Cave and following the Ether Village events' }),
    e('frosty-floes', 'ice-tower', 'walk', { version: 'v3', note_en: 'obtain the Light of Life during the 3.2 story' }),
    e('frosty-floes', 'dark-edge', 'travel_door', { version: 'v3', note_en: 'use the F-8 Disc Ruins after finishing 3.2, clearing Quest 412 and following the opening events of 3.3 in Ejarna' }),
    e('dark-edge', 'caramora-village', 'walk', { version: 'v3' }),
    e('caramora-village', 'vale-of-shadow', 'walk', { version: 'v3', note_en: 'take the lower exit after visiting the Utopia door during the 3.3 story' }),
    e('dark-edge', 'utopia', 'walk', { version: 'v3', note_en: 'take the elevator beyond the E-2 door after clearing the Vale of Shadow' }),
    e('utopia', 'dark-tower', 'walk', { version: 'v3', note_en: 'follow the 3.3 story and complete the Utopia trials' }),
    e('utopia', 'orfine-sea', 'travel_door', { version: 'v3', note_en: 'use the F-5 Disc Ruins after opening the Water Realm in the 3.4 story' }),
    e('orfine-sea', 'orfine-seabed', 'walk', { version: 'v3', note_en: 'follow the stone monument events until the water barrier drops' }),
    e('orfine-seabed', 'lushuka', 'walk', { version: 'v3' }),
    e('lushuka', 'kashal-temple', 'walk', { version: 'v3' }),
    e('kashal-temple', 'water-tower', 'portal', { version: 'v3', note_en: 'use the Kashal Watergate at E-1 during the 3.4 story' }),
    e('water-tower', 'thundering-hills', 'travel_door', { version: 'v3', note_en: 'use the Disc Ruins on the eighth floor after the 3.5 opening events' }),
    e('thundering-hills', 'musto-town', 'walk', { version: 'v3' }),
    e('thundering-hills', 'red-hot-wasteland', 'travel_door', { version: 'v3', note_en: 'use the northern Disc Ruins after opening the route to the Fire Realm in 3.5' }),
    e('izanai-chamber', 'nadragram', 'travel_door', { version: 'v3', note_en: 'use the central Travel Door unlocked in the Version 3.5 finale' }),
    e('ejalerna', 'red-hot-wasteland', 'walk', { version: 'v3' }),
    e('eesa-village', 'eternal-ice-field', 'walk', { version: 'v3' }),

    // --- Ver.4 the past: time-jump with the Etenel Cube ---
    e('true-granzdoora-castle', 'ruined-domineus', 'portal', { version: 'v4', bidirectional: false, note_en: 'after charging the Etenel Cube at Surea Coast, return to the sage’s office on 2F in the 4.0 prologue' }),
    e('new-etene-village', 'kiinberg', 'portal', { version: 'v4', bidirectional: false, note_en: 'use the Etenel Cube after registering a Kimbel City destination' }),
    e('kiinberg', 'true-granzdoora', 'portal', { version: 'v4', bidirectional: false, note_en: 'choose Return to the Present in the Etenel Cube' }),
    e('kiinberg', 'etene-territory', 'walk', { version: 'v4' }),
    e('etene-territory', 'bantoliyu', 'walk', { version: 'v4', note_en: 'on the first trip, get the captain’s report at the Frontier Guard Post to proceed' }),
    e('bantoliyu', 'ruined-domineus', 'walk', { version: 'v4' }),
    e('kiinberg', 'tiplorone', 'walk', { version: 'v4' }),
    e('etene-territory', 'tiplorone', 'walk', { version: 'v4' }),
    e('tiplorone', 'bantoliyu', 'walk', { version: 'v4' }),
    e('tiplorone', 'free-people-settlement', 'walk', { version: 'v4' }),
    e('kiinberg', 'ill-labyrinth', 'walk', { version: 'v4' }),
    e('bantoliyu', 'frontier-guard-post', 'walk', { version: 'v4', note_en: 'use the G-4 entrance and register the E-3 Time Guidepost' }),
    e('etene-territory', 'echoing-sea-cave', 'walk', { version: 'v4', note_en: 'visit the cave during the 4.0 Kimbel City story' }),
    e('kiinberg', 'padrea-mansion', 'portal', { version: 'v4', note_en: 'use the transfer gate in the Royal Army district once Padrea Mansion is unlocked in 4.0' }),

    // --- Ver.5 Makai: ferry from Gert Strait, then the gate on Gamilgo's Shield ---
    e('gelt-strait', 'gamirgo-island', 'boat', { version: 'v5', note_en: 'use the boat below the Bridge Inn' }),
    e('gamirgo-island', 'gelhena-field', 'travel_door', { version: 'v5', bidirectional: false, note_en: 'open the gate during the Version 5 prologue' }),
    e('gelhena-field', 'new-etene-village', 'portal', { version: 'v5', bidirectional: false, note_en: 'use Return to the Original World in the Abyss Jewel' }),
    e('daishinmon', 'gelhena-field', 'walk', { version: 'v5' }),
    e('gelhena-field', 'jarimbaha-desert', 'walk', { version: 'v5', note_en: 'the checkpoint opens during Quest 611' }),
    e('zard-ruins', 'deathdio-darklands', 'walk', { version: 'v5' }),
    e('deathdio-darklands', 'great-demon-castle', 'walk', { version: 'v5', note_en: 'castle entrance at the north end of the Darklands' }),
    e('gelhena-field', 'belvain-west', 'walk', { version: 'v5', note_en: 'the checkpoint opens during Quest 609' }),
    e('belvain-west', 'belvain-east', 'walk', { version: 'v5' }),
    e('belvain-east', 'zekrais', 'walk', { version: 'v5' }),
    e('belvain-west', 'gaussia-woodlands', 'walk', { version: 'v5' }),
    e('gaussia-woodlands', 'topol-village', 'walk', { version: 'v5' }),
    e('gelhena-field', 'valdia-mountains', 'walk', { version: 'v5', note_en: 'the checkpoint opens during Quest 610' }),
    e('valdia-mountains', 'baldista', 'walk', { version: 'v5' }),
    e('jarimbaha-desert', 'zard-ruins', 'walk', { version: 'v5' }),
    e('pharazard', 'jarimbaha-desert', 'walk', { version: 'v5' }),

    e('gelhena-field', 'old-necrodea', 'walk', { version: 'v5', note_en: 'use the scroll from the 5.1 story to open the sealed B-7 gate' }),
    e('old-necrodea', 'necrodea-capital-ruins', 'walk', { version: 'v5', note_en: 'follow the cave route from D-5 to the ruins entrance at B-6' }),
    e('old-necrodea', 'bloody-beach', 'walk', { version: 'v5', note_en: 'use the D-8 exit after the battle in Necrodea Castle' }),
    e('pharazard', 'farazard-castle', 'walk', { version: 'v5', note_en: 'speak to the D-6 gate guard after the backstreet hideout battle in 5.0' }),
    e('bloody-beach', 'farazard-castle', 'walk', { version: 'v5', bidirectional: false, note_en: 'activate the device at the Sand Shrine, then climb the H-6 ladder into the castle dungeon' }),
    // --- Ver.6 Forlion: story-gateway up, transfer-device spokes from the Outer District ---
    e('ronda-ice-cave', 'ronda-cape', 'walk'),
    e('ronda-cape', 'place-of-preparation', 'portal', { version: 'v6', bidirectional: false, note_en: 'follow Mayor Sigarl’s 6.0 prologue in South Port Lendor, then approach the light at Rhonda Cape' }),
    e('place-of-preparation', 'wasteland-trials', 'walk', { version: 'v6', note_en: 'take the southwestern Trial Gate' }),
    e('wasteland-trials', 'cave-to-the-court', 'walk', { version: 'v6', note_en: 'follow the trial events to the cave entrance' }),
    e('cave-to-the-court', 'wasteland-trials-lower', 'walk', { version: 'v6', note_en: 'exit from the cave’s third basement level' }),
    e('wasteland-trials-lower', 'court-of-warriors', 'walk', { version: 'v6' }),
    e('place-of-preparation', 'forlion-outer', 'travel_door', { version: 'v6', note_en: 'raise the Soul Candelabra at the B-3 gate after clearing the Court of Warriors' }),
    e('forlion-outer', 'fourion-worksite', 'portal', { version: 'v6', note_en: 'after speaking to Gezelmaine in the 6.2 story, fly to the B-3 island and take the transfer gate' }),
    e('place-of-preparation', 'new-etene-village', 'portal', { version: 'v6', bidirectional: false, note_en: 'choose Return to the Original World in the Soul Candelabra' }),
    e('forlion-capital', 'forlion-outer', 'walk', { version: 'v6' }),
    e('forlion-outer', 'radiant-meadows', 'portal', { version: 'v6', note_en: 'transfer device' }),
    e('forlion-outer', 'abundant-jungle', 'portal', { version: 'v6', note_en: 'transfer device' }),
    e('forlion-outer', 'heaven-tears-source', 'portal', { version: 'v6', note_en: 'transfer device' }),
    e('radiant-meadows', 'fabol-mine', 'walk', { version: 'v6' }),
    e('forlion-outer', 'eternal-temple', 'portal', { version: 'v6', note_en: 'transfer gate on the E-1 island in Outer Fourion' }),

    // --- Ver.7 Zenias: sealed path on Ogreed -> transfer device -> hub spokes ---
    e('zama-pass', 'bakan-path', 'walk', { version: 'v7', note_en: 'a path sealed until Version 7' }),
    e('glen-west', 'bakan-path', 'walk', { version: 'v7' }),
    e('bakan-path', 'bakanugure-ruins', 'walk', { version: 'v7', note_en: 'the ruins are on the lower level of Bakan Mountain Pass' }),
    e('bakanugure-ruins', 'hajimari', 'travel_door', { version: 'v7', note_en: 'transfer device to Zenias' }),
    e('hajimari', 'restoria-plains', 'walk', { version: 'v7' }),
    e('restoria-plains', 'stahl-minefield', 'walk', { version: 'v7' }),
    e('stahl-minefield', 'riverside-rest-area', 'walk', { version: 'v7' }),
    e('riverside-rest-area', 'turbia-meadows', 'walk', { version: 'v7' }),
    e('turbia-meadows', 'amaraak', 'walk', { version: 'v7' }),
    e('restoria-plains', 'larambla-trail', 'walk', { version: 'v7' }),
    e('larambla-trail', 'menet-village', 'walk', { version: 'v7' }),
    e('larambla-trail', 'twilight-temple', 'walk', { version: 'v7' }),
    e('restoria-plains', 'munieka-region', 'walk', { version: 'v7' }),
    e('munieka-region', 'munieka', 'walk', { version: 'v7' }),
    e('munieka-region', 'crystal-forest', 'walk', { version: 'v7' }),
    e('amaraak', 'amaraak-castle', 'walk', { version: 'v7' }),

    e('restoria-plains', 'angelfall-region', 'walk', { version: 'v7', note_en: 'the checkpoint opens after the Amarak, Menet and Munieka storylines' }),
    e('angelfall-region', 'lake-zenit', 'walk', { version: 'v7' }),
    e('angelfall-region', 'palace-of-zenith', 'walk', { version: 'v7', note_en: 'open the south gate of Lake Zenit during the story, then pass the waterfall at B-3 after the battle there' }),

    e('made-isle', 'timeseer-spring', 'walk', { version: 'v7', note_en: 'take the F-4 door beyond the monastery' }),
    e('timeseer-spring', 'makyuri-village', 'portal', { version: 'v7', bidirectional: false, note_en: 'follow the 7.4 story after Quest 825 and the Royal Army Headquarters event' }),
    e('makyuri-village', 'kyuron-hills', 'walk', { version: 'v7' }),
    e('makyuri-village', 'new-etene-village', 'portal', { version: 'v7', bidirectional: false, note_en: 'choose Return to the Original World in the Starseal Crystal' }),
    e('kyuron-hills', 'kyuron-marshlands', 'walk', { version: 'v7', note_en: 'clear the Kyuron Eater’s Den beyond the A-6 door' }),
    e('kyuron-marshlands', 'kyurongrass-garden', 'walk', { version: 'v7', note_en: 'use the B-5 exit' }),

    // --- Ver.8 Yumagram (inter-region travel via registered Chime points) ---
    e('true-granzdoora-castle', 'makyuri-village', 'portal', { version: 'v8', bidirectional: false, note_en: 'start the Hero’s Altar event on 1F, then use the Etenel Cube to reach Kyropia. Requires the early 7.6 main story and Quests 514 and 826' }),
    e('kyurongrass-garden', 'emerging-coast', 'portal', { version: 'v8', bidirectional: false, note_en: 'after the early 7.6 main story, Quests 514 and 826 and the Hero’s Altar event, talk to Kyurota at Makyuri Village D-2 before entering the garden' }),
    e('emerging-coast', 'emerging-forest', 'walk'),
    e('emerging-forest', 'calamad-plateau', 'walk'),
    e('calamad-plateau', 'calamad', 'walk'),
    e('calamad-plateau', 'lost-vestige', 'walk', { note_en: 'enter during the Calamad story' }),
    e('calamad-plateau', 'solbern-region', 'walk', { note_en: 'use the C-7 exit after finishing the Calamad story' }),
    e('solbern-region', 'solbern-kingdom', 'walk'),
    e('solbern-kingdom', 'solbern-palace', 'walk'),
    e('solbern-region', 'calsadora-camp', 'walk', { note_en: 'follow the Solbern story to the camp' }),
    e('calsadora-camp', 'calsadora-channel', 'walk'),
    e('solbern-region', 'shifting-sands', 'walk', { note_en: 'use the H-2 exit when sent there during the Solbern story' }),
    e('shifting-sands', 'dalmurd-ruins', 'portal', { bidirectional: false, note_en: 'drop into the quicksand at F-4' }),
    e('calsadora-channel', 'ranikalka-area', 'walk', { note_en: 'the exit from the heated chamber opens after the Solbern storyline' }),
    e('ranikalka-area', 'agrah-village', 'walk'),
    e('ranikalka-area', 'saltona-canyon', 'walk'),
    e('ranikalka-area', 'fort-volzaad', 'walk', { note_en: 'use the A-7 door after bringing Nikal ore to Agrah Village' }),
    e('fort-volzaad', 'volzaad-tower', 'walk', { note_en: 'use the A-7 door in Fort Volzaad' }),
    e('volzaad-tower', 'volzaad-underkeep', 'walk', { note_en: 'follow the Volzaad story into the underground maze' }),
    e('calamad', 'hourai-plains', 'portal', { version: 'v8', bidirectional: false, note_en: 'finish the 8.0 main story. In the 8.1 prologue, talk to Romas at A-5 after the New Ethene Village and Padrea Residence events' }),
    e('hourai-plains', 'hakonami', 'walk'),
    e('hakonami', 'kanami-prairie', 'walk'),
    e('kanami-prairie', 'miasma-laboratory', 'walk'),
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
    e('agrani', 'acronia-mine', 'walk'),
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
    e('azuran-region', 'morinara-forest', 'walk'),
    e('inamino-highway', 'suizen-wetland', 'walk'),
    e('kamiharumui-north', 'dream-forest', 'walk'),
    e('kamiharumui-north', 'sunset-grassland', 'walk'),
    e('sunset-grassland', 'cursed-land', 'walk'),
    e('sui-tower', 'suizen-wetland', 'walk'),
    e('sui-shrine', 'sui-tower', 'walk'),
    e('abandoned-castle', 'dream-forest', 'walk'),
    e('morinara-underground', 'morinara-forest', 'walk'),
    e('mysterious-labyrinth', 'tsuskuru-village', 'walk', { note_en: 'staff dormitory passage, unlocked during Quest 191' }),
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
    e('badley-rocky', 'gazbaran-sealed-cave', 'walk', { note_en: 'C-7 entrance in Budley Rock Zone, visited during Quest 719 (Version 6 pack)' }),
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
    e('megistris', 'fairy-library', 'walk', { note_en: 'use the well at B-3 in Megistris' }),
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
    e('jurette', 'juree-lower-ruins', 'walk', { note_en: 'entrance at D-2 on the north side of town' }),
    e('kyurarana-coast', 'seaside-trading', 'boat', { note_en: 'take the ferry from the pier at B-3 on Culalana Coast' }),
    e('verinard-south', 'verinard', 'boat', { note_en: 'take the ferry at the north pier of Verinard South' }),
    e('verinard', 'verinard-north', 'boat', { note_en: 'take the ferry from the castle town dock' }),
    e('seaside-trading', 'verinard-south', 'walk'),
    e('jungle-encampment', 'buner-rainforest', 'walk'),
    e('muse-coast', 'ladis-isle', 'walk'),
    e('muse-coast', 'cat-island', 'walk'),
    e('muse-coast', 'juree-lower-cavern', 'walk', { note_en: 'cavern entrance at D-4 on Muse Coast' }),
    e('verinard-south', 'verinard-north', 'walk'),
    e('verinard-west', 'quedo-hills', 'walk'),
    e('beach-cave', 'korutto-region', 'walk'),
    e('underground-lake-cave', 'korutto-region', 'walk'),
    e('underground-lake-cave', 'lenam-field', 'walk'),
    e('juree-lower-cavern', 'lenam-field', 'boat', { note_en: 'take the ferry between the cavern and Lenam Fields' }),
    e('juree-lower-ruins', 'jureida-tower-ruins', 'walk', { note_en: 'door at the far end of the ruins, opened during the Version 3.0 story' }),
    e('sleeping-wisdom-ruins', 'ladis-isle', 'walk'),
    e('sea-melting-cave', 'kyurarana-coast', 'walk'),
    e('eternal-labyrinth', 'verinard-north', 'walk'),
    e('poetry-ruins', 'buner-rainforest', 'walk'),
  ];

  const edges = walkEdges.concat(otherEdges, baseAdjacencyEdges, railEdges);

  // Broad "warp to a class of places" services -> virtual edges in the engine.
  const warpRules = [
    { ability: 'zoom', type: 'zoom', registered: true, toFlag: 'zoomable' },
    { ability: 'mega_zoom', type: 'portal', toFlag: 'megaZoom', version: 'v2', storyReq: '2.1' },
    { ability: 'content_guide', type: 'portal', toFlag: 'contentGuide' },
    { ability: 'bashikko', type: 'npc_warp', fromFlag: 'bashikko', toFlag: 'zoomable', cost: 3 },
    { ability: 'chime_of_time', type: 'chime', version: 'v8', registered: true, toFlag: 'chimePoint' },
    { ability: 'chime_of_time', type: 'chime', version: 'v8', fromFlag: 'inYumagram', toFlag: 'chimeReturn', note_en: 'choose Return to the Original World' },
  ];

  global.DQX_WORLD = { versions, continents, nodes, edges, warpRules };
})(window);
