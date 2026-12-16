/* =========================================================
   EngPlay – CORE: tiện ích, lưu trữ, âm thanh, giọng nói,
   tiến trình (XP/level/streak), thành tích, bản quyền.
   ========================================================= */
window.EP = window.EP || {};

/* ---------------- Tiện ích ---------------- */
EP.u = {
  $: (s, r = document) => r.querySelector(s),
  $$: (s, r = document) => Array.from(r.querySelectorAll(s)),
  shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  sample(a, n) { return EP.u.shuffle(a).slice(0, n); },
  pick(a) { return a[Math.floor(Math.random() * a.length)]; },
  rand(min, max) { return Math.random() * (max - min) + min; },
  esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); },
  today(d = new Date()) { const z = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); },
  daysBetween(a, b) { return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000); },
  vnd(n) { return n.toLocaleString('vi-VN') + 'đ'; },
  isWord(w) { return /^[a-z]+$/.test(w.en); },
  /** Tạo phần tử DOM từ chuỗi HTML */
  h(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; },
  /** Chọn n phương án nhiễu khác đáp án (ưu tiên cùng chủ đề) */
  distractors(word, pool, n, key = 'en') {
    const seen = new Set([word[key], word.en]);
    const out = [];
    const tryAdd = list => { for (const w of EP.u.shuffle(list)) { if (out.length >= n) break; if (!seen.has(w[key]) && !seen.has(w.en)) { seen.add(w[key]); seen.add(w.en); out.push(w); } } };
    tryAdd(pool);
    if (out.length < n) tryAdd(EP.ALL_WORDS);
    return out;
  },
  seeded(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; },
  hash(str, seed = 0) { // cyrb53
    let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
    for (let i = 0; i < str.length; i++) { const ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 4294967296 * (2097151 & h2) + (h1 >>> 0);
  }
};

/* ---------------- Lưu trữ ---------------- */
EP.STORE_KEY = 'engplay.v1';
EP.defaultState = () => ({
  v: 1,
  profile: null,
  settings: { sound: true, voice: 'en-US', rate: 0.85, theme: 'light' },
  xp: 0, coins: 0,
  streak: { count: 0, last: null, best: 0 },
  daily: { date: EP.u.today(), xp: 0, plays: 0, challenge: false },
  days: {},
  stats: { plays: 0, correct: 0, wrong: 0, perfect: 0, games: {} },
  best: {},
  words: {},
  ach: {},
  license: null,
  trialUsed: false
});

EP.load = function () {
  let s;
  try { s = JSON.parse(localStorage.getItem(EP.STORE_KEY)); } catch (e) { s = null; }
  const d = EP.defaultState();
  if (!s || typeof s !== 'object') s = d;
  // gộp khoá mới nếu thiếu
  for (const k in d) if (!(k in s)) s[k] = d[k];
  for (const k in d.settings) if (!(k in s.settings)) s.settings[k] = d.settings[k];
  for (const k in d.stats) if (!(k in s.stats)) s.stats[k] = d.stats[k];
  EP.state = s;
  EP.rollDay();
  return s;
};
EP.save = function () { try { localStorage.setItem(EP.STORE_KEY, JSON.stringify(EP.state)); } catch (e) { /* bộ nhớ đầy */ } };
EP.rollDay = function () {
  const t = EP.u.today();
  if (EP.state.daily.date !== t) EP.state.daily = { date: t, xp: 0, plays: 0, challenge: false };
  // streak bị đứt?
  const st = EP.state.streak;
  if (st.last && EP.u.daysBetween(st.last, t) > 1) st.count = 0;
};

/* ---------------- Level & XP ---------------- */
EP.levelInfo = function (xp = EP.state.xp) {
  let lvl = 1, need = 100, acc = 0;
  while (xp >= acc + need) { acc += need; lvl++; need = 100 + (lvl - 1) * 60; }
  return { level: lvl, cur: xp - acc, need, pct: Math.min(100, ((xp - acc) / need) * 100) };
};
EP.RANKS = ['Mầm non 🌱', 'Tập sự 🐣', 'Chăm chỉ 📘', 'Khá giỏi ⭐', 'Xuất sắc 🏅', 'Cao thủ 🔥', 'Bậc thầy 👑', 'Huyền thoại 🐉'];
EP.rank = lvl => EP.RANKS[Math.min(EP.RANKS.length - 1, Math.floor((lvl - 1) / 3))];

/* ---------------- Âm thanh (tổng hợp, không cần file) ---------------- */
EP.sfx = (function () {
  let ctx = null;
  const ac = () => { if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); } if (ctx.state === 'suspended') ctx.resume(); return ctx; };
  function tone(freq, dur = 0.12, type = 'sine', vol = 0.18, delay = 0, slide = 0) {
    if (!EP.state || !EP.state.settings.sound) return;
    const c = ac(); if (!c) return;
    const t = c.currentTime + delay;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  return {
    unlock: () => ac(),
    click: () => tone(660, 0.05, 'triangle', 0.08),
    pop: () => tone(880, 0.07, 'sine', 0.12, 0, 300),
    correct: () => { tone(784, 0.1, 'triangle', 0.16); tone(1175, 0.16, 'triangle', 0.16, 0.08); },
    wrong: () => { tone(220, 0.18, 'sawtooth', 0.08, 0, -80); tone(180, 0.22, 'sawtooth', 0.06, 0.1, -60); },
    combo: n => tone(600 + Math.min(n, 10) * 70, 0.1, 'square', 0.07),
    tick: () => tone(1200, 0.03, 'square', 0.04),
    win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.2, 'triangle', 0.15, i * 0.09)),
    lose: () => [392, 330, 262].forEach((f, i) => tone(f, 0.25, 'triangle', 0.12, i * 0.15)),
    coin: () => { tone(988, 0.06, 'square', 0.07); tone(1319, 0.14, 'square', 0.07, 0.06); },
    level: () => [523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, 0.18, 'square', 0.08, i * 0.1))
  };
})();

/* ---------------- Giọng đọc (Text-to-Speech) ---------------- */
EP.tts = (function () {
  const synth = window.speechSynthesis;
  let voices = [];
  const load = () => { voices = synth ? synth.getVoices() : []; };
  if (synth) { load(); synth.onvoiceschanged = load; }
  function pickVoice(lang) {
    if (!voices.length) load();
    const exact = voices.filter(v => v.lang && v.lang.replace('_', '-').toLowerCase() === lang.toLowerCase());
    const pref = exact.find(v => /google|natural|neural|samantha|aria|jenny|libby|sonia/i.test(v.name)) || exact[0];
    return pref || voices.find(v => /^en/i.test(v.lang));
  }
  return {
    supported: !!synth,
    speak(text, opts = {}) {
      if (!synth) return;
      try {
        synth.cancel();
        const u = new SpeechSynthesisUtterance(text);
        const lang = (EP.state && EP.state.settings.voice) || 'en-US';
        u.lang = lang; const v = pickVoice(lang); if (v) u.voice = v;
        u.rate = opts.rate || (EP.state ? EP.state.settings.rate : 0.85);
        u.pitch = 1;
        if (opts.onend) u.onend = opts.onend;
        synth.speak(u);
      } catch (e) { /* bỏ qua */ }
    },
    stop() { if (synth) synth.cancel(); }
  };
})();
EP.speak = (t, o) => EP.tts.speak(t, o);

/* ---------------- Nhận diện giọng nói ---------------- */
EP.asr = {
  supported: !!(window.SpeechRecognition || window.webkitSpeechRecognition),
  start({ onResult, onEnd, onError }) {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!R) { onError && onError('unsupported'); return () => {}; }
    const r = new R();
    r.lang = (EP.state && EP.state.settings.voice) || 'en-US';
    r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
    r.onresult = e => { const alts = []; for (const res of e.results) for (const a of res) alts.push(a.transcript.toLowerCase().trim()); onResult && onResult(alts); };
    r.onerror = e => onError && onError(e.error);
    r.onend = () => onEnd && onEnd();
    try { r.start(); } catch (e) { onError && onError('start'); }
    return () => { try { r.abort(); } catch (e) {} };
  }
};

/* ---------------- Bản quyền / Premium ---------------- */
EP.LIC_ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
EP.licChecksum = function (body8) {
  let n = EP.u.hash(EP.CONFIG.LICENSE_SECRET + '|' + body8, 7);
  let out = '';
  for (let i = 0; i < 4; i++) { out += EP.LIC_ALPHA[n % 32]; n = Math.floor(n / 32); }
  return out;
};
EP.normalizeCode = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
EP.verifyCode = function (code) {
  const c = EP.normalizeCode(code);
  if (c.length !== 12) return null;
  const body = c.slice(0, 8), sum = c.slice(8);
  const plan = EP.CONFIG.PLANS.find(p => p.id === body[0]);
  if (!plan) return null;
  if (EP.licChecksum(body) !== sum) return null;
  return plan;
};
EP.activate = function (code) {
  const plan = EP.verifyCode(code);
  if (!plan) return { ok: false, msg: 'Mã kích hoạt không hợp lệ. Vui lòng kiểm tra lại.' };
  const norm = EP.normalizeCode(code);
  const now = Date.now();
  const L = EP.state.license;
  if (L && L.code === norm) return { ok: true, plan, bonus: 0, already: true };
  // cộng dồn thời hạn nếu đang còn hạn
  let base = now;
  if (L && L.expires && L.expires > now && L.plan !== 'T') base = L.expires;
  const bonus = EP.CONFIG.VIP_BONUS_COINS || 500;
  EP.state.coins = (EP.state.coins || 0) + bonus;
  EP.state.license = { code: norm, plan: plan.id, activated: now, expires: plan.days ? base + plan.days * 86400000 : 0 };
  EP.save();
  EP.checkAchievements();
  return { ok: true, plan, bonus };
};
EP.startTrial = function () {
  if (EP.state.trialUsed) return false;
  EP.state.trialUsed = true;
  EP.state.license = { code: 'TRIAL', plan: 'T', activated: Date.now(), expires: Date.now() + 3 * 86400000 };
  EP.save();
  return true;
};
EP.isPremium = function () {
  const L = EP.state && EP.state.license;
  if (!L) return false;
  return L.expires === 0 || Date.now() < L.expires;
};
EP.licenseLabel = function () {
  const L = EP.state.license;
  if (!EP.isPremium()) return null;
  if (L.plan === 'T') return 'Dùng thử';
  const p = EP.CONFIG.PLANS.find(x => x.id === L.plan);
  return p ? p.name : 'Premium';
};

/* ---------------- Ghi nhận kết quả ---------------- */
EP.recordWord = function (en, ok) {
  const w = EP.state.words[en] || (EP.state.words[en] = { c: 0, w: 0, t: 0 });
  if (ok) w.c++; else w.w++;
  w.t = Date.now();
};
EP.masteredCount = () => Object.values(EP.state.words).filter(w => w.c >= 3 && w.c > w.w).length;
EP.learnedCount = () => Object.values(EP.state.words).filter(w => w.c >= 1).length;
EP.weakWords = function (n = 20) {
  const list = Object.entries(EP.state.words)
    .filter(([, s]) => s.w > 0 && s.w >= s.c - 1)
    .sort((a, b) => (b[1].w - b[1].c) - (a[1].w - a[1].c))
    .map(([en]) => EP.ALL_WORDS.find(w => w.en === en))
    .filter(Boolean);
  const uniq = []; const seen = new Set();
  for (const w of list) if (!seen.has(w.en)) { seen.add(w.en); uniq.push(w); }
  return uniq.slice(0, n);
};

/**
 * Ghi kết quả 1 lượt chơi. Trả về phần thưởng.
 * r = { gameId, topicId, correct, total, score }
 */
EP.recordResult = function (r) {
  const s = EP.state;
  EP.rollDay();
  const acc = r.total ? r.correct / r.total : 0;
  const stars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : acc >= 0.4 ? 1 : 0;
  let xp = Math.round(10 + r.correct * 5 + stars * 5);
  let coins = stars * 5 + (stars === 3 ? 5 : 0);
  const isChallenge = r.challenge && !s.daily.challenge;
  if (isChallenge) { xp *= 2; coins += 30; s.daily.challenge = true; }
  const before = EP.levelInfo().level;

  s.xp += xp; s.coins += coins;
  s.daily.xp += xp; s.daily.plays++;
  s.days[s.daily.date] = (s.days[s.daily.date] || 0) + xp;
  // giữ 60 ngày gần nhất
  const keys = Object.keys(s.days).sort(); while (keys.length > 60) delete s.days[keys.shift()];

  s.stats.plays++; s.stats.correct += r.correct; s.stats.wrong += Math.max(0, r.total - r.correct);
  if (acc === 1 && r.total >= 5) s.stats.perfect++;
  s.stats.games[r.gameId] = (s.stats.games[r.gameId] || 0) + 1;

  const key = r.gameId + ':' + (r.topicId || 'all');
  const prev = s.best[key] || { stars: 0, score: 0 };
  const newBest = r.score > prev.score;
  s.best[key] = { stars: Math.max(prev.stars, stars), score: Math.max(prev.score, r.score) };

  // streak
  const t = EP.u.today();
  let streakUp = false;
  if (s.streak.last !== t) {
    s.streak.count = (s.streak.last && EP.u.daysBetween(s.streak.last, t) === 1) ? s.streak.count + 1 : 1;
    s.streak.last = t; s.streak.best = Math.max(s.streak.best, s.streak.count); streakUp = true;
  }
  const after = EP.levelInfo().level;
  const newAch = EP.checkAchievements();
  EP.save();
  return { xp, coins, stars, acc, levelUp: after > before ? after : 0, streakUp, newAch, newBest, isChallenge };
};

/* ---------------- Thành tích ---------------- */
EP.ACHIEVEMENTS = [
  { id: 'first', icon: '🎉', name: 'Khởi đầu', desc: 'Hoàn thành lượt chơi đầu tiên', test: s => s.stats.plays >= 1 },
  { id: 'p10', icon: '🎮', name: 'Ham chơi', desc: 'Chơi 10 lượt', test: s => s.stats.plays >= 10 },
  { id: 'p50', icon: '🕹️', name: 'Game thủ', desc: 'Chơi 50 lượt', test: s => s.stats.plays >= 50 },
  { id: 'p200', icon: '👾', name: 'Nghiện học', desc: 'Chơi 200 lượt', test: s => s.stats.plays >= 200 },
  { id: 'perfect', icon: '💯', name: 'Hoàn hảo', desc: 'Đạt 100% đúng trong 1 lượt', test: s => s.stats.perfect >= 1 },
  { id: 'perfect10', icon: '🎯', name: 'Xạ thủ', desc: '10 lượt chơi hoàn hảo', test: s => s.stats.perfect >= 10 },
  { id: 's3', icon: '🔥', name: 'Lửa nhỏ', desc: 'Chuỗi 3 ngày liên tiếp', test: s => s.streak.best >= 3 },
  { id: 's7', icon: '🔥', name: 'Một tuần bền bỉ', desc: 'Chuỗi 7 ngày liên tiếp', test: s => s.streak.best >= 7 },
  { id: 's30', icon: '🌋', name: 'Không thể cản', desc: 'Chuỗi 30 ngày liên tiếp', test: s => s.streak.best >= 30 },
  { id: 'w50', icon: '📗', name: 'Vốn từ 50', desc: 'Học được 50 từ', test: () => EP.learnedCount() >= 50 },
  { id: 'w150', icon: '📚', name: 'Vốn từ 150', desc: 'Học được 150 từ', test: () => EP.learnedCount() >= 150 },
  { id: 'm100', icon: '🧠', name: 'Trí nhớ vàng', desc: 'Thuộc lòng 100 từ', test: () => EP.masteredCount() >= 100 },
  { id: 'all', icon: '🌈', name: 'Đa tài', desc: 'Thử tất cả các trò chơi', test: s => EP.GAMES && EP.GAMES.every(g => s.stats.games[g.id]) },
  { id: 'lv5', icon: '⭐', name: 'Cấp 5', desc: 'Đạt cấp độ 5', test: () => EP.levelInfo().level >= 5 },
  { id: 'lv10', icon: '🌟', name: 'Cấp 10', desc: 'Đạt cấp độ 10', test: () => EP.levelInfo().level >= 10 },
  { id: 'rich', icon: '💰', name: 'Đại gia', desc: 'Sở hữu 500 xu', test: s => s.coins >= 500 },
  { id: 'vip', icon: '👑', name: 'Thành viên VIP', desc: 'Nâng cấp Premium', test: () => EP.isPremium() && EP.state.license.plan !== 'T' }
];
EP.checkAchievements = function () {
  const s = EP.state, out = [];
  for (const a of EP.ACHIEVEMENTS) {
    if (!s.ach[a.id]) { let ok = false; try { ok = a.test(s); } catch (e) {} if (ok) { s.ach[a.id] = Date.now(); out.push(a); } }
  }
  if (out.length) EP.save();
  return out;
};

/* ---------------- Thử thách hằng ngày ---------------- */
EP.dailyChallenge = function () {
  const t = EP.u.today();
  const rnd = EP.u.seeded(EP.u.hash(t));
  const games = EP.GAMES.filter(g => g.topic !== false && (EP.isPremium() || !g.premium));
  const topics = EP.TOPICS.filter(tp => EP.isPremium() || tp.free);
  const g = games[Math.floor(rnd() * games.length)];
  const tp = topics[Math.floor(rnd() * topics.length)];
  return { game: g, topic: tp, done: EP.state.daily.challenge };
};

/* ---------------- Pháo giấy ---------------- */
EP.confetti = function (n = 140) {
  const cv = document.createElement('canvas');
  cv.className = 'confetti';
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  const W = cv.width = innerWidth * devicePixelRatio, H = cv.height = innerHeight * devicePixelRatio;
  const colors = ['#f43f5e', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#14b8a6'];
  const ps = Array.from({ length: n }, () => ({
    x: W / 2 + EP.u.rand(-W * 0.15, W * 0.15), y: H * 0.35, vx: EP.u.rand(-14, 14) * devicePixelRatio, vy: EP.u.rand(-22, -6) * devicePixelRatio,
    s: EP.u.rand(5, 11) * devicePixelRatio, r: EP.u.rand(0, 6.28), vr: EP.u.rand(-0.3, 0.3), c: EP.u.pick(colors)
  }));
  const start = performance.now();
  (function frame(t) {
    ctx.clearRect(0, 0, W, H);
    for (const p of ps) {
      p.vy += 0.6 * devicePixelRatio; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
    }
    if (t - start < 3200) requestAnimationFrame(frame); else cv.remove();
  })(start);
};
