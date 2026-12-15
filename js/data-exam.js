/* =========================================================
   EngPlay – KHO LUYỆN THI CAO CẤP (Cambridge, IELTS, TOEIC)
   ========================================================= */
window.EP = window.EP || {};

EP.LEVELS.push({ id: 4, name: 'Luyện thi (IELTS / Cambridge)', en: 'Advanced · B2–C2', color: '#e11d48' });

const EXAM_TOPICS = [
  { id: 'cambridge_ket', name: 'Cambridge Flyers / KET', vi: 'Cambridge A2 (KET)', icon: '🎓', color: '#2563eb', level: 4, free: true, words: [
    ['adventure','cuộc phiêu lưu','🧭'],['environment','môi trường','🌿'],['competition','cuộc thi đấu','🏆'],['exhibition','buổi triển lãm','🖼️'],
    ['passenger','hành khách','🧳'],['invitation','lời mời','💌'],['appointment','cuộc hẹn','📅'],['neighborhood','khu phố lân cận','🏘️'],
    ['celebration','lễ kỷ niệm','🎊'],['instrument','nhạc cụ, dụng cụ','🎻'],['journalist','nhà báo','📰'],['photographer','nhiếp ảnh gia','📸'],
    ['pharmacy','hiệu thuốc','💊'],['directions','chỉ đường','🗺️'],['schedule','lịch trình','🕒'],['colleague','đồng nghiệp','🤝'],
    ['discount','giảm giá','🏷️'],['receipt','hoá đơn','🧾'],['luggage','hành lý','💼'],['recommend','đề xuất, giới thiệu','👍']
  ]},
  { id: 'cambridge_fce', name: 'Cambridge PET / FCE', vi: 'Cambridge B1–B2 (FCE)', icon: '🏅', color: '#7c3aed', level: 4, words: [
    ['accomplish','hoàn thành xuất sắc','🎯'],['ambitious','đầy tham vọng','🚀'],['appreciate','trân trọng, đánh giá cao','🙏'],['consequence','hậu quả, kết quả','⚖️'],
    ['convince','thuyết phục','🗣️'],['deliberate','cố ý, thận trọng','🤔'],['enthusiastic','nhiệt huyết','🔥'],['flexible','linh hoạt','🤸'],
    ['hesitate','do dự, ngập ngừng','⏸️'],['implement','triển khai, thực hiện','⚙️'],['independent','độc lập','🦅'],['influence','ảnh hưởng','🌊'],
    ['obstacle','chướng ngại vật','🧱'],['persuade','thuyết phục','💬'],['reliable','đáng tin cậy','🛡️'],['reputation','danh tiếng','🌟'],
    ['significant','đáng kể, quan trọng','📈'],['strategy','chiến lược','♟️'],['temporary','tạm thời','⏳'],['volunteer','tình nguyện viên','🤲']
  ]},
  { id: 'ielts_env', name: 'IELTS Environment', vi: 'IELTS Môi trường & Xã hội', icon: '🌍', color: '#059669', level: 4, words: [
    ['sustainable','bền vững','♻️'],['renewable','có thể tái tạo','☀️'],['biodiversity','đa dạng sinh học','🦋'],['deforestation','nạn phá rừng','🪓'],
    ['urbanization','đô thị hoá','🏙️'],['infrastructure','cơ sở hạ tầng','🌉'],['emission','khí thải','🏭'],['conservation','sự bảo tồn','🐼'],
    ['ecosystem','hệ sinh thái','🌳'],['mitigation','sự giảm nhẹ','🛡️'],['pollutant','chất gây ô nhiễm','☣️'],['scarcity','sự khan hiếm','🏜️'],
    ['catastrophe','thảm hoạ','🌋'],['erosion','sự xói mòn','⛰️'],['habitat','môi trường sống','🐾'],['biodegradable','phân huỷ sinh học','🌱'],
    ['overpopulation','quá tải dân số','👥'],['contamination','sự ô nhiễm, nhiễm bẩn','🧪'],['legislation','pháp luật, đạo luật','📜'],['greenhouse','hiệu ứng nhà kính','🌡️']
  ]},
  { id: 'ielts_edu', name: 'IELTS Education & Work', vi: 'IELTS Giáo dục & Sự nghiệp', icon: '🎓', color: '#0284c7', level: 4, words: [
    ['curriculum','chương trình giảng dạy','📘'],['scholarship','học bổng','🎖️'],['literacy','trình độ đọc viết','📖'],['vocational','thuộc dạy nghề','🛠️'],
    ['proficiency','sự thành thạo','💯'],['qualification','bằng cấp, năng lực','📜'],['assessment','sự đánh giá','📋'],['tuition','học phí','💳'],
    ['innovation','sự đổi mới sáng tạo','💡'],['productivity','năng suất','📊'],['entrepreneur','doanh nhân khởi nghiệp','💼'],['collaboration','sự hợp tác','🤝'],
    ['promotion','sự thăng chức','📈'],['remuneration','thù lao, lương thưởng','💰'],['recruitment','tuyển dụng','🧑‍💼'],['burnout','kiệt sức vì công việc','🪫'],
    ['mentor','người cố vấn','🧑‍🏫'],['credential','chứng chỉ, bằng cấp','🪪'],['plagiarism','đạo văn','🚫'],['pedagogy','phương pháp sư phạm','🏫']
  ]},
  { id: 'ielts_sci', name: 'IELTS Science & Health', vi: 'IELTS Khoa học & Sức khoẻ', icon: '🧬', color: '#0891b2', level: 4, words: [
    ['breakthrough','bước đột phá','⚡'],['hypothesis','giả thuyết','🔬'],['algorithm','thuật toán','💻'],['automation','tự động hoá','🤖'],
    ['immunity','khả năng miễn dịch','🛡️'],['diagnosis','chẩn đoán bệnh','🩺'],['epidemic','dịch bệnh','🦠'],['nutrition','dinh dưỡng','🥗'],
    ['sedentary','ít vận động','🛋️'],['therapy','liệu pháp điều trị','💆'],['longevity','tuổi thọ','⏳'],['genetics','di truyền học','🧬'],
    ['symptom','triệu chứng','🤒'],['chronic','mãn tính','📉'],['empirical','dựa trên thực nghiệm','🧪'],['vaccine','vắc-xin','💉'],
    ['cognitive','thuộc nhận thức','🧠'],['metabolism','trao đổi chất','🔥'],['telemetry','đo lường từ xa','🛰️'],['cybersecurity','an ninh mạng','🔐']
  ]},
  { id: 'ielts_c1', name: 'IELTS Band 8.0+ (C1–C2)', vi: 'Từ vựng cao cấp C1–C2', icon: '💎', color: '#e11d48', level: 4, words: [
    ['ubiquitous','có mặt ở khắp nơi','🌐'],['exacerbate','làm trầm trọng thêm','📈'],['mitigate','làm dịu bớt, giảm thiểu','🩹'],['unprecedented','chưa từng có tiền lệ','🌠'],
    ['inevitable','không thể tránh khỏi','⌛'],['resilient','kiên cường, phục hồi nhanh','🦾'],['pragmatic','thực tế, thực dụng','🧭'],['meticulous','tỉ mỉ, kỹ lưỡng','🔍'],
    ['ambiguous','mơ hồ, đa nghĩa','❓'],['coherent','mạch lạc, chặt chẽ','🧩'],['lucrative','sinh lời cao','💸'],['obsolete','lỗi thời','📟'],
    ['paramount','tối quan trọng','👑'],['detrimental','gây hại','⚠️'],['substantial','đáng kể, lớn lao','🏗️'],['advocate','ủng hộ, biện hộ','📢'],
    ['scrutinize','xem xét kỹ lưỡng','🧐'],['substantiate','chứng minh bằng bằng chứng','📑'],['fluctuate','dao động lên xuống','〰️'],['proliferate','sinh sôi, gia tăng nhanh','🌱']
  ]},
  { id: 'toeic_biz', name: 'Business & TOEIC 800+', vi: 'Thương mại & TOEIC', icon: '💼', color: '#4f46e5', level: 4, words: [
    ['negotiation','đàm phán','🤝'],['revenue','doanh thu','💵'],['expenditure','chi tiêu, kinh phí','🧾'],['stakeholder','bên liên quan','👥'],
    ['acquisition','sự mua lại, thâu tóm','🏢'],['logistics','hậu cần, vận chuyển','🚚'],['warranty','bảo hành','🛡️'],['invoice','hoá đơn thanh toán','📄'],
    ['itinerary','lịch trình công tác','✈️'],['agenda','chương trình nghị sự','📝'],['subsidy','trợ cấp','🏦'],['compliance','sự tuân thủ quy định','✅'],
    ['monopoly','độc quyền','🎩'],['deficit','thâm hụt','📉'],['inflation','lạm phát','🎈'],['audit','kiểm toán','🔎'],
    ['dividend','cổ tức','💹'],['merger','sáp nhập doanh nghiệp','🔗'],['headquarters','trụ sở chính','🏛️'],['franchise','nhượng quyền thương hiệu','🏪']
  ]}
];

EXAM_TOPICS.forEach(t => {
  t.words = t.words.map(w => ({ en: w[0], vi: w[1], emoji: w[2], topic: t.id }));
  EP.TOPICS.push(t);
  EP.ALL_WORDS.push(...t.words);
});

/* ---------- Câu học thuật Level 4 (IELTS / Cambridge) ---------- */
EP.SENTENCES.push(
  { en: 'Sustainable development requires global cooperation', vi: 'Phát triển bền vững đòi hỏi sự hợp tác toàn cầu', level: 4 },
  { en: 'Renewable energy can significantly reduce carbon emissions', vi: 'Năng lượng tái tạo có thể giảm đáng kể khí thải carbon', level: 4 },
  { en: 'Not only did she pass the exam but she also won a scholarship', vi: 'Cô ấy không chỉ đỗ kỳ thi mà còn giành được học bổng', level: 4 },
  { en: 'Had I known about the deadline I would have submitted it earlier', vi: 'Nếu biết hạn chót, tôi đã nộp sớm hơn rồi', level: 4 },
  { en: 'Rapid urbanization has placed immense pressure on infrastructure', vi: 'Đô thị hoá nhanh đã tạo áp lực lớn lên cơ sở hạ tầng', level: 4 },
  { en: 'Education plays a paramount role in reducing poverty', vi: 'Giáo dục đóng vai trò tối quan trọng trong việc giảm nghèo', level: 4 },
  { en: 'Technology has become ubiquitous in modern classrooms', vi: 'Công nghệ đã trở nên phổ biến khắp các lớp học hiện đại', level: 4 },
  { en: 'It is essential that governments invest in public healthcare', vi: 'Điều thiết yếu là chính phủ phải đầu tư vào y tế công cộng', level: 4 },
  { en: 'A sedentary lifestyle can be detrimental to mental health', vi: 'Lối sống ít vận động có thể gây hại cho sức khoẻ tinh thần', level: 4 },
  { en: 'Despite the economic downturn the company remained resilient', vi: 'Bất chấp suy thoái kinh tế, công ty vẫn kiên cường trụ vững', level: 4 },
  { en: 'Scientific breakthroughs have dramatically increased human longevity', vi: 'Những đột phá khoa học đã tăng mạnh tuổi thọ con người', level: 4 },
  { en: 'Effective communication is indispensable for career advancement', vi: 'Giao tiếp hiệu quả là không thể thiếu để thăng tiến sự nghiệp', level: 4 }
);

/* ---------- Ngữ pháp nâng cao Level 4 (B2–C1–IELTS) ---------- */
EP.GRAMMAR.push(
  { q: 'Not only ___ the IELTS test, but he also got Band 8.0.', o: ['he passed','did he pass','passed he','was he pass'], a: 1, tip: 'Đảo ngữ với Not only đứng đầu câu: Not only + trợ động từ + S + V', level: 4 },
  { q: '___ had we arrived at the airport than the flight was cancelled.', o: ['Hardly','Scarcely','No sooner','Barely'], a: 2, tip: 'Cấu trúc đảo ngữ: No sooner ... than ... (Vừa mới ... thì ...)', level: 4 },
  { q: 'Had she studied harder, she ___ the Cambridge FCE exam.', o: ['would pass','will pass','would have passed','passed'], a: 2, tip: 'Đảo ngữ điều kiện loại 3: Had + S + V3, S + would have + V3', level: 4 },
  { q: 'It is imperative that every student ___ the guidelines.', o: ['follows','follow','followed','following'], a: 1, tip: 'Thức giả định (Subjunctive): It is imperative/essential that + S + V nguyên thể', level: 4 },
  { q: 'The report, ___ was published yesterday, highlights climate risks.', o: ['that','which','what','who'], a: 1, tip: 'Mệnh đề quan hệ không xác định (có dấu phẩy) không dùng "that", dùng "which"', level: 4 },
  { q: '___ the heavy rain, the outdoor exhibition attracted thousands.', o: ['Although','Despite','However','Even though'], a: 1, tip: 'Despite + cụm danh từ (the heavy rain); Although + mệnh đề (S + V)', level: 4 },
  { q: 'Seldom ___ such a meticulous presentation.', o: ['I have seen','have I seen','I saw','did I saw'], a: 1, tip: 'Đảo ngữ với trạng từ phủ định đầu câu: Seldom/Rarely/Never + trợ động từ + S + V', level: 4 },
  { q: 'The policy is aimed at ___ carbon emissions by 40%.', o: ['reduce','to reduce','reducing','reduced'], a: 2, tip: 'be aimed at + V-ing = nhằm mục đích làm gì', level: 4 },
  { q: '___ by the results, the researchers repeated the experiment.', o: ['Surprising','Surprised','To surprise','Surprise'], a: 1, tip: 'Rút gọn mệnh đề trạng ngữ mang nghĩa bị động dùng V3/ed (Surprised)', level: 4 },
  { q: 'By 2030, electric vehicles ___ most petrol cars.', o: ['replace','will replace','will have replaced','have replaced'], a: 2, tip: 'By + mốc tương lai → Tương lai hoàn thành (will have + V3)', level: 4 },
  { q: 'I would rather you ___ me the truth yesterday.', o: ['tell','told','had told','have told'], a: 2, tip: 'Would rather + S + quá khứ hoàn thành (ước trái ngược với quá khứ)', level: 4 },
  { q: 'Little ___ that the startup would become a global leader.', o: ['they knew','did they know','knew they','have they know'], a: 1, tip: 'Đảo ngữ với Little đứng đầu câu: Little + did + S + V', level: 4 },
  { q: 'The number of IELTS candidates ___ rising steadily every year.', o: ['are','is','were','have'], a: 1, tip: '"The number of + N số nhiều" luôn đi với động từ số ít (is)', level: 4 },
  { q: 'A large number of students ___ applying for scholarships.', o: ['is','was','are','has'], a: 2, tip: '"A number of + N số nhiều" đi với động từ số nhiều (are)', level: 4 },
  { q: 'She is thought ___ the most influential scientist of her era.', o: ['being','to be','that she is','be'], a: 1, tip: 'Bị động tường thuật: S + is thought/believed + to V', level: 4 },
  { q: 'Only after checking the data ___ the error.', o: ['they noticed','did they notice','noticed they','they did notice'], a: 1, tip: 'Only after + V-ing/mệnh đề đứng đầu câu → đảo ngữ ở mệnh đề chính', level: 1 + 3 },
  { q: 'This breakthrough has a profound impact ___ modern medicine.', o: ['in','at','on','with'], a: 2, tip: 'Collocation IELTS: have a profound impact ON something', level: 4 },
  { q: 'Governments must take measures to ___ the effects of inflation.', o: ['exacerbate','mitigate','proliferate','fluctuate'], a: 1, tip: 'mitigate the effects = giảm thiểu tác động', level: 4 },
  { q: 'Were I in your position, I ___ accept the promotion immediately.', o: ['will','would','had','am'], a: 1, tip: 'Đảo ngữ điều kiện loại 2: Were + S + ..., S + would + V', level: 4 },
  { q: 'The chart illustrates how housing prices ___ between 2010 and 2025.', o: ['fluctuated','fluctuate','fluctuating','were fluctuate'], a: 0, tip: 'IELTS Writing Task 1: mốc thời gian quá khứ (2010–2025) dùng quá khứ đơn', level: 4 }
);

/* ---------- Cặp từ đồng nghĩa / Paraphrase (IELTS & Cambridge) ---------- */
EP.SYNONYMS = [
  { w: 'ubiquitous', s: 'everywhere', d: ['rare', 'hidden', 'ancient'], tip: 'ubiquitous = omnipresent = có mặt ở khắp nơi' },
  { w: 'exacerbate', s: 'worsen', d: ['improve', 'resolve', 'simplify'], tip: 'exacerbate = make worse = làm trầm trọng thêm' },
  { w: 'mitigate', s: 'alleviate', d: ['intensify', 'provoke', 'ignore'], tip: 'mitigate = alleviate / reduce = giảm nhẹ' },
  { w: 'paramount', s: 'crucial', d: ['trivial', 'optional', 'minor'], tip: 'paramount = of utmost importance = tối quan trọng' },
  { w: 'detrimental', s: 'harmful', d: ['beneficial', 'harmless', 'lucrative'], tip: 'detrimental = damaging / harmful = gây hại' },
  { w: 'substantial', s: 'considerable', d: ['negligible', 'tiny', 'scarce'], tip: 'substantial = significant / considerable = đáng kể' },
  { w: 'inevitable', s: 'unavoidable', d: ['preventable', 'unlikely', 'doubtful'], tip: 'inevitable = certain to happen = không thể tránh khỏi' },
  { w: 'obsolete', s: 'outdated', d: ['cutting-edge', 'modern', 'durable'], tip: 'obsolete = out of date = lỗi thời' },
  { w: 'meticulous', s: 'thorough', d: ['careless', 'hasty', 'vague'], tip: 'meticulous = very careful and precise = tỉ mỉ' },
  { w: 'lucrative', s: 'profitable', d: ['bankrupt', 'costly', 'unpaid'], tip: 'lucrative = producing a great deal of profit = sinh lời cao' },
  { w: 'ambiguous', s: 'unclear', d: ['explicit', 'obvious', 'accurate'], tip: 'ambiguous = open to more than one interpretation = mơ hồ' },
  { w: 'advocate', s: 'support', d: ['oppose', 'condemn', 'prohibit'], tip: 'advocate = publicly recommend or support = ủng hộ' },
  { w: 'scrutinize', s: 'examine closely', d: ['glance at', 'overlook', 'dismiss'], tip: 'scrutinize = inspect thoroughly = xem xét kỹ lưỡng' },
  { w: 'resilient', s: 'adaptable', d: ['fragile', 'rigid', 'vulnerable'], tip: 'resilient = able to recover quickly = kiên cường, bền bỉ' },
  { w: 'scarcity', s: 'shortage', d: ['abundance', 'surplus', 'excess'], tip: 'scarcity = lack / shortage = sự khan hiếm' },
  { w: 'accomplish', s: 'achieve', d: ['abandon', 'postpone', 'fail'], tip: 'accomplish = succeed in doing = hoàn thành, đạt được' },
  { w: 'proliferate', s: 'multiply rapidly', d: ['dwindle', 'vanish', 'stagnate'], tip: 'proliferate = increase rapidly in numbers = gia tăng nhanh' },
  { w: 'pragmatic', s: 'practical', d: ['unrealistic', 'idealistic', 'chaotic'], tip: 'pragmatic = dealing with things sensibly and realistically = thực tế' }
];
