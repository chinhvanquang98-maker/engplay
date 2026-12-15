/* =========================================================
   EngPlay – GLOBAL SUCCESS TIỂU HỌC (LỚP 1 – 5)
   Tách riêng từng Unit đơn lẻ + đầy đủ Review 1 & Review 2
   chuẩn SGK Tiếng Anh Global Success (NXB Giáo dục VN).
   ========================================================= */
window.EP = window.EP || {};

EP.BOOK_GROUPS = [
  { id: 'gs-th',   name: 'Global Success Tiểu học (Lớp 1–5)', desc: 'Tách riêng từng Unit + bài Review, từ vựng IPA, ngữ âm, ngữ pháp & bài tập' },
  { id: 'gs-thcs', name: 'Global Success THCS (Lớp 6–9)',     desc: 'Đủ 12 Unit riêng biệt + 4 bài Review/lớp chuẩn SGK GDPT 2018 & ôn thi vào 10' },
  { id: 'dest',    name: 'Destination B1 · B2 · C1 & C2',     desc: 'Đủ 42 Unit B1, 28 Unit B2 & C1–C2 giải thích chi tiết từng từ & bài tập chuyên sâu' }
];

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
  /* ==================== LỚP 1 (8 UNITS + 2 REVIEWS) ==================== */
  {
    id: 'gs1', group: 'gs-th', title: 'Global Success 1', sub: 'Tiếng Anh lớp 1 · 8 Units + 2 Reviews chuẩn SGK', badge: 'Lớp 1', free: true,
    units: [
      U('Unit 1', 'In the school playground', [
        ['ball','/bɔːl/','n','quả bóng','I have a red ball.'],
        ['bike','/baɪk/','n','xe đạp','This is my bike.'],
        ['book','/bʊk/','n','quyển sách','Open your book.'],
        ['Bill','/bɪl/','n','tên bạn Bill','Hi, I’m Bill.']
      ], [{ title: 'Âm /b/ (chữ B)', rule: 'Mím nhẹ hai môi rồi bật ra âm hữu thanh /b/.', examples: [['ball','/bɔːl/','quả bóng'],['bike','/baɪk/','xe đạp'],['book','/bʊk/','quyển sách']] }],
      [{ title: 'Chào hỏi & giới thiệu tên', formula: 'Hi, I’m + [tên]. / Bye, [tên].', explain: 'Mẫu câu làm quen đầu tiên của lớp 1.', examples: ['Hi, I’m Bill.', 'Bye, Ba.'], note: 'I’m là viết tắt của I am.' }],
      [{ q: 'Hi, ___ Bill.', o: ['I’m','is','are','have'], a: 0, tip: 'Hi, I’m + tên.' }, { q: 'Từ nào bắt đầu bằng âm /b/?', o: ['cat','dog','ball','apple'], a: 2, tip: 'ball (/bɔːl/).' }]),

      U('Unit 2', 'In the dining room', [
        ['cake','/keɪk/','n','bánh ngọt','I have a cake.'],
        ['car','/kɑː/','n','xe ô tô','I have a blue car.'],
        ['cat','/kæt/','n','con mèo','I have a cute cat.'],
        ['cup','/kʌp/','n','cái cốc','I have a white cup.']
      ], [{ title: 'Âm /k/ (chữ C)', rule: 'Chữ C đứng trước a, o, u đọc là /k/.', examples: [['cake','/keɪk/','bánh'],['car','/kɑː/','ô tô'],['cup','/kʌp/','cái cốc']] }],
      [{ title: 'Nói đồ vật em có', formula: 'I have a + [đồ vật số ít].', explain: 'Dùng "I have a..." để kể đồ em đang có.', examples: ['I have a car.', 'I have a cup.'], note: 'a đứng trước phụ âm.' }],
      [{ q: 'I ___ a cute cat.', o: ['am','have','is','are'], a: 1, tip: 'I have = Tôi có.' }, { q: 'I have a ___ for my birthday.', o: ['cake','desk','door','hair'], a: 0, tip: 'cake = bánh ngọt.' }]),

      U('Unit 3', 'At the street market', [
        ['apple','/ˈæpl/','n','quả táo','This is an apple.'],
        ['bag','/bæɡ/','n','cái túi, cặp','This is my bag.'],
        ['can','/kæn/','n','cái lon','This is my can.'],
        ['hat','/hæt/','n','cái mũ','This is my yellow hat.']
      ], [{ title: 'Âm /æ/ (chữ A)', rule: 'Mở miệng rộng theo chiều ngang và đọc ngắn /æ/.', examples: [['apple','/ˈæpl/','quả táo'],['bag','/bæɡ/','cái túi'],['hat','/hæt/','cái mũ']] }],
      [{ title: 'Giới thiệu đồ vật của em', formula: 'This is my + [đồ vật].', explain: 'Dùng "This is my..." khi cầm hoặc chỉ đồ ngay cạnh mình.', examples: ['This is my bag.', 'This is my hat.'], note: 'Dùng "an" trước apple (an apple).' }],
      [{ q: 'This is ___ apple.', o: ['a','an','are','am'], a: 1, tip: 'an apple.' }, { q: 'This is ___ hat.', o: ['I','my','me','am'], a: 1, tip: 'This is my hat.' }]),

      U('Unit 4', 'In the bedroom', [
        ['desk','/desk/','n','bàn học','This is a desk.'],
        ['dog','/dɒɡ/','n','con chó','This is a brown dog.'],
        ['door','/dɔː/','n','cánh cửa','Open the door.'],
        ['duck','/dʌk/','n','con vịt','Look at the yellow duck.']
      ], [{ title: 'Âm /d/ (chữ D)', rule: 'Đặt đầu lưỡi chạm lợi trên rồi bật ra âm hữu thanh /d/.', examples: [['desk','/desk/','bàn học'],['dog','/dɒɡ/','con chó'],['duck','/dʌk/','con vịt']] }],
      [{ title: 'Chỉ đồ vật quanh phòng', formula: 'This is a + [đồ vật/con vật].', explain: 'Giới thiệu 1 sự vật nói chung.', examples: ['This is a desk.', 'This is a duck.'], note: 'a desk, a dog, a door.' }],
      [{ q: 'This is a ___. (con vịt)', o: ['dog','duck','desk','door'], a: 1, tip: 'duck = con vịt.' }, { q: 'Từ nào bắt đầu bằng âm /d/?', o: ['hat','cat','desk','ball'], a: 2, tip: 'desk (/desk/).' }]),

      U('Review 1', 'Ôn tập tổng hợp (Units 1 – 4)', [
        ['playground','/ˈpleɪɡraʊnd/','n','sân chơi','We play ball in the playground.'],
        ['bedroom','/ˈbedruːm/','n','phòng ngủ','My desk is in the bedroom.'],
        ['market','/ˈmɑːkɪt/','n','chợ','We buy apples at the market.']
      ], [{ title: 'Tổng ôn 4 âm đầu: /b/ · /k/ · /æ/ · /d/', rule: 'Phân biệt nhanh 4 âm B (ball), C (cake), A (apple), D (dog).', examples: [['ball','/b/','Unit 1'],['cake','/k/','Unit 2'],['apple','/æ/','Unit 3'],['dog','/d/','Unit 4']] }],
      [{ title: 'Tổng ôn mẫu câu Units 1–4', formula: 'Hi, I’m ... · I have a ... · This is my ... · This is a ...', explain: 'Luyện ghép tự tin cả 4 mẫu câu trong một đoạn ngắn.', examples: ['Hi, I’m Ba. I have a bike. This is my dog.'], note: 'Nhớ dùng "an" trước apple.' }],
      [{ q: 'Review: Hi, ___ Mai. I ___ a blue bag.', o: ['I’m / have','have / I’m','is / have','I’m / am'], a: 0, tip: 'I’m Mai + I have a blue bag.' },
       { q: 'Review: Chọn từ có âm đầu khác:', o: ['desk','dog','door','cat'], a: 3, tip: 'cat (/k/), ba từ kia (/d/).' },
       { q: 'Review: This is ___ red apple.', o: ['a','an','am','are'], a: 0, tip: 'Trước "red" (phụ âm /r/) dùng "a" (a red apple).' },
       { q: 'Review: Quả bóng trong tiếng Anh là gì?', o: ['book','bike','ball','bag'], a: 2, tip: 'ball = quả bóng.' }]),

      U('Unit 5', 'At the fish and chip shop', [
        ['chicken','/ˈtʃɪkɪn/','n','thịt gà','I like chicken.'],
        ['chips','/tʃɪps/','n','khoai tây chiên','I like chips.'],
        ['fish','/fɪʃ/','n','con cá','I like fish.'],
        ['milk','/mɪlk/','n','sữa','I like milk.']
      ], [{ title: 'Âm /ɪ/ (chữ I)', rule: 'Đọc ngắn và gọn (fish, milk, chips, chicken).', examples: [['fish','/fɪʃ/','cá'],['milk','/mɪlk/','sữa'],['chips','/tʃɪps/','khoai tây chiên']] }],
      [{ title: 'Nói món ăn yêu thích', formula: 'I like + [đồ ăn / thức uống].', explain: 'Diễn tả sở thích ăn uống.', examples: ['I like milk.', 'I like chicken and chips.'], note: 'Không dùng "a" trước milk, fish, chicken.' }],
      [{ q: 'I ___ fish and milk.', o: ['am','like','is','are'], a: 1, tip: 'I like = Tôi thích.' }, { q: 'Từ nào chứa âm /ɪ/?', o: ['cake','car','milk','door'], a: 2, tip: 'milk (/mɪlk/).' }]),

      U('Unit 6', 'In the classroom', [
        ['bell','/bel/','n','cái chuông','It’s a red bell.'],
        ['pen','/pen/','n','bút mực','It’s a blue pen.'],
        ['pencil','/ˈpensl/','n','bút chì','It’s a yellow pencil.'],
        ['red','/red/','adj','màu đỏ','It’s a red pen.']
      ], [{ title: 'Âm /e/ (chữ E)', rule: 'Mở miệng vừa, đọc rõ /e/ (bell, pen, pencil, red).', examples: [['bell','/bel/','chuông'],['pen','/pen/','bút mực'],['red','/red/','màu đỏ']] }],
      [{ title: 'Giới thiệu đồ vật với It’s a...', formula: 'It’s a + [màu sắc] + [đồ vật].', explain: 'Tính từ chỉ màu sắc đứng TRƯỚC danh từ.', examples: ['It’s a red pen.', 'It’s a yellow pencil.'], note: 'It’s = It is.' }],
      [{ q: 'It’s a ___ pen.', o: ['red','milk','fish','bell'], a: 0, tip: 'Tính từ màu sắc đứng trước danh từ: a red pen.' }, { q: 'Từ nào có âm /e/?', o: ['bike','pen','dog','car'], a: 1, tip: 'pen (/pen/).' }]),

      U('Unit 7', 'In the garden', [
        ['garden','/ˈɡɑːdn/','n','khu vườn','There’s a girl in the garden.'],
        ['gate','/ɡeɪt/','n','cái cổng','There’s a gate.'],
        ['girl','/ɡɜːl/','n','bé gái','There’s a girl.'],
        ['goat','/ɡəʊt/','n','con dê','There’s a white goat.']
      ], [{ title: 'Âm /ɡ/ (chữ G)', rule: 'Bật hơi từ cuống lưỡi, có rung cổ họng (garden, gate, girl, goat).', examples: [['garden','/ˈɡɑːdn/','khu vườn'],['gate','/ɡeɪt/','cổng'],['goat','/ɡəʊt/','con dê']] }],
      [{ title: 'Nói có gì đó với There’s a...', formula: 'There’s a + [danh từ số ít] + in the garden.', explain: 'There’s = There is (Có một...).', examples: ['There’s a goat in the garden.'], note: 'Dùng cho danh từ số ít.' }],
      [{ q: 'There’s a ___ in the garden. (con dê)', o: ['girl','gate','goat','garden'], a: 2, tip: 'goat = con dê.' }, { q: '___ a girl in the garden.', o: ['There’s','There are','I’m','You’re'], a: 0, tip: 'a girl (số ít) → There’s.' }]),

      U('Unit 8', 'In the park', [
        ['hair','/heə/','n','mái tóc','Touch your hair.'],
        ['hand','/hænd/','n','bàn tay','Touch your hand.'],
        ['head','/hed/','n','cái đầu','Touch your head.'],
        ['horse','/hɔːs/','n','con ngựa','Look at the horse.']
      ], [{ title: 'Âm /h/ (chữ H)', rule: 'Thở nhẹ hơi ra từ họng (hair, hand, head, horse).', examples: [['hair','/heə/','tóc'],['head','/hed/','đầu'],['horse','/hɔːs/','con ngựa']] }],
      [{ title: 'Câu mệnh lệnh cơ bản', formula: 'Touch your + [bộ phận cơ thể]!', explain: 'Làm theo hiệu lệnh trong trò chơi vận động.', examples: ['Touch your head!', 'Touch your hair!'], note: 'Động từ luôn đứng đầu câu.' }],
      [{ q: '___ your head!', o: ['Touch','Touches','Touching','To touch'], a: 0, tip: 'Câu mệnh lệnh dùng V nguyên thể.' }, { q: 'Từ nào bắt đầu bằng âm /h/?', o: ['goat','gate','horse','girl'], a: 2, tip: 'horse (/hɔːs/).' }]),

      U('Review 2', 'Ôn tập tổng hợp (Units 5 – 8)', [
        ['classroom','/ˈklɑːsruːm/','n','lớp học','There is a bell in the classroom.'],
        ['park','/pɑːk/','n','công viên','There is a horse in the park.']
      ], [{ title: 'Tổng ôn 4 âm: /ɪ/ · /e/ · /ɡ/ · /h/', rule: 'fish (/ɪ/), pen (/e/), goat (/ɡ/), horse (/h/).', examples: [['fish','/ɪ/','Unit 5'],['pen','/e/','Unit 6'],['goat','/ɡ/','Unit 7'],['horse','/h/','Unit 8']] }],
      [{ title: 'Tổng ôn mẫu câu Units 5–8', formula: 'I like ... · It’s a ... · There’s a ... · Touch your ...', explain: 'Vận dụng cả 4 mẫu câu cho bài kiểm tra cuối học kỳ 1.', examples: ['I like milk. It’s a red pencil. There’s a goat in the garden.'], note: 'Kiểm tra kỹ lỗi quên mạo từ "a".' }],
      [{ q: 'Review: ___ a white goat in the garden.', o: ['There’s','I like','Touch','Hi'], a: 0, tip: 'There’s a ... = Có một...' },
       { q: 'Review: Chọn từ có âm đầu khác:', o: ['hair','hand','head','gate'], a: 3, tip: 'gate (/ɡ/), ba từ kia (/h/).' },
       { q: 'Review: It’s ___ yellow pencil.', o: ['a','an','am','are'], a: 0, tip: 'a yellow pencil.' },
       { q: 'Review: I like ___ and chips.', o: ['fish','pen','head','gate'], a: 0, tip: 'fish and chips = cá và khoai tây chiên.' }])
    ],
    skills: {
      listen: { title: 'Nghe tổng hợp lớp 1', script: 'Hi, I am Bill. I have a red ball and a blue car. I like fish and milk. Look! There is a white goat in the garden.', q: 'Trong vườn có con vật gì?', opts: ['Con chó','Con mèo','Con dê trắng','Con ngựa'], ans: 2 },
      speak: { title: 'Đọc mẫu câu lớp 1', prompt: 'Bấm micro và đọc to:', sample: 'Hi, I am Nam. I have a red book. I like milk.' },
      read: { title: 'Đọc đoạn ngắn lớp 1', text: 'This is my desk. It is a red pen and a yellow pencil. Look at my bag. There is an apple in my bag.', q: 'Trong cặp có gì?', opts: ['Quả táo','Bánh ngọt','Con cá','Cái chuông'], ans: 0 },
      write: { title: 'Tập viết 3 câu ngắn lớp 1', task: 'Viết tên, 1 đồ vật em có và 1 món em thích.', outline: ['Hi, I’m ...', 'I have a ...', 'I like ...'], sample: 'Hi, I’m Mai. I have a red bike. I like milk.' }
    }
  },

  /* ==================== LỚP 2 (8 UNITS + 2 REVIEWS) ==================== */
  {
    id: 'gs2', group: 'gs-th', title: 'Global Success 2', sub: 'Tiếng Anh lớp 2 · 8 Units + 2 Reviews chuẩn SGK', badge: 'Lớp 2',
    units: [
      U('Unit 1', 'At my birthday party', [
        ['pasta','/ˈpæstə/','n','mì Ý','The pasta is yummy.'],
        ['pizza','/ˈpiːtsə/','n','bánh pizza','I like pizza.'],
        ['popcorn','/ˈpɒpkɔːn/','n','bỏng ngô','The popcorn is yummy.'],
        ['yummy','/ˈjʌmi/','adj','ngon miệng','This cake is yummy!']
      ], [{ title: 'Âm /p/ (chữ P)', rule: 'Mím môi bật hơi vô thanh mạnh (pasta, pizza, popcorn).', examples: [['pasta','/ˈpæstə/','mì Ý'],['pizza','/ˈpiːtsə/','pizza'],['popcorn','/ˈpɒpkɔːn/','bỏng ngô']] }],
      [{ title: 'Khen món ăn ngon', formula: 'The + [món ăn] + is yummy.', explain: 'Dùng "The ... is yummy" để khen món ăn trước mặt.', examples: ['The popcorn is yummy.'], note: 'pasta, pizza, popcorn chia động từ "is".' }],
      [{ q: 'The pizza ___ yummy.', o: ['am','is','are','have'], a: 1, tip: 'pizza → is.' }, { q: 'Từ nào bắt đầu bằng âm /p/?', o: ['kite','sand','popcorn','river'], a: 2, tip: 'popcorn (/ˈpɒpkɔːn/).' }]),

      U('Unit 2', 'In the backyard', [
        ['kite','/kaɪt/','n','con diều','He is flying a kite.'],
        ['kitten','/ˈkɪtn/','n','mèo con','She is playing with a kitten.'],
        ['bike','/baɪk/','n','xe đạp','He is riding a bike.'],
        ['backyard','/ˌbækˈjɑːd/','n','sân sau','They are in the backyard.']
      ], [{ title: 'Âm /k/ (chữ K)', rule: 'Chữ K đọc rõ /k/ (kite, kitten, bike).', examples: [['kite','/kaɪt/','con diều'],['kitten','/ˈkɪtn/','mèo con'],['bike','/baɪk/','xe đạp']] }],
      [{ title: 'Diễn tả hoạt động đang làm', formula: 'He / She is + V-ing.', explain: 'Nói ai đó đang làm gì lúc này.', examples: ['He is flying a kite.', 'She is riding a bike.'], note: 'ride → riding (bỏ e rồi thêm -ing).' }],
      [{ q: 'He is ___ a bike in the backyard.', o: ['ride','rides','riding','rode'], a: 2, tip: 'is + V-ing → is riding.' }, { q: 'She is playing with a ___. (mèo con)', o: ['kite','kitten','bike','pizza'], a: 1, tip: 'kitten = mèo con.' }]),

      U('Unit 3', 'At the seaside', [
        ['sail','/seɪl/','n','cánh buồm','Let’s look at the sail.'],
        ['sand','/sænd/','n','cát','Let’s look at the sand.'],
        ['sea','/siː/','n','biển','Let’s look at the sea.'],
        ['seaside','/ˈsiːsaɪd/','n','bờ biển','We are at the seaside.']
      ], [{ title: 'Âm /s/ (chữ S)', rule: 'Răng khép nhẹ, thổi hơi /s/ (sail, sand, sea).', examples: [['sail','/seɪl/','cánh buồm'],['sand','/sænd/','cát'],['sea','/siː/','biển']] }],
      [{ title: 'Rủ cùng ngắm cảnh', formula: 'Let’s look at the + [sự vật]!', explain: 'Let’s = Let us (Chúng ta hãy cùng...).', examples: ['Let’s look at the sea!'], note: 'Sau Let’s là V nguyên thể (look).' }],
      [{ q: 'Let’s ___ at the blue sea!', o: ['look','looks','looking','looked'], a: 0, tip: 'Let’s + V nguyên thể.' }, { q: 'Cánh buồm tiếng Anh là gì?', o: ['sand','sea','sail','sun'], a: 2, tip: 'sail = cánh buồm.' }]),

      U('Unit 4', 'In the countryside', [
        ['rainbow','/ˈreɪnbəʊ/','n','cầu vồng','What can you see? – I can see a rainbow.'],
        ['river','/ˈrɪvə/','n','dòng sông','I can see a river.'],
        ['road','/rəʊd/','n','con đường','I can see a long road.'],
        ['countryside','/ˈkʌntrisaɪd/','n','nông thôn','The countryside is peaceful.']
      ], [{ title: 'Âm /r/ (chữ R)', rule: 'Cong nhẹ đầu lưỡi vào trong không chạm lợi (rainbow, river, road).', examples: [['rainbow','/ˈreɪnbəʊ/','cầu vồng'],['river','/ˈrɪvə/','sông'],['road','/rəʊd/','con đường']] }],
      [{ title: 'Hỏi nhìn thấy gì', formula: 'What can you see? → I can see a + [sự vật].', explain: 'Mẫu câu hỏi – đáp về cảnh vật thiên nhiên.', examples: ['I can see a rainbow.'], note: 'can + V nguyên thể.' }],
      [{ q: 'What can you ___? – I can see a river.', o: ['see','sees','seeing','saw'], a: 0, tip: 'can + see.' }, { q: 'Từ nào bắt đầu bằng /r/?', o: ['sand','sail','road','sea'], a: 2, tip: 'road (/rəʊd/).' }]),

      U('Review 1', 'Ôn tập tổng hợp (Units 1 – 4)', [
        ['fly a kite','/flaɪ ə kaɪt/','phr','thả diều','He is flying a kite.'],
        ['ride a bike','/raɪd ə baɪk/','phr','đạp xe','She is riding a bike.']
      ], [{ title: 'Tổng ôn 4 âm: /p/ · /k/ · /s/ · /r/', rule: 'pizza (/p/), kite (/k/), sea (/s/), river (/r/).', examples: [['pizza','/p/','Unit 1'],['kite','/k/','Unit 2'],['sea','/s/','Unit 3'],['river','/r/','Unit 4']] }],
      [{ title: 'Tổng ôn Units 1–4 lớp 2', formula: 'The ... is yummy · He/She is V-ing · Let’s look at... · What can you see?', explain: 'Ôn chắc 4 mẫu câu trọng tâm giữa kỳ 1 lớp 2.', examples: ['I can see a rainbow. She is flying a kite.'], note: 'Phân biệt fly → flying, ride → riding.' }],
      [{ q: 'Review: She is ___ a kite at the seaside.', o: ['fly','flies','flying','flew'], a: 2, tip: 'is + V-ing.' },
       { q: 'Review: What can you see? – I can see a ___.', o: ['rainbow','yummy','flying','riding'], a: 0, tip: 'a + danh từ (rainbow).' },
       { q: 'Review: Chọn từ có âm đầu khác:', o: ['pasta','pizza','popcorn','river'], a: 3, tip: 'river (/r/), ba từ kia (/p/).' }]),

      U('Unit 5', 'In the classroom', [
        ['question','/ˈkwestʃən/','n','câu hỏi','He’s answering a question.'],
        ['quiz','/kwɪz/','n','câu đố','He’s doing a quiz.'],
        ['square','/skweə/','n','hình vuông','She’s colouring a square.']
      ], [{ title: 'Âm /kw/ (chữ Q / Qu)', rule: 'Chu môi đọc liền /kw/ (question, quiz, square).', examples: [['quiz','/kwɪz/','câu đố'],['question','/ˈkwestʃən/','câu hỏi'],['square','/skweə/','hình vuông']] }],
      [{ title: 'Hỏi bạn đang làm gì trong lớp', formula: 'What’s he/she doing? → He’s/She’s + V-ing.', explain: 'Hỏi hoạt động học tập đang diễn ra.', examples: ['What’s she doing? – She’s colouring a square.'], note: 'do a quiz, answer a question, colour a square.' }],
      [{ q: 'What’s he doing? – He’s ___ a quiz.', o: ['do','does','doing','did'], a: 2, tip: 'He’s doing a quiz.' }, { q: 'Hình vuông tiếng Anh là gì?', o: ['quiz','question','square','box'], a: 2, tip: 'square = hình vuông.' }]),

      U('Unit 6', 'On the farm', [
        ['box','/bɒks/','n','cái hộp','Is there a box?'],
        ['fox','/fɒks/','n','con cáo','Is there a fox? – Yes, there is.'],
        ['ox','/ɒks/','n','con bò đực','There is an ox on the farm.']
      ], [{ title: 'Âm /ks/ (chữ X cuối từ)', rule: 'Đọc rõ âm gió /ks/ cuối từ (box, fox, ox).', examples: [['box','/bɒks/','hộp'],['fox','/fɒks/','cáo'],['ox','/ɒks/','bò đực']] }],
      [{ title: 'Hỏi có sự vật nào không', formula: 'Is there a/an + N? → Yes, there is. / No, there isn’t.', explain: 'Câu hỏi Yes/No với There is.', examples: ['Is there a fox? – Yes, there is.'], note: 'Dùng "an" trước ox (an ox).' }],
      [{ q: 'Is there ___ ox on the farm? – Yes, there is.', o: ['a','an','are','am'], a: 1, tip: 'an ox.' }, { q: 'Is there a fox? – No, there ___.', o: ['is','isn’t','are','aren’t'], a: 1, tip: 'No, there isn’t.' }]),

      U('Unit 7', 'In the kitchen', [
        ['jam','/dʒæm/','n','mứt','Pass me the jam, please.'],
        ['jelly','/ˈdʒeli/','n','thạch','Pass me the jelly, please.'],
        ['juice','/dʒuːs/','n','nước ép','I like orange juice.']
      ], [{ title: 'Âm /dʒ/ (chữ J)', rule: 'Bật âm hữu thanh /dʒ/ (jam, jelly, juice).', examples: [['jam','/dʒæm/','mứt'],['jelly','/ˈdʒeli/','thạch'],['juice','/dʒuːs/','nước ép']] }],
      [{ title: 'Nhờ đưa đồ lịch sự', formula: 'Pass me the + [món], please. → Here you are.', explain: 'Giao tiếp lịch sự trên bàn ăn.', examples: ['Pass me the jelly, please. – Here you are.'], note: 'Nhớ thêm "please" cho lịch sự.' }],
      [{ q: '___ me the jam, please. – Here you are.', o: ['Pass','Passing','Passes','Passed'], a: 0, tip: 'Pass me...' }, { q: 'Nước ép trái cây là gì?', o: ['jam','jelly','juice','milk'], a: 2, tip: 'juice = nước ép.' }]),

      U('Unit 8', 'In the village', [
        ['van','/væn/','n','xe tải nhỏ','Can you draw a van?'],
        ['village','/ˈvɪlɪdʒ/','n','ngôi làng','This is my village.'],
        ['volleyball','/ˈvɒlibɔːl/','n','bóng chuyền','Can you play volleyball?']
      ], [{ title: 'Âm /v/ (chữ V)', rule: 'Răng trên chạm nhẹ môi dưới và rung cổ họng (van, village, volleyball).', examples: [['van','/væn/','xe tải nhỏ'],['village','/ˈvɪlɪdʒ/','ngôi làng'],['volleyball','/ˈvɒlibɔːl/','bóng chuyền']] }],
      [{ title: 'Hỏi khả năng với Can you...?', formula: 'Can you + V? → Yes, I can. / No, I can’t.', explain: 'Hỏi ai đó có biết làm việc gì không.', examples: ['Can you draw a van? – Yes, I can.'], note: 'can’t = cannot.' }],
      [{ q: 'Can you ___ volleyball? – Yes, I can.', o: ['play','plays','playing','played'], a: 0, tip: 'Can you + V nguyên thể.' }, { q: 'Từ nào bắt đầu bằng /v/?', o: ['jam','box','village','quiz'], a: 2, tip: 'village (/ˈvɪlɪdʒ/).' }]),

      U('Review 2', 'Ôn tập tổng hợp (Units 5 – 8)', [
        ['kitchen','/ˈkɪtʃɪn/','n','nhà bếp','The jam is in the kitchen.'],
        ['farm','/fɑːm/','n','nông trại','There is a fox on the farm.']
      ], [{ title: 'Tổng ôn 4 âm: /kw/ · /ks/ · /dʒ/ · /v/', rule: 'quiz (/kw/), fox (/ks/), jam (/dʒ/), village (/v/).', examples: [['quiz','/kw/','Unit 5'],['fox','/ks/','Unit 6'],['jam','/dʒ/','Unit 7'],['van','/v/','Unit 8']] }],
      [{ title: 'Tổng ôn Units 5–8 lớp 2', formula: 'What’s he doing? · Is there a/an...? · Pass me the..., please · Can you...?', explain: 'Luyện đề kiểm tra cuối học kỳ 1 lớp 2.', examples: ['Is there an ox? – Yes, there is. Can you draw a van? – Yes, I can.'], note: 'Không nhầm a / an.' }],
      [{ q: 'Review: Can you draw a van? – No, I ___.', o: ['can','can’t','isn’t','am not'], a: 1, tip: 'No, I can’t.' },
       { q: 'Review: What’s she doing? – She’s ___ a square.', o: ['colour','colours','colouring','coloured'], a: 2, tip: 'She’s colouring.' },
       { q: 'Review: Chọn từ có âm cuối /ks/:', o: ['jam','van','fox','quiz'], a: 2, tip: 'fox (/fɒks/).' }])
    ],
    skills: {
      listen: { title: 'Nghe tổng hợp lớp 2', script: 'Today is sunny. Tom is flying a kite in the backyard. His sister is colouring a square. On the table, there is pizza, jam and orange juice.', q: 'Chị gái Tom đang làm gì?', opts: ['Thả diều','Tô màu hình vuông','Chơi bóng chuyền','Đạp xe'], ans: 1 },
      speak: { title: 'Đọc mẫu câu lớp 2', prompt: 'Bấm micro và đọc to:', sample: 'I can see a rainbow and a long river. Can you draw a van?' },
      read: { title: 'Đọc đoạn ngắn lớp 2', text: 'We are on the farm today. Is there a fox? No, there isn’t. There is an ox and a small van. Pass me the juice, please!', q: 'Trên nông trại có con cáo không?', opts: ['Có','Không','Có hai con','Không nói đến'], ans: 1 },
      write: { title: 'Viết 3 câu lớp 2', task: 'Kể 1 việc em biết làm và 1 món ăn em thích.', outline: ['I can ...', 'I like ...', 'The ... is yummy.'], sample: 'I can play volleyball. I like pizza and orange juice. The pizza is yummy.' }
    }
  },

  /* ==================== LỚP 3 (10 UNITS + 2 REVIEWS) ==================== */
  {
    id: 'gs3', group: 'gs-th', title: 'Global Success 3', sub: 'Tiếng Anh lớp 3 · 10 Units + 2 Reviews chuẩn SGK', badge: 'Lớp 3', free: true,
    units: [
      U('Unit 1', 'Hello', [
        ['hello','/həˈləʊ/','excl','xin chào','Hello! I’m Minh.'],
        ['goodbye','/ˌɡʊdˈbaɪ/','excl','tạm biệt','Goodbye! See you soon.'],
        ['fine','/faɪn/','adj','khoẻ, ổn','Fine, thank you.'],
        ['thanks','/θæŋks/','excl','cảm ơn','I’m fine, thanks.']
      ], [{ title: 'Âm /b/ và /h/', rule: 'bye (/b/), hello (/h/).', examples: [['bye','/baɪ/','tạm biệt'],['hello','/həˈləʊ/','xin chào']] }],
      [{ title: 'Chào hỏi & hỏi thăm sức khoẻ', formula: 'Hello, I’m [tên]. / How are you? → Fine, thank you.', explain: 'Mẫu câu mở đầu giao tiếp hằng ngày.', examples: ['How are you? – Fine, thank you.'], note: 'Dùng "Goodbye" hoặc "Bye" khi tạm biệt.' }],
      [{ q: 'How ___ you? – Fine, thank you.', o: ['am','is','are','be'], a: 2, tip: 'How are you?' }, { q: 'Hello! ___ Ben.', o: ['I’m','My','Me','Are'], a: 0, tip: 'I’m Ben.' }]),

      U('Unit 2', 'Our names', [
        ['name','/neɪm/','n','tên','What’s your name?'],
        ['old','/əʊld/','adj','tuổi, già','How old are you?'],
        ['eight','/eɪt/','num','số 8','I’m eight years old.'],
        ['nine','/naɪn/','num','số 9','She is nine years old.']
      ], [{ title: 'Âm /m/ và /n/', rule: 'Mary (/m/), Nam (/n/), nine (/n/).', examples: [['Mary','/ˈmeəri/','/m/'],['name','/neɪm/','/n/'],['nine','/naɪn/','/n/']] }],
      [{ title: 'Hỏi tên và tuổi', formula: 'What’s your name? → My name’s ... | How old are you? → I’m ... years old.', explain: 'Hỏi thông tin cơ bản của bạn mới.', examples: ['My name’s Linh. I’m eight years old.'], note: 'Nhớ thêm "s" vào years.' }],
      [{ q: 'What’s your ___? – My name’s Nam.', o: ['old','name','fine','bye'], a: 1, tip: 'What’s your name?' }, { q: 'How old are you? – I’m eight ___ old.', o: ['year','years','name','names'], a: 1, tip: 'eight years old.' }]),

      U('Unit 3', 'Our friends', [
        ['this','/ðɪs/','pron','đây là (gần)','This is Ben.'],
        ['that','/ðæt/','pron','kia là (xa)','That is Lucy.'],
        ['friend','/frend/','n','người bạn','This is my friend, Mai.'],
        ['teacher','/ˈtiːtʃə/','n','giáo viên','That is Mr Long, my teacher.']
      ], [{ title: 'Âm /ð/ (th) và /θ/ (th)', rule: '/ð/ rung cổ họng (this, that); /θ/ thổi gió nhẹ không rung (thank, three).', examples: [['this','/ðɪs/','/ð/'],['that','/ðæt/','/ð/'],['thank','/θæŋk/','/θ/']] }],
      [{ title: 'Giới thiệu bạn ở gần & ở xa', formula: 'This is [tên]. / That is [tên]. | Is this / Is that [tên]? → Yes, it is. / No, it isn’t.', explain: 'Dùng "This" cho người gần, "That" cho người xa.', examples: ['Is that Mary? – Yes, it is.'], note: 'Trả lời dùng đại từ "it".' }],
      [{ q: 'Is that Linh? – No, it ___. It’s Mai.', o: ['is','isn’t','are','aren’t'], a: 1, tip: 'No, it isn’t.' }, { q: '___ is my teacher, Miss Hoa. (đứng ngay cạnh)', o: ['This','Those','These','They'], a: 0, tip: 'Số ít ở gần → This.' }]),

      U('Unit 4', 'Our bodies', [
        ['eye','/aɪ/','n','mắt','Open your eyes.'],
        ['ear','/ɪə/','n','tai','Touch your ears.'],
        ['nose','/nəʊz/','n','mũi','Touch your nose.'],
        ['mouth','/maʊθ/','n','miệng','Open your mouth.'],
        ['face','/feɪs/','n','khuôn mặt','Wash your face.']
      ], [{ title: 'Âm /eə/ và /ɪə/', rule: 'hair (/heə/), ear (/ɪə/).', examples: [['ear','/ɪə/','tai'],['hair','/heə/','tóc'],['eye','/aɪ/','mắt']] }],
      [{ title: 'Hỏi bộ phận cơ thể & Mệnh lệnh', formula: 'What’s this? → It’s a/an ... | Touch / Open your + [bộ phận]!', explain: 'Nhận diện và gọi tên bộ phận cơ thể.', examples: ['What’s this? – It’s an ear.'], note: 'an eye, an ear (bắt đầu bằng nguyên âm).' }],
      [{ q: 'What’s this? – It’s ___ eye.', o: ['a','an','the','are'], a: 1, tip: 'an eye.' }, { q: '___ your nose!', o: ['Touch','Touches','Touching','Touched'], a: 0, tip: 'Câu mệnh lệnh dùng V nguyên thể.' }]),

      U('Unit 5', 'My hobbies', [
        ['hobby','/ˈhɒbi/','n','sở thích','What’s your hobby?'],
        ['singing','/ˈsɪŋɪŋ/','n','ca hát','I like singing.'],
        ['drawing','/ˈdrɔːɪŋ/','n','vẽ tranh','My hobby is drawing.'],
        ['swimming','/ˈswɪmɪŋ/','n','bơi lội','I like swimming.'],
        ['cooking','/ˈkʊkɪŋ/','n','nấu ăn','She likes cooking.']
      ], [{ title: 'Âm /p/ và /r/', rule: 'painting (/p/), running (/r/).', examples: [['painting','/ˈpeɪntɪŋ/','vẽ màu'],['running','/ˈrʌnɪŋ/','chạy']] }],
      [{ title: 'Hỏi & nói về sở thích', formula: 'What’s your hobby? → It’s + V-ing. / I like + V-ing.', explain: 'Nói về hoạt động yêu thích của bản thân.', examples: ['What’s your hobby? – I like swimming.'], note: 'swim → swimming (gấp đôi chữ m).' }],
      [{ q: 'What’s your hobby? – I like ___.', o: ['swim','swimming','swims','swam'], a: 1, tip: 'like + V-ing (swimming).' }, { q: 'My ___ is drawing.', o: ['name','hobby','nose','friend'], a: 1, tip: 'hobby = sở thích.' }]),

      U('Review 1', 'Ôn tập tổng hợp (Units 1 – 5)', [
        ['meet','/miːt/','v','gặp gỡ','Nice to meet you.'],
        ['painting','/ˈpeɪntɪŋ/','n','tô màu, vẽ','I like painting.']
      ], [{ title: 'Tổng ôn ngữ âm Units 1–5', rule: '/b/ (bye), /h/ (hello), /ð/ (this), /ɪə/ (ear), /p/ (painting), /r/ (running).', examples: [['hello','/h/','Unit 1'],['this','/ð/','Unit 3'],['ear','/ɪə/','Unit 4']] }],
      [{ title: 'Tổng ôn mẫu câu Units 1–5 lớp 3', formula: 'How are you? · How old are you? · This/That is ... · What’s this? · What’s your hobby?', explain: 'Đề ôn giữa học kỳ 1 lớp 3.', examples: ['Hi, I’m Minh. I’m eight years old. I like drawing.'], note: 'Cẩn thận mạo từ an eye / an ear.' }],
      [{ q: 'Review: What’s this? – It’s ___ ear.', o: ['a','an','is','are'], a: 1, tip: 'an ear.' },
       { q: 'Review: How old are you? – I’m nine ___ old.', o: ['year','years','fine','hobbies'], a: 1, tip: 'nine years old.' },
       { q: 'Review: What’s your hobby? – It’s ___.', o: ['sing','sings','singing','sang'], a: 2, tip: 'It’s + V-ing.' },
       { q: 'Review: Is this Nam? – Yes, ___.', o: ['it is','it isn’t','I am','he is not'], a: 0, tip: 'Yes, it is.' }]),

      U('Unit 6', 'Our school', [
        ['classroom','/ˈklɑːsruːm/','n','phòng học','This is my classroom.'],
        ['library','/ˈlaɪbrəri/','n','thư viện','Let’s go to the library.'],
        ['playground','/ˈpleɪɡraʊnd/','n','sân chơi','Let’s go to the playground.'],
        ['art room','/ɑːt ruːm/','n','phòng mỹ thuật','That is our art room.'],
        ['music room','/ˈmjuːzɪk ruːm/','n','phòng âm nhạc','We sing in the music room.']
      ], [{ title: 'Cụm phụ âm /pl/ và /kl/', rule: 'playground (/pl/), classroom (/kl/).', examples: [['playground','/ˈpleɪɡraʊnd/','/pl/'],['classroom','/ˈklɑːsruːm/','/kl/']] }],
      [{ title: 'Rủ bạn đến các phòng ở trường', formula: 'Let’s go to the + [tên phòng]! → OK, let’s go!', explain: 'Giới thiệu trường học và rủ bạn cùng đi.', examples: ['Let’s go to the library!'], note: 'Let’s + go (nguyên thể).' }],
      [{ q: 'Let’s ___ to the music room!', o: ['go','goes','going','went'], a: 0, tip: 'Let’s + V nguyên thể.' }, { q: 'We read books in the ___.', o: ['playground','library','gym','art room'], a: 1, tip: 'library = thư viện.' }]),

      U('Unit 7', 'Classroom instructions', [
        ['stand up','/stænd ʌp/','phr.v','đứng lên','Stand up, please!'],
        ['sit down','/sɪt daʊn/','phr.v','ngồi xuống','Sit down, please!'],
        ['open','/ˈəʊpən/','v','mở ra','Open your book, please!'],
        ['close','/kləʊz/','v','đóng lại','Close your book!'],
        ['come in','/kʌm ɪn/','phr.v','vào lớp','May I come in?']
      ], [{ title: 'Cụm phụ âm /sp/ và /st/', rule: 'speak (/sp/), stand (/st/).', examples: [['speak','/spiːk/','/sp/'],['stand','/stænd/','/st/']] }],
      [{ title: 'Xin phép giáo viên trong lớp', formula: 'May I + V? → Yes, you can. / No, you can’t.', explain: 'Xin phép vào lớp, ra ngoài, nói tiếng Việt.', examples: ['May I go out? – Yes, you can.'], note: 'Sau May I dùng V nguyên thể.' }],
      [{ q: 'May I ___ in, Miss Hoa?', o: ['come','comes','coming','came'], a: 0, tip: 'May I + V nguyên thể.' }, { q: '___ up, please!', o: ['Sit','Stand','Open','Close'], a: 1, tip: 'Stand up = Đứng lên.' }]),

      U('Unit 8', 'My school things', [
        ['notebook','/ˈnəʊtbʊk/','n','quyển vở','I have a notebook.'],
        ['pencil case','/ˈpensl keɪs/','n','hộp bút','Do you have a pencil case?'],
        ['ruler','/ˈruːlə/','n','thước kẻ','I have a long ruler.'],
        ['eraser','/ɪˈreɪzə/','n','cục tẩy','Do you have an eraser?'],
        ['school bag','/skuːl bæɡ/','n','cặp sách','My school bag is blue.']
      ], [{ title: 'Âm /ʊ/ và /eə/', rule: 'book (/bʊk/), notebook (/ˈnəʊtbʊk/), eraser (/ɪˈreɪzə/).', examples: [['notebook','/ˈnəʊtbʊk/','quyển vở'],['eraser','/ɪˈreɪzə/','cục tẩy']] }],
      [{ title: 'Hỏi đồ dùng học tập', formula: 'Do you have a/an + [đồ vật]? → Yes, I do. / No, I don’t.', explain: 'Hỏi bạn có đồ dùng học tập nào không.', examples: ['Do you have a ruler? – Yes, I do.'], note: 'Dùng "an" trước eraser (an eraser).' }],
      [{ q: 'Do you have ___ eraser? – Yes, I do.', o: ['a','an','the','some'], a: 1, tip: 'an eraser.' }, { q: 'Do you have a pencil case? – No, I ___.', o: ['do','don’t','am not','can’t'], a: 1, tip: 'No, I don’t.' }]),

      U('Unit 9', 'Colours', [
        ['orange','/ˈɒrɪndʒ/','adj','màu cam','It’s orange.'],
        ['purple','/ˈpɜːpl/','adj','màu tím','My pen is purple.'],
        ['brown','/braʊn/','adj','màu nâu','They’re brown.'],
        ['green','/ɡriːn/','adj','màu xanh lá','The ruler is green.'],
        ['white','/waɪt/','adj','màu trắng','My eraser is white.']
      ], [{ title: 'Cụm phụ âm /bl/ và /br/', rule: 'blue (/bl/), black (/bl/), brown (/br/).', examples: [['blue','/bluː/','/bl/'],['brown','/braʊn/','/br/']] }],
      [{ title: 'Hỏi màu sắc (Số ít & Số nhiều)', formula: 'Số ít: What colour is it? → It’s... | Số nhiều: What colour are they? → They’re...', explain: 'Phân biệt chính xác is it và are they.', examples: ['What colour are your pens? – They’re blue.'], note: 'They’re = They are.' }],
      [{ q: 'What colour ___ your notebooks? – They’re green.', o: ['is','am','are','do'], a: 2, tip: 'notebooks số nhiều → are.' }, { q: 'What colour is your school bag? – ___ orange.', o: ['It’s','They’re','I’m','He’s'], a: 0, tip: 'Số ít → It’s.' }]),

      U('Unit 10', 'Break time activities', [
        ['chess','/tʃes/','n','cờ vua','I play chess at break time.'],
        ['badminton','/ˈbædmɪntən/','n','cầu lông','We play badminton.'],
        ['table tennis','/ˈteɪbl tenɪs/','n','bóng bàn','He plays table tennis.'],
        ['volleyball','/ˈvɒlibɔːl/','n','bóng chuyền','They play volleyball.'],
        ['word puzzle','/wɜːd ˈpʌzl/','n','trò chơi ô chữ','I do word puzzles.']
      ], [{ title: 'Âm /f/ và /v/', rule: 'football (/f/), volleyball (/v/).', examples: [['football','/ˈfʊtbɔːl/','/f/'],['volleyball','/ˈvɒlibɔːl/','/v/']] }],
      [{ title: 'Hỏi hoạt động giờ ra chơi', formula: 'What do you do at break time? → I play + [môn thể thao].', explain: 'Nói về trò chơi cùng bạn bè giờ ra chơi.', examples: ['I play badminton at break time.'], note: 'play chess/football; do word puzzles.' }],
      [{ q: 'What do you do ___ break time?', o: ['in','on','at','to'], a: 2, tip: 'at break time.' }, { q: 'I play ___ with my friends.', o: ['chess','a chess','the chess','word puzzles'], a: 0, tip: 'play chess (word puzzles dùng "do").' }]),

      U('Review 2', 'Ôn tập tổng hợp (Units 6 – 10)', [
        ['gym','/dʒɪm/','n','phòng thể chất','Let’s go to the gym.'],
        ['break time','/breɪk taɪm/','n','giờ ra chơi','We have fun at break time.']
      ], [{ title: 'Tổng ôn ngữ âm Units 6–10', rule: '/pl/ (playground), /kl/ (classroom), /sp/ (speak), /bl/ (blue), /br/ (brown), /f/ (football), /v/ (volleyball).', examples: [['playground','/pl/','Unit 6'],['brown','/br/','Unit 9'],['volleyball','/v/','Unit 10']] }],
      [{ title: 'Tổng ôn học kỳ 1 lớp 3 (Units 6–10)', formula: 'Let’s go to... · May I...? · Do you have...? · What colour is it / are they? · What do you do at break time?', explain: 'Ôn thi cuối học kỳ 1 lớp 3.', examples: ['May I open my notebook? – Yes, you can.'], note: 'Kiểm tra kỹ số ít (is it) vs số nhiều (are they).' }],
      [{ q: 'Review: May I ___ out? – Yes, you can.', o: ['go','goes','going','went'], a: 0, tip: 'May I + V nguyên thể.' },
       { q: 'Review: What colour ___ your rulers? – They’re yellow.', o: ['is','am','are','do'], a: 2, tip: 'rulers số nhiều → are.' },
       { q: 'Review: Do you have a notebook? – Yes, ___.', o: ['I am','I do','it is','you can'], a: 1, tip: 'Do you...? → Yes, I do.' },
       { q: 'Review: Let’s go to the ___ to read books.', o: ['library','chess','eraser','purple'], a: 0, tip: 'library = thư viện.' }])
    ],
    skills: {
      listen: { title: 'Nghe tổng hợp lớp 3', script: 'Hello! My name is Linh. I am eight years old. This is my school bag. I have a purple pencil case and an eraser. At break time, I play badminton in the playground.', q: 'Giờ ra chơi Linh chơi môn gì?', opts: ['Cờ vua','Cầu lông','Bóng bàn','Bóng chuyền'], ans: 1 },
      speak: { title: 'Tự giới thiệu bản thân lớp 3', prompt: 'Bấm micro và đọc to:', sample: 'Hello, my name is Minh. I am eight years old. I like drawing and playing chess.' },
      read: { title: 'Đọc về ngôi trường của em', text: 'This is my school. That is the library and that is the art room. I have a new notebook and a green ruler. At break time, I play table tennis with Nam.', q: 'Cây thước kẻ của bạn nhỏ màu gì?', opts: ['Màu đỏ','Màu xanh dương','Màu xanh lá','Màu cam'], ans: 2 },
      write: { title: 'Viết 3 câu giới thiệu bản thân', task: 'Viết tên, tuổi và hoạt động giờ ra chơi.', outline: ['Hello! My name is ...', 'I am ... years old.', 'At break time, I play ...'], sample: 'Hello! My name is Nam. I am eight years old. At break time, I play badminton with my friends.' }
    }
  },

  /* ==================== LỚP 4 (10 UNITS + 2 REVIEWS) ==================== */
  {
    id: 'gs4', group: 'gs-th', title: 'Global Success 4', sub: 'Tiếng Anh lớp 4 · 10 Units + 2 Reviews chuẩn SGK', badge: 'Lớp 4',
    units: [
      U('Unit 1', 'My friends', [
        ['Vietnam','/ˌvjetˈnæm/','n','nước Việt Nam','I’m from Vietnam.'],
        ['Australia','/ɒˈstreɪliə/','n','nước Úc','She’s from Australia.'],
        ['Japan','/dʒəˈpæn/','n','nước Nhật Bản','Akiko is from Japan.'],
        ['Malaysia','/məˈleɪʒə/','n','nước Ma-lai-xi-a','Hakim is from Malaysia.']
      ], [{ title: 'Trọng âm tên quốc gia', rule: 'VietNAM, JaPAN, AusTRAlia, MaLAYsia.', examples: [['Japan','/dʒəˈpæn/','âm 2'],['Australia','/ɒˈstreɪliə/','âm 2']] }],
      [{ title: 'Hỏi quê quán', formula: 'Where are you / is he from? → I’m / He’s from + [tên nước].', explain: 'Giới thiệu bạn bè quốc tế.', examples: ['Where is she from? – She’s from Britain.'], note: 'Tên quốc gia luôn viết hoa.' }],
      [{ q: 'Where ___ Hakim from? – He’s from Malaysia.', o: ['am','is','are','do'], a: 1, tip: 'Hakim (số ít) → is.' }, { q: 'She is from ___.', o: ['Australia','Australian','Vietnamese','Japanese'], a: 0, tip: 'from + tên quốc gia.' }]),

      U('Unit 2', 'Time and daily routines', [
        ['get up','/ɡet ʌp/','phr.v','thức dậy','I get up at six o’clock.'],
        ['have breakfast','/hæv ˈbrekfəst/','phr','ăn sáng','I have breakfast at 6:30.'],
        ['go to school','/ɡəʊ tuː skuːl/','phr','đi học','I go to school at 7:00.'],
        ['go to bed','/ɡəʊ tuː bed/','phr','đi ngủ','I go to bed at 9:30.']
      ], [{ title: 'Âm /t/ và /d/', rule: 'get (/t/), time (/t/), bed (/d/), day (/d/).', examples: [['time','/taɪm/','/t/'],['bed','/bed/','/d/']] }],
      [{ title: 'Hỏi giờ & lịch sinh hoạt', formula: 'What time is it? → It’s [giờ]. | What time do you + V? → I + V + at [giờ].', explain: 'Nói thời gian biểu mỗi ngày.', examples: ['What time do you go to bed? – At nine thirty.'], note: 'at + giờ cụ thể.' }],
      [{ q: 'What time ___ you get up?', o: ['do','does','is','are'], a: 0, tip: 'do you + V.' }, { q: 'I go to school ___ seven o’clock.', o: ['in','on','at','to'], a: 2, tip: 'at + giờ.' }]),

      U('Unit 3', 'My week', [
        ['Monday','/ˈmʌndeɪ/','n','thứ Hai','What day is it today? – It’s Monday.'],
        ['Wednesday','/ˈwenzdeɪ/','n','thứ Tư','I study at school on Wednesday.'],
        ['housework','/ˈhaʊswɜːk/','n','việc nhà','I do housework on Saturdays.'],
        ['listen to music','/ˈlɪsn tuː ˈmjuːzɪk/','phr','nghe nhạc','I listen to music on Sundays.']
      ], [{ title: 'Phát âm Wednesday (câm d)', rule: 'Wednesday đọc /ˈwenzdeɪ/ (2 âm tiết, câm chữ d).', examples: [['Wednesday','/ˈwenzdeɪ/','thứ Tư'],['Saturday','/ˈsætədeɪ/','thứ Bảy']] }],
      [{ title: 'Hỏi thứ & hoạt động trong tuần', formula: 'What day is it today? → It’s [thứ]. | What do you do on + [thứ]?', explain: 'Dùng giới từ "on" trước các thứ trong tuần.', examples: ['I do housework on Sundays.'], note: 'on Mondays = vào các ngày thứ Hai.' }],
      [{ q: 'What do you do ___ Sundays?', o: ['in','on','at','for'], a: 1, tip: 'on + thứ.' }, { q: 'What ___ is it today? – It’s Friday.', o: ['time','day','month','year'], a: 1, tip: 'What day is it today?' }]),

      U('Unit 4', 'My birthday party', [
        ['January','/ˈdʒænjuəri/','n','tháng 1','My birthday is in January.'],
        ['May','/meɪ/','n','tháng 5','Her birthday is in May.'],
        ['grapes','/ɡreɪps/','n','nho','I want some grapes.'],
        ['lemonade','/ˌleməˈneɪd/','n','nước chanh','I want some lemonade.']
      ], [{ title: 'Âm /dʒ/ và /w/', rule: 'January (/dʒ/), jam (/dʒ/), water (/w/).', examples: [['January','/ˈdʒænjuəri/','tháng 1'],['water','/ˈwɔːtə/','nước']] }],
      [{ title: 'Hỏi tháng sinh nhật & Mời đồ ăn', formula: 'When’s your birthday? → It’s in [tháng]. | What do you want to eat/drink? → I want some ...', explain: 'Dùng "in" trước tháng trong năm.', examples: ['When’s your birthday? – It’s in March.'], note: 'some + danh từ số nhiều / không đếm được.' }],
      [{ q: 'When’s your birthday? – It’s ___ May.', o: ['at','on','in','to'], a: 2, tip: 'in + tháng.' }, { q: 'What do you want to ___? – Some lemonade, please.', o: ['eat','drink','play','go'], a: 1, tip: 'lemonade → drink.' }]),

      U('Unit 5', 'Things we can do', [
        ['ride a bike','/raɪd ə baɪk/','phr','đạp xe','Can you ride a bike?'],
        ['roller skate','/ˈrəʊlə skeɪt/','v','trượt pa-tin','She can roller skate.'],
        ['cook','/kʊk/','v','nấu ăn','He can cook noodles.'],
        ['draw','/drɔː/','v','vẽ','I can draw, but I can’t swim.']
      ], [{ title: 'Phân biệt can /kən/ và can’t /kɑːnt/', rule: 'can đọc nhẹ, can’t đọc rõ và nhấn mạnh.', examples: [['can swim','/kən swɪm/','biết bơi'],['can’t swim','/kɑːnt swɪm/','không biết bơi']] }],
      [{ title: 'Hỏi & nói về khả năng với Can', formula: 'Can you / he / she + V? → Yes, ... can. / No, ... can’t. | S + can + V1, but S + can’t + V2.', explain: 'Nối hai khả năng đối lập bằng "but".', examples: ['He can ride a bike, but he can’t roller skate.'], note: 'Sau can/can’t luôn dùng V nguyên thể.' }],
      [{ q: 'Can she ___? – Yes, she can.', o: ['cook','cooks','cooking','cooked'], a: 0, tip: 'Can + S + V nguyên thể.' }, { q: 'I can swim, ___ I can’t roller skate.', o: ['and','but','or','so'], a: 1, tip: 'Hai vế trái ngược dùng "but".' }]),

      U('Review 1', 'Ôn tập tổng hợp (Units 1 – 5)', [
        ['weekend','/ˌwiːkˈend/','n','cuối tuần','I play football at the weekend.'],
        ['party','/ˈpɑːti/','n','bữa tiệc','Come to my birthday party!']
      ], [{ title: 'Tổng ôn ngữ âm Units 1–5 lớp 4', rule: 'Japan (/dʒ/), Wednesday (câm d), can (/kən/) vs can’t (/kɑːnt/).', examples: [['Wednesday','/ˈwenzdeɪ/','câm d'],['can’t','/kɑːnt/','không thể']] }],
      [{ title: 'Tổng ôn giới từ in / on / at (Units 1–5)', formula: 'at + giờ (at 6:30) | on + thứ (on Monday) | in + tháng (in May)', explain: 'Nắm chắc bộ 3 giới từ thời gian để đạt điểm tối đa kiểm tra giữa kỳ 1.', examples: ['I get up at 6:00 on Mondays. My birthday is in April.'], note: 'Không nhầm on và in.' }],
      [{ q: 'Review: I have breakfast ___ 6:30 ___ Mondays.', o: ['in / on','at / on','on / at','at / in'], a: 1, tip: 'at + giờ, on + thứ.' },
       { q: 'Review: Where is Linda from? – She’s from ___.', o: ['Britain','British','Vietnamese','Japanese'], a: 0, tip: 'from + tên nước (Britain).' },
       { q: 'Review: My birthday is ___ October.', o: ['at','on','in','by'], a: 2, tip: 'in + tháng.' }]),

      U('Unit 6', 'Our school facilities', [
        ['mountain','/ˈmaʊntən/','n','ngọn núi','My school is in the mountains.'],
        ['village','/ˈvɪlɪdʒ/','n','ngôi làng','Her school is in a village.'],
        ['computer room','/kəmˈpjuːtə ruːm/','n','phòng tin học','There are two computer rooms.'],
        ['garden','/ˈɡɑːdn/','n','khu vườn','There is a big garden at my school.']
      ], [{ title: 'Âm /s/ và /z/ ở danh từ số nhiều', rule: 'playgrounds (/z/), gardens (/z/), buildings (/z/).', examples: [['buildings','/ˈbɪldɪŋz/','/z/'],['gardens','/ˈɡɑːdnz/','/z/']] }],
      [{ title: 'Hỏi vị trí & số lượng phòng học', formula: 'Where’s your school? → It’s in the ... | How many + N(số nhiều) + are there? → There is one / There are ...', explain: 'Đếm cơ sở vật chất trường học.', examples: ['How many computer rooms are there? – There are two.'], note: 'How many + N số nhiều.' }],
      [{ q: 'How many ___ are there at your school?', o: ['garden','gardens','a garden','is garden'], a: 1, tip: 'How many + N số nhiều.' }, { q: 'My school is ___ the city.', o: ['in','on','at','to'], a: 0, tip: 'in the city / in the village.' }]),

      U('Unit 7', 'Our timetables', [
        ['Vietnamese','/ˌvjetnəˈmiːz/','n','Tiếng Việt','I have Vietnamese every day.'],
        ['science','/ˈsaɪəns/','n','Khoa học','When do you have science?'],
        ['history','/ˈhɪstri/','n','Lịch sử','We have history and geography on Fridays.'],
        ['music','/ˈmjuːzɪk/','n','Âm nhạc','I have music on Wednesday.']
      ], [{ title: 'Trọng âm môn học', rule: 'SCI-ence, HIS-to-ry, MU-sic, Viet-na-MESE.', examples: [['science','/ˈsaɪəns/','âm 1'],['Vietnamese','/ˌvjetnəˈmiːz/','âm 3']] }],
      [{ title: 'Hỏi môn học theo thời khoá biểu', formula: 'What subjects do you have today? → I have ... | When do you have [môn]? → I have it on [thứ].', explain: 'Trao đổi về thời khoá biểu hằng ngày.', examples: ['When do you have English? – I have it on Mondays and Thursdays.'], note: 'Dùng "on" trước thứ.' }],
      [{ q: '___ do you have maths? – I have it every day.', o: ['What','When','Where','Who'], a: 1, tip: 'Hỏi khi nào → When.' }, { q: 'I ___ science on Tuesdays.', o: ['am','have','has','do'], a: 1, tip: 'I have + môn học.' }]),

      U('Unit 8', 'My favourite subjects', [
        ['favourite','/ˈfeɪvərɪt/','adj','yêu thích nhất','What’s your favourite subject?'],
        ['painter','/ˈpeɪntə/','n','hoạ sĩ','I want to be a painter.'],
        ['English teacher','/ˈɪŋɡlɪʃ ˈtiːtʃə/','n','giáo viên tiếng Anh','I want to be an English teacher.'],
        ['IT','/ˌaɪ ˈtiː/','n','Tin học','I like IT because it’s interesting.']
      ], [{ title: 'Âm /k/ và /tʃ/', rule: 'subject (/k/), teacher (/tʃ/).', examples: [['teacher','/ˈtiːtʃə/','/tʃ/'],['painter','/ˈpeɪntə/','âm 1']] }],
      [{ title: 'Hỏi lý do thích môn học', formula: 'Why do you like [môn]? → Because I want to be a/an [nghề].', explain: 'Trả lời câu hỏi Why bằng Because.', examples: ['Why do you like art? – Because I want to be a painter.'], note: 'want to be + a/an + nghề nghiệp.' }],
      [{ q: '___ do you like art? – Because I want to be a painter.', o: ['What','When','Why','Where'], a: 2, tip: 'Why ...? – Because ...' }, { q: 'She wants to be ___ English teacher.', o: ['a','an','the','some'], a: 1, tip: 'an English teacher.' }]),

      U('Unit 9', 'Our sports day', [
        ['sports day','/spɔːts deɪ/','n','ngày hội thể thao','Is your sports day in November?'],
        ['September','/sepˈtembə/','n','tháng 9','Our sports day is in September.'],
        ['November','/nəʊˈvembə/','n','tháng 11','It’s in November.'],
        ['December','/dɪˈsembə/','n','tháng 12','Winter starts in December.']
      ], [{ title: 'Trọng âm các tháng cuối năm', rule: 'SepTEMber, OcTOber, NoVEMber, DeCEMber (đều nhấn âm 2!).', examples: [['September','/sepˈtembə/','âm 2'],['November','/nəʊˈvembə/','âm 2']] }],
      [{ title: 'Hỏi ngày hội thể thao', formula: 'Is your sports day in [tháng]? → Yes, it is. / No, it isn’t. It’s in [tháng].', explain: 'Hỏi xác nhận tháng diễn ra sự kiện.', examples: ['When’s your sports day? – It’s in October.'], note: 'in + tháng.' }],
      [{ q: 'Is your sports day ___ November? – Yes, it is.', o: ['on','at','in','to'], a: 2, tip: 'in + tháng.' }, { q: 'Trọng âm của "December" rơi vào âm mấy?', o: ['Âm 1','Âm 2','Âm 3','Không có'], a: 1, tip: 'De-CEM-ber nhấn âm 2.' }]),

      U('Unit 10', 'Our summer holidays', [
        ['beach','/biːtʃ/','n','bãi biển','Were you on the beach last weekend?'],
        ['campsite','/ˈkæmpsaɪt/','n','khu cắm trại','We were at the campsite.'],
        ['zoo','/zuː/','n','sở thú','I was at the zoo yesterday.'],
        ['countryside','/ˈkʌntrisaɪd/','n','nông thôn','They were in the countryside.']
      ], [{ title: 'Âm /iː/ và /ɪ/', rule: 'beach (/iː/), sea (/iː/) vs city (/ɪ/), village (/ɪ/).', examples: [['beach','/biːtʃ/','/iː/'],['village','/ˈvɪlɪdʒ/','/ɪ/']] }],
      [{ title: 'Quá khứ của To Be (was / were)', formula: 'Were you at the ... last weekend? → Yes, I was. / No, I wasn’t. | Where were you last summer? → I was in ...', explain: 'Hỏi vị trí trong quá khứ.', examples: ['Where were you yesterday? – I was at the zoo.'], note: 'I/He/She/It + was; You/We/They + were.' }],
      [{ q: 'Where ___ you last summer? – I was in Da Nang.', o: ['was','were','are','do'], a: 1, tip: 'you + were.' }, { q: 'Were you at the campsite? – Yes, I ___.', o: ['am','was','were','did'], a: 1, tip: 'Yes, I was.' }]),

      U('Review 2', 'Ôn tập tổng hợp (Units 6 – 10)', [
        ['geography','/dʒiˈɒɡrəfi/','n','Địa lý','I have geography on Thursdays.'],
        ['last summer','/lɑːst ˈsʌmə/','phr','mùa hè trước','I was on the beach last summer.']
      ], [{ title: 'Tổng ôn ngữ âm & trọng âm Units 6–10', rule: 'September/November/December nhấn âm 2; beach (/iː/) vs village (/ɪ/).', examples: [['November','/nəʊˈvembə/','âm 2'],['beach','/biːtʃ/','/iː/']] }],
      [{ title: 'Tổng ôn cuối học kỳ 1 lớp 4', formula: 'How many ... are there? · When do you have ...? · Why do you like ...? · Where were you last ...?', explain: 'Luyện đề tổng hợp cuối kỳ 1 lớp 4.', examples: ['Where were you last weekend? – I was at the campsite.'], note: 'Phân biệt hiện tại (are) và quá khứ (were).' }],
      [{ q: 'Review: Where ___ she yesterday? – She ___ at the zoo.', o: ['was / was','were / was','is / was','was / were'], a: 0, tip: 'She + was.' },
       { q: 'Review: How many computer rooms ___ there?', o: ['is','are','was','do'], a: 1, tip: 'computer rooms số nhiều → are.' },
       { q: 'Review: Why do you like music? – ___ I want to be a singer.', o: ['So','But','Because','And'], a: 2, tip: 'Why → Because.' }])
    ],
    skills: {
      listen: { title: 'Nghe tổng hợp lớp 4', script: 'Hi, I am Mai. On Mondays, I have Vietnamese, maths and English. My favourite subject is English because I want to be an English teacher. Last weekend, I was at the campsite with my family.', q: 'Cuối tuần trước Mai ở đâu?', opts: ['Ở bãi biển','Ở sở thú','Ở khu cắm trại','Ở nhà'], ans: 2 },
      speak: { title: 'Nói về môn học yêu thích lớp 4', prompt: 'Bấm micro và đọc to:', sample: 'My favourite subject is English because I want to be an English teacher.' },
      read: { title: 'Đọc về trường của Phong', text: 'Phong’s school is in a quiet village. There is a big garden and two computer rooms. His sports day is in November. Last summer, he was on the beach in Nha Trang.', q: 'Trường của Phong có mấy phòng tin học?', opts: ['Một','Hai','Ba','Không có'], ans: 1 },
      write: { title: 'Viết 4 câu về bản thân lớp 4', task: 'Kể quê quán, môn học yêu thích và nơi em đã đi mùa hè trước.', outline: ['I am from ...', 'My favourite subject is ... because ...', 'Last summer, I was in ...'], sample: 'I am from Vietnam. My favourite subject is English because I want to be a teacher. Last summer, I was on the beach in Da Nang.' }
    }
  },

  /* ==================== LỚP 5 (10 UNITS + 2 REVIEWS) ==================== */
  {
    id: 'gs5', group: 'gs-th', title: 'Global Success 5', sub: 'Tiếng Anh lớp 5 · 10 Units + 2 Reviews chuẩn SGK', badge: 'Lớp 5',
    units: [
      U('Unit 1', 'All about me!', [
        ['city','/ˈsɪti/','n','thành phố','I live in the city.'],
        ['countryside','/ˈkʌntrisaɪd/','n','nông thôn','She lives in the countryside.'],
        ['dolphin','/ˈdɒlfɪn/','n','cá heo','My favourite animal is a dolphin.'],
        ['sandwich','/ˈsænwɪtʃ/','n','bánh kẹp','My favourite food is a sandwich.']
      ], [{ title: 'Trọng âm từ 2 âm tiết', rule: 'DOL-phin, SAND-wich, CI-ty (nhấn âm 1).', examples: [['dolphin','/ˈdɒlfɪn/','âm 1'],['sandwich','/ˈsænwɪtʃ/','âm 1']] }],
      [{ title: 'Giới thiệu đầy đủ về bản thân', formula: 'Can you tell me about yourself? → I’m in Class 5A. I live in ...', explain: 'Mẫu câu tự giới thiệu mạch lạc lớp 5.', examples: ['I live in the city. My favourite sport is table tennis.'], note: 'in Class 5A (viết hoa Class).' }],
      [{ q: 'Can you tell me ___ yourself?', o: ['about','for','with','to'], a: 0, tip: 'tell sb about sth.' }, { q: 'My favourite ___ is a dolphin.', o: ['food','sport','animal','colour'], a: 2, tip: 'dolphin = cá heo (animal).' }]),

      U('Unit 2', 'Our homes', [
        ['address','/əˈdres/','n','địa chỉ','What’s your address?'],
        ['building','/ˈbɪldɪŋ/','n','toà nhà','Do you live in this building?'],
        ['tower','/ˈtaʊə/','n','toà tháp','I live in a flat in Hanoi Tower.'],
        ['flat','/flæt/','n','căn hộ','Our flat is on the tenth floor.']
      ], [{ title: 'Trọng âm BUIL-ding vs. ad-DRESS', rule: 'building (/ˈbɪldɪŋ/) nhấn âm 1; address (/əˈdres/) nhấn âm 2.', examples: [['building','/ˈbɪldɪŋ/','âm 1'],['address','/əˈdres/','âm 2']] }],
      [{ title: 'Hỏi địa chỉ & loại nhà ở', formula: 'Do you live in this house/flat? | What’s your address? → It’s [số nhà + tên đường].', explain: 'Cung cấp địa chỉ nhà chính xác.', examples: ['It’s 65 Le Loi Street.'], note: 'on the + số thứ tự + floor.' }],
      [{ q: 'What’s your ___? – It’s 18 Tran Hung Dao Street.', o: ['address','tower','flat','building'], a: 0, tip: 'address = địa chỉ.' }, { q: 'Our flat is ___ the fifth floor.', o: ['in','on','at','to'], a: 1, tip: 'on the fifth floor.' }]),

      U('Unit 3', 'My foreign friends', [
        ['foreign','/ˈfɒrən/','adj','nước ngoài','I have a foreign friend from Malaysia.'],
        ['clever','/ˈklevə/','adj','thông minh','He is very clever.'],
        ['helpful','/ˈhelpfl/','adj','hay giúp đỡ','She is friendly and helpful.'],
        ['active','/ˈæktɪv/','adj','năng động','Tom is an active boy.']
      ], [{ title: 'Trọng âm tính từ tính cách', rule: 'CLE-ver, HELP-ful, AC-tive, FRIEND-ly đều nhấn âm 1.', examples: [['clever','/ˈklevə/','âm 1'],['helpful','/ˈhelpfl/','âm 1'],['active','/ˈæktɪv/','âm 1']] }],
      [{ title: 'Hỏi ngoại hình & tính cách', formula: 'What nationality is he/she? → He’s/She’s... | What’s he/she like? → He’s/She’s [tính từ tính cách].', explain: 'Phân biệt "What’s he like?" (tính cách) với "What does he like?" (sở thích).', examples: ['What’s she like? – She’s friendly and helpful.'], note: 'Australian, Malaysian, American, Japanese.' }],
      [{ q: 'What’s your new friend ___? – He’s very clever and helpful.', o: ['look','like','likes','liking'], a: 1, tip: 'What’s he like? = Cậu ấy tính cách thế nào?' }, { q: 'What ___ is she? – She’s Australian.', o: ['country','nationality','address','hobby'], a: 1, tip: 'nationality = quốc tịch.' }]),

      U('Unit 4', 'Our free-time activities', [
        ['surf the Internet','/sɜːf ði ˈɪntənet/','phr','lướt mạng','I sometimes surf the Internet.'],
        ['water the flowers','/ˈwɔːtə ðə ˈflaʊəz/','phr','tưới hoa','She always waters the flowers.'],
        ['walk the dog','/wɔːk ðə dɒɡ/','phr','dắt chó đi dạo','I often walk the dog in the park.'],
        ['play the violin','/pleɪ ðə ˌvaɪəˈlɪn/','phr','chơi đàn vĩ cầm','He usually plays the violin.']
      ], [{ title: 'Trọng âm trạng từ tần suất', rule: 'AL-ways, U-sually, OF-ten, SOME-times, NE-ver đều nhấn âm 1.', examples: [['always','/ˈɔːlweɪz/','âm 1'],['usually','/ˈjuːʒuəli/','âm 1']] }],
      [{ title: 'Trạng từ tần suất (Adverbs of Frequency)', formula: 'always → usually → often → sometimes → rarely → never (đứng TRƯỚC động từ thường)', explain: 'Nói tần suất thực hiện hoạt động cuối tuần.', examples: ['What do you do at the weekend? – I usually water the flowers.'], note: 'Nhớ thêm -s/-es với He/She.' }],
      [{ q: 'She always ___ the flowers in the morning.', o: ['water','waters','watering','watered'], a: 1, tip: 'She + waters.' }, { q: 'I like ___ the violin in my free time.', o: ['play','playing','plays','played'], a: 1, tip: 'like + V-ing.' }]),

      U('Unit 5', 'My future job', [
        ['firefighter','/ˈfaɪəfaɪtə/','n','lính cứu hoả','I’d like to be a firefighter.'],
        ['gardener','/ˈɡɑːdnə/','n','người làm vườn','A gardener grows flowers.'],
        ['writer','/ˈraɪtə/','n','nhà văn','She’d like to be a writer.'],
        ['reporter','/rɪˈpɔːtə/','n','phóng viên','He’d like to report the news.']
      ], [{ title: 'Hậu tố nghề nghiệp -er (/ə/)', rule: 'writer (/ˈraɪtə/), gardener (/ˈɡɑːdnə/), reporter (/rɪˈpɔːtə/).', examples: [['writer','/ˈraɪtə/','nhà văn'],['reporter','/rɪˈpɔːtə/','phóng viên']] }],
      [{ title: 'Hỏi nghề nghiệp mơ ước & lý do', formula: 'What would you like to be in the future? → I’d like to be a... | Why? → Because I’d like to + V.', explain: 'Nêu ước mơ nghề nghiệp kèm lý do.', examples: ['I’d like to be a writer because I’d like to write stories for children.'], note: 'I’d like to + V nguyên thể.' }],
      [{ q: 'What would you like ___ in the future?', o: ['be','being','to be','been'], a: 2, tip: 'would like + to V.' }, { q: 'He wants to report the news. He’d like to be a ___.', o: ['gardener','reporter','firefighter','writer'], a: 1, tip: 'reporter = phóng viên.' }]),

      U('Review 1', 'Ôn tập tổng hợp (Units 1 – 5)', [
        ['future','/ˈfjuːtʃə/','n','tương lai','What would you like to be in the future?'],
        ['story','/ˈstɔːri/','n','câu chuyện','I’d like to write stories.']
      ], [{ title: 'Tổng ôn trọng âm Units 1–5 lớp 5', rule: 'DOL-phin, BUIL-ding, CLE-ver, AL-ways (âm 1); ad-DRESS, re-POR-ter (âm 2).', examples: [['building','/ˈbɪldɪŋ/','âm 1'],['reporter','/rɪˈpɔːtə/','âm 2']] }],
      [{ title: 'Tổng ôn giữa kỳ 1 lớp 5 (Units 1–5)', formula: 'What’s your address? · What’s he like? · What do you do at the weekend? · What would you like to be?', explain: 'Hệ thống lại 4 nhóm mẫu câu trọng tâm.', examples: ['He is active and always walks the dog at the weekend.'], note: 'Chú ý chia động từ với ngôi thứ 3 số ít.' }],
      [{ q: 'Review: What’s Mai like? – She’s ___.', o: ['swimming','helpful','Australia','stories'], a: 1, tip: 'Hỏi tính cách trả lời bằng tính từ (helpful).' },
       { q: 'Review: Chọn từ có trọng âm khác:', o: ['clever','helpful','active','reporter'], a: 3, tip: 'reporter nhấn âm 2, ba từ kia nhấn âm 1.' },
       { q: 'Review: Because I’d like to ___ flowers, I want to be a gardener.', o: ['grow','grows','growing','grew'], a: 0, tip: 'would like to + V nguyên thể.' }]),

      U('Unit 6', 'Our school rooms', [
        ['ground floor','/ɡraʊnd flɔː/','n','tầng trệt','The art room is on the ground floor.'],
        ['go upstairs','/ɡəʊ ˌʌpˈsteəz/','phr','đi lên lầu','Go upstairs and turn right.'],
        ['go past','/ɡəʊ pɑːst/','phr','đi ngang qua','Go past the library.'],
        ['turn left','/tɜːn left/','phr','rẽ trái','Turn left at the corridor.']
      ], [{ title: 'Trọng âm từ chỉ hướng', rule: 'upSTAIRS (âm 2), downSTAIRS (âm 2), CORridor (âm 1).', examples: [['upstairs','/ˌʌpˈsteəz/','âm 2'],['corridor','/ˈkɒrɪdɔː/','âm 1']] }],
      [{ title: 'Hỏi & chỉ đường trong trường', formula: 'Where’s the ...? → It’s on the [tầng] floor. | Could you tell me the way to...? → Go upstairs / Go past ... / Turn left.', explain: 'Hỏi và chỉ đường lịch sự.', examples: ['Go past the computer room and turn right.'], note: 'first (1st), second (2nd), third (3rd).' }],
      [{ q: 'Could you tell me the ___ to the music room?', o: ['way','floor','room','stair'], a: 0, tip: 'the way to ... = đường tới ...' }, { q: 'The library is on the ___ floor.', o: ['two','second','twice','twelfth of'], a: 1, tip: 'Số thứ tự: on the second floor.' }]),

      U('Unit 7', 'Our favourite school activities', [
        ['solve maths problems','/sɒlv mæθs ˈprɒbləmz/','phr','giải bài toán','He likes solving maths problems.'],
        ['do projects','/duː ˈprɒdʒekts/','phr','làm dự án','We enjoy doing projects.'],
        ['read books','/riːd bʊks/','phr','đọc sách','She likes reading books.'],
        ['useful','/ˈjuːsfl/','adj','hữu ích','I think it’s useful for group work.']
      ], [{ title: 'Trọng âm từ chỉ hoạt động học tập', rule: 'PRO-ject, PROB-lem, USE-ful (nhấn âm 1); ac-TI-vity (nhấn âm 2).', examples: [['project','/ˈprɒdʒekt/','âm 1'],['useful','/ˈjuːsfl/','âm 1']] }],
      [{ title: 'Hỏi hoạt động học tập yêu thích & lý do', formula: 'What school activity does he/she like? → He/She likes + V-ing. | Why? → Because he/she thinks it’s [tính từ].', explain: 'Mô tả lý do yêu thích các hoạt động ở trường.', examples: ['Why does he like doing projects? – Because he thinks it’s good for group work.'], note: 'He/She likes + V-ing.' }],
      [{ q: 'She likes ___ maths problems because it’s fun.', o: ['solve','solves','solving','solved'], a: 2, tip: 'like + V-ing.' }, { q: 'Why ___ he like reading books?', o: ['do','does','is','are'], a: 1, tip: 'he → does.' }]),

      U('Unit 8', 'In our classroom', [
        ['crayon','/ˈkreɪɒn/','n','bút sáp màu','Whose crayon is this?'],
        ['glue stick','/ɡluː stɪk/','n','keo dán khô','The glue stick is beside the pencil case.'],
        ['set square','/set skweə/','n','thước ê-ke','It’s Nam’s set square.'],
        ['beside','/bɪˈsaɪd/','prep','bên cạnh','My pen is beside the notebook.']
      ], [{ title: 'Ngữ điệu câu hỏi Whose & Where', rule: 'Câu hỏi bắt đầu bằng Whose / Where xuống giọng cuối câu.', examples: [['Whose crayon is this? ↘','','xuống giọng']] }],
      [{ title: 'Hỏi vị trí & sở hữu cách (’s)', formula: 'Where are the ...? → They’re beside/under/above... | Whose [đồ vật] is this? → It’s [Tên]’s.', explain: 'Nói vị trí chính xác và đồ vật thuộc về ai.', examples: ['Whose glue stick is this? – It’s Mai’s.'], note: 'beside = next to (bên cạnh).' }],
      [{ q: '___ set square is this? – It’s Phong’s.', o: ['Who','Whose','What','Where'], a: 1, tip: 'Whose = Của ai.' }, { q: 'Where are the crayons? – ___ on the desk.', o: ['It’s','They’re','There’s','He’s'], a: 1, tip: 'crayons số nhiều → They’re.' }]),

      U('Unit 9', 'Our outdoor activities', [
        ['aquarium','/əˈkweəriəm/','n','thuỷ cung','Were you at the aquarium yesterday?'],
        ['campsite','/ˈkæmpsaɪt/','n','khu cắm trại','We danced around the campfire.'],
        ['funfair','/ˈfʌnfeə/','n','hội chợ vui chơi','They were at the funfair.'],
        ['theatre','/ˈθɪətə/','n','nhà hát','We watched a play at the theatre.']
      ], [{ title: 'Trọng âm địa điểm vui chơi', rule: 'aQUArium (âm 2), CAMPsite (âm 1), FUNfair (âm 1), THEAtre (âm 1).', examples: [['aquarium','/əˈkweəriəm/','âm 2'],['theatre','/ˈθɪətə/','âm 1']] }],
      [{ title: 'Quá khứ đơn (Động từ có quy tắc -ed)', formula: 'What did you do yesterday? → We + V-ed (listened, danced, watched, played).', explain: 'Kể lại các hoạt động ngoài trời đã làm.', examples: ['We danced around the campfire at the campsite.'], note: 'listen → listened, dance → danced.' }],
      [{ q: 'What did you do at the campsite? – We ___ around the campfire.', o: ['dance','dances','danced','dancing'], a: 2, tip: 'Câu hỏi "did" → trả lời quá khứ đơn (danced).' }, { q: 'Were you at the ___ yesterday? – Yes, we watched the fish.', o: ['aquarium','theatre','campsite','funfair'], a: 0, tip: 'watched the fish → aquarium.' }]),

      U('Unit 10', 'Our school trip', [
        ['pagoda','/pəˈɡəʊdə/','n','ngôi chùa','We visited a famous pagoda.'],
        ['plant trees','/plɑːnt triːz/','phr','trồng cây','They planted trees on the farm.'],
        ['walk around','/wɔːk əˈraʊnd/','phr.v','đi dạo quanh','We walked around the lake.'],
        ['Hoan Kiem Lake','/ˌhwɑːn kiːem leɪk/','n','Hồ Hoàn Kiếm','Did they go to Hoan Kiem Lake?']
      ], [{ title: 'Phát âm đuôi -ed lớp 5', rule: 'planted/visited (/ɪd/), walked/watched (/t/), played (/d/).', examples: [['visited','/ˈvɪzɪtɪd/','/ɪd/'],['walked','/wɔːkt/','/t/']] }],
      [{ title: 'Câu hỏi Yes/No thì Quá khứ đơn', formula: 'Did they go to ...? → Yes, they did. / No, they didn’t. | What did they do there? → They + V-ed / V2.', explain: 'Hỏi và kể lại chuyến tham quan của lớp.', examples: ['Did they go to Ba Na Hills? – Yes, they did.'], note: 'Sau Did luôn dùng V nguyên thể (go).' }],
      [{ q: 'Did they ___ to Ba Na Hills last weekend?', o: ['go','went','going','goes'], a: 0, tip: 'Did + S + V nguyên thể.' }, { q: 'They ___ young trees on the farm.', o: ['plant','plants','planted','planting'], a: 2, tip: 'Quá khứ đơn: planted.' }]),

      U('Review 2', 'Ôn tập tổng hợp (Units 6 – 10)', [
        ['school trip','/skuːl trɪp/','n','chuyến tham quan trường','Our school trip was wonderful.'],
        ['campfire','/ˈkæmpfaɪə/','n','lửa trại','We sang and danced around the campfire.']
      ], [{ title: 'Tổng ôn ngữ âm Units 6–10 lớp 5', rule: 'visited/planted (/ɪd/), walked (/t/), aquarium (âm 2), upstairs (âm 2).', examples: [['planted','/ˈplɑːntɪd/','/ɪd/'],['aquarium','/əˈkweəriəm/','âm 2']] }],
      [{ title: 'Tổng ôn cuối học kỳ 1 lớp 5 (Units 6–10)', formula: 'Could you tell me the way to...? · Whose ... is this? · Did you go to ...? · What did you do yesterday?', explain: 'Đề ôn luyện cuối kỳ 1 chuẩn lớp 5.', examples: ['Did you go to the aquarium? – Yes, we did. We watched the fish.'], note: 'Phân biệt kỹ câu hỏi hiện tại (do/does) và quá khứ (did).' }],
      [{ q: 'Review: ___ crayon is this? – It’s Linh’s.', o: ['Who','Whose','What','Where'], a: 1, tip: 'Whose = Của ai.' },
       { q: 'Review: Did you ___ the pagoda yesterday? – Yes, we did.', o: ['visit','visited','visiting','visits'], a: 0, tip: 'Did + S + V nguyên thể.' },
       { q: 'Review: Go ___ and turn left. The art room is there.', o: ['upstairs','floor','beside','project'], a: 0, tip: 'go upstairs.' },
       { q: 'Review: Chọn từ có đuôi -ed phát âm khác:', o: ['visited','planted','wanted','walked'], a: 3, tip: 'walked (/t/), ba từ kia (/ɪd/).' }])
    ],
    skills: {
      listen: { title: 'Nghe tổng hợp lớp 5', script: 'Last Saturday, our class went on a school trip to the aquarium and a farm. In the morning, we watched colourful fish. In the afternoon, we planted young trees and walked around the lake.', q: 'Buổi chiều cả lớp đã làm gì?', opts: ['Ngắm cá','Trồng cây non và đi dạo quanh hồ','Đi hội chợ','Giải toán'], ans: 1 },
      speak: { title: 'Nói về nghề nghiệp mơ ước lớp 5', prompt: 'Bấm micro và đọc to:', sample: 'I would like to be a firefighter in the future because I want to help people.' },
      read: { title: 'Đọc về bạn mới của Lan', text: 'Lan has a foreign friend named Alex. He is from Australia. He is clever and helpful. At the weekend, he usually surfs the Internet and walks his dog in the park.', q: 'Alex thường làm gì vào cuối tuần?', opts: ['Trồng cây','Lướt mạng và dắt chó đi dạo','Đi thuỷ cung','Giải toán'], ans: 1 },
      write: { title: 'Viết 4 câu về chuyến tham quan trường', task: 'Kể thời gian, địa điểm và 2 hoạt động đã làm ở quá khứ đơn.', outline: ['Last weekend, my class went to ...', 'In the morning, we ...', 'In the afternoon, we ...'], sample: 'Last Sunday, my class went to the aquarium and a pagoda. In the morning, we watched the fish. In the afternoon, we took photos and walked around the lake. It was great!' }
    }
  }
);
