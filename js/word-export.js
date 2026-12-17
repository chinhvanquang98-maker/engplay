/* =========================================================
   EngPlay – XUẤT FILE WORD (.doc) CHUẨN IN ẤN A4
   Mở trực tiếp trên Microsoft Word / WPS / Google Docs,
   đầy đủ bảng Từ vựng (IPA, giải thích, ví dụ), Ngữ âm,
   Ngữ pháp, Phiếu bài tập bổ trợ và Đáp án ở cuối.
   ========================================================= */
window.EP = window.EP || {};

(function () {
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function downloadDoc(filename, title, bodyHtml) {
    const html = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<style>
  @page { size: A4; margin: 2cm; }
  body { font-family: 'Times New Roman', Arial, sans-serif; font-size: 12pt; line-height: 1.5; color: #111827; }
  h1 { font-size: 18pt; color: #173a6a; text-align: center; margin: 0 0 4pt; text-transform: uppercase; }
  .sub { text-align: center; color: #4b5563; font-size: 11pt; margin: 0 0 14pt; border-bottom: 1.5pt solid #173a6a; padding-bottom: 8pt; }
  h2 { font-size: 13.5pt; color: #173a6a; margin: 16pt 0 6pt; border-left: 4pt solid #e0602b; padding-left: 8pt; }
  h3 { font-size: 12pt; color: #1f2937; margin: 10pt 0 4pt; }
  table { width: 100%; border-collapse: collapse; margin: 6pt 0 12pt; font-size: 11pt; }
  th, td { border: 1pt solid #9ca3af; padding: 5pt 7pt; vertical-align: top; }
  th { background: #e8eef7; color: #173a6a; font-weight: bold; text-align: left; }
  .box { background: #f8fafc; border: 1pt solid #cbd5e1; padding: 8pt 10pt; margin: 6pt 0; }
  .formula { font-weight: bold; color: #173a6a; margin-bottom: 4pt; }
  .note { color: #92400e; background: #fef3c7; padding: 5pt 8pt; margin-top: 4pt; font-size: 10.5pt; }
  .q { margin: 8pt 0; }
  .opts { margin: 2pt 0 0 16pt; }
  .pb { page-break-before: always; }
  .footer { margin-top: 18pt; text-align: center; font-size: 9.5pt; color: #6b7280; border-top: 0.5pt solid #d1d5db; padding-top: 6pt; }
</style>
</head>
<body>
${bodyHtml}
<div class="footer">Tài liệu tự học xuất từ EngPlay · https://engplay.id.vn</div>
</body>
</html>`;
    const blob = new Blob(['\ufeff' + html], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename.replace(/[^a-zA-Z0-9._-]/g, '_') + '.doc';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 1500);
  }

  /** Xuất giáo trình (toàn bộ cuốn hoặc 1 Unit cụ thể) ra file Word */
  EP.exportBookWord = function (book, unitIndex) {
    const units = EP.bookUnits(book);
    const selected = (unitIndex != null && unitIndex >= 0 && units[unitIndex]) ? [units[unitIndex]] : units;
    const scopeLabel = selected.length === 1 ? `${selected[0].unit}: ${selected[0].title}` : `Trọn bộ (${units.length} Units)`;
    const allEx = [];

    let html = `<h1>${esc(book.title)}</h1><p class="sub">${esc(book.sub)} — ${esc(scopeLabel)}</p>`;

    selected.forEach(u => {
      html += `<h2>${esc(u.unit)} — ${esc(u.title)}</h2>`;

      // 1. Bảng từ vựng (Destination: chỉ xuất cho Unit Từ vựng, chia đúng 5 mục chuẩn sách)
      const destType = book.group === 'dest' && EP.destUnitType ? EP.destUnitType(u) : 'both';
      if (book.group === 'dest' && EP.classifyDestUnit) {
        if (destType !== 'grammar') {
          const cls = EP.classifyDestUnit(u);
          const renderVocabTbl = (heading, arr) => {
            if (!arr || !arr.length) return '';
            let t = `<h3>${esc(heading)} (${arr.length})</h3>
            <table><thead><tr><th style="width:19%">Từ / Cụm từ</th><th style="width:15%">Phiên âm</th><th style="width:22%">Nghĩa tiếng Việt</th><th style="width:19%">Ghi chú</th><th>Ví dụ minh hoạ</th></tr></thead><tbody>`;
            arr.forEach(v => {
              t += `<tr><td><b>${esc(v.en)}</b>${v.pos ? ` <i>(${esc(v.pos)})</i>` : ''}</td><td>${esc(v.ipa)}</td><td>${esc(v.vi)}</td><td>${esc(v.usage || '')}</td><td>${esc(v.ex)}</td></tr>`;
            });
            return t + `</tbody></table>`;
          };
          html += renderVocabTbl('1. Topic Vocabulary (Từ vựng theo chủ đề)', cls.topic);
          html += renderVocabTbl('2. Phrasal Verbs (Cụm động từ)', cls.pv);
          html += renderVocabTbl('3. Phrases, Patterns & Collocations', cls.ppc);
          html += renderVocabTbl('4. Idioms (Thành ngữ)', cls.idiom);
          if (cls.wf && cls.wf.length) {
            html += `<h3>5. Word Formation (Cấu tạo từ — ${cls.wf.length} họ từ)</h3>
            <table><thead><tr><th style="width:25%">Từ gốc</th><th>Các dạng từ phái sinh</th></tr></thead><tbody>` +
            cls.wf.map(w => `<tr><td><b>${esc(w.root.toUpperCase())}</b></td><td>${esc(w.forms)}</td></tr>`).join('') +
            `</tbody></table>`;
          }
        }
      } else if (u.vocab && u.vocab.length) {
        const hasUsage = u.vocab.some(v => v.usage);
        html += `<h3>I. Từ vựng trọng tâm (${u.vocab.length} từ)</h3>
        <table><thead><tr><th style="width:18%">Từ / Cụm từ</th><th style="width:16%">Phiên âm</th><th style="width:22%">Nghĩa tiếng Việt</th>${hasUsage ? '<th style="width:20%">Giải thích & Cách dùng</th>' : ''}<th>Ví dụ minh hoạ</th></tr></thead><tbody>`;
        u.vocab.forEach(v => {
          html += `<tr><td><b>${esc(v.en)}</b>${v.pos ? ` <i>(${esc(v.pos)})</i>` : ''}</td><td>${esc(v.ipa)}</td><td>${esc(v.vi)}</td>${hasUsage ? `<td>${esc(v.usage || '')}</td>` : ''}<td>${esc(v.ex)}</td></tr>`;
        });
        html += `</tbody></table>`;
      }

      // 2. Ngữ âm (Destination không có mục Ngữ âm)
      if (book.group !== 'dest' && u.phonetics && u.phonetics.length) {
        html += `<h3>II. Ngữ âm & Trọng âm (Pronunciation)</h3>`;
        u.phonetics.forEach(p => {
          html += `<div class="box"><div class="formula">${esc(p.title)}</div><div>${esc(p.rule)}</div>`;
          if (p.examples && p.examples.length) {
            html += `<div><b>Ví dụ:</b> ${p.examples.map(e => `${esc(e[0])} ${esc(e[1] || '')} (${esc(e[2] || '')})`).join('; ')}</div>`;
          }
          html += `</div>`;
        });
      }

      // 3. Ngữ pháp (Destination: chỉ xuất cho Unit Ngữ pháp)
      if ((book.group !== 'dest' || destType !== 'vocab') && u.grammar && u.grammar.length) {
        html += `<h3>${book.group === 'dest' ? 'Giải thích Ngữ pháp (Grammar)' : 'III. Giải thích Ngữ pháp (Grammar)'}</h3>`;
        u.grammar.forEach(g => {
          html += `<div class="box"><div class="formula">${esc(g.title)}: ${esc(g.formula)}</div><div>${esc(g.explain)}</div>`;
          if (g.examples && g.examples.length) {
            html += `<div><b>Ví dụ:</b><br>${g.examples.map(ex => `• ${esc(ex)}`).join('<br>')}</div>`;
          }
          if (g.note) html += `<div class="note"><b>Lưu ý:</b> ${esc(g.note)}</div>`;
          html += `</div>`;
        });
      }

      if (u.exercises && u.exercises.length) {
        u.exercises.forEach(ex => allEx.push({ unit: u.unit, ...ex }));
      }
    });

    // Xuất phiếu bài tập chuẩn sách Destination (A–F) nếu là bộ Destination
    if (book.group === 'dest' && EP.buildDestExercises) {
      const exSet = EP.buildDestExercises(selected, units);
      const letters = ['A', 'B', 'C', 'D'];
      let secN = 0;
      const nextL = () => String.fromCharCode(65 + secN++);
      let exHtml = '', keyHtml = '';

      const addGap = (title, items, isWf) => {
        if (!items || !items.length) return;
        const L = nextL();
        const bank = !isWf ? [...items].map(x => x.v.en).sort((a, c) => a.localeCompare(c)) : [];
        exHtml += `<h3>Exercise ${L}. ${esc(title)} (${items.length} câu)</h3>`;
        if (bank.length) exHtml += `<div class="box"><b>Word Bank:</b> ${bank.map(w => esc(w)).join(' &nbsp;·&nbsp; ')}</div>`;
        items.forEach((it, i) => {
          exHtml += `<div class="q"><b>${L}.${i + 1}.</b> ${esc(isWf ? it.prompt : it.masked)} <i>(${esc(isWf ? it.root : it.v.vi)})</i></div>`;
        });
        keyHtml += `<h3>Đáp án Exercise ${L}</h3><p>${items.map((it, i) => `<b>${i + 1}.</b> ${esc(isWf ? `${it.root} → ${it.allForms}` : `${it.answer} (${it.v.vi})`)}`).join(' &nbsp;·&nbsp; ')}</p>`;
      };
      const addMcq = (title, items) => {
        if (!items || !items.length) return;
        const L = nextL();
        exHtml += `<h3>Exercise ${L}. ${esc(title)} (${items.length} câu)</h3>`;
        items.forEach((ex, i) => {
          exHtml += `<div class="q"><b>${L}.${i + 1}.</b> ${esc(ex.q)}<div class="opts">${ex.o.map((opt, k) => `${letters[k]}. ${esc(opt)}`).join(' &nbsp;&nbsp;&nbsp; ')}</div></div>`;
        });
        keyHtml += `<h3>Đáp án Exercise ${L}</h3><table><thead><tr><th style="width:10%">Câu</th><th style="width:20%">Đáp án</th><th>Giải thích</th></tr></thead><tbody>` +
          items.map((ex, i) => `<tr><td><b>${L}.${i + 1}</b></td><td><b>${letters[ex.a]}</b> (${esc(ex.o[ex.a])})</td><td>${esc(ex.tip || '')}</td></tr>`).join('') +
          `</tbody></table>`;
      };

      addGap('Topic Vocabulary — Complete using the words in the box', exSet.partA, false);
      if (exSet.partB.length >= 4) addGap('Phrasal Verbs — Complete using the correct form', exSet.partB, false);
      else addMcq('Phrasal Verbs — Circle the correct phrasal verb', exSet.partB_mcq);
      addMcq('Phrases, Patterns & Collocations — Circle the correct answer', exSet.partC);
      if (exSet.partD.length >= 3) addGap('Idioms — Complete using the correct idiom', exSet.partD, false);
      else addMcq('Idioms — Choose the correct idiom', exSet.partD_mcq);
      addGap('Word Formation — Use the word given in CAPITALS', exSet.partE, true);
      addMcq('Grammar & Exam Practice — Choose the correct answer', exSet.partF);

      if (exHtml) {
        html += `<div class="pb"></div><h2>PHIẾU BÀI TẬP CHUẨN SÁCH ${esc(book.title.toUpperCase())}</h2>${exHtml}<div class="pb"></div><h2>ĐÁP ÁN & GIẢI THÍCH CHI TIẾT</h2>${keyHtml}`;
      }
    } else {
    // Tự sinh thêm bài tập từ vựng (điền nghĩa / chọn từ đúng) để phiếu bài tập phong phú
    const allVocab = selected.flatMap(u => u.vocab || []);
    const vocabEx = allVocab.slice(0, 12).map((v, idx) => {
      const distractors = allVocab.filter(x => x.en !== v.en).sort(() => Math.random() - 0.5).slice(0, 3);
      if (distractors.length < 3) return null;
      const opts = [v, ...distractors].sort(() => Math.random() - 0.5);
      const ans = opts.indexOf(v);
      return {
        unit: 'Từ vựng',
        q: idx % 2 === 0 ? `Chọn nghĩa đúng của từ "${v.en}" ${v.ipa || ''}:` : `Từ tiếng Anh nào có nghĩa là "${v.vi}"?`,
        o: opts.map(x => idx % 2 === 0 ? x.vi : x.en),
        a: ans,
        tip: `${v.en} ${v.ipa || ''} = ${v.vi}. Ví dụ: ${v.ex}`
      };
    }).filter(Boolean);

    const combinedEx = [...vocabEx, ...allEx];
    const fillEx = allVocab.filter(v => {
      const re = new RegExp('\\b' + v.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
      return v.ex && re.test(v.ex);
    }).slice(0, 10).map(v => {
      const re = new RegExp('\\b' + v.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
      return { masked: v.ex.replace(re, '______________'), ans: v.en, vi: v.vi, ipa: v.ipa || '' };
    });

    if (fillEx.length || combinedEx.length) {
      const letters = ['A', 'B', 'C', 'D'];
      html += `<div class="pb"></div><h2>PHIẾU BÀI TẬP BỔ TRỢ (${fillEx.length + combinedEx.length} câu)</h2>`;
      if (fillEx.length) {
        html += `<h3>Phần A. Điền từ vựng thích hợp vào chỗ trống (${fillEx.length} câu)</h3>`;
        fillEx.forEach((f, i) => {
          html += `<div class="q"><b>Câu ${i + 1}:</b> ${esc(f.masked)} <i>(${esc(f.vi)})</i></div>`;
        });
      }
      if (combinedEx.length) {
        html += `<h3>Phần B. Trắc nghiệm Từ vựng, Ngữ pháp & Ngữ âm (${combinedEx.length} câu)</h3>`;
        combinedEx.forEach((ex, i) => {
          html += `<div class="q"><b>Câu ${i + 1} (${esc(ex.unit)}):</b> ${esc(ex.q)}<div class="opts">${ex.o.map((opt, k) => `${letters[k]}. ${esc(opt)}`).join(' &nbsp;&nbsp;&nbsp; ')}</div></div>`;
        });
      }

      html += `<div class="pb"></div><h2>ĐÁP ÁN & GIẢI THÍCH CHI TIẾT</h2>`;
      if (fillEx.length) {
        html += `<h3>Đáp án Phần A (Điền từ)</h3><p>${fillEx.map((f, i) => `<b>${i + 1}.</b> ${esc(f.ans)} ${esc(f.ipa)} (${esc(f.vi)})`).join(' &nbsp;·&nbsp; ')}</p>`;
      }
      if (combinedEx.length) {
        html += `<h3>Đáp án Phần B (Trắc nghiệm)</h3><table><thead><tr><th style="width:10%">Câu</th><th style="width:15%">Đáp án</th><th>Giải thích</th></tr></thead><tbody>`;
        combinedEx.forEach((ex, i) => {
          html += `<tr><td><b>Câu ${i + 1}</b></td><td><b>${letters[ex.a]}</b> (${esc(ex.o[ex.a])})</td><td>${esc(ex.tip || '')}</td></tr>`;
        });
        html += `</tbody></table>`;
      }
    }
    }

    const fname = `EngPlay-${book.id}${selected.length === 1 ? '-' + selected[0].unit.replace(/\s+/g, '') : '-TronBo'}`;
    downloadDoc(fname, `${book.title} - ${scopeLabel}`, html);
  };

  /** Xuất chủ đề từ vựng + 10 câu bài tập từ vựng ra file Word */
  EP.exportTopicWord = function (topic) {
    let html = `<h1>CHỦ ĐỀ: ${esc(topic.vi)} (${esc(topic.name)})</h1><p class="sub">${topic.words.length} từ vựng trọng tâm & Phiếu bài tập bổ trợ</p>`;
    html += `<h2>I. Bảng từ vựng</h2><table><thead><tr><th style="width:10%">STT</th><th style="width:35%">Tiếng Anh</th><th>Nghĩa tiếng Việt</th></tr></thead><tbody>`;
    topic.words.forEach((w, i) => {
      html += `<tr><td>${i + 1}</td><td><b>${esc(w.en)}</b></td><td>${esc(w.vi)}</td></tr>`;
    });
    html += `</tbody></table>`;

    const qs = EP.u.sample(topic.words, Math.min(10, topic.words.length)).map((w, i) => {
      const ds = EP.u.distractors(w, topic.words, 3, i % 2 === 0 ? 'vi' : 'en');
      const opts = EP.u.shuffle([w, ...ds]);
      return {
        q: i % 2 === 0 ? `Nghĩa của từ "${w.en}" là gì?` : `Từ tiếng Anh nào có nghĩa "${w.vi}"?`,
        o: opts.map(x => i % 2 === 0 ? x.vi : x.en),
        a: opts.indexOf(w),
        tip: `${w.en} = ${w.vi}`
      };
    });
    const letters = ['A', 'B', 'C', 'D'];
    html += `<div class="pb"></div><h2>II. Phiếu bài tập từ vựng (${qs.length} câu)</h2>`;
    qs.forEach((ex, i) => {
      html += `<div class="q"><b>Câu ${i + 1}:</b> ${esc(ex.q)}<div class="opts">${ex.o.map((opt, k) => `${letters[k]}. ${esc(opt)}`).join(' &nbsp;&nbsp;&nbsp; ')}</div></div>`;
    });
    html += `<h2>III. Đáp án</h2><p>${qs.map((ex, i) => `<b>${i + 1}.${letters[ex.a]}</b> (${esc(ex.o[ex.a])})`).join(' · ')}</p>`;
    downloadDoc(`EngPlay-Topic-${topic.id}`, `Từ vựng ${topic.vi}`, html);
  };
})();
