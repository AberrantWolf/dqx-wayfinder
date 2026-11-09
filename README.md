# DQX Wayfinder

A little fan-made tool for **Dragon Quest X Online**: tell it where you are and
where you want to go, and it estimates the quickest route using your story
progress, travel abilities, and registered warp points.

> Not affiliated with Square Enix. Place data comes from community wikis.

## What it does

- **Shortest-path routing** across the mapped areas (Dijkstra), using relative
  travel costs.
- **Filters by your progress** — only places you can reach with your cleared
  content packs are offered.
- **Travel methods** include Zoomstone and Chime of Time warps, Travel Doors
  (旅の扉), boats, the Dolboard, and transport NPCs.
- **Bilingual** — search places by English (fan names) or Japanese.
- Your setup (packs, abilities, Zoom points) is saved in your browser.

## Running it

It's a static site — no build step, no server required.

- **Locally:** just open `index.html` in a browser. (Optionally
  `python3 -m http.server` from this folder and visit `http://localhost:8000`.)
- **Hosting:** push the folder to GitHub Pages or Cloudflare Pages as-is.

## Project layout

```
index.html        markup + script tags
css/style.css     styling (Dragon Quest "command window" theme)
js/graph.js       the pathfinding engine (pure, dependency-free)
js/app.js         the UI: config, comboboxes, results
data/world.js     the travel graph: versions, continents, nodes, edges
research/         raw wiki research the data is built from
```

## Editing the map

All the game knowledge lives in **`data/world.js`**. To add a place, add a node;
to add a route, add an edge. The schema is documented at the top of that file.
The app code never needs to change as the map grows.

## Status

The map covers the base continents and selected expansion areas through
Version 8.1. For the first trip to Yumagram, route from True Gran Zedora Castle
through Kyropia. For return visits, enable Chime of Time and add a destination
you already have on its menu. Story filters work at patch granularity. Route
notes list quest and story events that can still gate travel within a patch.

See [the map verifier](tools/README.md) for the glossary and map sources.
Yumagram connections come from the [Version 8 maps](https://xn--10-yg4a1a3kyh.jp/dq10_map_v8.html).
Cross-world travel follows the [Version 8.1 update](https://hiroba.dqx.jp/sc/topics/detail/e02a35b1563d0db53486ec068ebab80f/).
