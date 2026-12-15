/* =========================================================
   EngPlay – KHO TRÒ CHƠI (phần 1): Từ vựng & Nghe
   Mỗi trò gọi EP.registerGame({...play(api)}).
   API do bộ chạy (app.js) cung cấp:
     api.stage, api.topic, api.words, api.level
     api.progress(cur,total)  api.setStat(html)
     api.good(word,pts)  api.bad(word)  api.end({correct,total})
     api.after(ms,fn) api.every(ms,fn) api.on(el,ev,fn) api.raf(fn)
     api.speak(text,opts) api.flash(ok,text) api.alive() api.onKey=fn
   ========================================================= */
window.EP = window.EP || {};
EP.GAMES = [];
EP.registerGame = g => EP.GAMES.push(g);
EP.gameById = id => EP.GAMES.find(g => g.id === id);

EP.GAME_CATS = [
  { id: 'vocab', name: 'Từ vựng', icon: '📚' },
  { id: 'listen', name: 'Nghe & Nói', icon: '🎧' },
  { id: 'grammar', name: 'Ngữ pháp & Câu', icon: '✍️' },
  { id: 'arcade', name: 'Giải trí', icon: '🕹️' }
];

/* ---------- Thành phần dùng chung ---------- */
EP.hearts = (n, max) => '<span class="hud-chip">' + Array.from({ length: max }, (_, i) => EP.icon('heart', 15, i < n ? 'heart-on' : 'heart-off')).join('') + '</span>';
EP.speakerBtn = (cls = '') => `<button class="icon-btn speak ${cls}" title="Nghe phát âm" aria-label="Nghe phát âm">${EP.icon('volume', 18)}</button>`;

/** Trắc nghiệm nhiều lựa chọn */
EP.mcq = function (api, host, options, o = {}) {
  const { esc, h } = EP.u;
  const box = h(`<div class="choices ${o.cls || ''}"></div>`);
  let done = false;
  const btns = options.map((opt, i) => {
    const b = h(`<button class="choice"><span class="kbd">${i + 1}</span><span class="c-body">${opt.html}</span></button>`);
    b.addEventListener('click', () => choose(i));
    box.appendChild(b);
    return b;
  });
  function choose(i) {
    if (done || !api.alive()) return;
    done = true;
    const opt = options[i];
    btns.forEach(b => b.disabled = true);
    if (opt.correct) { btns[i].classList.add('ok'); api.good(o.word); }
    else {
      btns[i].classList.add('no');
      const ci = options.findIndex(x => x.correct);
      if (ci >= 0) btns[ci].classList.add('ok');
      api.bad(o.word);
    }
    o.onAnswer && o.onAnswer(opt.correct, opt);
  }
  api.onKey = e => { const n = parseInt(e.key, 10); if (n >= 1 && n <= options.length) choose(n - 1); };
  host.appendChild(box);
  return box;
};

/** Nút "Tiếp tục" */
EP.continueBtn = function (api, host, fn, label = 'Tiếp tục →') {
  const b = EP.u.h(`<button class="btn primary block mt">${label}</button>`);
  let used = false;
  const go = () => { if (used) return; used = true; fn(); };
  b.addEventListener('click', go);
  api.onKey = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
  host.appendChild(b);
  b.focus({ preventScroll: true });
  return b;
};

/* =========================================================
   1. ĐOÁN NGHĨA – Word Quiz
   ========================================================= */
EP.registerGame({
  id: 'quiz', name: 'Đoán nghĩa', en: 'Word Quiz', icon: '🧠', color: '#6366f1', cat: 'vocab',
  desc: 'Chọn nghĩa đúng của từ – Anh ⇄ Việt', premium: false,
  play(api) {
    const { esc } = EP.u;
    const qs = api.words.slice(0, 10);
    let i = 0;
    function next() {
      if (i >= qs.length) return api.end();
      api.progress(i, qs.length);
      const w = qs[i++];
      const en2vi = i % 2 === 1 ? Math.random() < 0.7 : Math.random() < 0.3;
      const ds = EP.u.distractors(w, api.topic.words, 3, en2vi ? 'vi' : 'en');
      const opts = EP.u.shuffle([w, ...ds]).map(x => ({ html: esc(en2vi ? x.vi : x.en), correct: x === w }));
      api.stage.innerHTML = `
        <div class="q-card pop-in">
          <div class="q-label">${en2vi ? 'Từ này nghĩa là gì?' : 'Chọn từ tiếng Anh đúng'}</div>
          <div class="q-emoji">${w.emoji}</div>
          ${en2vi ? `<div class="q-word">${esc(w.en)} ${EP.speakerBtn()}</div>` : `<div class="q-word vi">${esc(w.vi)}</div>`}
        </div>
        <div class="q-choices"></div>`;
      const sp = api.stage.querySelector('.speak');
      if (sp) sp.onclick = () => api.speak(w.en);
      if (en2vi) api.speak(w.en);
      EP.mcq(api, api.stage.querySelector('.q-choices'), opts, {
        word: w,
        onAnswer(ok) { if (!en2vi) api.speak(w.en); api.after(ok ? 850 : 1600, next); }
      });
    }
    next();
  }
});

/* =========================================================
   2. LẬT THẺ – Memory Match
   ========================================================= */
EP.registerGame({
  id: 'memory', name: 'Lật thẻ', en: 'Memory Match', icon: '🃏', color: '#ec4899', cat: 'vocab',
  desc: 'Lật thẻ tìm cặp hình – từ giống nhau', premium: false,
  play(api) {
    const { esc, h, shuffle } = EP.u;
    const N = Math.min(6, api.words.length);
    const ws = api.words.slice(0, N);
    const cards = shuffle(ws.flatMap(w => [{ w, kind: 'emoji' }, { w, kind: 'word' }]));
    let open = [], pairs = 0, misses = 0, lock = false, sec = 0;
    api.stage.innerHTML = `<div class="mem-grid"></div><p class="hint center">Lật 2 thẻ: một hình minh hoạ và một từ tương ứng</p>`;
    const grid = api.stage.querySelector('.mem-grid');
    const upd = () => api.setStat(`<span class="hud-chip">${EP.icon('clock', 14)} ${sec}s</span><span class="hud-chip">Sai ${misses}</span>`);
    api.every(1000, () => { sec++; upd(); });
    upd(); api.progress(0, N);
    cards.forEach(c => {
      const el = h(`<button class="mem-card"><div class="mem-inner"><div class="mem-front">❓</div><div class="mem-back ${c.kind}">${c.kind === 'emoji' ? c.w.emoji : esc(c.w.en)}</div></div></button>`);
      c.el = el;
      el.addEventListener('click', () => flip(c));
      grid.appendChild(el);
    });
    function flip(c) {
      if (lock || c.done || open.includes(c) || !api.alive()) return;
      EP.sfx.click();
      c.el.classList.add('flipped');
      if (c.kind === 'word') api.speak(c.w.en);
      open.push(c);
      if (open.length < 2) return;
      const [a, b] = open;
      if (a.w === b.w && a.kind !== b.kind) {
        a.done = b.done = true; pairs++;
        api.after(250, () => { a.el.classList.add('matched'); b.el.classList.add('matched'); api.good(a.w); api.progress(pairs, N); });
        open = [];
        if (pairs === N) api.after(900, () => api.end({ correct: N, total: N + Math.floor(misses / 2) }));
      } else {
        lock = true; misses++; upd();
        api.after(250, () => { EP.sfx.wrong(); a.el.classList.add('shake'); b.el.classList.add('shake'); });
        api.after(950, () => { a.el.classList.remove('flipped', 'shake'); b.el.classList.remove('flipped', 'shake'); open = []; lock = false; });
      }
    }
  }
});

/* =========================================================
   3. NGHE & CHỌN – Listening
   ========================================================= */
EP.registerGame({
  id: 'listen', name: 'Nghe & Chọn', en: 'Listen & Pick', icon: '🎧', color: '#0ea5e9', cat: 'listen',
  desc: 'Nghe phát âm và chọn hình đúng', premium: false,
  play(api) {
    const { esc } = EP.u;
    const qs = api.words.slice(0, 10);
    let i = 0;
    function next() {
      if (i >= qs.length) return api.end();
      api.progress(i, qs.length);
      const w = qs[i++];
      const ds = EP.u.distractors(w, api.topic.words, 3, 'emoji');
      const opts = EP.u.shuffle([w, ...ds]).map(x => ({ html: `<span class="big-emoji">${x.emoji}</span><span class="reveal">${esc(x.en)}</span>`, correct: x === w }));
      api.stage.innerHTML = `
        <div class="q-card pop-in">
          <div class="q-label">Nghe và chọn hình đúng</div>
          <div class="listen-btns">
            <button class="play-big" aria-label="Phát lại">${EP.icon('volume', 30)}</button>
            <button class="icon-btn slow" title="Đọc chậm">Chậm</button>
          </div>
        </div>
        <div class="q-choices"></div>`;
      const say = (rate) => { const b = api.stage.querySelector('.play-big'); b.classList.add('pulse'); api.speak(w.en, { rate, onend: () => b.classList.remove('pulse') }); };
      api.stage.querySelector('.play-big').onclick = () => say();
      api.stage.querySelector('.slow').onclick = () => say(0.5);
      api.after(300, () => say());
      EP.mcq(api, api.stage.querySelector('.q-choices'), opts, {
        cls: 'pics', word: w,
        onAnswer(ok) {
          api.stage.querySelector('.choices').classList.add('revealed');
          api.flash(ok, ok ? `${w.en} = ${w.vi}` : `Đáp án: ${w.en} (${w.vi})`);
          api.after(ok ? 1000 : 1800, next);
        }
      });
    }
    next();
  }
});

/* =========================================================
   4. NỐI CẶP – Match Pairs
   ========================================================= */
EP.registerGame({
  id: 'match', name: 'Nối cặp', en: 'Match Pairs', icon: '🔗', color: '#14b8a6', cat: 'vocab',
  desc: 'Nối từ tiếng Anh với nghĩa tiếng Việt', premium: false,
  play(api) {
    const { esc, h, shuffle } = EP.u;
    const all = api.words.slice(0, Math.min(10, api.words.length));
    const rounds = [all.slice(0, 5), all.slice(5, 10)].filter(r => r.length >= 2);
    let r = 0, matched = 0;
    function round() {
      if (r >= rounds.length) return api.end();
      const ws = rounds[r++];
      let sel = null, left = ws.length;
      api.stage.innerHTML = `<div class="q-label center">Chạm 1 từ bên trái rồi chọn nghĩa bên phải</div><div class="match-cols"><div class="mcol L"></div><div class="mcol R"></div></div>`;
      const L = api.stage.querySelector('.L'), R = api.stage.querySelector('.R');
      shuffle(ws).forEach(w => { const b = h(`<button class="mitem"><span>${w.emoji}</span> ${esc(w.en)}</button>`); b.w = w; b.side = 'L'; L.appendChild(b); });
      shuffle(ws).forEach(w => { const b = h(`<button class="mitem vi">${esc(w.vi)}</button>`); b.w = w; b.side = 'R'; R.appendChild(b); });
      api.stage.querySelectorAll('.mitem').forEach(b => b.addEventListener('click', () => tap(b)));
      function tap(b) {
        if (b.classList.contains('gone') || !api.alive()) return;
        if (b.side === 'L') api.speak(b.w.en);
        if (!sel || sel.side === b.side) { if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); EP.sfx.click(); return; }
        const a = sel; sel = null; a.classList.remove('sel');
        if (a.w === b.w) {
          a.classList.add('ok', 'gone'); b.classList.add('ok', 'gone'); api.good(a.w); matched++; left--;
          api.progress(matched, all.length);
          if (!left) api.after(700, round);
        } else {
          a.classList.add('no'); b.classList.add('no'); api.bad(a.side === 'L' ? a.w : b.w);
          api.after(500, () => { a.classList.remove('no'); b.classList.remove('no'); });
        }
      }
    }
    api.progress(0, all.length);
    round();
  }
});

/* =========================================================
   5. XẾP CHỮ – Word Scramble
   ========================================================= */
EP.registerGame({
  id: 'scramble', name: 'Xếp chữ', en: 'Word Scramble', icon: '🔤', color: '#f59e0b', cat: 'vocab',
  desc: 'Sắp xếp các chữ cái thành từ đúng', premium: false,
  play(api) {
    const { esc, h, shuffle } = EP.u;
    const qs = api.words.filter(w => EP.u.isWord(w) && w.en.length >= 3 && w.en.length <= 10).slice(0, 8);
    let i = 0;
    function next() {
      if (i >= qs.length) return api.end();
      api.progress(i, qs.length);
      const w = qs[i++];
      const letters = w.en.toUpperCase().split('');
      let mix = shuffle(letters.map((ch, k) => ({ ch, k })));
      if (mix.map(x => x.ch).join('') === letters.join('') && letters.length > 2) mix = mix.reverse();
      let filled = [], tries = 0, hints = 0;
      api.stage.innerHTML = `
        <div class="q-card pop-in"><div class="q-emoji">${w.emoji}</div><div class="q-word vi">${esc(w.vi)}</div></div>
        <div class="slots"></div><div class="tiles"></div>
        <div class="row-btns"><button class="btn ghost hint-btn">Gợi ý</button><button class="btn ghost clear-btn">Xoá</button></div>`;
      const slots = api.stage.querySelector('.slots'), tiles = api.stage.querySelector('.tiles');
      letters.forEach(() => slots.appendChild(h('<div class="slot"></div>')));
      const tileEls = mix.map(m => { const t = h(`<button class="tile">${m.ch}</button>`); t.m = m; t.onclick = () => put(t); tiles.appendChild(t); return t; });
      function render() {
        [...slots.children].forEach((s, k) => { s.textContent = filled[k] ? filled[k].m.ch : ''; s.classList.toggle('on', !!filled[k]); s.classList.toggle('locked', !!(filled[k] && filled[k].locked)); });
      }
      slots.addEventListener('click', e => {
        const idx = [...slots.children].indexOf(e.target);
        if (idx >= 0 && filled[idx] && !filled[idx].locked) { filled[idx].classList.remove('used'); filled.splice(idx, 1); render(); }
      });
      function put(t) {
        if (t.classList.contains('used') || filled.length >= letters.length) return;
        EP.sfx.click(); t.classList.add('used'); filled.push(t); render();
        if (filled.length === letters.length) check();
      }
      function check() {
        const word = filled.map(t => t.m.ch).join('');
        if (word === letters.join('')) {
          slots.classList.add('win'); api.speak(w.en); api.good(w, hints ? 5 : 10);
          api.after(1000, next);
        } else {
          tries++; slots.classList.add('shake'); EP.sfx.wrong();
          api.after(450, () => {
            slots.classList.remove('shake');
            if (tries >= 2) { api.bad(w); api.flash(false, `Đáp án: ${w.en.toUpperCase()}`); api.speak(w.en); api.after(1500, next); }
            else { filled.filter(t => !t.locked).forEach(t => t.classList.remove('used')); filled = filled.filter(t => t.locked); render(); }
          });
        }
      }
      api.stage.querySelector('.clear-btn').onclick = () => { filled.filter(t => !t.locked).forEach(t => t.classList.remove('used')); filled = filled.filter(t => t.locked); render(); };
      api.stage.querySelector('.hint-btn').onclick = () => {
        // xoá phần chưa khoá rồi đặt chữ đúng tiếp theo
        filled.filter(t => !t.locked).forEach(t => t.classList.remove('used')); filled = filled.filter(t => t.locked);
        const pos = filled.length; if (pos >= letters.length - 1) return;
        const t = tileEls.find(x => !x.classList.contains('used') && x.m.ch === letters[pos]);
        if (t) { hints++; t.classList.add('used'); t.locked = true; filled.push(t); render(); EP.sfx.pop(); }
      };
      api.onKey = e => {
        const k = e.key.toUpperCase();
        if (e.key === 'Backspace') { const last = filled[filled.length - 1]; if (last && !last.locked) { last.classList.remove('used'); filled.pop(); render(); } return; }
        if (/^[A-Z]$/.test(k)) { const t = tileEls.find(x => !x.classList.contains('used') && x.m.ch === k); if (t) put(t); }
      };
      render();
    }
    next();
  }
});

/* =========================================================
   6. ĐÚNG HAY SAI – True / False Speed
   ========================================================= */
EP.registerGame({
  id: 'truefalse', name: 'Đúng hay Sai', en: 'True or False', icon: '⚡', color: '#ef4444', cat: 'arcade',
  desc: '60 giây phản xạ nhanh: nghĩa này đúng hay sai?', premium: false,
  play(api) {
    const { esc } = EP.u;
    const TIME = 60; let left = TIME, n = 0, cur = null, busy = false;
    api.stage.innerHTML = `
      <div class="tf-timer"><div class="tf-bar"></div></div>
      <div class="q-card tf-card"></div>
      <div class="tf-btns"><button class="tf-btn no" data-v="0">${EP.icon('x', 24)}<small>Sai</small></button><button class="tf-btn yes" data-v="1">${EP.icon('check', 24)}<small>Đúng</small></button></div>
      <p class="hint center">Mẹo: dùng phím ← (Sai) và → (Đúng)</p>`;
    const card = api.stage.querySelector('.tf-card'), bar = api.stage.querySelector('.tf-bar');
    const pool = api.topic.words;
    function next() {
      const w = EP.u.pick(pool);
      const truth = Math.random() < 0.5;
      const shown = truth ? w : EP.u.distractors(w, pool, 1, 'vi')[0];
      cur = { w, truth };
      card.innerHTML = `<div class="q-emoji sm">${w.emoji}</div><div class="q-word">${esc(w.en)}</div><div class="tf-eq">=</div><div class="q-word vi">${esc(shown.vi)}</div>`;
      card.classList.remove('pop-in'); void card.offsetWidth; card.classList.add('pop-in');
      busy = false;
    }
    function answer(v) {
      if (busy || left <= 0 || !api.alive()) return;
      busy = true; n++;
      const ok = (v === 1) === cur.truth;
      if (ok) api.good(cur.w, 10); else { api.bad(cur.w); api.flash(false, `${cur.w.en} = ${cur.w.vi}`, 900); }
      card.classList.add(ok ? 'glow-ok' : 'glow-no');
      api.after(ok ? 250 : 700, () => { card.classList.remove('glow-ok', 'glow-no'); next(); });
    }
    api.stage.querySelectorAll('.tf-btn').forEach(b => b.onclick = () => answer(+b.dataset.v));
    api.onKey = e => { if (e.key === 'ArrowRight') answer(1); if (e.key === 'ArrowLeft') answer(0); };
    const upd = () => { api.setStat(`<span class="hud-chip ${left <= 10 ? 'warn' : ''}">${EP.icon('clock', 14)} ${left}s</span>`); bar.style.width = (left / TIME * 100) + '%'; api.progress(TIME - left, TIME); };
    upd();
    api.every(1000, () => { left--; if (left <= 5 && left > 0) EP.sfx.tick(); upd(); if (left <= 0) api.end(); });
    next();
  }
});
