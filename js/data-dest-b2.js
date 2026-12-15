/* =========================================================
   EngPlay – DESTINATION B2: ĐẦY ĐỦ 28 UNITS (UNIT 1 – 28)
   Chuẩn cấu trúc Malcolm Mann & Steve Taylore-Knowles:
   14 Grammar Units + 14 Vocabulary Units (Topic Vocab,
   Phrasal Verbs, Collocations, Idioms, Word Formation).
   ========================================================= */
window.EP = window.EP || {};
EP.BOOKS = EP.BOOKS || [];

(function () {
  const U = EP.mkUnit;

  EP.BOOKS.push({
    id: 'dest_b2',
    group: 'dest',
    title: 'Destination B2',
    sub: 'Đầy đủ 28 Units (Unit 1–28) · Grammar & Vocabulary · FCE / IELTS 6.0–7.0',
    badge: 'B2 · 28 Units',
    units: [
      /* 1 */ U('Unit 1', 'Grammar: Present time (Simple, Continuous, Perfect, Stative)', [
        ['emphatic do','/ɪmˈfætɪk duː/','phr','trợ động từ nhấn mạnh','I DO want to improve my English!','Dùng do/does/did trước V nguyên thể để nhấn mạnh câu khẳng định.'],
        ['stative vs dynamic','/ˈsteɪtɪv/','adj','trạng thái vs hành động','This soup tastes delicious (stative) / The chef is tasting the soup (dynamic).','Các từ đổi nghĩa ở B2: think, have, see, taste, smell, appear, weigh.']
      ], [{ title: 'Nhấn trợ động từ nhấn mạnh (Emphatic Do)', rule: 'Nhấn mạnh giọng vào DO/DOES: "I DO appreciate your help."', examples: [['I do know','/aɪ ˈduː nəʊ/','tôi thực sự biết']] }],
      [{ title: 'Tổng hợp 4 thì Hiện tại & Stative Verbs nâng cao (Unit 1)', formula: 'HTĐ (sự thật, bình luận thể thao, tóm tắt cốt truyện) · HTTD (tạm thời, xu hướng, phàn nàn) · HTHT (kết quả) · HTHTTD (quá trình liên tục)', explain: 'Ở trình độ B2, chú ý HTĐ còn dùng trong tiêu đề báo, tường thuật thể thao và tóm tắt phim/sách.', examples: ['Have you been waiting long?', 'She appears to be calm (= seems) vs. She is appearing in a new play (= biểu diễn).'], note: 'This is the first/second time + S + have/has + V3.' }],
      [{ q: 'This is the first time I ___ Japanese food.', o: ['eat','ate','have eaten','am eating'], a: 2, tip: 'This is the first time + Present Perfect (have eaten).' },
       { q: 'I ___ about changing my major, though I haven’t decided yet.', o: ['think','am thinking','have thought','thought'], a: 1, tip: 'think about = đang cân nhắc (hành động) → am thinking.' },
       { q: 'You’re out of breath! ___ you ___?', o: ['Have / run','Have / been running','Did / run','Are / running'], a: 1, tip: 'Kết quả hiện tại của hành động vừa diễn ra liên tục → Have you been running?' }]),

      /* 2 */ U('Unit 2', 'Vocabulary: Travel and transport', [
        ['excursion','/ɪkˈskɜːʃn/','n','chuyến tham quan ngắn có tổ chức','We booked a day excursion to Ha Long Bay.','Phân biệt: trip (chung), voyage (biển), expedition (thám hiểm), excursion (tham quan ngắn).'],
        ['fare','/feə/','n','tiền vé (tàu, xe, máy bay)','Train fares have risen this year.','Phân biệt: fee (học phí/lệ phí), fare (tiền vé đi lại).'],
        ['check in','/tʃek ɪn/','phr.v','làm thủ tục (khách sạn/sân bay)','Check in online to save time.','Trái nghĩa: check out.'],
        ['pull in','/pʊl ɪn/','phr.v','tấp xe vào lề / tàu vào ga','The express train pulled in at platform 3.','Trái nghĩa: pull out.'],
        ['see off','/siː ɒf/','phr.v','tiễn ai lên đường','My parents saw me off at the gate.','see sb off.'],
        ['make for','/meɪk fɔː/','phr.v','tiến thẳng về phía','We made for the nearest shelter when it rained.','Đồng nghĩa: head for.'],
        ['off the beaten track','/ɒf ðə ˌbiːtn ˈtræk/','idiom','nơi hẻo lánh, ít khách du lịch','They prefer villages off the beaten track.','Collocation: broad/narrow-minded, ahead of schedule, in advance.']
      ], [{ title: 'Trọng âm từ vựng du lịch B2', rule: 'exCURsion (âm 2), SOUvenir (âm 3), broad-MINDed (âm 2).', examples: [['excursion','/ɪkˈskɜːʃn/','âm 2'],['advance','/ədˈvɑːns/','âm 2']] }],
      [{ title: 'Collocations & Word Patterns (Unit 2)', formula: 'in advance · ahead of schedule · on the way · lose your way · have a view of · go sightseeing · differ from · regret + V-ing', explain: 'Word formation: arrange → arrangement; broad → broaden; culture → cultural; direct → direction; distant → distance; world → worldwide.', examples: ['Book your tickets in advance to get lower fares.'], note: 'in advance = đặt trước; on schedule = đúng lịch trình.' }],
      [{ q: 'We need to book our hotel rooms well ___ advance.', o: ['on','at','in','for'], a: 2, tip: 'in advance = trước.' },
       { q: 'How much is the bus ___ from the airport to downtown?', o: ['fee','fare','fine','salary'], a: 1, tip: 'fare = tiền vé phương tiện.' },
       { q: 'As soon as the storm started, we ___ the nearest café.', o: ['saw off','pulled in','made for','checked out'], a: 2, tip: 'make for = tiến thẳng về phía.' }]),

      /* 3 */ U('Unit 3', 'Grammar: Past time (Simple, Continuous, Perfect, Would, Used to)', [
        ['would (past habit)','/wʊd/','modal','thường hay (hành động lặp lại quá khứ)','Every summer, Grandpa would tell us stories.','KHÔNG dùng "would" cho trạng thái (live, own, be, love) — phải dùng "used to".']
      ], [{ title: 'Rút gọn "would" vs "had"', rule: 'He’d go = He would go (sau là V nguyên thể); He’d gone = He had gone (sau là V3).', examples: [['he’d go','/hiːd ɡəʊ/','would go'],['he’d gone','/hiːd ɡɒn/','had gone']] }],
      [{ title: 'Hệ thống 4 thì Quá khứ & Used to / Would (Unit 3)', formula: 'QKĐ · QKTD · QKHT · QKHTTD | used to + V (trạng thái + hành động) | would + V (CHỈ hành động lặp lại) | be/get used to + V-ing (quen với)', explain: 'Chú ý phân biệt "used to" và "would" trong bài tập biến đổi câu FCE.', examples: ['I used to own a red bike. (KHÔNG dùng would own)', 'They had been walking for hours before reaching camp.'], note: 'be used to + N/V-ing (đã quen) ≠ get used to + N/V-ing (đang dần quen).' }],
      [{ q: 'When I was a child, we ___ live near the coast.', o: ['would','used to','were used to','got used to'], a: 1, tip: '"live" là động từ trạng thái → dùng "used to" (không dùng would).' },
       { q: 'By the time she turned 25, she ___ three novels.', o: ['wrote','was writing','had written','has written'], a: 2, tip: 'By the time + QKĐ, S + QKHT (had written).' },
       { q: 'It took me months to get used to ___ on the left in London.', o: ['drive','driving','drove','driven'], a: 1, tip: 'get used to + V-ing.' }]),

      /* 4 */ U('Unit 4', 'Vocabulary: Hobbies, sport and games', [
        ['pitch / court / track','/pɪtʃ · kɔːt · træk/','n','sân cỏ (bóng đá) / sân (tennis, bóng rổ) / đường chạy','a football pitch, a tennis court, a running track','Dùng đúng danh từ sân bãi cho từng môn thể thao!'],
        ['spectator','/spekˈteɪtə/','n','khán giả xem trực tiếp (thể thao)','50,000 spectators filled the stadium.','Phân biệt: audience (rạp/hoà nhạc), viewer (xem TV), spectator (sân vận động).'],
        ['bring forward','/brɪŋ ˈfɔːwəd/','phr.v','đẩy lịch lên sớm hơn','The match was brought forward to Friday.','Trái nghĩa: put off (hoãn lại).'],
        ['catch on','/kætʃ ɒn/','phr.v','trở nên phổ biến, thịnh hành','Pickleball has caught on rapidly in Vietnam.','Phrasal verb B2 rất hay dùng!'],
        ['put up with','/pʊt ʌp wɪð/','phr.v','chịu đựng','I can’t put up with sore losers.','Đồng nghĩa: tolerate.'],
        ['make the best of','/meɪk ðə best əv/','idiom','tận dụng tối đa hoàn cảnh hiện có','It rained, so we made the best of it indoors.','Collocation: take part in, stand a chance of, have a go at.']
      ], [{ title: 'Trọng âm danh từ người xem & thể thao', rule: 'specTAtor (âm 2), comPEtitor (âm 2), OPponent (âm 2).', examples: [['spectator','/spekˈteɪtə/','âm 2'],['competitor','/kəmˈpetɪtə/','âm 2']] }],
      [{ title: 'Word Formation & Patterns (Unit 4)', formula: 'compete → competition/competitor/competitive · fortune → fortunate/unfortunate · maintain → maintenance · medal → medallist · train → trainer/trainee', explain: 'Cụm từ hay thi: stand a chance of + V-ing, take pleasure in, prevent sb from.', examples: ['With daily training, she stands a good chance of winning.'], note: 'maintenance (viết đúng chính tả: main-TEN-ance, không phải maintainance!).' }],
      [{ q: 'Over 40,000 ___ cheered as the final goal was scored.', o: ['viewers','audiences','spectators','witnesses'], a: 2, tip: 'Khán giả xem trực tiếp tại sân vận động → spectators.' },
       { q: 'The new board game quickly ___ among university students.', o: ['caught on','brought forward','put off','gave in'], a: 0, tip: 'catch on = trở nên phổ biến.' },
       { q: 'Word Formation: Regular ___ keeps the stadium in top condition. (MAINTAIN)', o: ['maintain','maintaining','maintenance','maintained'], a: 2, tip: 'Danh từ của maintain là maintenance.' }]),

      /* 5 */ U('Unit 5', 'Grammar: Future time / Present tenses in time clauses', [
        ['future continuous','/ˈfjuːtʃə kənˈtɪnjuəs/','n','tương lai tiếp diễn (will be V-ing)','This time next week, we’ll be flying to Seoul.','Diễn tả việc ĐANG diễn ra tại 1 thời điểm cụ thể trong tương lai.'],
        ['future perfect','/ˈfjuːtʃə ˈpɜːfɪkt/','n','tương lai hoàn thành (will have V3)','By 2030, I will have graduated.','Diễn tả việc ĐÃ HOÀN TẤT trước 1 mốc tương lai (dấu hiệu: by + mốc tương lai).']
      ], [{ title: 'Đọc nối "will have" (/ˈwɪləv/)', rule: 'will have finished → /ˈwɪləv ˈfɪnɪʃt/.', examples: [['will have done','/ˈwɪləv dʌn/','sẽ đã làm xong']] }],
      [{ title: 'Future Continuous, Future Perfect & Time Clauses (Unit 5)', formula: 'TLTD: will be + V-ing | TLHT: will have + V3 | Mệnh đề thời gian (when, as soon as, until, before, after) + HTĐ/HTHT (KHÔNG dùng will)', explain: 'Dùng "by + thời điểm tương lai" → Future Perfect; "at this time tomorrow" → Future Continuous.', examples: ['By the end of this year, she will have learnt 2,000 words.', 'Call me as soon as you have arrived.'], note: 'be about to V / be on the point of V-ing = sắp sửa làm gì.' }],
      [{ q: 'By this time next year, they ___ building the new bridge.', o: ['will finish','will have finished','will be finishing','finish'], a: 1, tip: 'By + mốc tương lai → Future Perfect (will have finished).' },
       { q: 'At 9 p.m. tonight, I ___ for my B2 exam.', o: ['will revise','will be revising','revised','have revised'], a: 1, tip: 'Thời điểm cụ thể trong tương lai (At 9 p.m. tonight) → Future Continuous.' },
       { q: 'We won’t start the meeting until everyone ___.', o: ['will arrive','arrives','arrived','is going to arrive'], a: 1, tip: 'Sau "until" chia Hiện tại đơn (arrives), KHÔNG dùng will.' }]),

      /* 6 */ U('Unit 6', 'Vocabulary: Science and technology', [
        ['breakthrough','/ˈbreɪkθruː/','n','bước đột phá','Renewable battery storage is a major breakthrough.','Collocation: make a breakthrough.'],
        ['carry out','/ˈkæri aʊt/','phr.v','tiến hành (thí nghiệm, nghiên cứu)','They carried out tests on the prototype.','carry out research/a survey/an experiment.'],
        ['come up with','/kʌm ʌp wɪð/','phr.v','nghĩ ra (ý tưởng/giải pháp)','She came up with a brilliant algorithm.','Đồng nghĩa: devise.'],
        ['cut off','/kʌt ɒf/','phr.v','cắt nguồn (điện, mạng, liên lạc)','The typhoon cut off power to five districts.','Phrasal verb Unit 6.'],
        ['give off','/ɡɪv ɒf/','phr.v','toả ra (mùi, nhiệt, khí thải)','Old diesel engines give off toxic fumes.','give off heat/smell/fumes.'],
        ['narrow down','/ˈnærəʊ daʊn/','phr.v','thu hẹp (lựa chọn/khả năng)','We narrowed the list down to three candidates.','narrow sth down to...'],
        ['turn into','/tɜːn ˈɪntuː/','phr.v','biến thành','The garage was turned into a robotics lab.','Collocation: at the cutting edge of, on average, as a matter of fact.']
      ], [{ title: 'Trọng âm từ công nghệ B2', rule: 'techNOlogy (âm 2), revoluTIONary (âm 3), BREAKthrough (âm 1).', examples: [['revolutionary','/ˌrevəˈluːʃənəri/','âm 3'],['breakthrough','/ˈbreɪkθruː/','âm 1']] }],
      [{ title: 'Word Formation & Patterns (Unit 6)', formula: 'appear → appearance/disappear · build → builder/building · discover → discovery · explain → explanation · introduce → introduction · invent → inventor/invention · observe → observation · possible → possibility · psychology → psychologist', explain: 'Chú ý chính tả: explain → explanation (MẤT chữ "i"!).', examples: ['Can you give a clear explanation of how this works?'], note: 'cause sth (gây ra) ≠ result IN sth (dẫn tới) ≠ result FROM sth (bắt nguồn từ).' }],
      [{ q: 'Old coal plants ___ large amounts of carbon dioxide.', o: ['give off','cut off','turn into','narrow down'], a: 0, tip: 'give off = thải ra, toả ra.' },
       { q: 'Word Formation: The professor gave a clear ___ of the theory. (EXPLAIN)', o: ['explaination','explanation','explaining','explanatory'], a: 1, tip: 'Chính tả chuẩn: explanation (không có chữ "i" sau a).' },
       { q: 'Lack of funding resulted ___ the cancellation of the project.', o: ['from','to','in','of'], a: 2, tip: 'result IN = dẫn tới kết quả.' }]),

      /* 7 */ U('Unit 7', 'Grammar: Articles / Countable & Uncountable / Quantifiers', [
        ['quantifier','/ˈkwɒntɪfaɪə/','n','từ chỉ định lượng','a great deal of (không đếm được), a large number of (đếm được), plenty of (cả hai)','Dùng chính xác trong IELTS Writing Task 1 & FCE.']
      ], [{ title: 'Phân biệt a few vs. few / a little vs. little', rule: 'Nhấn mạnh vào "few/little" (không có "a") để biểu thị sự thiếu hụt.', examples: [['few people','','rất ít người (không đủ)'],['a few people','','một vài người']] }],
      [{ title: 'Mạo từ & Lượng từ nâng cao (Unit 7)', formula: 'a great deal of / a large amount of + N(U) | a large number of + N(pl) + V(pl) | the number of + N(pl) + V(số ít) | little/few (tiêu cực) vs a little/a few (tích cực)', explain: 'Một trong những cặp bẫy kinh điển nhất ở B2: "A number of students ARE..." vs. "The number of students IS...".', examples: ['The number of applicants has doubled this year.', 'A large amount of equipment was damaged.'], note: 'each/every + N số ít + V số ít.' }],
      [{ q: 'The number of people learning online ___ rising sharply.', o: ['are','were','is','have been'], a: 2, tip: 'The number of + N số nhiều + động từ số ít (is).' },
       { q: 'Unfortunately, very ___ students attended the optional workshop.', o: ['a few','few','little','a little'], a: 1, tip: '"Unfortunately" → nghĩa tiêu cực, students đếm được → few.' },
       { q: 'A great deal of ___ has been invested in solar energy.', o: ['dollars','projects','money','resources'], a: 2, tip: 'a great deal of + danh từ không đếm được (money).' }]),

      /* 8 */ U('Unit 8', 'Vocabulary: The media', [
        ['tabloid','/ˈtæblɔɪd/','n','báo lá cải (khổ nhỏ, tin giải trí)','Tabloids focus heavily on celebrity gossip.','Trái nghĩa: broadsheet (báo chính thống nghiêm túc).'],
        ['censorship','/ˈsensəʃɪp/','n','sự kiểm duyệt','Internet censorship is a widely debated topic.','censor (v/n).'],
        ['bring up','/brɪŋ ʌp/','phr.v','đề cập đến (1 chủ đề) / nuôi dưỡng','Don’t bring up politics at dinner.','bring up a topic/issue.'],
        ['come out','/kʌm aʊt/','phr.v','được xuất bản, phát hành','Her new book comes out next month.','Đồng nghĩa: be published/released.'],
        ['put across','/pʊt əˈkrɒs/','phr.v','truyền đạt rõ ràng','He struggled to put his message across.','Đồng nghĩa: get across / convey.'],
        ['see through','/siː θruː/','phr.v','nhìn thấu (lời nói dối/chiêu trò)','Readers easily saw through the fake advertisement.','see through a lie/trick.'],
        ['turn over','/tɜːn ˈəʊvə/','phr.v','chuyển kênh TV / lật trang','Let’s turn over to the news channel.','Collocation: in the news, under control, on the air (đang phát sóng).']
      ], [{ title: 'Trọng âm từ báo chí Unit 8', rule: 'TABloid (âm 1), CENsorship (âm 1), JOURnalist (âm 1), ed-i-TO-rial (âm 3).', examples: [['journalist','/ˈdʒɜːnəlɪst/','âm 1'],['editorial','/ˌedɪˈtɔːriəl/','âm 3']] }],
      [{ title: 'Word Patterns & Formation (Unit 8)', formula: 'announce → announcement · believe → belief/unbelievable · communicate → communication · convince → convincing · edit → editor/editorial · humour → humorous · inform → informative · journal → journalism', explain: 'Cụm từ: be convinced of/that, comment on, inform sb about/of, likely to V.', examples: ['The documentary was both informative and convincing.'], note: 'in the media / on the air / by chance.' }],
      [{ q: 'The speaker failed to ___ his main argument clearly.', o: ['see through','put across','turn over','come out'], a: 1, tip: 'put across = truyền đạt rõ ràng.' },
       { q: 'Word Formation: The report was extremely ___ and well-researched. (INFORM)', o: ['inform','information','informative','informer'], a: 2, tip: 'informative = giàu thông tin, bổ ích.' },
       { q: 'I immediately ___ his excuses — I knew he was lying.', o: ['saw through','brought up','came out','looked up'], a: 0, tip: 'see through = nhìn thấu lời nói dối.' }]),

      /* 9 */ U('Unit 9', 'Grammar: Conditionals (0, 1, 2, 3, Mixed & Inverted)', [
        ['mixed conditional','/mɪkst kənˈdɪʃənl/','n','câu điều kiện hỗn hợp','If I had learnt coding earlier, I would have a better job now.','Kết nối giả định quá khứ (had V3) với kết quả hiện tại (would V now).'],
        ['provided that / as long as','/prəˈvaɪdɪd ðæt/','conj','miễn là (= if)','You can borrow my notes provided that you return them tonight.','Cụm liên từ thay thế "if" ở B2.']
      ], [{ title: 'Nhấn mạnh trong đảo ngữ điều kiện', rule: 'Had I known / Were I you / Should you need help — đọc rõ từ đảo đầu câu.', examples: [['Had I known','','Nếu tôi đã biết'],['Should you need','','Nếu bạn cần']] }],
      [{ title: 'Điều kiện hỗn hợp & Đảo ngữ câu điều kiện (Unit 9)', formula: 'Mixed: If + had V3, S + would + V (now) | Đảo ngữ: Loại 1: Should + S + V | Loại 2: Were + S + (to V) | Loại 3: Had + S + V3', explain: 'Đảo ngữ điều kiện giúp bài viết FCE/IELTS tăng điểm ngữ pháp rõ rệt.', examples: ['Should you have any questions, please email us.', 'Had they prepared better, they would have won.'], note: 'in case (phòng khi) ≠ if (nếu): Take an umbrella in case it rains.' }],
      [{ q: '___ I known about the traffic jam, I would have taken the metro.', o: ['If','Were','Had','Should'], a: 2, tip: 'Đảo ngữ điều kiện loại 3: Had + S + V3.' },
       { q: 'If she had studied medicine, she ___ a doctor today.', o: ['would have been','would be','will be','is'], a: 1, tip: 'Điều kiện hỗn hợp có "today" → would be.' },
       { q: 'Bring a power bank ___ your phone battery dies.', o: ['unless','in case','provided','if only'], a: 1, tip: 'in case = phòng khi.' }]),

      /* 10 */ U('Unit 10', 'Vocabulary: People and society', [
        ['compatible','/kəmˈpætəbl/','adj','hợp nhau, tương thích','Good teammates need compatible working styles.','compatible WITH; Trái nghĩa: incompatible.'],
        ['prejudice','/ˈpredʒudɪs/','n','định kiến','Education helps overcome social prejudice.','prejudiced AGAINST sb/sth.'],
        ['look up to','/lʊk ʌp tuː/','phr.v','kính trọng, ngưỡng mộ','Young athletes look up to Olympic champions.','Trái nghĩa: look down on (coi thường).'],
        ['fall for','/fɔːl fɔː/','phr.v','phải lòng ai / mắc lừa (cú lừa)','Don’t fall for online scams!','fall for a trick/scam.'],
        ['make up','/meɪk ʌp/','phr.v','làm hoà (sau khi cãi nhau)','They argued yesterday but made up this morning.','make up with sb.'],
        ['stand in for','/stænd ɪn fɔː/','phr.v','làm thay, thế chỗ tạm thời','Could you stand in for me at the meeting?','Collocation: approve of, insist on, object to + V-ing.']
      ], [{ title: 'Trọng âm từ xã hội Unit 10', rule: 'comPAtible (âm 2), PREjudice (âm 1), reLAtionship (âm 2).', examples: [['compatible','/kəmˈpætəbl/','âm 2'],['prejudice','/ˈpredʒudɪs/','âm 1']] }],
      [{ title: 'Word Patterns & Formation (Unit 10)', formula: 'approve of · ask sb for · attack sb for · convince sb of · force sb to V · independent of · object to + V-ing · pretend to V · rely on', explain: 'Chú ý: object TO + V-ing (to là giới từ!).', examples: ['Local residents objected to building a noisy factory nearby.'], note: 'in public, in contact with, on good terms with (có quan hệ tốt với).' }],
      [{ q: 'I have always ___ my older sister for her determination.', o: ['looked down on','looked up to','fallen out with','stood in for'], a: 1, tip: 'look up to = kính trọng, ngưỡng mộ.' },
       { q: 'Many residents objected ___ turning the park into a car park.', o: ['to turn','to turning','turning','for turning'], a: 1, tip: 'object TO + V-ing.' },
       { q: 'Fortunately, I’m on good ___ with all my neighbours.', o: ['ways','terms','rules','times'], a: 1, tip: 'be on good terms with sb = có quan hệ tốt với ai.' }]),

      /* 11 */ U('Unit 11', 'Grammar: Comparatives, superlatives, so/such/too/enough', [
        ['double comparative','/ˈdʌbl kəmˈpærətɪv/','n','so sánh kép (càng... càng...)','The harder you practise, the faster you improve.','The + so sánh hơn + S + V, the + so sánh hơn + S + V.']
      ], [{ title: 'Nhịp điệu trong câu So sánh kép', rule: 'Lên giọng ở vế 1 (The MORE you read ↗), xuống giọng ở vế 2 (the MORE you know ↘).', examples: [['The more, the better','','Càng nhiều càng tốt']] }],
      [{ title: 'So sánh nâng cao & So/Such/Too/Enough (Unit 11)', formula: 'The + comp..., the + comp... | comp + and + comp (càng ngày càng) | so + adj + a/an + N + that | such + a/an + adj + N + that', explain: 'Cấu trúc B2 nâng cao: "It was so cold a day that..." (= such a cold day that...).', examples: ['Cities are becoming more and more crowded.', 'The earlier we start, the sooner we’ll finish.'], note: 'no sooner ... than / nowhere near as ... as (không thể nào bằng).' }],
      [{ q: 'The more carefully you check your essay, ___ mistakes you will make.', o: ['the least','the fewer','the less','fewer'], a: 1, tip: 'mistakes đếm được số nhiều → the fewer.' },
       { q: 'This laptop is nowhere ___ as expensive as that model.', o: ['close','near','far','much'], a: 1, tip: 'nowhere near as ... as = còn lâu mới bằng.' },
       { q: 'He spoke ___ quickly that nobody could take notes.', o: ['such','so','too','enough'], a: 1, tip: 'so + adv + that.' }]),

      /* 12 */ U('Unit 12', 'Vocabulary: The law and crime', [
        ['verdict','/ˈvɜːdɪkt/','n','phán quyết của bồi thẩm đoàn','The jury reached a unanimous verdict.','reach/deliver a verdict.'],
        ['witness','/ˈwɪtnəs/','n/v','nhân chứng / chứng kiến','Two witnesses saw the robbery happen.','eye-witness.'],
        ['prosecute','/ˈprɒsɪkjuːt/','v','truy tố','Trespassers will be prosecuted.','prosecutor (công tố viên), prosecution.'],
        ['break out','/breɪk aʊt/','phr.v','vượt ngục / bùng phát (chiến tranh, dịch)','Two prisoners broke out of jail.','Phrasal verb Unit 12.'],
        ['get away with','/ɡet əˈweɪ wɪð/','phr.v','thoát tội không bị trừng phạt','He shouldn’t get away with tax fraud.','Phrasal verb trọng tâm B2.'],
        ['let off','/let ɒf/','phr.v','tha bổng, phạt nhẹ','The judge let him off with a warning.','let sb off with a fine/warning.'],
        ['on trial / under arrest','/ɒn ˈtraɪəl/','phr','đang bị xét xử / đang bị bắt giữ','The suspect is currently on trial for fraud.','Collocation: commit a crime, break the law, sentence sb to (prison).']
      ], [{ title: 'Trọng âm từ pháp luật Unit 12', rule: 'PROsecute (âm 1), VERdict (âm 1), imPRIsonment (âm 2), eVIdence (âm 1).', examples: [['prosecute','/ˈprɒsɪkjuːt/','âm 1'],['imprisonment','/ɪmˈprɪznmənt/','âm 2']] }],
      [{ title: 'Word Patterns & Formation (Unit 12)', formula: 'accuse sb of · arrest sb for · charge sb with · sentence sb to · suspect sb of · guilty of · innocent of · commit → commission · crime → criminal · evidence → evident · forge → forgery · honest → honesty', explain: 'Phân biệt chính xác 4 giới từ pháp luật: accuse OF, arrest FOR, charge WITH, sentence TO.', examples: ['He was charged with fraud and sentenced to three years in prison.'], note: 'rob + nơi/người (rob a bank) ≠ steal + tài sản (steal money).' }],
      [{ q: 'The police charged the suspect ___ cybercrime.', o: ['of','for','with','to'], a: 2, tip: 'charge sb WITH a crime.' },
       { q: 'Armed men ___ the jewellery shop and ___ ten watches.', o: ['stole / robbed','robbed / stole','robbed / robbed','stole / stole'], a: 1, tip: 'rob + nơi/người; steal + đồ vật.' },
       { q: 'Because it was his first offence, the judge ___ him ___ with a fine.', o: ['broke / out','let / off','got / away','took / in'], a: 1, tip: 'let sb off = xử nhẹ/tha.' }]),

      /* 13 */ U('Unit 13', 'Grammar: Modals (Present, Past, Deduction, Criticism)', [
        ['needn’t have V3 vs didn’t need to V','/ˈniːdnt həv/','modal','đã làm nhưng hoá ra không cần ≠ đã không cần và không làm','You needn’t have bought bread — we already have two loaves!','Cặp phân biệt cực kỳ quan trọng trong Destination B2!']
      ], [{ title: 'Phát âm "needn’t have"', rule: 'needn’t have → /ˈniːdntəv/ (đọc lướt chữ t và have).', examples: [['needn’t have','/ˈniːdntəv/','đã không cần làm']] }],
      [{ title: 'Modals nâng cao: needn’t have V3 vs. didn’t need to V (Unit 13)', formula: 'needn’t have + V3 (ĐÃ làm nhưng thừa) ≠ didn’t need to + V (biết không cần nên KHÔNG làm) | could have V3 (lẽ ra đã có thể làm) | must/can’t have been V-ing', explain: 'Nắm chắc sắc thái suy luận tiếp diễn: "He must have been sleeping when you called."', examples: ['I didn’t need to cook because my mum had already made dinner. (không nấu)', 'You needn’t have brought your umbrella — it’s sunny! (đã mang theo rồi)'], note: 'might/may as well + V = cũng nên làm (vì không có lựa chọn tốt hơn).' }],
      [{ q: 'You ___ bought so much food — only three guests are coming!', o: ['didn’t need to','needn’t have','mustn’t have','couldn’t'], a: 1, tip: 'Đã mua rồi nhưng hoá ra thừa → needn’t have + V3.' },
       { q: 'She didn’t answer the phone; she ___ been taking a shower.', o: ['must have','must','can’t','should'], a: 0, tip: 'Suy luận hành động đang diễn ra trong quá khứ → must have been + V-ing.' },
       { q: 'It’s raining and we’re bored — we ___ as well watch a movie.', o: ['must','should','might','ought'], a: 2, tip: 'might/may as well + V = thôi thì làm luôn.' }]),

      /* 14 */ U('Unit 14', 'Vocabulary: Health and fitness', [
        ['prescription','/prɪˈskrɪpʃn/','n','đơn thuốc của bác sĩ','You need a prescription for antibiotics.','prescribe (v) = kê đơn.'],
        ['symptom','/ˈsɪmptəm/','n','triệu chứng','Fever and cough are common flu symptoms.','show/develop symptoms.'],
        ['come down with','/kʌm daʊn wɪð/','phr.v','mắc bệnh (nhẹ, cảm cúm)','I think I’m coming down with a cold.','Phrasal verb Unit 14 rất hay thi!'],
        ['pass out','/pɑːs aʊt/','phr.v','ngất xỉu','He nearly passed out from the heat.','Đồng nghĩa: faint.'],
        ['work out','/wɜːk aʊt/','phr.v','tập thể dục / tìm ra lời giải','She works out at the gym four times a week.','work out = exercise.'],
        ['cut down on','/kʌt daʊn ɒn/','phr.v','cắt giảm','Cut down on processed food.','Collocation: be in good shape, feel under the weather (hơi mệt), on the mend (đang hồi phục).']
      ], [{ title: 'Trọng âm từ y tế Unit 14', rule: 'preSCRIPtion (âm 2), SYMPtom (âm 1), oPEration (âm 3), inJECtion (âm 2).', examples: [['prescription','/prɪˈskrɪpʃn/','âm 2'],['symptom','/ˈsɪmptəm/','âm 1']] }],
      [{ title: 'Word Patterns & Formation (Unit 14)', formula: 'addicted to · allergic to · cure sb of · die of/from · operate on · recover from · suffer from · benefit → beneficial · inject → injection · operate → operation · poison → poisonous · surgery → surgeon/surgical', explain: 'Chú ý: cure sb OF an illness; operate ON a patient; suffer FROM a disease.', examples: ['Millions of office workers suffer from back pain.'], note: 'under the weather = cảm thấy hơi mệt, không khoẻ.' }],
      [{ q: 'I’m feeling a bit under the ___ today; I think I’m coming ___ with flu.', o: ['cloud / up','weather / down','rain / over','sky / out'], a: 1, tip: 'under the weather (hơi mệt) + come down with (mắc bệnh).' },
       { q: 'The surgeon had to operate ___ his knee immediately.', o: ['in','at','on','with'], a: 2, tip: 'operate ON sb/body part.' },
       { q: 'Word Formation: Regular cycling is highly ___ for your heart. (BENEFIT)', o: ['benefit','benefiting','beneficial','beneficiary'], a: 2, tip: 'Tính từ: beneficial.' }]),

      /* 15 */ U('Unit 15', 'Grammar: The passive / The causative', [
        ['impersonal passive','/ɪmˈpɜːsənl ˈpæsɪv/','n','bị động tường thuật khách quan','It is believed that... / He is believed to have won...','Dùng với say, think, believe, know, report, allege, expect.']
      ], [{ title: 'Đọc mượt cấu trúc bị động kép', rule: 'is believed to have been (/ɪz bɪˈliːvd tə həv bɪn/).', examples: [['is said to be','','được cho là']] }],
      [{ title: 'Bị động tường thuật & Thể sai khiến (Unit 15)', formula: 'It is said/believed that S + V  ⇔  S + is said/believed + to V (hiện tại) / to have V3 (quá khứ) | Have/Get + sth + V3 (thuê làm / gặp rủi ro bị mất cắp)', explain: 'Chú ý nghĩa thứ hai của "have sth done": diễn tả rủi ro không mong muốn (She had her wallet stolen on the bus).', examples: ['The ancient city is thought to have been built 3,000 years ago.', 'He had his bike stolen yesterday.'], note: 'make sb V (chủ động) → be made TO V (bị động).' }],
      [{ q: 'The painting is believed ___ by a student of Da Vinci.', o: ['to paint','to be painted','to have been painted','painting'], a: 2, tip: 'Hành động bị động xảy ra trong quá khứ → to have been + V3.' },
       { q: 'While travelling abroad, Tom had his passport ___.', o: ['steal','stealing','stolen','to steal'], a: 2, tip: 'have + vật + V3 (diễn tả trải nghiệm xui xẻo).' },
       { q: 'Employees were made ___ overtime without extra pay.', o: ['work','to work','working','worked'], a: 1, tip: 'Bị động của "make": be made + to V.' }]),

      /* 16 */ U('Unit 16', 'Vocabulary: Food and drink', [
        ['cuisine','/kwɪˈziːn/','n','ẩm thực (nền ẩm thực)','Vietnamese cuisine is loved worldwide.','Nhấn âm 2 (/kwɪˈziːn/).'],
        ['bland','/blænd/','adj','nhạt nhẽo, thiếu gia vị','The soup tasted rather bland without herbs.','Trái nghĩa: spicy, flavourful.'],
        ['go off','/ɡəʊ ɒf/','phr.v','bị ôi thiu, hỏng (đồ ăn, sữa)','Throw out the milk — it has gone off!','Phrasal verb Unit 16.'],
        ['run out of','/rʌn aʊt əv/','phr.v','hết sạch nguyên liệu','We’ve run out of olive oil.','run out of + N.'],
        ['take to','/teɪk tuː/','phr.v','bắt đầu thích ngay','Tourists quickly take to pho and banh mi.','take to sth/sb.']
      ], [{ title: 'Phát âm từ ẩm thực gốc Pháp', rule: 'cuisine /kwɪˈziːn/, chef /ʃef/, buffet /ˈbʊfeɪ/ (câm t).', examples: [['cuisine','/kwɪˈziːn/','ẩm thực'],['chef','/ʃef/','đầu bếp']] }],
      [{ title: 'Word Formation & Patterns (Unit 16)', formula: 'anxious → anxiety · appreciate → appreciation · contain → container/contents · create → creative/creativity · disgust → disgusting · grow → growth · mix → mixture · origin → original · prepare → preparation · safe → safety · thorough → thoroughly', explain: 'Cụm từ: a recipe for, a taste for, be keen on, have a sweet tooth (hảo ngọt).', examples: ['Wash all vegetables thoroughly before cooking.'], note: 'recipe (công thức nấu ăn) ≠ prescription (đơn thuốc) ≠ receipt (biên lai).' }],
      [{ q: 'Don’t drink that yoghurt — it smells sour and has ___.', o: ['gone off','run out','taken to','put off'], a: 0, tip: 'go off = thực phẩm bị hỏng, ôi thiu.' },
       { q: 'Word Formation: Stir the ___ gently until it becomes smooth. (MIX)', o: ['mix','mixed','mixture','mixer'], a: 2, tip: 'mixture = hỗn hợp.' },
       { q: 'The dish was too ___, so I added some black pepper and lime.', o: ['spicy','bland','crispy','sour'], a: 1, tip: 'bland = nhạt nhẽo.' }]),

      /* 17 */ U('Unit 17', 'Grammar: -ing / Infinitive / Prefer / Would rather / Had better', [
        ['would rather','/wʊd ˈrɑːðə/','modal','thích hơn','I’d rather stay home than go out. / I’d rather you didn’t smoke here.','Cùng chủ ngữ: would rather + V; Khác chủ ngữ: would rather + S + V2/ed (hiện tại) / had V3 (quá khứ).'],
        ['had better','/hæd ˈbetə/','modal','tốt hơn hết là nên (cảnh báo)','You’d better leave now or you’ll miss the bus.','Phủ định: had better NOT + V (KHÔNG dùng had better not to V).']
      ], [{ title: 'Rút gọn "had better" (’d better)', rule: 'You’d better (/juːd ˈbetə/) + V nguyên thể.', examples: [['you’d better go','','bạn nên đi ngay']] }],
      [{ title: 'Prefer, Would rather & Had better (Unit 17)', formula: 'prefer V-ing TO V-ing | would prefer to V rather than V | would rather V than V | would rather + S + V2/ed | had better (not) + V', explain: 'Cực kỳ hay ra trong FCE Key Word Transformation!', examples: ['I prefer cycling to driving.', 'I’d rather you hadn’t told him yesterday.'], note: 'mean + V-ing (có nghĩa là/kéo theo) ≠ mean + to V (có ý định); regret + V-ing (hối hận việc đã làm) ≠ regret + to say (lấy làm tiếc phải báo).' }],
      [{ q: 'I’d rather you ___ anyone about my exam score yet.', o: ['don’t tell','didn’t tell','not tell','won’t tell'], a: 1, tip: 'would rather + S khác + V2/ed (didn’t tell).' },
       { q: 'You had better ___ late for the job interview.', o: ['not to be','not be','don’t be','be not'], a: 1, tip: 'had better NOT + V nguyên thể.' },
       { q: 'Taking this job means ___ to another city.', o: ['move','to move','moving','moved'], a: 2, tip: 'mean + V-ing = đồng nghĩa với / kéo theo việc gì.' }]),

      /* 18 */ U('Unit 18', 'Vocabulary: Education and learning', [
        ['curriculum','/kəˈrɪkjələm/','n','chương trình học','Coding has been added to the school curriculum.','Số nhiều: curricula / curriculums.'],
        ['plagiarism','/ˈpleɪdʒərɪzəm/','n','đạo văn','Universities strictly punish plagiarism.','plagiarise (v).'],
        ['catch up with','/kætʃ ʌp wɪð/','phr.v','bắt kịp bài vở/tiến độ','After being sick, she studied hard to catch up with the class.','Phrasal verb Unit 18.'],
        ['drop out (of)','/drɒp aʊt/','phr.v','bỏ học giữa chừng','He dropped out of college to launch a startup.','drop out of school/university.'],
        ['get through','/ɡet θruː/','phr.v','vượt qua (kỳ thi) / làm xong','I hope I get through the B2 exam!','Collocation: pay attention to, make sense of, pass with flying colours (đỗ điểm rất cao).']
      ], [{ title: 'Trọng âm từ giáo dục Unit 18', rule: 'curRIculum (âm 2), aCAdeMic (âm 3), cerTIficate (âm 2), schOlarship (âm 1).', examples: [['certificate','/səˈtɪfɪkət/','âm 2'],['academic','/ˌækəˈdemɪk/','âm 3']] }],
      [{ title: 'Word Patterns & Formation (Unit 18)', formula: 'able to · admire sb for · boast about · capable of · congratulate sb on · fail to V · hope to V · learn about · settle for · academy → academic · attend → attendance · behave → behaviour · certify → certificate · educate → education · fail → failure · improve → improvement · intense → intensity · literate → literacy · reason → reasonable · revise → revision · scholar → scholarship · solve → solution · study → studious', explain: 'Cụm thành ngữ: learn the ropes, pass with flying colours, make the grade.', examples: ['Regular attendance is required to receive the certificate.'], note: 'capable OF + V-ing ≠ able TO + V.' }],
      [{ q: 'After missing two weeks of class, he worked hard to ___ his classmates.', o: ['drop out of','catch up with','get over','give in to'], a: 1, tip: 'catch up with = bắt kịp.' },
       { q: 'She is fully capable ___ handling complex research independently.', o: ['to','for','of','with'], a: 2, tip: 'capable OF + V-ing.' },
       { q: 'Word Formation: Good ___ in class is essential for academic success. (ATTEND)', o: ['attend','attending','attendance','attendant'], a: 2, tip: 'attendance = sự có mặt chuyên cần.' }]),

      /* 19 */ U('Unit 19', 'Grammar: Questions / Question tags / Indirect questions', [
        ['subject question','/ˈsʌbdʒɪkt ˈkwestʃən/','n','câu hỏi chủ ngữ (KHÔNG dùng do/does/did)','Who invented the telephone? (KHÔNG viết Who did invent?)','Khi Who/What làm chủ ngữ, chia động từ trực tiếp ngay sau nó.']
      ], [{ title: 'Nhấn trợ động từ trong câu hỏi phủ định', rule: 'Didn’t you know? (ngạc nhiên).', examples: [['hardly ever, do you?','','đuôi khẳng định']] }],
      [{ title: 'Câu hỏi chủ ngữ, Question Tags nâng cao & Indirect Questions (Unit 19)', formula: 'Everybody/Someone ..., don’t/aren’t THEY? | Nothing ..., is IT? | Hardly/Seldom/Never ..., khẳng định? | I wonder if/whether + S + V', explain: 'Lưu ý: Câu bắt đầu bằng "I don’t think he will come, WILL HE?" — đuôi chia theo mệnh đề phụ!', examples: ['Nobody called while I was out, did they?', 'I wonder whether the museum is open on Mondays.'], note: 'Câu mệnh lệnh phủ định "Don’t be late, will you?" luôn dùng "will you?".' }],
      [{ q: 'Everyone enjoyed the presentation, ___?', o: ['didn’t he','didn’t they','did they','wasn’t it'], a: 1, tip: 'Everyone/Somebody đổi thành đại từ "they" trong câu hỏi đuôi.' },
       { q: 'Nothing can stop her now, ___?', o: ['can’t it','can it','can they','does it'], a: 1, tip: 'Nothing mang nghĩa phủ định + số ít → đuôi khẳng định "can it?".' },
       { q: 'I wonder if you could tell me how much ___.', o: ['does this course cost','this course costs','costs this course','is this course cost'], a: 1, tip: 'Câu hỏi gián tiếp giữ trật tự S + V (this course costs).' }]),

      /* 20 */ U('Unit 20', 'Vocabulary: Weather and the environment', [
        ['drought','/draʊt/','n','hạn hán','Prolonged drought damaged the rice harvest.','Đọc /draʊt/ (KHÔNG nhầm với draught /drɑːft/ = gió lùa).'],
        ['famine','/ˈfæmɪn/','n','nạn đói','Climate change can trigger famine in dry regions.','Danh từ không đếm được/đếm được.'],
        ['call for','/kɔːl fɔː/','phr.v','kêu gọi, đòi hỏi','Activists called for stricter emission laws.','Đồng nghĩa: demand / require.'],
        ['die out','/daɪ aʊt/','phr.v','tuyệt chủng hoàn toàn','Many rare amphibians are dying out.','Đồng nghĩa: become extinct.'],
        ['face up to','/feɪs ʌp tuː/','phr.v','dũng cảm đối mặt với (sự thật khó khăn)','Governments must face up to global warming.','face up to + N/V-ing.'],
        ['put out','/pʊt aʊt/','phr.v','dập tắt (lửa)','Firefighters put out the forest fire at dawn.','Collocation: global warming, greenhouse effect, renewable energy, rain cats and dogs.']
      ], [{ title: 'Phát âm drought vs. flood', rule: 'drought /draʊt/; flood /flʌd/ (chữ oo đọc /ʌ/, KHÔNG đọc /uː/!).', examples: [['drought','/draʊt/','hạn hán'],['flood','/flʌd/','lũ lụt']] }],
      [{ title: 'Word Formation & Patterns (Unit 20)', formula: 'accurate → accuracy · danger → dangerous/endanger · develop → development · environment → environmental · extreme → extremely · freeze → freezing/frozen · globe → global · great → greatness · harm → harmful/harmless · likely → likelihood · low → lower · nature → natural · neighbour → neighbourhood · pollute → pollution/pollutant · reside → resident · sun → sunny', explain: 'Cụm từ: aware of, covered in/with, short of, prevent sb from, warn sb about/against.', examples: ['Wildfires pose a serious threat to local residents.'], note: 'endanger (v) = đe doạ → endangered species.' }],
      [{ q: 'If we don’t protect their habitat, these tigers will completely ___.', o: ['put out','die out','call for','clear up'], a: 1, tip: 'die out = tuyệt chủng.' },
       { q: 'Humanity must ___ the reality of rising sea levels.', o: ['face up to','put up with','come down with','get away with'], a: 0, tip: 'face up to = đối mặt với.' },
       { q: 'Word Formation: The ___ of extreme storms is increasing. (LIKELY)', o: ['likely','likeliness','likelihood','unlike'], a: 2, tip: 'Danh từ: likelihood = khả năng xảy ra.' }]),

      /* 21 */ U('Unit 21', 'Grammar: Reported speech & Reporting verbs', [
        ['reporting verb','/rɪˈpɔːtɪŋ vɜːb/','n','động từ tường thuật chuyên sâu','apologise for V-ing · accuse sb of V-ing · deny V-ing · refuse to V · suggest V-ing / that S (should) V','Trọng tâm FCE Use of English Part 4!']
      ], [{ title: 'Trọng âm động từ tường thuật', rule: 'acCUSE (âm 2), deNY (âm 2), reFUSE (âm 2), sugGEST (âm 2), aPOlogise (âm 2).', examples: [['deny','/dɪˈnaɪ/','phủ nhận'],['refuse','/rɪˈfjuːz/','từ chối']] }],
      [{ title: 'Cấu trúc Reporting Verbs (Unit 21)', formula: '+ to V: agree, claim, offer, promise, refuse, threaten | + O + to V: advise, encourage, invite, remind, warn | + V-ing: admit, deny, recommend, suggest | + prep + V-ing: accuse sb of, apologise for, blame sb for, congratulate sb on, insist on', explain: 'Chú ý: KHÔNG lùi thì khi tường thuật sự thật hiển nhiên hoặc khi động từ tường thuật ở hiện tại (says).', examples: ['He denied breaking the lab equipment.', 'She reminded me to submit my assignment.'], note: 'KHÔNG viết "He suggested me to go" → viết "He suggested going / that I (should) go".' }],
      [{ q: 'The suspect denied ___ anywhere near the bank that night.', o: ['to be','being','was','been'], a: 1, tip: 'deny + V-ing (denied being).' },
       { q: 'My mentor reminded me ___ my CV before the deadline.', o: ['updating','update','to update','updated'], a: 2, tip: 'remind sb + to V.' },
       { q: 'She insisted ___ paying for everyone’s coffee.', o: ['to','in','on','for'], a: 2, tip: 'insist ON + V-ing.' }]),

      /* 22 */ U('Unit 22', 'Vocabulary: Money and shopping', [
        ['overdraft','/ˈəʊvədrɑːft/','n','hạn mức thấu chi ngân hàng','Avoid going into your overdraft.','Từ vựng tài chính chuẩn B2.'],
        ['recession','/rɪˈseʃn/','n','suy thoái kinh tế','Small shops suffered during the recession.','economic recession.'],
        ['bank on','/bæŋk ɒn/','phr.v','trông cậy, tin chắc vào','Don’t bank on winning the lottery!','Đồng nghĩa: rely on / count on.'],
        ['get by','/ɡet baɪ/','phr.v','xoay xở đủ sống','It’s hard to get by on a minimal wage.','get by on + số tiền.'],
        ['make out','/meɪk aʊt/','phr.v','viết (séc/hoá đơn) / nhìn rõ','Make the cheque out to EngPlay Ltd.','Phrasal verb Unit 22.'],
        ['put by','/pʊt baɪ/','phr.v','để dành tiền tiết kiệm','Try to put by 10% of your monthly income.','Đồng nghĩa: set aside / save up.']
      ], [{ title: 'Trọng âm từ tài chính Unit 22', rule: 'reCESsion (âm 2), eCOnomy (âm 2), ecoNOmic (âm 3), FI-nance (âm 1).', examples: [['economy','/ɪˈkɒnəmi/','âm 2'],['economic','/ˌekəˈnɒmɪk/','âm 3']] }],
      [{ title: 'Word Formation & Patterns (Unit 22)', formula: 'afford → affordable · compare → comparison · decide → decision · economy → economic/economical · expense → expensive/inexpensive · judge → judgement · luxury → luxurious · pay → payment · poor → poverty · real → reality · value → valuable/invaluable/valueless · wealth → wealthy', explain: 'Bẫy cực hay thi: invaluable = VÔ GIÁ (cực kỳ quý giá) ≠ valueless = vô giá trị! economic (thuộc kinh tế) ≠ economical (tiết kiệm).', examples: ['Her advice proved invaluable for my IELTS prep.', 'Electric scooters are very economical to run.'], note: 'invaluable = priceless (rất quý giá)!' }],
      [{ q: 'Thank you for your ___ feedback — it helped me pass with Band 7.5!', o: ['valueless','invaluable','worthless','economic'], a: 1, tip: 'invaluable = vô cùng quý giá.' },
       { q: 'This hybrid car is very ___ — it uses very little fuel.', o: ['economic','economical','economy','economist'], a: 1, tip: 'economical = tiết kiệm nhiên liệu/chi phí.' },
       { q: 'With rising rent, many students struggle to ___ on part-time jobs.', o: ['get by','bank on','make out','put off'], a: 0, tip: 'get by = xoay xở đủ sống.' }]),

      /* 23 */ U('Unit 23', 'Grammar: Relative clauses & Participle clauses', [
        ['participle clause','/ˈpɑːtɪsɪpl klɔːz/','n','mệnh đề phân từ rút gọn','The girl standing by the window is my cousin. / Built in 1901, the bridge still stands.','Chủ động dùng V-ing; Bị động dùng V3/ed; Hoàn thành dùng Having + V3.']
      ], [{ title: 'Phát âm phân từ rút gọn', rule: 'Ngắt nhịp ngắn tại dấu phẩy sau cụm phân từ đầu câu.', examples: [['Having finished, ...','','Sau khi đã xong']] }],
      [{ title: 'Mệnh đề quan hệ & Rút gọn phân từ (Unit 23)', formula: 'Chủ động: V-ing | Bị động: V3/ed | Xảy ra trước: Having + V3 | Sau the first/last/only/so sánh nhất: to V | Giới từ + whom/which (KHÔNG dùng giới từ + that)', explain: 'Chú ý: "He passed the exam, WHICH surprised everyone" — dùng "which" (có dấu phẩy) thay cho cả mệnh đề phía trước.', examples: ['Neil Armstrong was the first person to walk on the Moon.', 'The topic about which we spoke is vital.'], note: 'KHÔNG dùng "in that / of that / with that" trong mệnh đề quan hệ!' }],
      [{ q: '___ from recycled plastic, these jackets are warm and durable.', o: ['Making','Made','Having made','To make'], a: 1, tip: 'Rút gọn bị động (được làm từ) → Made.' },
       { q: 'She was the only candidate ___ all the questions correctly.', o: ['answering','answered','to answer','answers'], a: 2, tip: 'Sau "the only / the first / the last" rút gọn bằng to V (to answer).' },
       { q: 'He won a full scholarship, ___ made his parents immensely proud.', o: ['that','what','which','who'], a: 2, tip: 'Dùng ", which" thay cho cả mệnh đề phía trước.' }]),

      /* 24 */ U('Unit 24', 'Vocabulary: Entertainment', [
        ['rehearsal','/rɪˈhɜːsl/','n','buổi tổng duyệt, tập dượt','The dress rehearsal starts at 6 p.m.','rehearse (v).'],
        ['come on','/kʌm ɒn/','phr.v','bắt đầu phát sóng (TV) / lên sân khấu','My favourite quiz show comes on at 8 p.m.','Phrasal verb Unit 24.'],
        ['grow on','/ɡrəʊ ɒn/','phr.v','dần dần thấy thích','At first I disliked jazz, but it has grown on me.','sth grows on sb.'],
        ['let down','/let daʊn/','phr.v','làm ai thất vọng','The movie’s ending really let me down.','let sb down.'],
        ['put on','/pʊt ɒn/','phr.v','tổ chức, dàn dựng (vở kịch/buổi diễn)','Our school put on a charity concert.','put on a show/play.'],
        ['go down well','/ɡəʊ daʊn wel/','phr','được đón nhận nồng nhiệt','Her speech went down very well with the audience.','Collocation: in the limelight, steal the show.']
      ], [{ title: 'Trọng âm từ giải trí Unit 24', rule: 'reHEARsal (âm 2), enterTAINment (âm 3), AUdience (âm 1).', examples: [['rehearsal','/rɪˈhɜːsl/','âm 2'],['audience','/ˈɔːdiəns/','âm 1']] }],
      [{ title: 'Word Formation & Patterns (Unit 24)', formula: 'act → active/inactive/action/actor · amuse → amusing/amusement · bore → boring/boredom · converse → conversation · current → currently · entertain → entertaining/entertainment · excite → exciting/excitement · fame → famous/infamous · involve → involvement · perform → performance/performer · popular → popularity · say → saying · suggest → suggestion · vary → various/variety', explain: 'Chú ý: infamous = khét tiếng (nổi tiếng theo nghĩa xấu) ≠ famous (nổi tiếng tích cực)!', examples: ['The stage performance received a standing ovation.'], note: 'get carried away = quá phấn khích mất kiểm soát.' }],
      [{ q: 'I didn’t like the song at first, but it is starting to ___ me.', o: ['grow on','let down','come on','put on'], a: 0, tip: 'grow on sb = dần dần làm ai thấy thích.' },
       { q: 'Our drama club is ___ a musical to raise funds for rural libraries.', o: ['putting on','going down','letting down','turning off'], a: 0, tip: 'put on a show/musical = dàn dựng, biểu diễn.' },
       { q: 'Word Formation: The singer’s ___ grew rapidly after the festival. (POPULAR)', o: ['popular','popularly','popularity','populate'], a: 2, tip: 'Danh từ: popularity.' }]),

      /* 25 */ U('Unit 25', 'Grammar: Unreal past, wishes & Contrast', [
        ['unreal past','/ʌnˈrɪəl pɑːst/','n','quá khứ giả định (dùng V2/ed cho hiện tại)','It’s high time we left. / Suppose you won a scholarship! / He acts as if he knew everything.','Gồm: wish, if only, would rather, it’s (high/about) time, suppose/imagine, as if/as though.']
      ], [{ title: 'Nhấn mạnh trong "It’s high time..."', rule: 'Nhấn vào HIGH time: "It’s HIGH time we took action."', examples: [['high time','','đã đến lúc lắm rồi']] }],
      [{ title: 'Unreal Past & Liên từ tương phản nâng cao (Unit 25)', formula: 'It’s (high/about) time + S + V2/ed | What if / Suppose + S + V2/ed | Whereas / While (so sánh đối lập) | Much as + S + V (mặc dù rất...)', explain: 'Cấu trúc "Much as I admire him, I disagree with his plan" (= Although I admire him very much) là điểm sáng B2–C1.', examples: ['It’s about time you started revising for B2.', 'Whereas my brother prefers maths, I love literature.'], note: 'as if / as though + V2/ed (diễn tả điều không có thật ở hiện tại).' }],
      [{ q: 'It’s high time the city ___ more bike lanes.', o: ['builds','built','will build','has built'], a: 1, tip: 'It’s high time + S + V2/ed (built).' },
       { q: 'He talks about Paris as if he ___ there his whole life, though he has never visited.', o: ['lives','has lived','had lived','will live'], a: 2, tip: 'Giả định trái sự thật quá khứ sau "as if" → Past Perfect (had lived).' },
       { q: '___ I love coffee, drinking it after 5 p.m. keeps me awake.', o: ['Despite','Much as','However','Whereas'], a: 1, tip: 'Much as + S + V = Mặc dù rất...' }]),

      /* 26 */ U('Unit 26', 'Vocabulary: Fashion and design', [
        ['trendy','/ˈtrendi/','adj','hợp mốt, sành điệu','This district is full of trendy boutiques.','Đồng nghĩa: fashionable / stylish.'],
        ['catch on','/kætʃ ɒn/','phr.v','trở thành xu hướng','Minimalist fashion has really caught on.','Phrasal verb Unit 26.'],
        ['dress up','/dres ʌp/','phr.v','ăn mặc lịch sự / hoá trang','We dressed up for the graduation ceremony.','Trái nghĩa: dress down (mặc giản dị).'],
        ['wear out','/weə aʊt/','phr.v','làm mòn rách / làm kiệt sức','My running shoes are completely worn out.','be worn out = rách nát / kiệt sức.'],
        ['try on','/traɪ ɒn/','phr.v','thử quần áo','Can I try this blazer on?','Collocation: in fashion, out of fashion, a slave to fashion, suit sb (hợp về màu/kiểu) ≠ fit sb (vừa kích cỡ).']
      ], [{ title: 'Phân biệt suit vs. fit vs. match', rule: 'fit (vừa cỡ), suit (hợp dáng/màu), match (hợp tông với món đồ khác).', examples: [['suit','/suːt/','hợp với người'],['fit','/fɪt/','vừa kích cỡ']] }],
      [{ title: 'Word Formation & Patterns (Unit 26)', formula: 'advertise → advertisement · attract → attractive/attraction · beauty → beautiful · decide → decisive · desire → desirable · enthusiastic → enthusiasm · expect → expectation · fashion → fashionable · like → alike/likely/unlike · produce → product/production/productive · similar → similarity · style → stylish · succeed → success/successful · use → useful/useless/usage', explain: 'Phân biệt bộ 3 kinh điển: fit / suit / match.', examples: ['That navy jacket really suits you, and it fits perfectly!'], note: 'in style / out of style; have good taste in clothes.' }],
      [{ q: 'The shoes look great, but they don’t ___ me — they’re a size too small.', o: ['suit','fit','match','wear'], a: 1, tip: 'fit = vừa kích cỡ.' },
       { q: 'After three marathons, my trainers are completely ___.', o: ['dressed up','tried on','worn out','caught on'], a: 2, tip: 'worn out = mòn rách.' },
       { q: 'Word Formation: Her latest collection exceeded all ___. (EXPECT)', o: ['expect','expecting','expectations','expected'], a: 2, tip: 'exceed expectations = vượt mọi kỳ vọng.' }]),

      /* 27 */ U('Unit 27', 'Grammar: Inversions & Possessives', [
        ['negative inversion','/ˈneɡətɪv ɪnˈvɜːʃn/','n','đảo ngữ với từ phủ định đầu câu','Never have I seen such a breathtaking view!','Trợ động từ đứng trước chủ ngữ để tạo hiệu ứng nhấn mạnh trang trọng.']
      ], [{ title: 'Ngữ điệu nhấn câu đảo ngữ', rule: 'Nhấn mạnh từ phủ định đầu câu: NEVER have I..., NOT ONLY did she...', examples: [['Never have I...','','Chưa bao giờ tôi...'],['No sooner... than','','Vừa mới... thì']] }],
      [{ title: 'Đảo ngữ B2–C1 & Sở hữu cách nâng cao (Unit 27)', formula: 'Never / Seldom / Rarely / Little / Hardly...when / No sooner...than / Not only...but also / Only after... + Trợ ĐT + S + V', explain: 'Cấu trúc chốt sổ ngữ pháp Destination B2, nối thẳng lên C1/IELTS 7.5+.', examples: ['No sooner had we left the house than it started pouring.', 'Little did he know that his video would go viral.'], note: 'Hardly/Scarcely ... WHEN ≠ No sooner ... THAN.' }],
      [{ q: 'No sooner ___ the plane landed ___ it began to rain.', o: ['did / when','had / than','had / when','was / than'], a: 1, tip: 'No sooner + had + S + V3 + THAN ...' },
       { q: 'Rarely ___ such dedication from a young team.', o: ['we have seen','have we seen','we saw','did we saw'], a: 1, tip: 'Rarely đầu câu → đảo ngữ (have we seen).' },
       { q: 'Little ___ that her hobby would turn into a global business.', o: ['she knew','did she know','knew she','she did know'], a: 1, tip: 'Little + did + S + V nguyên thể.' }]),

      /* 28 */ U('Unit 28', 'Vocabulary: Work and business', [
        ['commute','/kəˈmjuːt/','v/n','đi lại hằng ngày giữa nhà và chỗ làm','He commutes 40 minutes to the office every day.','commuter (người đi làm xa mỗi ngày).'],
        ['redundant','/rɪˈdʌndənt/','adj','bị cắt giảm biên chế, dư thừa','Over 200 workers were made redundant.','be made redundant (khác với be fired/sacked = bị đuổi vì lỗi).'],
        ['take on','/teɪk ɒn/','phr.v','tuyển dụng thêm / nhận thêm trách nhiệm','The startup is taking on ten developers.','Phrasal verb Unit 28.'],
        ['take over','/teɪk ˈəʊvə/','phr.v','tiếp quản, mua lại (công ty/vị trí)','She took over the family business in 2022.','Danh từ: takeover.'],
        ['burn out','/bɜːn aʊt/','phr.v','kiệt sức vì làm việc quá tải','Working 70 hours a week will make you burn out.','Danh từ: burnout.'],
        ['set up','/set ʌp/','phr.v','thành lập (công ty, dự án)','He set up an online English platform.','Collocation: meet a deadline, climb the career ladder, on strike, out of work.']
      ], [{ title: 'Trọng âm từ công việc Unit 28', rule: 'reDUNdant (âm 2), comMUTE (âm 2), emPLOYee (âm 3), emPLOYer (âm 2).', examples: [['employee','/ɪmˈplɔɪiː/','nhân viên (âm 3)'],['employer','/ɪmˈplɔɪə/','chủ (âm 2)']] }],
      [{ title: 'Word Formation & Patterns (Unit 28)', formula: 'assist → assistant/assistance · beg → beggar · boss → bossy · employ → employer/employee/employment/unemployed · fame → famous · occupy → occupation · office → official/unofficial · retire → retirement · safe → safety · succeed → success/successful · supervise → supervisor/supervision · work → worker/workplace', explain: 'Phân biệt: employee (người làm thuê) ≠ employer (ông chủ); resign (tự xin nghỉ) ≠ be made redundant (bị cắt giảm) ≠ be sacked/fired (bị đuổi).', examples: ['She resigned from her post to set up her own company.'], note: 'in charge of / responsible for / apply for a job / apply to a company.' }],
      [{ q: 'Due to restructuring, fifty factory workers were made ___.', o: ['resigned','retired','redundant','commuted'], a: 2, tip: 'be made redundant = bị cắt giảm nhân sự.' },
       { q: 'A major tech group plans to ___ the smaller studio next month.', o: ['take over','burn out','get by','call off'], a: 0, tip: 'take over = tiếp quản, mua lại.' },
       { q: 'Word Formation: Every ___ is entitled to 12 days of paid leave. (EMPLOY)', o: ['employer','employee','employment','employing'], a: 1, tip: 'employee = nhân viên.' }])
    ],
    skills: {
      listen: { title: 'Nghe chuẩn FCE – Làm việc & Công nghệ', script: 'Although automation is inevitable, managers must bear in mind that human creativity cannot be replaced. Companies that invest in continuous training help employees avoid burnout and stay ahead of schedule.', q: 'Theo đoạn nghe, điều gì giúp nhân viên tránh kiệt sức và giữ vững tiến độ?', opts: ['Cắt giảm nhân sự','Đầu tư đào tạo liên tục','Làm việc 70 giờ/tuần','Bỏ hoàn toàn công nghệ'], ans: 1 },
      speak: { title: 'Luyện nói học thuật B2', prompt: 'Bấm micro và đọc to:', sample: 'Not only must we take environmental costs into account, but we should also support sustainable innovation.' },
      read: { title: 'Đọc hiểu B2 – Paraphrasing & Word Formation', text: 'Many travellers are reluctant to join crowded package tours; instead, they look for excursions off the beaten track. Booking in advance also makes independent travel far more economical.', q: 'Vì sao du khách độc lập nên đặt trước (book in advance)?', opts: ['Để đi cùng đoàn đông','Giúp chuyến đi tiết kiệm chi phí hơn nhiều','Để không cần hộ chiếu','Để ở gần trung tâm'], ans: 1 },
      write: { title: 'Viết Essay FCE / IELTS Task 2 (160 từ)', task: 'Viết mở bài + 1 đoạn thân bài dùng: bear in mind, inevitable, Not only... but also.', outline: ['Intro: Paraphrase đề + nêu lập trường.', 'Body: Dùng 1 câu đảo ngữ (Not only...) và 2 collocations Destination B2.'], sample: 'Although digital tools have brought about inevitable changes in education, human teachers remain irreplaceable. Not only do teachers put complex concepts across clearly, but they also inspire students to overcome self-doubt. It is vital to bear in mind that empathy cannot be automated.' }
    }
  });
})();
