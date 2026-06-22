# DQX Wayfinder

A little fan-made tool for **Dragon Quest X Online**: tell it where you are and
where you want to go, and it gives you the shortest route — taking into account
which content packs you've cleared and which Zoom points you've registered.

> Not affiliated with Square Enix. Place data comes from community wikis.

## What it does

- **Shortest-path routing** across the world (Dijkstra), weighted so the result
  is the *fastest to actually play*, not just the fewest hops.
- **Filters by your progress** — only places you can reach with your cleared
  content packs are offered.
- **Models the real travel mechanics**: Zoom / Luula Stone warps to your
  registered points, Travel Doors (旅の扉), boats, Dolboard, transport NPCs, etc.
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

The engine and UI are complete. The map data in `data/world.js` is being built
out from verified wiki research (`research/`); it currently ships with a small
seed so the app is runnable.
