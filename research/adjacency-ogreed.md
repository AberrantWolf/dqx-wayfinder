# Ogreed Continent (オーグリード大陸) — Walk Adjacency (Ver.1 base-game scope)

Sources: 極限攻略 per-zone "隣接地域" pages (https://xn--10-yg4a1a3kyh.jp/dq10_map_o.html and child pages),
攻略の虎 per-zone pages (https://dragon-quest.jp/ten/map/fild/), wikiwiki dq10dic2nd.
Edges use only IDs from the supplied node list. CONFIRMED = stated in a fetched 隣接地域 / 馬車 list.
APPROXIMATE = inferred (shared page, route description, or version-gated content).

## Town <-> field / castle edges

langao-village -- langao-highlands | walk | CONFIRMED
lions-gate -- langao-highlands | walk | CONFIRMED
lions-gate -- glen-east | walk | CONFIRMED
glen -- glen-east | walk | CONFIRMED
glen -- glen-west | walk | CONFIRMED
glen -- glen-castle | walk | CONFIRMED
gartlant -- gartlant-territory | walk | CONFIRMED
gartlant -- gartlant-castle | walk | CONFIRMED
cove-settlement -- gilzad-region | walk | APPROXIMATE

## Field <-> field edges

langao-highlands -- lagi-snowfield | walk | CONFIRMED
glen-east -- glen-west | walk | APPROXIMATE
glen-east -- bekon-ravine | walk | CONFIRMED
glen-east -- gelt-strait | walk | CONFIRMED
glen-west -- bekon-ravine | walk | CONFIRMED
landon-foot -- gelt-strait | walk | CONFIRMED
landon-foot -- landon-mountains | walk | CONFIRMED
landon-foot -- zama-pass | walk | CONFIRMED
landon-foot -- goz-ravine | walk | CONFIRMED
landon-mountains -- gelt-strait | walk | CONFIRMED
zama-pass -- gartlant-territory | walk | CONFIRMED
gartlant-territory -- gilzad-region | walk | CONFIRMED
gartlant-territory -- orseco-heights | walk | CONFIRMED
gartlant-territory -- badley-rocky | walk | CONFIRMED

## Dungeon entry edges (dungeon -- field it is entered from)

ronda-ice-cave -- langao-highlands | walk | CONFIRMED
nagua-cave -- langao-highlands | walk | CONFIRMED
daz-rock-cave -- langao-highlands | walk | CONFIRMED
pirates-hideout -- gilzad-region | walk | CONFIRMED
hunters-cave -- gilzad-region | walk | CONFIRMED
togas-rock-path -- gilzad-region | walk | CONFIRMED
orseco-colosseum -- orseco-heights | walk | CONFIRMED
gazbaran-sealed-cave -- badley-rocky | walk | CONFIRMED

## Carriage (馬車) routes

glen-east -- langao-village | carriage | CONFIRMED
glen-east -- lions-gate | carriage | CONFIRMED
glen-east -- gelt-strait | carriage | CONFIRMED
glen-east -- zama-pass | carriage | CONFIRMED

## Notes
- グレン領東 (glen-east) and グレン領西 (glen-west): ベコン渓谷's 隣接地域 lists glen-west AND a
  second entry whose link points to o6 (glen-east), so glen-east is reachable from the glen-west/bekon
  area; the direct glen-east<->glen-west border is marked APPROXIMATE.
- ザマ烽火台 town node and ザマ峠 field share the same map page (o32); modeled as one field node (zama-pass).
- 入り江の集落 (cove-settlement) shares page o27 with ギルザッド地方 and the 狩人のほら穴 access route runs
  ガートラント領 > 入り江の集落 > ギルザッド地方; cove<->gilzad marked APPROXIMATE.
- gazbaran-sealed-cave is a Ver.6.2 dungeon whose entrance sits in バドリー岩石地帯 (C-7, east of バドリアル石室).
- Cross-continent / out-of-list neighbors omitted (e.g. ゲルト海峡->ガミルゴの盾島, ランドンフット->忘れられた書庫/ゴズ渓谷 trial gate, ランドン山脈山頂付近, 荒野の枯れ井戸, 妖剣士の塚, グレゴールの洞くつ).
