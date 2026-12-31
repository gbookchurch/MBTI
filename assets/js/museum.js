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
  function dress(type) {
    stand($('profile-character-img'), type);
    const scene = $('profile-scene-img'); scene.src = stand(scene, type).src;
    const n = Math.max(1, Math.round(mbtiData[type].lay.percent));
    $('profile-hundred').innerHTML = '<svg viewBox="0 0 250 40">' + Array.from({ length: 100 }, (_, i) => `<circle cx="${Math.floor(i / 4) * 10 + 5}" cy="${i % 4 * 10 + 5}" r="3.6"${i < n ? ' class="on"' : ''}/>`).join('') + '</svg>';
    document.querySelectorAll('[data-relation]').forEach(card => {
      const [, t, name] = MBTI_PROFILE_MASTER[type][card.dataset.relation].match(/^(\w{4})\s+([^。]+)。/), img = card.querySelector('img');
      img.src = stand(img, t).src; card.href = '?type=' + t; card.dataset.to = t;
      card.querySelector('[data-relation-type]').textContent = t; card.querySelector('[data-relation-name]').textContent = name;
    });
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
