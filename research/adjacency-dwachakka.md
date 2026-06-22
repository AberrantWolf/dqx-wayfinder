# Dwachakka Continent (ドワチャッカ大陸) — Walk Adjacency (Ver.1 base game)

Sources:
- 攻略の虎 per-zone field pages: https://dragon-quest.jp/ten/map/fild/ (carriage destinations + some adjacency)
- 極限攻略 per-zone map pages (隣接エリア lists): https://xn--10-yg4a1a3kyh.jp/dq10_map_d.html and dq10_map_dNN.html
- Cross-checked town placement via 極限攻略 page titles (e.g. "ゴブル砂漠東(オアシスの隊商宿)", "ゴブル砂漠西(商人たちのテント)").

Notes:
- オアシスの隊商宿 (oasis-inn) is the caravan inn located within ゴブル砂漠東.
- 商人たちのテント (merchants-tent) is the tent located within ゴブル砂漠西.
- モガレキャンプ (mogare-camp) is the campsite within モガリム街道 (NW).
- ドルワーム王国 (dolworm) borders ゴブル砂漠東.
- 岳都ガタラ (gatara) borders ガタラ原野.
- アグラニの町 (agrani, Ver.3 story town) is physically on Dwachakka, bordering ラニアッカ断層帯 (listed as a connected zone on the ラニアッカ断層帯 map page).
- デマトード高地 (Ver.3 field) is a dead-end branch reached from ゴブル砂漠東.
- ダラリア砂岩遺跡 (dalaria-ruins) is a Ver.3 ruin entered from ダラズ採掘場.

## Field <-> Town / Field <-> Field edges

agrani -- raniakka-fault | walk | CONFIRMED
raniakka-fault -- mogarim-highway | walk | CONFIRMED
raniakka-fault -- zaguban-hills | walk | CONFIRMED
mogarim-highway -- mogare-camp | walk | CONFIRMED
mogarim-highway -- gatara-moor | walk | CONFIRMED
mogarim-highway -- ezesol-gorge | walk | CONFIRMED
gatara-moor -- gatara | walk | CONFIRMED
gatara-moor -- caldea-path | walk | CONFIRMED
gatara-moor -- thermari-highlands | walk | CONFIRMED
caldea-path -- ezesol-gorge | walk | CONFIRMED
caldea-path -- goble-desert-east | walk | CONFIRMED
caldea-path -- daraz-mine-field | walk | CONFIRMED
goble-desert-east -- oasis-inn | walk | CONFIRMED
goble-desert-east -- dolworm | walk | CONFIRMED
goble-desert-east -- goble-desert-west | walk | CONFIRMED
goble-desert-east -- dematode-heights | walk | CONFIRMED
goble-desert-west -- merchants-tent | walk | CONFIRMED
goble-desert-west -- boronus-lava | walk | CONFIRMED
zaguban-hills -- thermari-highlands | walk | CONFIRMED

## Dungeon entry edges (dungeon -- entry field)

acronia-mine -- raniakka-fault | walk | CONFIRMED
rani-cave -- raniakka-fault | walk | CONFIRMED
mogare-cave -- mogarim-highway | walk | CONFIRMED
urbea-ruins -- gatara-moor | walk | CONFIRMED
gurug-underpass -- gatara-moor | walk | CONFIRMED
caldea-cave -- caldea-path | walk | CONFIRMED
calsadra-volcano -- goble-desert-east | walk | CONFIRMED
sandstone-cave -- goble-desert-west | walk | CONFIRMED
boronus-pit -- boronus-lava | walk | CONFIRMED
farthest-ruins -- boronus-lava | walk | CONFIRMED
dalaria-ruins -- daraz-mine-field | walk | CONFIRMED

## Carriage (馬車) routes
# 攻略の虎 lists ガタラ原野 / ゴブル砂漠東 carriage destinations: アグラニの町, モガリム街道, オアシスの隊商宿.
# These are the in-game 馬車 network nodes (walk graph already connects the underlying fields).
gatara-moor -- agrani | carriage | CONFIRMED
gatara-moor -- mogarim-highway | carriage | CONFIRMED
gatara-moor -- oasis-inn | carriage | CONFIRMED
goble-desert-east -- agrani | carriage | CONFIRMED
goble-desert-east -- mogarim-highway | carriage | CONFIRMED
