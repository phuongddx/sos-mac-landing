/* SOS Mac landing — behaviour. Sample data only. Every motion path is skipped under prefers-reduced-motion. */
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrow = matchMedia('(max-width: 900px)');
  const phone = matchMedia('(max-width: 560px)');

  /* ---------- glyphs ---------- */
  document.querySelectorAll('[data-glyph]').forEach(el => { if (G[el.dataset.glyph]) el.insertAdjacentHTML('afterbegin', G[el.dataset.glyph]); });

  /* ---------- app windows (same UI kit as the screenshots) ---------- */
  const card = (inner, style = '') => `<div class="card" style="${style}">${inner}</div>`;
  const t34 = (mod, glyph) => tile(mod, glyph, `" style="--c:${HUE[mod]};width:34px;height:34px;border-radius:9px`);

  const smartResults = (amount) => win({
    active: 'Smart Care', title: 'Smart Care', subtitle: 'Results',
    body: `
    <div class="eb" style="--c:${HUE.smartcare}"><i></i>Results</div>
    <div class="h1">Here’s what Smart Care found</div>
    <div class="sub">19 junk files · 6 duplicate sets</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:20px">
      ${card(`<div style="display:flex;align-items:center;gap:10px">${t34('junk', 'trash')}<b style="font-size:15px">Junk &amp; Cache</b><span style="flex:1"></span><span class="link" style="font-size:13px">Review…</span></div>
        <div class="num" style="font-size:40px;font-weight:600;margin-top:16px">2.7 GB</div>
        <div class="sub num">2.68 GB of 2.7 GB selected · 19 files in 3 locations</div>
        <div style="display:flex;gap:8px;margin-top:14px"><span class="chip ok">${G.check}17 safe selected</span><span class="chip warn">${G.warn}2 need a look</span></div>`)}
      ${card(`<div style="display:flex;align-items:center;gap:10px">${t34('dup', 'docs')}<b style="font-size:15px">Duplicate files</b><span style="flex:1"></span><span class="link" style="font-size:13px">Review…</span></div>
        <div class="num" style="font-size:40px;font-weight:600;margin-top:16px">6 sets</div>
        <div class="sub num">2.86 GB selected · 8 extra copies</div>
        <div style="display:flex;gap:8px;margin-top:14px"><span class="chip">${G.lock}Newest copy kept</span></div>`)}
    </div>
    ${card(`<div class="lbl" style="margin-bottom:12px">Health check</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px">
        <div><div class="sub" style="margin:0">Load average (1 min)</div><div class="num" style="font-size:24px;font-weight:600;margin-top:4px">2.41</div></div>
        <div><div class="sub" style="margin:0">Memory in use</div><div class="num" style="font-size:24px;font-weight:600;margin-top:4px">11.24 GB <span style="font-size:14px;color:var(--t2);font-weight:500">of 16 GB</span></div></div>
        <div><div class="sub" style="margin:0">Thermal state</div><div style="font-size:24px;font-weight:600;margin-top:4px;color:var(--ok)">Nominal</div></div>
      </div>`, 'margin-top:14px')}`,
    dock: cleanDock(`<span data-hero-total>${amount}</span>`),
  });

  // Generic progress view used only for the hero intro (no new features implied).
  const STEPS = ['Junk &amp; Cache', 'Duplicate files', 'Health check'];
  const smartScanning = () => win({
    active: 'Smart Care', title: 'Smart Care', subtitle: 'Scanning',
    body: `
    <div style="text-align:center;padding-top:24px">
      <div class="eb" style="--c:${HUE.smartcare};justify-content:center"><i></i>Smart Care</div>
      <div class="h1" style="margin-top:8px">Looking for junk and duplicates…</div>
      <div class="scan-ring" data-ring><b data-pct>0%</b></div>
      <div class="scan-list">${STEPS.map((s, i) => `<div data-step="${i}"><span style="width:18px;height:18px;color:var(--t3)">${G.check}</span>${s}<span class="st">Waiting</span></div>`).join('')}</div>
    </div>`,
  });

  const protection = win({
    active: 'Protection', title: 'Protection', subtitle: 'Results',
    right: `<span class="ico">${G.lock}</span>`,
    body: `
    <div class="banner">${G.info}<span><b>Known-signature scan</b> — Protection checks files against known malware signatures when you run a scan. It isn’t real-time antivirus.</span></div>
    <div class="eb" style="--c:${HUE.threat};margin-top:22px"><i></i>Results</div>
    <div class="h1">1 threat found</div>
    <div class="sub num">19,388 files checked in 6 locations. Nothing is selected for you.</div>
    <div style="display:grid;grid-template-columns:1.25fr 1fr;gap:14px;margin-top:20px">
      ${card(`<div style="display:flex;align-items:center;gap:10px">${t34('threat', 'warn')}<b style="font-size:15px">Known threats</b><span style="flex:1"></span><span class="chip bad">Known signature</span></div>
        <div class="num" style="font-size:44px;font-weight:600;margin-top:16px">1</div>
        <div style="display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--chip)"><span style="color:var(--t3);width:18px;height:18px">${G.file}</span><div><div style="font-weight:600">eicar_test.com</div><div class="path">in ~/Downloads · 68 bytes</div></div></div>`)}
      ${card(`<div style="display:flex;align-items:center;gap:10px">${t34('prot', 'shield')}<b style="font-size:15px">Already in quarantine</b></div>
        <div class="num" style="font-size:44px;font-weight:600;margin-top:16px">2</div>
        <div class="sub">Restorable at any time</div>
        <div class="sub" style="margin-top:14px"><span class="link" style="font-size:13px">Show Quarantine…</span></div>`)}
    </div>`,
    dock: `<div class="l"><span>Review the finding, then quarantine it</span></div><div class="big">Review</div><div class="r"></div>`,
  });

  const urow = (name, path, kind, size, icon = 'file') => `<div style="display:flex;align-items:center;gap:12px;padding:11px 14px;border-bottom:1px solid var(--line)">
    <span class="cb on">${G.check}</span><span style="width:20px;height:20px;color:${icon === 'folder' ? '#60A5FA' : 'var(--t3)'}">${G[icon]}</span>
    <div style="flex:1;min-width:0"><div style="font-weight:600;font-size:13.5px">${name}</div><div class="path" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${path}</div></div>
    ${kind ? `<span class="chip" style="height:22px">${kind}</span>` : ''}<span class="num" style="width:86px;text-align:right;color:${size === 'Folder' ? 'var(--t3)' : 'var(--t1)'};font-weight:${size === 'Folder' ? 400 : 600}">${size}</span></div>`;
  const uninstaller = win({
    active: 'Uninstaller', title: 'Uninstaller', subtitle: 'Review',
    left: `<span class="back">${G.chevL}Apps</span>`,
    bodyStyle: 'padding:0;display:flex',
    body: `
    <div style="width:230px;flex:none;border-right:1px solid var(--line);padding:26px 22px">
      <div style="width:84px;height:84px;border-radius:20px;display:grid;place-items:center;font-size:44px;font-weight:700;color:#3a1a05;background:linear-gradient(160deg,#FDBA74,#FB923C 55%,#EA580C);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 10px 24px rgba(251,146,60,.35)">E</div>
      <div style="font-size:19px;font-weight:700;margin-top:16px">Example IDE</div>
      <div class="sub">Version 16.4</div>
      <div class="lbl" style="margin-top:26px">Selected</div><div class="num" style="font-size:15px;font-weight:600;margin-top:4px">6 of 6 items</div>
      <div class="lbl" style="margin-top:18px">Size</div><div class="num" style="font-size:15px;font-weight:600;margin-top:4px">at least 11.82 GB</div>
    </div>
    <div style="flex:1;display:flex;flex-direction:column;min-width:0">
      <div style="padding:22px 24px 14px">
        <div class="h1" style="font-size:22px;margin:0">Example IDE · 6 items</div>
        <div class="sub">Everything is selected. Uncheck what you want to keep.</div>
      </div>
      <div style="margin:0 24px;border:1px solid var(--line);border-radius:12px;background:var(--card);overflow:hidden">
        ${urow('Example IDE.app', '/Applications/Example IDE.app', 'App', '11.82 GB')}
        ${urow('com.example.ide.plist', '~/Library/Preferences/com.example.ide.plist', '', '18 KB')}
        ${urow('Example IDE', '~/Library/Application Support/Example IDE', '', 'Folder', 'folder')}
        ${urow('com.example.ide', '~/Library/Caches/com.example.ide', '', 'Folder', 'folder')}
        ${urow('com.example.ide.savedState', '~/Library/Saved Application State/com.example.ide.savedState', '', 'Folder', 'folder')}
        <div style="margin-bottom:-1px">${urow('Example IDE.log', '~/Library/Logs/Example IDE.log', '', '412 KB')}</div>
      </div>
      <div style="flex:1"></div>
      <div style="display:flex;align-items:center;justify-content:flex-end;gap:16px;padding:16px 24px;border-top:1px solid var(--line)">
        <span class="sub num" style="margin:0"><b style="color:var(--t1)">6 items</b> · at least 11.82 GB selected</span>
        <span class="pill" style="background:#4F46E5;color:#fff;height:32px;padding:0 16px">Move to Trash…</span></div>
    </div>`,
  });

  const popover = `<div class="pop">
    <div class="hd">${tile('perf', 'gauge')}<div><b>SOS Mac</b><small>Updates every 2 seconds</small></div></div>
    <div class="m"><div class="r"><span>CPU</span><span>23%</span></div><div class="meter"><i style="width:23%"></i></div></div>
    <div class="m"><div class="r"><span>Memory</span><span>70%</span></div><small class="num">11.24 GB of 16 GB</small><div class="meter"><i style="width:70%"></i></div></div>
    <hr><div class="act hl"><span>Open SOS Mac</span><span>⌘O</span></div><div class="act"><span>Quit Widget</span><span>⌘Q</span></div></div>`;

  const metric = (label, value, sub, extra = '') => card(`<div class="lbl">${label}</div><div class="num" style="font-size:28px;font-weight:600;margin-top:8px">${value}</div><div class="sub" style="font-size:12.5px">${sub}</div>${extra}`, 'padding:16px');
  const perfWin = win({
    active: 'Performance', title: 'Performance', subtitle: 'Live',
    body: `<div style="display:grid;grid-template-columns:1fr 1.6fr 1fr;gap:12px">
      ${metric('CPU', '23%', 'Updates while this screen is open')}
      ${metric('Memory', '11.24 GB <span style="font-size:14px;color:var(--t2);font-weight:500">in use of 16 GB</span>', '')}
      ${metric('Thermal state', '<span style="color:var(--ok)">Nominal</span>', 'As reported by macOS')}
      ${metric('Load average', '2.41', '1 min')}
      ${metric('Swap used', '1.25 GB', 'Memory moved to disk')}
      ${metric('Architecture', 'Apple Silicon', 'arm64')}
    </div>
    <div class="lbl" style="margin:22px 0 10px">Maintenance</div>
    ${card(`<div style="display:flex;align-items:center;gap:14px"><div style="flex:1"><b>Free up RAM</b><div class="sub" style="font-size:12.5px;margin-top:2px">Asks macOS to release inactive memory.</div></div><span class="pill">Run</span></div>
      <div style="height:1px;background:var(--line);margin:14px 0"></div>
      <div style="display:flex;align-items:center;gap:14px"><div style="flex:1"><b>Flush DNS Cache</b><div class="sub" style="font-size:12.5px;margin-top:2px">Clears saved name lookups.</div></div><span class="pill">Run</span></div>`)}`,
  });
  const box = (html) => `<div class="win-box">${html}</div>`;
  const frames = {
    hero: document.querySelector('[data-ui="hero"]'),
    protection: document.querySelector('[data-ui="protection"]'),
    uninstaller: document.querySelector('[data-ui="uninstaller"]'),
  };
  const perfFrame = document.querySelector('[data-ui="perf"]');
  if (perfFrame) perfFrame.innerHTML = box(perfWin);
  if (frames.protection) frames.protection.innerHTML = box(protection);
  if (frames.uninstaller) frames.uninstaller.innerHTML = box(uninstaller);
  const pop = document.querySelector('[data-ui="popover"]');
  if (pop) pop.innerHTML = popover;
  Object.values(frames).forEach(f => f && f.classList.add('crop'));

  /* ---------- scale each 1200×760 window to its column ---------- */
  const fit = (f) => { const w = f.clientWidth; if (!w) return; const crop = f.classList.contains('crop'); f.style.setProperty('--s', (w / (crop && phone.matches ? 720 : crop && narrow.matches ? 968 : 1200)).toFixed(4)); };
  const ro = new ResizeObserver(es => es.forEach(e => fit(e.target)));
  [...Object.values(frames), perfFrame].forEach(f => f && ro.observe(f));
  [narrow, phone].forEach(m => m.addEventListener('change', () => Object.values(frames).forEach(f => f && fit(f))));

  /* ---------- hero: scan → count-up → results, once, under 6 s ---------- */
  const fmt = (v, d) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const tween = (ms, onT, done) => { const t0 = performance.now(); const step = (now) => { const p = Math.min(1, (now - t0) / ms); onT(1 - Math.pow(1 - p, 3)); p < 1 ? requestAnimationFrame(step) : done && done(); }; requestAnimationFrame(step); };

  if (frames.hero) {
    if (reduce) {
      frames.hero.innerHTML = box(smartResults('5.54 GB'));
    } else {
      frames.hero.innerHTML = box(smartScanning());
      const ring = frames.hero.querySelector('[data-ring]'), pct = frames.hero.querySelector('[data-pct]');
      const rows = [...frames.hero.querySelectorAll('[data-step]')];
      setTimeout(() => tween(2200, (k) => {
        const p = Math.round(k * 100);
        ring.style.setProperty('--p', p); pct.textContent = p + '%';
        rows.forEach((r, i) => {
          const lo = i / rows.length, hi = (i + 1) / rows.length, st = r.querySelector('.st');
          if (k >= hi) { r.classList.add('done'); st.textContent = 'Done'; } else if (k >= lo) st.textContent = 'Scanning…';
        });
      }, () => setTimeout(() => {
        frames.hero.innerHTML = box(smartResults('0.00 GB'));
        fit(frames.hero);
        const out = frames.hero.querySelector('[data-hero-total]');
        tween(1100, (k) => { out.textContent = fmt(5.54 * k, 2) + ' GB'; });
      }, 350)), 900);
    }
  }

  /* ---------- once-on-view helpers ---------- */
  const once = (el, fn, threshold = 0.35) => {
    const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { io.disconnect(); fn(); } }), { threshold });
    io.observe(el);
  };

  // count-ups
  document.querySelectorAll('[data-count]').forEach(el => {
    if (reduce) return;
    const to = parseFloat(el.dataset.count), d = +(el.dataset.dec || 0);
    el.textContent = fmt(0, d);
    once(el, () => tween(1000, (k) => { el.textContent = fmt(to * k, d); }), 0.6);
  });

  // menu bar: the popover opens when the stage is in view (dealt moment)
  const stage = document.querySelector('.mb-stage');
  if (stage) { if (reduce) stage.classList.add('open'); else once(stage, () => setTimeout(() => stage.classList.add('open'), 300), 0.5); }

  /* ---------- mobile menu ---------- */
  const btn = document.querySelector('.menu-btn'), menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    const set = (open) => { btn.setAttribute('aria-expanded', String(open)); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); menu.hidden = !open; document.body.style.overflow = open ? 'hidden' : ''; };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { set(false); btn.focus(); } });
  }
})();
