/* 圖鑑館：首頁合照、章節導覽、分享落地、信件預覽、排行榜差距 */
(() => {
  const $ = id => document.getElementById(id);
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = (el, block = 'start') => el && el.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block });
  const toggleOf = id => document.querySelector(`[data-drawer-toggle="${id}"]`);
  const openRoom = id => { if ($(id).classList.contains('is-collapsed')) toggleOf(id).click(); };

  // 展開時入口會移到章節底部，焦點要跟著內容走。
  document.querySelectorAll('.interactive-drawer').forEach(room => {
    const btn = toggleOf(room.id), title = room.querySelector('.section-title');
    if (title) title.tabIndex = -1;
    btn?.addEventListener('click', () => {
      const open = !room.classList.contains('is-collapsed');
      requestAnimationFrame(() => (open ? title : btn)?.focus({ preventScroll: true }));
      if (!open) setTimeout(() => go(room), 0);
    });
  });

  function showType(type) {
    openRoom('mbti-lookup');
    renderMbtiResult(type, { scrollResult: false });
    const name = document.querySelector('.profile-dossier-character');
    setTimeout(() => {
      go($('mbti-lookup-result'));
      if (name) { name.tabIndex = -1; name.focus({ preventScroll: true }); }
    }, 120);
  }
  document.querySelectorAll('[data-cast-type]').forEach(b => b.addEventListener('click', () => showType(b.dataset.castType)));

  // 信件預覽
  const letter = async type => {
    const box = $('mz-letter');
    try { await window.loadMbtiFeature?.('song'); } catch (err) { box.hidden = true; return; }
    if ($('mbti-lookup-result').dataset.currentType !== type) return;
    const song = window.MBTI_SONGS?.[type];
    if (!song?.letter) { box.hidden = true; return; }
    $('mz-letter-title').textContent = `給 ${type} 的一封信`;
    $('mz-letter-text').replaceChildren(...[song.letter.opener, song.letter.lead[0]].map(t => Object.assign(document.createElement('p'), { textContent: t })));
    box.hidden = false;
  };
  document.addEventListener('mbti:type', e => letter(e.detail.type));
  if ($('mbti-lookup-result').dataset.currentType) letter($('mbti-lookup-result').dataset.currentType);

  async function showSong(type, openLetter) {
    await window.loadMbtiFeature('song');
    openRoom('song-dedication-section');
    document.querySelector(`#song-picker [data-song-type="${type}"]`)?.click();
    if (openLetter) $('song-letter-details').open = true;
    setTimeout(() => { go($(openLetter ? 'song-card' : 'song-dedication-section')); $('song-series-title').focus({ preventScroll: true }); }, 120);
  }
  $('mz-letter-more').addEventListener('click', () => showSong($('mbti-lookup-result').dataset.currentType, true));

  // 只有參數、沒有錨點的連結：停在首頁，但說清楚這個連結帶來了什麼。
  const q = new URLSearchParams(location.search), box = $('mz-greet');
  const type = (q.get('type') || '').trim().toUpperCase(), songType = (q.get('song') || '').trim().toUpperCase();
  const nameOf = t => mbtiData[t]?.lay?.character;
  if (box && !location.hash && (nameOf(type) || nameOf(songType))) {
    const add = (label, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.addEventListener('click', fn); box.append(b); };
    const p = document.createElement('p'); p.textContent = '這個連結帶你來看'; box.append(p);
    if (nameOf(type)) add(`${type} ${nameOf(type)}的檔案`, () => showType(type));
    if (nameOf(songType)) add(`${songType} ${nameOf(songType)}的歌`, () => showSong(songType));
    box.hidden = false;
  }
  if (nameOf(type)) document.querySelector(`[data-cast-type="${type}"]`)?.classList.add('is-linked');

  // 舊的分榜連結現在都在同一張排行榜裡
  if (/^#(lay|pastor)-ranking$/.test(location.hash)) { openRoom('ranking-compare'); setTimeout(() => $('ranking-compare').scrollIntoView({ block: 'start' }), 400); }

  // 牧養直覺紀錄的分享連結：打開小劇場，停在結果
  if (location.hash === '#pastor-instinct-record') (async () => {
    await window.loadMbtiFeature('theater');
    openRoom('temperament-section');
    setTimeout(() => {
      const rec = $('pastor-instinct-record');
      (rec.offsetHeight ? rec : $('temperament-section')).scrollIntoView({ block: 'start' });
      if (rec.offsetHeight) { rec.tabIndex = -1; rec.focus({ preventScroll: true }); }
    }, 400);
  })();

  // 章節導覽
  const links = [...document.querySelectorAll('.mz-nav a')], rooms = links.map(a => $(a.hash.slice(1)));
  const strip = document.querySelector('.mz-nav'); let now = -2, tick = false;
  const mark = () => {
    tick = false; let i = -1;
    rooms.forEach((r, n) => { if (r.getBoundingClientRect().top < innerHeight * .4) i = n; });
    if (i === now) return; now = i;
    links.forEach((a, n) => n === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    const a = links[Math.max(i, 0)];
    strip.scrollTo({ left: a.offsetLeft - strip.clientWidth / 2 + a.offsetWidth / 2, behavior: calm() ? 'auto' : 'smooth' });
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(mark); } }, { passive: true });
  addEventListener('resize', mark); mark();

  // 排行榜：長條與差距檢視，數字都取自頁面上的排行榜。
  const max = 20, pct = t => mbtiData[t];
  document.querySelectorAll('.rank-compare-cell').forEach(cell => {
    const t = cell.querySelector('.rank-compare-type').textContent.trim(), side = cell.classList.contains('rank-compare-cell-lay') ? 'lay' : 'pastor';
    const bar = document.createElement('span'); bar.className = 'mz-bar-track'; bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = `<i style="width:${pct(t)[side].percent / max * 100}%"></i>`; cell.append(bar);
  });
  const gap = $('mz-gap');
  if (gap) {
    const rows = MBTI_TYPES.map(t => { const l = pct(t).lay, p = pct(t).pastor; return { t, l, p, d: p.count / 1985 * 100 - l.count / 30112 * 100 }; }).sort((a, b) => Math.abs(b.d) - Math.abs(a.d));
    gap.innerHTML = `<p class="mz-key"><span class="is-lay">平信徒</span><span class="is-pastor">牧者</span>從差距最大排到最小，線的左端是 0%，右端是 20%</p>` + rows.map(({ t, l, p, d }) => {
      const a = l.percent / max * 100, b = p.percent / max * 100;
      return `<div class="mz-gap-row"><b>${t}<small>${l.character === p.character ? l.character : `${l.character}／${p.character}`}</small></b><div class="mz-gap-track" role="img" aria-label="${t}：平信徒 ${l.percent.toFixed(1)}%，牧者 ${p.percent.toFixed(1)}%"><u style="left:${Math.min(a, b)}%;width:${Math.abs(a - b)}%"></u><i class="is-lay" style="left:${a}%"></i><i class="is-pastor" style="left:${b}%"></i></div><span>${l.percent.toFixed(1)}%<em>${p.percent.toFixed(1)}%</em></span><strong>${Math.abs(d) < .05 ? '相同' : (d > 0 ? '牧者多 ' : '牧者少 ') + Math.abs(d).toFixed(1)}</strong></div>`;
    }).join('');
    document.querySelectorAll('[data-rank-view]').forEach(b => b.addEventListener('click', () => {
      const g = b.dataset.rankView === 'gap';
      document.querySelectorAll('[data-rank-view]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      gap.hidden = !g; document.querySelector('.rank-compare-shell').hidden = g;
    }));
  }
})();
