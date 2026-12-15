/* =========================================================
   EngPlay – DESTINATION C1 & C2 (CHUYÊN SÂU CAE / CPE / IELTS 7.5–9.0)
   (Destination B1 ở data-dest-b1.js · Destination B2 ở data-dest-b2.js)
   ========================================================= */
window.EP = window.EP || {};
EP.BOOKS = EP.BOOKS || [];

(function () {
  const U = EP.mkUnit;

  EP.BOOKS.push({
    id: 'dest_c1c2',
    group: 'dest',
    title: 'Destination C1 & C2',
    sub: 'Grammar & Vocabulary · Chuyên sâu CAE / CPE / IELTS 7.5–9.0',
    badge: 'C1–C2',
    units: [
      U('Unit 2', 'Thinking and Learning (Academic Verbs & Idioms)', [
        ['scrutinise','/ˈskruːtənaɪz/','v','xem xét cực kỳ kỹ lưỡng','Auditors scrutinised every financial record.','under close scrutiny = chịu sự giám sát chặt.'],
        ['substantiate','/səbˈstænʃieɪt/','v','chứng minh bằng bằng chứng xác thực','Can you substantiate your claim with data?','Trái nghĩa: unsubstantiated (vô căn cứ).'],
        ['contemplate','/ˈkɒntəmpleɪt/','v','suy ngẫm, cân nhắc kỹ','She is contemplating a career switch.','contemplate + V-ing / N.'],
        ['fathom','/ˈfæðəm/','v','hiểu thấu (vấn đề khó)','I cannot fathom why they rejected the offer.','Thường dùng trong câu phủ định (can’t fathom).'],
        ['brush up (on)','/brʌʃ ʌp/','phr.v','ôn lại kiến thức đã quên','I need to brush up on my French before Paris.','Phrasal verb C1 rất hay gặp.'],
        ['mull over','/mʌl ˈəʊvə/','phr.v','ngẫm nghĩ kỹ trước khi quyết định','Give me a few days to mull over your proposal.','Đồng nghĩa: think over / ponder.']
      ], [{ title: 'Trọng âm từ học thuật C1', rule: 'SCRUtinise (âm 1), subSTANtiate (âm 2), CONtemplate (âm 1).', examples: [['scrutinise','/ˈskruːtənaɪz/','âm 1'],['substantiate','/səbˈstænʃieɪt/','âm 2']] }],
      [{ title: 'Tenses & Subtle Aspects (C1–C2)', formula: 'Present Continuous cho thái độ lịch sự (I was wondering / I’m hoping) | Past Perfect cho kỳ vọng không thành (had hoped/intended to)', explain: 'Diễn đạt sắc thái lịch sự trang trọng và sự tiếc nuối tinh tế ở trình độ C1–C2.', examples: ['I had intended to attend the seminar, but an emergency arose.'], note: 'be to + V (lịch trình chính thức: The summit is to begin on Monday).' }],
      [{ q: 'Before signing the contract, I need a few days to ___ it ___.', o: ['brush / up','mull / over','phase / out','stem / from'], a: 1, tip: 'mull over = suy ngẫm kỹ.' },
       { q: 'All claims in a scientific paper must be ___ by empirical evidence.', o: ['fathomed','contemplated','substantiated','exacerbated'], a: 2, tip: 'substantiate = chứng minh bằng bằng chứng.' },
       { q: 'The Prime Minister ___ open the new research centre next Friday.', o: ['is to','will to','would to','has to be'], a: 0, tip: 'be to + V dùng cho lịch trình trang trọng chính thức.' }]),

      U('Unit 4', 'Change and Technology (Academic Vocab & Collocations)', [
        ['ubiquitous','/juːˈbɪkwɪtəs/','adj','có mặt ở khắp mọi nơi','Algorithms have become ubiquitous in daily life.','Đồng nghĩa C2: omnipresent / pervasive.'],
        ['exacerbate','/ɪɡˈzæsəbeɪt/','v','làm trầm trọng thêm (vấn đề xấu)','Droughts exacerbate food insecurity.','Trái nghĩa: alleviate / mitigate. KHÔNG dùng cho điều tốt!'],
        ['mitigate','/ˈmɪtɪɡeɪt/','v','giảm nhẹ, làm dịu bớt tác hại','Urban forests mitigate extreme summer heat.','Collocation: mitigate the effects/risks/impact of sth.'],
        ['unprecedented','/ʌnˈpresɪdentɪd/','adj','chưa từng có tiền lệ','AI triggered unprecedented global shifts.','Collocation: on an unprecedented scale.'],
        ['obsolete','/ˌɒbsəˈliːt/','adj','lỗi thời, không còn dùng','Floppy disks have become completely obsolete.','render sth obsolete = làm cho cái gì trở nên lỗi thời.'],
        ['phase out','/feɪz aʊt/','phr.v','loại bỏ dần từng bước','Europe plans to phase out petrol cars by 2035.','Trái nghĩa: phase in.']
      ], [{ title: 'Phát âm từ C1–C2 hay đọc sai', rule: 'uBIquitous (âm 2), exACerbate (âm 2), obsoLETE (âm 3).', examples: [['ubiquitous','/juːˈbɪkwɪtəs/','âm 2'],['exacerbate','/ɪɡˈzæsəbeɪt/','âm 2'],['obsolete','/ˌɒbsəˈliːt/','âm 3']] }],
      [{ title: 'Negative & Restrictive Inversion (Unit 21)', formula: 'Seldom / Rarely / Never / Little / Not only / Under no circumstances / Only after ... + trợ ĐT + S + V', explain: 'Đảo ngữ là cấu trúc ăn điểm Band 8.0+ IELTS Writing & C1 Advanced.', examples: ['Rarely have policymakers faced such an unprecedented dilemma.', 'Not until the data was scrutinised did the flaw emerge.'], note: 'Với Not until / Only after / Only when: đảo ngữ ở MỆNH ĐỀ CHÍNH.' }],
      [{ q: 'Not until the audit was completed ___ the missing funds.', o: ['they discovered','did they discover','discovered they','they had discovered'], a: 1, tip: 'Not until + mệnh đề đầu câu → đảo ngữ ở mệnh đề chính.' },
       { q: 'Rising fuel costs are likely to ___ existing inflation.', o: ['mitigate','alleviate','exacerbate','substantiate'], a: 2, tip: 'exacerbate = làm trầm trọng thêm.' },
       { q: 'Streaming platforms have rendered DVD players largely ___.', o: ['ubiquitous','obsolete','lucrative','paramount'], a: 1, tip: 'render sth obsolete = khiến cái gì trở nên lỗi thời.' }]),

      U('Unit 6 & 10', 'Time, Work & Communication (Idioms & Subjunctive)', [
        ['pragmatic','/præɡˈmætɪk/','adj','thực tế, thiết thực','Policy requires a pragmatic rather than idealistic view.','Trái nghĩa: idealistic.'],
        ['meticulous','/məˈtɪkjələs/','adj','tỉ mỉ, chu đáo từng chi tiết','Her meticulous research earned global acclaim.','Đồng nghĩa: thorough / painstaking.'],
        ['come under fire','/kʌm ˈʌndə ˈfaɪə/','idiom','hứng chịu chỉ trích dữ dội','The firm came under fire for data leaks.','Đồng nghĩa: face severe criticism.'],
        ['at the expense of','/æt ði ɪkˈspens əv/','phr','đánh đổi bằng, gây tổn hại cho','Growth must not come at the expense of nature.','Cụm cực hay cho IELTS Task 2.'],
        ['stem from','/stem frɒm/','phr.v','bắt nguồn từ (nguyên nhân)','Many disputes stem from poor communication.','Đồng nghĩa: arise from / originate from.'],
        ['in the wake of','/ɪn ðə weɪk əv/','phr','ngay sau, do hậu quả của','Reforms followed in the wake of the crisis.','Dùng trong báo chí & văn viết học thuật.'],
        ['clamp down on','/klæmp daʊn ɒn/','phr.v','mạnh tay trấn áp, kiểm soát chặt','Authorities clamped down on illegal logging.','Đồng nghĩa: crack down on.'],
        ['paramount','/ˈpærəmaʊnt/','adj','tối quan trọng, hàng đầu','Passenger safety is of paramount importance.','be of paramount importance.']
      ], [{ title: 'Contrastive Stress (Ngữ điệu nhấn tương phản C1–C2)', rule: 'Nhấn mạnh từ đối lập để làm sắc nét lập luận trong IELTS Speaking Part 3.', examples: [['We need PRAGMATIC reform, not cosmetic change.','','nhấn PRAGMATIC'],['Safety is of PARAMOUNT importance.','','nhấn PARAMOUNT']] }],
      [{ title: 'Subjunctive, Fronting & Impersonal Passive', formula: 'It is imperative/vital that + S + V(nguyên thể) | Adj + though/as + S + V | S + is alleged/believed + to have V3', explain: 'Văn phong học thuật chuẩn C1–C2, khách quan và chặt chẽ.', examples: ['It is imperative that every industry phase out toxic chemicals.', 'Lucrative though the deal appeared, it carried severe risks.'], note: 'Trong Subjunctive, KHÔNG thêm -s dù chủ ngữ số ít.' }],
      [{ q: 'It is imperative that the board ___ immediate action.', o: ['takes','took','take','taking'], a: 2, tip: 'Thức giả định: It is imperative that + S + V nguyên thể (take).' },
       { q: '___ the proposal was, investors remained sceptical.', o: ['Although lucrative','Lucrative though','Despite lucrative','However lucrative it'], a: 1, tip: 'Fronting: Adj + though/as + S + V.' },
       { q: 'Short-term profit should not come ___ the expense of safety.', o: ['in','on','at','for'], a: 2, tip: 'at the expense of = đánh đổi bằng.' }])
    ],
    skills: {
      listen: { title: 'Nghe chuẩn IELTS Band 8.5 – Chính sách đô thị', script: 'In the wake of record heatwaves, urban planners have come under fire for expanding highways at the expense of green parks. Pragmatic councils are now phasing out older buses and clamping down on industrial emissions.', q: 'Các hội đồng thành phố đang thực hiện biện pháp nào?', opts: ['Mở rộng đường cao tốc','Loại bỏ dần xe buýt cũ và kiểm soát chặt khí thải công nghiệp','Giảm diện tích công viên','Tăng thuế nhà ở'], ans: 1 },
      speak: { title: 'Luyện nói IELTS Part 3 (Band 8.0+)', prompt: 'Bấm micro và đọc to:', sample: 'Short-term economic expansion should never come at the expense of long-term ecological stability.' },
      read: { title: 'Đọc hiểu C1–C2 – Lập luận học thuật', text: 'Critics warn that unregulated automation may exacerbate income inequality. Yet proponents contend that meticulous retraining policies can mitigate job displacement while unlocking unprecedented productivity.', q: 'Phe ủng hộ cho rằng điều gì giúp giảm thiểu mất việc làm?', opts: ['Cấm tự động hoá','Chính sách đào tạo lại tỉ mỉ, bài bản','Giảm giờ làm','Tăng giá sản phẩm'], ans: 1 },
      write: { title: 'Viết đoạn IELTS Task 2 Band 8.0+ dùng Inversion', task: 'Dùng: stem from, mitigate, Not only... but also.', outline: ['Cause: Urban smog stems from heavy reliance on private vehicles.', 'Solution (Inversion): Not only should cities expand rail networks, but they must also phase out polluting vehicles.'], sample: 'Severe urban air pollution largely stems from over-reliance on private vehicles. Not only should governments invest in reliable metro networks, but they must also phase out high-emission vehicles. Such pragmatic reforms can substantially mitigate public health risks.' }
    }
  });
})();
