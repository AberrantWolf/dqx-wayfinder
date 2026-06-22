# Pukland Continent (プクランド大陸) — Walk Adjacency (Ver.1 base game)

Sources: 攻略の虎 (dragon-quest.jp/ten/map), 極限攻略 (xn--10-yg4a1a3kyh.jp/dq10_map_p*), wikiwiki/dopr 行き方.
Per-zone "隣接マップ" data from 極限攻略 individual map pages; cross-checked with 攻略の虎 and 行き方 wikis.

## Field <-> Field

pukuretto-region -- popora-region | walk | CONFIRMED
popora-region -- orfea-east | walk | CONFIRMED
orfea-east -- poporia-mushroom | walk | CONFIRMED
orfea-west -- rinkle-region | walk | CONFIRMED
orfea-west -- windmill-hill | walk | CONFIRMED
windmill-hill -- megistris-territory | walk | CONFIRMED
megistris-territory -- choppi-wasteland | walk | CONFIRMED
megistris-territory -- ephistesa-hills | walk | CONFIRMED
choppi-wasteland -- ephistesa-hills | walk | CONFIRMED

## Field <-> Town

pukuretto-region -- pukuretto-village | walk | CONFIRMED
orfea-east -- orfea | walk | CONFIRMED
orfea-east -- pipi-inn | walk | CONFIRMED
orfea-west -- orfea | walk | CONFIRMED
windmill-hill -- windmill-tower | walk | CONFIRMED
megistris-territory -- megistris | walk | CONFIRMED
choppi-wasteland -- wilderness-rest | walk | CONFIRMED

## Town <-> Town (internal / story-linked)

megistris -- megistris-castle | walk | CONFIRMED
megistris -- fairy-library | walk | CONFIRMED
megistris-castle -- windmill-tower | walk | CONFIRMED

## Field -> Dungeon (entry field)

pukuretto-region -- valley-defilement | walk | CONFIRMED
popora-region -- sages-hideaway | walk | CONFIRMED
popora-region -- poporapa-cave | walk | CONFIRMED
popora-region -- peshuya-cavity | walk | CONFIRMED
orfea-east -- oruppa-cave | walk | CONFIRMED
orfea-west -- myruel-forest | walk | CONFIRMED
orfea-west -- feruaba-cave | walk | CONFIRMED
megistris-territory -- megiraza-cave | walk | CONFIRMED
megistris-territory -- pupera-tunnel | walk | CONFIRMED

## Notes / out-of-list connections (not emitted as edges)
- rinkle-region also borders 銀の丘 (silver-hill, not in node list).
- ephistesa-hills also borders 魔障調査区画 (not in list; Ver.x content).
- orfea-east also borders プーラの洞穴 (not in node list).
- fairy-library (妖精図書館) sits inside メギストリスの都's well [B3] -> linked to megistris.
- megistris-castle elevator (2F E-4) leads directly into キラキラ大風車塔 (windmill-tower); also reachable on foot via windmill-hill F-4.
- windmill-tower reached on foot from windmill-hill; carriage/rail routes exist via Megistris but base walk-path is windmill-hill.
