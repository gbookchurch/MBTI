/* 圖鑑：人物入口、檔案選單、章節導覽、分享落地、排行榜差距 */
(() => {
  const $ = id => document.getElementById(id);
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = el => el && el.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
  const toggleOf = id => document.querySelector(`[data-drawer-toggle="${id}"]`);
  const openRoom = id => { if ($(id).classList.contains('is-collapsed')) toggleOf(id).click(); };

  // 展開時入口會移到章節底部，焦點要跟著內容走。
  document.querySelectorAll('.interactive-drawer').forEach(room => {
    const btn = toggleOf(room.id), title = room.querySelector('.section-title');
    title.tabIndex = -1;
    btn.addEventListener('click', () => {
      const open = !room.classList.contains('is-collapsed');
      requestAnimationFrame(() => (open ? title : btn).focus({ preventScroll: true }));
      if (!open) setTimeout(() => go(room), 0);
    });
  });

  // 人物檔案：點了首頁人物才展開，再點別人就直接換內容
  const file = $('mbti-lookup'), cast = $('characters'), casts = [...document.querySelectorAll('[data-cast-type]')];
  const has = t => casts.some(b => b.dataset.castType === t);
  const press = type => casts.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.castType === type)));
  const artOf = t => document.querySelector(`[data-cast-type="${t}"] img`);
  // 用首頁同一組比例，讓每個人在檔案裡也一樣高
  const stand = (img, t) => { const a = artOf(t); ['--k', '--x', '--y'].forEach(v => img.style.setProperty(v, a.style.getPropertyValue(v))); return a; };
  // 合得來與近代人物的四張圖：每張原圖留白不同，照人物實際範圍 [左, 上, 寬, 高, 圖片長寬比] 換算，讓四個看起來一樣大
  const DRAWN = {"abraham.webp":[0.212,0.066,0.6,0.906,0.75],"barnabas.webp":[0.169,0.042,0.744,0.948,0.75],"character-4064374254.webp":[0.05,0.028,0.9,0.962,0.75],"daniel.webp":[0.025,0.009,0.95,0.981,0.75],"david.webp":[0.212,0.014,0.644,0.972,0.75],"jacob.webp":[0.106,0.005,0.75,0.986,0.743],"john.webp":[0.05,0.052,0.938,0.939,0.75],"martha.webp":[0.181,0.052,0.637,0.883,0.75],"moses.webp":[0.225,0.052,0.675,0.887,0.75],"nehemiah.webp":[0.119,0.023,0.756,0.962,0.75],"paul.webp":[0.15,0.014,0.688,0.977,0.75],"peter.webp":[0.194,0.014,0.588,0.972,0.75],"ruth.webp":[0.188,0.075,0.619,0.911,0.75],"samaritan-woman.webp":[0.125,0.037,0.706,0.938,1.0],"samson.webp":[0.069,0.009,0.856,0.981,0.75],"thomas.webp":[0.181,0.028,0.606,0.958,0.75],"img-024f3c397dbc.webp":[0.231,0.106,0.537,0.819,1.0],"img-0bf6c84ceb8e.webp":[0.156,0.069,0.662,0.906,1.0],"img-1d29dcd593fe.webp":[0.175,0.094,0.656,0.838,1.0],"img-1e3dec652640.webp":[0.169,0.087,0.669,0.863,1.0],"img-257cfa19a751.webp":[0.181,0.138,0.662,0.825,1.0],"img-29fe5a58ad5a.webp":[0.2,0.044,0.581,0.912,1.0],"img-2b2e88c7ea23.webp":[0.163,0.056,0.694,0.919,1.0],"img-2b8bf317e619.webp":[0.144,0.037,0.694,0.919,1.0],"img-2d4bba9f29b4.webp":[0.094,0.062,0.775,0.912,1.0],"img-3cf97f45ecab.webp":[0.263,0.075,0.519,0.881,1.0],"img-4b6665c5775b.webp":[0.2,0.125,0.6,0.787,1.0],"img-4ff68b32385d.webp":[0.2,0.094,0.619,0.863,1.0],"img-588e1a52f1c4.webp":[0.25,0.087,0.5,0.787,1.0],"img-5948acf03c23.webp":[0.175,0.094,0.625,0.863,1.0],"img-60f239c066de.webp":[0.169,0.081,0.575,0.838,1.0],"img-709ceb198f94.webp":[0.025,0.014,0.95,0.972,0.567],"img-71cbb47b7028.webp":[0.2,0.069,0.613,0.906,1.0],"img-72b47716416a.webp":[0.219,0.094,0.562,0.863,1.0],"img-7bb5e0b53b03.webp":[0.181,0.069,0.613,0.906,1.0],"img-8822065d8030.webp":[0.163,0.044,0.706,0.919,1.0],"img-8e2268254461.webp":[0.125,0.087,0.75,0.875,1.0],"img-8f34e4e5ab16.webp":[0.181,0.062,0.613,0.894,1.0],"img-911da923d526.webp":[0.287,0.037,0.469,0.925,1.0],"img-af178a6b384b.webp":[0.2,0.087,0.594,0.881,1.0],"img-afa2ffa877e9.webp":[0.169,0.037,0.662,0.919,1.0],"img-bfafbd05d390.webp":[0.188,0.037,0.631,0.925,1.0],"img-c8e78cc288ae.webp":[0.163,0.131,0.7,0.819,1.0],"img-d407d5aa0efd.webp":[0.2,0.1,0.581,0.825,1.0],"img-dc4df8222efb.webp":[0.2,0.044,0.6,0.912,1.0],"img-e28545ee23ae.webp":[0.181,0.075,0.637,0.894,1.0],"img-e2bb8facadd3.webp":[0.25,0.1,0.5,0.825,1.0],"img-e906828bcee3.webp":[0.025,0.018,0.95,0.964,0.725],"img-ebdf65720064.webp":[0.131,0.062,0.644,0.887,1.0],"img-ec2dfaa37188.webp":[0.163,0.044,0.675,0.912,1.0],"img-efb7e96195b0.webp":[0.281,0.075,0.512,0.863,1.0],"img-f02085fb4bc2.webp":[0.15,0.094,0.7,0.863,1.0]};
  function even(img) {
    const d = DRAWN[(img.getAttribute('src') || '').split('/').pop()]; if (!d) return;
    const [l, t, w, h, ratio] = d, r = w * ratio / h, tall = 1.14;
    const high = Math.min(.82 / Math.sqrt(r), tall, 1 / r), wide = high * r / w;
    img.style.setProperty('--iw', wide.toFixed(3));
    img.style.setProperty('--il', ((1 - high * r) / 2 - l * wide).toFixed(3));
    img.style.setProperty('--it', ((tall - high) / 2 - t * wide / ratio).toFixed(3));
  }
  function dress(type) {
    stand($('profile-character-img'), type);
    const scene = $('profile-scene-img'); scene.src = stand(scene, type).src;
    const n = Math.max(1, Math.round(mbtiData[type].lay.percent));
    $('profile-hundred').innerHTML = '<svg viewBox="0 0 250 40">' + Array.from({ length: 100 }, (_, i) => `<circle cx="${Math.floor(i / 4) * 10 + 5}" cy="${i % 4 * 10 + 5}" r="3.6"${i < n ? ' class="on"' : ''}/>`).join('') + '</svg>';
    document.querySelectorAll('[data-relation]').forEach(card => {
      const [, t, name] = MBTI_PROFILE_MASTER[type][card.dataset.relation].match(/^(\w{4})\s+([^。]+)。/), img = card.querySelector('img');
      img.src = artOf(t).src; card.href = '?type=' + t; card.dataset.to = t;
      card.querySelector('[data-relation-type]').textContent = t; card.querySelector('[data-relation-name]').textContent = name;
    });
    document.querySelectorAll('.mz-relation-art img, .lookup-modern-art img').forEach(even);
  }
  document.addEventListener('mbti:type', e => { press(e.detail.type); dress(e.detail.type); });
  function openFile(type) {
    renderMbtiResult(type); file.hidden = false;
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    requestAnimationFrame(() => { go(file); $('profile-name').focus({ preventScroll: true }); });
  }
  function closeFile() {
    const one = document.querySelector('.mz-cast-one[aria-pressed=true]') || casts[0], url = new URL(location.href);
    file.hidden = true; press(''); document.title = '教會 MBTI 圖鑑｜超過 3 萬位基督徒最像哪位聖經人物？';
    $('mbti-result-announcer').textContent = '檔案已經關閉。';
    ['type', 'song', 'pastor'].forEach(n => url.searchParams.delete(n)); url.hash = '';
    history.replaceState(null, '', url.pathname + url.search);
    one.scrollIntoView({ block: 'center', behavior: 'auto' }); one.focus({ preventScroll: true });
  }
  casts.forEach(b => b.addEventListener('click', () => openFile(b.dataset.castType)));
  document.querySelectorAll('[data-relation]').forEach(a => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); openFile(a.dataset.to);
  }));
  document.querySelectorAll('[data-close-file]').forEach(b => b.addEventListener('click', closeFile));
  file.addEventListener('keydown', e => { if (e.key === 'Escape') closeFile(); });
  $('profile-see-others').addEventListener('click', () => { go(cast); document.querySelector('.mz-cast-one[aria-pressed=true]')?.focus({ preventScroll: true }); });

  // 分享連結：有 type 就打開那個人的檔案並停在那裡；沒有 type 的檔案連結停在人物選擇區
  const type = (new URLSearchParams(location.search).get('type') || '').trim().toUpperCase();
  const fileHash = () => /^#(mbti-profile|mbti-lookup)$/.test(location.hash);
  const other = location.hash && !fileHash() && (/^#(core-findings|ranking|faith-stats|enfj-case|final|final-cta|lay-ranking|pastor-ranking)$/.test(location.hash) || $(location.hash.slice(1)));
  if (has(type)) { press(type); dress(type); file.hidden = false; }
  const land = () => (file.hidden ? cast : file).scrollIntoView({ block: 'start' });
  if (fileHash() || (has(type) && !other)) { setTimeout(land, 60); addEventListener('load', () => setTimeout(land, 60), { once: true }); }
  addEventListener('hashchange', () => { if (fileHash()) land(); });

  // 舊的分榜連結現在都在同一張排行榜裡
  if (/^#(lay|pastor)-ranking$/.test(location.hash)) { openRoom('ranking-compare'); setTimeout(() => $('ranking-compare').scrollIntoView({ block: 'start' }), 400); }
  // 章節導覽
  const links = [...document.querySelectorAll('.mz-nav a')], rooms = links.map(a => $(a.hash.slice(1)));
  let now = -2, tick = false;
  const mark = () => {
    tick = false; let i = -1;
    rooms.forEach((r, n) => { if (r.getBoundingClientRect().top < 160) i = n; });
    if ($('again').getBoundingClientRect().top < 160) i = -1;
    if (i === now) return; now = i;
    links.forEach((a, n) => n === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(mark); } }, { passive: true });
  addEventListener('resize', mark); mark();

  // 排行榜：長條與差距檢視，數字都取自頁面上的排行榜。
  const max = 20;
  document.querySelectorAll('.rank-compare-cell').forEach(cell => {
    const t = cell.querySelector('.rank-compare-type').textContent.trim(), side = cell.classList.contains('rank-compare-cell-lay') ? 'lay' : 'pastor';
    const bar = document.createElement('span'); bar.className = 'mz-bar-track'; bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = `<i style="width:${mbtiData[t][side].percent / max * 100}%"></i>`; cell.append(bar);
  });
  const gap = $('mz-gap');
  const rows = MBTI_TYPES.map(t => { const l = mbtiData[t].lay, p = mbtiData[t].pastor; return { t, l, p, d: p.count / 1985 * 100 - l.count / 30112 * 100 }; }).sort((a, b) => Math.abs(b.d) - Math.abs(a.d));
  gap.innerHTML = `<p class="mz-key"><span class="is-lay">平信徒</span><span class="is-pastor">牧者</span><small>從差距最大排到最小。線的左端是 0%，右端是 20%。</small></p>` + rows.map(({ t, l, p, d }) => {
    const a = l.percent / max * 100, b = p.percent / max * 100;
    return `<div class="mz-gap-row"><b>${t}<small>${l.character === p.character ? l.character : `${l.character}／${p.character}`}</small></b><div class="mz-gap-track" role="img" aria-label="${t}：平信徒 ${l.percent.toFixed(1)}%，牧者 ${p.percent.toFixed(1)}%"><u style="left:${Math.min(a, b)}%;width:${Math.abs(a - b)}%"></u><i class="is-lay" style="left:${a}%"></i><i class="is-pastor" style="left:${b}%"></i></div><span>${l.percent.toFixed(1)}%<em>${p.percent.toFixed(1)}%</em></span><strong>${Math.abs(d) < .05 ? '相同' : (d > 0 ? '牧者多 ' : '牧者少 ') + Math.abs(d).toFixed(1)}</strong></div>`;
  }).join('');
  document.querySelectorAll('[data-rank-view]').forEach(b => b.addEventListener('click', () => {
    const g = b.dataset.rankView === 'gap';
    document.querySelectorAll('[data-rank-view]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    gap.hidden = !g; document.querySelector('.rank-compare-shell').hidden = g;
  }));
})();
