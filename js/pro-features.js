/* =========================================================
   EngPlay Pro v3.0 – TÍNH NĂNG NỀN TẢNG CHUYÊN NGHIỆP
   1. Thanh điều hướng Sidebar 3 cột (Desktop)
   2. Thanh tìm kiếm toàn cục tức thì (1,000+ từ, sách, game)
   3. Lộ trình học theo chặng (Learning Path Roadmap)
   4. Bảng xếp hạng tuần (Weekly League Leaderboard)
   5. Thanh phụ bên phải (Mục tiêu, Chuỗi ngày, Top tuần)
   ========================================================= */
window.EP = window.EP || {};

(function () {
  const { $, $$, esc } = EP.u;

  /* ---------------- 1. TÌM KIẾM TOÀN CỤC ---------------- */
  let searchIndex = null;
  function buildIndex() {
    if (searchIndex) return searchIndex;
    const items = [];
    // Sách & từng Unit
    (EP.BOOKS || []).forEach(b => {
      items.push({ kind: 'book', title: b.title, sub: b.sub, tag: b.badge, href: `#/book/${b.id}`, q: (b.title + ' ' + b.sub).toLowerCase() });
      const us = EP.bookUnits ? EP.bookUnits(b) : [];
      us.forEach(u => {
        (u.vocab || []).forEach(v => {
          items.push({ kind: 'word', title: v.en, ipa: v.ipa, sub: `${v.vi} · ${b.title} (${u.unit})`, tag: 'Từ vựng', say: v.en, href: `#/book/${b.id}`, q: (v.en + ' ' + v.vi + ' ' + b.title + ' ' + u.unit).toLowerCase() });
        });
      });
    });
    // 14 Trò chơi
    (EP.GAMES || []).forEach(g => {
      items.push({ kind: 'game', title: g.name, sub: g.desc, tag: 'Trò chơi', gameId: g.id, q: (g.name + ' ' + g.en + ' ' + g.desc).toLowerCase() });
    });
    // Từ vựng chủ đề
    const seen = new Set(items.filter(x => x.kind === 'word').map(x => x.title.toLowerCase()));
    (EP.ALL_WORDS || []).forEach(w => {
      if (seen.has(w.en.toLowerCase())) return;
      seen.add(w.en.toLowerCase());
      const tp = EP.topicById(w.topic);
      items.push({ kind: 'word', title: w.en, sub: `${w.vi} · ${tp ? tp.vi : ''}`, tag: 'Từ vựng', say: w.en, href: tp ? `#/topic/${tp.id}` : '#/learn', q: (w.en + ' ' + w.vi).toLowerCase() });
    });
    searchIndex = items;
    return items;
  }

  EP.initSearch = function () {
    const inp = $('#global-search'), drop = $('#search-drop');
    if (!inp || !drop) return;
    inp.oninput = () => {
      const q = inp.value.trim().toLowerCase();
      if (q.length < 2) { drop.classList.add('hidden'); return; }
      const idx = buildIndex();
      const hits = idx.filter(it => it.q.includes(q)).slice(0, 10);
      if (!hits.length) {
        drop.innerHTML = `<div class="sr-sec">Không tìm thấy kết quả cho "${esc(q)}"</div>`;
      } else {
        drop.innerHTML = hits.map((h, i) => `
          <div class="sr-item" data-si="${i}">
            <div class="sr-main">
              <b>${esc(h.title)} ${h.ipa ? `<span class="vc-ipa">${esc(h.ipa)}</span>` : ''}</b>
              <small>${esc(h.sub)}</small>
            </div>
            ${h.say ? `<button class="icon-btn sr-say" data-say="${esc(h.say)}" title="Nghe">${EP.icon('volume', 15)}</button>` : ''}
            <span class="sr-tag">${esc(h.tag)}</span>
          </div>`).join('');
        $$('.sr-say', drop).forEach(b => b.onclick = e => { e.stopPropagation(); EP.speak(b.dataset.say); });
        $$('.sr-item', drop).forEach(el => el.onclick = () => {
          const it = hits[+el.dataset.si];
          drop.classList.add('hidden'); inp.value = '';
          if (it.href) EP.go(it.href);
          else if (it.gameId) EP.go('#/games');
        });
      }
      drop.classList.remove('hidden');
    };
    document.addEventListener('click', e => { if (!e.target.closest('.search-wrap')) drop.classList.add('hidden'); });
  };

  /* ---------------- 2. BẢNG XẾP HẠNG TUẦN (LEAGUE) ---------------- */
  const LEAGUES = [
    { name: 'Giải Đồng', min: 0, color: '#b45309' },
    { name: 'Giải Bạc', min: 150, color: '#64748b' },
    { name: 'Giải Vàng', min: 400, color: '#ca8a04' },
    { name: 'Giải Ngọc Bích', min: 900, color: '#0284c7' },
    { name: 'Giải Kim Cương', min: 1800, color: '#173a6a' }
  ];
  const PEERS = [
    ['Minh Anh', '#173a6a', 420], ['Gia Huy', '#e0602b', 365], ['Khánh Linh', '#1b8a57', 310],
    ['Đức Thắng', '#7a3e9d', 260], ['Ngọc Diệp', '#0f7c8a', 215], ['Bảo Nam', '#c4372d', 170],
    ['Phương Thảo', '#b7791f', 125], ['Hoàng Long', '#475569', 90], ['Tuệ Nhi', '#173a6a', 55]
  ];

  EP.weeklyXp = function () {
    const days = EP.state.days || {};
    let sum = 0; const now = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(now); d.setDate(now.getDate() - i);
      sum += days[EP.u.today(d)] || 0;
    }
    return sum;
  };

  EP.getLeaderboard = function () {
    const myXp = EP.weeklyXp();
    const p = EP.state.profile || { name: 'Bạn', avatar: '#173a6a' };
    const rows = PEERS.map(([name, color, xp]) => ({ name, color, xp, me: false }));
    rows.push({ name: p.name + ' (Bạn)', color: /^#/.test(p.avatar || '') ? p.avatar : '#173a6a', xp: myXp, me: true });
    rows.sort((a, b) => b.xp - a.xp);
    const tier = LEAGUES.slice().reverse().find(l => EP.state.xp >= l.min) || LEAGUES[0];
    return { rows, tier, myRank: rows.findIndex(r => r.me) + 1, myXp };
  };

  EP.renderRank = function (view) {
    const { rows, tier, myRank, myXp } = EP.getLeaderboard();
    view.innerHTML = `
      <div class="league-banner">
        <div>
          <div class="xs" style="opacity:.8;text-transform:uppercase;letter-spacing:.08em">Bảng xếp hạng tuần</div>
          <h2 style="margin:4px 0">${esc(tier.name)}</h2>
          <p class="sm" style="opacity:.88">Bạn đang đứng <b>hạng #${myRank}</b> với <b>${myXp} XP</b> trong 7 ngày qua. Top 5 sẽ lên hạng cuối tuần!</p>
        </div>
        <div style="color:var(--gold)">${EP.icon('trophy', 42)}</div>
      </div>
      <div class="league-tiers">${LEAGUES.map(l => `<span class="tier-pill ${l.name === tier.name ? 'on' : ''}">${esc(l.name)}</span>`).join('')}</div>
      <div class="lb-list">
        ${rows.map((r, i) => {
          const topCls = i === 0 ? 'top1' : i === 1 ? 'top2' : i === 2 ? 'top3' : '';
          const zone = i === 5 ? '<div class="lb-zone">▲ Khu vực thăng hạng (Top 5)</div>' : '';
          return `${zone}<div class="lb-row ${topCls} ${r.me ? 'me' : ''}">
            <span class="lb-rank">${i + 1}</span>
            <span class="lb-av" style="background:${r.color}">${esc(r.name[0].toUpperCase())}</span>
            <span class="lb-name">${esc(r.name)}</span>
            <span class="lb-xp">${r.xp} XP</span>
          </div>`;
        }).join('')}
      </div>`;
  };

  /* ---------------- 3. LỘ TRÌNH HỌC (ROADMAP) ---------------- */
  EP.renderRoadmap = function (view) {
    const stages = [
      { badge: 'Chặng 1 · Tiểu học & Nền tảng (A1)', title: 'Làm quen từ vựng, phát âm chuẩn & mẫu câu đời sống', desc: 'Phù hợp học sinh lớp 1–5 và người mất gốc bắt đầu lại từ con số 0.',
        pct: Math.min(100, Math.round((EP.learnedCount() / 80) * 100)),
        links: [['Global Success 1', '#/book/gs1'], ['Global Success 3', '#/book/gs3'], ['Global Success 5', '#/book/gs5'], ['Đoán nghĩa', '#/games'], ['Nghe & Chọn', '#/games']] },
      { badge: 'Chặng 2 · THCS & Ôn thi vào lớp 10 (A2–B1)', title: 'Nắm chắc 12 Unit SGK, trọng âm, ngữ pháp & đề thi vào 10', desc: 'Học trọn bộ Global Success 6–9 kèm bài Review giữa kỳ & cuối kỳ + tải phiếu Word.',
        pct: Math.min(100, Math.round((EP.state.stats.plays / 15) * 100)),
        links: [['Global Success 6', '#/book/gs6'], ['Global Success 7', '#/book/gs7'], ['Global Success 8', '#/book/gs8'], ['Global Success 9', '#/book/gs9']] },
      { badge: 'Chặng 3 · Luyện thi Cambridge PET / FCE (B1–B2)', title: 'Chinh phục 42 Unit Destination B1 & 28 Unit Destination B2', desc: 'Chuyên sâu Phrasal Verbs, Collocations, Word Formation và bài tập điền từ.',
        pct: Math.min(100, Math.round((EP.masteredCount() / 50) * 100)),
        links: [['Destination B1 (42 Units)', '#/book/dest_b1'], ['Destination B2 (28 Units)', '#/book/dest_b2'], ['Xếp câu', '#/games'], ['Ngữ pháp', '#/games']] },
      { badge: 'Chặng 4 · Học thuật IELTS 7.0–8.5+ (C1–C2)', title: 'Từ vựng C1–C2, Paraphrase & Đề thi thử chấm Band điểm', desc: 'Luyện Destination C1–C2 và chế độ Thi thử Cambridge & IELTS có đồng hồ đếm ngược.',
        pct: EP.state.stats.games && EP.state.stats.games.exam ? Math.min(100, EP.state.stats.games.exam * 25) : 0,
        links: [['Destination C1 & C2', '#/book/dest_c1c2'], ['Thi thử IELTS / Cambridge', '#/play/exam/L4'], ['IELTS C1–C2', '#/topic/ielts_c1']] }
    ];
    view.innerHTML = `<div class="page-head"><h2>Lộ trình tự học bài bản</h2><p class="muted">Đi từng bước rõ ràng từ mất gốc A1 đến ôn thi vào 10, Cambridge & IELTS</p></div>
      <div class="path-list">${stages.map(st => `
        <article class="path-stage">
          <div class="ps-top"><span class="ps-badge">${esc(st.badge)}</span><span class="muted xs"><b>${st.pct}%</b> tiến độ</span></div>
          <h3>${esc(st.title)}</h3>
          <p class="muted sm">${esc(st.desc)}</p>
          <div class="ps-bar"><i style="width:${Math.max(4, st.pct)}%"></i></div>
          <div class="ps-chips">${st.links.map(([lbl, href]) => `<a class="ps-chip" href="${href}">${esc(lbl)} →</a>`).join('')}</div>
        </article>`).join('')}</div>`;
  };

  /* ---------------- 4. SIDEBAR TRÁI & THANH PHỤ PHẢI (DESKTOP) ---------------- */
  EP.renderDesktopChrome = function (activeRoute) {
    const sb = $('#sidebar'), rr = $('#right-rail');
    if (!sb || !rr || !EP.state.profile) return;
    const navItems = [
      ['home', 'home', 'Trang chủ', ''],
      ['path', 'flag', 'Lộ trình học', '4 chặng'],
      ['games', 'gamepad', 'Kho trò chơi', EP.GAMES.length],
      ['learn', 'book', 'Giáo trình & Từ', (EP.BOOKS || []).length],
      ['rank', 'trophy', 'Bảng xếp hạng', ''],
      ['awards', 'award', 'Thành tích', ''],
      ['profile', 'user', 'Hồ sơ & Cài đặt', '']
    ];
    const norm = { topic: 'learn', book: 'learn', premium: 'profile' }[activeRoute] || activeRoute || 'home';
    sb.innerHTML = `
      <nav class="sb-nav" aria-label="Menu chính">
        ${navItems.map(([r, ic, lbl, cnt]) => `<a class="sb-link ${norm === r ? 'active' : ''}" href="#/${r}">${EP.icon(ic, 19)}<span>${lbl}</span>${cnt !== '' ? `<span class="sb-cnt">${cnt}</span>` : ''}</a>`).join('')}
      </nav>
      ${!EP.isPremium() ? `<div class="sb-promo">
        <b>${EP.icon('crown', 17)} Nâng cấp Vĩnh viễn</b>
        <p>Mở khoá đủ 14 game, 12 giáo trình Global Success 1–9 & Destination B1–C2 + tải Word không giới hạn chỉ 100.000đ.</p>
        <a href="#/premium" class="btn gold sm block">Xem ưu đãi VIP</a>
      </div>` : `<div class="rail-card">
        <div class="rail-head"><h4>${EP.icon('crown', 16)} ${esc(EP.licenseLabel())}</h4></div>
        <p class="muted xs">Toàn bộ giáo trình, trò chơi và chức năng tải Word (.doc) đã được mở khoá.</p>
      </div>`}`;

    // Right companion panel
    const s = EP.state, g = (s.profile && s.profile.goal) || 60;
    const pct = Math.min(1, s.daily.xp / g);
    const { rows, tier, myRank } = EP.getLeaderboard();
    const top3 = rows.slice(0, 4);
    const wd = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    const now = new Date();
    const dots = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now); d.setDate(now.getDate() - i);
      const val = s.days[EP.u.today(d)] || 0;
      dots.push(`<div class="sd-i"><span class="sd-c ${val > 0 ? 'on' : ''}">${val > 0 ? '✓' : ''}</span><span>${wd[d.getDay()]}</span></div>`);
    }
    const r = 24, c = 2 * Math.PI * r;
    rr.innerHTML = `
      <div class="rail-card">
        <div class="rail-head"><h4>${EP.icon('target', 16)} Mục tiêu hôm nay</h4><span class="muted xs">${s.daily.xp}/${g} XP</span></div>
        <div class="rail-goal">
          <div class="ring" style="width:58px;height:58px"><svg width="58" height="58"><circle cx="29" cy="29" r="${r}" class="ring-bg"/><circle cx="29" cy="29" r="${r}" class="ring-fg" style="stroke:${pct >= 1 ? 'var(--ok)' : 'var(--primary)'};stroke-dasharray:${c};stroke-dashoffset:${c * (1 - pct)}"/></svg><div class="ring-in"><b style="font-size:.82rem">${Math.round(pct * 100)}%</b></div></div>
          <div><b>${pct >= 1 ? 'Đã đạt mục tiêu!' : `Còn ${Math.max(0, g - s.daily.xp)} XP nữa`}</b><p>Chuỗi hiện tại: ${s.streak.count} ngày liên tiếp</p></div>
        </div>
        <div class="streak-dots">${dots.join('')}</div>
      </div>

      <div class="rail-card">
        <div class="rail-head"><h4>${EP.icon('trophy', 16)} ${esc(tier.name)}</h4><a href="#/rank" class="link xs">Xem tất cả</a></div>
        <div style="display:grid;gap:8px">${top3.map((row, idx) => `
          <div style="display:flex;align-items:center;gap:8px;font-size:.84rem;${row.me ? 'font-weight:700;color:var(--primary)' : ''}">
            <span class="muted" style="width:16px">#${idx + 1}</span>
            <span class="lb-av" style="width:26px;height:26px;font-size:.74rem;background:${row.color}">${esc(row.name[0].toUpperCase())}</span>
            <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(row.name)}</span>
            <b>${row.xp} XP</b>
          </div>`).join('')}</div>
        <p class="muted xs" style="margin-top:10px">Hạng của bạn: <b>#${myRank}</b> tuần này</p>
      </div>`;
  };
})();
