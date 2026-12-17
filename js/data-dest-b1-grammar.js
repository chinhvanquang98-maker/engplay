/* =========================================================
   EngPlay – FULL GRAMMAR EXPANSION: DESTINATION B1 (28 UNITS)
   Đầy đủ mọi khung lý thuyết, công thức, cách dùng, Helpful Hints,
   Watch Out! & bài tập ngữ pháp mở rộng cho cả 28 Grammar Units.
   ========================================================= */
window.EP = window.EP || {};

EP.addBookGrammar = EP.addBookGrammar || function (bookId, map) {
  const b = (EP.BOOKS || []).find(x => x.id === bookId);
  if (!b || !b.units) return;
  b.units.forEach(u => {
    const pack = map[u.unit];
    if (!pack) return;
    if (pack.grammar && pack.grammar.length) {
      const seenT = new Set((u.grammar || []).map(g => String(g.title || '').toLowerCase().trim()));
      pack.grammar.forEach(g => {
        const k = String(g.title || '').toLowerCase().trim();
        if (!seenT.has(k)) { seenT.add(k); u.grammar.push(g); }
      });
    }
    if (pack.exercises && pack.exercises.length) {
      const seenQ = new Set((u.exercises || []).map(e => String(e.q || '').toLowerCase().trim()));
      pack.exercises.forEach(ex => {
        const k = String(ex.q || '').toLowerCase().trim();
        if (!seenQ.has(k)) { seenQ.add(k); u.exercises.push(ex); }
      });
    }
  });
};

EP.addBookGrammar('dest_b1', {
  'Unit 1': {
    grammar: [
      { title: '1. Present Simple (Thì Hiện tại đơn)', formula: '(+) S + V(s/es)  |  (-) S + do/does + not + V  |  (?) Do/Does + S + V?', explain: 'Dùng cho: (1) Tình huống hiện tại ổn định; (2) Sự thật hiển nhiên, chân lý khoa học; (3) Thói quen hằng ngày; (4) Lịch trình tàu xe/lớp học cố định.', examples: ['Marsha goes to dance lessons every Saturday.', 'Does Dan work at the cinema?', 'Water boils at 100 degrees Celsius.'], note: 'Helpful Hints: always, usually, often, sometimes, rarely, never, every day/week, once/twice a month. Trạng từ tần suất đứng TRƯỚC động từ thường và SAU động từ "to be".' },
      { title: '2. Present Continuous (Thì Hiện tại tiếp diễn)', formula: '(+) S + am/is/are + V-ing  |  (-) S + am/is/are + not + V-ing  |  (?) Am/Is/Are + S + V-ing?', explain: 'Dùng cho: (1) Hành động đang diễn ra ngay lúc nói; (2) Tình huống tạm thời; (3) Xu hướng đang thay đổi/phát triển; (4) Phàn nàn thói quen khó chịu với "always".', examples: ['Jan is watching a DVD upstairs.', 'She is working at the museum until the end of the month.', 'My brother is always borrowing my CDs without asking!'], note: 'Helpful Hints: now, right now, at the moment, today, this week/month.' },
      { title: '3. Stative Verbs (Động từ trạng thái — Watch Out!)', formula: 'Không chia V-ing: appear, be, believe, belong to, hate, have (sở hữu), include, know, like, love, need, prefer, see, seem, taste, think (cho rằng), understand, want', explain: 'Động từ trạng thái diễn tả cảm xúc, suy nghĩ, giác quan, sở hữu — bình thường KHÔNG dùng ở thì tiếp diễn. Tuy nhiên một số từ ĐỔI NGHĨA khi chia V-ing (diễn tả hành động).', examples: ['I think this game is fun. (cho rằng = stative) vs. I am thinking of buying a bike. (đang cân nhắc = action)', 'This soup tastes great. vs. The chef is tasting the soup.'], note: 'Watch Out! "Have" nghĩa sở hữu không chia V-ing (I have a car), nhưng "have a shower / have lunch / have fun" là hành động nên chia V-ing bình thường!' }
    ],
    exercises: [
      { q: 'My sister ___ always ___ my headphones without asking!', o: ['is / borrowing','does / borrow','has / borrowed','borrows / -'], a: 0, tip: 'Phàn nàn thói quen gây khó chịu → Present Continuous + always.' },
      { q: 'This jacket ___ to me — I think it’s Nam’s.', o: ['isn’t belonging','doesn’t belong','not belong','hasn’t belonged'], a: 1, tip: 'belong to là stative verb → không chia tiếp diễn.' }
    ]
  },
  'Unit 2': {
    grammar: [
      { title: '1. Past Simple (Thì Quá khứ đơn)', formula: '(+) S + V2/V-ed  |  (-) S + did not (didn’t) + V  |  (?) Did + S + V?', explain: 'Dùng cho: (1) Hành động đã hoàn tất tại thời điểm xác định trong quá khứ; (2) Chuỗi hành động nối tiếp nhau trong quá khứ; (3) Thói quen hoặc sự thật quá khứ.', examples: ['I saw the new James Bond film yesterday.', 'I went to the theatre, saw Tommy and had dinner.'], note: 'Helpful Hints: yesterday, last night/week/year, in 2018, two days ago. Động từ bất quy tắc phải học thuộc (go → went, buy → bought).' },
      { title: '2. Past Continuous (Thì Quá khứ tiếp diễn)', formula: '(+) S + was/were + V-ing  |  (-) S + wasn’t/weren’t + V-ing  |  (?) Was/Were + S + V-ing?', explain: 'Dùng cho: (1) Hành động đang diễn ra tại 1 thời điểm cụ thể trong quá khứ; (2) Hai hành động diễn ra song song (while); (3) Bối cảnh truyện; (4) Hành động đang xảy ra (Past Continuous) thì hành động khác xen vào (Past Simple).', examples: ['At 9 o’clock last night, I was watching TV.', 'The phone rang while I was having a shower.'], note: 'Watch Out! Dùng Past Simple (không dùng Past Continuous) cho hành động lặp đi lặp lại có số lần rõ ràng (We went to the cinema four times last week).' },
      { title: '3. Used to (Thói quen/trạng thái trong quá khứ)', formula: '(+) S + used to + V  |  (-) S + didn’t use to + V  |  (?) Did + S + use to + V?', explain: 'Diễn tả thói quen hoặc tình trạng từng đúng trong quá khứ nhưng nay KHÔNG còn nữa.', examples: ['When I was four, I used to eat ice cream every day.', 'Did you use to live in Hue?'], note: 'Watch Out! Trong câu phủ định và nghi vấn phải bỏ "-d": didn’t use to / Did you use to (KHÔNG viết "didn’t used to").' }
    ],
    exercises: [
      { q: 'Did you ___ to play chess when you were at primary school?', o: ['used','use','using','were used'], a: 1, tip: 'Câu hỏi với Did + S + use to + V (bỏ -d).' },
      { q: 'While we ___ dinner, the lights suddenly went out.', o: ['had','were having','have had','used to have'], a: 1, tip: 'Hành động đang diễn ra (were having) thì hành động khác xen vào (went out).' }
    ]
  },
  'Unit 4': {
    grammar: [
      { title: '1. Present Perfect Simple (Hiện tại hoàn thành đơn)', formula: '(+) S + have/has + V3/V-ed  |  (-) S + haven’t/hasn’t + V3  |  (?) Have/Has + S + V3?', explain: 'Dùng cho: (1) Tình huống bắt đầu trong quá khứ và kéo dài đến hiện tại (for/since); (2) Kinh nghiệm sống (ever/never); (3) Hành động vừa mới xong (just) hoặc có kết quả rõ ở hiện tại.', examples: ['Mrs Jenkins has been the head teacher for three years.', 'I’ve already read that book.'], note: 'Watch Out! Phân biệt "have been to" (đã đi và đã về) vs. "have gone to" (đã đi và hiện vẫn ở đó).' },
      { title: '2. Present Perfect Continuous (Hiện tại hoàn thành tiếp diễn)', formula: '(+) S + have/has + been + V-ing  |  (-) S + haven’t/hasn’t + been + V-ing', explain: 'Nhấn mạnh tính LIÊN TỤC kéo dài của hành động bắt đầu trong quá khứ cho đến hiện tại, hoặc hành động vừa mới dừng lại và để lại dấu hiệu thấy rõ.', examples: ['We’ve been doing grammar exercises for over an hour.', 'You’re covered in paint! Have you been decorating?'], note: 'Helpful Hints: for (+ khoảng thời gian: for 2 hours), since (+ mốc thời gian: since Monday), all day/morning. KHÔNG dùng với stative verbs (know, own, like).' }
    ],
    exercises: [
      { q: 'Lan isn’t at home right now — she ___ to the library.', o: ['has been','has gone','went','was going'], a: 1, tip: 'has gone to = đã đi và hiện vẫn đang ở đó.' },
      { q: 'How long ___ you ___ English?', o: ['did / learn','have / been learning','are / learning','do / learn'], a: 1, tip: 'How long nhấn mạnh quá trình liên tục đến hiện tại → have been learning.' }
    ]
  },
  'Unit 5': {
    grammar: [
      { title: '1. Past Perfect Simple (Quá khứ hoàn thành đơn)', formula: '(+) S + had + V3/V-ed  |  (-) S + hadn’t + V3  |  (?) Had + S + V3?', explain: 'Diễn tả hành động hoặc trạng thái xảy ra và HOÀN TẤT TRƯỚC một thời điểm hoặc một hành động khác trong quá khứ.', examples: ['I’d finished my homework a few minutes before the lesson started.', 'By the time we arrived, the train had already left.'], note: 'Helpful Hints: by, by the time, before, after, just, already, never, when.' },
      { title: '2. Past Perfect Continuous (Quá khứ hoàn thành tiếp diễn)', formula: '(+) S + had + been + V-ing  |  (-) S + hadn’t + been + V-ing', explain: 'Nhấn mạnh hành động diễn ra LIÊN TỤC trong một khoảng thời gian trước một mốc trong quá khứ (và có thể vẫn tiếp diễn tại mốc đó).', examples: ['We’d been doing grammar exercises for over an hour, so we were really bored!', 'They had a break because they’d been working so hard.'], note: 'Watch Out! Past Perfect Simple nhấn mạnh KẾT QUẢ/SỐ LẦN (She had written 3 emails); Past Perfect Continuous nhấn mạnh QUÁ TRÌNH/THỜI LƯỢNG (She had been writing for 2 hours).' }
    ],
    exercises: [
      { q: 'Her eyes were red because she ___ onions for twenty minutes.', o: ['chopped','had chopped','had been chopping','was chopping'], a: 2, tip: 'Dấu hiệu quá khứ (eyes were red) + thời lượng liên tục → had been chopping.' },
      { q: 'By the time the teacher entered, the students ___ all the exercises.', o: ['finished','had finished','have finished','were finishing'], a: 1, tip: 'By the time + Past Simple → vế chính dùng Past Perfect (had finished).' }
    ]
  },
  'Unit 7': {
    grammar: [
      { title: '1. Present Continuous & Present Simple cho Tương lai', formula: 'Present Continuous (sắp xếp chắc chắn có giờ/chỗ)  |  Present Simple (lịch trình tàu, máy bay, chiếu phim)', explain: 'Dùng Present Continuous cho kế hoạch đã chốt lịch với người khác; dùng Present Simple cho thời gian biểu công cộng.', examples: ['We’re driving to Berlin this weekend.', 'My plane leaves at six tomorrow morning.'], note: 'Watch Out! Không dùng Present Continuous cho dự đoán thời tiết (sai: It’s raining tomorrow → đúng: It’s going to rain / will rain).' },
      { title: '2. Be going to vs. Will', formula: 'S + am/is/are + going to + V  |  S + will (’ll) / won’t + V', explain: 'Be going to: (1) Dự định đã có từ trước; (2) Dự đoán có BẰNG CHỨNG thấy rõ trước mắt. Will: (1) Quyết định tức thì lúc nói; (2) Lời hứa, đề nghị, đe doạ; (3) Dự đoán dựa trên ý kiến cá nhân (think, expect, probably).', examples: ['Look at those black clouds — it’s going to rain!', 'Wait here, I’ll help you carry that bag.'], note: 'Helpful Hints: Dùng "Shall I / Shall we + V?" để đưa ra lời đề nghị giúp đỡ hoặc gợi ý (Shall we go out tonight?).' }
    ],
    exercises: [
      { q: 'Look at that boy on the wall! He ___ fall!', o: ['will','is going to','falls','is falling'], a: 1, tip: 'Dự đoán có bằng chứng ngay trước mắt → is going to.' },
      { q: '___ we book the train tickets online tonight?', o: ['Will','Shall','Are','Do'], a: 1, tip: 'Gợi ý cùng làm gì → Shall we + V?' }
    ]
  },
  'Unit 8': {
    grammar: [
      { title: '1. Prepositions of Time (Giới từ chỉ thời gian: in, on, at)', formula: 'AT (giờ, kỳ lễ, night, the weekend)  ·  ON (ngày, thứ, ngày tháng)  ·  IN (tháng, mùa, năm, thế kỷ, buổi trong ngày)', explain: 'Nắm chắc quy tắc 3 cấp độ: AT hẹp nhất (at 7 p.m., at midnight, at Christmas), ON cho ngày cụ thể (on Monday, on 2nd September, on Friday morning), IN rộng nhất (in June, in summer, in 2026, in the morning).', examples: ['The exam starts at 8.30 on Monday morning.', 'I was born in May, in 2008.'], note: 'Watch Out! KHÔNG dùng in/on/at trước: today, tomorrow, yesterday, next/last/this/every (sai: on next Monday → đúng: next Monday).' },
      { title: '2. Prepositions of Place (Giới từ chỉ nơi chốn: in, on, at)', formula: 'AT (điểm cụ thể, địa chỉ có số nhà)  ·  ON (bề mặt, tầng lầu, phương tiện công cộng)  ·  IN (không gian khép kín, thành phố, quốc gia)', explain: 'AT: at home, at school, at the bus stop, at 42 Tran Phu Street. ON: on the wall, on the second floor, on the bus/train/plane. IN: in a room, in Hanoi, in Vietnam, in a car/taxi.', examples: ['She’s waiting at the station.', 'Leave your bag on the table.'], note: 'Watch Out! "in a car / in a taxi" (xe nhỏ ngồi thấp), nhưng "on a bus / on a train / on a plane / on a bike"!' }
    ],
    exercises: [
      { q: 'We have a special family dinner ___ New Year’s Eve.', o: ['in','at','on','by'], a: 2, tip: 'Ngày cụ thể (New Year’s Eve) → ON.' },
      { q: 'I left my sunglasses ___ the taxi!', o: ['on','at','in','to'], a: 2, tip: 'Xe con/taxi dùng IN (in the taxi).' }
    ]
  },
  'Unit 10': {
    grammar: [
      { title: '1. The Passive 1 (Bị động Hiện tại đơn, Quá khứ đơn, Will)', formula: 'HTĐ: am/is/are + V3  |  QKĐ: was/were + V3  |  Tương lai: will be + V3', explain: 'Dùng câu bị động khi: (1) Không biết ai làm hành động; (2) Không quan trọng ai làm; (3) Hành động quan trọng hơn chủ thể.', examples: ['Everyone is invited to the school concert.', 'The telephone was invented by Alexander Graham Bell.', 'The results will be announced tomorrow.'], note: 'Watch Out! Dùng "by + người/tổ chức" (by Shakespeare) nhưng dùng "with + dụng cụ/nguyên liệu" (The soup was stirred with a wooden spoon).' }
    ],
    exercises: [
      { q: 'This antique vase was painted ___ a fine camel-hair brush.', o: ['by','with','from','in'], a: 1, tip: 'Dụng cụ thực hiện hành động → WITH.' }
    ]
  },
  'Unit 11': {
    grammar: [
      { title: '1. The Passive 2 (Tiếp diễn, Hoàn thành & Động từ khuyết thiếu)', formula: 'HTTD: am/is/are + being + V3  |  QKTD: was/were + being + V3  |  HTHT: have/has + been + V3  |  Modals: modal + be + V3', explain: 'Mọi thì bị động đều tuân theo quy tắc: chia động từ "to be" ở đúng thì đó rồi cộng V3/V-ed.', examples: ['A new bridge is being built across the river.', 'My laptop has been repaired.', 'Seatbelts must be worn at all times.'], note: 'Watch Out! Khi đổi câu có 2 tân ngữ (give/send/offer sb sth), có thể đưa tân ngữ chỉ người lên làm chủ ngữ bị động (She was given a prize).' }
    ],
    exercises: [
      { q: 'The library roof ___ at the moment, so the hall is closed.', o: ['is repairing','is being repaired','has repaired','was repaired'], a: 1, tip: 'at the moment + bị động → is being repaired.' }
    ]
  },
  'Unit 13': {
    grammar: [
      { title: '1. Countable & Uncountable Nouns (Danh từ đếm được & không đếm được)', formula: 'Đếm được: a/an, many, a few, few  |  Không đếm được: much, a little, little (chia V số ít!)', explain: 'Danh từ KHÔNG ĐẾM ĐƯỢC hay thi nhất trong Destination B1: advice, bread, fruit, furniture, hair, homework, information, knowledge, luggage, money, news, paper, progress, research, traffic, travel, weather, work.', examples: ['Could you give me some advice? (KHÔNG nói: an advice / advices)', 'The news is very encouraging today.'], note: 'Watch Out! Muốn đếm danh từ không đếm được, dùng cụm định lượng: a piece of advice/news/furniture/luggage, a loaf of bread, a sheet of paper. Phân biệt "a few / a little" (một vài, đủ dùng) vs. "few / little" (rất ít, gần như không đủ).' }
    ],
    exercises: [
      { q: 'She gave me ___ very useful advice before my interview.', o: ['a','an','some','many'], a: 2, tip: 'advice là danh từ không đếm được → dùng some.' },
      { q: 'We have ___ time left, so let’s check our answers quickly.', o: ['a few','few','a little','many'], a: 2, tip: 'time không đếm được, còn chút ít đủ kiểm tra → a little.' }
    ]
  },
  'Unit 14': {
    grammar: [
      { title: '1. Articles: a / an / the / Zero article (Ø)', formula: 'a/an (nhắc lần đầu, nghề nghiệp)  ·  the (xác định, duy nhất, so sánh nhất, nhạc cụ, sông/biển/dãy núi)  ·  Ø (số nhiều/không đếm được nói chung, bữa ăn, môn học, thể thao)', explain: 'Dùng THE với: the Sun, the Internet, play the piano, the Red River, the Pacific Ocean, the Alps, the USA, the UK, the Philippines. KHÔNG dùng mạo từ với: have breakfast, play football, study English, Mount Everest, Lake Hoan Kiem.', examples: ['She plays the violin beautifully, and loves playing tennis.', 'We flew across the Atlantic to the United States.'], note: 'Watch Out! Dùng "an" theo ÂM TIẾT đầu tiên (an hour, an honest man, an MP3), dùng "a" trước âm /j/ (a university, a European country, a uniform).' }
    ],
    exercises: [
      { q: 'My cousin is studying engineering at ___ university in Da Nang.', o: ['an','a','the','Ø'], a: 1, tip: 'university bắt đầu bằng phụ âm /j/ → dùng "a".' },
      { q: 'What time do you usually have ___ breakfast?', o: ['a','an','the','Ø'], a: 3, tip: 'Trước tên bữa ăn nói chung không dùng mạo từ (Ø).' }
    ]
  },
  'Unit 16': {
    grammar: [
      { title: '1. Pronouns & Possessive Determiners (Đại từ & Tính từ sở hữu)', formula: 'Chủ ngữ (I/you/he...) · Tân ngữ (me/him...) · Tính từ sở hữu + N (my/his/its...) · Đại từ sở hữu (mine/hers/theirs) · Phản thân (myself/ourselves)', explain: 'Đại từ sở hữu thay thế cho "tính từ sở hữu + danh từ" (That bag is mine = my bag). Đại từ phản thân dùng khi chủ ngữ và tân ngữ là cùng một người, hoặc để nhấn mạnh "tự mình làm" (by myself).', examples: ['Is this umbrella yours or hers?', 'He taught himself how to play the guitar.'], note: 'Watch Out! Phân biệt "its" (của nó — KHÔNG có dấu nháy) vs. "it’s" (= it is / it has)! Và "a friend of mine" (KHÔNG nói "a friend of me").' }
    ],
    exercises: [
      { q: 'The cat hurt ___ paw when it jumped off the fence.', o: ['it’s','its','itself','his'], a: 1, tip: 'Tính từ sở hữu của vật/con vật = its (không dấu nháy).' }
    ]
  },
  'Unit 17': {
    grammar: [
      { title: '1. Defining vs. Non-defining Relative Clauses (Mệnh đề quan hệ)', formula: 'who (người) · which (vật) · whose (+ N: sở hữu) · where (nơi chốn) · when (thời gian) · that (thay who/which trong MĐQH xác định)', explain: 'Mệnh đề quan hệ XÁC ĐỊNH (Defining): không có dấu phẩy, cần thiết cho nghĩa, có thể dùng "that" và lược bỏ đại từ khi làm tân ngữ. Mệnh đề KHÔNG XÁC ĐỊNH (Non-defining): có dấu phẩy, bổ sung thông tin phụ, KHÔNG ĐƯỢC dùng "that" và KHÔNG ĐƯỢC lược bỏ đại từ.', examples: ['The book (that/which) I lent you is a bestseller.', 'Hoi An, which is in central Vietnam, is famous for lanterns.'], note: 'Watch Out! Sau dấu phẩy hoặc sau giới từ (in which, to whom) TUYỆT ĐỐI KHÔNG dùng "that"!' }
    ],
    exercises: [
      { q: 'My uncle, ___ lives in Australia, is visiting us for Tet.', o: ['that','who','which','whom'], a: 1, tip: 'Sau dấu phẩy (MĐQH không xác định) chỉ người → dùng who (không dùng that).' }
    ]
  },
  'Unit 19': {
    grammar: [
      { title: '1. Modals 1: Ability, Permission, Advice', formula: 'Ability: can / could / be able to  |  Permission: can / could / may  |  Advice: should / ought to + V', explain: 'Dùng "can" cho khả năng hiện tại, "could" cho khả năng chung trong quá khứ, và "was/were able to" cho 1 thành công cụ thể trong quá khứ (managed to). "Be able to" dùng được ở mọi thì (will be able to, have been able to).', examples: ['I could swim when I was five.', 'The traffic was heavy, yet we were able to catch the flight.', 'You ought to revise every evening.'], note: 'Watch Out! KHÔNG dùng "could" khẳng định cho 1 lần thoát hiểm/thành công cụ thể trong quá khứ — dùng "was/were able to" (câu phủ định "couldn’t" thì dùng được).' }
    ],
    exercises: [
      { q: 'Despite the broken lift, firefighters ___ rescue everyone safely.', o: ['could','were able to','can','may'], a: 1, tip: 'Thành công trong 1 tình huống cụ thể quá khứ → were able to.' }
    ]
  },
  'Unit 20': {
    grammar: [
      { title: '1. Modals 2: Obligation, Probability, Possibility', formula: 'Nghĩa vụ: must / have to  ·  Cấm đoán: mustn’t  ·  Không cần: don’t have to  ·  Suy đoán hiện tại: must (chắc đúng) / can’t (chắc sai) / may, might, could (có thể)', explain: 'Phân biệt "must" (nghĩa vụ từ bản thân người nói / quy định viết) với "have to" (quy định bên ngoài). Phân biệt "mustn’t" (CẤM tuyệt đối) với "don’t have to" (KHÔNG CẦN thiết).', examples: ['You mustn’t use your phone during the exam. (cấm)', 'You don’t have to wear a tie on Fridays. (không bắt buộc)', 'The lights are on — they must be at home.'], note: 'Watch Out! Trái nghĩa suy đoán của "must be" (chắc chắn là) là "can’t be" (chắc chắn KHÔNG phải là) — KHÔNG dùng "mustn’t be" để suy đoán!' }
    ],
    exercises: [
      { q: 'That ___ be Minh at the door — he’s in Japan this week!', o: ['mustn’t','can’t','needn’t','doesn’t have to'], a: 1, tip: 'Suy đoán chắc chắn không phải ở hiện tại → can’t be.' }
    ]
  },
  'Unit 22': {
    grammar: [
      { title: '1. Modals 3: The Modal Perfect (Suy đoán & Tiếc nuối quá khứ)', formula: 'must have V3 (chắc hẳn đã) · can’t/couldn’t have V3 (chắc chắn đã không) · may/might/could have V3 (có lẽ đã) · should/ought to have V3 (lẽ ra nên làm nhưng đã không làm)', explain: 'Dùng Modal + have + V3 để suy đoán hoặc bình luận về một sự việc ĐÃ XẢY RA trong quá khứ.', examples: ['The streets are wet; it must have rained last night.', 'You should have checked your passport before leaving!'], note: 'Watch Out! "shouldn’t have V3" = lẽ ra đã KHÔNG nên làm (nhưng lỡ làm rồi — diễn tả sự hối tiếc/chỉ trích).' }
    ],
    exercises: [
      { q: 'I failed the quiz because I didn’t revise — I ___ harder.', o: ['must study','should have studied','can’t have studied','might study'], a: 1, tip: 'Hối tiếc điều lẽ ra nên làm trong quá khứ → should have + V3.' }
    ]
  },
  'Unit 23': {
    grammar: [
      { title: '1. Questions, Question Tags & Indirect Questions', formula: 'Câu hỏi đuôi: (+)..., (-) + S?  |  (-)..., (+) + S?  |  Câu hỏi gián tiếp: Could you tell me + wh-/if + S + V (KHÔNG đảo ngữ!)', explain: 'Câu hỏi đuôi dùng trợ động từ cùng thì với vế chính và đổi ngược khẳng định/phủ định. Câu hỏi gián tiếp (Do you know..., Could you tell me..., I wonder...) giữ trật tự câu trần thuật (S + V).', examples: ['You’ve visited Hue before, haven’t you?', 'Could you tell me where the nearest bank is? (KHÔNG: where is the bank)'], note: 'Watch Out! Ngoại lệ câu hỏi đuôi: I am → aren’t I?; Let’s → shall we?; Câu mệnh lệnh → will you?; Nobody/Everyone → they (Everyone enjoyed it, didn’t they?).' }
    ],
    exercises: [
      { q: 'I’m on the right bus for the museum, ___?', o: ['am not I','aren’t I','don’t I','isn’t it'], a: 1, tip: 'Ngoại lệ: I am → aren’t I?' },
      { q: 'Could you tell me what time ___?', o: ['does the train leave','leaves the train','the train leaves','is leaving the train'], a: 2, tip: 'Câu hỏi gián tiếp KHÔNG đảo trợ động từ → the train leaves.' }
    ]
  },
  'Unit 25': {
    grammar: [
      { title: '1. So & Such, Too & Enough', formula: 'so + adj/adv + that  |  such + (a/an) + adj + N + that  |  too + adj/adv + (for sb) + to V  |  adj/adv + enough / enough + N + to V', explain: 'So và such đều mang nghĩa "quá... đến nỗi mà", nhưng "so" đi với tính từ/trạng từ (và so many/much/few/little + N), còn "such" đi với cụm danh từ.', examples: ['It was such a heavy suitcase that I couldn’t lift it.', 'She is old enough to drive, but the car is too expensive to buy.'], note: 'Watch Out! Vị trí của "enough": đứng SAU tính từ/trạng từ (strong enough) nhưng đứng TRƯỚC danh từ (enough money).' }
    ],
    exercises: [
      { q: 'It was ___ interesting documentary that we watched it twice.', o: ['so','such','such an','too'], a: 2, tip: 'documentary là danh từ đếm được số ít + interesting bắt đầu bằng nguyên âm → such an.' }
    ]
  },
  'Unit 26': {
    grammar: [
      { title: '1. Comparatives & Superlatives (So sánh hơn & So sánh nhất)', formula: 'Ngắn: adj-er + than / the adj-est  |  Dài: more + adj + than / the most + adj  |  Bằng: (not) as + adj/adv + as', explain: 'Tính từ 1 âm tiết và tính từ 2 âm tiết tận cùng -y (happy → happier) dùng đuôi -er/-est. Nhấn mạnh so sánh hơn bằng: much, a lot, far, a bit, slightly.', examples: ['This route is much faster than the old highway.', 'Mount Fansipan is the highest peak in Indochina.'], note: 'Watch Out! Bất quy tắc: good/well → better → best; bad/badly → worse → worst; far → farther/further → farthest/furthest; little → less → least.' }
    ],
    exercises: [
      { q: 'Today’s test was ___ easier than last week’s mock exam.', o: ['very','much','more','most'], a: 1, tip: 'Nhấn mạnh so sánh hơn dùng much/far/a lot (không dùng very).' }
    ]
  },
  'Unit 28': {
    grammar: [
      { title: '1. Conditionals 1: Zero, First & Second Conditional', formula: 'Loại 0: If + HTĐ, HTĐ  |  Loại 1: If + HTĐ, will/can/may + V  |  Loại 2: If + QKĐ (were), would/could + V', explain: 'Loại 0: sự thật hiển nhiên. Loại 1: điều kiện có thể xảy ra ở hiện tại/tương lai. Loại 2: giả định KHÔNG có thật ở hiện tại hoặc khó xảy ra ở tương lai.', examples: ['If you heat ice, it melts.', 'If I were you, I would apply for that scholarship.'], note: 'Helpful Hints: Unless = If ... not (Unless you hurry = If you don’t hurry). Trong câu điều kiện loại 2, dùng "were" cho mọi ngôi (If I were you).' }
    ],
    exercises: [
      { q: 'You won’t pass the test ___ you revise regularly.', o: ['if','unless','in case','provided'], a: 1, tip: 'unless = if ... not (trừ khi).' }
    ]
  },
  'Unit 29': {
    grammar: [
      { title: '1. Conditionals 2: Third Conditional (Điều kiện loại 3)', formula: 'If + S + had + V3, S + would/could/might + have + V3', explain: 'Diễn tả giả định TRÁI VỚI SỰ THẬT TRONG QUÁ KHỨ (tiếc nuối hoặc giả sử chuyện đã qua khác đi).', examples: ['If we had left earlier, we wouldn’t have missed the ferry.', 'She could have won if she hadn’t twisted her ankle.'], note: 'Watch Out! Trong tiếng Anh chuẩn, KHÔNG BAO GIỜ đặt "would have" vào trong mệnh đề "If" (sai: If I would have known → đúng: If I had known).' }
    ],
    exercises: [
      { q: 'If he ___ his alarm, he wouldn’t have been late for the exam.', o: ['set','had set','would set','would have set'], a: 1, tip: 'Điều kiện loại 3: If + Past Perfect (had set).' }
    ]
  },
  'Unit 31': {
    grammar: [
      { title: '1. Reported Speech — Statements (Câu tường thuật trần thuật)', formula: 'S + said (that) / told sb (that) + S + V (lùi 1 thì)', explain: 'Lùi thì chuẩn: HTĐ → QKĐ; HTTD → QKTD; QKĐ/HTHT → QKHT; will → would; can → could; must → had to. Đổi trạng từ thời gian/nơi chốn: now → then, today → that day, yesterday → the day before, tomorrow → the next/following day, here → there.', examples: ['"I am revising now," she said. → She said she was revising then.', '"We won the match," they told us. → They told us they had won the match.'], note: 'Watch Out! Phân biệt: say + (that) / say TO sb (that) ≠ tell + sb + (that) (KHÔNG nói "tell to sb" hay "say sb").' }
    ],
    exercises: [
      { q: 'She ___ me that she had already downloaded the worksheet.', o: ['said','told','spoke','talked'], a: 1, tip: 'tell + tân ngữ chỉ người (told me that...).' }
    ]
  },
  'Unit 32': {
    grammar: [
      { title: '1. Reported Questions, Orders & Requests', formula: 'Câu hỏi Yes/No: asked (sb) if/whether + S + V  |  Wh-: asked (sb) + wh- + S + V  |  Mệnh lệnh/Đề nghị: told/asked + sb + (not) + to V', explain: 'Trong câu hỏi tường thuật: bỏ dấu hỏi chấm, KHÔNG đảo trợ động từ do/does/did, và lùi thì bình thường. Trong câu mệnh lệnh/yêu cầu: dùng told/ordered/asked + sb + (not) to V.', examples: ['"Where do you live?" → He asked me where I lived.', '"Don’t open the window," she said. → She told me not to open the window.'], note: 'Watch Out! Trong câu hỏi tường thuật không dùng "say" — hãy dùng "ask / wonder / want to know".' }
    ],
    exercises: [
      { q: 'The librarian asked the students ___ quietly.', o: ['speak','to speak','speaking','spoke'], a: 1, tip: 'ask sb + to V (yêu cầu ai làm gì).' }
    ]
  },
  'Unit 34': {
    grammar: [
      { title: '1. Direct & Indirect Objects (Tân ngữ trực tiếp & gián tiếp)', formula: 'V + người + vật  ⇔  V + vật + to/for + người', explain: 'Nhóm dùng TO (chuyển giao): give, lend, offer, pass, promise, send, show, teach, tell, write. Nhóm dùng FOR (làm hộ/mua hộ): buy, cook, find, get, make, order.', examples: ['She sent me an email. = She sent an email to me.', 'He cooked us dinner. = He cooked dinner for us.'], note: 'Watch Out! Một số động từ CHỈ dùng cấu trúc + vật + to + người (KHÔNG viết V + người + vật): explain, describe, suggest, say (đúng: Explain this rule to me; sai: Explain me this rule!).' }
    ],
    exercises: [
      { q: 'Could you please ___ this grammar point to me?', o: ['explain','tell','give','show'], a: 0, tip: 'explain sth TO sb (không bao giờ nói explain sb sth).' }
    ]
  },
  'Unit 35': {
    grammar: [
      { title: '1. Wish & If only (Câu ước)', formula: 'Ước hiện tại: wish + S + V2/were  |  Ước quá khứ: wish + S + had + V3  |  Ước tương lai/phàn nàn: wish + S + would + V', explain: 'Dùng "wish + Past Simple" cho mong ước trái với hiện tại; "wish + Past Perfect" cho tiếc nuối quá khứ; "wish + would + V" khi bực mình muốn ai đó/thời tiết thay đổi.', examples: ['I wish I spoke French fluently.', 'I wish I hadn’t stayed up so late last night.', 'I wish it would stop raining!'], note: 'Watch Out! KHÔNG dùng "I wish I would..." khi chủ ngữ hai vế là CÙNG MỘT NGƯỜI (dùng "I wish I could...").' }
    ],
    exercises: [
      { q: 'I wish I ___ taller so I could play basketball better.', o: ['am','were','will be','would be'], a: 1, tip: 'Ước trái với hiện tại → wish + S + were/V2.' }
    ]
  },
  'Unit 37': {
    grammar: [
      { title: '1. Verb + -ing vs. Verb + to-infinitive', formula: '+ V-ing: admit, avoid, consider, deny, enjoy, finish, keep, mind, miss, practise, risk, suggest  |  + to V: afford, agree, decide, expect, hope, manage, offer, plan, promise, refuse, seem, want', explain: 'Các động từ ĐỔI NGHĨA khi đi với V-ing vs. to V: remember/forget (đã làm vs. cần làm), stop (dừng hẳn vs. dừng để làm việc khác), try (thử xem sao vs. cố gắng nỗ lực), regret (hối tiếc đã làm vs. lấy làm tiếc phải báo tin).', examples: ['I’ll never forget visiting Ha Long Bay. (kỷ niệm đã qua)', 'Don’t forget to lock the door! (nhiệm vụ cần làm)'], note: 'Watch Out! Sau tất cả giới từ (in, on, at, of, about, without, before, after, look forward to, be used to) LUÔN dùng V-ing!' }
    ],
    exercises: [
      { q: 'On our way home, we stopped ___ some fresh fruit.', o: ['buying','to buy','buy','bought'], a: 1, tip: 'stop + to V = dừng lại để làm việc khác.' }
    ]
  },
  'Unit 38': {
    grammar: [
      { title: '1. Both, Either, Neither, So, Nor', formula: 'both A and B (+ V số nhiều) · either A or B · neither A nor B · So + aux + S (đồng tình khẳng định) · Neither/Nor + aux + S (đồng tình phủ định)', explain: 'Both = cả hai; Either = một trong hai; Neither = không cái nào trong hai. Với "So / Neither + trợ động từ + S", trợ động từ phải khớp thì của câu trước.', examples: ['Both my sister and I love badminton.', '"I haven’t seen that film." — "Neither have I."'], note: 'Watch Out! "Neither" đã mang nghĩa phủ định nên KHÔNG dùng thêm "not" trong cùng mệnh đề (đúng: Neither of them knows; sai: Neither of them doesn’t know).' }
    ],
    exercises: [
      { q: '"I really enjoyed the concert." — "___!"', o: ['So I did','So did I','Neither did I','So am I'], a: 1, tip: 'Đồng tình câu khẳng định QKĐ → So + did + I.' }
    ]
  },
  'Unit 40': {
    grammar: [
      { title: '1. Connectives (Liên từ nối tương phản & nguyên nhân)', formula: 'Although / Even though + S + V  |  In spite of / Despite + N / V-ing / the fact that S + V  |  However, S + V  |  Because + S + V ≠ Because of + N', explain: 'Phân biệt cực kỹ cấu trúc sau mỗi liên từ: Although/Though/Even though theo sau là MỆNH ĐỀ (S + V); Despite/In spite of theo sau là CỤM DANH TỪ hoặc V-ing.', examples: ['Although it rained heavily, we went hiking.', 'Despite the heavy rain, we went hiking.'], note: 'Watch Out! KHÔNG viết "Despite of" (chỉ có "Despite" hoặc "In spite of") và KHÔNG dùng cả "Although" lẫn "but" trong cùng một câu!' }
    ],
    exercises: [
      { q: '___ feeling tired, she finished all 20 vocabulary exercises.', o: ['Although','Despite','Even though','However'], a: 1, tip: 'Theo sau là V-ing (feeling) → dùng Despite (hoặc In spite of).' }
    ]
  },
  'Unit 41': {
    grammar: [
      { title: '1. The Causative (Thể sai khiến bị động)', formula: 'S + have / get + something + V3/V-ed (+ by sb)', explain: 'Dùng khi ta THUÊ/NHỜ người khác (thợ, bác sĩ, tiệm cắt tóc...) làm một dịch vụ gì đó cho mình, hoặc khi gặp một sự cố không mong muốn (He had his bike stolen).', examples: ['I’m going to have my hair cut tomorrow.', 'We got the roof repaired before the rainy season.'], note: 'Watch Out! Động từ "have/get" chia theo đúng thì của câu (had, am having, will have, have had), còn động từ chính luôn ở dạng V3/V-ed.' }
    ],
    exercises: [
      { q: 'We ___ our living room painted last weekend.', o: ['had','have','were having to','did'], a: 0, tip: 'last weekend + causative → had + sth + V3.' }
    ]
  }
});
