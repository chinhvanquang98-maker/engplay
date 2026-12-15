/* =========================================================
   EngPlay – GLOBAL SUCCESS TIỂU HỌC (LỚP 1 – 5) THEO UNIT
   Chuẩn SGK Tiếng Anh Global Success (NXB Giáo dục VN)
   Mỗi Unit gồm: Từ vựng (IPA, từ loại, nghĩa, ví dụ),
   Ngữ âm, Ngữ pháp & Bài tập bổ trợ.
   ========================================================= */
window.EP = window.EP || {};

EP.BOOK_GROUPS = [
  { id: 'gs-th',   name: 'Global Success Tiểu học (Lớp 1–5)', desc: 'Đầy đủ từ vựng theo Unit, ngữ âm, mẫu câu & bài tập bổ trợ' },
  { id: 'gs-thcs', name: 'Global Success THCS (Lớp 6–9)',     desc: 'Đủ 12 Unit/lớp chuẩn SGK GDPT 2018, trọng âm & ôn thi vào 10' },
  { id: 'dest',    name: 'Destination B1 · B2 · C1 & C2',     desc: 'Giải thích chi tiết từ vựng, phrasal verbs, collocations, ngữ pháp & bài tập chuyên sâu' }
];

// Hàm rút gọn tạo Unit chuẩn
EP.mkUnit = function (unit, title, vocab, phonetics, grammar, exercises) {
  return {
    unit, title,
    vocab: vocab.map(v => ({ en: v[0], ipa: v[1], pos: v[2], vi: v[3], ex: v[4], usage: v[5] || '' })),
    phonetics: phonetics || [],
    grammar: grammar || [],
    exercises: exercises || []
  };
};

const U = EP.mkUnit;
EP.BOOKS = [];

EP.BOOKS.push(
  /* ==================== LỚP 1 ==================== */
  {
    id: 'gs1', group: 'gs-th', title: 'Global Success 1', sub: 'Tiếng Anh lớp 1 · 8 Units chuẩn SGK', badge: 'Lớp 1', free: true,
    units: [
      U('Unit 1–2', 'In the school playground & In the dining room', [
        ['ball','/bɔːl/','n','quả bóng','I have a red ball.'],
        ['bike','/baɪk/','n','xe đạp','This is my bike.'],
        ['book','/bʊk/','n','quyển sách','Open your book.'],
        ['cake','/keɪk/','n','bánh ngọt','I have a cake.'],
        ['car','/kɑː/','n','xe ô tô','Look at the blue car.'],
        ['cat','/kæt/','n','con mèo','I have a cute cat.']
      ], [{ title: 'Âm /b/ (B) và /k/ (C)', rule: 'Chữ B đọc /b/ (ball, bike, book); chữ C trước a, o, u đọc /k/ (cake, car, cat).', examples: [['ball','/bɔːl/','âm /b/'],['bike','/baɪk/','âm /b/'],['cake','/keɪk/','âm /k/'],['cat','/kæt/','âm /k/']] }],
      [{ title: 'Giới thiệu bản thân & đồ vật', formula: 'Hi, I’m + [tên]. / I have a + [đồ vật].', explain: 'Mẫu câu làm quen đầu tiên cho học sinh lớp 1.', examples: ['Hi, I’m Bill.', 'I have a car.'], note: 'Dùng "a" trước danh từ số ít bắt đầu bằng phụ âm.' }],
      [{ q: 'I ___ a red ball.', o: ['am','is','have','are'], a: 2, tip: 'I have = Tôi có.' }, { q: 'Từ nào bắt đầu bằng âm /k/?', o: ['ball','book','bike','cat'], a: 3, tip: '"cat" (/kæt/) bắt đầu bằng âm /k/.' }]),

      U('Unit 3–4', 'At the street market & In the bedroom', [
        ['apple','/ˈæpl/','n','quả táo','This is an apple.'],
        ['bag','/bæɡ/','n','cái túi, cặp','My bag is big.'],
        ['hat','/hæt/','n','cái mũ','I have a yellow hat.'],
        ['desk','/desk/','n','bàn học','This is my desk.'],
        ['dog','/dɒɡ/','n','con chó','I have a brown dog.'],
        ['door','/dɔː/','n','cánh cửa','Open the door, please.']
      ], [{ title: 'Âm /æ/ (A) và /d/ (D)', rule: 'Âm /æ/ mở miệng rộng (apple, bag, hat); âm /d/ bật nhẹ đầu lưỡi (desk, dog, door).', examples: [['apple','/ˈæpl/','âm /æ/'],['bag','/bæɡ/','âm /æ/'],['desk','/desk/','âm /d/'],['door','/dɔː/','âm /d/']] }],
      [{ title: 'Chỉ đồ vật quanh em', formula: 'This is my + [đồ vật].', explain: 'Giới thiệu đồ vật thuộc về mình.', examples: ['This is my desk.', 'This is my dog.'], note: 'Dùng "an" trước "apple" (an apple).' }],
      [{ q: 'This is ___ apple.', o: ['a','an','the','is'], a: 1, tip: 'Trước nguyên âm (a, e, i, o, u) dùng "an".' }, { q: 'Từ nào chứa âm /d/ đầu từ?', o: ['hat','bag','dog','cat'], a: 2, tip: '"dog" bắt đầu bằng âm /d/.' }]),

      U('Unit 5–6', 'At the fish and chip shop & In the classroom', [
        ['chips','/tʃɪps/','n','khoai tây chiên','I like chips.'],
        ['fish','/fɪʃ/','n','con cá','I like fish.'],
        ['milk','/mɪlk/','n','sữa','I like milk.'],
        ['bell','/bel/','n','cái chuông','Listen to the bell.'],
        ['pen','/pen/','n','bút mực','It’s a red pen.'],
        ['pencil','/ˈpensl/','n','bút chì','It’s a yellow pencil.']
      ], [{ title: 'Âm /ɪ/ (I) và /e/ (E)', rule: 'Âm /ɪ/ đọc ngắn gọn (fish, milk, chips); âm /e/ mở miệng vừa (bell, pen, pencil).', examples: [['fish','/fɪʃ/','âm /ɪ/'],['milk','/mɪlk/','âm /ɪ/'],['pen','/pen/','âm /e/'],['bell','/bel/','âm /e/']] }],
      [{ title: 'Nói món ăn yêu thích', formula: 'I like + [đồ ăn/thức uống].', explain: 'Diễn tả sở thích đơn giản.', examples: ['I like milk.', 'I like fish and chips.'], note: 'Không dùng "a" trước milk, fish (danh từ không đếm được).' }],
      [{ q: 'I ___ milk and chips.', o: ['am','like','is','are'], a: 1, tip: 'I like = Tôi thích.' }, { q: 'Từ nào có âm /e/?', o: ['milk','fish','pen','chips'], a: 2, tip: '"pen" (/pen/) có âm /e/.' }]),

      U('Unit 7–8', 'In the garden & In the park', [
        ['garden','/ˈɡɑːdn/','n','khu vườn','There is a girl in the garden.'],
        ['gate','/ɡeɪt/','n','cái cổng','Open the gate.'],
        ['goat','/ɡəʊt/','n','con dê','Look at the white goat.'],
        ['hair','/heə/','n','mái tóc','Touch your hair.'],
        ['hand','/hænd/','n','bàn tay','Clap your hands.'],
        ['horse','/hɔːs/','n','con ngựa','I can see a horse.']
      ], [{ title: 'Âm /ɡ/ (G) và /h/ (H)', rule: 'Âm /ɡ/ bật từ cuống lưỡi (garden, gate, goat); âm /h/ thở nhẹ (hair, hand, horse).', examples: [['garden','/ˈɡɑːdn/','âm /ɡ/'],['goat','/ɡəʊt/','âm /ɡ/'],['hair','/heə/','âm /h/'],['horse','/hɔːs/','âm /h/']] }],
      [{ title: 'Mệnh lệnh đơn giản', formula: 'Touch your + [bộ phận cơ thể]. / Look at the + [sự vật].', explain: 'Câu mệnh lệnh ngắn dùng trong lớp học.', examples: ['Touch your hair.', 'Look at the goat.'], note: 'Động từ mệnh lệnh luôn đứng đầu câu ở dạng nguyên thể.' }],
      [{ q: '___ your hair!', o: ['Touch','Touches','Touching','To touch'], a: 0, tip: 'Câu mệnh lệnh bắt đầu bằng động từ nguyên thể (Touch).' }, { q: 'Từ nào bắt đầu bằng âm /ɡ/?', o: ['hand','horse','hair','gate'], a: 3, tip: '"gate" (/ɡeɪt/) bắt đầu bằng /ɡ/.' }])
    ],
    skills: {
      listen: { title: 'Nghe nhận diện đồ vật lớp 1', script: 'Hi, I am Bill. I have a red ball, a blue bike and a cute cat. I like milk.', q: 'Bill có quả bóng màu gì?', opts: ['Màu xanh','Màu đỏ','Màu vàng','Màu trắng'], ans: 1 },
      speak: { title: 'Đọc mẫu câu giới thiệu', prompt: 'Bấm micro và đọc to:', sample: 'Hi, I am Nam. I have a red ball and a blue book.' },
      read: { title: 'Đọc đoạn ngắn lớp 1', text: 'This is my desk. I have a red pen and a yellow pencil. Look at my bag. It is big.', q: 'Cây bút chì màu gì?', opts: ['Màu đỏ','Màu xanh','Màu vàng','Màu đen'], ans: 2 },
      write: { title: 'Tập viết 2 câu ngắn', task: 'Viết tên và 1 đồ vật em có.', outline: ['Hi, I’m ...', 'I have a ...'], sample: 'Hi, I’m Mai. I have a red book.' }
    }
  },

  /* ==================== LỚP 2 ==================== */
  {
    id: 'gs2', group: 'gs-th', title: 'Global Success 2', sub: 'Tiếng Anh lớp 2 · 8 Units chuẩn SGK', badge: 'Lớp 2',
    units: [
      U('Unit 1–2', 'At my birthday party & In the backyard', [
        ['pasta','/ˈpæstə/','n','mì Ý','The pasta is yummy.'],
        ['pizza','/ˈpiːtsə/','n','bánh pizza','I like pizza.'],
        ['popcorn','/ˈpɒpkɔːn/','n','bỏng ngô','The popcorn is yummy.'],
        ['kite','/kaɪt/','n','con diều','He is flying a kite.'],
        ['kitten','/ˈkɪtn/','n','mèo con','She is playing with a kitten.'],
        ['bike','/baɪk/','n','xe đạp','He is riding a bike.']
      ], [{ title: 'Âm /p/ (P) và /k/ (K)', rule: 'Âm /p/ bật hơi không rung (pasta, pizza, popcorn); chữ K luôn đọc /k/ (kite, kitten).', examples: [['pizza','/ˈpiːtsə/','âm /p/'],['popcorn','/ˈpɒpkɔːn/','âm /p/'],['kite','/kaɪt/','âm /k/'],['kitten','/ˈkɪtn/','âm /k/']] }],
      [{ title: 'Diễn tả hành động đang làm', formula: 'He / She is + V-ing.', explain: 'Nói ai đó đang làm gì lúc này.', examples: ['He is flying a kite.', 'She is riding a bike.'], note: 'ride → riding (bỏ e rồi thêm -ing).' }],
      [{ q: 'He is ___ a kite in the backyard.', o: ['fly','flies','flying','flew'], a: 2, tip: 'is + V-ing → is flying.' }, { q: 'The pizza is ___.', o: ['yummy','kite','bike','kitten'], a: 0, tip: 'yummy = ngon miệng.' }]),

      U('Unit 3–4', 'At the seaside & In the countryside', [
        ['sail','/seɪl/','n','cánh buồm','I can see a sail.'],
        ['sand','/sænd/','n','cát','Let’s look at the sand.'],
        ['sea','/siː/','n','biển','I can see the blue sea.'],
        ['rainbow','/ˈreɪnbəʊ/','n','cầu vồng','Look at the rainbow.'],
        ['river','/ˈrɪvə/','n','dòng sông','There is a river in the countryside.'],
        ['road','/rəʊd/','n','con đường','It is a long road.']
      ], [{ title: 'Âm /s/ (S) và /r/ (R)', rule: 'Âm /s/ xì nhẹ (sail, sand, sea); âm /r/ cong đầu lưỡi (rainbow, river, road).', examples: [['sea','/siː/','âm /s/'],['sand','/sænd/','âm /s/'],['river','/ˈrɪvə/','âm /r/'],['rainbow','/ˈreɪnbəʊ/','âm /r/']] }],
      [{ title: 'Hỏi có thể nhìn thấy gì', formula: 'What can you see? → I can see + [sự vật].', explain: 'Mẫu câu hỏi – đáp về cảnh vật thiên nhiên.', examples: ['What can you see? – I can see a rainbow.'], note: 'Sau "can" luôn là động từ nguyên thể (see).' }],
      [{ q: 'What can you ___? – I can see the sea.', o: ['see','sees','seeing','saw'], a: 0, tip: 'can + V nguyên thể → can see.' }, { q: 'Từ nào bắt đầu bằng /r/?', o: ['sand','sea','sail','river'], a: 3, tip: '"river" bắt đầu bằng /r/.' }]),

      U('Unit 5–6', 'In the classroom & On the farm', [
        ['question','/ˈkwestʃən/','n','câu hỏi','He is answering a question.'],
        ['square','/skweə/','n','hình vuông','She is colouring a square.'],
        ['quiz','/kwɪz/','n','câu đố','He is doing a quiz.'],
        ['box','/bɒks/','n','cái hộp','Is there a box?'],
        ['fox','/fɒks/','n','con cáo','I can see a fox.'],
        ['ox','/ɒks/','n','con bò đực','There is an ox on the farm.']
      ], [{ title: 'Âm /kw/ (Q) và /ks/ (X)', rule: 'Qu đọc /kw/ (question, quiz, square); chữ X cuối từ đọc /ks/ (box, fox, ox).', examples: [['quiz','/kwɪz/','âm /kw/'],['square','/skweə/','âm /kw/'],['box','/bɒks/','âm /ks/'],['fox','/fɒks/','âm /ks/']] }],
      [{ title: 'Câu hỏi Yes/No với Is there...?', formula: 'Is there a/an + [danh từ số ít]? → Yes, there is. / No, there isn’t.', explain: 'Hỏi có sự vật nào ở một nơi không.', examples: ['Is there a fox? – Yes, there is.'], note: 'Dùng "an" trước "ox" (an ox).' }],
      [{ q: 'Is there ___ ox on the farm?', o: ['a','an','are','some'], a: 1, tip: '"ox" bắt đầu bằng nguyên âm o → an ox.' }, { q: 'She is colouring a ___.', o: ['square','fox','sea','pizza'], a: 0, tip: 'colour a square = tô màu hình vuông.' }]),

      U('Unit 7–8', 'In the kitchen & In the village', [
        ['jam','/dʒæm/','n','mứt','Pass me the jam, please.'],
        ['jelly','/ˈdʒeli/','n','thạch','Pass me the jelly, please.'],
        ['juice','/dʒuːs/','n','nước ép','I like orange juice.'],
        ['van','/væn/','n','xe tải nhỏ','Can you draw a van?'],
        ['village','/ˈvɪlɪdʒ/','n','ngôi làng','My grandparents live in a village.'],
        ['volleyball','/ˈvɒlibɔːl/','n','bóng chuyền','They are playing volleyball.']
      ], [{ title: 'Âm /dʒ/ (J) và /v/ (V)', rule: 'J đọc /dʒ/ (jam, jelly, juice); V cắn nhẹ môi dưới với răng trên (van, village, volleyball).', examples: [['jam','/dʒæm/','âm /dʒ/'],['juice','/dʒuːs/','âm /dʒ/'],['van','/væn/','âm /v/'],['village','/ˈvɪlɪdʒ/','âm /v/']] }],
      [{ title: 'Yêu cầu lịch sự & Hỏi khả năng', formula: 'Pass me the + [đồ vật], please. / Can you + V?', explain: 'Nhờ đưa đồ trên bàn ăn và hỏi khả năng làm việc gì.', examples: ['Pass me the jam, please. – Here you are.', 'Can you draw a van? – Yes, I can.'], note: 'Đáp lại khi đưa đồ: Here you are!' }],
      [{ q: '___ me the juice, please. – Here you are.', o: ['Pass','Passing','Passes','Passed'], a: 0, tip: 'Pass me..., please = Làm ơn đưa cho tôi...' }, { q: 'Can you play ___?', o: ['volleyball','village','jam','van'], a: 0, tip: 'play volleyball = chơi bóng chuyền.' }])
    ],
    skills: {
      listen: { title: 'Nghe kể hoạt động ngoài sân', script: 'Today is sunny. Tom is flying a kite in the backyard. His sister is playing with a cute kitten. On the table, there is pizza and orange juice.', q: 'Tom đang làm gì ngoài sân sau?', opts: ['Đạp xe','Thả diều','Chơi với mèo con','Ăn pizza'], ans: 1 },
      speak: { title: 'Nói về thứ em nhìn thấy', prompt: 'Bấm micro và đọc to:', sample: 'I can see a rainbow and a long river in the countryside.' },
      read: { title: 'Đọc đoạn ngắn lớp 2', text: 'We are at the seaside today. I can see the blue sea, yellow sand and a white sail. My brother is eating popcorn.', q: 'Anh trai đang ăn gì?', opts: ['Bánh pizza','Mứt','Bỏng ngô','Thạch'], ans: 2 },
      write: { title: 'Viết 2–3 câu về món ăn yêu thích', task: 'Kể 2 món ăn/đồ uống em thích.', outline: ['I like ...', 'Pass me the ..., please.'], sample: 'I like pizza and orange juice. Pass me the juice, please.' }
    }
  },

  /* ==================== LỚP 3 ==================== */
  {
    id: 'gs3', group: 'gs-th', title: 'Global Success 3', sub: 'Tiếng Anh lớp 3 · 10 Units chuẩn SGK', badge: 'Lớp 3', free: true,
    units: [
      U('Unit 1–2', 'Hello & Our names', [
        ['hello','/həˈləʊ/','excl','xin chào','Hello! I’m Minh.'],
        ['goodbye','/ˌɡʊdˈbaɪ/','excl','tạm biệt','Goodbye! See you tomorrow.'],
        ['name','/neɪm/','n','tên','What’s your name?'],
        ['age','/eɪdʒ/','n','tuổi','How old are you?'],
        ['eight','/eɪt/','num','số tám','I’m eight years old.'],
        ['spell','/spel/','v','đánh vần','How do you spell your name?']
      ], [{ title: 'Âm /b/ và /h/', rule: 'Phân biệt âm /b/ (bye, Bill) và âm /h/ (hello, hi).', examples: [['bye','/baɪ/','tạm biệt'],['hello','/həˈləʊ/','xin chào'],['Ben','/ben/','tên Ben'],['hi','/haɪ/','chào']] }],
      [{ title: 'Hỏi tên & tuổi', formula: 'What’s your name? → My name’s... | How old are you? → I’m ... years old.', explain: 'Mẫu câu giao tiếp làm quen chuẩn lớp 3.', examples: ['My name’s Linh. I’m eight years old.'], note: 'Số nhiều thêm s: years old.' }],
      [{ q: 'How old ___ you? – I’m eight years old.', o: ['am','is','are','be'], a: 2, tip: 'you đi với are.' }, { q: 'How do you ___ your name? – M-I-N-H.', o: ['spell','say','read','look'], a: 0, tip: 'spell = đánh vần.' }]),

      U('Unit 3–4', 'Our friends & Our bodies', [
        ['friend','/frend/','n','người bạn','This is my friend, Nam.'],
        ['teacher','/ˈtiːtʃə/','n','giáo viên','That is Mr Long, my teacher.'],
        ['eye','/aɪ/','n','con mắt','Open your eyes.'],
        ['ear','/ɪə/','n','cái tai','Touch your ears.'],
        ['nose','/nəʊz/','n','cái mũi','Touch your nose.'],
        ['mouth','/maʊθ/','n','cái miệng','Open your mouth.']
      ], [{ title: 'Âm /ð/ (th) và /eə/ (air)', rule: 'Đặt đầu lưỡi giữa hai răng rung cổ họng cho /ð/ (this, that); âm /eə/ (hair, ear → /ɪə/).', examples: [['this','/ðɪs/','đây là'],['that','/ðæt/','kia là'],['ear','/ɪə/','cái tai'],['eye','/aɪ/','con mắt']] }],
      [{ title: 'This is / That is & Câu mệnh lệnh', formula: 'This is + [người gần] / That is + [người xa] | Touch/Open your + [bộ phận].', explain: 'Giới thiệu bạn bè và làm theo hướng dẫn.', examples: ['This is Mary.', 'Touch your nose!'], note: 'Số nhiều: eyes, ears, hands.' }],
      [{ q: '___ is my friend, Mai. (đứng ngay cạnh)', o: ['This','These','Those','They'], a: 0, tip: 'Số ít ở gần dùng This is.' }, { q: '___ your mouth, please!', o: ['Open','Opens','Opening','Opened'], a: 0, tip: 'Câu mệnh lệnh dùng động từ nguyên thể.' }]),

      U('Unit 5–6', 'My hobbies & Our school', [
        ['hobby','/ˈhɒbi/','n','sở thích','What’s your hobby?'],
        ['singing','/ˈsɪŋɪŋ/','n','ca hát','I like singing.'],
        ['drawing','/ˈdrɔːɪŋ/','n','vẽ tranh','My hobby is drawing.'],
        ['classroom','/ˈklɑːsruːm/','n','phòng học','This is our classroom.'],
        ['library','/ˈlaɪbrəri/','n','thư viện','Let’s go to the library.'],
        ['playground','/ˈpleɪɡraʊnd/','n','sân chơi','We play in the playground.']
      ], [{ title: 'Âm /p/ và /r/', rule: 'Âm /p/ bật hơi (painting, playground); âm /r/ cong lưỡi (running, room).', examples: [['playground','/ˈpleɪɡraʊnd/','sân chơi'],['painting','/ˈpeɪntɪŋ/','vẽ màu'],['running','/ˈrʌnɪŋ/','chạy'],['room','/ruːm/','căn phòng']] }],
      [{ title: 'Nói sở thích & Đề nghị cùng đi', formula: 'I like + V-ing. / Let’s go to the + [nơi chốn].', explain: 'Diễn tả hoạt động yêu thích và rủ bạn cùng đến địa điểm ở trường.', examples: ['I like drawing.', 'Let’s go to the art room.'], note: 'Sau "like" dùng V-ing; sau "Let’s" dùng V nguyên thể.' }],
      [{ q: 'What’s your hobby? – I like ___.', o: ['draw','drawing','draws','drew'], a: 1, tip: 'like + V-ing → like drawing.' }, { q: 'Let’s ___ to the library.', o: ['go','goes','going','went'], a: 0, tip: 'Let’s + V nguyên thể → Let’s go.' }]),

      U('Unit 7–8', 'Classroom instructions & My school things', [
        ['stand up','/stænd ʌp/','phr.v','đứng lên','Stand up, please!'],
        ['sit down','/sɪt daʊn/','phr.v','ngồi xuống','Sit down, please!'],
        ['notebook','/ˈnəʊtbʊk/','n','quyển vở','I have a new notebook.'],
        ['pencil case','/ˈpensl keɪs/','n','hộp bút','Do you have a pencil case?'],
        ['ruler','/ˈruːlə/','n','thước kẻ','My ruler is long.'],
        ['eraser','/ɪˈreɪzə/','n','cục tẩy','I have a white eraser.']
      ], [{ title: 'Âm /sp/ và /st/', rule: 'Cụm phụ âm đầu đọc liền hơi (speak, stand).', examples: [['speak','/spiːk/','nói'],['stand','/stænd/','đứng'],['ruler','/ˈruːlə/','thước kẻ'],['eraser','/ɪˈreɪzə/','cục tẩy']] }],
      [{ title: 'Xin phép & Hỏi đồ dùng học tập', formula: 'May I + V? → Yes, you can. / Do you have a + [đồ vật]? → Yes, I do.', explain: 'Xin phép giáo viên trong lớp và hỏi mượn đồ dùng.', examples: ['May I come in? – Yes, you can.', 'Do you have a ruler? – Yes, I do.'], note: 'Dùng "an eraser" vì eraser bắt đầu bằng nguyên âm.' }],
      [{ q: 'May I ___ out, Miss Hoa?', o: ['go','going','goes','went'], a: 0, tip: 'May I + V nguyên thể.' }, { q: 'Do you have ___ eraser?', o: ['a','an','some','are'], a: 1, tip: 'an eraser.' }]),

      U('Unit 9–10', 'Colours & Break time activities', [
        ['colour','/ˈkʌlə/','n','màu sắc','What colour is your pen?'],
        ['orange','/ˈɒrɪndʒ/','adj','màu cam','My school bag is orange.'],
        ['purple','/ˈpɜːpl/','adj','màu tím','The pencil case is purple.'],
        ['chess','/tʃes/','n','cờ vua','I play chess at break time.'],
        ['badminton','/ˈbædmɪntən/','n','cầu lông','We play badminton in the yard.'],
        ['table tennis','/ˈteɪbl tenɪs/','n','bóng bàn','He plays table tennis with Nam.']
      ], [{ title: 'Âm /bl/ và /br/', rule: 'Đọc lướt hai phụ âm không chèn âm đệm.', examples: [['blue','/bluː/','xanh dương'],['black','/blæk/','màu đen'],['brown','/braʊn/','màu nâu'],['break','/breɪk/','giờ ra chơi']] }],
      [{ title: 'Hỏi màu sắc & Hoạt động giờ ra chơi', formula: 'What colour is it? → It’s + [màu]. | What do you do at break time? → I play + [môn].', explain: 'Phân biệt số ít (is it → It’s) và số nhiều (are they → They’re).', examples: ['What colour are they? – They’re green.', 'I play chess at break time.'], note: 'Trước tên môn thể thao không dùng "the" (play chess, play badminton).' }],
      [{ q: 'What colour ___ your notebooks? – They’re blue.', o: ['is','am','are','be'], a: 2, tip: 'notebooks số nhiều → dùng are.' }, { q: 'I play ___ at break time.', o: ['chess','a chess','the chess','chessing'], a: 0, tip: 'play + môn thể thao (không mạo từ).' }])
    ],
    skills: {
      listen: { title: 'Nghe giới thiệu đồ dùng học tập lớp 3', script: 'Hello! My name is Linh. I am eight years old. This is my school bag. I have a red notebook and a purple pencil case. At break time, I play badminton.', q: 'Giờ ra chơi Linh chơi môn gì?', opts: ['Cờ vua','Cầu lông','Bóng bàn','Bóng đá'], ans: 1 },
      speak: { title: 'Tự giới thiệu bản thân', prompt: 'Bấm micro và đọc to:', sample: 'Hello, my name is Minh. I am eight years old. I like drawing and playing chess.' },
      read: { title: 'Đọc về ngôi trường của em', text: 'This is my school. It is big and nice. That is the library. I like reading books there. At break time, I play table tennis with my friends in the playground.', q: 'Bạn nhỏ thích làm gì ở thư viện?', opts: ['Chơi bóng bàn','Đọc sách','Vẽ tranh','Hát'], ans: 1 },
      write: { title: 'Viết 3 câu giới thiệu bản thân', task: 'Viết tên, tuổi và hoạt động giờ ra chơi.', outline: ['Hello! My name is ...', 'I am ... years old.', 'At break time, I play ...'], sample: 'Hello! My name is Nam. I am eight years old. At break time, I play badminton with my friends.' }
    }
  },

  /* ==================== LỚP 4 ==================== */
  {
    id: 'gs4', group: 'gs-th', title: 'Global Success 4', sub: 'Tiếng Anh lớp 4 · 10 Units chuẩn SGK', badge: 'Lớp 4',
    units: [
      U('Unit 1–2', 'My friends & Time and daily routines', [
        ['nationality','/ˌnæʃəˈnæləti/','n','quốc tịch','What is your nationality?'],
        ['Australian','/ɒˈstreɪliən/','adj','người Úc','She is from Australia. She’s Australian.'],
        ['Japanese','/ˌdʒæpəˈniːz/','adj','người Nhật','Akiko is Japanese.'],
        ['get up','/ɡet ʌp/','phr.v','thức dậy','I get up at six o’clock.'],
        ['have breakfast','/hæv ˈbrekfəst/','phr.v','ăn sáng','I have breakfast at 6:30.'],
        ['go to bed','/ɡəʊ tuː bed/','phr.v','đi ngủ','He goes to bed at 9:30.']
      ], [{ title: 'Âm /t/ và /d/', rule: 'Âm /t/ bật hơi vô thanh (time, ten); âm /d/ hữu thanh (day, do).', examples: [['time','/taɪm/','thời gian'],['get','/ɡet/','thức dậy'],['day','/deɪ/','ngày'],['bed','/bed/','giường']] }],
      [{ title: 'Hỏi quê quán & Giờ sinh hoạt', formula: 'Where are you from? → I’m from... | What time do you + V? → I + V + at + [giờ].', explain: 'Dùng hiện tại đơn cho thói quen hằng ngày.', examples: ['What time do you get up? – At six fifteen.'], note: 'Trước giờ luôn dùng giới từ "at".' }],
      [{ q: 'Where is Akiko from? – She’s from ___.', o: ['Japan','Japanese','Vietnamese','Australian'], a: 0, tip: 'from + tên quốc gia (Japan).' }, { q: 'I have breakfast ___ 6:30.', o: ['in','on','at','to'], a: 2, tip: 'at + giờ cụ thể.' }]),

      U('Unit 3–4', 'My week & My birthday party', [
        ['Monday','/ˈmʌndeɪ/','n','thứ Hai','I have English on Monday.'],
        ['Wednesday','/ˈwenzdeɪ/','n','thứ Tư','What do you do on Wednesday?'],
        ['housework','/ˈhaʊswɜːk/','n','việc nhà','I do housework at the weekend.'],
        ['January','/ˈdʒænjuəri/','n','tháng Một','My birthday is in January.'],
        ['October','/ɒkˈtəʊbə/','n','tháng Mười','Her birthday is in October.'],
        ['lemonade','/ˌleməˈneɪd/','n','nước chanh','Would you like some lemonade?']
      ], [{ title: 'Âm /j/ (J) và /w/ (W)', rule: 'Lưu ý chữ "d" trong Wednesday bị câm (/ˈwenzdeɪ/).', examples: [['Wednesday','/ˈwenzdeɪ/','câm chữ d'],['January','/ˈdʒænjuəri/','tháng 1'],['week','/wiːk/','tuần'],['water','/ˈwɔːtə/','nước']] }],
      [{ title: 'Giới từ chỉ thứ & tháng', formula: 'on + thứ trong tuần | in + tháng trong năm', explain: 'Phân biệt chính xác in/on/at trong bài kiểm tra học kỳ 1 lớp 4.', examples: ['I study music on Friday.', 'My birthday is in May.'], note: 'Thứ và tháng luôn viết hoa chữ cái đầu.' }],
      [{ q: 'My birthday is ___ October.', o: ['at','on','in','to'], a: 2, tip: 'in + tháng.' }, { q: 'I do housework ___ Sunday.', o: ['in','on','at','for'], a: 1, tip: 'on + thứ trong tuần.' }]),

      U('Unit 5–6', 'Things we can do & Our school facilities', [
        ['ride a bike','/raɪd ə baɪk/','phr','đạp xe','Can you ride a bike?'],
        ['roller skate','/ˈrəʊlə skeɪt/','v','trượt pa-tin','She can roller skate very well.'],
        ['cook','/kʊk/','v','nấu ăn','My brother can cook noodles.'],
        ['mountain','/ˈmaʊntən/','n','ngọn núi','My school is in the mountains.'],
        ['village','/ˈvɪlɪdʒ/','n','ngôi làng','Her school is in a small village.'],
        ['computer room','/kəmˈpjuːtə ruːm/','n','phòng tin học','There are two computer rooms.']
      ], [{ title: 'Âm /s/ và /ʃ/', rule: 'Phân biệt /s/ (skate, school) và /ʃ/ (she, shirt).', examples: [['skate','/skeɪt/','trượt'],['school','/skuːl/','trường'],['she','/ʃiː/','cô ấy'],['shop','/ʃɒp/','cửa hàng']] }],
      [{ title: 'Hỏi khả năng với Can & Số lượng với How many', formula: 'Can you + V? → Yes, I can / No, I can’t. | How many + N(số nhiều) + are there?', explain: 'Dùng hỏi kỹ năng và đếm cơ sở vật chất trường học.', examples: ['How many playgrounds are there? – There is one.'], note: 'Sau "How many" danh từ luôn ở dạng số nhiều.' }],
      [{ q: 'How many ___ are there at your school?', o: ['garden','gardens','a garden','the garden'], a: 1, tip: 'How many + danh từ số nhiều.' }, { q: 'Can she ___ a horse?', o: ['ride','rides','riding','rode'], a: 0, tip: 'Can + S + V nguyên thể.' }]),

      U('Unit 7–8', 'Our timetables & My favourite subjects', [
        ['timetable','/ˈtaɪmteɪbl/','n','thời khoá biểu','Look at my timetable.'],
        ['Vietnamese','/ˌvjetnəˈmiːz/','n','môn Tiếng Việt','I have Vietnamese every day.'],
        ['science','/ˈsaɪəns/','n','môn Khoa học','Science is very interesting.'],
        ['history','/ˈhɪstri/','n','môn Lịch sử','We have history on Tuesday.'],
        ['painter','/ˈpeɪntə/','n','hoạ sĩ','I like art because I want to be a painter.'],
        ['English teacher','/ˈɪŋɡlɪʃ ˈtiːtʃə/','n','giáo viên tiếng Anh','I want to be an English teacher.']
      ], [{ title: 'Trọng âm từ môn học', rule: 'Đọc rõ trọng âm: SCI-ence, HIS-to-ry, ENG-lish, Viet-na-MESE.', examples: [['science','/ˈsaɪəns/','âm 1'],['history','/ˈhɪstri/','âm 1'],['Vietnamese','/ˌvjetnəˈmiːz/','âm 3']] }],
      [{ title: 'Hỏi lý do với Why ...? → Because ...', formula: 'Why do you like + [môn học]? → Because I want to be a/an + [nghề].', explain: 'Trả lời nguyên nhân bằng "Because".', examples: ['Why do you like maths? – Because I want to be a maths teacher.'], note: 'want to be + a/an + nghề nghiệp.' }],
      [{ q: '___ do you like English? – Because I want to be an English teacher.', o: ['What','When','Why','Where'], a: 2, tip: 'Trả lời bằng "Because" → hỏi bằng "Why".' }, { q: 'I want to be ___ painter.', o: ['a','an','the','some'], a: 0, tip: 'a painter.' }]),

      U('Unit 9–10', 'Our sports day & Our summer holidays', [
        ['sports day','/spɔːts deɪ/','n','ngày hội thể thao','Is your sports day in November?'],
        ['campsite','/ˈkæmpsaɪt/','n','khu cắm trại','We were at the campsite last weekend.'],
        ['beach','/biːtʃ/','n','bãi biển','Were you on the beach yesterday?'],
        ['zoo','/zuː/','n','sở thú','They were at the zoo last Sunday.'],
        ['countryside','/ˈkʌntrisaɪd/','n','nông thôn','I was in the countryside last summer.'],
        ['delicious','/dɪˈlɪʃəs/','adj','ngon miệng','The food at the party was delicious.']
      ], [{ title: 'Âm /iː/ và /ɪ/', rule: '/iː/ kéo dài (beach, sea); /ɪ/ ngắn gọn (city, village).', examples: [['beach','/biːtʃ/','âm /iː/'],['sea','/siː/','âm /iː/'],['village','/ˈvɪlɪdʒ/','âm /ɪ/'],['city','/ˈsɪti/','âm /ɪ/']] }],
      [{ title: 'Quá khứ của động từ To Be (was / were)', formula: 'I / He / She / It + was | You / We / They + were', explain: 'Hỏi và kể vị trí trong quá khứ (yesterday, last weekend).', examples: ['Where were you yesterday? – I was at the zoo.'], note: 'Câu hỏi đảo Were/Was lên đầu câu.' }],
      [{ q: 'Where ___ you last weekend? – I was at the campsite.', o: ['was','were','are','do'], a: 1, tip: 'Chủ ngữ "you" ở quá khứ dùng "were".' }, { q: 'She ___ on the beach yesterday.', o: ['was','were','is','are'], a: 0, tip: 'She + was.' }])
    ],
    skills: {
      listen: { title: 'Nghe thời khoá biểu của Mai', script: 'Hi, I am Mai. On Mondays, I have Vietnamese, maths and English. My favourite subject is English because I want to be an English teacher. Last Sunday, I was at the zoo.', q: 'Chủ nhật tuần trước Mai ở đâu?', opts: ['Ở bãi biển','Ở sở thú','Ở khu cắm trại','Ở nhà'], ans: 1 },
      speak: { title: 'Nói về môn học yêu thích', prompt: 'Bấm micro và đọc to:', sample: 'My favourite subject is English because I want to be an English teacher.' },
      read: { title: 'Đọc về cuối tuần của Phong', text: 'On Saturdays, Phong does housework in the morning. In the afternoon, he rides his bike in the park. Last weekend, he was at the campsite with his family.', q: 'Sáng thứ Bảy Phong làm gì?', opts: ['Đạp xe','Làm việc nhà','Đi cắm trại','Học tiếng Anh'], ans: 1 },
      write: { title: 'Viết 3–4 câu về môn học yêu thích', task: 'Kể môn học em thích, ngày học và lý do.', outline: ['My favourite subject is ...', 'I have it on ...', 'I like it because ...'], sample: 'My favourite subject is science. I have it on Tuesday and Thursday. I like it because I want to be a scientist.' }
    }
  },

  /* ==================== LỚP 5 ==================== */
  {
    id: 'gs5', group: 'gs-th', title: 'Global Success 5', sub: 'Tiếng Anh lớp 5 · 10 Units chuẩn SGK', badge: 'Lớp 5',
    units: [
      U('Unit 1–2', 'All about me & Our homes', [
        ['address','/əˈdres/','n','địa chỉ','What’s your address?'],
        ['tower','/ˈtaʊə/','n','toà tháp','I live in a flat in Hanoi Tower.'],
        ['flat','/flæt/','n','căn hộ chung cư','Our flat is on the tenth floor.'],
        ['building','/ˈbɪldɪŋ/','n','toà nhà','She lives in a tall building.'],
        ['sandwich','/ˈsænwɪtʃ/','n','bánh kẹp','My favourite food is a sandwich.'],
        ['dolphin','/ˈdɒlfɪn/','n','cá heo','My favourite animal is a dolphin.']
      ], [{ title: 'Trọng âm danh từ 2 âm tiết', rule: 'Đa số danh từ 2 âm tiết nhấn âm 1 (TOW-er, BUIL-ding, DOL-phin); ngoại lệ: ad-DRESS.', examples: [['tower','/ˈtaʊə/','âm 1'],['building','/ˈbɪldɪŋ/','âm 1'],['dolphin','/ˈdɒlfɪn/','âm 1'],['address','/əˈdres/','âm 2']] }],
      [{ title: 'Hỏi nơi ở & địa chỉ', formula: 'Do you live in this + [nơi]? / What’s your address? → It’s + [số nhà + tên đường].', explain: 'Mẫu câu hỏi thông tin cá nhân chuẩn Unit 1–2 lớp 5.', examples: ['It’s 65 Le Loi Street.'], note: 'Dùng "on" trước tầng lầu (on the second floor).' }],
      [{ q: 'What’s your ___? – It’s 25 Quang Trung Street.', o: ['address','tower','flat','dolphin'], a: 0, tip: 'address = địa chỉ.' }, { q: 'My flat is ___ the fifth floor.', o: ['in','on','at','to'], a: 1, tip: 'on the + số thứ tự + floor.' }]),

      U('Unit 3–4', 'My foreign friends & Our free-time activities', [
        ['foreign','/ˈfɒrən/','adj','nước ngoài','I have a foreign friend from Malaysia.'],
        ['clever','/ˈklevə/','adj','thông minh','He is a clever student.'],
        ['helpful','/ˈhelpfl/','adj','hay giúp đỡ','She is friendly and helpful.'],
        ['surf the Internet','/sɜːf ði ˈɪntənet/','phr','lướt mạng','I sometimes surf the Internet.'],
        ['water the flowers','/ˈwɔːtə ðə ˈflaʊəz/','phr','tưới hoa','She always waters the flowers.'],
        ['walk the dog','/wɔːk ðə dɒɡ/','phr','dắt chó đi dạo','He often walks the dog in the park.']
      ], [{ title: 'Trọng âm tính từ miêu tả tính cách', rule: 'Tính từ 2 âm tiết (CLE-ver, HELP-ful, AC-tive, FRIEND-ly) đều nhấn âm 1.', examples: [['clever','/ˈklevə/','âm 1'],['helpful','/ˈhelpfl/','âm 1'],['active','/ˈæktɪv/','âm 1'],['friendly','/ˈfrendli/','âm 1']] }],
      [{ title: 'Trạng từ chỉ tần suất (Adverbs of Frequency)', formula: 'always (100%) → usually → often → sometimes → rarely → never (0%)', explain: 'Đứng TRƯỚC động từ thường và SAU động từ to be.', examples: ['I usually surf the Internet at weekends.', 'She is always helpful.'], note: 'Đừng quên thêm -s/-es vào động từ khi chủ ngữ là He/She.' }],
      [{ q: 'What’s he like? – He’s very ___ and clever.', o: ['helpful','help','helping','helped'], a: 0, tip: 'Hỏi tính cách (What’s he like?) trả lời bằng tính từ.' }, { q: 'She ___ the flowers every morning.', o: ['water','waters','watering','watered'], a: 1, tip: 'She + V-s (waters).' }]),

      U('Unit 5–6', 'My future job & Our school rooms', [
        ['firefighter','/ˈfaɪəfaɪtə/','n','lính cứu hoả','I’d like to be a firefighter.'],
        ['gardener','/ˈɡɑːdnə/','n','người làm vườn','A gardener grows flowers and trees.'],
        ['writer','/ˈraɪtə/','n','nhà văn','She’d like to be a writer to write stories.'],
        ['reporter','/rɪˈpɔːtə/','n','phóng viên','He’d like to be a reporter.'],
        ['ground floor','/ɡraʊnd flɔː/','n','tầng trệt','The art room is on the ground floor.'],
        ['go upstairs','/ɡəʊ ˌʌpˈsteəz/','phr','đi lên lầu','Go upstairs and turn right.']
      ], [{ title: 'Âm cuối -er /ə/', rule: 'Hậu tố chỉ nghề nghiệp -er đọc nhẹ là /ə/ (writer, teacher, gardener).', examples: [['writer','/ˈraɪtə/','nhà văn'],['gardener','/ˈɡɑːdnə/','người làm vườn'],['reporter','/rɪˈpɔːtə/','phóng viên']] }],
      [{ title: 'Nghề nghiệp tương lai & Chỉ đường trong trường', formula: 'What would you like to be? → I’d like to be a... | Could you tell me the way to...?', explain: 'Kết hợp Unit 5 và Unit 6 lớp 5.', examples: ['Go past the library and turn left.'], note: 'I’d like = I would like.' }],
      [{ q: 'Why would you like to be a writer? – Because I’d like to ___ stories.', o: ['write','writes','writing','wrote'], a: 0, tip: 'would like + to V.' }, { q: 'Go ___ and turn left. The music room is there.', o: ['upstairs','floor','room','writer'], a: 0, tip: 'go upstairs = đi lên tầng trên.' }]),

      U('Unit 7–8', 'Our favourite school activities & In our classroom', [
        ['solve maths problems','/sɒlv mæθs ˈprɒbləmz/','phr','giải toán','He likes solving maths problems.'],
        ['do projects','/duː ˈprɒdʒekts/','phr','làm dự án','We like doing group projects.'],
        ['crayon','/ˈkreɪɒn/','n','bút sáp màu','Whose crayon is this?'],
        ['glue stick','/ɡluː stɪk/','n','keo dán khô','The glue stick is beside the notebook.'],
        ['set square','/set skweə/','n','thước ê-ke','It is Nam’s set square.'],
        ['beside','/bɪˈsaɪd/','prep','bên cạnh','My desk is beside the window.']
      ], [{ title: 'Ngữ điệu câu hỏi Whose & Where', rule: 'Câu hỏi Wh- xuống giọng ở cuối câu.', examples: [['Whose crayon is this? ↘','','xuống giọng'],['Where are the crayons? ↘','','xuống giọng']] }],
      [{ title: 'Sở hữu cách (’s) & Giới từ chỉ vị trí', formula: 'Whose + N + is this? → It’s [Tên]’s. | beside, in front of, under, above', explain: 'Hỏi đồ vật của ai và vị trí chính xác của đồ vật.', examples: ['Whose glue stick is this? – It’s Mai’s.'], note: 'Thêm ’s sau tên người để chỉ sở hữu.' }],
      [{ q: '___ set square is this? – It’s Phong’s.', o: ['Who','Whose','What','Where'], a: 1, tip: 'Whose = Của ai.' }, { q: 'She likes ___ maths problems.', o: ['solve','solves','solving','solved'], a: 2, tip: 'like + V-ing.' }]),

      U('Unit 9–10', 'Our outdoor activities & Our school trip', [
        ['aquarium','/əˈkweəriəm/','n','thuỷ cung','We visited the aquarium yesterday.'],
        ['campsite','/ˈkæmpsaɪt/','n','khu cắm trại','We danced around the campfire.'],
        ['funfair','/ˈfʌnfeə/','n','hội chợ vui chơi','They went to the funfair last Sunday.'],
        ['pagoda','/pəˈɡəʊdə/','n','ngôi chùa','We visited Ba Dinh Square and a pagoda.'],
        ['plant trees','/plɑːnt triːz/','phr','trồng cây','They planted trees on the farm.'],
        ['watch the fish','/wɒtʃ ðə fɪʃ/','phr','ngắm cá','We watched the fish at the aquarium.']
      ], [{ title: 'Phát âm đuôi -ed cơ bản lớp 5', rule: 'planted (/ɪd/), watched (/t/), danced (/t/), played (/d/).', examples: [['planted','/ˈplɑːntɪd/','/ɪd/'],['watched','/wɒtʃt/','/t/'],['played','/pleɪd/','/d/']] }],
      [{ title: 'Thì Quá khứ đơn (Past Simple)', formula: 'S + V-ed / V2 | Did + S + V nguyên thể?', explain: 'Kể lại chuyến tham quan và hoạt động ngoài trời đã diễn ra.', examples: ['Did you go to the aquarium? – Yes, we did.', 'We planted trees and visited a pagoda.'], note: 'Sau "Did" luôn dùng động từ nguyên thể.' }],
      [{ q: 'Did you ___ to the funfair last weekend?', o: ['go','went','going','goes'], a: 0, tip: 'Did + S + V nguyên thể.' }, { q: 'We ___ the fish at the aquarium yesterday.', o: ['watch','watches','watched','watching'], a: 2, tip: 'yesterday → quá khứ đơn (watched).' }])
    ],
    skills: {
      listen: { title: 'Nghe kể chuyến tham quan trường', script: 'Last Saturday, our class went on a school trip to the aquarium and a farm. In the morning, we watched colourful fish. In the afternoon, we planted young trees.', q: 'Buổi chiều cả lớp đã làm gì?', opts: ['Ngắm cá','Trồng cây non','Đi hội chợ','Thăm chùa'], ans: 1 },
      speak: { title: 'Nói về nghề nghiệp mơ ước', prompt: 'Bấm micro và đọc to:', sample: 'I would like to be a firefighter in the future because I want to help people.' },
      read: { title: 'Đọc về bạn mới của Lan', text: 'Lan has a foreign friend named Alex. He is from Australia. He is clever and helpful. In his free time, he usually surfs the Internet and walks his dog in the park.', q: 'Alex thường làm gì lúc rảnh?', opts: ['Trồng cây','Lướt mạng và dắt chó đi dạo','Giải toán','Đi thuỷ cung'], ans: 1 },
      write: { title: 'Viết 4 câu về chuyến đi chơi gần nhất', task: 'Kể địa điểm, thời gian và 2 hoạt động em đã làm.', outline: ['Last weekend, I went to ...', 'In the morning, I ...', 'In the afternoon, I ...'], sample: 'Last Sunday, I went to the aquarium with my class. In the morning, we watched the fish. In the afternoon, we took many photos. It was great!' }
    }
  }
);
