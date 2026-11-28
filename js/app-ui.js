/* SOS Mac UI kit: glyphs + window chrome, rebuilt from the Palette C app (sample data only). */
const S = (d, w = 1.8) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const F = (d) => `<svg viewBox="0 0 24 24" fill="currentColor">${d}</svg>`;
const G = {
  sparkles: F('<path d="M10 2.5c.6 3.9 2.6 5.9 6.5 6.5-3.9.6-5.9 2.6-6.5 6.5-.6-3.9-2.6-5.9-6.5-6.5 3.9-.6 5.9-2.6 6.5-6.5Z"/><path d="M18 13c.35 2.1 1.4 3.15 3.5 3.5-2.1.35-3.15 1.4-3.5 3.5-.35-2.1-1.4-3.15-3.5-3.5 2.1-.35 3.15-1.4 3.5-3.5Z"/>'),
  wand: S('<path d="m4 20 11-11"/><path d="m13 7 4 4"/><path d="M18 3v3M16.5 4.5h3M20 9v2M19 10h2M9 3v2M8 4h2"/>'),
  trash: S('<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/>'),
  docs: S('<rect x="8" y="3" width="11" height="14" rx="2"/><path d="M5 7v12a2 2 0 0 0 2 2h9"/>'),
  grid: F('<rect x="3" y="3" width="5" height="5" rx="1"/><rect x="9.5" y="3" width="5" height="5" rx="1"/><rect x="16" y="3" width="5" height="5" rx="1"/><rect x="3" y="9.5" width="5" height="5" rx="1"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><rect x="16" y="9.5" width="5" height="5" rx="1"/><rect x="3" y="16" width="5" height="5" rx="1"/><rect x="9.5" y="16" width="5" height="5" rx="1"/><rect x="16" y="16" width="5" height="5" rx="1"/>'),
  cloud: S('<path d="M7 18h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 10.1 4 4 0 0 0 7 18Z"/>'),
  box: S('<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v10h14V9"/><path d="M10 13h4"/>'),
  refresh: S('<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 3v5h5"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 21v-5h-5"/>'),
  gauge: S('<circle cx="12" cy="12" r="9"/><path d="m12 12 4-4"/><path d="M12 6v1M6 12h1M17 12h1M7.8 7.8l.7.7"/>'),
  shield: S('<path d="M12 3 5 6v6c0 4.4 3 7.9 7 9 4-1.1 7-4.6 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>'),
  sidebar: S('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M9 5v14"/>', 1.6),
  chevL: S('<path d="m15 18-6-6 6-6"/>', 2.2),
  chevR: S('<path d="m9 18 6-6-6-6"/>', 2.2),
  check: S('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 3),
  lock: S('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', 2),
  info: S('<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.5h.01"/>', 2),
  warn: S('<path d="M10.3 4.2 2.8 17.5A2 2 0 0 0 4.5 20.5h15a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z"/><path d="M12 10v4M12 17h.01"/>', 2),
  file: S('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5"/>', 1.6),
  folder: F('<path d="M3 7a2 2 0 0 1 2-2h4.2a2 2 0 0 1 1.4.6L12 7h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>'),
  wifi: S('<path d="M2.5 9a14 14 0 0 1 19 0"/><path d="M5.5 12.5a9.5 9.5 0 0 1 13 0"/><path d="M8.8 16a5 5 0 0 1 6.4 0"/><path d="M12 19.5h.01"/>', 2),
  battery: S('<rect x="2" y="7" width="18" height="10" rx="2.5"/><path d="M22 10.5v3"/><rect x="4" y="9" width="12" height="6" rx="1" fill="currentColor" stroke="none"/>', 1.5),
  search: S('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>', 2),
  trashSm: S('<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>', 1.8),
};

const NAV = [
  ['Dashboard', 'smartcare', 'sparkles'], ['Smart Care', 'smartcare', 'wand'],
  ['#Clean'], ['Junk & Cache', 'junk', 'trash'], ['Duplicate Finder', 'dup', 'docs'], ['Space Lens', 'lens', 'grid'], ['Cloud Cleanup', 'cloud', 'cloud'],
  ['#Manage'], ['Uninstaller', 'uninst', 'box'], ['Updater', 'upd', 'refresh'],
  ['#Speed'], ['Performance', 'perf', 'gauge'],
  ['#Protect'], ['Protection', 'prot', 'shield'],
];
const HUE = { smartcare: '#8B5CF6', junk: '#6366F1', dup: '#3B82F6', lens: '#E879F9', cloud: '#38BDF8', uninst: '#FB923C', upd: '#FBBF24', perf: '#2DD4BF', prot: '#22D3EE', threat: '#F87171' };
const WHITE_INK = new Set(['smartcare', 'junk', 'dup']);
const tile = (mod, glyph, extra = '') => `<span class="tile ${WHITE_INK.has(mod) ? '' : 'ink'} ${extra}" style="--c:${HUE[mod]}">${G[glyph]}</span>`;

function sidebar(active) {
  const items = NAV.map(n => n[0].startsWith('#')
    ? `<div class="grp">${n[0].slice(1)}</div>`
    : `<div class="it ${n[0] === active ? 'on' : ''}">${tile(n[1], n[2])}${n[0]}</div>`).join('');
  return `<aside class="side"><div class="top"><div class="lights"><i></i><i></i><i></i></div><div class="sbtn">${G.sidebar}</div></div>
  <nav class="nav">${items}</nav>
  <div class="disk"><div class="r"><span>Sample Disk</span><span class="num">34.27 GB free</span></div><div class="bar"><i></i></div><div class="s num">460.11 GB of 494.38 GB used</div></div></aside>`;
}

/* opts: active, title, subtitle, left (toolbar left html), right (toolbar right html), body, dock, light */
function win(o) {
  return `<div class="ui ${o.light ? 'light' : ''}">${sidebar(o.active)}
  <section class="main">
    <header class="tb">${o.left || ''}<div class="ttl"><b>${o.title}</b>${o.subtitle ? `<small>${o.subtitle}</small>` : ''}</div><span class="sp"></span>${o.right || ''}</header>
    <div class="body" style="${o.bodyStyle || ''}">${o.body}</div>
    ${o.dock ? `<footer class="dock">${o.dock}</footer>` : ''}
  </section></div>`;
}
const cleanDock = (sel, btn = 'Clean', review = 'Review Items…') =>
  `<div class="l"><span class="pill">${review}</span><span><b class="num">${sel}</b> selected</span></div><div class="big">${btn}</div><div class="r"><span class="link">Scan Again</span></div>`;
