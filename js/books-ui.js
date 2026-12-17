/* =========================================================
   EngPlay – GIAO DIỆN TỰ HỌC GIÁO TRÌNH THEO UNIT
   (Global Success 1–9 & Destination B1, B2, C1 & C2)
   Hỗ trợ: chọn Unit, giải thích chi tiết từ vựng/ngữ âm/ngữ pháp,
   4 kỹ năng, bài tập từ vựng + ngữ pháp & tải file Word (.doc).
   ========================================================= */
window.EP = window.EP || {};

(function () {
  const { $, $$, esc, shuffle } = EP.u;

  EP.bookById = id => (EP.BOOKS || []).find(b => b.id === id);
  const isLockedBook = b => !b.free && !EP.isPremium();

  /** Chuẩn hoá danh sách Unit của 1 cuốn sách */
  EP.bookUnits = function (b) {
    if (b.units && b.units.length) return b.units;
    return [{
      unit: 'Tổng hợp', title: b.title,
      vocab: (b.vocab || []).map(v => Array.isArray(v) ? { en: v[0], ipa: v[1], pos: '', vi: v[2], ex: v[3], usage: '' } : v),
      phonetics: b.phonetics || [],
      grammar: b.grammar || [],
      exercises: b.exercises || []
    }];
  };

  EP.bookStats = function (b) {
    const us = EP.bookUnits(b);
    return {
      units: us.length,
      vocab: us.reduce((s, u) => s + (u.vocab || []).length, 0),
      grammar: us.reduce((s, u) => s + (u.grammar || []).length, 0),
      phonetics: us.reduce((s, u) => s + (u.phonetics || []).length, 0),
      exercises: us.reduce((s, u) => s + (u.exercises || []).length, 0)
    };
  };

  /** Danh sách sách theo nhóm */
  EP.renderBooksCatalog = function () {
    const groups = EP.BOOK_GROUPS || [];
    const books = EP.BOOKS || [];
    return groups.map(g => {
      const list = books.filter(b => b.group === g.id);
      if (!list.length) return '';
      return `<div class="sec-head"><h3>${esc(g.name)}</h3></div>
        <p class="muted sm" style="margin:-6px 0 12px">${esc(g.desc)}</p>
        <div class="book-grid">${list.map(b => {
          const lk = isLockedBook(b);
          const st = EP.bookStats(b);
          return `<a class="book-card ${lk ? 'locked' : ''}" href="#/book/${b.id}">
            <div class="bk-top">
              <span class="bk-badge ${b.group === 'dest' ? 'dest' : ''}">${esc(b.badge)}</span>
              ${lk ? `<span class="bk-lock">${EP.icon('lock', 14)} PRO</span>` : '<span class="bk-free">Miễn phí</span>'}
            </div>
            <div class="bk-title">${esc(b.title)}</div>
            <div class="bk-sub">${esc(b.sub)}</div>
            <div class="bk-meta">${st.units} Units · ${st.vocab} từ vựng · ${st.grammar} ngữ pháp · ${st.exercises}+ bài tập · File Word</div>
          </a>`;
        }).join('')}</div>`;
    }).join('');
  };

  /** Màn hình tự học chi tiết 1 cuốn sách (lọc theo Unit + 5 tab + Tải Word) */
  EP.renderBookDetail = function (view, id, onUpsell, initialUnit) {
    const b = EP.bookById(id);
    if (!b) return EP.go('#/learn');
    if (isLockedBook(b)) {
      EP.go('#/learn');
      return setTimeout(() => onUpsell && onUpsell(`Giáo trình "${b.title}" dành cho thành viên Premium`), 50);
    }

    const units = EP.bookUnits(b);
    let unitIdx = units.length > 0 ? 0 : -1; // Mặc định mở riêng lẻ Unit 1
    if (initialUnit === 'all') unitIdx = -1;
    else if (initialUnit && /^\d+$/.test(initialUnit)) {
      const n = parseInt(initialUnit, 10) - 1;
      if (n >= 0 && n < units.length) unitIdx = n;
    }
    let tab = 'vocab';
    let stopRec = null;

    const activeUnits = () => unitIdx === -1 ? units : [units[unitIdx]];

    function draw() {
      if (stopRec) { try { stopRec(); } catch (e) {} stopRec = null; }
      const tabs = [
        ['vocab', 'Từ vựng'],
        ['grammar', 'Ngữ pháp'],
        ['phonetics', 'Ngữ âm'],
        ['skills', '4 Kỹ năng'],
        ['exercises', 'Bài tập']
      ];
      view.innerHTML = `
        <div class="page-head row" style="justify-content:space-between;flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:12px">
            <a href="#/learn" class="icon-btn" aria-label="Quay lại">←</a>
            <div>
              <h2>${esc(b.title)}</h2>
              <p class="muted sm">${esc(b.sub)}</p>
            </div>
          </div>
          <button class="btn ghost sm dl-word">${EP.icon('download', 16)} Tải file Word (.doc)</button>
        </div>

        ${units.length > 1 ? `
        <div class="unit-nav">
          <button class="icon-btn u-prev" title="Unit trước" aria-label="Unit trước" ${unitIdx <= 0 ? 'disabled' : ''}>‹</button>
          <select class="unit-select" aria-label="Chọn Unit">
            ${units.map((u, i) => `<option value="${i}" ${unitIdx === i ? 'selected' : ''}>${esc(u.unit)} — ${esc(u.title)}</option>`).join('')}
            <option value="-1" ${unitIdx === -1 ? 'selected' : ''}>Xem gộp tất cả (${units.length} Units)</option>
          </select>
          <button class="icon-btn u-next" title="Unit tiếp theo" aria-label="Unit tiếp theo" ${unitIdx >= units.length - 1 ? 'disabled' : ''}>›</button>
        </div>
        <div class="unit-grid" aria-label="Danh sách từng Unit">
          ${units.map((u, i) => `<button class="unit-pill ${unitIdx === i ? 'on' : ''}" data-u="${i}" title="${esc(u.unit)} — ${esc(u.title)}">${esc(u.unit)}</button>`).join('')}
          <button class="unit-pill ${unitIdx === -1 ? 'on' : ''}" data-u="-1">Tất cả</button>
        </div>` : ''}

        <div class="seg-tabs" role="tablist">
          ${tabs.map(([k, lbl]) => `<button class="seg-tab ${tab === k ? 'on' : ''}" data-tab="${k}" role="tab">${lbl}</button>`).join('')}
        </div>
        <div class="book-body pop-in"></div>`;

      $('.dl-word', view).onclick = () => {
        EP.sfx.click();
        EP.exportBookWord(b, unitIdx);
        EP.toast('Đang tải file Word (.doc) gồm Từ vựng, Ngữ pháp, Ngữ âm & Phiếu bài tập!', 'ok');
      };
      const uSel = $('.unit-select', view);
      if (uSel) {
        uSel.onchange = e => { EP.sfx.click(); unitIdx = +e.target.value; draw(); };
        $('.u-prev', view).onclick = () => { if (unitIdx > 0) { EP.sfx.click(); unitIdx--; draw(); } };
        $('.u-next', view).onclick = () => { if (unitIdx < units.length - 1) { EP.sfx.click(); unitIdx = unitIdx < 0 ? 0 : unitIdx + 1; draw(); } };
        $$('.unit-pill', view).forEach(btn => btn.onclick = () => {
          EP.sfx.click(); unitIdx = +btn.dataset.u; draw();
        });
      }
      $$('.seg-tab', view).forEach(btn => btn.onclick = () => {
        EP.sfx.click(); tab = btn.dataset.tab; draw();
      });

      const body = $('.book-body', view);
      if (tab === 'vocab') renderVocab(body);
      else if (tab === 'grammar') renderGrammar(body);
      else if (tab === 'phonetics') renderPhonetics(body);
      else if (tab === 'skills') renderSkills(body);
      else renderExercises(body);
    }

    /* ----- 1. TỪ VỰNG (kèm IPA, từ loại, giải thích cách dùng, ví dụ) ----- */
    function renderVocab(body) {
      const us = activeUnits();
      const totalV = us.reduce((s, u) => s + (u.vocab || []).length, 0);
      body.innerHTML = `
        <div class="bk-bar">
          <p class="muted sm"><b>${totalV} từ vựng</b> ${unitIdx >= 0 ? `trong ${esc(units[unitIdx].unit)}: ${esc(units[unitIdx].title)}` : `theo ${units.length} Units`}. Bấm loa để nghe phát âm.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn ghost sm do-vquiz">Bài tập từ vựng</button>
            <button class="btn primary sm play-book-vocab">${EP.icon('gamepad', 16)} Chơi game bộ từ này</button>
          </div>
        </div>
        ${us.map(u => `
          <div class="unit-block">
            <div class="ub-head"><b>${esc(u.unit)}</b> <span>${esc(u.title)}</span></div>
            <div class="vocab-cards">${(u.vocab || []).map(v => `
              <div class="vc-item">
                <div class="vc-main">
                  <div>
                    <b class="vc-en">${esc(v.en)}</b>
                    ${v.pos ? `<span class="vc-pos">${esc(v.pos)}</span>` : ''}
                    <span class="vc-ipa">${esc(v.ipa)}</span>
                  </div>
                  <div class="vc-vi">${esc(v.vi)}</div>
                  ${v.usage ? `<div class="vc-usage">${esc(v.usage)}</div>` : ''}
                  <div class="vc-ex">"${esc(v.ex)}"</div>
                </div>
                <div class="vc-btns">
                  <button class="icon-btn say" data-t="${esc(v.en)}" title="Nghe từ">${EP.icon('volume', 17)}</button>
                  <button class="icon-btn say-ex" data-t="${esc(v.ex)}" title="Nghe câu ví dụ">${EP.icon('play', 15)}</button>
                </div>
              </div>`).join('')}</div>
          </div>`).join('')}`;

      $$('.say, .say-ex', body).forEach(btn => btn.onclick = () => EP.speak(btn.dataset.t));
      $('.do-vquiz', body).onclick = () => { tab = 'exercises'; draw(); };
      $('.play-book-vocab', body).onclick = () => {
        const ws = us.flatMap(u => u.vocab || []);
        const tmpId = 'book_' + b.id + (unitIdx >= 0 ? '_u' + unitIdx : '');
        const existing = EP.topicById(tmpId);
        const words = ws.map(v => ({ en: v.en, vi: v.vi, emoji: '📘', topic: tmpId }));
        if (existing) existing.words = words;
        else EP.TOPICS.push({ id: tmpId, name: b.title, vi: unitIdx >= 0 ? `${b.title} · ${units[unitIdx].unit}` : b.title, icon: '📘', color: '#173a6a', level: 4, free: true, hidden: true, words });
        EP.go(`#/play/quiz/${tmpId}`);
      };
    }

    /* ----- 2. NGỮ PHÁP ----- */
    function renderGrammar(body) {
      const us = activeUnits();
      body.innerHTML = us.map(u => (u.grammar || []).map(g => `
        <article class="study-card">
          <div class="sc-num">${esc(u.unit)} · ${esc(u.title)}</div>
          <h3>${esc(g.title)}</h3>
          <div class="sc-formula">${esc(g.formula)}</div>
          <p class="sc-exp">${esc(g.explain)}</p>
          <div class="sc-exs">
            <div class="sc-sub">Ví dụ minh hoạ:</div>
            ${g.examples.map(ex => `<div class="sc-ex"><span>${esc(ex)}</span><button class="icon-btn say" data-t="${esc(ex)}" title="Nghe ví dụ">${EP.icon('volume', 16)}</button></div>`).join('')}
          </div>
          ${g.note ? `<div class="sc-note"><b>Lưu ý tránh sai:</b> ${esc(g.note)}</div>` : ''}
        </article>`).join('')).join('');
      $$('.say', body).forEach(btn => btn.onclick = () => EP.speak(btn.dataset.t));
    }

    /* ----- 3. NGỮ ÂM ----- */
    function renderPhonetics(body) {
      const us = activeUnits();
      body.innerHTML = us.map(u => (u.phonetics || []).map(p => `
        <article class="study-card">
          <div class="sc-num">${esc(u.unit)} · Ngữ âm & Trọng âm</div>
          <h3>${esc(p.title)}</h3>
          <p class="sc-exp">${esc(p.rule)}</p>
          <div class="ph-grid">
            ${p.examples.map(([w, ipa, note]) => `
              <button class="ph-chip say" data-t="${esc(w.replace(/\s*\(.*?\)|[↘↗_]/g, ' ').trim())}">
                <div><b>${esc(w)}</b> ${ipa ? `<span class="vc-ipa">${esc(ipa)}</span>` : ''}</div>
                <small class="muted">${esc(note)}</small>
                <span class="ph-sp">${EP.icon('volume', 15)}</span>
              </button>`).join('')}
          </div>
        </article>`).join('')).join('');
      $$('.say', body).forEach(btn => btn.onclick = () => EP.speak(btn.dataset.t));
    }

    /* ----- 4. 4 KỸ NĂNG (NGHE – NÓI – ĐỌC – VIẾT) ----- */
    function renderSkills(body) {
      const sk = b.skills;
      if (!sk) { body.innerHTML = '<p class="muted">Nội dung đang cập nhật.</p>'; return; }
      body.innerHTML = `
        <article class="study-card">
          <div class="sc-num">Kỹ năng 1 · Nghe (Listening)</div>
          <h3>${esc(sk.listen.title)}</h3>
          <div class="row-btns" style="justify-content:flex-start;margin:10px 0 12px">
            <button class="btn primary sm l-play">${EP.icon('volume', 16)} Nghe đoạn audio</button>
            <button class="btn ghost sm l-slow">Đọc chậm</button>
            <button class="btn ghost sm l-script">Xem lời thoại</button>
          </div>
          <p class="script-box hidden">${esc(sk.listen.script)}</p>
          <p class="sc-q"><b>Câu hỏi:</b> ${esc(sk.listen.q)}</p>
          <div class="mini-mcq" data-ans="${sk.listen.ans}">
            ${sk.listen.opts.map((o, i) => `<button class="mini-opt" data-i="${i}">${esc(o)}</button>`).join('')}
          </div>
          <div class="mini-fb"></div>
        </article>

        <article class="study-card">
          <div class="sc-num">Kỹ năng 2 · Nói (Speaking)</div>
          <h3>${esc(sk.speak.title)}</h3>
          <p class="muted sm">${esc(sk.speak.prompt)}</p>
          <div class="sc-formula" style="font-style:italic">"${esc(sk.speak.sample)}"</div>
          <div class="row-btns" style="justify-content:flex-start">
            <button class="btn ghost sm s-listen">${EP.icon('volume', 16)} Nghe mẫu</button>
            <button class="btn primary sm s-mic">${EP.icon('mic', 16)} Bấm để đọc</button>
          </div>
          <div class="s-out muted sm mt-s"></div>
        </article>

        <article class="study-card">
          <div class="sc-num">Kỹ năng 3 · Đọc hiểu (Reading)</div>
          <h3>${esc(sk.read.title)}</h3>
          <div class="read-box">${esc(sk.read.text)}</div>
          <p class="sc-q"><b>Câu hỏi:</b> ${esc(sk.read.q)}</p>
          <div class="mini-mcq" data-ans="${sk.read.ans}">
            ${sk.read.opts.map((o, i) => `<button class="mini-opt" data-i="${i}">${esc(o)}</button>`).join('')}
          </div>
          <div class="mini-fb"></div>
        </article>

        <article class="study-card">
          <div class="sc-num">Kỹ năng 4 · Viết (Writing)</div>
          <h3>${esc(sk.write.title)}</h3>
          <p class="sc-exp">${esc(sk.write.task)}</p>
          <ul class="sc-outline">${sk.write.outline.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
          <textarea class="input write-area" rows="4" placeholder="Tự viết bài của bạn vào đây để luyện tập..."></textarea>
          <div class="row-btns" style="justify-content:flex-start">
            <button class="btn ghost sm w-toggle">Xem bài mẫu tham khảo</button>
          </div>
          <div class="sc-note w-sample hidden"><b>Bài mẫu:</b> ${esc(sk.write.sample)}</div>
        </article>`;

      $('.l-play', body).onclick = () => EP.speak(sk.listen.script);
      $('.l-slow', body).onclick = () => EP.speak(sk.listen.script, { rate: 0.65 });
      $('.l-script', body).onclick = () => $('.script-box', body).classList.toggle('hidden');

      $$('.mini-mcq', body).forEach(box => {
        const ans = +box.dataset.ans;
        const fb = box.nextElementSibling;
        $$('.mini-opt', box).forEach(btn => btn.onclick = () => {
          const i = +btn.dataset.i;
          $$('.mini-opt', box).forEach(x => x.disabled = true);
          if (i === ans) { btn.classList.add('ok'); EP.sfx.correct(); fb.innerHTML = '<div class="tip ok">Chính xác! +5 XP</div>'; EP.state.xp += 5; EP.save(); }
          else { btn.classList.add('no'); box.querySelector(`[data-i="${ans}"]`).classList.add('ok'); EP.sfx.wrong(); fb.innerHTML = '<div class="tip no">Chưa đúng – đáp án đúng đã được tô xanh.</div>'; }
        });
      });

      $('.s-listen', body).onclick = () => EP.speak(sk.speak.sample);
      const micBtn = $('.s-mic', body), sOut = $('.s-out', body);
      micBtn.onclick = () => {
        if (!EP.asr.supported) { sOut.textContent = 'Trình duyệt hiện tại chưa hỗ trợ nhận diện giọng nói (hãy dùng Chrome hoặc Edge).'; return; }
        if (stopRec) { stopRec(); stopRec = null; return; }
        EP.tts.stop();
        sOut.textContent = 'Đang nghe... hãy đọc to câu mẫu trên.';
        stopRec = EP.asr.start({
          onResult(alts) {
            const target = sk.speak.sample.toLowerCase().replace(/[^a-z0-9\s]/g, '');
            let best = 0, heard = alts[0] || '';
            for (const a of alts) { const sc = EP.similar(a.replace(/[^a-z0-9\s]/g, ''), target); if (sc > best) { best = sc; heard = a; } }
            const pct = Math.round(best * 100);
            sOut.innerHTML = `Bạn đọc: <b>"${esc(heard)}"</b> · Độ khớp <b>${pct}%</b> ${pct >= 70 ? '(Tốt lắm! +10 XP)' : '(Nghe lại mẫu và thử lần nữa nhé)'}`;
            if (pct >= 70) { EP.sfx.correct(); EP.state.xp += 10; EP.save(); } else EP.sfx.wrong();
          },
          onError(err) { if (err !== 'aborted') sOut.textContent = 'Không thu được giọng nói (' + err + ').'; },
          onEnd() { stopRec = null; }
        });
      };

      $('.w-toggle', body).onclick = () => $('.w-sample', body).classList.toggle('hidden');
    }

    /* ----- 5. BÀI TẬP BỔ TRỢ (TỪ VỰNG + NGỮ PHÁP & NGỮ ÂM) ----- */
    function renderExercises(body) {
      const us = activeUnits();
      const grammarEx = us.flatMap(u => (u.exercises || []).map(ex => ({ tag: `${u.unit} · Ngữ pháp & Ngữ âm`, ...ex })));
      // Tự động sinh bộ câu hỏi Bài tập Từ vựng từ chính các từ trong Unit đang chọn
      const pool = us.flatMap(u => u.vocab || []);
      const fullPool = units.flatMap(u => u.vocab || []);
      const vocabEx = shuffle(pool).slice(0, Math.min(8, pool.length)).map((v, idx) => {
        const ds = shuffle(fullPool.filter(x => x.en !== v.en)).slice(0, 3);
        if (ds.length < 3) return null;
        const opts = shuffle([v, ...ds]);
        const en2vi = idx % 2 === 0;
        return {
          tag: 'Bài tập Từ vựng',
          q: en2vi ? `Chọn nghĩa đúng của "${v.en}" ${v.ipa || ''}:` : `Từ/cụm từ nào có nghĩa "${v.vi}"?`,
          o: opts.map(x => en2vi ? x.vi : x.en),
          a: opts.indexOf(v),
          tip: `${v.en} ${v.ipa || ''} = ${v.vi}.${v.usage ? ' ' + v.usage : ''} Ví dụ: ${v.ex}`
        };
      }).filter(Boolean);

      // Tự động sinh thêm Bài tập Điền từ vào chỗ trống (Fill-in-the-blank) từ câu ví dụ của Unit
      const fillQs = shuffle(pool).filter(v => {
        const re = new RegExp('\\b' + v.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
        return v.ex && re.test(v.ex);
      }).slice(0, 6).map(v => {
        const re = new RegExp('\\b' + v.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
        return {
          v,
          masked: v.ex.replace(re, '________'),
          hint: v.en[0] + '_'.repeat(Math.max(2, v.en.length - 1))
        };
      });

      const all = [...vocabEx, ...grammarEx];
      let answered = 0, score = 0;
      const total = all.length;

      body.innerHTML = `
        <div class="bk-bar">
          <p class="muted sm">Gồm <b>${vocabEx.length} câu Từ vựng</b> + <b>${fillQs.length} câu Điền từ</b> + <b>${grammarEx.length} câu Ngữ pháp & Ngữ âm</b>.</p>
          <div style="display:flex;gap:8px;align-items:center">
            <span class="hud-chip ex-score">0 / ${total} đúng</span>
            <button class="btn ghost sm dl-ex">${EP.icon('download', 15)} Tải phiếu Word</button>
          </div>
        </div>

        ${fillQs.length ? `
        <div class="sec-head" style="margin-top:8px"><h3>Phần 1 · Điền từ vựng vào chỗ trống (${fillQs.length} câu)</h3></div>
        <div class="fill-list">${fillQs.map((fq, idx) => `
          <article class="study-card fill-card" data-fi="${idx}">
            <div class="sc-num">Điền từ ${idx + 1}/${fillQs.length} · Gợi ý nghĩa: ${esc(fq.v.vi)}</div>
            <p class="sc-q">${esc(fq.masked)}</p>
            <div class="fill-row">
              <input class="input fill-in" placeholder="Gõ từ tiếng Anh (${esc(fq.hint)})..." autocomplete="off" spellcheck="false">
              <button class="btn primary sm fill-chk">Kiểm tra</button>
            </div>
            <div class="fill-fb"></div>
          </article>`).join('')}</div>` : ''}

        <div class="sec-head"><h3>Phần 2 · Trắc nghiệm Từ vựng, Ngữ pháp & Ngữ âm (${total} câu)</h3></div>
        <div class="ex-list">${all.map((ex, idx) => `
          <article class="study-card ex-card" data-idx="${idx}">
            <div class="sc-num">Câu ${idx + 1}/${total} · ${esc(ex.tag)}</div>
            <p class="sc-q">${esc(ex.q)}</p>
            <div class="mini-mcq">
              ${ex.o.map((opt, k) => `<button class="mini-opt" data-k="${k}">${esc(opt)}</button>`).join('')}
            </div>
            <div class="ex-fb"></div>
          </article>`).join('')}</div>
        <div class="ex-done hidden"></div>`;

      $('.dl-ex', body).onclick = () => { EP.sfx.click(); EP.exportBookWord(b, unitIdx); EP.toast('Đang tải file Word phiếu bài tập + đáp án!', 'ok'); };

      // Chấm điểm phần Điền từ vào chỗ trống
      $$('.fill-card', body).forEach(card => {
        const fq = fillQs[+card.dataset.fi];
        const inp = $('.fill-in', card), chk = $('.fill-chk', card), fb = $('.fill-fb', card);
        const verify = () => {
          const val = inp.value.trim().toLowerCase();
          if (!val) return;
          inp.disabled = true; chk.disabled = true;
          if (val === fq.v.en.toLowerCase()) {
            EP.sfx.correct(); EP.state.xp += 5; EP.save();
            fb.innerHTML = `<div class="tip ok">Chính xác! <b>${esc(fq.v.en)}</b> ${esc(fq.v.ipa || '')} = ${esc(fq.v.vi)}.</div>`;
          } else {
            EP.sfx.wrong();
            fb.innerHTML = `<div class="tip no">Đáp án đúng: <b>${esc(fq.v.en)}</b> ${esc(fq.v.ipa || '')} (${esc(fq.v.vi)}). Câu đầy đủ: "${esc(fq.v.ex)}"</div>`;
          }
        };
        chk.onclick = verify;
        inp.onkeydown = e => { if (e.key === 'Enter') verify(); };
      });

      $$('.ex-card', body).forEach(card => {
        const ex = all[+card.dataset.idx];
        const fb = $('.ex-fb', card);
        $$('.mini-opt', card).forEach(btn => btn.onclick = () => {
          const k = +btn.dataset.k;
          $$('.mini-opt', card).forEach(x => x.disabled = true);
          answered++;
          if (k === ex.a) {
            score++; btn.classList.add('ok'); EP.sfx.correct();
            fb.innerHTML = `<div class="tip ok">Chính xác. ${esc(ex.tip)}</div>`;
          } else {
            btn.classList.add('no');
            card.querySelector(`[data-k="${ex.a}"]`).classList.add('ok');
            EP.sfx.wrong();
            fb.innerHTML = `<div class="tip no">Chưa đúng. ${esc(ex.tip)}</div>`;
          }
          $('.ex-score', body).textContent = `${score} / ${total} đúng`;
          if (answered === total) {
            const xp = 15 + score * 5;
            EP.state.xp += xp; EP.state.daily.xp += xp; EP.save();
            const done = $('.ex-done', body);
            done.classList.remove('hidden');
            done.innerHTML = `<div class="study-card center"><h3>Hoàn thành bài tập ${esc(b.title)}</h3><p class="muted">Bạn đúng <b>${score}/${total}</b> câu · Thưởng <b>+${xp} XP</b></p><button class="btn primary mt-s redo-ex">Tạo đề mới & làm lại</button></div>`;
            $('.redo-ex', done).onclick = () => renderExercises(body);
            if (score >= Math.ceil(total * 0.7)) { EP.sfx.win(); EP.confetti(90); }
          }
        });
      });
    }

    draw();
  };
})();
