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

  // 人物檔案：首頁人物與檔案裡的選單是同一個選擇
  const room = $('mbti-lookup'), pick = $('mz-type'), casts = [...document.querySelectorAll('[data-cast-type]')];
  const nameOf = t => mbtiData[t]?.lay?.character;
  const sync = type => {
    room.dataset.type = type; pick.value = type;
    casts.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.castType === type)));
    const btn = toggleOf('mbti-lookup'); btn.dataset.closedLabel = `打開 ${type} 的檔案`;
    if (room.classList.contains('is-collapsed')) btn.textContent = btn.dataset.closedLabel;
  };
  const reveal = () => { if (room.classList.contains('is-collapsed')) { room.classList.remove('is-collapsed'); const b = toggleOf('mbti-lookup'); b.setAttribute('aria-expanded', 'true'); b.textContent = '收起檔案'; } };
  document.addEventListener('mbti:type', e => sync(e.detail.type));
  function showType(type, from) {
    renderMbtiResult(type); reveal();
    setTimeout(() => {
      if (from === pick) return;
      go($('mbti-lookup-result'));
      const name = document.querySelector('.profile-dossier-character'); name.tabIndex = -1; name.focus({ preventScroll: true });
    }, 60);
  }
  casts.forEach(b => b.addEventListener('click', () => showType(b.dataset.castType)));
  pick.addEventListener('change', () => { if (pick.value) showType(pick.value, pick); else pick.value = room.dataset.type || ''; });
  $('profile-see-others').addEventListener('click', () => {
    go($('top')); document.querySelector('.mz-cast-one[aria-pressed=true]')?.focus({ preventScroll: true });
  });

  // 分享連結帶了 type：檔案先打開。沒有錨點時停在首頁，並說清楚這個連結帶來了誰。
  const type = (new URLSearchParams(location.search).get('type') || '').trim().toUpperCase(), box = $('mz-greet');
  if (nameOf(type)) {
    sync(type); reveal();
    if (!location.hash) {
      const p = document.createElement('p'), b = document.createElement('button');
      p.textContent = '這個連結帶你來看'; b.type = 'button'; b.className = 'mz-btn'; b.textContent = `${type} ${nameOf(type)}的檔案`;
      b.addEventListener('click', () => showType(type)); box.append(p, b); box.hidden = false;
    }
  }

  // 舊的分榜連結現在都在同一張排行榜裡
  if (/^#(lay|pastor)-ranking$/.test(location.hash)) { openRoom('ranking-compare'); setTimeout(() => $('ranking-compare').scrollIntoView({ block: 'start' }), 400); }
  // 頁尾的資料說明連結：直接展開說明
  document.querySelector('a[href="#method-strip"]').addEventListener('click', () => { if ($('method-panel').hidden) $('method-toggle').click(); });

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
