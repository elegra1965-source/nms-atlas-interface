/* NMSPets: rare pet search for ATLAS (2026-12). Data: Xenodex (xenodexnomanssky.fun) with the NMS Coordinate Exchange
   community, file of 2026-11-30, only pets with a valid portal address. Nothing is sent anywhere: the list is a static
   file on this site. Answers every question that asks for a rare pet by type and/or galaxy. */
const NMSPets = (function () {
  'use strict';
  let D = null, loading = null;
  const T = k => (window.NMS_T ? NMS_T(k) : k);
  const TV = (k, v) => (window.NMS_T ? NMS_T(k, v) : k.replace(/\{(\w+)\}/g, (m, x) => (v && v[x] != null ? v[x] : m)));
  const MAP = 'https://map.nomansskyhub.app/';
  // pet type names in every site language (same words as the Map's rare pets finder)
  const TL = {
    en: { Tropical: 'Tropical', Fire: 'Fire', Radioactive: 'Radioactive', Toxic: 'Toxic', Anomalous: 'Anomalous', Desert: 'Desert', Frost: 'Frost', Mechanical: 'Mechanical' },
    es: { Tropical: 'Tropical', Fire: 'Fuego', Radioactive: 'Radiactivo', Toxic: 'Tóxico', Anomalous: 'Anómalo', Desert: 'Desierto', Frost: 'Hielo', Mechanical: 'Mecánico' },
    de: { Tropical: 'Tropisch', Fire: 'Feuer', Radioactive: 'Radioaktiv', Toxic: 'Giftig', Anomalous: 'Anomal', Desert: 'Wüste', Frost: 'Frost', Mechanical: 'Mechanisch' },
    nl: { Tropical: 'Tropisch', Fire: 'Vuur', Radioactive: 'Radioactief', Toxic: 'Giftig', Anomalous: 'Anomaal', Desert: 'Woestijn', Frost: 'IJs', Mechanical: 'Mechanisch' },
    pl: { Tropical: 'Tropikalny', Fire: 'Ogień', Radioactive: 'Radioaktywny', Toxic: 'Toksyczny', Anomalous: 'Anomalny', Desert: 'Pustynny', Frost: 'Lodowy', Mechanical: 'Mechaniczny' },
    fr: { Tropical: 'Tropical', Fire: 'Feu', Radioactive: 'Radioactif', Toxic: 'Toxique', Anomalous: 'Anormal', Desert: 'Désert', Frost: 'Givre', Mechanical: 'Mécanique' },
    'pt-BR': { Tropical: 'Tropical', Fire: 'Fogo', Radioactive: 'Radioativo', Toxic: 'Tóxico', Anomalous: 'Anômalo', Desert: 'Deserto', Frost: 'Gelo', Mechanical: 'Mecânico' },
    it: { Tropical: 'Tropicale', Fire: 'Fuoco', Radioactive: 'Radioattivo', Toxic: 'Tossico', Anomalous: 'Anomalo', Desert: 'Deserto', Frost: 'Gelo', Mechanical: 'Meccanico' }
  };
  const lang = () => (window.NMS_LANG ? NMS_LANG() : 'en');
  const typeName = t => (TL[lang()] || TL.en)[t] || t;
  const PET = /\bpets?\b|mascota|haustier|huisdier|zwierzak|zwierzę|familier|familiar|animali rari|animale raro|xenodex/;
  const ASK = /\brare\b|\bsss\b|\bwhere\b|\bfind\b|\bsearch\b|\baddress\b|\blocat|raro|rara|dónde|donde|encontrar|buscar|seltene?|\bwo\b|finden|suchen|zeldzaam|waar|vinden|zoeken|rzadk|gdzie|znaleźć|szukaj|rares?\b|\boù\b|trouver|chercher|onde\b|achar|encontrar|procurar|dove\b|trovare|cercare|raro/;
  const rx = (w, tail) => new RegExp('(?<![\\p{L}])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + (tail ? '' : '(?![\\p{L}])'), 'u');

  function load() {
    if (D || loading) return loading || Promise.resolve(D);
    loading = fetch('assets/nms-pets.json').then(r => r.json()).then(j => { D = j; return D; }).catch(() => { loading = null; return null; });
    return loading;
  }

  function parse(q) {
    const t = ' ' + q.toLowerCase() + ' ';
    if (!D || !PET.test(t)) return null;
    let type = null, gal = null;
    D.t.forEach((ty, i) => {
      if (type != null) return;
      Object.keys(TL).forEach(l => { const w = TL[l][ty].toLowerCase(); if (type == null && rx(w, w.length >= 4).test(t)) type = i; });
    });
    const gs = Object.keys(D.g).map(k => [+k, D.g[k]]).sort((a, b) => b[1].length - a[1].length);
    for (const [i, n] of gs) {
      const nm = n.toLowerCase(), first = nm.split(' ')[0];
      if (rx(nm).test(t) || (/dimension/.test(nm) && rx(first).test(t))) { gal = i; break; }
    }
    if (type == null && gal == null && !ASK.test(t)) return null; // "how do I feed my pet" is not a search
    return { type, gal };
  }

  function answer(q) {
    const s = parse(q);
    if (!s) return null;
    const items = D.p.filter(p => (s.type == null || p[2] === s.type) && (s.gal == null || p[3] === s.gal));
    const v = { n: items.length, k: Math.min(3, items.length) };
    const ty = s.type != null ? typeName(D.t[s.type]) : '', gx = s.gal != null ? D.g[s.gal] : '';
    let text;
    if (!items.length) text = T('The archive holds no registered pets for that search, Traveller. Try another type or galaxy.');
    else if (ty && gx) text = TV('Traveller, the archive holds {n} registered {type} pets in {galaxy}. Here are the first {k}. Dial the glyphs in your portal, or let me take you to the map.', Object.assign(v, { type: ty, galaxy: gx }));
    else if (ty) text = TV('Traveller, the archive holds {n} registered {type} pets across all galaxies. Here are the first {k}. Dial the glyphs in your portal, or let me take you to the map.', Object.assign(v, { type: ty }));
    else if (gx) text = TV('Traveller, the archive holds {n} registered pets in {galaxy}. Here are the first {k}. Dial the glyphs in your portal, or let me take you to the map.', Object.assign(v, { galaxy: gx }));
    else text = TV('Traveller, the archive holds {n} registered pets across all galaxies. Here are the first {k}. Dial the glyphs in your portal, or let me take you to the map.', v);
    return { text, items };
  }

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  function card(p) {
    const planet = p[5] || TV('Planet {n}', { n: parseInt(p[4].charAt(0), 16) });
    const gl = p[4].split('').map((c, i) => '<img src="assets/glyphs/g-' + c + '.webp" alt="' + esc(TV('Portal glyph {n}', { n: i + 1 })) + '" loading="lazy">').join('');
    return '<div class="pet-card"><div class="pet-nm">' + esc(p[1] || TV('Unnamed · {type}', { type: typeName(D.t[p[2]]) })) + '</div>' +
      '<div class="pet-sub">' + esc(typeName(D.t[p[2]])) + ' · ' + esc(D.g[p[3]]) + ' · ' + esc(planet) + '</div>' +
      '<div class="pet-gl">' + gl + '</div><div class="pet-hex">' + p[4] + '</div>' +
      '<div class="pet-acts"><a class="pet-b" data-ev="pets/show-on-map" href="' + MAP + '?arrival=1&amp;addr=' + p[4] + '&amp;galaxy=' + p[3] + '&amp;enter=1" target="_blank" rel="noopener">' + esc(T('Show on map')) + '</a>' +
      '<a class="pet-b" data-ev="pets/xenodex-card" href="https://xenodexnomanssky.fun/?tab=pets&amp;id=' + p[0] + '" target="_blank" rel="noopener">' + esc(T('Xenodex card')) + '</a></div></div>';
  }

  function show(items, body) {
    let shown = 0;
    const draw = n => {
      shown = Math.min(items.length, shown + n);
      body.innerHTML = items.slice(0, shown).map(card).join('') +
        (shown < items.length ? '<button type="button" class="pet-more" id="pet-more">' + esc(TV('Show {n} more', { n: Math.min(5, items.length - shown) })) + '</button>' : '') +
        '<p class="key-note">' + esc(T('Pet data: Xenodex, with the NMS Coordinate Exchange community')) + ' · ' + esc(D.v) + '. ' +
        esc(T('Names can be wrong. The map opens on the pet\'s planet. Links open in a new tab.')) + '</p>';
      const b = body.querySelector('#pet-more');
      if (b) b.addEventListener('click', () => draw(5));
    };
    draw(3);
  }

  // pets on any planet of a system: same address apart from the first (planet) digit, same galaxy
  function forSystem(hex, gal) {
    if (!D || !hex || hex.length !== 12) return [];
    const k = hex.slice(1).toUpperCase();
    return D.p.filter(p => p[4].slice(1).toUpperCase() === k && Number(p[3]) === Number(gal));
  }

  // a random listed system for the System Scan (about 1 scan in 6): one pet at random, its address + galaxy
  function randomWorld() {
    if (!D || !D.p.length) return null;
    const p = D.p[Math.floor(Math.random() * D.p.length)];
    return { hex: p[4], gal: Number(p[3]), galaxy: D.g[p[3]] || '' };
  }

  return { load, answer, show, forSystem, randomWorld, ready: () => !!D };
})();
