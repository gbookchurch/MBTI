/* 分享圖：人物護照、牧養直覺紀錄（1080×1920）與點歌卡（1080×1350） */
(() => {
  const FONT = '"Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif';
  const INK = '#23211e', LIGHT = '#fffdf6', PAPER = '#fbfbf8', SOFT = '#5a544c', GOLD = '#d6b66a', CLAY = '#96432a', GREEN = '#2f5a49', NIGHT = '#24483a', GROUND = '#c0623c';
  const ROOM = {
    NT: { wall: NIGHT, ground: GOLD, text: LIGHT, mark: NIGHT },
    NF: { wall: GREEN, ground: GROUND, text: LIGHT, mark: GREEN },
    SJ: { wall: GOLD, ground: NIGHT, text: INK, mark: CLAY },
    SP: { wall: CLAY, ground: GOLD, text: LIGHT, mark: CLAY }
  };
  // 中文字型的彎撇號是全形寬，畫英文歌名時改用直撇號。
  const plain = s => String(s || '').replace(/[‘’]/g, "'");
  const image = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

  function board(w, h) {
    const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d');
    const font = (size, weight = 400) => { ctx.font = `${weight} ${size}px ${FONT}`; };
    const box = (x, y, bw, bh, color) => { ctx.fillStyle = color; ctx.fillRect(x, y, bw, bh); };
    const text = (s, x, y, size, weight, color, align = 'left') => { font(size, weight); ctx.fillStyle = color; ctx.textAlign = align; ctx.fillText(plain(s), x, y); ctx.textAlign = 'left'; };
    const wrap = (s, size, weight, max) => {
      font(size, weight);
      const lines = []; let line = '';
      for (const part of plain(s).match(/[A-Za-z0-9'&.\-()+]+|\s+|./gu) || []) {
        // 句尾標點跟著上一行，不放到行首
        if (line && ctx.measureText(line + part).width > max && !/^[，。、；：？！」』》）]$/.test(part)) { lines.push(line.trimEnd()); line = part.trimStart(); } else line += part;
      }
      if (line.trim()) lines.push(line);
      if (lines.length > 1 && [...lines.at(-1)].length <= 2) {
        const all = [...lines.at(-2)]; if (!/[A-Za-z]/.test(all.slice(-2).join(''))) { lines[lines.length - 1] = all.splice(-2).join('') + lines.at(-1); lines[lines.length - 2] = all.join(''); }
      }
      return lines;
    };
    const block = (lines, x, y, size, weight, color, lead) => { lines.forEach((l, i) => text(l, x, y + i * lead, size, weight, color)); return y + lines.length * lead; };
    const stand = async (src, cx, feet, maxW, maxH) => {
      if (!src) return;
      try { const i = await image(src), r = Math.min(maxW / i.width, maxH / i.height); ctx.drawImage(i, cx - i.width * r / 2, feet - i.height * r, i.width * r, i.height * r); } catch (err) { /* 圖片讀不到時仍輸出文字 */ }
    };
    const done = () => new Promise((ok, no) => canvas.toBlob(b => b ? ok(b) : no(new Error('image')), 'image/png'));
    return { ctx, font, box, text, wrap, block, stand, done };
  }

  async function passport(type, { profile, art, group, stamp }) {
    const b = board(1080, 1920), { ctx } = b, room = ROOM[group] || ROOM.NT, X = 72;
    b.box(0, 0, 1080, 1100, room.wall); b.box(0, 940, 1080, 160, room.ground); b.box(0, 1100, 1080, 820, PAPER);
    b.text('教會 MBTI 圖鑑', X, 112, 36, 700, room.text); b.text('人物護照', 1008, 112, 36, 700, room.text, 'right');
    b.text(type, X - 8, 330, 210, 900, room.text);
    const long = [...profile.character].length > 5;
    b.text(profile.character, X, 444, long ? 72 : 88, 900, room.text);
    b.text(profile.title, X, 516, 42, 500, room.text);
    await b.stand(art, 724, 1040, 640, 700);

    // 職人章
    ctx.save(); ctx.translate(890, 1254); ctx.rotate(-.12); ctx.strokeStyle = room.mark; ctx.globalAlpha = .9;
    ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, 122, 0, 7); ctx.stroke();
    ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 107, 0, 7); ctx.stroke();
    b.text(stamp, 0, 6, 36, 900, room.mark, 'center'); b.text(type, 0, 52, 32, 700, room.mark, 'center'); b.text('教會小本本', 0, -46, 24, 700, room.mark, 'center');
    ctx.restore();

    let y = b.block(b.wrap(profile.tags, 46, 900, 640), X, 1200, 46, 900, INK, 60);
    const traits = String(profile.strengths || '').split(/[；。]/).map(s => s.trim()).filter(Boolean).slice(0, 2).join('，') + '。';
    y = b.block(b.wrap(traits, 32, 400, 640).slice(0, 3), X, y + 8, 32, 400, INK, 48);
    b.block(b.wrap(profile.intro, 36, 400, 936).slice(0, 4), X, Math.max(y + 34, 1430), 36, 400, SOFT, 54);

    [['信仰狂熱', profile.faith], ['EQ', profile.eq], ['孤獨指數', profile.lonely]].forEach(([name, value], i) => {
      const x = X + i * 324, w = 288, n = Math.max(0, Math.min(10, parseFloat(value) || 0));
      b.text(name, x, 1664, 30, 500, INK); b.text(`${n}/10`, x + w, 1664, 30, 700, INK, 'right');
      b.box(x, 1682, w, 16, '#e3e3dc'); b.box(x, 1682, w * n / 10, 16, room.mark);
    });
    b.text(`推薦你讀 ${profile.book}`, X, 1788, 38, 700, INK);
    b.text('gbookchurch.github.io/MBTI', X, 1850, 28, 400, SOFT);
    return b.done();
  }

  async function song(type, d, art) {
    const b = board(1080, 1350), { ctx } = b, X = 64, T = 520, max = 496;
    b.box(0, 0, 1080, 1350, CLAY); b.box(0, 1040, 1080, 310, GOLD);
    // 唱片
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(880, 150, 300, 0, 7); ctx.fill();
    ctx.strokeStyle = '#46413b'; ctx.lineWidth = 3; for (let r = 130; r < 290; r += 26) { ctx.beginPath(); ctx.arc(880, 150, r, 0, 7); ctx.stroke(); }
    ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(880, 150, 98, 0, 7); ctx.fill(); ctx.fillStyle = CLAY; ctx.beginPath(); ctx.arc(880, 150, 14, 0, 7); ctx.fill();
    b.text('《教會小本本》點一首歌給', X - 14, 104, 34, 700, LIGHT); b.text(type, X - 6, 250, 150, 900, LIGHT);
    b.text(d.character, X, 340, 64, 900, LIGHT);
    await b.stand(art, 262, 1130, 420, 700);

    let size = 78, title;
    do { size -= 6; title = b.wrap(d.song, size, 900, max); } while (size > 48 && title.length > 3);
    const artist = b.wrap(d.artist, 36, 500, max).slice(0, 2), line = b.wrap(d.tagline, 38, 700, max).slice(0, 4), lead = size * 1.16;
    let y = 990 - (title.length * lead + artist.length * 48 + 44 + line.length * 56) + size;
    y = b.block(title, T, y, size, 900, LIGHT, lead); y = b.block(artist, T, y - size + 44, 36, 500, LIGHT, 48);
    b.block(line, T, y + 44, 38, 700, '#f3e7c8', 56);
    b.text('你的那首是哪一首？', T, 1180, 44, 900, INK); b.text('教會 MBTI 圖鑑，16 型各有一首歌', T, 1232, 31, 500, INK); b.text('gbookchurch.github.io/MBTI', T, 1278, 28, 400, INK);
    return b.done();
  }
  // rows：{ tab, desc, signal, instinct, role, character, art }
  async function pastor(rows) {
    const b = board(1080, 1920), X = 72, T = 292, max = 716, H = 268, top = 312;
    const bands = [[NIGHT, LIGHT], [GOLD, INK], [GREEN, LIGHT], ['#f3e7c8', INK], [CLAY, LIGHT]];
    b.box(0, 0, 1080, 1920, PAPER);
    b.text('教會 MBTI 圖鑑', X, 92, 34, 700, INK); b.text('人物小劇場', 1008, 92, 34, 700, INK, 'right');
    b.text('我的牧養直覺紀錄', X - 4, 202, 92, 900, INK);
    b.text('遇到五個不同的狀況，我第一個想到什麼？', X, 264, 34, 400, SOFT);
    for (const [i, r] of rows.entries()) {
      const y = top + i * H, [wall, ink] = bands[i];
      b.box(0, y, 1080, H, wall);
      await b.stand(r.art, 160, y + 214, 200, 192); b.text(r.character, 160, y + 250, 26, 700, ink, 'center');
      b.text(r.tab, T, y + 60, 42, 900, ink); b.text(r.signal.replace(/x/gi, '●'), 1008, y + 60, 38, 900, ink, 'right');
      let size = 40, lines;
      do { size -= 2; lines = b.wrap(r.desc, size, 400, max); } while (lines.length > 2 && size > 26);
      b.block(lines, T, y + 112, size, 400, ink, 45);
      b.text(`先想到：${r.instinct}`, T, y + 226, 32, 700, ink); b.text(r.role, 1008, y + 226, 28, 500, ink, 'right');
    }
    b.text('五題選起來不像同一種人，也很正常。', X, 1728, 40, 900, INK);
    b.text('這五題看的是你第一個想到什麼，不會把你歸成某一種牧者。', X, 1780, 30, 400, SOFT);
    b.text('● 是這一題看不出來的字母，人物是最接近的聖經人物。', X, 1822, 30, 400, SOFT);
    b.text('《教會小本本》 gbookchurch.github.io/MBTI', X - 14, 1872, 28, 400, SOFT);
    return b.done();
  }
  window.MZ_SHARE = { passport, song, pastor };
})();
