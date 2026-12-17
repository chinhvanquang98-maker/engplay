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

  /** Xác định loại Unit của sách Destination: 'grammar' | 'vocab' | 'both' */
  EP.destUnitType = function (u) {
    const t = String(u && u.title || '');
    if (/^grammar\b/i.test(t)) return 'grammar';
    if (/^vocabulary\b/i.test(t)) return 'vocab';
    return 'both';
  };

  /** Phân loại từ vựng của 1 Unit Destination theo đúng 5 mục trong sách */
  EP.classifyDestUnit = function (u) {
    const res = { topic: [], pv: [], ppc: [], idiom: [], wf: [] };
    (u.vocab || []).forEach(v => {
      const pos = String(v.pos || '').toLowerCase();
      const use = String(v.usage || '');
      if (pos === 'idiom' || /\bidiom\b/i.test(use)) res.idiom.push(v);
      else if (pos === 'phr.v' || /phrasal verb/i.test(use)) res.pv.push(v);
      else if (pos === 'phr' || /prepositional phrase|phrases\s*[,&]\s*(patterns|collocations)|word pattern|collocation/i.test(use)) res.ppc.push(v);
      else res.topic.push(v);
    });
    const wfSeen = new Set();
    (u.grammar || []).forEach(g => {
      const blob = `${g.formula || ''} · ${g.explain || ''}`;
      const re = /([a-zA-Z][a-zA-Z-]{1,22})\s*→\s*([a-zA-Z][a-zA-Z/\s,-]{1,60})/g;
      let m;
      while ((m = re.exec(blob)) !== null) {
        const root = m[1].trim();
        const forms = m[2].split(/[·;.]/)[0].trim();
        const key = root.toLowerCase();
        if (!wfSeen.has(key) && forms && !/^(s|v|v2|v3|n|adj|adv|to v|v-ing)$/i.test(root)) {
          wfSeen.add(key);
          res.wf.push({ root, forms });
        }
      }
    });
    return res;
  };

  /** Tách phần lõi từ/cụm từ để tìm và che chỗ trống trong câu ví dụ */
  function maskInSentence(v) {
    if (!v || !v.ex) return null;
    const clean = String(v.en || '')
      .replace(/\([^)]*\)/g, '')
      .replace(/\b(sb|sth|sb’s|one’s|your|his|her)\b/gi, '')
      .replace(/\s+/g, ' ').trim();
    const candidates = [v.en, clean].filter(s => s && s.length >= 2);
    for (const c of candidates) {
      const escRe = c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`\\b${escRe}(?:s|es|ed|d|ing)?\\b`, 'i');
      const m = v.ex.match(re);
      if (m) {
        return { v, answer: m[0], masked: v.ex.replace(re, '__________') };
      }
    }
    return null;
  }

  /** Sinh bộ bài tập chuẩn cấu trúc sách Destination (Phần A–F) */
  EP.buildDestExercises = function (us, allUnits) {
    const fullPool = allUnits.flatMap(u => u.vocab || []);
    const onlyGrammar = us.length > 0 && us.every(u => EP.destUnitType(u) === 'grammar');
    const merged = { topic: [], pv: [], ppc: [], idiom: [], wf: [], grammar: [] };
    us.forEach(u => {
      const ut = EP.destUnitType(u);
      if (!onlyGrammar && ut !== 'grammar') {
        const c = EP.classifyDestUnit(u);
        merged.topic.push(...c.topic);
        merged.pv.push(...c.pv);
        merged.ppc.push(...c.ppc);
        merged.idiom.push(...c.idiom);
        merged.wf.push(...c.wf);
      }
      (u.exercises || []).forEach(ex => merged.grammar.push({ tag: `${u.unit} · ${ut === 'vocab' ? 'Vocabulary Exam Practice' : 'Grammar & Exam Practice'}`, ...ex }));
    });

    const pickGapSet = (arr, limit) => {
      const items = [];
      for (const v of shuffle(arr)) {
        const mk = maskInSentence(v);
        if (mk) items.push(mk);
        if (items.length >= limit) break;
      }
      return items;
    };

    const pickMcqSet = (arr, fallbackPool, limit, label) => {
      const src = shuffle(arr).slice(0, limit);
      return src.map(v => {
        const mk = maskInSentence(v);
        const pool = arr.length >= 4 ? arr : fallbackPool;
        const ds = shuffle(pool.filter(x => x.en.toLowerCase() !== v.en.toLowerCase())).slice(0, 3);
        if (ds.length < 3) return null;
        const opts = shuffle([v, ...ds]);
        return {
          tag: label,
          q: mk ? `${mk.masked}  (${v.vi})` : `Chọn đáp án có nghĩa "${v.vi}":`,
          o: opts.map(x => x.en),
          a: opts.indexOf(v),
          tip: `${v.en} ${v.ipa || ''} = ${v.vi}. Ví dụ: ${v.ex}`
        };
      }).filter(Boolean);
    };

    // Part A: Topic Vocabulary (Word Bank gap-fill)
    const partA = pickGapSet(merged.topic, 8);
    // Part B: Phrasal Verbs (Word Bank gap-fill or contextual MCQ)
    const partB = pickGapSet(merged.pv, 6);
    const partB_mcq = partB.length < 4 && merged.pv.length >= 2 ? pickMcqSet(merged.pv, fullPool, 6, 'Phrasal Verbs') : [];
    // Part C: Phrases, Patterns & Collocations (contextual MCQ)
    const partC = merged.ppc.length ? pickMcqSet(merged.ppc, fullPool, 6, 'Phrases, Patterns & Collocations') : [];
    // Part D: Idioms (Idiom Bank gap-fill or contextual MCQ)
    const partD = pickGapSet(merged.idiom, 6);
    const partD_mcq = partD.length < 3 && merged.idiom.length >= 2 ? pickMcqSet(merged.idiom, fullPool, 6, 'Idioms') : [];
    // Part E: Word Formation (CAPITALISED root word → derivative)
    const partE = shuffle(merged.wf).slice(0, 6).map(w => {
      const firstForm = w.forms.split(/[\/,]/)[0].trim();
      return {
        root: w.root.toUpperCase(),
        rootRaw: w.root,
        answer: firstForm,
        allForms: w.forms,
        prompt: `Biến đổi từ gốc trong ngoặc để tạo từ đúng họ từ:  ${w.root}  →  __________`
      };
    });

    return { partA, partB, partB_mcq, partC, partD, partD_mcq, partE, partF: merged.grammar };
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
      const isDest = b.group === 'dest';
      let tabs;
      if (isDest) {
        const curType = unitIdx >= 0 ? EP.destUnitType(units[unitIdx]) : 'both';
        if (curType === 'grammar') tabs = [['grammar', 'Ngữ pháp'], ['exercises', 'Bài tập']];
        else if (curType === 'vocab') tabs = [['vocab', 'Từ vựng'], ['exercises', 'Bài tập']];
        else tabs = [['vocab', 'Từ vựng'], ['grammar', 'Ngữ pháp'], ['exercises', 'Bài tập']];
      } else {
        tabs = [
          ['vocab', 'Từ vựng'],
          ['grammar', 'Ngữ pháp'],
          ['phonetics', 'Ngữ âm'],
          ['skills', '4 Kỹ năng'],
          ['exercises', 'Bài tập']
        ];
      }
      if (!tabs.some(([k]) => k === tab)) tab = tabs[0][0];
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
    let secFilter = 'all';
    function renderVocabCard(v) {
      return `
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
        </div>`;
    }

    function renderVocab(body) {
      const us = activeUnits();
      const totalV = us.reduce((s, u) => s + (u.vocab || []).length, 0);
      const isDest = b.group === 'dest';

      if (isDest) {
        const vocabUs = us.filter(u => EP.destUnitType(u) !== 'grammar');
        const clsList = vocabUs.map(u => ({ u, c: EP.classifyDestUnit(u) }));
        const totalDestV = vocabUs.reduce((s, u) => s + (u.vocab || []).length, 0);
        const counts = {
          topic: clsList.reduce((s, x) => s + x.c.topic.length, 0),
          pv: clsList.reduce((s, x) => s + x.c.pv.length, 0),
          ppc: clsList.reduce((s, x) => s + x.c.ppc.length, 0),
          idiom: clsList.reduce((s, x) => s + x.c.idiom.length, 0),
          wf: clsList.reduce((s, x) => s + x.c.wf.length, 0)
        };
        const sections = [
          ['topic', 'Topic Vocabulary', 'Từ vựng theo chủ đề', counts.topic],
          ['pv', 'Phrasal Verbs', 'Cụm động từ', counts.pv],
          ['ppc', 'Phrases, Patterns & Collocations', 'Cụm từ, Collocations & Cấu trúc', counts.ppc],
          ['idiom', 'Idioms', 'Thành ngữ', counts.idiom],
          ['wf', 'Word Formation', 'Cấu tạo từ', counts.wf]
        ].filter(x => x[3] > 0);
        if (secFilter !== 'all' && !sections.some(x => x[0] === secFilter)) secFilter = 'all';

        body.innerHTML = `
          <div class="bk-bar">
            <p class="muted sm"><b>${totalDestV} mục từ vựng</b> ${unitIdx >= 0 ? `trong ${esc(units[unitIdx].unit)}: ${esc(units[unitIdx].title)}` : `theo ${vocabUs.length} Vocabulary Units`} — chia theo đúng các mục trong sách Destination.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn ghost sm do-vquiz">Làm bài tập chuẩn sách</button>
              <button class="btn primary sm play-book-vocab">${EP.icon('gamepad', 16)} Chơi game bộ từ này</button>
            </div>
          </div>
          ${sections.length > 1 ? `
          <div class="dest-sec-bar" role="tablist" aria-label="Các mục từ vựng trong sách">
            <button class="dest-sec-pill ${secFilter === 'all' ? 'on' : ''}" data-sf="all">Tất cả các mục (${totalDestV})</button>
            ${sections.map(([k, enLbl, , cnt]) => `<button class="dest-sec-pill ${secFilter === k ? 'on' : ''}" data-sf="${k}">${esc(enLbl)} (${cnt})</button>`).join('')}
          </div>` : ''}
          ${clsList.map(({ u, c }) => `
            <div class="unit-block">
              <div class="ub-head"><b>${esc(u.unit)}</b> <span>${esc(u.title)}</span></div>
              ${(secFilter === 'all' || secFilter === 'topic') && c.topic.length ? `
                <div class="dest-cat-head"><span class="dest-cat-tag">Topic Vocabulary</span><small>${c.topic.length} từ vựng chủ đề</small></div>
                <div class="vocab-cards">${c.topic.map(renderVocabCard).join('')}</div>` : ''}
              ${(secFilter === 'all' || secFilter === 'pv') && c.pv.length ? `
                <div class="dest-cat-head"><span class="dest-cat-tag pv">Phrasal Verbs</span><small>${c.pv.length} cụm động từ</small></div>
                <div class="vocab-cards">${c.pv.map(renderVocabCard).join('')}</div>` : ''}
              ${(secFilter === 'all' || secFilter === 'ppc') && c.ppc.length ? `
                <div class="dest-cat-head"><span class="dest-cat-tag ppc">Phrases, Patterns & Collocations</span><small>${c.ppc.length} cụm & cấu trúc</small></div>
                <div class="vocab-cards">${c.ppc.map(renderVocabCard).join('')}</div>` : ''}
              ${(secFilter === 'all' || secFilter === 'idiom') && c.idiom.length ? `
                <div class="dest-cat-head"><span class="dest-cat-tag idiom">Idioms</span><small>${c.idiom.length} thành ngữ</small></div>
                <div class="vocab-cards">${c.idiom.map(renderVocabCard).join('')}</div>` : ''}
              ${(secFilter === 'all' || secFilter === 'wf') && c.wf.length ? `
                <div class="dest-cat-head"><span class="dest-cat-tag wf">Word Formation</span><small>${c.wf.length} họ từ gốc</small></div>
                <div class="wf-grid">${c.wf.map(w => `
                  <div class="wf-card">
                    <b class="wf-root">${esc(w.root.toUpperCase())}</b>
                    <span class="wf-arrow">→</span>
                    <span class="wf-forms">${esc(w.forms)}</span>
                  </div>`).join('')}</div>` : ''}
            </div>`).join('')}`;

        $$('.dest-sec-pill', body).forEach(btn => btn.onclick = () => {
          EP.sfx.click(); secFilter = btn.dataset.sf; renderVocab(body);
        });
      } else {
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
              <div class="vocab-cards">${(u.vocab || []).map(renderVocabCard).join('')}</div>
            </div>`).join('')}`;
      }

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
      const us = b.group === 'dest' ? activeUnits().filter(u => EP.destUnitType(u) !== 'vocab') : activeUnits();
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

    /* ----- 5. BÀI TẬP BỔ TRỢ (CHUẨN SÁCH DESTINATION A–F HOẶC GLOBAL SUCCESS) ----- */
    function renderDestExercises(body, us) {
      const exSet = EP.buildDestExercises(us, units);
      const gapGroups = [];
      const mcqGroups = [];
      let secIdx = 0;
      const secLetter = () => String.fromCharCode(65 + secIdx++);

      const renderGapBlock = (letter, title, instr, items, isWf) => {
        if (!items.length) return '';
        const gId = gapGroups.length;
        gapGroups.push({ items, isWf });
        const bank = !isWf ? [...items].map(x => x.v.en).sort((a, c) => a.localeCompare(c)) : [];
        return `
          <div class="dest-ex-sec">
            <div class="dest-ex-head"><span class="dest-ex-badge">Exercise ${letter}</span><h3>${esc(title)}</h3></div>
            <p class="muted sm" style="margin:0 0 10px">${esc(instr)}</p>
            ${bank.length ? `<div class="word-bank">${bank.map(w => `<span class="wb-chip">${esc(w)}</span>`).join('')}</div>` : ''}
            <div class="fill-list">${items.map((it, idx) => `
              <article class="study-card fill-card" data-gid="${gId}" data-fi="${idx}">
                <div class="sc-num">${letter}.${idx + 1} ${isWf ? `· Từ gốc: <b class="wf-cap">${esc(it.root)}</b>` : `· Gợi ý nghĩa: ${esc(it.v.vi)}`}</div>
                <p class="sc-q">${esc(isWf ? it.prompt : it.masked)}</p>
                <div class="fill-row">
                  <input class="input fill-in" placeholder="${isWf ? 'Gõ dạng từ đúng (Word Formation)...' : 'Điền từ/cụm từ phù hợp...'}" autocomplete="off" spellcheck="false">
                  <button class="btn primary sm fill-chk">Kiểm tra</button>
                </div>
                <div class="fill-fb"></div>
              </article>`).join('')}</div>
          </div>`;
      };

      const renderMcqBlock = (letter, title, instr, items) => {
        if (!items.length) return '';
        const mId = mcqGroups.length;
        mcqGroups.push(items);
        return `
          <div class="dest-ex-sec">
            <div class="dest-ex-head"><span class="dest-ex-badge">${esc('Exercise ' + letter)}</span><h3>${esc(title)}</h3></div>
            <p class="muted sm" style="margin:0 0 10px">${esc(instr)}</p>
            <div class="ex-list">${items.map((ex, idx) => `
              <article class="study-card ex-card" data-mid="${mId}" data-idx="${idx}">
                <div class="sc-num">${letter}.${idx + 1} · ${esc(ex.tag || '')}</div>
                <p class="sc-q">${esc(ex.q)}</p>
                <div class="mini-mcq">
                  ${ex.o.map((opt, k) => `<button class="mini-opt" data-k="${k}">${esc(opt)}</button>`).join('')}
                </div>
                <div class="ex-fb"></div>
              </article>`).join('')}</div>
          </div>`;
      };

      const blocks = [
        renderGapBlock(secLetter(), 'Topic Vocabulary — Complete using the words in the box', 'Chọn từ trong khung Word Bank và điền dạng đúng vào chỗ trống (chuẩn bài tập mục A trong sách).', exSet.partA, false),
        exSet.partB.length >= 4
          ? renderGapBlock(secLetter(), 'Phrasal Verbs — Complete using the correct form of the phrasal verbs', 'Hoàn thành câu với cụm động từ thích hợp từ bảng gợi ý (chuẩn bài tập mục Phrasal Verbs).', exSet.partB, false)
          : renderMcqBlock(secLetter(), 'Phrasal Verbs — Circle the correct phrasal verb', 'Chọn cụm động từ đúng hoàn thành mỗi câu sau.', exSet.partB_mcq),
        renderMcqBlock(secLetter(), 'Phrases, Patterns & Collocations — Circle the correct word/phrase', 'Chọn cụm từ, giới từ hoặc collocation chuẩn xác nhất cho mỗi câu.', exSet.partC),
        exSet.partD.length >= 3
          ? renderGapBlock(secLetter(), 'Idioms — Complete the sentences using the correct idiom', 'Hoàn thành câu với thành ngữ tương ứng trong khung.', exSet.partD, false)
          : renderMcqBlock(secLetter(), 'Idioms — Choose the correct idiom', 'Chọn thành ngữ đúng với ngữ cảnh và nghĩa cho sẵn.', exSet.partD_mcq),
        renderGapBlock(secLetter(), 'Word Formation — Use the word given in CAPITALS to form a word that fits', 'Dùng từ gốc IN HOA để tạo từ cùng họ (Word Formation chuẩn Cambridge FCE/CAE/CPE).', exSet.partE, true),
        renderMcqBlock(secLetter(), 'Grammar & Exam Practice — Choose the correct answer', 'Bài tập trọng tâm Ngữ pháp & Luyện đề theo đúng chuyên đề của Unit.', exSet.partF)
      ].filter(Boolean);

      const totalQ = gapGroups.reduce((s, g) => s + g.items.length, 0) + mcqGroups.reduce((s, m) => s + m.length, 0);
      let correctCount = 0;

      body.innerHTML = `
        <div class="bk-bar">
          <p class="muted sm">Bộ bài tập chuẩn sách <b>${esc(b.title)}</b> (${totalQ} câu chia theo từng mục A–${String.fromCharCode(64 + blocks.length)}).</p>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <span class="hud-chip ex-score">0 / ${totalQ} đúng</span>
            <button class="btn ghost sm new-set">Đổi bộ câu mới</button>
            <button class="btn ghost sm dl-ex">${EP.icon('download', 15)} Tải phiếu Word</button>
          </div>
        </div>
        ${blocks.join('')}`;

      $('.new-set', body).onclick = () => { EP.sfx.click(); renderDestExercises(body, us); };
      $('.dl-ex', body).onclick = () => { EP.sfx.click(); EP.exportBookWord(b, unitIdx); EP.toast('Đang tải file Word phiếu bài tập chuẩn sách + đáp án!', 'ok'); };

      const bumpScore = () => { $('.ex-score', body).textContent = `${correctCount} / ${totalQ} đúng`; };

      $$('.fill-card', body).forEach(card => {
        const g = gapGroups[+card.dataset.gid];
        const it = g.items[+card.dataset.fi];
        const inp = $('.fill-in', card), chk = $('.fill-chk', card), fb = $('.fill-fb', card);
        const verify = () => {
          const val = inp.value.trim().toLowerCase();
          if (!val) return;
          inp.disabled = true; chk.disabled = true;
          let ok = false;
          if (g.isWf) {
            const validList = it.allForms.toLowerCase().split(/[\/,]/).map(s => s.trim()).filter(Boolean);
            ok = validList.includes(val);
            if (ok) {
              correctCount++; bumpScore(); EP.sfx.correct(); EP.state.xp += 5; EP.save();
              fb.innerHTML = `<div class="tip ok">Chính xác! <b>${esc(it.root)}</b> → <b>${esc(it.allForms)}</b>.</div>`;
            } else {
              EP.sfx.wrong();
              fb.innerHTML = `<div class="tip no">Đáp án chuẩn: <b>${esc(it.allForms)}</b> (từ gốc: ${esc(it.root)}).</div>`;
            }
          } else {
            const accept = [it.answer.toLowerCase(), it.v.en.toLowerCase()];
            ok = accept.includes(val);
            if (ok) {
              correctCount++; bumpScore(); EP.sfx.correct(); EP.state.xp += 5; EP.save();
              fb.innerHTML = `<div class="tip ok">Chính xác! <b>${esc(it.v.en)}</b> ${esc(it.v.ipa || '')} = ${esc(it.v.vi)}.</div>`;
            } else {
              EP.sfx.wrong();
              fb.innerHTML = `<div class="tip no">Đáp án: <b>${esc(it.answer)}</b> (${esc(it.v.en)} = ${esc(it.v.vi)}). Câu đầy đủ: "${esc(it.v.ex)}"</div>`;
            }
          }
        };
        chk.onclick = verify;
        inp.onkeydown = e => { if (e.key === 'Enter') verify(); };
      });

      $$('.ex-card', body).forEach(card => {
        const ex = mcqGroups[+card.dataset.mid][+card.dataset.idx];
        const fb = $('.ex-fb', card);
        $$('.mini-opt', card).forEach(btn => btn.onclick = () => {
          const k = +btn.dataset.k;
          $$('.mini-opt', card).forEach(x => x.disabled = true);
          if (k === ex.a) {
            correctCount++; bumpScore(); btn.classList.add('ok'); EP.sfx.correct(); EP.state.xp += 5; EP.save();
            fb.innerHTML = `<div class="tip ok">Chính xác! ${esc(ex.tip || '')}</div>`;
          } else {
            btn.classList.add('no');
            card.querySelector(`[data-k="${ex.a}"]`).classList.add('ok');
            EP.sfx.wrong();
            fb.innerHTML = `<div class="tip no">Chưa đúng. ${esc(ex.tip || '')}</div>`;
          }
        });
      });
    }

    function renderExercises(body) {
      const us = activeUnits();
      if (b.group === 'dest') return renderDestExercises(body, us);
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
