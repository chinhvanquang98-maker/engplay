/* =========================================================
   EngPlay – KHO TRÒ CHƠI (phần 2): Kỹ năng & Giải trí
   ========================================================= */

/* ---------- Khoảng cách Levenshtein (chấm phát âm) ---------- */
EP.lev = function (a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  const d = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
};
EP.similar = (a, b) => 1 - EP.lev(a, b) / Math.max(a.length, b.length, 1);

/* =========================================================
   7. ĐÁNH VẦN – Spelling Bee
   ========================================================= */
EP.registerGame({
  id: 'spelling', name: 'Đánh vần', en: 'Spelling Bee', icon: '🐝', color: '#eab308', cat: 'listen',
  desc: 'Nghe và gõ đúng chính tả từ vựng', premium: true,
  play(api) {
    const { esc } = EP.u;
    const qs = api.words.filter(EP.u.isWord).slice(0, 8);
    let i = 0;
    function next() {
      if (i >= qs.length) return api.end();
      api.progress(i, qs.length);
      const w = qs[i++];
      let tries = 0, revealed = 0;
      api.stage.innerHTML = `
        <div class="q-card pop-in">
          <div class="q-emoji">${w.emoji}</div>
          <div class="q-word vi">${esc(w.vi)}</div>
          <div class="listen-btns"><button class="play-big sm" aria-label="Nghe">${EP.icon('volume', 24)}</button><button class="icon-btn slow" title="Đọc chậm">Chậm</button></div>
          <div class="spell-mask">${w.en.split('').map(() => '<span>_</span>').join('')}</div>
        </div>
        <form class="spell-form" autocomplete="off">
          <input class="spell-input" maxlength="20" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Gõ từ tiếng Anh..." aria-label="Gõ từ">
          <button class="btn primary" type="submit">Kiểm tra</button>
        </form>
        <div class="row-btns"><button class="btn ghost hint-btn">Mở 1 chữ</button><button class="btn ghost skip-btn">Bỏ qua</button></div>`;
      const inp = api.stage.querySelector('.spell-input');
      const mask = api.stage.querySelector('.spell-mask');
      const say = r => api.speak(w.en, { rate: r });
      api.stage.querySelector('.play-big').onclick = () => say();
      api.stage.querySelector('.slow').onclick = () => say(0.45);
      api.after(250, () => { say(); inp.focus(); });
      const showMask = () => { mask.innerHTML = w.en.split('').map((c, k) => `<span class="${k < revealed ? 'on' : ''}">${k < revealed ? c : '_'}</span>`).join(''); };
      api.stage.querySelector('.hint-btn').onclick = () => { if (revealed < w.en.length - 1) { revealed++; showMask(); EP.sfx.pop(); inp.value = w.en.slice(0, revealed); inp.focus(); } };
      api.stage.querySelector('.skip-btn').onclick = () => fail();
      let over = false;
      function fail() {
        if (over) return; over = true;
        api.bad(w); revealed = w.en.length; showMask(); mask.classList.add('reveal-no'); say();
        api.flash(false, `Đáp án: ${w.en}`); api.after(1800, next);
      }
      api.stage.querySelector('.spell-form').onsubmit = e => {
        e.preventDefault(); if (over) return;
        const v = inp.value.trim().toLowerCase();
        if (!v) return;
        if (v === w.en) {
          over = true; revealed = w.en.length; showMask(); mask.classList.add('reveal-ok');
          api.good(w, Math.max(4, 10 - revealed + (revealed === w.en.length ? 0 : 0)));
          say(); api.after(1100, next);
        } else {
          tries++; inp.classList.add('shake'); EP.sfx.wrong();
          api.after(400, () => inp.classList.remove('shake'));
          if (tries >= 3) fail();
          else api.flash(false, `Chưa đúng – còn ${3 - tries} lần thử`, 1000);
        }
      };
      api.onKey = null;
    }
    next();
  }
});

/* =========================================================
   8. GIẢI CỨU BÓNG BAY – Hangman thân thiện
   ========================================================= */
EP.registerGame({
  id: 'balloon', name: 'Giải cứu bóng bay', en: 'Balloon Rescue', icon: '🎈', color: '#f43f5e', cat: 'arcade',
  desc: 'Đoán chữ cái trước khi bóng bay nổ hết', premium: true,
  play(api) {
    const { esc, h } = EP.u;
    const qs = api.words.filter(w => EP.u.isWord(w) && w.en.length >= 3).slice(0, 6);
    const COLORS = ['#f43f5e', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'];
    let i = 0;
    function next() {
      if (i >= qs.length) return api.end();
      api.progress(i, qs.length);
      const w = qs[i++];
      const word = w.en.toUpperCase();
      const guessed = new Set(); let lives = 6, over = false;
      api.stage.innerHTML = `
        <div class="balloon-scene"><div class="balloons"></div><div class="basket">🧺<span>${w.emoji}</span></div></div>
        <div class="q-word vi center">${esc(w.vi)}</div>
        <div class="hm-word"></div>
        <div class="kb"></div>`;
      const bl = api.stage.querySelector('.balloons');
      COLORS.forEach((c, k) => bl.appendChild(h(`<div class="balloon" style="--c:${c};--d:${k * 0.3}s"></div>`)));
      const kb = api.stage.querySelector('.kb');
      ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].forEach(row => {
        const rEl = h('<div class="kb-row"></div>');
        row.split('').forEach(ch => { const b = h(`<button class="key">${ch}</button>`); b.onclick = () => guess(ch, b); rEl.appendChild(b); });
        kb.appendChild(rEl);
      });
      const wordEl = api.stage.querySelector('.hm-word');
      const render = () => { wordEl.innerHTML = word.split('').map(c => `<span class="${guessed.has(c) ? 'on' : ''}">${guessed.has(c) ? c : ''}</span>`).join(''); api.setStat(EP.hearts(lives, 6)); };
      // gợi ý: mở sẵn chữ đầu với từ dài
      if (word.length >= 6) guessed.add(word[0]);
      render();
      function guess(ch, btn) {
        if (over || guessed.has(ch) || !api.alive()) return;
        btn = btn || [...kb.querySelectorAll('.key')].find(b => b.textContent === ch);
        guessed.add(ch); if (btn) btn.disabled = true;
        if (word.includes(ch)) {
          btn && btn.classList.add('ok'); EP.sfx.pop();
          render();
          if (word.split('').every(c => guessed.has(c))) {
            over = true; api.good(w, 5 + lives * 2); api.speak(w.en);
            api.stage.querySelector('.balloon-scene').classList.add('fly');
            api.after(1400, next);
          }
        } else {
          btn && btn.classList.add('no'); lives--;
          const alive = bl.querySelectorAll('.balloon:not(.popped)');
          if (alive.length) alive[alive.length - 1].classList.add('popped');
          EP.sfx.wrong(); render();
          if (lives <= 0) {
            over = true; word.split('').forEach(c => guessed.add(c)); render(); wordEl.classList.add('reveal-no');
            api.stage.querySelector('.balloon-scene').classList.add('drop');
            api.bad(w); api.speak(w.en); api.flash(false, `Từ đúng: ${w.en}`); api.after(2000, next);
          }
        }
      }
      api.onKey = e => { const k = e.key.toUpperCase(); if (/^[A-Z]$/.test(k)) guess(k); };
    }
    next();
  }
});

/* =========================================================
   9. XẾP CÂU – Sentence Builder
   ========================================================= */
EP.registerGame({
  id: 'sentence', name: 'Xếp câu', en: 'Sentence Builder', icon: '🧩', color: '#8b5cf6', cat: 'grammar',
  desc: 'Sắp xếp các từ thành câu hoàn chỉnh', premium: true, topic: false,
  play(api) {
    const { esc, h, shuffle } = EP.u;
    const qs = shuffle(EP.SENTENCES.filter(s => s.level === api.level)).slice(0, 8);
    let i = 0;
    function next() {
      if (i >= qs.length) return api.end();
      api.progress(i, qs.length);
      const s = qs[i++];
      const tokens = s.en.split(' ');
      const end = s.q ? '?' : '.';
      let mix = shuffle(tokens.map((t, k) => ({ t, k })));
      if (mix.every((m, k) => m.k === k)) mix = mix.reverse();
      let chosen = [], tries = 0, over = false;
      api.stage.innerHTML = `
        <div class="q-card pop-in"><div class="q-label">Dịch sang tiếng Anh</div><div class="q-word vi">${esc(s.vi)}</div></div>
        <div class="sb-answer"></div>
        <div class="sb-bank"></div>
        <div class="row-btns"><button class="btn ghost hint-btn">Gợi ý</button><button class="btn primary check-btn">Kiểm tra</button></div>`;
      const ans = api.stage.querySelector('.sb-answer'), bank = api.stage.querySelector('.sb-bank');
      const chips = mix.map(m => { const c = h(`<button class="chip">${esc(m.t)}</button>`); c.m = m; c.onclick = () => toggle(c); bank.appendChild(c); return c; });
      function toggle(c) {
        if (over) return;
        EP.sfx.click();
        if (c.parentNode === bank) { ans.appendChild(c); chosen.push(c); }
        else { if (c.locked) return; bank.appendChild(c); chosen = chosen.filter(x => x !== c); }
        ans.classList.remove('bad');
      }
      api.stage.querySelector('.hint-btn').onclick = () => {
        if (over) return;
        // đưa các từ chưa khoá về ngân hàng, khoá thêm 1 từ đúng
        chosen.filter(c => !c.locked).forEach(c => bank.appendChild(c)); chosen = chosen.filter(c => c.locked);
        const pos = chosen.length; if (pos >= tokens.length - 1) return;
        const c = chips.find(x => x.parentNode === bank && x.m.t === tokens[pos]);
        if (c) { c.locked = true; c.classList.add('locked'); ans.appendChild(c); chosen.push(c); EP.sfx.pop(); tries += 0.5; }
      };
      api.stage.querySelector('.check-btn').onclick = () => {
        if (over || chosen.length < tokens.length) { if (!over) api.flash(false, 'Hãy dùng hết các từ nhé!', 900); return; }
        const got = chosen.map(c => c.m.t).join(' ');
        if (got === s.en) {
          over = true; ans.classList.add('good'); api.good(null, tries ? 6 : 12);
          api.flash(true, `${s.en}${end}`); api.speak(s.en); api.after(1700, next);
        } else {
          tries++; ans.classList.add('bad', 'shake'); EP.sfx.wrong();
          api.after(400, () => ans.classList.remove('shake'));
          if (tries >= 3) { over = true; api.bad(null); api.flash(false, `Đáp án: ${s.en}${end}`, 2400); api.speak(s.en); api.after(2600, next); }
        }
      };
      api.onKey = e => { if (e.key === 'Enter') api.stage.querySelector('.check-btn').click(); };
    }
    next();
  }
});

/* =========================================================
   10. NGỮ PHÁP – Grammar Quest
   ========================================================= */
EP.registerGame({
  id: 'grammar', name: 'Thử thách ngữ pháp', en: 'Grammar Quest', icon: '📝', color: '#0891b2', cat: 'grammar',
  desc: 'Chọn từ đúng điền vào chỗ trống – có giải thích', premium: true, topic: false,
  play(api) {
    const { esc } = EP.u;
    const qs = EP.u.shuffle(EP.GRAMMAR.filter(g => g.level === api.level)).slice(0, 10);
    let i = 0;
    function next() {
      if (i >= qs.length) return api.end();
      api.progress(i, qs.length);
      const g = qs[i++];
      const sentence = esc(g.q).replace('___', '<span class="blank">____</span>');
      api.stage.innerHTML = `<div class="q-card pop-in"><div class="q-label">Chọn đáp án đúng</div><div class="q-sentence">${sentence}</div></div><div class="q-choices"></div><div class="tip-area"></div>`;
      const opts = g.o.map((t, k) => ({ html: esc(t), correct: k === g.a }));
      // xáo trộn nhưng giữ cờ đúng
      EP.mcq(api, api.stage.querySelector('.q-choices'), EP.u.shuffle(opts), {
        cls: 'two-col',
        onAnswer(ok) {
          const bl = api.stage.querySelector('.blank'); bl.textContent = g.o[g.a]; bl.classList.add(ok ? 'ok' : 'no');
          const full = g.q.replace('___', g.o[g.a]).replace(/\(.*?\)/g, '');
          api.speak(full);
          const tip = api.stage.querySelector('.tip-area');
          tip.innerHTML = `<div class="tip ${ok ? 'ok' : 'no'}">💡 ${esc(g.tip)}</div>`;
          EP.continueBtn(api, tip, next);
        }
      });
    }
    next();
  }
});

/* =========================================================
   11. LUYỆN NÓI – Speak Up (nhận diện giọng nói)
   ========================================================= */
EP.registerGame({
  id: 'speak', name: 'Luyện phát âm', en: 'Speak Up', icon: '🎤', color: '#22c55e', cat: 'listen',
  desc: 'Nói to từ vựng – AI chấm điểm phát âm', premium: true,
  play(api) {
    const { esc } = EP.u;
    const qs = api.words.slice(0, 8);
    const ok = EP.asr.supported;
    let i = 0, stop = null;
    api.cleanup(() => stop && stop());
    function next() {
      if (i >= qs.length) return api.end();
      api.progress(i, qs.length);
      const w = qs[i++];
      let tries = 0, over = false;
      api.stage.innerHTML = `
        <div class="q-card pop-in">
          <div class="q-emoji">${w.emoji}</div>
          <div class="q-word">${esc(w.en)} ${EP.speakerBtn()}</div>
          <div class="q-word vi sm">${esc(w.vi)}</div>
        </div>
        <div class="mic-area">
          <button class="mic-btn" aria-label="Bấm để nói">${EP.icon('mic', 32)}</button>
          <div class="mic-status">${ok ? 'Bấm micro và đọc to từ trên' : '⚠️ Trình duyệt chưa hỗ trợ nhận giọng nói (hãy dùng Chrome/Edge). Bạn có thể nghe – lặp lại và tự đánh giá.'}</div>
          <div class="heard"></div>
        </div>
        <div class="row-btns self-eval ${ok ? 'hidden' : ''}"><button class="btn ghost bad-btn">😅 Chưa chuẩn</button><button class="btn primary good-btn">😎 Mình nói chuẩn rồi</button></div>
        <div class="row-btns"><button class="btn ghost skip-btn">Bỏ qua ⏭</button></div>`;
      const st = api.stage.querySelector('.mic-status'), heard = api.stage.querySelector('.heard'), mic = api.stage.querySelector('.mic-btn');
      api.stage.querySelector('.speak').onclick = () => api.speak(w.en);
      api.after(250, () => api.speak(w.en));
      const finish = (good, pts) => { if (over) return; over = true; if (stop) stop(); if (good) api.good(w, pts); else api.bad(w); api.after(good ? 1200 : 1600, next); };
      api.stage.querySelector('.skip-btn').onclick = () => { finish(false); };
      api.stage.querySelector('.good-btn').onclick = () => finish(true, 6);
      api.stage.querySelector('.bad-btn').onclick = () => finish(false);
      mic.onclick = () => {
        if (over) return;
        if (!ok) { api.speak(w.en); st.textContent = 'Nghe rồi đọc theo nhé, sau đó tự đánh giá 👇'; return; }
        if (mic.classList.contains('rec')) { stop && stop(); return; }
        EP.tts.stop();
        mic.classList.add('rec'); st.textContent = '🎙️ Đang nghe... hãy nói "' + w.en + '"'; heard.textContent = '';
        let got = false;
        stop = EP.asr.start({
          onResult(alts) {
            got = true;
            const target = w.en.toLowerCase();
            let best = 0, bestAlt = alts[0] || '';
            for (const a of alts) {
              const words = a.replace(/[^a-z\s']/g, '').split(/\s+/);
              const score = Math.max(EP.similar(a.replace(/[^a-z]/g, ''), target.replace(/[^a-z]/g, '')), ...words.map(x => EP.similar(x, target)));
              if (score > best) { best = score; bestAlt = a; }
            }
            const pct = Math.round(best * 100);
            heard.innerHTML = `Bạn nói: <b>"${esc(bestAlt)}"</b> · Độ chính xác <b>${pct}%</b>`;
            if (best >= 0.8) { st.textContent = pct >= 95 ? '🌟 Tuyệt vời! Phát âm chuẩn!' : '👍 Tốt lắm!'; finish(true, Math.round(pct / 10)); }
            else {
              tries++;
              if (tries >= 3) { st.textContent = 'Không sao, nghe lại và luyện thêm nhé!'; api.speak(w.en); finish(false); }
              else { st.textContent = `Gần đúng rồi! Thử lại (${3 - tries} lần)`; EP.sfx.wrong(); }
            }
          },
          onError(err) {
            if (err === 'not-allowed' || err === 'service-not-allowed') st.textContent = '⚠️ Bạn cần cho phép dùng micro để chơi.';
            else if (err === 'no-speech') st.textContent = 'Mình chưa nghe thấy gì, thử lại nhé!';
            else if (err === 'network') st.textContent = '⚠️ Cần kết nối mạng để nhận giọng nói.';
            else if (err !== 'aborted') st.textContent = 'Có lỗi micro (' + err + '). Thử lại nhé!';
            if (err === 'not-allowed' || err === 'network') api.stage.querySelector('.self-eval').classList.remove('hidden');
          },
          onEnd() { mic.classList.remove('rec'); if (!got && !over && /Đang nghe/.test(st.textContent)) st.textContent = 'Bấm micro để thử lại'; }
        });
      };
      api.onKey = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); mic.click(); } };
    }
    next();
  }
});

/* =========================================================
   12. MƯA TỪ VỰNG – Word Rain (arcade)
   ========================================================= */
EP.registerGame({
  id: 'rain', name: 'Mưa từ vựng', en: 'Word Rain', icon: '🌧️', color: '#3b82f6', cat: 'arcade',
  desc: 'Bắt đúng từ đang rơi trước khi chạm đất', premium: true,
  play(api) {
    const { esc, h, pick } = EP.u;
    const pool = api.topic.words;
    const GOAL = 15; let lives = 3, caught = 0, target = null, bubbles = [], speed = 55, spawnT = 0, lastT = 0, over = false;
    api.stage.innerHTML = `<div class="rain-target"></div><div class="rain-field"><div class="rain-ground"></div></div><p class="hint center">Chạm vào bong bóng có từ tiếng Anh đúng!</p>`;
    const field = api.stage.querySelector('.rain-field'), tgtEl = api.stage.querySelector('.rain-target');
    const upd = () => { api.setStat(EP.hearts(lives, 3)); api.progress(caught, GOAL); };
    function newTarget() {
      target = pick(pool.filter(w => !target || w !== target));
      tgtEl.innerHTML = `<span class="rt-label">Bắt từ:</span> <span class="rt-emoji">${target.emoji}</span> <b>${esc(target.vi)}</b>`;
      tgtEl.classList.remove('pop-in'); void tgtEl.offsetWidth; tgtEl.classList.add('pop-in');
    }
    function spawn() {
      const hasTarget = bubbles.some(b => b.w === target);
      const w = (!hasTarget && Math.random() < 0.6) ? target : pick(pool);
      const el = h(`<button class="bubble">${esc(w.en)}</button>`);
      const W = field.clientWidth;
      const b = { w, el, y: -50, x: Math.random() * Math.max(10, W - 130) + 10, v: speed * EP.u.rand(0.85, 1.2) };
      el.style.left = b.x + 'px'; el.style.transform = `translateY(${b.y}px)`;
      el.addEventListener('pointerdown', e => { e.preventDefault(); hit(b); });
      field.appendChild(el); bubbles.push(b);
    }
    function remove(b, cls) { bubbles = bubbles.filter(x => x !== b); b.dead = true; if (cls) { b.el.classList.add(cls); setTimeout(() => b.el.remove(), 400); } else b.el.remove(); }
    function hit(b) {
      if (over || b.dead) return;
      if (b.w === target) {
        caught++; api.good(b.w, 10); api.speak(b.w.en); remove(b, 'burst'); speed += 4;
        if (caught >= GOAL) { over = true; upd(); return api.after(700, () => api.end({ correct: caught, total: caught + (3 - lives) })); }
        newTarget(); upd();
      } else { lives--; api.bad(target); remove(b, 'wrongb'); upd(); if (lives <= 0) lose(); }
    }
    function lose() { over = true; EP.sfx.lose(); api.after(800, () => api.end({ correct: caught, total: caught + 3 })); }
    function loop(t) {
      if (over) return;
      const dt = lastT ? Math.min(0.05, (t - lastT) / 1000) : 0; lastT = t;
      spawnT -= dt; if (spawnT <= 0) { spawn(); spawnT = Math.max(0.65, 1.35 - caught * 0.04); }
      const H = field.clientHeight - 44;
      for (const b of bubbles.slice()) {
        b.y += b.v * dt; b.el.style.transform = `translateY(${b.y}px)`;
        if (b.y > H) {
          if (b.w === target) { lives--; api.bad(target); api.flash(false, `${target.vi} = ${target.en}`, 900); remove(b, 'wrongb'); upd(); if (lives <= 0) return lose(); newTarget(); }
          else remove(b);
        }
      }
      api.raf(loop);
    }
    newTarget(); upd(); api.raf(loop);
  }
});

/* =========================================================
   13. TÌM CHỮ – Word Search
   ========================================================= */
EP.registerGame({
  id: 'wordsearch', name: 'Tìm chữ', en: 'Word Search', icon: '🔍', color: '#a855f7', cat: 'arcade',
  desc: 'Tìm các từ ẩn trong bảng chữ cái', premium: true,
  play(api) {
    const { esc, h, shuffle } = EP.u;
    const S = 9;
    const cand = shuffle(api.topic.words.filter(w => EP.u.isWord(w) && w.en.length >= 3 && w.en.length <= S));
    const grid = Array.from({ length: S }, () => Array(S).fill(''));
    const dirs = [[0, 1], [1, 0], [1, 1], [-1, 1]];
    const placed = [];
    for (const w of cand) {
      if (placed.length >= 6) break;
      const word = w.en.toUpperCase();
      let ok = false;
      for (let attempt = 0; attempt < 120 && !ok; attempt++) {
        const [dr, dc] = dirs[Math.floor(Math.random() * dirs.length)];
        const r0 = Math.floor(Math.random() * S), c0 = Math.floor(Math.random() * S);
        const r1 = r0 + dr * (word.length - 1), c1 = c0 + dc * (word.length - 1);
        if (r1 < 0 || r1 >= S || c1 < 0 || c1 >= S) continue;
        let fit = true;
        for (let k = 0; k < word.length; k++) { const g = grid[r0 + dr * k][c0 + dc * k]; if (g && g !== word[k]) { fit = false; break; } }
        if (!fit) continue;
        const cells = [];
        for (let k = 0; k < word.length; k++) { grid[r0 + dr * k][c0 + dc * k] = word[k]; cells.push((r0 + dr * k) * S + (c0 + dc * k)); }
        placed.push({ w, word, cells }); ok = true;
      }
    }
    const AL = 'ABCDEFGHIJKLMNOPRSTUVWY';
    for (let r = 0; r < S; r++) for (let c = 0; c < S; c++) if (!grid[r][c]) grid[r][c] = AL[Math.floor(Math.random() * AL.length)];
    api.stage.innerHTML = `<div class="ws-list"></div><div class="ws-grid" style="--n:${S}"></div><p class="hint center">Kéo (hoặc chạm chữ đầu rồi chữ cuối) để chọn từ</p>`;
    const list = api.stage.querySelector('.ws-list'), gEl = api.stage.querySelector('.ws-grid');
    placed.forEach(p => { p.li = h(`<div class="ws-item"><span>${p.w.emoji}</span> ${esc(p.w.en)}</div>`); list.appendChild(p.li); });
    const cells = [];
    for (let r = 0; r < S; r++) for (let c = 0; c < S; c++) { const el = h(`<div class="ws-cell" data-i="${r * S + c}">${grid[r][c]}</div>`); gEl.appendChild(el); cells.push(el); }
    let found = 0, start = null, cur = [], sec = 0, dragging = false, moved = false;
    api.every(1000, () => { sec++; api.setStat(`<span class="hud-chip">${EP.icon('clock', 14)} ${sec}s</span>`); });
    api.progress(0, placed.length);
    const line = (a, b) => {
      const r0 = Math.floor(a / S), c0 = a % S, r1 = Math.floor(b / S), c1 = b % S;
      const dr = Math.sign(r1 - r0), dc = Math.sign(c1 - c0);
      const len = Math.max(Math.abs(r1 - r0), Math.abs(c1 - c0));
      if (!(r0 === r1 || c0 === c1 || Math.abs(r1 - r0) === Math.abs(c1 - c0))) return [a];
      return Array.from({ length: len + 1 }, (_, k) => (r0 + dr * k) * S + (c0 + dc * k));
    };
    const paint = () => cells.forEach((el, k) => el.classList.toggle('sel', cur.includes(k)));
    const cellAt = e => { const t = document.elementFromPoint(e.clientX, e.clientY); return t && t.classList.contains('ws-cell') ? +t.dataset.i : null; };
    function check() {
      const key = cur.join(','), rkey = cur.slice().reverse().join(',');
      const p = placed.find(p => !p.done && (p.cells.join(',') === key || p.cells.join(',') === rkey));
      if (p) {
        p.done = true; found++;
        const hue = (found * 57) % 360;
        p.cells.forEach(k => { cells[k].classList.add('found'); cells[k].style.setProperty('--h', hue); });
        p.li.classList.add('done'); api.good(p.w); api.speak(p.w.en); api.progress(found, placed.length);
        if (found === placed.length) api.after(900, () => api.end({ correct: found, total: found }));
      } else if (cur.length > 1) EP.sfx.wrong();
      cur = []; start = null; paint();
    }
    gEl.addEventListener('pointerdown', e => {
      const i = cellAt(e); if (i == null) return; e.preventDefault();
      if (start != null && !dragging) { cur = line(start, i); paint(); check(); return; } // chế độ chạm 2 lần
      dragging = true; moved = false; start = i; cur = [i]; paint(); EP.sfx.click();
    });
    gEl.addEventListener('pointermove', e => { if (!dragging) return; const i = cellAt(e); if (i == null) return; if (i !== start) moved = true; cur = line(start, i); paint(); });
    const up = () => { if (!dragging) return; dragging = false; if (moved) check(); /* nếu chỉ chạm: giữ start chờ chạm thứ 2 */ };
    api.on(window, 'pointerup', up);
  }
});

/* =========================================================
   14. THI THỬ CAMBRIDGE & IELTS – Exam Simulator
   ========================================================= */
EP.registerGame({
  id: 'exam', name: 'Thi thử Cambridge & IELTS', en: 'Exam Simulator', icon: '🎓', color: '#e11d48', cat: 'grammar',
  desc: 'Đề thi tổng hợp: Từ học thuật, Đồng nghĩa (Paraphrase) & Ngữ pháp C1 – chấm Band điểm', premium: true, topic: false,
  play(api) {
    const { esc, shuffle } = EP.u;
    // Xây bộ đề 12 câu trộn 3 dạng: Ngữ pháp nâng cao + Đồng nghĩa Paraphrase + Từ vựng học thuật
    const gPool = shuffle(EP.GRAMMAR.filter(g => g.level >= Math.min(api.level, 4)));
    const sPool = shuffle(EP.SYNONYMS || []);
    const examWords = EP.TOPICS.filter(t => t.level === 4).flatMap(t => t.words);
    const wPool = shuffle(examWords.length ? examWords : EP.ALL_WORDS);

    const qs = [];
    // 5 câu ngữ pháp
    gPool.slice(0, 5).forEach(g => qs.push({ kind: 'grammar', g }));
    // 4 câu đồng nghĩa / paraphrase (rất quan trọng trong IELTS Reading & Cambridge Use of English)
    sPool.slice(0, 4).forEach(s => qs.push({ kind: 'syn', s }));
    // 3 câu từ vựng học thuật
    wPool.slice(0, 3).forEach(w => qs.push({ kind: 'vocab', w }));

    const list = shuffle(qs);
    let i = 0, sec = 180; // 3 phút làm đề
    const updTime = () => {
      const m = Math.floor(sec / 60), s = String(sec % 60).padStart(2, '0');
      api.setStat(`<span class="hud-chip ${sec <= 20 ? 'warn' : ''}">${EP.icon('clock', 14)} ${m}:${s}</span>`);
    };
    updTime();
    api.every(1000, () => { sec--; updTime(); if (sec <= 0) api.end({ total: list.length }); });

    function next() {
      if (i >= list.length) {
        return api.end({ total: list.length });
      }
      api.progress(i, list.length);
      const q = list[i++];

      if (q.kind === 'grammar') {
        const g = q.g;
        const sentence = esc(g.q).replace('___', '<span class="blank">____</span>');
        api.stage.innerHTML = `<div class="q-card pop-in"><div class="q-label">📝 Grammar · Use of English (${i}/${list.length})</div><div class="q-sentence">${sentence}</div></div><div class="q-choices"></div><div class="tip-area"></div>`;
        const opts = shuffle(g.o.map((t, k) => ({ html: esc(t), correct: k === g.a })));
        EP.mcq(api, api.stage.querySelector('.q-choices'), opts, {
          cls: 'two-col',
          onAnswer(ok) {
            const bl = api.stage.querySelector('.blank'); bl.textContent = g.o[g.a]; bl.classList.add(ok ? 'ok' : 'no');
            const tip = api.stage.querySelector('.tip-area');
            tip.innerHTML = `<div class="tip ${ok ? 'ok' : 'no'}">💡 ${esc(g.tip)}</div>`;
            EP.continueBtn(api, tip, next);
          }
        });
      } else if (q.kind === 'syn') {
        const s = q.s;
        api.stage.innerHTML = `<div class="q-card pop-in"><div class="q-label">🔄 IELTS Paraphrase · Chọn từ đồng nghĩa (${i}/${list.length})</div><div class="q-word">${esc(s.w)} ${EP.speakerBtn()}</div></div><div class="q-choices"></div><div class="tip-area"></div>`;
        api.stage.querySelector('.speak').onclick = () => api.speak(s.w);
        api.speak(s.w);
        const opts = shuffle([s.s, ...s.d]).map(t => ({ html: esc(t), correct: t === s.s }));
        EP.mcq(api, api.stage.querySelector('.q-choices'), opts, {
          cls: 'two-col',
          onAnswer(ok) {
            const tip = api.stage.querySelector('.tip-area');
            tip.innerHTML = `<div class="tip ${ok ? 'ok' : 'no'}">💡 ${esc(s.tip)}</div>`;
            EP.continueBtn(api, tip, next);
          }
        });
      } else {
        const w = q.w;
        const ds = EP.u.distractors(w, examWords.length ? examWords : EP.ALL_WORDS, 3, 'vi');
        const opts = shuffle([w, ...ds]).map(x => ({ html: esc(x.vi), correct: x === w }));
        api.stage.innerHTML = `<div class="q-card pop-in"><div class="q-label">💎 Academic Vocabulary (${i}/${list.length})</div><div class="q-emoji sm">${w.emoji}</div><div class="q-word">${esc(w.en)} ${EP.speakerBtn()}</div></div><div class="q-choices"></div><div class="tip-area"></div>`;
        api.stage.querySelector('.speak').onclick = () => api.speak(w.en);
        api.speak(w.en);
        EP.mcq(api, api.stage.querySelector('.q-choices'), opts, {
          word: w,
          onAnswer(ok) {
            const tip = api.stage.querySelector('.tip-area');
            tip.innerHTML = `<div class="tip ${ok ? 'ok' : 'no'}">${ok ? '✅ Chính xác!' : '❌ Đáp án:'} <b>${esc(w.en)}</b> = ${esc(w.vi)}</div>`;
            EP.continueBtn(api, tip, next);
          }
        });
      }
    }
    next();
  }
});
