/*
 * DQX Wayfinder — pathfinding engine.
 *
 * Pure, dependency-free Dijkstra over the travel graph. Loaded as a classic
 * <script> so the app works both on a static host (GitHub / Cloudflare Pages)
 * and when index.html is opened directly from disk (file://) — no build step,
 * no modules, no fetch().
 *
 * The graph is built fresh for every search from:
 *   - the world data (data/world.js -> window.DQX_WORLD)
 *   - the player's config (which content packs they've cleared, which Zoom
 *     points they've registered, which travel abilities they have)
 *
 * Exposes window.DQXGraph.{ TYPE_COST, buildGraph, findPath }.
 */
(function (global) {
  'use strict';

  // Relative time-cost weights per edge type. Lower = faster / preferred.
  // These encode roughly how long each kind of travel "feels", so the shortest
  // path is the fastest one to actually play, not just the fewest hops.
  // Tune these in one place.
  const TYPE_COST = {
    zoom: 1,        // Zoom spell / Luula Stone — near-instant warp to a registered point
    chime: 1,       // Chime of Time — Yumagram travel
    portal: 1,      // hub / my-town style warps
    travel_door: 2, // 旅の扉 — gate between adjacent zones
    npc_warp: 2,    // NPC transport service (ferrywoman / "boom girl" / etc.)
    train: 2,       // rail transport
    boat: 4,        // ferries / liners between ports
    fly: 4,         // flying dragon in True Rendacia
    carriage: 3,    // 馬車 intra-continent stagecoach (~25G)
    dolboard: 3,    // ドルボード hoverboard across a field
    walk: 5,        // on foot across a field
  };

  // Abilities that an edge type requires the player to possess. If the player
  // hasn't enabled the ability, edges of that type are skipped.
  const TYPE_REQUIRES_ABILITY = {
    zoom: 'zoom',
    train: 'railway',
  };

  // Dolboard is a global free-roam speed boost, not a separate route, so it
  // makes overland (walk) segments cheaper rather than adding edges.
  const DOLBOARD_WALK_FACTOR = 0.6;

  function asSet(maybe) {
    if (maybe instanceof Set) return maybe;
    if (Array.isArray(maybe)) return new Set(maybe);
    return new Set();
  }

  // A comparable rank for "story progress": major order * 100 + minor. Lets us
  // compare a player's progress against a node's requirement in one number.
  function parseMinor(storyReq) {
    if (storyReq == null) return 0;
    const s = String(storyReq);
    const dot = s.indexOf('.');
    return dot >= 0 ? (parseInt(s.slice(dot + 1), 10) || 0) : (parseInt(s, 10) || 0);
  }
  function nodeRequiredRank(node, world) {
    const v = world.versions.find((x) => x.id === node.version);
    const major = v ? v.order : 0;
    return major * 100 + parseMinor(node.storyReq);
  }

  /**
   * Decide whether a node is reachable given the player's cleared content packs
   * and how far they've progressed the *current* pack's story.
   * A node with no version tag is always available (e.g. the base hub).
   *
   * @param versions    Set of enabled major version ids (cumulative).
   * @param world       the world data (to map version id -> order).
   * @param playerRank  major*100+minor of the player's furthest progress.
   */
  function nodeAvailable(node, versions, world, playerRank) {
    if (!node) return false;
    if (!node.version) return true;
    if (!versions.has(node.version)) return false;        // major pack gate
    if (node.storyReq != null && playerRank != null &&
        playerRank < nodeRequiredRank(node, world)) {
      return false;                                        // intra-version story gate
    }
    return true;
  }

  /**
   * Build a directed adjacency map for the current player config.
   *
   * @param {object} world   - { versions, nodes, edges, ... } from data/world.js
   * @param {object} config  - {
   *     versions:   Iterable<string>  content-pack ids the player has cleared,
   *     zoomPoints: Iterable<string>  node ids the player has registered for Zoom,
   *     abilities:  Iterable<string>  e.g. ['zoom', 'dolboard'],
   *   }
   * @returns {{ adjacency: Map<string, Array>, nodes: Map<string, object> }}
   */
  function buildGraph(world, config) {
    const versions = asSet(config.versions);
    const zoomPoints = asSet(config.zoomPoints);
    const abilities = asSet(config.abilities);
    const emblems = asSet(config.emblems);
    // How far the player has progressed (major*100+minor). Falls back to the
    // top of the highest enabled major when not supplied, so callers that don't
    // track minor progress keep the old major-only behaviour.
    const playerRank = (config.versionRank != null)
      ? config.versionRank
      : Math.max(0, ...world.versions
          .filter((v) => versions.has(v.id))
          .map((v) => v.order * 100 + 99));

    // Available nodes only.
    const nodes = new Map();
    for (const node of world.nodes) {
      if (nodeAvailable(node, versions, world, playerRank)) nodes.set(node.id, node);
    }

    // A railway station gated behind a key emblem the player lacks can't be
    // boarded — block rail edges touching it (you can still walk to the town).
    const railBlocked = (id) => {
      const n = nodes.get(id);
      return !!(n && n.railEmblem && !emblems.has(n.railEmblem));
    };

    const adjacency = new Map();
    for (const id of nodes.keys()) adjacency.set(id, []);

    const addEdge = (from, to, edge) => {
      if (!nodes.has(from) || !nodes.has(to)) return;
      adjacency.get(from).push({ to, edge });
    };

    // 1) Authored edges from the world data.
    for (const edge of world.edges) {
      // Edge can require a content pack of its own (e.g. a boat route added in 3.0).
      if (edge.version && !versions.has(edge.version)) continue;
      if (edge.storyReq != null && playerRank < nodeRequiredRank(edge, world)) continue;

      // Edge can require an ability (explicit on the edge, or implied by its type).
      const needAbility = edge.requiresAbility || TYPE_REQUIRES_ABILITY[edge.type];
      if (needAbility && !abilities.has(needAbility)) continue;

      // Rail edges need the key emblem for any gated station they touch.
      if (edge.type === 'train' && (railBlocked(edge.from) || railBlocked(edge.to))) continue;

      addEdge(edge.from, edge.to, edge);
      if (edge.bidirectional !== false) {
        addEdge(edge.to, edge.from, edge);
      }
    }

    // 2) Warp rules: virtual "warp from a set of origins to a set of
    //    destinations" edges, so the pathfinder can freely mix warps with
    //    walking/rail/ferry. Defined in the world data so the engine stays
    //    generic. Each rule:
    //      {
    //        ability:   ability id the player must have enabled,
    //        type:      edge type for cost/labelling (zoom/portal/npc_warp...),
    //        cost:      optional cost override,
    //        version:   optional content-pack required for the whole rule,
    //        fromFlag:  node flag origins must have (omitted = any available),
    //        storyReq:  optional minor story step within the required version,
    //        toFlag:    node flag destinations must have,
    //        registered:true to limit destinations to the player's registrations
    //                   (plus alwaysZoomable hubs for the Zoomstone),
    //      }
    //
    // Examples this expresses: Zoomstone (registered points), Mega Zoomstone
    // (toFlag: megaZoom), Content Guide (toFlag: contentGuide), Bashikko
    // (fromFlag: bashikko, toFlag: zoomable, cost reflecting the 50G/cap).
    const rules = world.warpRules || [
      { ability: 'zoom', type: 'zoom', registered: true },
    ];
    for (const rule of rules) {
      if (!abilities.has(rule.ability)) continue;
      if (rule.version && !versions.has(rule.version)) continue;
      if (rule.storyReq != null && playerRank < nodeRequiredRank(rule, world)) continue;

      // Destinations.
      let destinations;
      if (rule.registered) {
        destinations = [...nodes.values()]
          .filter((node) =>
            (zoomPoints.has(node.id) && (!rule.toFlag || node[rule.toFlag])) ||
            (rule.ability === 'zoom' && node.alwaysZoomable))
          .map((node) => node.id);
      } else {
        destinations = [];
        for (const node of nodes.values()) {
          if (node[rule.toFlag]) destinations.push(node.id);
        }
      }
      if (!destinations.length) continue;

      // Origins.
      const origins = [];
      for (const node of nodes.values()) {
        if (!rule.fromFlag || node[rule.fromFlag]) origins.push(node.id);
      }

      for (const from of origins) {
        for (const dest of destinations) {
          if (from === dest) continue;
          addEdge(from, dest, {
            from,
            to: dest,
            type: rule.type,
            cost: rule.cost,
            note_en: rule.note_en,
            virtual: true,
          });
        }
      }
    }

    return { adjacency, nodes };
  }

  function edgeCost(edge, abilities) {
    let base = typeof edge.cost === 'number'
      ? edge.cost
      : (TYPE_COST[edge.type] != null ? TYPE_COST[edge.type] : TYPE_COST.walk);
    if (edge.type === 'walk' && abilities && abilities.has('dolboard')) {
      base *= DOLBOARD_WALK_FACTOR;
    }
    return base;
  }

  /**
   * Dijkstra shortest path over the built graph.
   *
   * @returns {null | {
   *   cost: number,
   *   nodes: object[],        // node objects, start -> goal
   *   steps: Array<{ from, to, edge, cost }>,
   * }}
   */
  function findPath(world, config, startId, goalId) {
    const { adjacency, nodes } = buildGraph(world, config);
    if (!nodes.has(startId) || !nodes.has(goalId)) return null;
    if (startId === goalId) return { cost: 0, nodes: [nodes.get(startId)], steps: [] };
    const abilities = asSet(config.abilities);

    const dist = new Map();
    const prev = new Map(); // nodeId -> { from, edge }
    for (const id of nodes.keys()) dist.set(id, Infinity);
    dist.set(startId, 0);

    // Simple priority queue: a binary min-heap keyed by distance.
    const heap = new MinHeap((a, b) => a.d - b.d);
    heap.push({ id: startId, d: 0 });
    const settled = new Set();

    while (heap.size()) {
      const { id } = heap.pop();
      if (settled.has(id)) continue;
      settled.add(id);
      if (id === goalId) break;

      for (const { to, edge } of adjacency.get(id) || []) {
        if (settled.has(to)) continue;
        const nd = dist.get(id) + edgeCost(edge, abilities);
        if (nd < dist.get(to)) {
          dist.set(to, nd);
          prev.set(to, { from: id, edge });
          heap.push({ id: to, d: nd });
        }
      }
    }

    if (dist.get(goalId) === Infinity) return null;

    // Reconstruct.
    const steps = [];
    let cur = goalId;
    while (cur !== startId) {
      const p = prev.get(cur);
      if (!p) return null;
      steps.unshift({
        from: p.from,
        to: cur,
        edge: p.edge,
        cost: edgeCost(p.edge, abilities),
      });
      cur = p.from;
    }

    const nodePath = [nodes.get(startId)];
    for (const s of steps) nodePath.push(nodes.get(s.to));

    return { cost: dist.get(goalId), nodes: nodePath, steps };
  }

  // --- tiny binary min-heap ------------------------------------------------
  function MinHeap(cmp) {
    this.a = [];
    this.cmp = cmp;
  }
  MinHeap.prototype.size = function () { return this.a.length; };
  MinHeap.prototype.push = function (v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.cmp(a[i], a[p]) < 0) { [a[i], a[p]] = [a[p], a[i]]; i = p; }
      else break;
    }
  };
  MinHeap.prototype.pop = function () {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = 2 * i + 2;
        let s = i;
        if (l < a.length && this.cmp(a[l], a[s]) < 0) s = l;
        if (r < a.length && this.cmp(a[r], a[s]) < 0) s = r;
        if (s === i) break;
        [a[i], a[s]] = [a[s], a[i]]; i = s;
      }
    }
    return top;
  };

  global.DQXGraph = { TYPE_COST, buildGraph, findPath };
})(window);
