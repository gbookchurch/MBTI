/* 分享圖：人物護照（1080×1920） */
(() => {
  const FONT = '"Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif';
  const INK = '#23211e', LIGHT = '#fffdf6', PAPER = '#fbfbf8', SOFT = '#5a544c', GOLD = '#edc96e';
  const ROOM = {
    NT: { wall: ['#1f4034', '#4d7a64'], text: LIGHT, mark: '#4d7a64' },
    NF: { wall: ['#456f58', '#9ab598'], text: LIGHT, mark: '#7c9a7d' },
    SJ: { wall: [GOLD, '#f8e6b4'], text: INK, mark: '#e9a04f' },
    SP: { wall: ['#c9553a', '#e9a04f'], text: LIGHT, mark: '#dc684c' }
  };
  // 中文字型的彎撇號是全形寬，畫英文時改用直撇號。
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

  async function passport(type, { profile, art, group }) {
    const b = board(1080, 1920), room = ROOM[group] || ROOM.NT, X = 72;
    const wall = b.ctx.createLinearGradient(0, 420, 0, 1100); room.wall.forEach((v, i) => wall.addColorStop(i, v));
    b.box(0, 0, 1080, 1100, wall); b.box(0, 1100, 1080, 820, PAPER);
    b.text('教會 MBTI 圖鑑', X, 112, 36, 700, room.text); b.text('人物護照', 1008, 112, 36, 700, room.text, 'right');
    b.text(type, X - 8, 330, 210, 900, room.text);
    const long = [...profile.character].length > 5;
    b.text(profile.character, X, 444, long ? 72 : 88, 900, room.text);
    b.text(profile.title, X, 516, 42, 500, room.text);
    await b.stand(art, 724, 1108, 700, 760);

    // 文字整塊放在圖與指數之間的正中
    const tags = b.wrap(profile.tags, 58, 900, 936), intro = b.wrap(profile.intro, 38, 400, 936).slice(0, 4);
    const traits = b.wrap(String(profile.strengths || '').split(/[；。]/).map(s => s.trim()).filter(Boolean).slice(0, 2).join('，') + '。', 36, 400, 936).slice(0, 2);
    let y = 1100 + (512 - tags.length * 74 - traits.length * 54 - 36 - intro.length * 58) / 2 + 58;
    y = b.block(tags, X, y, 58, 900, INK, 74);
    y = b.block(traits, X, y - 4, 36, 400, INK, 54);
    b.block(intro, X, y + 36, 38, 400, SOFT, 58);

    [['信仰狂熱', profile.faith], ['EQ', profile.eq], ['孤獨指數', profile.lonely]].forEach(([name, value], i) => {
      const x = X + i * 324, w = 288, n = Math.max(0, Math.min(10, parseFloat(value) || 0));
      b.text(name, x, 1664, 30, 500, INK); b.text(`${n}/10`, x + w, 1664, 30, 700, INK, 'right');
      b.box(x, 1682, w, 16, '#e3e3dc'); b.box(x, 1682, w * n / 10, 16, room.mark);
    });
    b.text(`推薦你讀 ${profile.book}`, X, 1788, 38, 700, INK);
    b.text('gbookchurch.github.io/MBTI', X, 1850, 28, 400, SOFT);
    return b.done();
  }

  window.MZ_SHARE = { passport };
})();
