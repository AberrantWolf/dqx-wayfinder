# Wena Isles (ウェナ諸島) — Walk/Ferry Adjacency (Ver.1 base game)

Sources: 攻略の虎 (https://dragon-quest.jp/ten/map/fild/), 極限攻略 per-zone pages
(https://xn--10-yg4a1a3kyh.jp/dq10_map_w*.html), plus web-search corroboration.
CONFIRMED = stated as 隣接地域 / map exit on a fetched source page.
APPROXIMATE = inferred from region structure or lore (ferry mechanic).

## Edges

lein-village -- korutto-region | walk | CONFIRMED
prayer-inn -- lenam-field | walk | CONFIRMED
jurette -- juree-upper | walk | CONFIRMED
jurette -- muse-coast | walk | CONFIRMED
jurette -- juree-lower-cavern | walk | CONFIRMED
seaside-trading -- verinard-south | walk | CONFIRMED
jungle-encampment -- buner-rainforest | walk | CONFIRMED
verinard -- verinard-south | walk | CONFIRMED
verinard -- verinard-north | walk | CONFIRMED
verinard -- verinard-castle | walk | CONFIRMED
verinard-castle -- verinard-south | walk | CONFIRMED
verinard-castle -- verinard-north | boat | CONFIRMED

korutto-region -- lenam-field | walk | CONFIRMED
lenam-field -- sierra-pilgrimage | walk | CONFIRMED
lenam-field -- muse-coast | walk | CONFIRMED
muse-coast -- ladis-isle | walk | CONFIRMED
muse-coast -- cat-island | walk | CONFIRMED
muse-coast -- juree-lower-cavern | walk | CONFIRMED
juree-upper -- kyurarana-coast | walk | CONFIRMED
kyurarana-coast -- verinard-south | walk | CONFIRMED
verinard-south -- verinard-north | walk | CONFIRMED
verinard-south -- verinard-west | walk | CONFIRMED
verinard-west -- quedo-hills | walk | CONFIRMED
verinard-north -- verth-forest | walk | CONFIRMED
verth-forest -- buner-rainforest | walk | CONFIRMED
buner-rainforest -- keracona-forest | walk | CONFIRMED

beach-cave -- korutto-region | walk | CONFIRMED
underground-lake-cave -- korutto-region | walk | CONFIRMED
underground-lake-cave -- lenam-field | walk | CONFIRMED
juree-lower-cavern -- lenam-field | walk | CONFIRMED
jureida-tower-ruins -- juree-lower-cavern | walk | CONFIRMED
sleeping-wisdom-ruins -- ladis-isle | walk | CONFIRMED
jureria-mine -- juree-upper | walk | CONFIRMED
sea-melting-cave -- kyurarana-coast | walk | CONFIRMED
eternal-labyrinth -- verinard-north | walk | CONFIRMED
poetry-ruins -- buner-rainforest | walk | CONFIRMED

## Notes

- verinard-north reached by ship from ヴェリナード城 entrance NPC
  ("船に乗って来ることができる") = ferry; also walk-adjacent to verinard-south.
- sierra-pilgrimage is a dead-end pilgrimage field; only exit is lenam-field.
- ladis-isle / cat-island are islets off muse-coast; sources list them as
  plain map exits (treated as walk transitions, not 渡し舟).
- jureida-tower-ruins / sleeping-wisdom-ruins are later/event content but are
  entered from the listed Ver.1 fields.
