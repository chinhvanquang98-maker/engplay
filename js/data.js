/* =========================================================
   EngPlay – KHO NỘI DUNG
   Mỗi từ: [tiếng Anh, nghĩa tiếng Việt, emoji]
   Thêm chủ đề mới: copy 1 khối {...} và sửa lại.
   ========================================================= */
window.EP = window.EP || {};

EP.LEVELS = [
  { id: 1, name: 'Khởi đầu', en: 'Beginner', color: '#22c55e' },
  { id: 2, name: 'Sơ cấp', en: 'Elementary', color: '#3b82f6' },
  { id: 3, name: 'Trung cấp', en: 'Intermediate', color: '#a855f7' }
];

EP.TOPICS = [
  { id: 'animals', name: 'Animals', vi: 'Động vật', icon: '🐶', color: '#f97316', level: 1, free: true, words: [
    ['dog','con chó','🐶'],['cat','con mèo','🐱'],['bird','con chim','🐦'],['fish','con cá','🐟'],
    ['rabbit','con thỏ','🐰'],['elephant','con voi','🐘'],['lion','sư tử','🦁'],['tiger','con hổ','🐯'],
    ['monkey','con khỉ','🐒'],['horse','con ngựa','🐴'],['cow','con bò','🐄'],['pig','con lợn','🐷'],
    ['duck','con vịt','🦆'],['chicken','con gà','🐔'],['bear','con gấu','🐻'],['snake','con rắn','🐍'],
    ['frog','con ếch','🐸'],['giraffe','hươu cao cổ','🦒'],['zebra','ngựa vằn','🦓'],['penguin','chim cánh cụt','🐧']
  ]},
  { id: 'colors', name: 'Colors', vi: 'Màu sắc', icon: '🎨', color: '#ec4899', level: 1, free: true, words: [
    ['red','màu đỏ','🔴'],['blue','màu xanh dương','🔵'],['green','màu xanh lá','🟢'],['yellow','màu vàng','🟡'],
    ['orange','màu cam','🟠'],['purple','màu tím','🟣'],['black','màu đen','⚫'],['white','màu trắng','⚪'],
    ['brown','màu nâu','🟤'],['pink','màu hồng','🎀'],['gold','màu vàng kim','🥇'],['silver','màu bạc','🥈']
  ]},
  { id: 'numbers', name: 'Numbers', vi: 'Con số', icon: '🔢', color: '#0ea5e9', level: 1, free: true, words: [
    ['zero','số không','0️⃣'],['one','số một','1️⃣'],['two','số hai','2️⃣'],['three','số ba','3️⃣'],
    ['four','số bốn','4️⃣'],['five','số năm','5️⃣'],['six','số sáu','6️⃣'],['seven','số bảy','7️⃣'],
    ['eight','số tám','8️⃣'],['nine','số chín','9️⃣'],['ten','số mười','🔟'],['hundred','một trăm','💯']
  ]},
  { id: 'fruits', name: 'Fruits', vi: 'Trái cây', icon: '🍎', color: '#ef4444', level: 1, free: true, words: [
    ['apple','quả táo','🍎'],['banana','quả chuối','🍌'],['mango','quả xoài','🥭'],['grape','quả nho','🍇'],
    ['watermelon','dưa hấu','🍉'],['strawberry','dâu tây','🍓'],['pineapple','quả dứa','🍍'],['lemon','chanh vàng','🍋'],
    ['cherry','anh đào','🍒'],['peach','quả đào','🍑'],['pear','quả lê','🍐'],['coconut','quả dừa','🥥'],
    ['kiwi','quả kiwi','🥝'],['melon','dưa lưới','🍈'],['avocado','quả bơ','🥑'],['blueberry','việt quất','🫐']
  ]},
  { id: 'food', name: 'Food & Drinks', vi: 'Đồ ăn & Uống', icon: '🍔', color: '#f59e0b', level: 1, words: [
    ['bread','bánh mì','🍞'],['rice','cơm','🍚'],['noodles','mì sợi','🍜'],['egg','quả trứng','🥚'],
    ['milk','sữa','🥛'],['water','nước','💧'],['juice','nước ép','🧃'],['cake','bánh ngọt','🍰'],
    ['pizza','bánh pizza','🍕'],['cheese','phô mai','🧀'],['meat','thịt','🥩'],['soup','món súp','🍲'],
    ['salad','rau trộn','🥗'],['candy','kẹo','🍬'],['coffee','cà phê','☕'],['tea','trà','🍵'],
    ['sandwich','bánh kẹp','🥪'],['tomato','cà chua','🍅'],['carrot','cà rốt','🥕'],['chocolate','sô-cô-la','🍫']
  ]},
  { id: 'family', name: 'Family', vi: 'Gia đình', icon: '👨‍👩‍👧', color: '#e11d48', level: 1, words: [
    ['father','bố','👨'],['mother','mẹ','👩'],['brother','anh/em trai','👦'],['sister','chị/em gái','👧'],
    ['grandfather','ông','👴'],['grandmother','bà','👵'],['baby','em bé','👶'],['uncle','chú, bác','🧔'],
    ['aunt','cô, dì','👩‍🦰'],['cousin','anh chị em họ','🧒'],['husband','người chồng','🤵'],['wife','người vợ','👰'],
    ['parents','bố mẹ','👫'],['family','gia đình','👨‍👩‍👧']
  ]},
  { id: 'body', name: 'Body', vi: 'Cơ thể', icon: '🖐️', color: '#f472b6', level: 1, words: [
    ['eye','con mắt','👁️'],['ear','cái tai','👂'],['nose','cái mũi','👃'],['mouth','cái miệng','👄'],
    ['hand','bàn tay','✋'],['foot','bàn chân','🦶'],['leg','cái chân','🦵'],['arm','cánh tay','💪'],
    ['tooth','răng','🦷'],['hair','tóc','💇'],['finger','ngón tay','👆'],['tongue','cái lưỡi','👅'],
    ['heart','trái tim','❤️'],['brain','bộ não','🧠'],['face','khuôn mặt','😀'],['bone','xương','🦴']
  ]},
  { id: 'school', name: 'School', vi: 'Trường học', icon: '🏫', color: '#6366f1', level: 1, words: [
    ['book','quyển sách','📕'],['pen','bút mực','🖊️'],['pencil','bút chì','✏️'],['ruler','thước kẻ','📏'],
    ['bag','cặp sách','🎒'],['teacher','giáo viên','👩‍🏫'],['student','học sinh','🧑‍🎓'],['scissors','cái kéo','✂️'],
    ['crayon','bút sáp màu','🖍️'],['notebook','quyển vở','📓'],['calculator','máy tính bỏ túi','🧮'],['school','trường học','🏫'],
    ['lesson','bài học','📝'],['paint','màu vẽ','🎨'],['glue','keo dán','🧴'],['library','thư viện','📚']
  ]},
  { id: 'clothes', name: 'Clothes', vi: 'Quần áo', icon: '👕', color: '#14b8a6', level: 1, words: [
    ['shirt','áo sơ mi','👔'],['dress','váy liền','👗'],['jeans','quần bò','👖'],['shoes','đôi giày','👟'],
    ['socks','đôi tất','🧦'],['hat','cái mũ','👒'],['cap','mũ lưỡi trai','🧢'],['coat','áo khoác','🧥'],
    ['scarf','khăn quàng','🧣'],['gloves','găng tay','🧤'],['boots','đôi ủng','👢'],['glasses','kính mắt','👓'],
    ['shorts','quần đùi','🩳'],['sandals','dép xăng-đan','👡'],['ring','chiếc nhẫn','💍'],['necklace','vòng cổ','📿']
  ]},
  { id: 'weather', name: 'Weather', vi: 'Thời tiết', icon: '⛅', color: '#38bdf8', level: 1, words: [
    ['sun','mặt trời','☀️'],['rain','mưa','🌧️'],['cloud','đám mây','☁️'],['snow','tuyết','❄️'],
    ['wind','gió','🌬️'],['storm','cơn bão','⛈️'],['rainbow','cầu vồng','🌈'],['hot','nóng','🥵'],
    ['cold','lạnh','🥶'],['fog','sương mù','🌫️'],['lightning','tia sét','⚡'],['umbrella','cái ô','🌂'],
    ['tornado','lốc xoáy','🌪️'],['moon','mặt trăng','🌙'],['star','ngôi sao','⭐'],['temperature','nhiệt độ','🌡️']
  ]},
  { id: 'transport', name: 'Transport', vi: 'Phương tiện', icon: '🚗', color: '#ef4444', level: 2, words: [
    ['car','ô tô','🚗'],['bus','xe buýt','🚌'],['bicycle','xe đạp','🚲'],['motorbike','xe máy','🏍️'],
    ['train','tàu hoả','🚆'],['ship','tàu thuỷ','🚢'],['boat','con thuyền','⛵'],['taxi','xe taxi','🚕'],
    ['truck','xe tải','🚚'],['helicopter','trực thăng','🚁'],['rocket','tên lửa','🚀'],['subway','tàu điện ngầm','🚇'],
    ['ambulance','xe cứu thương','🚑'],['scooter','xe tay ga','🛵'],['tractor','máy kéo','🚜']
  ]},
  { id: 'jobs', name: 'Jobs', vi: 'Nghề nghiệp', icon: '👩‍⚕️', color: '#0d9488', level: 2, words: [
    ['doctor','bác sĩ','👨‍⚕️'],['nurse','y tá','👩‍⚕️'],['farmer','nông dân','👨‍🌾'],['chef','đầu bếp','👨‍🍳'],
    ['police','cảnh sát','👮'],['firefighter','lính cứu hoả','🧑‍🚒'],['pilot','phi công','🧑‍✈️'],['singer','ca sĩ','🧑‍🎤'],
    ['artist','hoạ sĩ','🧑‍🎨'],['scientist','nhà khoa học','🧑‍🔬'],['engineer','kỹ sư','👷'],['mechanic','thợ máy','🧑‍🔧'],
    ['judge','thẩm phán','🧑‍⚖️'],['astronaut','phi hành gia','🧑‍🚀'],['waiter','bồi bàn','🤵'],['programmer','lập trình viên','🧑‍💻']
  ]},
  { id: 'house', name: 'House', vi: 'Ngôi nhà', icon: '🏠', color: '#a16207', level: 2, words: [
    ['house','ngôi nhà','🏠'],['door','cánh cửa','🚪'],['window','cửa sổ','🪟'],['bed','cái giường','🛏️'],
    ['sofa','ghế sofa','🛋️'],['chair','cái ghế','🪑'],['lamp','cái đèn','💡'],['bathtub','bồn tắm','🛁'],
    ['toilet','bồn cầu','🚽'],['kitchen','nhà bếp','🍳'],['key','chìa khoá','🔑'],['mirror','cái gương','🪞'],
    ['clock','đồng hồ','🕰️'],['television','ti vi','📺'],['shower','vòi sen','🚿'],['broom','cái chổi','🧹'],['candle','cây nến','🕯️']
  ]},
  { id: 'sports', name: 'Sports', vi: 'Thể thao', icon: '⚽', color: '#16a34a', level: 2, words: [
    ['football','bóng đá','⚽'],['basketball','bóng rổ','🏀'],['tennis','quần vợt','🎾'],['volleyball','bóng chuyền','🏐'],
    ['baseball','bóng chày','⚾'],['swimming','bơi lội','🏊'],['cycling','đạp xe','🚴'],['badminton','cầu lông','🏸'],
    ['golf','đánh gôn','🏌️'],['boxing','quyền anh','🥊'],['skiing','trượt tuyết','⛷️'],['chess','cờ vua','♟️'],
    ['karate','võ karate','🥋'],['surfing','lướt sóng','🏄'],['medal','huy chương','🏅'],['trophy','cúp vô địch','🏆']
  ]},
  { id: 'nature', name: 'Nature', vi: 'Thiên nhiên', icon: '🌳', color: '#15803d', level: 2, words: [
    ['tree','cái cây','🌳'],['flower','bông hoa','🌸'],['river','dòng sông','🏞️'],['mountain','ngọn núi','⛰️'],
    ['sea','biển','🌊'],['beach','bãi biển','🏖️'],['forest','khu rừng','🌲'],['leaf','chiếc lá','🍃'],
    ['grass','cỏ','🌿'],['stone','hòn đá','🪨'],['volcano','núi lửa','🌋'],['desert','sa mạc','🏜️'],
    ['island','hòn đảo','🏝️'],['earth','trái đất','🌍'],['fire','lửa','🔥'],['mushroom','cây nấm','🍄'],['cactus','xương rồng','🌵']
  ]},
  { id: 'emotions', name: 'Feelings', vi: 'Cảm xúc', icon: '😊', color: '#eab308', level: 2, words: [
    ['happy','vui vẻ','😊'],['sad','buồn','😢'],['angry','tức giận','😠'],['scared','sợ hãi','😨'],
    ['surprised','ngạc nhiên','😲'],['tired','mệt mỏi','😫'],['bored','chán','🥱'],['excited','hào hứng','🤩'],
    ['worried','lo lắng','😟'],['shy','ngại ngùng','😳'],['calm','bình tĩnh','😌'],['sleepy','buồn ngủ','😴'],
    ['confused','bối rối','😕'],['sick','bị ốm','🤒'],['funny','buồn cười','😂'],['proud','tự hào','🦚']
  ]},
  { id: 'verbs', name: 'Actions', vi: 'Hành động', icon: '🏃', color: '#8b5cf6', level: 2, words: [
    ['run','chạy','🏃'],['walk','đi bộ','🚶'],['jump','nhảy','🦘'],['swim','bơi','🏊'],
    ['eat','ăn','🍽️'],['drink','uống','🥤'],['sleep','ngủ','🛌'],['read','đọc','📖'],
    ['write','viết','✍️'],['sing','hát','🎤'],['dance','nhảy múa','💃'],['cook','nấu ăn','🍳'],
    ['play','chơi','🎮'],['listen','nghe','🎧'],['speak','nói','🗣️'],['watch','xem','👀'],
    ['climb','leo trèo','🧗'],['think','suy nghĩ','🤔'],['laugh','cười','😆'],['cry','khóc','😭'],['wash','rửa','🧼'],['fly','bay','🕊️']
  ]},
  { id: 'adjectives', name: 'Describing', vi: 'Tính từ', icon: '📏', color: '#db2777', level: 3, words: [
    ['big','to lớn','🐘'],['small','nhỏ bé','🐜'],['tall','cao','🦒'],['fast','nhanh','🐆'],
    ['slow','chậm','🐢'],['new','mới','✨'],['old','già, cũ','👴'],['beautiful','xinh đẹp','💐'],
    ['ugly','xấu xí','👹'],['strong','khoẻ mạnh','💪'],['weak','yếu ớt','🥀'],['rich','giàu có','💰'],
    ['clean','sạch sẽ','🧽'],['dirty','bẩn','🗑️'],['heavy','nặng','🏋️'],['light','nhẹ','🪶'],
    ['long','dài','🐍'],['empty','trống rỗng','📭'],['quiet','yên tĩnh','🤫'],['loud','ồn ào','📢'],
    ['easy','dễ dàng','👌'],['difficult','khó khăn','🧩']
  ]},
  { id: 'travel', name: 'Travel', vi: 'Du lịch', icon: '✈️', color: '#0284c7', level: 3, words: [
    ['airplane','máy bay','✈️'],['airport','sân bay','🛫'],['hotel','khách sạn','🏨'],['passport','hộ chiếu','🛂'],
    ['ticket','vé','🎫'],['luggage','hành lý','🧳'],['map','bản đồ','🗺️'],['camera','máy ảnh','📷'],
    ['tent','cái lều','🏕️'],['souvenir','quà lưu niệm','🎁'],['museum','bảo tàng','🏛️'],['compass','la bàn','🧭'],
    ['vacation','kỳ nghỉ','🌴'],['castle','lâu đài','🏰'],['bridge','cây cầu','🌉'],['restaurant','nhà hàng','🍴'],['city','thành phố','🏙️']
  ]},
  { id: 'technology', name: 'Technology', vi: 'Công nghệ', icon: '💻', color: '#475569', level: 3, words: [
    ['computer','máy tính','💻'],['phone','điện thoại','📱'],['internet','mạng internet','🌐'],['keyboard','bàn phím','⌨️'],
    ['mouse','chuột máy tính','🖱️'],['screen','màn hình','🖥️'],['robot','người máy','🤖'],['battery','pin','🔋'],
    ['printer','máy in','🖨️'],['email','thư điện tử','📧'],['game','trò chơi điện tử','🕹️'],['password','mật khẩu','🔒'],
    ['headphones','tai nghe','🎧'],['satellite','vệ tinh','🛰️'],['charger','bộ sạc','🔌'],['video','đoạn phim','📹']
  ]}
];

/* ---------- Câu cho trò Xếp câu (level 1–3) ---------- */
EP.SENTENCES = [
  // Level 1
  { en: 'I like cats', vi: 'Tôi thích mèo', level: 1 },
  { en: 'This is my dog', vi: 'Đây là con chó của tôi', level: 1 },
  { en: 'She is a teacher', vi: 'Cô ấy là giáo viên', level: 1 },
  { en: 'The apple is red', vi: 'Quả táo màu đỏ', level: 1 },
  { en: 'I have two brothers', vi: 'Tôi có hai anh em trai', level: 1 },
  { en: 'He can swim very fast', vi: 'Anh ấy có thể bơi rất nhanh', level: 1 },
  { en: 'We go to school every day', vi: 'Chúng tôi đi học mỗi ngày', level: 1 },
  { en: 'My mother is very kind', vi: 'Mẹ tôi rất tốt bụng', level: 1 },
  { en: 'It is sunny today', vi: 'Hôm nay trời nắng', level: 1 },
  { en: 'I am ten years old', vi: 'Tôi mười tuổi', level: 1 },
  { en: 'They are playing football', vi: 'Họ đang chơi bóng đá', level: 1 },
  { en: 'The cat is under the table', vi: 'Con mèo ở dưới gầm bàn', level: 1 },
  { en: 'Do you like bananas', vi: 'Bạn có thích chuối không?', level: 1, q: true },
  { en: 'What is your name', vi: 'Tên bạn là gì?', level: 1, q: true },
  { en: 'Open your book please', vi: 'Làm ơn mở sách ra', level: 1 },
  // Level 2
  { en: 'I usually get up at six o\'clock', vi: 'Tôi thường dậy lúc sáu giờ', level: 2 },
  { en: 'She went to the market yesterday', vi: 'Hôm qua cô ấy đã đi chợ', level: 2 },
  { en: 'There are many books on the shelf', vi: 'Có nhiều sách trên kệ', level: 2 },
  { en: 'My father works in a hospital', vi: 'Bố tôi làm việc ở bệnh viện', level: 2 },
  { en: 'We are going to visit our grandparents', vi: 'Chúng tôi sẽ đi thăm ông bà', level: 2 },
  { en: 'Where do you live', vi: 'Bạn sống ở đâu?', level: 2, q: true },
  { en: 'How often do you play sports', vi: 'Bạn chơi thể thao bao lâu một lần?', level: 2, q: true },
  { en: 'An elephant is bigger than a horse', vi: 'Con voi to hơn con ngựa', level: 2 },
  { en: 'I did not watch TV last night', vi: 'Tối qua tôi không xem TV', level: 2 },
  { en: 'Can you help me with my homework', vi: 'Bạn có thể giúp tôi làm bài tập không?', level: 2, q: true },
  { en: 'The weather is cold in winter', vi: 'Thời tiết lạnh vào mùa đông', level: 2 },
  { en: 'He is reading a book in the library', vi: 'Anh ấy đang đọc sách trong thư viện', level: 2 },
  { en: 'You should drink more water', vi: 'Bạn nên uống nhiều nước hơn', level: 2 },
  { en: 'My favorite subject is English', vi: 'Môn học yêu thích của tôi là tiếng Anh', level: 2 },
  { en: 'It takes ten minutes to walk to school', vi: 'Mất mười phút để đi bộ đến trường', level: 2 },
  // Level 3
  { en: 'I have lived here for five years', vi: 'Tôi đã sống ở đây được năm năm', level: 3 },
  { en: 'If it rains we will stay at home', vi: 'Nếu trời mưa, chúng tôi sẽ ở nhà', level: 3 },
  { en: 'The book was written by a famous author', vi: 'Cuốn sách được viết bởi một tác giả nổi tiếng', level: 3 },
  { en: 'She has never been to Japan before', vi: 'Cô ấy chưa từng đến Nhật Bản trước đây', level: 3 },
  { en: 'I was cooking dinner when you called', vi: 'Tôi đang nấu bữa tối thì bạn gọi', level: 3 },
  { en: 'Learning English opens many opportunities', vi: 'Học tiếng Anh mở ra nhiều cơ hội', level: 3 },
  { en: 'Have you finished your project yet', vi: 'Bạn đã hoàn thành dự án chưa?', level: 3, q: true },
  { en: 'He is the most talented student in our class', vi: 'Cậu ấy là học sinh tài năng nhất lớp chúng tôi', level: 3 },
  { en: 'I would travel around the world if I were rich', vi: 'Tôi sẽ đi vòng quanh thế giới nếu tôi giàu', level: 3 },
  { en: 'The man who lives next door is a doctor', vi: 'Người đàn ông sống bên cạnh là bác sĩ', level: 3 },
  { en: 'You must not use your phone during the test', vi: 'Bạn không được dùng điện thoại trong giờ kiểm tra', level: 3 },
  { en: 'Although it was late she kept working', vi: 'Mặc dù đã muộn, cô ấy vẫn tiếp tục làm việc', level: 3 }
];

/* ---------- Ngữ pháp trắc nghiệm ---------- */
// a = vị trí đáp án đúng trong mảng o
EP.GRAMMAR = [
  // Level 1
  { q: 'She ___ a student.', o: ['am','is','are','be'], a: 1, tip: 'He/She/It + is', level: 1 },
  { q: 'I ___ from Vietnam.', o: ['am','is','are','be'], a: 0, tip: 'I + am', level: 1 },
  { q: 'They ___ my friends.', o: ['is','am','are','was'], a: 2, tip: 'We/You/They + are', level: 1 },
  { q: 'I have ___ apple.', o: ['a','an','the','some'], a: 1, tip: 'Dùng "an" trước nguyên âm (a, e, i, o, u)', level: 1 },
  { q: 'He has ___ new car.', o: ['an','a','some','any'], a: 1, tip: 'Dùng "a" trước phụ âm', level: 1 },
  { q: 'He ___ football every Sunday.', o: ['play','plays','playing','played'], a: 1, tip: 'Hiện tại đơn: He/She/It + V-s/es', level: 1 },
  { q: 'We ___ like coffee.', o: ["doesn't","don't","isn't","aren't"], a: 1, tip: "I/We/You/They + don't + V", level: 1 },
  { q: 'There ___ three cats in the garden.', o: ['is','are','am','be'], a: 1, tip: 'There are + danh từ số nhiều', level: 1 },
  { q: 'The book is ___ the table.', o: ['in','on','at','to'], a: 1, tip: '"on" = ở trên bề mặt', level: 1 },
  { q: 'I have two ___.', o: ['box','boxs','boxes','boxies'], a: 2, tip: 'Từ tận cùng -x, -s, -ch, -sh thêm -es', level: 1 },
  { q: '___ is your name?', o: ['Who','What','Where','When'], a: 1, tip: 'What = Cái gì', level: 1 },
  { q: 'This is ___ bag. (của tôi)', o: ['I','me','my','mine'], a: 2, tip: 'Tính từ sở hữu: my, your, his, her…', level: 1 },
  { q: '___ she like ice cream?', o: ['Do','Does','Is','Are'], a: 1, tip: 'Câu hỏi hiện tại đơn với He/She/It dùng Does', level: 1 },
  { q: 'Look! The baby ___.', o: ['sleeps','is sleeping','sleep','slept'], a: 1, tip: '"Look!" → hiện tại tiếp diễn', level: 1 },
  { q: 'My birthday is ___ May.', o: ['on','at','in','by'], a: 2, tip: 'in + tháng/năm', level: 1 },
  // Level 2
  { q: 'I ___ to the zoo last week.', o: ['go','goes','went','gone'], a: 2, tip: 'Quá khứ đơn: go → went', level: 2 },
  { q: 'She ___ TV when I came home.', o: ['watched','was watching','watches','is watching'], a: 1, tip: 'Quá khứ tiếp diễn: hành động đang xảy ra thì bị xen vào', level: 2 },
  { q: 'An elephant is ___ than a dog.', o: ['big','bigger','biggest','more big'], a: 1, tip: 'So sánh hơn tính từ ngắn: adj + -er', level: 2 },
  { q: 'This is the ___ day of my life.', o: ['happy','happier','happiest','most happy'], a: 2, tip: 'So sánh nhất: the + adj-est', level: 2 },
  { q: 'Tomorrow I ___ visit my grandma.', o: ['will','am','did','was'], a: 0, tip: 'Tương lai đơn: will + V', level: 2 },
  { q: 'You ___ wear a helmet when riding.', o: ['should','shouldn\'t','can\'t','mustn\'t'], a: 0, tip: 'should = nên', level: 2 },
  { q: 'How ___ water do you drink?', o: ['many','much','long','often'], a: 1, tip: 'How much + danh từ không đếm được', level: 2 },
  { q: 'How ___ brothers do you have?', o: ['much','many','old','far'], a: 1, tip: 'How many + danh từ đếm được số nhiều', level: 2 },
  { q: 'I am interested ___ music.', o: ['on','at','in','with'], a: 2, tip: 'interested in = thích, quan tâm', level: 2 },
  { q: 'She ___ her homework yet.', o: ["didn't finish","hasn't finished","not finished","doesn't finish"], a: 1, tip: '"yet" → hiện tại hoàn thành', level: 2 },
  { q: 'We are going ___ a picnic.', o: ['to have','have','having','had'], a: 0, tip: 'be going to + V (dự định)', level: 2 },
  { q: 'He runs very ___.', o: ['quick','quickly','quicker','quickness'], a: 1, tip: 'Trạng từ bổ nghĩa cho động từ: adj + -ly', level: 2 },
  { q: 'There isn\'t ___ milk in the fridge.', o: ['some','any','many','a'], a: 1, tip: 'any dùng trong câu phủ định/nghi vấn', level: 2 },
  { q: 'I enjoy ___ books.', o: ['read','to read','reading','reads'], a: 2, tip: 'enjoy + V-ing', level: 2 },
  { q: 'They ___ in Hanoi since 2015.', o: ['live','lived','have lived','are living'], a: 2, tip: 'since + mốc thời gian → hiện tại hoàn thành', level: 2 },
  // Level 3
  { q: 'If I ___ you, I would study harder.', o: ['am','was','were','be'], a: 2, tip: 'Câu điều kiện loại 2: If + S + were', level: 3 },
  { q: 'The cake ___ by my mother.', o: ['made','was made','is make','making'], a: 1, tip: 'Bị động quá khứ: was/were + V3', level: 3 },
  { q: 'The girl ___ is singing is my sister.', o: ['which','who','whom','whose'], a: 1, tip: 'who thay cho người làm chủ ngữ', level: 3 },
  { q: 'If it rains, we ___ at home.', o: ['stay','will stay','would stay','stayed'], a: 1, tip: 'Điều kiện loại 1: If + hiện tại, will + V', level: 3 },
  { q: 'I wish I ___ fly.', o: ['can','could','will','may'], a: 1, tip: 'wish + quá khứ (ước điều không có thật ở hiện tại)', level: 3 },
  { q: 'She suggested ___ to the beach.', o: ['go','to go','going','went'], a: 2, tip: 'suggest + V-ing', level: 3 },
  { q: '___ it was raining, they played outside.', o: ['Because','Although','So','But'], a: 1, tip: 'Although = mặc dù', level: 3 },
  { q: 'By the time we arrived, the film ___.', o: ['started','has started','had started','starts'], a: 2, tip: 'Quá khứ hoàn thành: hành động xảy ra trước một hành động quá khứ khác', level: 3 },
  { q: 'He asked me where I ___.', o: ['live','lived','am living','will live'], a: 1, tip: 'Câu gián tiếp: lùi thì', level: 3 },
  { q: 'You ___ smoke here. It\'s forbidden.', o: ['mustn\'t','don\'t have to','needn\'t','shouldn\'t to'], a: 0, tip: "mustn't = cấm", level: 3 },
  { q: 'I\'m looking forward ___ you.', o: ['see','to see','to seeing','seeing'], a: 2, tip: 'look forward to + V-ing', level: 3 },
  { q: 'This is the house ___ I was born.', o: ['which','where','when','who'], a: 1, tip: 'where thay cho nơi chốn', level: 3 },
  { q: 'She is used to ___ up early.', o: ['get','getting','got','gets'], a: 1, tip: 'be used to + V-ing = quen với', level: 3 },
  { q: 'Neither Tom nor his friends ___ here.', o: ['is','are','was','be'], a: 1, tip: 'Neither…nor: động từ chia theo chủ ngữ gần nhất', level: 3 },
  { q: 'The more you practice, the ___ you get.', o: ['good','better','best','well'], a: 1, tip: 'So sánh kép: The + so sánh hơn, the + so sánh hơn', level: 3 }
];

/* ---------- Chuẩn hoá dữ liệu ---------- */
EP.TOPICS.forEach(t => {
  t.words = t.words.map(w => ({ en: w[0], vi: w[1], emoji: w[2], topic: t.id }));
});
EP.ALL_WORDS = EP.TOPICS.reduce((a, t) => a.concat(t.words), []);
EP.topicById = id => EP.TOPICS.find(t => t.id === id);
