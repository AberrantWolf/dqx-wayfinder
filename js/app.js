/*
 * DQX Wayfinder — UI.
 *
 * Wires the world data + pathfinder to the page: player config (content packs,
 * abilities, registered Zoom points), the from/to comboboxes, and the rendered
 * route. State persists to localStorage so a returning player keeps their setup.
 *
 * Classic <script> (no modules) so it runs from disk and from a static host.
 */
(function () {
  'use strict';

  const WORLD = window.DQX_WORLD;
  const STORAGE_KEY = 'dqx-wayfinder.v1';

  // Travel abilities the player may toggle. Their ids match what graph.js looks
  // for (edge.type -> required ability, or edge.requiresAbility).
  // Each ability: clean name + a description (shown in an info popup), links to
  // community guides (English + Japanese) on how to unlock it, and an optional
  // `version` it genuinely requires in *story progress* (not merely the patch
  // that introduced it), plus an optional minor story requirement.
  const ABILITIES = [
    {
      id: 'zoom', name_en: 'Zoomstone', name_jp: 'ルーラストーン',
      desc: 'Warp instantly to a single place you’ve registered at a church or a Beckoning Stela. You can carry many stones, each bound to its own spot — those are your registered Zoom points below.',
      guide_en: 'https://ethene.wiki/wiki/Zoomstone',
      guide_jp: 'https://dq10data.com/guide_stone.html',
    },
    {
      id: 'mega_zoom', name_en: 'Mega Zoomstone', name_jp: 'メガルーラストーン',
      desc: 'A single stone that opens a menu of major towns and camps, so you can warp to any of them without registering each one. Obtained from Quest 447 at true Granzdoora — needs the Version 2.1 story.',
      version: 'v2',
      storyReq: '2.1',
      guide_en: 'https://dragonquest.fandom.com/wiki/Mega_Zoomstone',
      guide_jp: 'https://dragon-quest.jp/ten/other/rura.php',
    },
    {
      id: 'chime_of_time', name_en: 'Chime of Time', name_jp: '時渡りの鈴',
      desc: 'Obtained on arrival at Emerging Coast in Version 8. Register the Yumagram destinations you already have on your Chime of Time menu below.',
      version: 'v8',
      guide_jp: 'https://hiroba.dqx.jp/sc/topics/detail/608b30e45f4b60adb254a8127a6da8ef/',
    },
    {
      id: 'content_guide', name_en: 'Content Guide warp', name_jp: 'コンテンツガイド',
      desc: 'A free, unlimited menu of game content and facilities; pick one and it warps you straight to its start point. A global menu feature — available regardless of story progress.',
      guide_jp: 'https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E3%82%B3%E3%83%B3%E3%83%86%E3%83%B3%E3%83%84%E3%82%AC%E3%82%A4%E3%83%89%E3%80%91',
    },
    {
      id: 'bashikko', name_en: 'Bashikko warp (Woosh)', name_jp: 'バシッ娘',
      desc: 'The “boom girls” — NPCs who fling you to anywhere a Zoomstone can reach for 50G (3 trips/day; unlimited to Version 1 areas). Found in Megistris and Port Lendor, so usable from Version 1 — no story gate.',
      guide_en: 'https://dragonquest.fandom.com/wiki/Woosh',
      guide_jp: 'https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E3%83%90%E3%82%B7%E3%83%AB%E3%83%BC%E3%83%A9%E5%B1%8B%E3%80%91',
    },
    {
      id: 'railway', name_en: 'Intercontinental Railway', name_jp: '大陸間鉄道',
      desc: 'A 25G ring line that loops Astoltia, linking the five continents plus Rakkaran and Port Lendor. Needs the Railway Pass from your first key emblem (very early Version 1).',
      guide_jp: 'https://wikiwiki.jp/dq10dic2nd/%E3%80%90%E5%A4%A7%E9%99%B8%E9%96%93%E9%89%84%E9%81%93%E3%80%91',
    },
    {
      id: 'dolboard', name_en: 'Dolboard', name_jp: 'ドルボード',
      desc: 'Your personal hoverboard mount — roughly 1.7× walking speed across fields and dungeons. Speeds up the overland legs of a route.',
      guide_en: 'https://ethene.wiki/wiki/Quest_199',
      guide_jp: 'https://hiroba.dqx.jp/sc/public/playguide/guide_4_27/',
    },
  ];

  // The five Version-1 key emblems; each unlocks one great-nation railway
  // station. Collecting all five == clearing Version 1, so at story progress
  // 2.x+ they're auto-granted (the toggles only matter while you're in 1.x).
  const EMBLEMS = [
    { id: 'red', name_en: 'Red Emblem', name_jp: '赤のエンブレム', station: 'gartlant', color: '#e0556a' },
    { id: 'silver', name_en: 'Silver Emblem', name_jp: '銀のエンブレム', station: 'verinard', color: '#cdd6e6' },
    { id: 'sakura', name_en: 'Cherry Emblem', name_jp: '桜のエンブレム', station: 'kamiharumui', color: '#f3a6c4' },
    { id: 'gold', name_en: 'Gold Emblem', name_jp: '金のエンブレム', station: 'dolworm', color: '#ffd255' },
    { id: 'purple', name_en: 'Purple Emblem', name_jp: '紫のエンブレム', station: 'megistris', color: '#b08be0' },
  ];

  // Per-edge-type presentation.
  const STEP_STYLE = {
    zoom: { icon: '🌀', verb: 'Zoom to' },
    chime: { icon: '🔔', verb: 'Use the Chime of Time to reach' },
    portal: { icon: '✨', verb: 'Warp to' },
    travel_door: { icon: '🚪', verb: 'Take the Travel Door to' },
    walk: { icon: '🥾', verb: 'Walk to' },
    dolboard: { icon: '🛹', verb: 'Ride your Dolboard to' },
    boat: { icon: '⛴️', verb: 'Sail to' },
    fly: { icon: '🐉', verb: 'Fly to' },
    carriage: { icon: '🐴', verb: 'Take the carriage to' },
    train: { icon: '🚆', verb: 'Take the railway to' },
    npc_warp: { icon: '🧚', verb: 'Use a Bashikko to warp to' },
  };

  // ---- state ----------------------------------------------------------------
  const defaultState = () => ({
    // Story progress is sequential — `version` is the furthest pack you've
    // cleared; everything with an equal-or-lower order is unlocked. `minor` is
    // how far you've progressed the *current* pack's story (the .x step), which
    // gates zones tagged with a storyReq inside that pack.
    version: 'v1',
    minor: 0,
    abilities: ['zoom', 'dolboard', 'railway', 'bashikko', 'content_guide'],
    emblems: ['red', 'silver', 'sakura', 'gold', 'purple'],
    zoomPoints: [],
    from: null,
    to: null,
  });

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const st = Object.assign(defaultState(), parsed);
      // Migrate the old checkbox model (versions: [..]) -> furthest version.
      if (parsed.versions && !parsed.version) {
        const orders = WORLD.versions
          .filter((v) => parsed.versions.indexOf(v.id) !== -1)
          .map((v) => v.order);
        const maxOrder = orders.length ? Math.max.apply(null, orders) : 1;
        const v = WORLD.versions.find((x) => x.order === maxOrder);
        st.version = v ? v.id : 'v1';
      }
      delete st.versions;
      return st;
    } catch (_) {
      return defaultState();
    }
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  // ---- helpers --------------------------------------------------------------
  const $ = (sel, root) => (root || document).querySelector(sel);
  const nodeById = (id) => WORLD.nodes.find((n) => n.id === id);
  const isWarpPoint = (node) => node.zoomable || node.chimePoint;
  const versionName = (id) => {
    const v = WORLD.versions.find((x) => x.id === id);
    return v ? v.name_en : id;
  };
  const versionMeta = (id) => WORLD.versions.find((v) => v.id === id);
  const versionOrder = (id) => { const v = versionMeta(id); return v ? v.order : 0; };
  const selectedVersionOrder = () => {
    const v = WORLD.versions.find((x) => x.id === state.version);
    return v ? v.order : 1;
  };
  // At story progress 2.x+ you've necessarily collected all V1 emblems.
  const emblemsCleared = () => selectedVersionOrder() >= 2;
  const effectiveEmblems = () => emblemsCleared()
    ? new Set(EMBLEMS.map((em) => em.id))
    : new Set(state.emblems);
  // Cumulative: every version at or below the selected one is unlocked.
  const enabledVersions = () => {
    const o = selectedVersionOrder();
    return new Set(WORLD.versions.filter((v) => v.order <= o).map((v) => v.id));
  };

  // ---- minor-version (story-step) progress ----------------------------------
  const minorList = (id) => {
    const v = versionMeta(id || state.version);
    return v && v.minors && v.minors.length ? v.minors : [0];
  };
  // Clamp the stored minor to the current version's available steps.
  const currentMinor = () => {
    const list = minorList();
    const m = state.minor || 0;
    return list.indexOf(m) >= 0 ? m : list[list.length - 1];
  };
  // major*100+minor, comparable against a node's requirement.
  const playerRank = () => selectedVersionOrder() * 100 + currentMinor();
  const nodeReqMinor = (n) => {
    if (n.storyReq == null) return 0;
    const s = String(n.storyReq);
    const dot = s.indexOf('.');
    return dot >= 0 ? (parseInt(s.slice(dot + 1), 10) || 0) : (parseInt(s, 10) || 0);
  };
  const nodeReqRank = (n) => versionOrder(n.version) * 100 + nodeReqMinor(n);
  const abilityAvailable = (a) => !a.version || playerRank() >= nodeReqRank(a);

  /** Nodes the player can actually reach with their cleared packs + story step. */
  function availableNodes() {
    const vs = enabledVersions();
    const rank = playerRank();
    return WORLD.nodes
      .filter((n) => {
        if (n.version && !vs.has(n.version)) return false;
        if (n.version && n.storyReq != null && rank < nodeReqRank(n)) return false;
        return true;
      })
      .slice()
      .sort((a, b) => a.name_en.localeCompare(b.name_en));
  }

  function matchNode(node, query) {
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      node.name_en.toLowerCase().includes(q) ||
      (node.name_jp || '').toLowerCase().includes(q) ||
      node.id.includes(q)
    );
  }

  function nodeLabelHTML(node) {
    const meta = [];
    if (node.continent) {
      const c = (WORLD.continents || []).find((x) => x.id === node.continent);
      if (c) meta.push(c.name_en);
    }
    if (node.version) meta.push(versionName(node.version));
    return (
      '<span class="opt-en">' + esc(node.name_en) + '</span>' +
      (node.name_jp ? '<span class="opt-jp">' + esc(node.name_jp) + '</span>' : '') +
      (meta.length ? '<span class="opt-meta">' + esc(meta.join(' · ')) + '</span>' : '')
    );
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  // ---- combobox -------------------------------------------------------------
  // Reusable autocomplete bound to a .combo element. onSelect(node) is called
  // with the chosen node. `mode` 'pick' keeps the text; 'add' clears after pick.
  function makeCombo(comboEl, { onSelect, onEdit, mode = 'pick', getOptions }) {
    const input = $('.combo-input', comboEl);
    const list = $('.combo-list', comboEl);
    let activeIdx = -1;
    let current = [];

    function options() {
      return (getOptions ? getOptions() : availableNodes());
    }

    function render() {
      const q = input.value.trim();
      current = options().filter((n) => matchNode(n, q)).slice(0, 40);
      activeIdx = -1;
      if (!current.length) {
        list.innerHTML = '<li class="combo-empty">No matching place</li>';
      } else {
        list.innerHTML = current
          .map((n, i) => '<li class="combo-option" role="option" data-i="' + i + '">' + nodeLabelHTML(n) + '</li>')
          .join('');
      }
      open();
    }
    function open() { list.classList.add('open'); input.setAttribute('aria-expanded', 'true'); }
    function close() { list.classList.remove('open'); input.setAttribute('aria-expanded', 'false'); activeIdx = -1; }

    function choose(node) {
      onSelect(node);
      if (mode === 'add') { input.value = ''; }
      else { input.value = node.name_en; }
      close();
    }
    function setActive(i) {
      const opts = list.querySelectorAll('.combo-option');
      opts.forEach((o) => o.classList.remove('active'));
      if (i >= 0 && opts[i]) { opts[i].classList.add('active'); opts[i].scrollIntoView({ block: 'nearest' }); }
      activeIdx = i;
    }

    input.addEventListener('focus', render);
    input.addEventListener('input', () => {
      if (onEdit) onEdit();
      render();
    });
    input.addEventListener('blur', close);
    input.addEventListener('keydown', (e) => {
      if (e.isComposing) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!list.classList.contains('open')) render();
        const direction = e.key === 'ArrowDown' ? 1 : -1;
        setActive(current.length ? Math.max(0, Math.min(activeIdx + direction, current.length - 1)) : -1);
      } else if (e.key === 'Enter') {
        if (activeIdx >= 0 && current[activeIdx]) { e.preventDefault(); choose(current[activeIdx]); }
      } else if (e.key === 'Escape') { close(); }
    });
    list.addEventListener('mousedown', (e) => {
      const li = e.target.closest('.combo-option');
      if (!li) return;
      e.preventDefault();
      const n = current[Number(li.dataset.i)];
      if (n) choose(n);
    });
    document.addEventListener('click', (e) => { if (!comboEl.contains(e.target)) close(); });

    return {
      setValue(node) {
        input.value = node ? node.name_en : '';
        close();
      },
    };
  }

  // ---- render: config -------------------------------------------------------
  function setVersion(id) {
    const changed = state.version !== id;
    state.version = id;
    if (changed) state.minor = 0; // re-entering a pack starts at its .0 story
    pruneUnavailable();
    saveState();
    refreshAll();
    doFind();
  }

  function setMinor(m) {
    state.minor = m;
    pruneUnavailable();
    saveState();
    refreshAll();
    doFind();
  }

  // The horizontal "story-step" timeline shown under the current major version:
  // same DQ progress-track idea, turned 90° and styled distinctly (cyan, small).
  function renderMinorTrack() {
    const v = versionMeta(state.version);
    const minors = minorList();
    if (!v || minors.length <= 1) return null; // nothing to choose within this pack

    const cur = currentMinor();
    // Which story steps unlock a tracked zone (for the dot marker + tooltip).
    const unlocksByMinor = {};
    WORLD.nodes.forEach((n) => {
      if (n.version === state.version && n.storyReq != null) {
        const mm = nodeReqMinor(n);
        (unlocksByMinor[mm] = unlocksByMinor[mm] || []).push(n.name_en);
      }
    });

    const track = document.createElement('div');
    track.className = 'mtrack';
    track.setAttribute('role', 'radiogroup');
    track.setAttribute('aria-label', 'Story progress within ' + (v.short || v.name_en));

    minors.forEach((m) => {
      const cls = m < cur ? 'is-done' : (m === cur ? 'is-current' : 'is-future');
      const label = v.order + '.' + m;
      const unlocks = unlocksByMinor[m];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mstep ' + cls;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', m === cur ? 'true' : 'false');
      btn.tabIndex = m === cur ? 0 : -1;
      btn.setAttribute('aria-label',
        'Story ' + label + (unlocks ? ' — unlocks ' + unlocks.join(', ') : ''));
      if (unlocks) btn.title = 'Unlocks: ' + unlocks.join(', ');
      btn.innerHTML =
        '<span class="mdot' + (unlocks ? ' has-unlock' : '') + '" aria-hidden="true"></span>' +
        '<span class="mstep-label">' + esc(label) + '</span>';
      btn.addEventListener('click', () => setMinor(m));
      btn.addEventListener('keydown', (e) => {
        const idx = minors.indexOf(m);
        let next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = minors[idx + 1];
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = minors[idx - 1];
        else return;
        e.preventDefault();
        if (next != null) {
          setMinor(next);
          $('.mstep.is-current').focus();
        }
      });
      track.appendChild(btn);
    });
    return track;
  }

  function renderVersions() {
    const wrap = $('#versions');
    const selOrder = selectedVersionOrder();
    const list = WORLD.versions.slice().sort((a, b) => a.order - b.order);
    wrap.innerHTML = '';
    wrap.setAttribute('role', 'radiogroup');
    wrap.setAttribute('aria-label', 'Story progress');

    list.forEach((v) => {
      const stateClass = v.order < selOrder ? 'is-done'
        : (v.order === selOrder ? 'is-current' : 'is-future');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vstep ' + stateClass;
      btn.dataset.version = v.id;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', v.order === selOrder ? 'true' : 'false');
      btn.setAttribute('aria-label', v.name_en +
        (v.order < selOrder ? ' (cleared)'
          : v.order === selOrder ? ' (currently playing)' : ' (not yet reached)'));
      btn.tabIndex = v.order === selOrder ? 0 : -1;
      btn.innerHTML =
        '<span class="vdot" aria-hidden="true"></span>' +
        '<span class="vstep-label">' +
          '<span class="vstep-en">' + esc(v.name_en) + '</span>' +
          '<span class="vstep-jp">' + esc(v.name_jp || '') + '</span>' +
        '</span>';
      btn.addEventListener('click', () => setVersion(v.id));
      btn.addEventListener('keydown', (e) => {
        let next = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = v.order + 1;
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = v.order - 1;
        else return;
        e.preventDefault();
        const target = list.find((x) => x.order === next);
        if (target) {
          setVersion(target.id);
          $('.vstep.is-current').focus();
        }
      });
      wrap.appendChild(btn);

      // Nest the story-step timeline directly under the current major version.
      if (v.order === selOrder) {
        const mt = renderMinorTrack();
        if (mt) wrap.appendChild(mt);
      }
    });

    // Status badge on the section header (visible even when collapsed).
    const badge = $('#version-badge');
    if (badge) {
      const cur = WORLD.versions.find((v) => v.id === state.version);
      badge.textContent = cur ? 'in ' + (cur.short || cur.name_en) : '';
    }
  }

  function renderAbilities() {
    const wrap = $('#abilities');
    const have = new Set(state.abilities);
    wrap.innerHTML = '';

    ABILITIES.forEach((a) => {
      const vmeta = a.version ? versionMeta(a.version) : null;
      const available = abilityAvailable(a);
      const checked = have.has(a.id) && available;

      const row = document.createElement('div');
      row.className = 'ability';

      const head = document.createElement('div');
      head.className = 'ability-row' + (available ? '' : ' is-locked');

      const label = document.createElement('label');
      label.className = 'check';
      label.innerHTML =
        '<input type="checkbox" value="' + a.id + '"' +
          (checked ? ' checked' : '') + (available ? '' : ' disabled') + '>' +
        '<span class="check-text">' +
          '<span class="check-en">' + esc(a.name_en) + '</span>' +
          '<span class="check-jp">' + esc(a.name_jp || '') + '</span>' +
        '</span>';
      label.querySelector('input').addEventListener('change', (e) => {
        const s = new Set(state.abilities);
        if (e.target.checked) s.add(a.id); else s.delete(a.id);
        state.abilities = [...s];
        saveState();
        clearResults();
      });
      head.appendChild(label);

      if (vmeta) {
        const tag = document.createElement('span');
        tag.className = 'version-tag' + (available ? '' : ' locked');
        tag.textContent = a.storyReq || vmeta.short;
        tag.title = available
          ? 'Unlocks in ' + tag.textContent
          : 'Not available until ' + tag.textContent;
        head.appendChild(tag);
      }

      const info = document.createElement('button');
      info.type = 'button';
      info.className = 'info-btn';
      info.textContent = 'i';
      info.setAttribute('aria-expanded', 'false');
      info.setAttribute('aria-label', 'About ' + a.name_en);
      head.appendChild(info);

      const link = (href, label) => href
        ? '<a href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + label + ' ↗</a>'
        : '';
      const links = link(a.guide_en, 'English guide') + link(a.guide_jp, '日本語ガイド');
      const panel = document.createElement('div');
      panel.className = 'ability-info';
      panel.hidden = true;
      panel.innerHTML =
        '<p>' + esc(a.desc) + '</p>' +
        (links ? '<div class="guide-links">' + links + '</div>' : '');
      info.addEventListener('click', () => {
        const willOpen = panel.hidden;
        panel.hidden = !willOpen;
        info.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });

      row.appendChild(head);
      row.appendChild(panel);
      wrap.appendChild(row);
    });
  }

  function renderEmblems() {
    const wrap = $('#emblems');
    if (!wrap) return;
    const cleared = emblemsCleared();
    const have = new Set(state.emblems);
    wrap.innerHTML = '';

    EMBLEMS.forEach((em) => {
      const checked = cleared || have.has(em.id);
      const station = nodeById(em.station);
      const row = document.createElement('div');
      row.className = 'ability-row' + (cleared ? ' is-locked' : '');
      const label = document.createElement('label');
      label.className = 'check';
      label.innerHTML =
        '<input type="checkbox" value="' + em.id + '"' +
          (checked ? ' checked' : '') + (cleared ? ' disabled' : '') + '>' +
        '<span class="emblem-swatch" style="background:' + em.color + '"></span>' +
        '<span class="check-text">' +
          '<span class="check-en">' + esc(em.name_en) + '</span>' +
          '<span class="check-jp">' + esc(em.name_jp) + ' · unlocks ' +
            esc(station ? station.name_en : em.station) + '</span>' +
        '</span>';
      label.querySelector('input').addEventListener('change', (e) => {
        const s = new Set(state.emblems);
        if (e.target.checked) s.add(em.id); else s.delete(em.id);
        state.emblems = [...s];
        saveState();
        if (state.from && state.to) doFind(); // routes can change immediately
      });
      row.appendChild(label);
      wrap.appendChild(row);
    });

    const note = $('#emblems-note');
    if (note) note.textContent = cleared ? 'All obtained — Version 1 cleared.' : '';
  }

  function renderZoomChips() {
    const wrap = $('#zoom-chips');
    wrap.innerHTML = '';
    const available = new Map(availableNodes().filter(isWarpPoint).map((n) => [n.id, n]));
    state.zoomPoints
      .map((id) => available.get(id))
      .filter(Boolean)
      .forEach((n) => {
        const li = document.createElement('li');
        li.className = 'chip';
        li.innerHTML = esc(n.name_en) +
          ' <button title="Remove" aria-label="Remove ' + esc(n.name_en) + '">×</button>';
        li.querySelector('button').addEventListener('click', () => {
          state.zoomPoints = state.zoomPoints.filter((id) => id !== n.id);
          saveState();
          renderZoomChips();
          clearResults();
        });
        wrap.appendChild(li);
      });
  }

  function pruneUnavailable() {
    const ok = new Set(availableNodes().map((n) => n.id));
    if (state.from && !ok.has(state.from)) state.from = null;
    if (state.to && !ok.has(state.to)) state.to = null;
  }

  // ---- render: results ------------------------------------------------------
  function renderResults(result, fromNode, toNode) {
    const box = $('#results');
    if (!result) {
      box.innerHTML = '<div class="results-error">No route found with your current ' +
        'content packs and abilities. Try clearing more packs, enabling Zoom, or ' +
        'registering more Zoom points.</div>';
      return;
    }
    if (!result.steps.length) {
      box.innerHTML = '<div class="results-empty">You’re already there!</div>';
      return;
    }

    const counts = {};
    result.steps.forEach((s) => { counts[s.edge.type] = (counts[s.edge.type] || 0) + 1; });
    const summaryBits = Object.keys(counts).map((t) =>
      counts[t] + '× ' + (STEP_STYLE[t] ? STEP_STYLE[t].verb.replace(/ to$/, '') : t));

    let html = '<div class="route-summary">' +
      '<span><strong>' + result.steps.length + '</strong> step' + (result.steps.length > 1 ? 's' : '') + '</span>' +
      '<span><strong>' + esc(fromNode.name_en) + '</strong> → <strong>' + esc(toNode.name_en) + '</strong></span>' +
      (summaryBits.length ? '<span>' + esc(summaryBits.join(', ')) + '</span>' : '') +
      '</div>';

    html += '<ol class="route-steps">';
    // Starting point.
    html += stepHTML('📍', 'Start at', fromNode);
    // Each move.
    result.steps.forEach((s) => {
      const style = STEP_STYLE[s.edge.type] || { icon: '➡️', verb: 'Go to' };
      const dest = nodeById(s.to);
      const note = s.edge.note_en ? ' <em>(' + esc(s.edge.note_en) + ')</em>' : '';
      html += stepHTML(style.icon, style.verb, dest, note);
    });
    html += '</ol>';
    box.innerHTML = html;
  }

  function stepHTML(icon, verb, node, extra) {
    if (!node) return '';
    return '<li class="route-step">' +
      '<span class="step-icon">' + icon + '</span>' +
      '<span class="step-body">' +
        '<span class="step-how"><span class="verb">' + esc(verb) + '</span>' + (extra || '') + '</span>' +
        '<span class="step-place">' + esc(node.name_en) +
          (node.name_jp ? ' <span class="jp">' + esc(node.name_jp) + '</span>' : '') +
        '</span>' +
      '</span>' +
    '</li>';
  }

  // ---- find -----------------------------------------------------------------
  function clearResults() {
    $('#results').textContent = '';
  }

  function setEndpoint(key, id) {
    state[key] = id;
    saveState();
    clearResults();
  }

  function doFind() {
    const box = $('#results');
    if (!state.from || !state.to) {
      box.innerHTML = '<div class="results-empty">Pick a start and a destination above.</div>';
      return;
    }
    const fromNode = nodeById(state.from);
    const toNode = nodeById(state.to);
    const config = {
      versions: [...enabledVersions()],
      versionRank: playerRank(),
      zoomPoints: state.zoomPoints,
      abilities: ABILITIES.filter((a) => abilityAvailable(a) && state.abilities.includes(a.id))
        .map((a) => a.id),
      emblems: [...effectiveEmblems()],
    };
    const result = window.DQXGraph.findPath(WORLD, config, state.from, state.to);
    renderResults(result, fromNode, toNode);
  }

  // ---- wiring ---------------------------------------------------------------
  let fromCombo, toCombo;

  function refreshAll() {
    renderVersions();
    renderAbilities();
    renderEmblems();
    renderZoomChips();
    // Reflect any pruned from/to back into the inputs.
    fromCombo.setValue(state.from ? nodeById(state.from) : null);
    toCombo.setValue(state.to ? nodeById(state.to) : null);
  }

  function init() {
    if (!WORLD || !WORLD.nodes) {
      $('#results').innerHTML = '<div class="results-error">World data failed to load.</div>';
      return;
    }

    fromCombo = makeCombo($('[data-combo="from"]'), {
      onSelect: (n) => setEndpoint('from', n.id),
      onEdit: () => setEndpoint('from', null),
    });
    toCombo = makeCombo($('[data-combo="to"]'), {
      onSelect: (n) => setEndpoint('to', n.id),
      onEdit: () => setEndpoint('to', null),
    });
    makeCombo($('[data-combo="zoom"]'), {
      mode: 'add',
      getOptions: () => availableNodes().filter(
        (n) => isWarpPoint(n) && !state.zoomPoints.includes(n.id)),
      onSelect: (n) => {
        if (!state.zoomPoints.includes(n.id)) {
          state.zoomPoints.push(n.id);
          saveState();
          renderZoomChips();
          clearResults();
        }
      },
    });

    $('#find').addEventListener('click', doFind);
    $('#swap').addEventListener('click', () => {
      const t = state.from; state.from = state.to; state.to = t;
      saveState();
      fromCombo.setValue(state.from ? nodeById(state.from) : null);
      toCombo.setValue(state.to ? nodeById(state.to) : null);
      clearResults();
    });
    $('#reset').addEventListener('click', () => {
      state = defaultState();
      saveState();
      clearResults();
      refreshAll();
    });

    pruneUnavailable();
    refreshAll();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
