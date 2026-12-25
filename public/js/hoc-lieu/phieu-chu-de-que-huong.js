/* Phiếu học tập – Chủ đề "Quê hương – Đất nước – Bác Hồ". Dữ liệu cho bộ sinh phiếu phieu-su-kien-ve.js; xem cách thêm chủ đề ở đầu file đó.
   Trình bày trang trọng khi nhắc tới Bác Hồ: chỉ dùng biểu tượng (lăng Bác, hoa sen, nhà sàn), không vẽ chân dung Bác.
   Cờ Tổ quốc: nền đỏ, ngôi sao vàng năm cánh ở giữa; không cắt đôi, không làm bóng đen lá cờ. */
(function(){
  var V = PSK.ve;
  function f(n){ return Math.round(n * 10) / 10; }
  function star(cx, cy, R){
    var p = [], i, a, r;
    for (i = 0; i < 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; r = i % 2 ? R * .382 : R; p.push(f(cx + Math.cos(a) * r) + ',' + f(cy + Math.sin(a) * r)); }
    return 'M' + p.join(' L') + 'Z';
  }
  function cloud(cx, cy, w){ var q = w / 80; function P(x, y){ return f(cx + x * q) + ',' + f(cy + y * q); }
    return 'M' + P(-26, 16) + ' C' + P(-42, 16) + ' ' + P(-44, -4) + ' ' + P(-30, -8) + ' C' + P(-30, -24) + ' ' + P(-10, -30) + ' ' + P(-2, -18) + ' C' + P(4, -32) + ' ' + P(28, -30) + ' ' + P(28, -12) + ' C' + P(44, -12) + ' ' + P(46, 12) + ' ' + P(30, 16) + 'Z'; }
  function lotus(x, y){
    return [
      { d: 'M' + (x - 13) + ',' + (y + 7) + ' C' + (x - 9) + ',' + (y + 11) + ' ' + (x + 9) + ',' + (y + 11) + ' ' + (x + 13) + ',' + (y + 7) + 'Z', n: 5 },
      { d: 'M' + x + ',' + (y + 7) + ' C' + (x - 7) + ',' + (y + 7) + ' ' + (x - 12) + ',' + (y + 2) + ' ' + (x - 12) + ',' + (y - 3) + ' C' + (x - 7) + ',' + (y - 2) + ' ' + (x - 2) + ',' + (y + 2) + ' ' + x + ',' + (y + 7) + 'Z', n: 6 },
      { d: 'M' + x + ',' + (y + 7) + ' C' + (x + 7) + ',' + (y + 7) + ' ' + (x + 12) + ',' + (y + 2) + ' ' + (x + 12) + ',' + (y - 3) + ' C' + (x + 7) + ',' + (y - 2) + ' ' + (x + 2) + ',' + (y + 2) + ' ' + x + ',' + (y + 7) + 'Z', n: 6 },
      { d: 'M' + x + ',' + (y + 7) + ' C' + (x - 5) + ',' + (y + 3) + ' ' + (x - 5) + ',' + (y - 4) + ' ' + x + ',' + (y - 10) + ' C' + (x + 5) + ',' + (y - 4) + ' ' + (x + 5) + ',' + (y + 3) + ' ' + x + ',' + (y + 7) + 'Z', n: 6, at: [[x, y - 1, 3.4]] }
    ];
  }
  /* Tranh tô màu theo số: Lăng Bác */
  V.pics.qh_langBac = [
    { d: cloud(44, 66, 34) },
    { d: 'M149,62 a9,9 0 1,0 18,0 a9,9 0 1,0 -18,0Z', n: 2, at: [[158, 62]] },
    { l: 'M158,49 L158,46 M158,75 L158,78 M145,62 L142,62 M171,62 L174,62 M148.8,52.8 L146.7,50.7 M167.2,52.8 L169.3,50.7 M148.8,71.2 L146.7,73.3 M167.2,71.2 L169.3,73.3' },
    { l: 'M95,98 L95,52' },
    { d: 'M95,52 L131,52 L131,76 L95,76Z', n: 1, at: [[100, 57, 3.6], [126, 71.6, 3.6]] },
    { d: star(113, 64.4, 7.2), n: 2, at: [[113, 64.3, 3]] },
    { d: 'M64,98 L126,98 L126,106 L64,106Z', n: 3, at: [[95, 102.3, 3.6]] },
    { d: 'M50,106 L140,106 L140,118 L50,118Z', n: 3, at: [[95, 112.3, 4]] },
    { d: 'M58,118 L132,118 L132,160 L58,160Z', n: 3, at: [[70, 139, 3.6], [120, 139, 3.6]] },
    { l: 'M65,118 L65,160 M75,118 L75,160 M85,118 L85,160 M95,118 L95,160 M105,118 L105,160 M115,118 L115,160 M125,118 L125,160' },
    { d: 'M46,160 L144,160 L144,171 L46,171Z', n: 3, at: [[95, 165.8, 4]] },
    { d: 'M34,171 L156,171 L156,184 L34,184Z', n: 3, at: [[95, 177.8, 4]] },
    { d: 'M27,152 L33,152 L33,184 L27,184Z' },
    { d: 'M157,152 L163,152 L163,184 L157,184Z' },
    { d: 'M30,156 C18,158 12,148 18,140 C12,130 20,120 30,122 C40,120 48,130 42,140 C48,148 42,158 30,156Z', n: 5, at: [[30, 140]] },
    { d: 'M160,156 C148,158 142,148 148,140 C142,130 150,120 160,122 C170,120 178,130 172,140 C178,148 172,158 160,156Z', n: 5, at: [[160, 140]] },
    { d: 'M15,206 L15,190 Q35,186 55,190 T95,190 T135,190 T175,190 L175,206Z', n: 4, at: [[24, 200], [95, 201], [166, 200]] }
  ].concat(lotus(52, 196), lotus(138, 196));

  V.add({
    id: 'que-huong', group: 'chu-de', name: 'Quê hương – Đất nước – Bác Hồ',
    color: { main: '#D8342B', soft: '#FFF5EC', accent: '#E9B10C', title: '#B8231B', wall: '#C9302A', trace: '#C9302A' },
    corner: ['qh_co', 'qh_sen'],
    sheets: [
      { type: 'tonet', id: 'be-ve-que', name: 'Bé về thăm quê', tag: 'Tô nét · 3–4 tuổi',
        title: 'Bé về thăm quê', sub: 'Bé tô theo nét chấm để đưa bạn nhỏ về thăm quê',
        rows: [['tm_banTrai', 'thang', 'qh_nhaSan'], ['tm_banGai', 'song', 'qh_trau'], ['tm_banTrai', 'rang', 'qh_lua'], ['tm_banGai', 'cau', 'qh_tre'], ['tm_banTrai', 'vong', 'qh_sen']],
        guide: 'Bé đặt bút ở chấm đỏ, tô theo nét chấm từ trái sang phải, không nhấc bút. Cô hỏi để bé kể về quê hương mình: “Ở quê bé có những gì?”',
        steps: ['Đặt bút ở chấm đỏ', 'Tô từ trái sang phải', 'Kể về quê hương'] },
      { type: 'bong', id: 'hinh-va-bong', name: 'Hình và bóng', tag: 'Nối hình với bóng',
        title: 'Hình và bóng', sub: 'Bé nối mỗi hình với chiếc bóng giống hệt nó',
        items: ['qh_nonLa', 'qh_trau', 'qh_aoDai', 'qh_chuaMotCot', 'qh_sen'],
        guide: 'Cô gợi ý bé nhìn đặc điểm nổi bật của bóng như sừng trâu, mái chùa Một Cột, tà áo dài, rồi kẻ đường nối hai chấm.',
        steps: ['Quan sát hình', 'Tìm bóng giống hình', 'Nối hai chấm'] },
      { type: 'ghepnua', id: 'ghep-nua-hinh', name: 'Ghép nửa hình', tag: 'Ghép nửa hình',
        title: 'Ghép nửa hình', sub: 'Bé nối nửa trái với nửa phải để được hình đúng',
        items: ['qh_trau', 'qh_sen', 'qh_aoDai', 'qh_chuaMotCot', 'qh_nhaSan'],
        guide: 'Cô cho bé chú ý hình dáng và đường nét của từng nửa như sừng trâu, cánh sen, mái chùa để tìm hai nửa khớp nhau, rồi nối chấm hai bên.',
        steps: ['Quan sát nửa bên trái', 'Tìm nửa còn lại', 'Nối hai chấm'] },
      { type: 'dem', id: 'dem-que-huong', name: 'Đếm hình quê hương', tag: 'Đếm số 1–6',
        title: 'Đếm hình quê hương', sub: 'Bé đếm số hình trong mỗi hàng rồi khoanh tròn số đúng',
        rows: [['qh_co', 4], ['qh_sen', 3], ['qh_nonLa', 5], ['qh_trau', 6]],
        guide: 'Cô cho bé gọi tên từng hình (lá cờ đỏ sao vàng, hoa sen, nón lá, chú trâu), chỉ tay đếm từng hình rồi khoanh tròn số đúng.',
        steps: ['Gọi tên hình', 'Chỉ tay đếm', 'Khoanh tròn số đúng'] },
      { type: 'nhieuit', id: 'nhieu-hon-it-hon', name: 'Bên nào nhiều hơn?', tag: 'Nhiều – ít',
        title: 'Bên nào nhiều hơn?', sub: 'Bé đếm hai nhóm rồi đánh dấu vào ô dưới nhóm nhiều hơn',
        rows: [['qh_sen', 3, 5], ['qh_nonLa', 4, 2], ['qh_co', 6, 4], ['qh_lua', 2, 3]],
        guide: 'Cô cho bé đếm từng nhóm hoặc nối mỗi hình bên trái với một hình bên phải. Nhóm còn thừa hình là nhóm nhiều hơn, bé đánh dấu vào ô bên dưới.',
        steps: ['Đếm hai nhóm', 'So sánh nhiều – ít', 'Đánh dấu nhóm nhiều hơn'] },
      { type: 'quyluat', id: 'quy-luat', name: 'Hình nào tiếp theo?', tag: 'Quy luật',
        title: 'Hình nào tiếp theo?', sub: 'Bé tìm quy luật rồi khoanh tròn hình đúng ở bên phải',
        rows: [
          { seq: ['qh_co', 'qh_sen', 'qh_co', 'qh_sen', 'qh_co'], ans: 'qh_sen', alt: 'qh_nonLa' },
          { seq: ['qh_nonLa', 'qh_nonLa', 'qh_trau', 'qh_nonLa', 'qh_nonLa'], ans: 'qh_trau', alt: 'qh_lua' },
          { seq: ['qh_lua', 'qh_tre', 'qh_sen', 'qh_lua', 'qh_tre'], ans: 'qh_sen', alt: 'qh_lua' },
          { seq: ['qh_aoDai', 'qh_nonLa', 'qh_aoDai', 'qh_nonLa', 'qh_aoDai'], ans: 'qh_nonLa', alt: 'qh_trau' },
          { seq: ['qh_trau', 'qh_lua', 'qh_lua', 'qh_trau', 'qh_lua'], ans: 'qh_lua', alt: 'qh_trau' }],
        guide: 'Cô cùng bé đọc to tên các hình theo hàng (lá cờ, hoa sen, lá cờ…) để bé nghe ra quy luật, rồi khoanh hình phù hợp vào ô dấu hỏi.',
        steps: ['Đọc to tên hình', 'Tìm quy luật', 'Khoanh hình đúng'] },
      { type: 'tomau', id: 'to-mau-lang-bac', name: 'Tô màu Lăng Bác', tag: 'Tô màu theo số',
        title: 'Lăng Bác Hồ kính yêu', sub: 'Bé tô màu theo số, mỗi số là một màu ở bảng phía dưới',
        pic: 'qh_langBac',
        legend: [[1, '#DA251D', 'đỏ'], [2, '#FFD23F', 'vàng'], [3, '#B7BCC4', 'xám'], [4, '#4FA8E8', 'xanh dương'], [5, '#6CC551', 'xanh lá'], [6, '#FF8FB1', 'hồng']],
        guide: 'Cô kể cho bé nghe: Lăng Bác ở Thủ đô Hà Nội, nơi Bác Hồ kính yêu yên nghỉ. Bé tô lá cờ màu đỏ, ngôi sao màu vàng thật cẩn thận. Thân cây và đám mây bé tô tuỳ thích.',
        steps: ['Đọc số trong hình', 'Tìm màu ở bảng', 'Tô kín, không lem'] },
      { type: 'me', id: 'trau-ra-dong', name: 'Trâu con ra đồng', tag: 'Mê cung · 4–5 tuổi',
        title: 'Trâu con ra đồng', sub: 'Bé giúp trâu con tìm đường ra cánh đồng lúa',
        from: 'qh_trau', to: 'qh_lua', cols: 8, rows: 10,
        guide: 'Bé dùng ngón tay dò đường trước, sau đó mới vẽ bằng bút chì theo lối trắng, không vẽ xuyên qua tường. Cô kể bé nghe trâu là bạn của nhà nông.',
        steps: ['Dò đường bằng ngón tay', 'Vẽ bằng bút chì', 'Tô màu trâu con'] },
      { type: 'khac', id: 'tim-diem-khac', name: 'Tìm điểm khác nhau', tag: 'Quan sát · 5–6 tuổi',
        title: 'Tìm điểm khác nhau', sub: 'Hai bức tranh làng quê có 5 điểm khác nhau',
        bg: 'rung',
        items: [['qh_tre', 22, 40, 44], ['qh_nhaSan', 126, 42, 38], ['qh_trau', 66, 64, 22], ['qh_lua', 96, 66, 16], ['qh_nonLa', 40, 73, 11], ['qh_sen', 157, 72, 11], ['qh_lua', 110, 68, 12]],
        diffs: [{ i: 4, op: 'bo' }, { i: 2, op: 'co', s: 15 }, { i: 6, op: 'doi', ic: 'qh_sen' }, { i: 1, op: 'co', s: 30 }, { op: 'them', it: ['nh_dieu', 80, 26, 14] }],
        guide: 'Cô cho bé so sánh từng góc của hai bức tranh, tìm được điểm nào thì khoanh ở tranh dưới và tô một ô tròn. Đáp án: nón lá, trâu, bó lúa, nhà sàn, cánh diều.',
        steps: ['So sánh từng góc tranh', 'Khoanh điểm khác', 'Tô ô tròn'] },
      { type: 'tochu', id: 'to-chu-que-huong', name: 'Tô chữ quê hương', tag: 'Tô chữ · 5–6 tuổi',
        title: 'Tô chữ quê hương', sub: 'Bé đọc to rồi tô theo nét chấm tên những hình quen thuộc',
        rows: [['qh_co', 'cờ'], ['qh_sen', 'sen'], ['qh_lua', 'lúa'], ['qh_tre', 'tre'], ['qh_nonLa', 'nón']],
        guide: 'Dành cho bé 5–6 tuổi: cô đọc mẫu, bé đọc theo, cô cầm tay bé tô chữ chấm đầu tiên, sau đó bé tự tô các chữ còn lại theo đúng chiều nét.',
        steps: ['Đọc to tên hình', 'Nhìn chữ mẫu màu đỏ', 'Tô theo nét chấm'] }
    ]
  });
})();
