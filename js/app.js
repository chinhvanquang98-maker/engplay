/* =========================================================
   EngPlay – ỨNG DỤNG: điều hướng, màn hình, bộ chạy trò chơi
   ========================================================= */
(function () {
  const { $, $$, esc, h, shuffle, vnd } = EP.u;
  const C = EP.CONFIG;
  const AVATARS = ['#173a6a', '#e0602b', '#1b8a57', '#7a3e9d', '#c4372d', '#0f7c8a', '#b7791f', '#475569'];
  const avHtml = (color, name) => `<span class="av" style="background:${/^#/.test(color || '') ? color : '#173a6a'}">${esc(((name || 'A').trim()[0] || 'A').toUpperCase())}</span>`;
  EP.hasContact = k => { const v = EP.CONFIG.CONTACT[k]; return !!v && !/0000|yourpage|example|support@engplay\.vn/.test(v); };
  EP.ACH_ICON = { first: 'flag', p10: 'gamepad', p50: 'gamepad', p200: 'gamepad', perfect: 'target', perfect10: 'target', s3: 'flame', s7: 'flame', s30: 'flame', w50: 'book', w150: 'book', m100: 'award', all: 'grid', lv5: 'star', lv10: 'star', rich: 'coin', vip: 'crown' };
  const GOALS = [{ xp: 30, name: 'Nhẹ nhàng', t: '5 phút/ngày' }, { xp: 60, name: 'Đều đặn', t: '10 phút/ngày' }, { xp: 120, name: 'Chăm chỉ', t: '20 phút/ngày' }, { xp: 200, name: 'Siêu tốc', t: '30+ phút/ngày' }];
  let deferredInstall = null;

  /* ---------------- Tiện ích giao diện ---------------- */
  EP.toast = function (msg, type = '') {
    const root = $('#toast-root');
    const t = h(`<div class="toast ${type}">${msg}</div>`);
    root.appendChild(t);
    setTimeout(() => t.classList.add('out'), 2600);
    setTimeout(() => t.remove(), 3000);
  };
  EP.modal = function (html, { onMount, dismissable = true, cls = '' } = {}) {
    const root = $('#modal-root');
    const m = h(`<div class="modal-wrap"><div class="modal ${cls}" role="dialog" aria-modal="true">${dismissable ? '<button class="modal-x" aria-label="Đóng">✕</button>' : ''}${html}</div></div>`);
    const close = () => { m.classList.add('out'); setTimeout(() => m.remove(), 200); document.removeEventListener('keydown', esc); };
    const esc = e => { if (e.key === 'Escape' && dismissable) close(); };
    if (dismissable) { m.addEventListener('click', e => { if (e.target === m) close(); }); m.querySelector('.modal-x').onclick = close; document.addEventListener('keydown', esc); }
    root.appendChild(m);
    onMount && onMount(m.querySelector('.modal'), close);
    return close;
  };
  EP.confirm = (title, text, okLabel = 'Đồng ý', danger = false) => new Promise(res => {
    EP.modal(`<h3>${title}</h3><p class="muted">${text}</p><div class="row-btns"><button class="btn ghost c-no">Huỷ</button><button class="btn ${danger ? 'danger' : 'primary'} c-yes">${okLabel}</button></div>`, {
      onMount(m, close) { m.querySelector('.c-no').onclick = () => { close(); res(false); }; m.querySelector('.c-yes').onclick = () => { close(); res(true); }; }
    });
  });
  const starsHtml = n => `<span class="stars">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}">★</i>`).join('')}</span>`;
  const ring = (pct, inner, size = 64, color = 'var(--primary)') => {
    const r = size / 2 - 5, c = 2 * Math.PI * r;
    return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-bg"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-fg" style="stroke:${color};stroke-dasharray:${c};stroke-dashoffset:${c * (1 - Math.min(1, pct))}"/></svg><div class="ring-in">${inner}</div></div>`;
  };
  const isLockedGame = g => g.premium && !EP.isPremium();
  const isLockedTopic = t => !t.free && !EP.isPremium() && t.id !== 'review';
  const goal = () => (EP.state.profile && EP.state.profile.goal) || 60;

  /* ---------------- Điều hướng ---------------- */
  EP.go = route => { if (location.hash === route) render(); else location.hash = route; };
  function render() {
    if (EP.current) EP.stopGame();
    EP.rollDay();
    const view = $('#view');
    document.body.classList.remove('in-game');
    if (!EP.state.profile) return renderOnboarding(view);
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const r = parts[0] || 'home';
    setTab(r);
    updateTopbar();
    view.scrollTop = 0; window.scrollTo(0, 0);
    const map = { home: renderHome, path: EP.renderRoadmap, rank: EP.renderRank, games: renderGames, learn: renderLearn, topic: () => renderTopic(view, parts[1]), book: () => EP.renderBookDetail(view, parts[1], upsell, parts[2]), awards: renderAwards, profile: renderProfile, premium: renderPremium, play: () => startFromRoute(parts[1], parts[2]) };
    (map[r] || renderHome)(view);
    if (EP.renderDesktopChrome) EP.renderDesktopChrome(r);
  }
  function setTab(r) {
    const tab = { home: 'home', games: 'games', learn: 'learn', topic: 'learn', book: 'learn', awards: 'awards', profile: 'profile', premium: 'profile' }[r] || 'home';
    $$('.tabbar a').forEach(a => a.classList.toggle('active', a.dataset.tab === tab));
  }
  function updateTopbar() {
    const s = EP.state, L = EP.levelInfo();
    $('#tb-streak').innerHTML = `${EP.icon('flame', 16)}<b>${s.streak.count}</b>`;
    $('#tb-coins').innerHTML = `${EP.icon('coin', 16)}<b>${s.coins}</b>`;
    $('#tb-level').innerHTML = `${EP.icon('star', 16)}<b>${L.level}</b>`;
    $('#tb-pro').classList.toggle('hidden', EP.isPremium());
    $('#tb-vip').classList.toggle('hidden', !EP.isPremium());
  }

  /* ---------------- Onboarding ---------------- */
  function renderOnboarding(view) {
    document.body.classList.add('in-game');
    const d = { name: '', avatar: AVATARS[0], level: 1, goal: 60 };
    let step = 0;
    const steps = [
      () => `<div class="ob-hero"><div class="ob-logo">${EP.logoMark(60)}</div><h1>${esc(C.APP_NAME)}</h1><p class="lead">${esc(C.TAGLINE)}</p>
        <ul class="ob-points"><li><b>${EP.GAMES.length} trò chơi</b> tương tác: nghe, nói, đọc, viết</li><li><b>${EP.ALL_WORDS.length}+ từ vựng</b> theo ${EP.TOPICS.length} chủ đề, có hình minh hoạ</li><li>Chấm phát âm bằng nhận diện giọng nói</li><li>Luyện thi Cambridge, IELTS, TOEIC</li></ul></div>`,
      () => `<h2>Bạn tên là gì?</h2><input class="input big ob-name" maxlength="20" placeholder="Nhập tên của bạn" value="${esc(d.name)}"><h3 class="mt">Chọn màu đại diện</h3><div class="avatar-grid">${AVATARS.map(a => `<button class="avatar-opt ${a === d.avatar ? 'on' : ''}" data-a="${a}">${avHtml(a, d.name)}</button>`).join('')}</div>`,
      () => `<h2>Trình độ tiếng Anh hiện tại?</h2><div class="opt-list">${EP.LEVELS.map(l => `<button class="opt ${d.level === l.id ? 'on' : ''}" data-l="${l.id}"><span class="opt-ic" style="background:${l.color}">${l.id}</span><span><b>${l.name}</b><small>${l.en} · ${['Mới bắt đầu, biết rất ít từ', 'Biết từ cơ bản, câu đơn giản', 'Giao tiếp được, muốn nâng cao', 'Từ vựng C1–C2, ôn thi Cambridge, IELTS, TOEIC'][l.id - 1] || ''}</small></span></button>`).join('')}</div>`,
      () => `<h2>Mục tiêu mỗi ngày</h2><div class="opt-list">${GOALS.map(g => `<button class="opt ${d.goal === g.xp ? 'on' : ''}" data-g="${g.xp}"><span class="opt-ic">${EP.icon('target', 20)}</span><span><b>${g.name}</b><small>${g.t} · ${g.xp} XP</small></span></button>`).join('')}</div>`
    ];
    function draw() {
      view.innerHTML = `<div class="onboard"><div class="ob-dots">${steps.map((_, i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div><div class="ob-body pop-in">${steps[step]()}</div>
        <div class="ob-actions">${step > 0 ? '<button class="btn ghost ob-back">← Quay lại</button>' : '<span></span>'}<button class="btn primary big ob-next">${step === 0 ? 'Bắt đầu' : step === steps.length - 1 ? 'Hoàn tất ✓' : 'Tiếp tục →'}</button></div></div>`;
      const nm = $('.ob-name', view); if (nm) { nm.focus(); nm.oninput = () => d.name = nm.value; }
      $$('.avatar-opt', view).forEach(b => b.onclick = () => { d.avatar = b.dataset.a; $$('.avatar-opt', view).forEach(x => x.classList.toggle('on', x === b)); EP.sfx.click(); });
      $$('[data-l]', view).forEach(b => b.onclick = () => { d.level = +b.dataset.l; draw(); EP.sfx.click(); });
      $$('[data-g]', view).forEach(b => b.onclick = () => { d.goal = +b.dataset.g; draw(); EP.sfx.click(); });
      const back = $('.ob-back', view); if (back) back.onclick = () => { step--; draw(); };
      $('.ob-next', view).onclick = () => {
        EP.sfx.unlock(); EP.sfx.click();
        if (step === 1 && !d.name.trim()) { EP.toast('Hãy nhập tên của bạn để tiếp tục'); return; }
        if (step < steps.length - 1) { step++; draw(); return; }
        EP.state.profile = { name: d.name.trim().slice(0, 20), avatar: d.avatar, level: d.level, goal: d.goal, created: Date.now() };
        EP.save(); EP.sfx.win(); EP.confetti();
        location.hash = '#/home'; render();
        EP.toast(`Chào mừng ${esc(EP.state.profile.name)}! Hãy chơi trò đầu tiên nhé.`, 'ok');
      };
      if (nm) nm.onkeydown = e => { if (e.key === 'Enter') $('.ob-next', view).click(); };
    }
    draw();
  }

  /* ---------------- Thẻ trò chơi ---------------- */
  function gameCard(g) {
    const locked = isLockedGame(g);
    const plays = EP.state.stats.games[g.id] || 0;
    return `<button class="game-card ${locked ? 'locked' : ''}" data-game="${g.id}" style="--gc:${g.color}">
      <div class="gc-icon">${EP.icon(g.id, 24)}</div>
      <div class="gc-body"><div class="gc-name">${esc(g.name)}</div><div class="gc-en">${esc(g.en)}</div><div class="gc-desc">${esc(g.desc)}</div></div>
      ${locked ? `<span class="badge pro">${EP.icon('lock', 11)} PRO</span>` : plays ? `<span class="badge soft">${plays} lượt</span>` : '<span class="badge new">Mới</span>'}
    </button>`;
  }
  function bindGameCards(root) { $$('[data-game]', root).forEach(b => b.onclick = () => { EP.sfx.click(); chooseGame(EP.gameById(b.dataset.game)); }); }

  function chooseGame(g, preset) {
    if (isLockedGame(g)) return upsell(`Trò "${g.name}" dành cho thành viên Premium`);
    if (g.topic === false) return pickLevel(g);
    if (preset) return EP.go(`#/play/${g.id}/${preset}`);
    pickTopic(g);
  }
  function reviewTopic() {
    let ws = EP.weakWords(20);
    if (ws.length < 6) return null;
    return { id: 'review', name: 'Review', vi: 'Từ cần ôn', icon: '🔁', color: '#f43f5e', level: 1, words: ws };
  }
  function pickTopic(g) {
    const rv = reviewTopic();
    const list = (rv ? [rv] : []).concat(EP.TOPICS.filter(t => !t.hidden));
    EP.modal(`<div class="sheet-head"><span class="gc-icon sm" style="--gc:${g.color}">${EP.icon(g.id, 22)}</span><div><h3>${esc(g.name)}</h3><p class="muted">Chọn chủ đề để chơi</p></div></div>
      <div class="topic-grid compact">${list.map(t => {
        const b = EP.state.best[g.id + ':' + t.id];
        const lk = isLockedTopic(t);
        return `<button class="topic-card ${lk ? 'locked' : ''}" data-t="${t.id}" style="--tc:${t.color}"><span class="tc-icon">${t.icon}</span><span class="tc-name">${esc(t.vi)}</span><span class="tc-en">${esc(t.name)}</span>${lk ? `<span class="lock">${EP.icon('lock', 15)}</span>` : b ? starsHtml(b.stars) : `<span class="tc-count">${t.words.length} từ</span>`}</button>`;
      }).join('')}</div>`, {
      cls: 'sheet',
      onMount(m, close) {
        $$('[data-t]', m).forEach(b => b.onclick = () => {
          const t = b.dataset.t;
          const tp = t === 'review' ? rv : EP.topicById(t);
          if (isLockedTopic(tp)) { close(); return upsell(`Chủ đề "${tp.vi}" dành cho thành viên Premium`); }
          close(); EP.go(`#/play/${g.id}/${t}`);
        });
      }
    });
  }
  function pickLevel(g) {
    EP.modal(`<div class="sheet-head"><span class="gc-icon sm" style="--gc:${g.color}">${EP.icon(g.id, 22)}</span><div><h3>${esc(g.name)}</h3><p class="muted">Chọn cấp độ</p></div></div>
      <div class="opt-list">${EP.LEVELS.map(l => { const b = EP.state.best[g.id + ':L' + l.id]; return `<button class="opt" data-l="${l.id}"><span class="opt-ic" style="background:${l.color}">${l.id}</span><span><b>${l.name}</b><small>${l.en}</small></span>${b ? starsHtml(b.stars) : ''}</button>`; }).join('')}</div>`, {
      cls: 'sheet',
      onMount(m, close) { $$('[data-l]', m).forEach(b => b.onclick = () => { close(); EP.go(`#/play/${g.id}/L${b.dataset.l}`); }); }
    });
  }
  function upsell(reason) {
    EP.modal(`<div class="upsell"><div class="up-crown">${EP.icon('crown', 34)}</div><h3>${esc(reason)}</h3><p class="muted">Mở khoá toàn bộ <b>${EP.GAMES.length} trò chơi</b>, <b>${EP.TOPICS.length} chủ đề</b> và luyện phát âm AI.</p>
      ${!EP.state.trialUsed ? '<button class="btn gold block up-trial">🎁 Dùng thử miễn phí 3 ngày</button>' : ''}
      <button class="btn primary block mt-s up-go">Xem các gói Premium</button></div>`, {
      onMount(m, close) {
        const tr = $('.up-trial', m); if (tr) tr.onclick = () => { close(); startTrial(); };
        $('.up-go', m).onclick = () => { close(); EP.go('#/premium'); };
      }
    });
  }
  function startTrial() {
    if (EP.startTrial()) { EP.sfx.win(); EP.confetti(); EP.toast('🎁 Đã kích hoạt 3 ngày Premium miễn phí!', 'ok'); render(); }
    else EP.toast('Bạn đã dùng thử rồi. Nâng cấp để tiếp tục nhé!');
  }

  /* ---------------- Trang chủ ---------------- */
  function renderHome(view) {
    const s = EP.state, p = s.profile, L = EP.levelInfo();
    const dpct = s.daily.xp / goal();
    const dc = EP.dailyChallenge();
    const rv = reviewTopic();
    const hour = new Date().getHours();
    const hello = hour < 11 ? 'Chào buổi sáng' : hour < 14 ? 'Chào buổi trưa' : hour < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
    const featured = EP.GAMES.slice(0, 6);
    view.innerHTML = `
      <section class="hero-card">
        <div class="hc-left">
          <div class="avatar-xl">${avHtml(p.avatar, p.name)}</div>
          <div><div class="muted sm">${hello},</div><h2 class="hc-name">${esc(p.name)}</h2><div class="rank">${EP.rank(L.level)} · Cấp ${L.level}</div>
          <div class="xpbar"><i style="width:${L.pct}%"></i></div><div class="muted xs">${L.cur}/${L.need} XP để lên cấp ${L.level + 1}</div></div>
        </div>
        <div class="hc-right">${ring(dpct, `<b>${Math.min(999, Math.round(dpct * 100))}%</b><small>mục tiêu</small>`, 84, dpct >= 1 ? 'var(--ok)' : 'var(--primary)')}</div>
      </section>

      <div class="stat-row">
        <div class="stat">${EP.icon('flame', 18)}<b>${s.streak.count}</b><small>ngày liên tiếp</small></div>
        <div class="stat">${EP.icon('chart', 18)}<b>${s.daily.xp}</b><small>XP hôm nay</small></div>
        <div class="stat">${EP.icon('book', 18)}<b>${EP.learnedCount()}</b><small>từ đã học</small></div>
      </div>

      ${!EP.isPremium() ? `<section class="promo"><div><b>${EP.icon('crown', 17)} Mở khoá toàn bộ ${EP.GAMES.length} trò, ${(EP.BOOKS || []).length} giáo trình & ${EP.TOPICS.filter(t => !t.hidden).length} chủ đề</b><p>${s.trialUsed ? 'Chỉ từ ' + vnd(C.PLANS[0].price) + '/tháng hoặc ' + vnd(C.PLANS[C.PLANS.length - 1].price) + ' dùng vĩnh viễn' : 'Dùng thử 3 ngày miễn phí – không cần thanh toán'}</p></div><button class="btn gold promo-btn">${s.trialUsed ? 'Nâng cấp' : 'Dùng thử'}</button></section>` : ''}

      <section class="challenge ${dc.done ? 'done' : ''}" style="--gc:${dc.game.color}">
        <div class="ch-badge">Thử thách hôm nay</div>
        <div class="ch-body"><div class="ch-icons">${EP.icon(dc.game.id, 22)}<span>${dc.topic.icon}</span></div>
        <div><b>${esc(dc.game.name)}</b> · ${esc(dc.topic.vi)}<div class="muted sm">${dc.done ? 'Đã hoàn thành – quay lại vào ngày mai.' : 'Thưởng gấp đôi XP và 30 xu'}</div></div></div>
        ${dc.done ? '' : '<button class="btn primary ch-go">Chơi ngay</button>'}
      </section>

      ${rv ? `<section class="review-card"><div><b>Ôn tập ${rv.words.length} từ hay sai</b><p class="muted sm">Ôn lại những từ bạn còn nhầm để nhớ lâu hơn</p></div><button class="btn ghost rv-go">Ôn ngay</button></section>` : ''}

      <div class="sec-head"><h3>Trò chơi nổi bật</h3><a href="#/games" class="link">Tất cả ${EP.GAMES.length} trò →</a></div>
      <div class="game-grid">${featured.map(gameCard).join('')}</div>

      <div class="sec-head"><h3>7 ngày qua</h3></div>
      ${weekChart()}

      <div class="sec-head"><h3>Giáo trình tự học</h3><a href="#/learn" class="link">Tất cả ${(EP.BOOKS || []).length} cuốn →</a></div>
      <div class="topic-strip">${(EP.BOOKS || []).slice(0, 8).map(b => `<a class="chip-topic ${!b.free && !EP.isPremium() ? 'locked' : ''}" href="#/book/${b.id}"><b>${esc(b.badge)}</b> ${esc(b.title)}${!b.free && !EP.isPremium() ? ' ' + EP.icon('lock', 12) : ''}</a>`).join('')}</div>

      <div class="sec-head"><h3>Học theo chủ đề</h3><a href="#/learn" class="link">Xem tất cả →</a></div>
      <div class="topic-strip">${EP.TOPICS.slice(0, 10).map(t => `<a class="chip-topic ${isLockedTopic(t) ? 'locked' : ''}" href="#/topic/${t.id}" style="--tc:${t.color}"><span>${t.icon}</span>${esc(t.vi)}${isLockedTopic(t) ? ' ' + EP.icon('lock', 12) : ''}</a>`).join('')}</div>
      ${installBanner()}
    `;
    bindGameCards(view);
    const pb = $('.promo-btn', view); if (pb) pb.onclick = () => s.trialUsed ? EP.go('#/premium') : startTrial();
    const cg = $('.ch-go', view); if (cg) cg.onclick = () => EP.go(`#/play/${dc.game.id}/${dc.topic.id}?c`);
    const rg = $('.rv-go', view); if (rg) rg.onclick = () => pickReviewGame();
    bindInstall(view);
  }
  function pickReviewGame() {
    const ok = EP.GAMES.filter(g => g.topic !== false && !isLockedGame(g) && ['quiz', 'listen', 'match', 'scramble', 'spelling', 'speak'].includes(g.id));
    EP.modal(`<h3>🔁 Ôn tập bằng trò nào?</h3><div class="game-grid one">${ok.map(gameCard).join('')}</div>`, {
      cls: 'sheet', onMount(m, close) { $$('[data-game]', m).forEach(b => b.onclick = () => { close(); EP.go(`#/play/${b.dataset.game}/review`); }); }
    });
  }
  function weekChart() {
    const days = []; const now = new Date();
    for (let i = 6; i >= 0; i--) { const d = new Date(now); d.setDate(now.getDate() - i); days.push(d); }
    const vals = days.map(d => EP.state.days[EP.u.today(d)] || 0);
    const max = Math.max(goal(), ...vals);
    const wd = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    return `<div class="week">${days.map((d, i) => `<div class="wk-col ${i === 6 ? 'today' : ''}"><div class="wk-val">${vals[i] || ''}</div><div class="wk-bar"><i style="height:${Math.max(4, vals[i] / max * 100)}%" class="${vals[i] >= goal() ? 'met' : ''}"></i></div><div class="wk-d">${wd[d.getDay()]}</div></div>`).join('')}</div><p class="muted xs center">Cột xanh = đạt mục tiêu ${goal()} XP/ngày</p>`;
  }
  function installBanner() { return deferredInstall ? `<section class="install"><span class="install-ic">${EP.icon('phone', 24)}</span><div><b>Cài ${esc(C.APP_NAME)} lên máy</b><p class="muted sm">Mở nhanh như ứng dụng, chơi cả khi không có mạng</p></div><button class="btn primary inst-btn">Cài đặt</button></section>` : ''; }
  function bindInstall(root) { const b = $('.inst-btn', root); if (b) b.onclick = async () => { if (!deferredInstall) return; deferredInstall.prompt(); await deferredInstall.userChoice; deferredInstall = null; render(); }; }

  /* ---------------- Tất cả trò chơi ---------------- */
  function renderGames(view) {
    view.innerHTML = `<div class="page-head"><h2>🎮 Kho trò chơi</h2><p class="muted">${EP.GAMES.length} trò chơi luyện đủ 4 kỹ năng</p></div>
      ${EP.GAME_CATS.map(c => { const gs = EP.GAMES.filter(g => g.cat === c.id); return gs.length ? `<div class="sec-head"><h3>${c.icon} ${c.name}</h3></div><div class="game-grid">${gs.map(gameCard).join('')}</div>` : ''; }).join('')}`;
    bindGameCards(view);
  }

  /* ---------------- Thư viện từ vựng & Giáo trình ---------------- */
  let learnMode = 'books';
  function topicProgress(t) { const n = t.words.filter(w => EP.state.words[w.en] && EP.state.words[w.en].c > 0).length; return { n, pct: n / t.words.length }; }
  function renderLearn(view) {
    const pubTopics = EP.TOPICS.filter(t => !t.hidden);
    view.innerHTML = `<div class="page-head"><h2>Giáo trình & Từ vựng</h2><p class="muted">Global Success lớp 1–9 theo Unit, Destination B1–C2 và ${pubTopics.length} chủ đề từ vựng</p></div>
      <div class="seg-tabs">
        <button class="seg-tab ${learnMode === 'books' ? 'on' : ''}" data-m="books">Giáo trình (${(EP.BOOKS || []).length} cuốn)</button>
        <button class="seg-tab ${learnMode === 'topics' ? 'on' : ''}" data-m="topics">Chủ đề từ vựng (${pubTopics.length})</button>
      </div>
      <div class="learn-body"></div>`;
    $$('.seg-tab', view).forEach(b => b.onclick = () => { EP.sfx.click(); learnMode = b.dataset.m; renderLearn(view); });
    const body = $('.learn-body', view);
    if (learnMode === 'books' && EP.renderBooksCatalog) {
      body.innerHTML = EP.renderBooksCatalog();
    } else {
      body.innerHTML = EP.LEVELS.map(l => `<div class="sec-head"><h3><span class="lv-dot" style="background:${l.color}"></span>${l.name} <small class="muted">${l.en}</small></h3></div>
        <div class="topic-grid">${pubTopics.filter(t => t.level === l.id).map(t => { const pr = topicProgress(t); const lk = isLockedTopic(t); return `<a class="topic-card ${lk ? 'locked' : ''}" href="#/topic/${t.id}" style="--tc:${t.color}"><span class="tc-icon">${t.icon}</span><span class="tc-name">${esc(t.vi)}</span><span class="tc-en">${esc(t.name)}</span>${lk ? `<span class="lock">${EP.icon('lock', 15)}</span>` : `<span class="tc-bar"><i style="width:${pr.pct * 100}%"></i></span><span class="tc-count">${pr.n}/${t.words.length}</span>`}</a>`; }).join('')}</div>`).join('');
    }
  }
  function renderTopic(view, id) {
    const t = EP.topicById(id);
    if (!t) return EP.go('#/learn');
    if (isLockedTopic(t)) { renderLearn(view); return upsell(`Chủ đề "${t.vi}" dành cho thành viên Premium`); }
    let idx = 0;
    view.innerHTML = `<div class="page-head row"><a href="#/learn" class="icon-btn" aria-label="Quay lại">←</a><div><h2>${t.icon} ${esc(t.vi)}</h2><p class="muted">${esc(t.name)} · ${t.words.length} từ</p></div></div>
      <div class="flash-wrap"><button class="nav-arrow prev" aria-label="Trước">‹</button><div class="flashcard" tabindex="0"><div class="fc-inner"><div class="fc-front"></div><div class="fc-back"></div></div></div><button class="nav-arrow next" aria-label="Sau">›</button></div>
      <div class="fc-meta"><span class="fc-idx"></span><span class="muted sm">Chạm thẻ để lật · 🔊 để nghe</span></div>
      <div class="row-btns"><button class="btn primary play-topic">${EP.icon('gamepad', 16)} Chơi với chủ đề này</button><button class="btn ghost dl-topic-word">${EP.icon('download', 16)} Tải file Word (.doc)</button></div>
      <div class="sec-head"><h3>Danh sách từ</h3></div>
      <div class="word-list">${t.words.map((w, i) => { const st = EP.state.words[w.en]; const lvl = !st ? 0 : st.c >= 3 && st.c > st.w ? 3 : st.c >= 1 ? (st.c > st.w ? 2 : 1) : 0; return `<div class="word-row" data-i="${i}"><span class="wr-emoji">${w.emoji}</span><div class="wr-text"><b>${esc(w.en)}</b><span class="muted">${esc(w.vi)}</span></div><span class="mastery m${lvl}" title="Mức độ thuộc"><i></i><i></i><i></i></span><button class="icon-btn speak" data-w="${esc(w.en)}" aria-label="Nghe">🔊</button></div>`; }).join('')}</div>`;
    const fc = $('.flashcard', view);
    const show = () => {
      const w = t.words[idx];
      $('.fc-front', view).innerHTML = `<div class="fc-emoji">${w.emoji}</div><div class="fc-word">${esc(w.en)}</div><button class="icon-btn speak fc-say">🔊</button>`;
      $('.fc-back', view).innerHTML = `<div class="fc-emoji sm">${w.emoji}</div><div class="fc-vi">${esc(w.vi)}</div><div class="muted">${esc(w.en)}</div>`;
      $('.fc-idx', view).textContent = `${idx + 1} / ${t.words.length}`;
      fc.classList.remove('flipped');
      $('.fc-say', view).onclick = e => { e.stopPropagation(); EP.speak(w.en); };
      EP.speak(w.en);
    };
    fc.onclick = () => { fc.classList.toggle('flipped'); EP.sfx.click(); };
    $('.prev', view).onclick = () => { idx = (idx - 1 + t.words.length) % t.words.length; show(); };
    $('.next', view).onclick = () => { idx = (idx + 1) % t.words.length; show(); };
    fc.onkeydown = e => { if (e.key === 'ArrowRight') $('.next', view).click(); else if (e.key === 'ArrowLeft') $('.prev', view).click(); else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); fc.click(); } };
    $$('.word-row .speak', view).forEach(b => b.onclick = () => EP.speak(b.dataset.w));
    $$('.word-row', view).forEach(r => r.addEventListener('click', e => { if (e.target.closest('.speak')) return; idx = +r.dataset.i; show(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
    $('.dl-topic-word', view).onclick = () => { EP.sfx.click(); EP.exportTopicWord(t); EP.toast('Đang tải file Word bảng từ vựng & 10 câu bài tập!', 'ok'); };
    $('.play-topic', view).onclick = () => {
      const gs = EP.GAMES.filter(g => g.topic !== false);
      EP.modal(`<h3>Chọn trò chơi · ${t.icon} ${esc(t.vi)}</h3><div class="game-grid one">${gs.map(gameCard).join('')}</div>`, {
        cls: 'sheet', onMount(m, close) { $$('[data-game]', m).forEach(b => b.onclick = () => { const g = EP.gameById(b.dataset.game); close(); if (isLockedGame(g)) return upsell(`Trò "${g.name}" dành cho thành viên Premium`); EP.go(`#/play/${g.id}/${t.id}`); }); }
      });
    };
    // vuốt trái/phải trên điện thoại
    let sx = null;
    fc.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
    fc.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) { e.preventDefault(); $(dx < 0 ? '.next' : '.prev', view).click(); } sx = null; });
    show();
  }

  /* ---------------- Thành tích ---------------- */
  function renderAwards(view) {
    const s = EP.state, st = s.stats;
    const acc = st.correct + st.wrong ? Math.round(st.correct / (st.correct + st.wrong) * 100) : 0;
    const got = EP.ACHIEVEMENTS.filter(a => s.ach[a.id]).length;
    view.innerHTML = `<div class="page-head"><h2>🏆 Thành tích</h2><p class="muted">Đã mở ${got}/${EP.ACHIEVEMENTS.length} huy hiệu</p></div>
      <div class="stats-grid">
        <div class="stat big">${EP.icon('gamepad', 18)}<b>${st.plays}</b><small>lượt chơi</small></div>
        <div class="stat big">${EP.icon('target', 18)}<b>${acc}%</b><small>độ chính xác</small></div>
        <div class="stat big">${EP.icon('book', 18)}<b>${EP.learnedCount()}</b><small>từ đã học</small></div>
        <div class="stat big">${EP.icon('award', 18)}<b>${EP.masteredCount()}</b><small>từ thuộc lòng</small></div>
        <div class="stat big">${EP.icon('flame', 18)}<b>${s.streak.best}</b><small>chuỗi dài nhất</small></div>
        <div class="stat big">${EP.icon('chart', 18)}<b>${s.xp}</b><small>tổng XP</small></div>
      </div>
      <div class="sec-head"><h3>📊 Hoạt động 7 ngày</h3></div>${weekChart()}
      <div class="sec-head"><h3>🎖️ Huy hiệu</h3></div>
      <div class="ach-grid">${EP.ACHIEVEMENTS.map(a => `<div class="ach ${s.ach[a.id] ? 'on' : ''}"><div class="ach-ic">${EP.icon(EP.ACH_ICON[a.id] || 'award', 20)}</div><b>${esc(a.name)}</b><small>${esc(a.desc)}</small></div>`).join('')}</div>`;
  }

  /* ---------------- Hồ sơ & Cài đặt ---------------- */
  function renderProfile(view) {
    const s = EP.state, p = s.profile, L = EP.levelInfo(), lic = s.license;
    const label = EP.licenseLabel();
    const exp = lic && lic.expires ? new Date(lic.expires).toLocaleDateString('vi-VN') : '';
    view.innerHTML = `<div class="profile-head"><button class="avatar-xl edit-av" title="Đổi màu đại diện">${avHtml(p.avatar, p.name)}</button><div><h2>${esc(p.name)} ${EP.isPremium() ? '<span class="vip-tag">' + EP.icon('crown', 12) + ' ' + esc(label) + '</span>' : ''}</h2><div class="rank">${EP.rank(L.level)} · Cấp ${L.level} · ${s.xp} XP</div><button class="link edit-name">✏️ Đổi tên</button></div></div>

      <section class="card premium-box ${EP.isPremium() ? 'active' : ''}">
        ${EP.isPremium() ? `<div><b>👑 ${esc(label)}</b><p class="muted sm">${lic.expires ? 'Hết hạn: ' + exp : 'Vĩnh viễn – cảm ơn bạn đã ủng hộ!'}</p></div><button class="btn ghost go-prem">Gia hạn</button>` :
          `<div><b>Bạn đang dùng bản miễn phí</b><p class="muted sm">Nâng cấp để mở khoá toàn bộ nội dung</p></div><button class="btn gold go-prem">👑 Nâng cấp</button>`}
      </section>

      <div class="sec-head"><h3>⚙️ Cài đặt học tập</h3></div>
      <section class="card settings">
        <label class="set-row"><span>🎚️ Trình độ</span><select class="sel-level">${EP.LEVELS.map(l => `<option value="${l.id}" ${p.level === l.id ? 'selected' : ''}>${l.name}</option>`).join('')}</select></label>
        <label class="set-row"><span>🎯 Mục tiêu/ngày</span><select class="sel-goal">${GOALS.map(g => `<option value="${g.xp}" ${p.goal === g.xp ? 'selected' : ''}>${g.name} (${g.xp} XP)</option>`).join('')}</select></label>
        <label class="set-row"><span>🗣️ Giọng đọc</span><select class="sel-voice"><option value="en-US" ${s.settings.voice === 'en-US' ? 'selected' : ''}>🇺🇸 Anh – Mỹ</option><option value="en-GB" ${s.settings.voice === 'en-GB' ? 'selected' : ''}>🇬🇧 Anh – Anh</option></select></label>
        <label class="set-row"><span>🐢 Tốc độ đọc</span><input type="range" class="rng-rate" min="0.5" max="1.2" step="0.05" value="${s.settings.rate}"></label>
        <label class="set-row"><span>🔔 Âm thanh hiệu ứng</span><input type="checkbox" class="sw tg-sound" ${s.settings.sound ? 'checked' : ''}></label>
        <label class="set-row"><span>🌙 Giao diện tối</span><input type="checkbox" class="sw tg-dark" ${s.settings.theme === 'dark' ? 'checked' : ''}></label>
        <button class="set-row btn-row test-voice"><span>🔊 Nghe thử giọng đọc</span><span>›</span></button>
      </section>

      <div class="sec-head"><h3>💾 Dữ liệu</h3></div>
      <section class="card settings">
        <button class="set-row btn-row exp"><span>⬇️ Sao lưu tiến trình (tải file)</span><span>›</span></button>
        <label class="set-row btn-row"><span>⬆️ Khôi phục từ file sao lưu</span><input type="file" accept=".json,application/json" class="imp hidden"><span>›</span></label>
        <button class="set-row btn-row reset danger-text"><span>🗑️ Xoá toàn bộ dữ liệu</span><span>›</span></button>
      </section>
      ${installBanner()}
      <div class="sec-head"><h3>💬 Hỗ trợ</h3></div>
      <section class="card settings">
        ${EP.hasContact('ZALO') ? `<a class="set-row btn-row" href="${esc(C.CONTACT.ZALO)}" target="_blank" rel="noopener"><span>Chat Zalo</span><span>›</span></a>` : ''}
        ${EP.hasContact('FACEBOOK') ? `<a class="set-row btn-row" href="${esc(C.CONTACT.FACEBOOK)}" target="_blank" rel="noopener"><span>Facebook Messenger</span><span>›</span></a>` : ''}
        ${EP.hasContact('EMAIL') ? `<a class="set-row btn-row" href="mailto:${esc(C.CONTACT.EMAIL)}"><span>${esc(C.CONTACT.EMAIL)}</span><span>›</span></a>` : ''}
      </section>
      <p class="center muted xs mt">${esc(C.APP_NAME)} v${C.VERSION} · Made with ❤️ in Vietnam</p>`;
    $('.go-prem', view).onclick = () => EP.go('#/premium');
    $('.edit-name', view).onclick = () => EP.modal(`<h3>Đổi tên</h3><input class="input big nm" maxlength="20" value="${esc(p.name)}"><button class="btn primary block mt sv">Lưu</button>`, { onMount(m, close) { const i = $('.nm', m); i.focus(); i.select(); const sv = () => { if (i.value.trim()) { p.name = i.value.trim(); EP.save(); close(); render(); } }; $('.sv', m).onclick = sv; i.onkeydown = e => e.key === 'Enter' && sv(); } });
    $('.edit-av', view).onclick = () => EP.modal(`<h3>Chọn màu đại diện</h3><div class="avatar-grid">${AVATARS.map(a => `<button class="avatar-opt ${a === p.avatar ? 'on' : ''}" data-a="${a}">${avHtml(a, p.name)}</button>`).join('')}</div>`, { onMount(m, close) { $$('[data-a]', m).forEach(b => b.onclick = () => { p.avatar = b.dataset.a; EP.save(); close(); render(); }); } });
    $('.sel-level', view).onchange = e => { p.level = +e.target.value; EP.save(); EP.toast('Đã lưu trình độ'); };
    $('.sel-goal', view).onchange = e => { p.goal = +e.target.value; EP.save(); EP.toast('Đã lưu mục tiêu'); };
    $('.sel-voice', view).onchange = e => { s.settings.voice = e.target.value; EP.save(); EP.speak('Hello! Nice to meet you.'); };
    $('.rng-rate', view).onchange = e => { s.settings.rate = +e.target.value; EP.save(); EP.speak('This is my reading speed.'); };
    $('.tg-sound', view).onchange = e => { s.settings.sound = e.target.checked; EP.save(); EP.sfx.correct(); };
    $('.tg-dark', view).onchange = e => { s.settings.theme = e.target.checked ? 'dark' : 'light'; EP.save(); applyTheme(); };
    $('.test-voice', view).onclick = () => EP.speak('Welcome to ' + C.APP_NAME + '. Let\'s learn English together!');
    $('.exp', view).onclick = () => {
      const blob = new Blob([JSON.stringify(EP.state, null, 1)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `engplay-backup-${EP.u.today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };
    $('.imp', view).onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => { try { const d = JSON.parse(rd.result); if (!d || !d.profile) throw 0; localStorage.setItem(EP.STORE_KEY, JSON.stringify(d)); EP.load(); applyTheme(); EP.toast('✅ Đã khôi phục dữ liệu', 'ok'); render(); } catch (er) { EP.toast('File không hợp lệ', 'err'); } };
      rd.readAsText(f);
    };
    $('.reset', view).onclick = async () => {
      if (await EP.confirm('Xoá toàn bộ dữ liệu?', 'Tiến trình, XP, huy hiệu sẽ bị xoá. Mã Premium vẫn được giữ lại.', 'Xoá hết', true)) {
        const keep = { license: EP.state.license, trialUsed: EP.state.trialUsed, orderId: EP.state.orderId };
        EP.state = Object.assign(EP.defaultState(), keep); EP.save(); location.hash = '#/home'; render();
      }
    };
    bindInstall(view);
  }

  /* ---------------- Premium / Thanh toán ---------------- */
  function renderPremium(view) {
    const s = EP.state;
    if (!s.orderId) { s.orderId = 'EP' + Array.from({ length: 6 }, () => EP.LIC_ALPHA[Math.floor(Math.random() * 32)]).join(''); EP.save(); }
    let plan = C.PLANS.find(p => p.best) || C.PLANS[0];
    const benefits = [
      ['gamepad', `Toàn bộ ${EP.GAMES.length} trò chơi`, 'Đánh vần, Xếp câu, Ngữ pháp, Mưa từ vựng, Tìm chữ, Thi thử…'],
      ['book', `Trọn bộ ${(EP.BOOKS || []).length} giáo trình`, 'Global Success 1–9 đủ Unit + Review & Destination B1 (42 Units), B2 (28 Units), C1–C2'],
      ['download', 'Tải file Word (.doc) không giới hạn', 'Xuất bảng từ vựng IPA, ngữ pháp, ngữ âm & phiếu bài tập có đáp án chuẩn in A4'],
      ['mic', 'Luyện phát âm bằng giọng nói', 'Nhận diện giọng nói và chấm điểm từng từ'],
      ['coin', `Tặng ngay +${C.VIP_BONUS_COINS || 500} xu VIP`, 'Mở khoá huy hiệu Thành viên VIP và toàn bộ chủ đề nâng cao'],
      ['offline', 'Học không cần mạng · Không quảng cáo', 'Cài lên máy và học mọi lúc mọi nơi']
    ];
    view.innerHTML = `<div class="prem-hero"><div class="up-crown">${EP.icon('crown', 34)}</div><h2>${esc(C.APP_NAME)} Premium</h2><p>Mở khoá toàn bộ trò chơi, chủ đề và bộ đề luyện thi.</p>
        ${EP.isPremium() ? `<div class="vip-tag big">Bạn đang dùng: ${esc(EP.licenseLabel())}</div>` : ''}</div>
      <div class="benefits">${benefits.map(b => `<div class="bf"><span>${EP.icon(b[0], 20)}</span><div><b>${b[1]}</b><small>${b[2]}</small></div></div>`).join('')}</div>
      <div class="sec-head"><h3>Chọn gói phù hợp</h3></div>
      <div class="plans">${C.PLANS.map(p => `<button class="plan ${p === plan ? 'on' : ''} ${p.best ? 'best' : ''}" data-p="${p.id}">${p.best ? '<span class="plan-tag">Phổ biến nhất</span>' : ''}<b>${esc(p.name)}</b><div class="plan-price">${vnd(p.price)}<small>${esc(p.period)}</small></div><small class="muted">${esc(p.note)}</small></button>`).join('')}</div>
      ${!s.trialUsed && !EP.isPremium() ? '<button class="btn ghost block trial-btn">🎁 Chưa chắc? Dùng thử miễn phí 3 ngày</button>' : ''}
      <section class="card pay">
        <h3>💳 Thanh toán chuyển khoản</h3>
        <div class="pay-grid">
          <div class="qr-box"><img class="qr" alt="Mã QR thanh toán" loading="lazy"><small class="muted">Quét bằng app ngân hàng bất kỳ</small></div>
          <div class="pay-info">
            <div class="pi-row"><span>Ngân hàng</span><b>${esc(C.BANK.BANK_NAME)}</b></div>
            <div class="pi-row"><span>Số tài khoản</span><b>${esc(C.BANK.ACCOUNT_NO)}</b><button class="copy" data-c="${esc(C.BANK.ACCOUNT_NO)}">Sao chép</button></div>
            ${C.BANK.ACCOUNT_NAME ? `<div class="pi-row"><span>Chủ tài khoản</span><b>${esc(C.BANK.ACCOUNT_NAME)}</b></div>` : ''}
            <div class="pi-row"><span>Số tiền</span><b class="amt"></b></div>
            <div class="pi-row"><span>Nội dung</span><b class="memo"></b><button class="copy memo-copy">Sao chép</button></div>
          </div>
        </div>
        <ol class="steps"><li>Quét mã VietQR hoặc chuyển khoản đúng <b>số tiền</b> và <b>nội dung</b> ở trên</li><li>Bấm nút <b>"Tôi đã chuyển khoản"</b> bên dưới để xác nhận đơn hàng</li><li>Nhận <b>link kích hoạt 1 chạm</b> (hoặc mã 12 ký tự) và mở khoá toàn bộ ưu đãi VIP ngay lập tức</li></ol>
        <button class="btn primary block mt paid-btn">${EP.icon('check', 17)} Tôi đã chuyển khoản — Xác nhận nhận ưu đãi</button>
        <div class="row-btns">${EP.hasContact('ZALO') ? `<a class="btn ghost" href="${esc(C.CONTACT.ZALO)}" target="_blank" rel="noopener">Gửi qua Zalo</a>` : ''}${EP.hasContact('FACEBOOK') ? `<a class="btn ghost" href="${esc(C.CONTACT.FACEBOOK)}" target="_blank" rel="noopener">Messenger</a>` : ''}</div>
        <a class="btn primary block mt card-link hidden" target="_blank" rel="noopener">🌍 Thanh toán bằng thẻ quốc tế</a>
      </section>
      <section class="card activate">
        <h3>🔑 Nhập mã kích hoạt</h3>
        <form class="act-form"><input class="input code-in" placeholder="XXXX-XXXX-XXXX" maxlength="16" autocapitalize="characters" spellcheck="false"><button class="btn primary">Kích hoạt</button></form>
        <p class="muted xs">Mỗi mã dùng cho 1 thiết bị. Gia hạn sẽ được cộng dồn thời gian.</p>
      </section>
      <p class="center muted xs">${['PHONE', 'EMAIL'].filter(EP.hasContact).length ? 'Cần hỗ trợ? ' + ['PHONE', 'EMAIL'].filter(EP.hasContact).map(k => esc(C.CONTACT[k])).join(' · ') : ''}</p>`;
    const upd = () => {
      $$('.plan', view).forEach(b => b.classList.toggle('on', b.dataset.p === plan.id));
      const memo = `${s.orderId} ${plan.id}`;
      $('.amt', view).textContent = vnd(plan.price);
      $('.memo', view).textContent = memo;
      $('.memo-copy', view).dataset.c = memo;
      const B = C.BANK;
      const acctParam = B.ACCOUNT_NAME ? `&accountName=${encodeURIComponent(B.ACCOUNT_NAME)}` : '';
      $('.qr', view).src = `https://img.vietqr.io/image/${encodeURIComponent(B.BANK_ID)}-${encodeURIComponent(B.ACCOUNT_NO)}-compact2.png?amount=${plan.price}&addInfo=${encodeURIComponent(memo)}${acctParam}`;
      const link = C.PAYMENT_LINKS && C.PAYMENT_LINKS[plan.id];
      const cl = $('.card-link', view); cl.classList.toggle('hidden', !link); if (link) cl.href = link;
    };
    $('.qr', view).onerror = function () { this.replaceWith(h('<div class="qr qr-off">📶<small>Cần mạng để hiện mã QR</small></div>')); };
    $$('.plan', view).forEach(b => b.onclick = () => { plan = C.PLANS.find(p => p.id === b.dataset.p); EP.sfx.click(); upd(); });
    $$('.copy', view).forEach(b => b.onclick = () => { const v = b.dataset.c; (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(() => EP.toast('📋 Đã sao chép: ' + esc(v))).catch(() => EP.toast(esc(v))); });
    $('.paid-btn', view).onclick = async () => {
      const memo = `${s.orderId} ${plan.id}`;
      // Nếu chủ shop đã gắn cổng xác minh giao dịch tự động (SePay / Casso / Apps Script)
      if (C.AUTO_VERIFY_URL) {
        const btn = $('.paid-btn', view);
        btn.disabled = true; btn.textContent = 'Đang kiểm tra giao dịch ngân hàng...';
        try {
          const url = `${C.AUTO_VERIFY_URL}${C.AUTO_VERIFY_URL.includes('?') ? '&' : '?'}order=${encodeURIComponent(s.orderId)}&plan=${encodeURIComponent(plan.id)}&amount=${plan.price}`;
          const res = await fetch(url).then(r => r.json());
          if (res && res.paid && res.code) {
            const act = EP.activate(res.code);
            if (act.ok) { showVipSuccess(act); updateTopbar(); return; }
          }
          EP.toast('Chưa thấy tiền vào tài khoản. Vui lòng đợi 30 giây rồi bấm lại nhé!');
        } catch (err) {
          EP.toast('Không kết nối được cổng kiểm tra tự động. Hãy gửi xác nhận thủ công bên dưới.');
        } finally { btn.disabled = false; btn.innerHTML = `${EP.icon('check', 17)} Tôi đã chuyển khoản — Xác nhận nhận ưu đãi`; }
      }
      const msg = `Chào ${C.APP_NAME}, mình vừa chuyển khoản ${vnd(plan.price)} nâng cấp ${plan.name}.\n- Ngân hàng: ${C.BANK.BANK_NAME} (${C.BANK.ACCOUNT_NO})\n- Nội dung CK: ${memo}\nNhờ shop gửi link/mã kích hoạt giúp mình nhé!`;
      EP.modal(`<div class="upsell">
        <div class="up-crown">${EP.icon('check', 34)}</div>
        <h3>Đã ghi nhận yêu cầu thanh toán</h3>
        <p class="muted sm">Đơn hàng <b>${esc(memo)}</b> · <b>${esc(plan.name)}</b> (${vnd(plan.price)})</p>
        <textarea class="input mt-s" rows="4" readonly style="font-size:.84rem;text-align:left">${esc(msg)}</textarea>
        <button class="btn primary block mt-s cp-confirm">Sao chép thông tin xác nhận</button>
        ${!s.trialUsed && !EP.isPremium() ? '<button class="btn gold block mt-s tr-now">Mở khoá tạm 3 ngày dùng thử ngay trong lúc chờ mã</button>' : ''}
        <p class="muted xs mt-s">Sau khi nhận link kích hoạt, chỉ cần bấm vào link (hoặc dán mã vào ô bên dưới) là mở khoá toàn bộ ưu đãi + tặng ngay ${C.VIP_BONUS_COINS || 500} xu VIP.</p>
      </div>`, {
        onMount(m, close) {
          $('.cp-confirm', m).onclick = () => { (navigator.clipboard ? navigator.clipboard.writeText(msg) : Promise.reject()).then(() => EP.toast('Đã sao chép! Hãy gửi cho chủ shop để nhận link kích hoạt ngay.', 'ok')).catch(() => EP.toast('Hãy bôi đen và sao chép nội dung trên.')); };
          const tn = $('.tr-now', m); if (tn) tn.onclick = () => { close(); startTrial(); };
        }
      });
    };
    const tb = $('.trial-btn', view); if (tb) tb.onclick = startTrial;
    const ci = $('.code-in', view);
    ci.oninput = () => { const n = EP.normalizeCode(ci.value).slice(0, 12); ci.value = n.match(/.{1,4}/g) ? n.match(/.{1,4}/g).join('-') : ''; };
    $('.act-form', view).onsubmit = e => {
      e.preventDefault();
      const r = EP.activate(ci.value);
      if (!r.ok) { EP.sfx.wrong(); ci.classList.add('shake'); setTimeout(() => ci.classList.remove('shake'), 400); return EP.toast(r.msg, 'err'); }
      showVipSuccess(r);
      updateTopbar();
    };
    upd();
  }

  function showVipSuccess(r) {
    EP.sfx.level(); EP.confetti(200);
    EP.modal(`<div class="upsell">
      <div class="up-crown">${EP.icon('crown', 34)}</div>
      <h3>Kích hoạt ${esc(r.plan.name)} thành công!</h3>
      <p>Toàn bộ ưu đãi VIP đã được mở khoá cho thiết bị của bạn:</p>
      <ul class="ob-points" style="margin:12px 0">
        <li><b>14 trò chơi</b> & 27 chủ đề từ vựng đã mở khoá</li>
        <li><b>12 giáo trình</b> Global Success 1–9 & Destination B1–C2</li>
        <li><b>Tải file Word (.doc)</b> phiếu bài tập không giới hạn</li>
        ${r.bonus ? `<li><b>+${r.bonus} xu thưởng</b> chào mừng thành viên VIP</li>` : ''}
      </ul>
      <button class="btn primary block ok-go">Vào học ngay</button>
    </div>`, { onMount(m, close) { $('.ok-go', m).onclick = () => { close(); EP.go('#/learn'); }; } });
  }

  /* =========================================================
     BỘ CHẠY TRÒ CHƠI
     ========================================================= */
  function startFromRoute(gid, tidRaw) {
    const challenge = /\?c$/.test(tidRaw || '');
    const tid = (tidRaw || '').replace(/\?c$/, '');
    const g = EP.gameById(gid);
    if (!g) return EP.go('#/games');
    if (isLockedGame(g)) { EP.go('#/games'); return setTimeout(() => upsell(`Trò "${g.name}" dành cho thành viên Premium`), 50); }
    let topic, level;
    if (g.topic === false) {
      level = Math.min(EP.LEVELS.length, Math.max(1, parseInt((tid || '').replace('L', ''), 10) || EP.state.profile.level));
      topic = { id: 'L' + level, vi: EP.LEVELS[level - 1].name, name: EP.LEVELS[level - 1].en, icon: '🎚️', words: EP.ALL_WORDS, level };
    } else {
      topic = tid === 'review' ? reviewTopic() : EP.topicById(tid);
      if (!topic) return EP.go('#/games');
      if (isLockedTopic(topic)) { EP.go('#/games'); return setTimeout(() => upsell(`Chủ đề "${topic.vi}" dành cho thành viên Premium`), 50); }
      level = topic.level;
    }
    const lim = C.FREE_DAILY_PLAYS;
    if (lim > 0 && !EP.isPremium() && EP.state.daily.plays >= lim) { EP.go('#/home'); return setTimeout(() => upsell(`Bạn đã chơi hết ${lim} lượt miễn phí hôm nay`), 50); }
    runGame(g, topic, level, challenge);
  }

  function runGame(game, topic, level, challenge) {
    const view = $('#view');
    document.body.classList.add('in-game');
    EP.state.last = { g: game.id, t: topic.id }; EP.save();
    view.innerHTML = `<div class="play" style="--gc:${game.color}">
      <div class="play-top">
        <button class="icon-btn quit" aria-label="Thoát">✕</button>
        <div class="pbar"><i></i></div>
        <div class="play-stat"></div>
        <div class="score-chip">${EP.icon('star', 14)} <b class="score">0</b></div>
      </div>
      <div class="play-title"><span>${EP.icon(game.id, 16)} ${esc(game.name)}</span><span class="muted">${topic.icon} ${esc(topic.vi)}</span>${challenge ? '<span class="badge gold-b">🏆 Thử thách x2</span>' : ''}</div>
      <div class="combo hidden"></div>
      <div class="stage"></div>
      <div class="flashmsg"></div>
    </div>`;
    const stage = $('.stage', view);
    const S = { alive: true, timers: [], intervals: [], cleanups: [], score: 0, combo: 0, maxCombo: 0, good: 0, bad: 0, t0: Date.now() };
    const comboEl = $('.combo', view), scoreEl = $('.score', view), flashEl = $('.flashmsg', view);
    let flashT = null;
    const api = {
      stage, topic, level, challenge,
      words: shuffle(topic.words),
      alive: () => S.alive,
      progress(cur, total) { $('.pbar i', view).style.width = Math.min(100, cur / Math.max(1, total) * 100) + '%'; },
      setStat(html) { $('.play-stat', view).innerHTML = html; },
      good(word, pts = 10) {
        if (!S.alive) return;
        S.good++; S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
        const bonus = S.combo >= 3 ? Math.min(S.combo, 10) : 0;
        S.score += pts + bonus;
        scoreEl.textContent = S.score; scoreEl.parentNode.classList.remove('bump'); void scoreEl.offsetWidth; scoreEl.parentNode.classList.add('bump');
        if (word) EP.recordWord(word.en, true);
        EP.sfx.correct();
        if (S.combo >= 3) { comboEl.textContent = `🔥 Combo x${S.combo}`; comboEl.classList.remove('hidden', 'pop-in'); void comboEl.offsetWidth; comboEl.classList.add('pop-in'); if (S.combo % 5 === 0) EP.sfx.combo(S.combo); }
      },
      bad(word) {
        if (!S.alive) return;
        S.bad++; S.combo = 0; comboEl.classList.add('hidden');
        if (word) EP.recordWord(word.en, false);
        EP.sfx.wrong();
        if (navigator.vibrate) try { navigator.vibrate(60); } catch (e) {}
      },
      flash(ok, text, ms = 1400) {
        flashEl.className = 'flashmsg show ' + (ok ? 'ok' : 'no'); flashEl.textContent = text;
        clearTimeout(flashT); flashT = setTimeout(() => flashEl.classList.remove('show'), ms);
      },
      speak: (t, o) => EP.speak(t, o),
      after(ms, fn) { const id = setTimeout(() => { if (S.alive) fn(); }, ms); S.timers.push(id); return id; },
      every(ms, fn) { const id = setInterval(() => { if (S.alive) fn(); }, ms); S.intervals.push(id); return id; },
      raf(fn) { requestAnimationFrame(t => { if (S.alive) fn(t); }); },
      on(el, ev, fn, opt) { el.addEventListener(ev, fn, opt); S.cleanups.push(() => el.removeEventListener(ev, fn, opt)); },
      cleanup(fn) { S.cleanups.push(fn); },
      onKey: null,
      end(o = {}) {
        if (!S.alive) return;
        const correct = o.correct != null ? o.correct : S.good;
        const total = Math.max(1, o.total != null ? o.total : S.good + S.bad);
        EP.stopGame();
        showResults(game, topic, { correct: Math.min(correct, total), total, score: S.score, maxCombo: S.maxCombo, secs: Math.round((Date.now() - S.t0) / 1000) }, challenge);
      }
    };
    EP.current = { api, S, game };
    $('.quit', view).onclick = async () => {
      if (S.good + S.bad === 0 || await EP.confirm('Thoát trò chơi?', 'Kết quả lượt này sẽ không được lưu.', 'Thoát')) { EP.stopGame(); history.length > 1 ? history.back() : EP.go('#/home'); }
    };
    try { game.play(api); }
    catch (e) { console.error(e); EP.toast('Có lỗi khi tải trò chơi 😢', 'err'); }
  }
  EP.stopGame = function () {
    const c = EP.current; if (!c) return;
    c.S.alive = false;
    c.S.timers.forEach(clearTimeout); c.S.intervals.forEach(clearInterval);
    c.S.cleanups.forEach(f => { try { f(); } catch (e) {} });
    EP.tts.stop();
    EP.current = null;
  };

  function showResults(game, topic, r, challenge) {
    const rew = EP.recordResult({ gameId: game.id, topicId: topic.id, correct: r.correct, total: r.total, score: r.score, challenge });
    const view = $('#view');
    document.body.classList.add('in-game');
    const msgs = ['Cố lên, lần sau sẽ tốt hơn! 💪', 'Khá lắm! Tiếp tục luyện nhé! 👍', 'Giỏi quá! Gần hoàn hảo rồi! 🌟', 'Xuất sắc! Hoàn hảo! 🏆'];
    const pct = Math.round(rew.acc * 100);
    const band = game.id === 'exam' ? (pct >= 95 ? 'IELTS 8.5–9.0 · Cambridge C2' : pct >= 85 ? 'IELTS 7.0–8.0 · Cambridge C1' : pct >= 70 ? 'IELTS 5.5–6.5 · Cambridge B2 (FCE)' : pct >= 50 ? 'IELTS 4.0–5.0 · Cambridge B1 (PET)' : 'Dưới IELTS 4.0 · Cambridge A2 (KET)') : '';
    view.innerHTML = `<div class="results pop-in" style="--gc:${game.color}">
      <div class="res-stars">${[1, 2, 3].map(i => `<span class="rs ${i <= rew.stars ? 'on' : ''}" style="--i:${i}">★</span>`).join('')}</div>
      <h2>${msgs[rew.stars]}</h2>
      <p class="muted">${EP.icon(game.id, 15)} ${esc(game.name)} · ${topic.icon} ${esc(topic.vi)}</p>
      ${band ? `<div class="vip-tag big" style="background:var(--primary-soft);color:var(--primary)">Ước tính trình độ (tham khảo): ${band}</div>` : ''}
      <div class="res-grid">
        <div><b>${r.score}</b><small>Điểm${rew.newBest ? ' <span class="nb">KỶ LỤC!</span>' : ''}</small></div>
        <div><b>${pct}%</b><small>Chính xác</small></div>
        <div><b>${r.correct}/${r.total}</b><small>Câu đúng</small></div>
        <div><b>${r.maxCombo}</b><small>Combo max</small></div>
      </div>
      <div class="rewards"><span class="rw xp">+${rew.xp} XP</span><span class="rw coin">+${rew.coins} xu</span>${rew.streakUp ? `<span class="rw fire">Chuỗi ${EP.state.streak.count} ngày</span>` : ''}${rew.isChallenge ? '<span class="rw gold-b">🏆 Thử thách x2</span>' : ''}</div>
      ${rew.newAch.length ? `<div class="new-ach"><div class="muted sm">Huy hiệu mới!</div>${rew.newAch.map(a => `<div class="ach on mini"><span class="ach-ic">${EP.icon(EP.ACH_ICON[a.id] || 'award', 16)}</span><b>${esc(a.name)}</b></div>`).join('')}</div>` : ''}
      <div class="res-btns">
        <button class="btn primary big again">↻ Chơi lại</button>
        ${game.topic !== false ? '<button class="btn ghost other">🗂️ Chủ đề khác</button>' : ''}
        <button class="btn ghost home">🏠 Trang chủ</button>
      </div>
      ${!EP.isPremium() ? `<div class="res-upsell"><span>${EP.icon('crown', 22)}</span><div><b>Muốn học nhanh hơn?</b><small>Mở khoá ${EP.GAMES.filter(g => g.premium).length} trò chơi và ${EP.TOPICS.filter(t => !t.free).length} chủ đề Premium</small></div><button class="btn gold sm go-prem">Xem</button></div>` : ''}
    </div>`;
    if (rew.stars >= 2) { EP.sfx.win(); EP.confetti(rew.stars === 3 ? 180 : 90); } else EP.sfx.lose();
    $('.again', view).onclick = () => runGame(game, topic.id === 'review' ? (reviewTopic() || topic) : topic, topic.level || EP.state.profile.level, false);
    const ot = $('.other', view); if (ot) ot.onclick = () => { EP.go('#/games'); setTimeout(() => chooseGame(game), 60); };
    $('.home', view).onclick = () => EP.go('#/home');
    const gp = $('.go-prem', view); if (gp) gp.onclick = () => EP.go('#/premium');
    updateTopbar();
    if (rew.levelUp) setTimeout(() => { EP.sfx.level(); EP.modal(`<div class="upsell"><div class="up-crown">${EP.icon('star', 34)}</div><h3>Lên cấp ${rew.levelUp}!</h3><p>Danh hiệu: <b>${EP.rank(rew.levelUp)}</b></p><button class="btn primary block lv-ok">Tuyệt vời!</button></div>`, { onMount(m, close) { $('.lv-ok', m).onclick = close; } }); }, 900);
    rew.newAch.forEach((a, i) => setTimeout(() => EP.toast(`${a.icon} Huy hiệu mới: <b>${esc(a.name)}</b>`, 'ok'), 400 + i * 700));
  }

  /* ---------------- Khởi động ---------------- */
  const EMOJI_RE = /[\p{Extended_Pictographic}\u200D\uFE0F]/gu;
  const STRIP_SEL = '.sec-head h3,.page-head h2,.page-head p,.btn,.link,.badge,.hud-chip,.rank,.vip-tag,.promo b,.promo p,.stat small,.set-row > span,.tip,.q-label,.hint,.ob-points li,.upsell h3,.upsell p,.bf b,.ch-badge,.review-card b,.res-upsell b,.rw,.toast,.mic-status,.modal h3,.pay h3,.activate h3,.steps li,.opt b,.opt small,.install b,.challenge .muted';
  EP.deemoji = function (root) {
    root.querySelectorAll(STRIP_SEL).forEach(el => {
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = w.nextNode())) {
        const o = n.nodeValue;
        if (!/[^\x00-\u2000]/.test(o)) continue;
        let v = o.replace(EMOJI_RE, '');
        if (v === o) continue;
        v = v.replace(/ {2,}/g, ' ');
        if (!n.previousSibling) v = v.replace(/^\s+/, '');
        n.nodeValue = v;
      }
    });
  };
  function applyTheme() { document.documentElement.dataset.theme = EP.state.settings.theme; const m = $('meta[name=theme-color]'); if (m) m.content = EP.state.settings.theme === 'dark' ? '#0d1320' : '#173a6a'; }
  EP.boot = function () {
    EP.load(); applyTheme();
    document.title = C.APP_NAME + ' – ' + C.TAGLINE;
    $('#brand').innerHTML = `${EP.logoMark(28)}<span>${esc(C.APP_NAME)}</span>`;
    $('#tabbar').innerHTML = [['home', 'home', 'Trang chủ'], ['games', 'gamepad', 'Trò chơi'], ['learn', 'book', 'Giáo trình'], ['awards', 'trophy', 'Thành tích'], ['profile', 'user', 'Hồ sơ']]
      .map(([t, i, l]) => `<a href="#/${t}" data-tab="${t}">${EP.icon(i, 22)}<small>${l}</small></a>`).join('');
    $('#tb-pro').innerHTML = `${EP.icon('crown', 15)} PRO`;
    $('#tb-vip').innerHTML = `${EP.icon('crown', 15)} VIP`;
    const sic = $('#search-ic'); if (sic) sic.innerHTML = EP.icon('wordsearch', 16);
    if (EP.initSearch) EP.initSearch();
    // Giảm emoji ở các nhãn giao diện (giữ nguyên emoji minh hoạ từ vựng)
    let dt = 0;
    new MutationObserver(() => { cancelAnimationFrame(dt); dt = requestAnimationFrame(() => EP.deemoji(document.body)); }).observe(document.body, { childList: true, subtree: true });
    window.addEventListener('hashchange', render);
    document.addEventListener('keydown', e => {
      const c = EP.current; if (!c || !c.api.onKey) return;
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if ($('#modal-root').children.length) return;
      c.api.onKey(e);
    });
    document.addEventListener('pointerdown', () => EP.sfx.unlock(), { once: true });
    window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; if (!EP.current) { const r = (location.hash || '#/home'); if (/home|profile|^#?\/?$/.test(r)) render(); } });
    $('#tb-pro').onclick = () => EP.go('#/premium');
    $('#tb-vip').onclick = () => EP.go('#/profile');
    $('#tb-streak').onclick = () => EP.toast(`Chuỗi ${EP.state.streak.count} ngày · Kỷ lục ${EP.state.streak.best} ngày. Chơi mỗi ngày để giữ chuỗi nhé.`);
    $('#tb-coins').onclick = () => EP.toast('Xu nhận được khi đạt sao trong trò chơi');
    $('#tb-level').onclick = () => { const L = EP.levelInfo(); EP.toast(`Cấp ${L.level} – ${L.cur}/${L.need} XP để lên cấp`); };
    render();
    // Hỗ trợ kích hoạt 1 chạm qua đường link ?activate=XXXX-XXXX-XXXX
    const actCode = new URLSearchParams(location.search).get('activate');
    if (actCode) {
      if (!EP.state.profile) {
        EP.state.profile = { name: 'Thành viên VIP', avatar: AVATARS[0], level: 2, goal: 60, created: Date.now() };
      }
      const res = EP.activate(actCode);
      try { history.replaceState(null, '', location.pathname + '#/learn'); } catch (e) {}
      render();
      if (res.ok) { showVipSuccess(res); updateTopbar(); }
      else EP.toast(res.msg, 'err');
    }
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
  };
})();
