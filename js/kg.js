/* The four interactive figures of knowledge-graph.html: the specimen week, the map, the three dates and the weighing bench.
   Plain script, no library. The map's data is js/kg-data.js (built by scripts/kg/build.cjs). The strengths and groups in the
   bench mirror the products' own table (news: src/lib/occurrenceEvidence.ts) and must be changed with it. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function S(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs[k] !== null && attrs[k] !== undefined) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function E(tag, cls, html, parent) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined && html !== null) n.innerHTML = html;
    if (parent) parent.appendChild(n);
    return n;
  }
  var f2 = function (v) { return v.toFixed(2); };
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function shortDate(iso) { return Number(iso.slice(8, 10)) + ' ' + MONTHS[Number(iso.slice(5, 7)) - 1]; }

  /* =====================================================================
     FIG. 1  The specimen week. Every item was read from the live products on 8 December 2026.
     ===================================================================== */
  function specimen() {
    var svg = document.getElementById('spec-svg');
    if (!svg) return;
    var CH = 46;
    var LANE = { ev: { x: 28, w: 336 }, th: { x: 462, w: 216 }, th2: { x: 744, w: 108 }, pg: { x: 900, w: 196 } };
    var CIK = 'The filing names the company by its SEC number, an exact identifier, so nothing is left to doubt.';
    var BOX = 'The epicentre lies inside the region’s bounding box. A box is coarse, so this is the weaker of the two geometry tests.';
    var nodes = [
      { id: 't1', type: 'event', lane: 'ev', y: 66, day: 3, t: '8-K Item 5.07', s: 'Tesla · filed 3 Dec',
        k: 'Event · SEC filing', h: '8-K Item 5.07: a vote of security holders', p: 'One item of a current report that Tesla filed with the SEC.',
        kv: [['kind', '8k-item'], ['made public', '3 December 2026, the filing date'], ['source', 'SEC EDGAR'], ['linked to', 'Tesla, Inc. as issuer <small>weight 1.00</small>'], ['shown on', 'The Equities morning edition of 8 December, under Filings cited']] },
      { id: 't2', type: 'event', lane: 'ev', y: 122, day: 7, t: '8-K Item 8.01', s: 'Tesla · filed 7 Dec',
        k: 'Event · SEC filing', h: '8-K Item 8.01: other events', p: 'A second current report from Tesla, four days after the first.',
        kv: [['kind', '8k-item'], ['made public', '7 December 2026, the filing date'], ['source', 'SEC EDGAR'], ['linked to', 'Tesla, Inc. as issuer <small>weight 1.00</small>'], ['shown on', 'The Equities morning edition of 8 December, which called it the only stated cause of the share’s fall']] },
      { id: 'a1', type: 'event', lane: 'ev', y: 214, day: 4, t: '8-K Item 8.01', s: 'Amazon · happened 1 Dec, filed 4 Dec',
        k: 'Event · SEC filing', h: '8-K Item 8.01: other events', p: 'A current report from Amazon. The event it reports is three days older than the filing.',
        kv: [['kind', '8k-item'], ['happened', '1 December 2026'], ['made public', '4 December 2026, the filing date'], ['source', 'SEC EDGAR'], ['linked to', 'Amazon.com, Inc. as issuer <small>weight 1.00</small>'], ['shown on', 'Every story page that names Amazon, under recent records']] },
      { id: 's3', type: 'story', lane: 'ev', y: 270, day: 1, t: 'Amazon releases open-weight AI model…', s: 'news story · 1 Dec',
        k: 'News story', h: 'Amazon releases open-weight AI model as possible China crackdown looms', p: 'A story from Corticorp News, grouped from the newsrooms that covered it.',
        kv: [['first seen', '1 December 2026'], ['names', 'Amazon, by its ticker tag'], ['shown on', 'Other Amazon stories, under More on Amazon']] },
      { id: 's1', type: 'story', lane: 'ev', y: 326, day: 8, t: 'Amazon tests four-legged delivery robots…', s: 'news story · 8 Dec',
        k: 'News story', h: 'Amazon Tests Four-Legged Delivery Robots in Austin Alongside Drivers', p: 'A story from Corticorp News. Its page is the one captured further down this page.',
        kv: [['first seen', '8 December 2026, 11:03 ET'], ['names', 'Amazon, by its ticker tag'], ['its page shows', 'Amazon’s 8-K of 4 December, its insider filings, and three other Amazon stories']] },
      { id: 's2', type: 'story', lane: 'ev', y: 382, day: 8, t: 'Amazon signs Kai Cenat to Twitch deal…', s: 'news story · 8 Dec',
        k: 'News story', h: 'Amazon Signs Content Creator Kai Cenat to Multiyear Twitch and Prime Video Deal', p: 'A story from Corticorp News.',
        kv: [['first seen', '8 December 2026'], ['names', 'Amazon, by its ticker tag'], ['its page shows', 'The same company records as every other Amazon story']] },
      { id: 'q1', type: 'event', lane: 'ev', y: 478, day: 7, t: 'M5.0 earthquake', s: '7 Dec, 13:12 UTC · northern Chile',
        k: 'Event · earthquake', h: 'M5.0 earthquake', p: '133 km east-north-east of Diego de Almagro, Chile, as the US Geological Survey located it.',
        kv: [['id', 'quake:us6000ug9m'], ['happened', '7 December 2026, 13:12 UTC'], ['source', 'US Geological Survey'], ['linked to', 'Atacama Copper Belt, in-region <small>weight 0.60</small>'], ['shown on', 'The copper panel of the Commodity Explorer']] },
      { id: 'q2', type: 'event', lane: 'ev', y: 534, day: 7, t: 'M4.5 earthquake', s: '7 Dec, 11:01 UTC · northern Chile',
        k: 'Event · earthquake', h: 'M4.5 earthquake', p: '52 km north-east of Calama, Chile, as the US Geological Survey located it.',
        kv: [['id', 'quake:us6000ug99'], ['happened', '7 December 2026, 11:01 UTC'], ['source', 'US Geological Survey'], ['linked to', 'Atacama Copper Belt, in-region <small>weight 0.60</small>'], ['shown on', 'The copper panel of the Commodity Explorer']] },
      { id: 'tesla', type: 'thing', lane: 'th', y: 94, day: 0, t: 'Tesla, Inc.', s: 'company · SEC no. 1318605',
        k: 'Company', h: 'Tesla, Inc.', p: 'Identified by its SEC number, which never changes, and not by its ticker, which can.',
        kv: [['id', 'company:1318605'], ['events this week', 'Two 8-K items'], ['read by', 'The Equities desk and the market editions']] },
      { id: 'amazon', type: 'thing', lane: 'th', y: 298, day: 0, t: 'Amazon.com, Inc.', s: 'company · SEC no. 1018724',
        k: 'Company', h: 'Amazon.com, Inc.', p: 'Where a filing and three news stories meet. Neither side knows about the other. Both know the company.',
        kv: [['id', 'company:1018724'], ['events this week', 'One 8-K item'], ['stories this week', 'Three'], ['read by', 'Story pages and company pages']] },
      { id: 'atacama', type: 'thing', lane: 'th', y: 506, day: 0, t: 'Atacama Copper Belt', s: 'region · 20–26°S, 68–70°W',
        k: 'Place · region', h: 'Atacama Copper Belt', p: 'One of 41 economically important regions, each kept as a bounding box with the commodities it produces.',
        kv: [['box', '20°S to 26°S, 68°W to 70°W'], ['carries', 'copper'], ['events this week', 'Two earthquakes']] },
      { id: 'copper', type: 'thing', lane: 'th2', y: 506, day: 0, t: 'Copper', s: 'commodity',
        k: 'Commodity', h: 'Copper', p: 'Reached from the earthquakes in two steps: event to region, region to commodity.',
        kv: [['symbol', 'HG=F'], ['carried by', 'Atacama Copper Belt and one other region'], ['read by', 'The Commodity Explorer']] },
      { id: 'p1', type: 'page', lane: 'pg', y: 94, day: 8, t: 'Equities morning edition', s: 'Finance · Filings cited',
        k: 'Published page', h: 'Equities morning edition, 8 December 2026', p: 'The edition names the two Tesla filings it relied on, by date and item.',
        kv: [['shows', 'Tesla (TSLA) 8-K of Dec 7, Item 8.01, and 8-K of Dec 3, Item 5.07'], ['open it', '<a href="https://finance.corticorp.com/markets/pulse/2026-12-08/equities/open">finance.corticorp.com</a>']] },
      { id: 'p2', type: 'page', lane: 'pg', y: 298, day: 8, t: 'Story page', s: 'News · company records',
        k: 'Published page', h: 'A story page on Corticorp News', p: 'The story is about delivery robots. The page also shows what the company has put on record.',
        kv: [['shows', '8-K of Dec 4, 2026, Item 8.01, dated 2026-12-01, and the other Amazon stories'], ['open it', '<a href="https://news.corticorp.com/story/2026-12-08-finance-na-39">news.corticorp.com</a>']] },
      { id: 'p3', type: 'page', lane: 'pg', y: 506, day: 8, t: 'Commodity Explorer', s: 'Finance · copper panel',
        k: 'Published page', h: 'Commodity Explorer, copper', p: 'Under the price chart: Physical events, last 14 days.',
        kv: [['shows', 'M5.0 earthquake and M4.5 earthquake, Atacama Copper Belt, 2026-12-07'], ['with the note', 'Placed by location alone. Not a stated cause of any price move.'], ['open it', '<a href="https://finance.corticorp.com/markets/commodities">finance.corticorp.com</a>']] }
    ];
    var byId = {};
    nodes.forEach(function (n) { n.x = LANE[n.lane].x; n.w = LANE[n.lane].w; byId[n.id] = n; });
    var link = function (a, b, w, role, kind, group, why) { return { a: a, b: b, type: 'link', w: w, role: role, kind: kind, group: group, why: why }; };
    var edges = [
      link('t1', 'tesla', 1, 'issuer', 'cik', 'identity', CIK), link('t2', 'tesla', 1, 'issuer', 'cik', 'identity', CIK),
      link('a1', 'amazon', 1, 'issuer', 'cik', 'identity', CIK),
      { a: 's3', b: 'amazon', type: 'mention' }, { a: 's1', b: 'amazon', type: 'mention', lab: 'ticker tag' }, { a: 's2', b: 'amazon', type: 'mention' },
      link('q1', 'atacama', 0.6, 'in-region', 'inside-box', 'geometry', BOX), link('q2', 'atacama', 0.6, 'in-region', 'inside-box', 'geometry', BOX),
      { a: 'atacama', b: 'copper', type: 'carries', lab: 'carries' },
      { a: 'tesla', b: 'p1', type: 'read', lab: 'shown on' }, { a: 'amazon', b: 'p2', type: 'read', lab: 'shown on' }, { a: 'copper', b: 'p3', type: 'read' }
    ];
    var LOG = {
      1: '<b>1 December.</b> A story about Amazon is published and tagged with its ticker. The same day something happens at Amazon that nobody outside can know about yet.',
      2: '<b>2 December.</b> Nothing new in this corner of the graph.',
      3: '<b>3 December.</b> Tesla files an 8-K. The filing names Tesla by its SEC number, so the link carries full weight from the first minute.',
      4: '<b>4 December.</b> Amazon files an 8-K about an event of 1 December. The graph learns of it today and dates it three days back.',
      5: '<b>5 December.</b> Nothing new in this corner of the graph.',
      6: '<b>6 December.</b> Nothing new in this corner of the graph.',
      7: '<b>7 December.</b> Tesla files again. Two earthquakes strike northern Chile inside the box of the Atacama Copper Belt, a region whose list carries copper.',
      8: '<b>8 December.</b> Two more Amazon stories arrive. The morning edition cites Tesla’s filings, the story pages show Amazon’s records, and the copper page lists both earthquakes.'
    };

    var defs = S('defs', {}, svg);
    var mk = S('marker', { id: 'spec-arrow', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto' }, defs);
    S('path', { d: 'M0 1L9 5L0 9z', fill: '#7d929d' }, mk);
    S('rect', { x: 0, y: 0, width: 1120, height: 624, fill: 'transparent', id: 'spec-bg' }, svg);
    [['WHAT HAPPENED', 28], ['WHAT IT CONCERNS', 462], ['WHERE A READER SEES IT', 900]].forEach(function (l) { S('text', { x: l[1], y: 34, class: 'lane' }, svg).textContent = l[0]; });
    [186, 450].forEach(function (y) { S('path', { d: 'M28 ' + y + 'H1092', stroke: 'rgba(125,146,157,.18)', 'stroke-dasharray': '2 6' }, svg); });

    var gEdges = S('g', {}, svg), gLabels = S('g', {}, svg), gNodes = S('g', {}, svg);
    edges.forEach(function (e, i) {
      var A = byId[e.a], B = byId[e.b];
      var x1 = A.x + A.w, y1 = A.y + CH / 2, x2 = B.x - (e.type === 'read' ? 3 : 0), y2 = B.y + CH / 2, dx = (x2 - x1) * 0.5;
      var d = 'M' + x1 + ' ' + y1 + 'C' + (x1 + dx) + ' ' + y1 + ',' + (x2 - dx) + ' ' + y2 + ',' + x2 + ' ' + y2;
      var style = e.type === 'link' ? { stroke: '#49a6a3', 'stroke-width': 1.5 + 4.5 * e.w, 'stroke-linecap': 'round', opacity: 0.92 }
        : e.type === 'mention' ? { stroke: '#6f9ede', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }
          : e.type === 'carries' ? { stroke: '#8fd3ce', 'stroke-width': 2.2, 'stroke-dasharray': '1 5', 'stroke-linecap': 'round' }
            : { stroke: '#7d929d', 'stroke-width': 1.2, 'marker-end': 'url(#spec-arrow)' };
      style.d = d; style.class = 'edge';
      e.el = S('path', style, gEdges);
      e.hit = S('path', { d: d, class: 'edge-hit', tabindex: 0, role: 'button', 'aria-label': (e.type === 'link' ? 'Weighted link' : 'Connection') + ' from ' + A.t + ' to ' + B.t }, gEdges);
      e.day = Math.max(A.day, B.day);
      var text = e.type === 'link' ? f2(e.w) : e.lab;
      if (text) {
        var mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + (e.type === 'carries' ? -13 : 0), w = text.length * 6.2 + 12;
        e.lab_el = S('g', { class: 'elabel' }, gLabels);
        S('rect', { x: mx - w / 2, y: my - 8.5, width: w, height: 17, rx: 8.5 }, e.lab_el);
        S('text', { x: mx, y: my + 3.5, 'text-anchor': 'middle' }, e.lab_el).textContent = text;
      }
      var pick = function (ev) { ev.stopPropagation(); select({ edge: i }); };
      if (e.lab_el) { e.lab_el.style.cursor = 'pointer'; e.lab_el.addEventListener('click', pick); }
      e.hit.addEventListener('click', pick);
      e.hit.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(ev); } });
    });
    nodes.forEach(function (n) {
      var g = n.el = S('g', { class: 'node', transform: 'translate(' + n.x + ',' + n.y + ')', tabindex: 0, role: 'button', 'aria-label': n.h }, gNodes);
      S('rect', { class: 'card', width: n.w, height: CH, rx: 9 }, g);
      if (n.type === 'event') S('rect', { x: 15, y: 16, width: 14, height: 14, fill: '#d8a75b', transform: 'rotate(45 22 23)' }, g);
      else if (n.type === 'thing') S('circle', { cx: 22, cy: 23, r: 7.5, fill: '#49a6a3' }, g);
      else if (n.type === 'story') S('rect', { x: 15, y: 16, width: 14, height: 14, rx: 3, fill: '#6f9ede' }, g);
      else S('rect', { x: 13, y: 16, width: 18, height: 14, rx: 2.5, fill: 'none', stroke: '#c9d6dc', 'stroke-width': 1.6 }, g);
      S('text', { class: 't', x: 42, y: 20 }, g).textContent = n.t;
      S('text', { class: 's', x: 42, y: 35 }, g).textContent = n.s;
      var pick = function (ev) { ev.stopPropagation(); select({ node: n.id }); };
      g.addEventListener('click', pick);
      g.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(ev); } });
    });
    document.getElementById('spec-bg').addEventListener('click', function () { select(null); });

    var detail = document.getElementById('spec-detail');
    var sel = null;
    function show(k, h, p, kv) {
      detail.innerHTML = '';
      var who = E('div', 'who', null, detail);
      E('span', 'k', k, who); E('h4', null, h, who); E('p', null, p, who);
      var what = E('div', 'what', null, detail);
      var dl = E('dl', 'kv', null, what);
      kv.forEach(function (r) { E('dt', null, r[0], dl); E('dd', null, r[1], dl); });
    }
    function select(s, soft) {
      sel = s;
      var keep = null;
      if (s && s.node && !soft) { keep = {}; keep[s.node] = 1; edges.forEach(function (e) { if (e.a === s.node || e.b === s.node) { keep[e.a] = 1; keep[e.b] = 1; } }); }
      if (s && s.edge !== undefined) { keep = {}; keep[edges[s.edge].a] = 1; keep[edges[s.edge].b] = 1; }
      nodes.forEach(function (n) { n.el.classList.toggle('dim', !!keep && !keep[n.id]); n.el.classList.toggle('sel', !!s && s.node === n.id); });
      edges.forEach(function (e, i) {
        var on = !keep || (s.node ? (e.a === s.node || e.b === s.node) : i === s.edge);
        e.el.classList.toggle('sel', !!s && s.edge === i);
        e.el.classList.toggle('dim', !on); if (e.lab_el) e.lab_el.classList.toggle('dim', !on);
      });
      if (!s) return show('Nothing selected', 'Select an item or a link', 'Events are amber, the things they concern are teal, stories are blue. The thickness of a teal link is its weight.', [['try', 'The Amazon filing: it happened on 1 December and became public on the 4th'], ['or', 'A thick link next to a thinner one: the SEC number against a bounding box']]);
      if (s.node) { var n = byId[s.node]; return show(n.k, n.h, n.p, n.kv); }
      var e = edges[s.edge], A = byId[e.a], B = byId[e.b];
      if (e.type === 'link') return show('Weighted link · ' + e.role, A.t + ' → ' + B.t, e.why, [
        ['evidence', e.kind + ' <small>· group ' + e.group + ' · strength ' + f2(e.w) + ' · live</small>'],
        ['weight', '1 − (1 − ' + f2(e.w) + ') = <b>' + f2(e.w) + '</b>'],
        ['read floor', '0.30 <small>· this link is shown</small>'],
        ['if withdrawn', 'The weight falls to 0, the link drops out of every page, and the row stays on record']]);
      if (e.type === 'mention') return show('Mention', 'The story names ' + B.h, 'The story carries the company’s ticker as a tag. Code resolves the tag to the company. No model decides the match.', [['resolved by', 'ticker tag'], ['used for', 'The company’s records and other stories on the story page'], ['not used for', 'Any weight. A mention says who a story is about, not how sure a link is']]);
      if (e.type === 'carries') return show('From a fixed list', 'Atacama Copper Belt carries copper', 'This is not a stored link. The region’s own list names copper, and a page follows the list each time it is read.', [['why not stored', 'The truth of the fact is the list itself. A stored copy would only be a second thing to keep right'], ['effect', 'Any event placed in the region reaches the copper page']]);
      return show('Read by a page', B.h, 'Pages read only links above the floor, and print the label, date and source from the record itself.', B.kv);
    }

    var range = document.getElementById('spec-day'), out = document.getElementById('spec-out'), log = document.getElementById('spec-log'), play = document.getElementById('spec-play');
    function setDay(d) {
      d = Number(d);
      range.value = d; out.textContent = d + ' December 2026'; log.innerHTML = LOG[d];
      nodes.forEach(function (n) { n.el.classList.toggle('future', n.day > d); n.el.classList.toggle('fresh', n.day === d && n.day > 0 && d < 8); });
      edges.forEach(function (e) { var f = e.day > d; e.el.classList.toggle('future', f); e.hit.style.display = f ? 'none' : ''; if (e.lab_el) e.lab_el.classList.toggle('future', f); });
    }
    range.addEventListener('input', function () { stop(); setDay(range.value); });
    var timer = null;
    function stop() { if (timer) { clearInterval(timer); timer = null; } play.setAttribute('aria-pressed', 'false'); play.innerHTML = '&#9654; Replay the week'; }
    play.addEventListener('click', function () {
      if (timer) return stop();
      select(null);
      var d = 1; setDay(d);
      play.setAttribute('aria-pressed', 'true'); play.innerHTML = '&#10073;&#10073; Pause';
      timer = setInterval(function () { d += 1; setDay(d); if (d >= 8) stop(); }, REDUCED ? 2200 : 1700);
    });
    setDay(8);
    select({ node: 'a1' }, true);
  }

  /* =====================================================================
     FIG. 2  The map: regions as boxes, sites with their 150 km radius, a month of USGS earthquakes.
     ===================================================================== */
  function map() {
    var svg = document.getElementById('map-svg'), D = window.KG_DATA;
    if (!svg || !D) return;
    var W = D.w, HH = D.h, DEG = W / 360;
    var px = function (lon) { return (lon + 180) * DEG; }, py = function (lat) { return (D.latTop - lat) * DEG; };
    var view = [0, 0, W, HH];
    svg.setAttribute('viewBox', view.join(' '));
    var TYPE = { ENERGY: 'energy region', MINING: 'mining region', AGRICULTURE: 'farming region', MANUFACTURING: 'manufacturing region', TECHNOLOGY: 'technology region', PORT: 'port', LOGISTICS: 'logistics hub', FINANCIAL: 'financial centre' };

    var grat = '';
    for (var lon = -150; lon <= 150; lon += 30) grat += 'M' + px(lon) + ' 0V' + HH;
    for (var lat = -30; lat <= 60; lat += 30) grat += 'M0 ' + py(lat) + 'H' + W;
    S('path', { class: 'grat', d: grat }, svg);
    S('path', { class: 'land', d: D.land }, svg);
    var gR = S('g', {}, svg), gRad = S('g', {}, svg), gQ = S('g', {}, svg), gS = S('g', {}, svg), gL = S('g', {}, svg);

    var tip = document.getElementById('map-tip'), wrap = document.getElementById('map-wrap');
    function tipOn(node, html) {
      node.addEventListener('pointerenter', function (ev) { if (ev.pointerType === 'touch') return; tip.innerHTML = html(); tip.classList.add('show'); });
      node.addEventListener('pointermove', function (ev) {
        var r = wrap.getBoundingClientRect(), x = ev.clientX - r.left + 14, y = ev.clientY - r.top + 14;
        if (x + 280 > r.width) x = ev.clientX - r.left - 284; if (x < 4) x = 4;
        tip.style.left = x + 'px'; tip.style.top = y + 'px';
      });
      node.addEventListener('pointerleave', function () { tip.classList.remove('show'); });
    }
    var plural = function (n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); };

    D.regions.forEach(function (r, i) {
      r.box = [px(r.b[2]), py(r.b[1]), (r.b[3] - r.b[2]) * DEG, (r.b[1] - r.b[0]) * DEG];
      r.el = S('rect', { class: 'region', x: r.box[0], y: r.box[1], width: r.box[2], height: r.box[3], tabindex: -1 }, gR);
      tipOn(r.el, function () { return '<b>' + r.n + '</b>' + r.c + ' · ' + (TYPE[r.t] || 'region') + '. Carries ' + r.w.join(', ') + '.<br>' + (r.q ? plural(r.q, 'earthquake') + ' placed here in the window.' : 'No earthquake of M4.5 or more in the window.'); });
      r.el.addEventListener('click', function () { focus({ r: i }); });
    });
    D.sites.forEach(function (s, i) {
      s.x = px(s.lon); s.y = py(s.lat);
      S('ellipse', { class: 'radius', cx: s.x, cy: s.y, rx: (D.radiusKm / (111.32 * Math.cos(s.lat * Math.PI / 180))) * DEG, ry: (D.radiusKm / 110.57) * DEG }, gRad);
      s.el = S('path', { class: 'site' }, gS);
      tipOn(s.el, function () { return '<b>' + s.n + '</b>Tracked site with a ' + D.radiusKm + ' km radius.' + (s.w.length ? ' Carries ' + s.w.join(', ') + '.' : '') + '<br>' + (s.q ? plural(s.q, 'earthquake') + ' within the radius in the window.' : 'No earthquake within the radius in the window.'); });
      s.el.addEventListener('click', function () { focus({ s: i }); });
    });
    D.quakes.forEach(function (q) {
      var c = S('circle', { class: 'q' + (q[3] >= 0 ? ' in' : ''), cx: q[0], cy: q[1] }, gQ);
      q.el = c;
      if (q[3] >= 0) {
        var L = D.linked[q[3]];
        L.x = q[0]; L.y = q[1];
        tipOn(c, function () { return '<b>M' + L.m.toFixed(1) + ' earthquake</b>' + L.t.replace('T', ' ').replace('Z', ' UTC') + '<br>' + L.p; });
        c.addEventListener('click', function () { focus(placeOf(L)); });
      }
    });
    D.quakes.filter(function (q) { return q[3] >= 0; }).forEach(function (q) { gQ.appendChild(q.el); }); // placed ones on top
    function placeOf(L) { return L.l[0][0] === 'r' ? { r: L.l[0][1] } : { s: L.l[0][1] }; }

    // Marks keep a steady size on screen at every zoom.
    function sizeMarks() {
      var k = view[2] / W, kq = Math.pow(k, 0.75), ks = 3.4 * Math.pow(k, 0.8);
      D.quakes.forEach(function (q) { q.el.setAttribute('r', ((1.5 + (q[2] - 4.5) * 1.4) + (q[3] >= 0 ? 0.7 : 0)) * kq); });
      D.sites.forEach(function (s) { s.el.setAttribute('d', 'M' + s.x + ' ' + (s.y - ks) + 'L' + (s.x + ks) + ' ' + s.y + 'L' + s.x + ' ' + (s.y + ks) + 'L' + (s.x - ks) + ' ' + s.y + 'Z'); });
    }
    function labels() {
      while (gL.firstChild) gL.removeChild(gL.firstChild);
      var k = view[2] / W;
      if (k > 0.5) return;
      var inView = function (x, y) { return x >= view[0] && x <= view[0] + view[2] && y >= view[1] && y <= view[1] + view[3]; };
var placed = [];
      var boxOf = function (x, y, text, size, anchor) { var w = text.length * size * k * 0.6, h = size * k * 1.25; return [anchor === 'end' ? x - w : x, y - h, w, h]; };
      var hits = function (b) { return placed.some(function (p) { return b[0] < p[0] + p[2] && b[0] + b[2] > p[0] && b[1] < p[1] + p[3] && b[1] + b[3] > p[1]; }); };
      var put = function (x, y, text, cls, size, anchor) { placed.push(boxOf(x, y, text, size, anchor)); var t = S('text', { class: 'lab ' + cls, x: x, y: y, 'font-size': size * k * 1.02, 'text-anchor': anchor || 'start' }, gL); t.style.strokeWidth = (3.2 * k) + 'px'; t.textContent = text; };
      D.regions.forEach(function (r) { if (inView(r.box[0] + r.box[2] / 2, r.box[1] + r.box[3] / 2)) put(r.box[0], r.box[1] - 7 * k, r.n, '', 13.5); });
      D.sites.forEach(function (s) { if (inView(s.x, s.y)) put(s.x + 9 * k, s.y + 4 * k, s.n, 's', 12); });
      D.linked.forEach(function (L) {
        if (!inView(L.x, L.y)) return;
        var text = 'M' + L.m.toFixed(1) + ' · ' + shortDate(L.t);
        var tries = [[L.x + 9 * k, L.y - 6 * k, 'start'], [L.x - 9 * k, L.y - 6 * k, 'end'], [L.x + 9 * k, L.y + 14 * k, 'start'], [L.x - 9 * k, L.y + 14 * k, 'end'], [L.x + 9 * k, L.y - 22 * k, 'start'], [L.x - 9 * k, L.y + 30 * k, 'end']];
        for (var i = 0; i < tries.length; i++) if (!hits(boxOf(tries[i][0], tries[i][1], text, 11.5, tries[i][2]))) return put(tries[i][0], tries[i][1], text, 'a', 11.5, tries[i][2]);
      });
    }
    var raf = null;
    function zoomTo(t) {
      var asp = W / HH;
      if (t[2] / t[3] > asp) { var h = t[2] / asp; t[1] -= (h - t[3]) / 2; t[3] = h; } else { var w = t[3] * asp; t[0] -= (w - t[2]) / 2; t[2] = w; }
      if (t[2] > W) t = [0, 0, W, HH];
      t[0] = Math.max(0, Math.min(W - t[2], t[0])); t[1] = Math.max(0, Math.min(HH - t[3], t[1]));
      if (raf) cancelAnimationFrame(raf);
      while (gL.firstChild) gL.removeChild(gL.firstChild);
      var from = view.slice(), t0 = null, dur = REDUCED ? 1 : 750;
      function step(ts) {
        if (t0 === null) t0 = ts;
        var p = Math.min(1, (ts - t0) / dur), e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        view = from.map(function (v, i) { return v + (t[i] - v) * e; });
        svg.setAttribute('viewBox', view.join(' '));
        sizeMarks();
        if (p < 1) raf = requestAnimationFrame(step); else { raf = null; labels(); }
      }
      raf = requestAnimationFrame(step);
    }

    // Chips and ledger.
    var chips = document.getElementById('map-chips'), ledger = document.getElementById('map-ledger'), current = null, chipEls = [];
    function chip(label, count, target) {
      var b = E('button', 'pill', label + (count ? ' <small>' + count + '</small>' : ''), chips);
      b.type = 'button'; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () { focus(target); });
      chipEls.push({ el: b, t: target });
    }
    chip('Whole world', D.linked.length, null);
    D.regions.map(function (r, i) { return { r: r, i: i }; }).filter(function (o) { return o.r.q; }).sort(function (a, b) { return b.r.q - a.r.q; }).forEach(function (o) { chip(o.r.n, o.r.q, { r: o.i }); });
    D.sites.map(function (s, i) { return { s: s, i: i }; }).filter(function (o) { return o.s.q; }).sort(function (a, b) { return b.s.q - a.s.q; }).forEach(function (o) { chip(o.s.n, o.s.q, { s: o.i }); });
    var same = function (a, b) { return (!a && !b) || (a && b && a.r === b.r && a.s === b.s); };
    function fill() {
      var rows = D.linked.filter(function (L) { return !current || L.l.some(function (l) { return (current.r !== undefined && l[0] === 'r' && l[1] === current.r) || (current.s !== undefined && l[0] === 's' && l[1] === current.s); }); });
      var html = '<table><thead><tr><th>Event</th><th>When, UTC</th><th class="hide-s">Where, as USGS locates it</th><th>Placed</th><th>Evidence</th></tr></thead><tbody>';
      rows.forEach(function (L) {
        var l = L.l[0], isR = l[0] === 'r';
        html += '<tr data-id="' + L.id + '"><td class="m">M' + L.m.toFixed(1) + '</td><td class="d"><span>' + L.t.slice(0, 10) + '</span> <span>' + L.t.slice(11, 16) + '</span></td><td class="hide-s">' + L.p + '</td><td class="p">' + (isR ? 'in-region · ' + D.regions[l[1]].n : 'near-site · ' + D.sites[l[1]].n + ' <small>(' + l[2] + ' km)</small>') + '</td><td class="w">' + (isR ? 'inside-box 0.60' : 'within-radius 0.80') + '</td></tr>';
      });
      ledger.innerHTML = html + '</tbody></table>';
      Array.prototype.forEach.call(ledger.querySelectorAll('tbody tr'), function (tr) {
        tr.addEventListener('click', function () { var L = D.linked.filter(function (x) { return x.id === tr.getAttribute('data-id'); })[0]; focus(placeOf(L)); });
      });
    }
    function focus(target) {
      if (same(target, current) && target) target = null; // a second tap on the same place returns to the world
      current = target;
      chipEls.forEach(function (c) { c.el.setAttribute('aria-pressed', same(c.t, current) ? 'true' : 'false'); });
      D.regions.forEach(function (r, i) { r.el.classList.toggle('on', !!current && current.r === i); });
      if (!current) zoomTo([0, 0, W, HH]);
      else if (current.r !== undefined) { var b = D.regions[current.r].box, pad = Math.max(b[2], b[3]) * 0.6, w = Math.max(30, b[2] + pad * 2); zoomTo([b[0] + b[2] / 2 - w / 2, b[1] - pad, w, b[3] + pad * 2]); }
      else { var s = D.sites[current.s]; zoomTo([s.x - 21, s.y - 8, 42, 16]); }
      fill();
    }
    sizeMarks(); fill();
    chipEls[0].el.setAttribute('aria-pressed', 'true');
    var cap = document.getElementById('map-cap');
    if (cap) cap.innerHTML = '<b>' + D.quakes.length + ' earthquakes</b> of magnitude 4.5 and above from the public USGS feed, ' + shortDate(D.from) + ' to ' + shortDate(D.to) + ' ' + D.to.slice(0, 4) + ', run through the graph’s two placement rules. <b>' + D.linked.length + '</b> fall inside a tracked region or within ' + D.radiusKm + ' km of a tracked site and are linked to it. The other ' + (D.quakes.length - D.linked.length) + ' are events with no place link. Placement is a fact about location. On its own it is never presented as the cause of a price move.';
  }

  /* =====================================================================
     FIG. 3  Three dates. Day 0 is 30 November 2026; the event is the Amazon filing of the specimen.
     ===================================================================== */
  function time() {
    var svg = document.getElementById('time-svg');
    if (!svg) return;
    var X0 = 216, STEP = 76, cx = function (d) { return X0 + d * STEP; };
    var DAY = ['30 Nov', '1 Dec', '2 Dec', '3 Dec', '4 Dec', '5 Dec', '6 Dec', '7 Dec', '8 Dec'];
    var ROW = [72, 126, 180];
    for (var d = 0; d <= 8; d++) {
      S('path', { d: 'M' + (cx(d) - STEP / 2) + ' 36V214', stroke: 'rgba(125,146,157,.16)' }, svg);
      S('text', { x: cx(d), y: 236, 'text-anchor': 'middle' }, svg).textContent = DAY[d];
    }
    S('path', { d: 'M' + (cx(8) + STEP / 2) + ' 36V214', stroke: 'rgba(125,146,157,.16)' }, svg);
    S('path', { d: 'M' + (cx(0) - STEP / 2) + ' 214H' + (cx(8) + STEP / 2), stroke: '#7d929d', 'stroke-width': 1.4 }, svg);
    [['Happened', 'the event itself'], ['Made public', 'the filing date'], ['First seen', 'by our feed']].forEach(function (r, i) {
      S('text', { class: 'row', x: 20, y: ROW[i] + 1 }, svg).textContent = r[0];
      S('text', { class: 'rowsub', x: 20, y: ROW[i] + 16 }, svg).textContent = r[1];
      S('path', { d: 'M' + (cx(0) - STEP / 2) + ' ' + ROW[i] + 'H' + (cx(8) + STEP / 2), stroke: 'rgba(125,146,157,.22)', 'stroke-dasharray': '2 5' }, svg);
    });
    // The gap: happened, not yet knowable.
    var defs = S('defs', {}, svg), pat = S('pattern', { id: 'time-hatch', width: 7, height: 7, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
    S('rect', { width: 2.4, height: 7, fill: 'rgba(216,167,91,.5)' }, pat);
    S('rect', { x: cx(1), y: ROW[0] - 9, width: cx(4) - cx(1), height: 18, rx: 9, fill: 'url(#time-hatch)', stroke: 'rgba(216,167,91,.55)' }, svg);
    S('text', { x: (cx(1) + cx(4)) / 2 + 8, y: ROW[0] - 17, 'text-anchor': 'middle', fill: '#d8a75b' }, svg).textContent = 'happened, not yet knowable';
    // The story match window: two days either side of the disclosure day.
    S('rect', { x: cx(2) - STEP / 2, y: ROW[1] - 12, width: STEP * 5, height: 24, rx: 5, fill: 'rgba(143,211,206,.1)', stroke: 'rgba(143,211,206,.5)', 'stroke-dasharray': '4 3' }, svg);
    S('text', { x: cx(6) + STEP / 2 - 6, y: ROW[1] - 19, 'text-anchor': 'end', fill: '#8fd3ce' }, svg).textContent = 'a story from these days can be matched to it';
    S('circle', { cx: cx(1), cy: ROW[0], r: 7, fill: '#d8a75b' }, svg);
    S('circle', { cx: cx(1), cy: ROW[0], r: 12, fill: 'none', stroke: 'rgba(216,167,91,.4)', 'stroke-width': 2 }, svg);
    S('circle', { cx: cx(4), cy: ROW[1], r: 7, fill: '#8fd3ce' }, svg);
    S('circle', { cx: cx(4) + 12, cy: ROW[2], r: 7, fill: '#dfe8ec' }, svg);
    S('path', { d: 'M' + cx(4) + ' ' + (ROW[1] + 7) + 'L' + (cx(4) + 12) + ' ' + (ROW[2] - 7), stroke: '#7d929d' }, svg);
    // What the as-of reading cannot see.
    var veil = S('rect', { y: 36, height: 178, fill: 'rgba(12,20,28,.74)' }, svg);
    var line = S('path', { stroke: '#e6edf1', 'stroke-width': 1.6 }, svg);
    var knob = S('path', { fill: '#e6edf1' }, svg);
    var tag = S('text', { 'text-anchor': 'middle', fill: '#e6edf1', y: 26 }, svg);

    var range = document.getElementById('time-day'), out = document.getElementById('time-out'), say = document.getElementById('time-say');
    range.max = 8; range.value = 2;
    function set(v) {
      v = Number(v);
      var x = cx(v) + STEP / 2, end = cx(8) + STEP / 2;
      veil.setAttribute('x', x); veil.setAttribute('width', Math.max(0, end - x));
      line.setAttribute('d', 'M' + x + ' 32V214');
      knob.setAttribute('d', 'M' + (x - 6) + ' 30h12l-6 8z');
      tag.setAttribute('x', Math.max(cx(0), Math.min(end - 40, x))); tag.textContent = 'as of the end of ' + DAY[v];
      out.textContent = (v === 0 ? '30 November' : v + ' December') + ' 2026';
      var when = v === 0 ? '30 November' : v + ' December';
      if (v < 1) say.innerHTML = '<span class="st no">Not in the graph</span>As of ' + when + ' nothing has happened yet.';
      else if (v < 4) say.innerHTML = '<span class="st no">Not in the graph</span>As of ' + when + ' <b>the event has happened</b>, but it is not public and no feed has carried it. A reading of the graph as of this day does not include it, even though today’s graph files it under 1 December. This is the gap a single timestamp hides.';
      else say.innerHTML = '<span class="st yes">In the graph</span>As of ' + when + ' the filing is <b>public and recorded</b>. The graph shows the event under 1 December, the day it happened, and knows it became public on 4 December. ' + (v <= 6 ? 'A story first published today falls inside the matching window.' : 'The window for matching a story to it closed with 6 December.');
    }
    range.addEventListener('input', function () { set(range.value); });
    set(2);
  }

  /* =====================================================================
     FIG. 4  The weighing bench. Strengths, groups, the counted group and the floor are the products' own.
     ===================================================================== */
  function bench() {
    var list = document.getElementById('bench-list');
    if (!list) return;
    var FLOOR = 0.3;
    var GROUPS = [
      { id: 'identity', name: 'Identity', note: 'An exact identifier', kinds: [
        ['cik', 'The filing names the company by its SEC number', 1],
        ['ticker-history', 'The ticker named this company on the event’s date', 1],
        ['symbol', 'The instrument is the symbol the source printed', 1],
        ['ticker-history-before', 'The ticker named this company, but only from a later date', 0.7]] },
      { id: 'geometry', name: 'Geometry', note: 'A test on coordinates', kinds: [
        ['within-radius', 'Within 150 km of a tracked site', 0.8],
        ['inside-box', 'Inside a region’s bounding box', 0.6]] },
      { id: 'story-company', name: 'A story names the company', note: 'Readings of one story', kinds: [
        ['match-ticker-tag', 'The story’s ticker tag, resolved by code', 0.7],
        ['match-ticker-text', 'The story’s own words carry the ticker', 0.7],
        ['match-alias', 'The story uses a known name for the company', 0.6],
        ['match-stub-name', 'A verified company name is found in the story', 0.6]] },
      { id: 'story-place', name: 'A story names the place', note: 'Readings of one story', kinds: [
        ['match-gazetteer-place', 'The story’s own location lies in the event’s region', 0.5],
        ['match-gkg-place', 'A place named in the coverage lies in the region', 0.4]] },
      { id: 'story-count', name: 'Stories in common', note: 'Counted: 0.15 a story, up to 0.60', counted: true, per: 0.15, cap: 0.6 }
    ];
    var PRESETS = [
      { name: 'A filing names a company', on: ['cik'], say: 'A filing carries the company’s SEC number. One row of the strongest kind there is.' },
      { name: 'An earthquake in a region', on: ['inside-box'], say: 'The epicentre is inside a region’s box. A box is coarse, so the link is real but modest.' },
      { name: 'An earthquake near a site', on: ['within-radius'], say: 'The epicentre is within 150 km of a tracked site, a tighter test than a box.' },
      { name: 'A story about a company’s filing', on: ['match-ticker-tag', 'match-ticker-text', 'match-alias'], say: 'The story names the company three ways. They are three readings of one story, so they count once.' },
      { name: 'A story near a physical event', on: ['match-gazetteer-place', 'match-gkg-place'], say: 'Two readings of where the story is set. Only the stronger counts.' },
      { name: 'Two companies in the same stories', n: 2, say: 'Each distinct story that names both adds 0.15. Two stories reach the floor.' },
      { name: 'Clear the bench', on: [], say: '' }
    ];
    var state = {}, count = 0, rows = {}, note = '';
    GROUPS.forEach(function (g) {
      var box = E('div', 'grp', null, list);
      var h = E('div', 'grp-h', null, box); E('b', null, g.name, h); E('span', null, g.note, h);
      if (g.counted) {
        var r = E('div', 'ev', null, box);
        E('span', null, '', r);
        E('label', null, 'Distinct stories that name both<code>co-mention</code>', r);
        var st = E('div', 'stepper', null, r);
        var minus = E('button', null, '&minus;', st), n = E('span', null, '0', st), plus = E('button', null, '+', st);
        minus.type = plus.type = 'button'; minus.setAttribute('aria-label', 'One story fewer'); plus.setAttribute('aria-label', 'One story more');
        minus.addEventListener('click', function () { count = Math.max(0, count - 1); note = ''; render(); });
        plus.addEventListener('click', function () { count = Math.min(8, count + 1); note = ''; render(); });
        rows.__count = { row: r, n: n };
        return;
      }
      g.kinds.forEach(function (k) {
        var id = 'ev-' + k[0];
        var r = E('div', 'ev', null, box);
        var cb = E('input', null, null, r); cb.type = 'checkbox'; cb.id = id;
        E('label', null, k[1] + '<code>' + k[0] + '</code>', r).setAttribute('for', id);
        E('div', 'bar', '<i style="width:' + (k[2] * 100) + '%"></i>', r);
        E('span', 's', f2(k[2]), r);
        var wd = E('button', null, 'withdraw', r); wd.type = 'button';
        state[k[0]] = 0;
        cb.addEventListener('change', function () { state[k[0]] = cb.checked ? 1 : 0; note = ''; render(); });
        wd.addEventListener('click', function () { state[k[0]] = state[k[0]] === 1 ? 2 : 1; note = ''; render(); });
        rows[k[0]] = { row: r, cb: cb, wd: wd };
      });
    });
    var presets = document.getElementById('bench-presets');
    PRESETS.forEach(function (p) {
      var b = E('button', 'pill', p.name, presets); b.type = 'button';
      b.addEventListener('click', function () { for (var k in state) state[k] = 0; (p.on || []).forEach(function (k) { state[k] = 1; }); count = p.n || 0; note = p.say; render(); });
    });

    var thread = document.getElementById('bench-thread');
    var tLine = S('path', { d: 'M46 42H314', fill: 'none', 'stroke-linecap': 'round' }, thread);
    S('rect', { x: 33, y: 29, width: 26, height: 26, fill: '#d8a75b', transform: 'rotate(45 46 42)' }, thread);
    S('circle', { cx: 314, cy: 42, r: 15, fill: '#49a6a3' }, thread);
    var groupsEl = document.getElementById('bench-groups'), gRows = {};
    GROUPS.forEach(function (g) {
      var r = E('div', 'g', null, groupsEl);
      E('span', null, g.id, r); var bar = E('div', 'bar', '<i></i>', r); var b = E('b', null, '', r);
      gRows[g.id] = { r: r, i: bar.firstChild, b: b };
    });
    var nEl = document.getElementById('bench-n'), stEl = document.getElementById('bench-st'), work = document.getElementById('bench-work'), say = document.getElementById('bench-say');

    function render() {
      var parts = [], missed = 1, doubled = false, withdrawn = false;
      GROUPS.forEach(function (g) {
        var v = 0, live = 0;
        if (g.counted) { v = Math.min(g.cap, g.per * count); rows.__count.n.textContent = count; rows.__count.row.classList.toggle('on', count > 0); }
        else g.kinds.forEach(function (k) {
          var s = state[k[0]], r = rows[k[0]];
          r.row.classList.toggle('on', s === 1); r.row.classList.toggle('wd', s === 2);
          r.cb.checked = s > 0; r.wd.textContent = s === 2 ? 'restore' : 'withdraw';
          if (s === 1) { live += 1; v = Math.max(v, k[2]); }
          if (s === 2) withdrawn = true;
        });
        if (live > 1) doubled = true;
        gRows[g.id].i.style.width = (v * 100) + '%'; gRows[g.id].b.textContent = v ? f2(v) : '–'; gRows[g.id].r.classList.toggle('off', !v);
        if (v) { parts.push('(1 − ' + f2(v) + ')'); missed *= 1 - v; }
      });
      var w = Math.round((1 - missed) * 1e6) / 1e6;
      nEl.textContent = f2(w);
      var shown = w >= FLOOR;
      stEl.className = 'st ' + (w === 0 ? '' : shown ? 'yes' : 'no');
      stEl.textContent = w === 0 ? 'No live evidence' : shown ? 'Shown' : 'Kept, not shown';
      work.textContent = parts.length ? '1 − ' + parts.join(' × ') + ' = ' + f2(w) : 'no live evidence = 0.00';
      tLine.setAttribute('stroke', w === 0 ? '#344c58' : shown ? '#49a6a3' : '#7d929d');
      tLine.setAttribute('stroke-width', w === 0 ? 1.2 : 1.5 + 13 * w);
      tLine.setAttribute('stroke-dasharray', w === 0 ? '2 7' : shown ? '' : '7 7');
      var s = [];
      if (note) s.push(note);
      if (doubled && !note) s.push('Two kinds from one group are the same fact seen twice, so <b>only the stronger counts</b>.');
      if (parts.length > 1) s.push('<b>Independent groups combine.</b> Each one removes part of the doubt the others left.');
      if (withdrawn) s.push('A withdrawn row stays on record and <b>stops counting</b>.');
      if (count === 1 && parts.length === 1) s.push('One story in common gives 0.15, under the floor. The pair is kept and not shown.');
      if (count > 4) s.push('The count is capped at 0.60: four stories and forty weigh the same.');
      if (!s.length) s.push(w === 0 ? 'Tick a kind of evidence, or start from one of the real links above.' : shown ? 'Above the 0.30 floor, so pages may read this link.' : 'Under the 0.30 floor. The link is kept and no page reads it.');
      say.innerHTML = s.join(' ');
    }
    // Open on a case that shows the first law at once.
    state['match-ticker-tag'] = 1; state['match-ticker-text'] = 1; state['match-alias'] = 1; note = PRESETS[3].say;
    render();
  }

  function start() { [specimen, map, time, bench].forEach(function (f) { try { f(); } catch (err) { if (window.console) console.error(err); } }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
