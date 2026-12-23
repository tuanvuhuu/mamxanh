/* Phiếu học tập – Chủ đề "Nước và hiện tượng tự nhiên". Dữ liệu cho bộ sinh phiếu phieu-su-kien-ve.js; xem cách thêm chủ đề ở đầu file đó. */
(function(){
  var V = PSK.ve;
  function f(n){ return Math.round(n * 10) / 10; }
  function cloud(cx, cy, w){ var q = w / 80; function P(x, y){ return f(cx + x * q) + ',' + f(cy + y * q); }
    return 'M' + P(-26, 16) + ' C' + P(-42, 16) + ' ' + P(-44, -4) + ' ' + P(-30, -8) + ' C' + P(-30, -24) + ' ' + P(-10, -30) + ' ' + P(-2, -18) + ' C' + P(4, -32) + ' ' + P(28, -30) + ' ' + P(28, -12) + ' C' + P(44, -12) + ' ' + P(46, 12) + ' ' + P(30, 16) + 'Z'; }
  function drop(x, y, s){ function P(u, v){ return f(x + u * s) + ',' + f(y + v * s); }
    return 'M' + P(0, -10) + ' C' + P(3, -4) + ' ' + P(6, -1) + ' ' + P(6, 3) + ' C' + P(6, 7) + ' ' + P(3, 9) + ' ' + P(0, 9) + ' C' + P(-3, 9) + ' ' + P(-6, 7) + ' ' + P(-6, 3) + ' C' + P(-6, -1) + ' ' + P(-3, -4) + ' ' + P(0, -10) + 'Z'; }
  function flower(x, y){ return [{ l: 'M' + x + ',' + (y + 4) + ' L' + x + ',' + (y + 12) + ' M' + x + ',' + (y + 9) + ' Q' + (x + 4) + ',' + (y + 6) + ' ' + (x + 6) + ',' + (y + 7) }, { d: 'M' + (x - 5) + ',' + y + ' a5,5 0 1,0 10,0 a5,5 0 1,0 -10,0Z', n: 1, at: [[x, y, 3.6]] }]; }
  /* Tranh tô màu theo số: cầu vồng sau mưa */
  var bands = [72, 63, 54, 45, 36, 27].map(function(R, i){
    var r = R - 9, m = R - 4.5;
    return { d: 'M' + (95 - R) + ',150 A' + R + ',' + R + ' 0 0,1 ' + (95 + R) + ',150 L' + (95 + r) + ',150 A' + r + ',' + r + ' 0 0,0 ' + (95 - r) + ',150Z', n: i + 1,
      at: [[95, 150 - m, 4.2], [f(95 + m * .77), f(150 - m * .64), 3.8]] };
  });
  V.pics.nh_cauVong = [
    { d: 'M21,70 a11,11 0 1,0 22,0 a11,11 0 1,0 -22,0Z', n: 3, at: [[32, 70]] },
    { l: 'M32,54 L32,51 M32,86 L32,89 M16,70 L13,70 M48,70 L51,70 M20.7,58.7 L18.6,56.6 M43.3,58.7 L45.4,56.6 M20.7,81.3 L18.6,83.4 M43.3,81.3 L45.4,83.4' },
    { d: drop(146, 62, 1.1), n: 5, at: [[146, 65, 3.6]] },
    { d: drop(166, 76, 1.1), n: 5, at: [[166, 79, 3.6]] }
  ].concat(bands, [
    { d: cloud(50, 152, 64) },
    { d: cloud(140, 152, 64) },
    { d: 'M15,206 L15,178 Q55,168 95,176 T175,172 L175,206Z', n: 4, at: [[30, 197], [160, 195]] },
    { d: 'M80,194 a15,4.5 0 1,0 30,0 a15,4.5 0 1,0 -30,0Z', n: 5, at: [[95, 194, 3.8]] }
  ], flower(58, 184), flower(132, 182));

  V.add({
    id: 'nuoc-hien-tuong', group: 'chu-de', name: 'Nước và hiện tượng tự nhiên',
    color: { main: '#3FA7D6', soft: '#EEF8FD', accent: '#FFC531', title: '#1F7FB0', wall: '#3593C4' },
    corner: ['nh_giotNuoc', 'nh_cauVong'],
    sheets: [
      { type: 'tonet', id: 'may-di-choi', name: 'Mây con đi chơi', tag: 'Tô nét · 3–4 tuổi',
        title: 'Mây con đi chơi', sub: 'Bé tô theo nét chấm để đưa mây con đến với bạn',
        rows: [['nh_may', 'thang', 'nh_matTroi'], ['nh_may', 'song', 'nh_cauVong'], ['nh_may', 'rang', 'nh_dieu'], ['nh_may', 'cau', 'nh_o'], ['nh_may', 'vong', 'nh_giotNuoc']],
        guide: 'Bé đặt bút ở chấm đỏ, tô theo nét chấm từ trái sang phải, không nhấc bút. Bé nhỏ có thể dùng ngón tay đi theo nét trước khi tô bằng bút.',
        steps: ['Đặt bút ở chấm đỏ', 'Tô từ trái sang phải', 'Tô màu các hình'] },
      { type: 'bong', id: 'hinh-va-bong', name: 'Hình và bóng', tag: 'Nối hình với bóng',
        title: 'Hình và bóng', sub: 'Bé nối mỗi hình với chiếc bóng giống hệt nó',
        items: ['nh_matTroi', 'nh_o', 'nh_ung', 'nh_dieu', 'nh_ech'],
        guide: 'Cô gợi ý bé nhìn đặc điểm nổi bật của bóng như tia nắng mặt trời, cán ô cong, đuôi diều, rồi kẻ đường nối hai chấm.',
        steps: ['Quan sát hình', 'Tìm bóng giống hình', 'Nối hai chấm'] },
      { type: 'tonho', id: 'to-nhat-nho-nhat', name: 'To nhất, nhỏ nhất', tag: 'So sánh to – nhỏ',
        title: 'To nhất, nhỏ nhất', sub: 'Bé khoanh tròn hình to nhất, gạch chân hình nhỏ nhất',
        rows: ['nh_o', 'nh_giotNuoc', 'nh_may', 'nh_ung'],
        guide: 'Cô cho bé so sánh từng hàng và nói: hình này to nhất, hình này nhỏ nhất. Sau đó bé khoanh tròn hình to nhất và gạch chân hình nhỏ nhất.',
        steps: ['So sánh cả hàng', 'Khoanh hình to nhất', 'Gạch chân hình nhỏ nhất'] },
      { type: 'dem', id: 'dem-mua-nang', name: 'Đếm cùng giọt mưa', tag: 'Đếm số 1–6',
        title: 'Đếm cùng giọt mưa', sub: 'Bé đếm số hình trong mỗi hàng rồi khoanh tròn số đúng',
        rows: [['nh_giotNuoc', 5], ['nh_o', 3], ['nh_may', 4], ['nh_ech', 6]],
        guide: 'Cô cho bé gọi tên từng hình (giọt nước, chiếc ô, đám mây, chú ếch), chỉ tay đếm từng hình rồi khoanh tròn số đúng.',
        steps: ['Gọi tên hình', 'Chỉ tay đếm', 'Khoanh tròn số đúng'] },
      { type: 'phanloai', id: 'troi-mua-troi-nang', name: 'Trời mưa hay trời nắng?', tag: 'Phân loại',
        title: 'Trời mưa hay trời nắng?', sub: 'Bé nối mỗi đồ dùng với thời tiết phù hợp',
        items: [['nh_o', 0], ['nh_ung', 0], ['nh_aoMua', 0], ['nh_mu', 1], ['nh_kinh', 1], ['nh_kem', 1]],
        targets: [{ ic: 'nh_mua', size: 54, label: 'Trời mưa' }, { ic: 'nh_matTroi', size: 54, label: 'Trời nắng' }],
        guide: 'Cô hỏi bé: “Trời mưa bé cần mang gì? Trời nắng bé cần gì?”. Bé gọi tên từng đồ dùng rồi nối với trời mưa hoặc trời nắng.',
        steps: ['Gọi tên đồ dùng', 'Nghĩ xem dùng khi nào', 'Nối với thời tiết'] },
      { type: 'quyluat', id: 'quy-luat', name: 'Hình nào tiếp theo?', tag: 'Quy luật',
        title: 'Hình nào tiếp theo?', sub: 'Bé tìm quy luật rồi khoanh tròn hình đúng ở bên phải',
        rows: [
          { seq: ['nh_matTroi', 'nh_may', 'nh_matTroi', 'nh_may', 'nh_matTroi'], ans: 'nh_may', alt: 'nh_o' },
          { seq: ['nh_giotNuoc', 'nh_giotNuoc', 'nh_o', 'nh_giotNuoc', 'nh_giotNuoc'], ans: 'nh_o', alt: 'nh_ung' },
          { seq: ['nh_mua', 'nh_o', 'nh_ung', 'nh_mua', 'nh_o'], ans: 'nh_ung', alt: 'nh_matTroi' },
          { seq: ['nh_cauVong', 'nh_dieu', 'nh_dieu', 'nh_cauVong', 'nh_dieu'], ans: 'nh_dieu', alt: 'nh_cauVong' },
          { seq: ['nh_ech', 'nh_giotNuoc', 'nh_ech', 'nh_giotNuoc', 'nh_ech'], ans: 'nh_giotNuoc', alt: 'nh_may' }],
        guide: 'Cô cùng bé đọc to tên các hình theo hàng (mặt trời, đám mây, mặt trời…) để bé nghe ra quy luật, rồi khoanh hình phù hợp vào ô dấu hỏi.',
        steps: ['Đọc to tên hình', 'Tìm quy luật', 'Khoanh hình đúng'] },
      { type: 'tomau', id: 'to-mau-cau-vong', name: 'Tô màu cầu vồng', tag: 'Tô màu theo số',
        title: 'Cầu vồng sau mưa', sub: 'Bé tô màu theo số, mỗi số là một màu ở bảng phía dưới',
        pic: 'nh_cauVong',
        legend: [[1, '#F25C54', 'đỏ'], [2, '#FF9F1C', 'cam'], [3, '#FFD23F', 'vàng'], [4, '#6CC551', 'xanh lá'], [5, '#4FA8E8', 'xanh dương'], [6, '#9B6FD8', 'tím']],
        guide: 'Cô kể cho bé nghe: sau cơn mưa, khi mặt trời ló ra, cầu vồng xuất hiện. Bé đọc số, tìm màu ở bảng rồi tô kín. Hai đám mây không có số, bé để trắng.',
        steps: ['Đọc số trong hình', 'Tìm màu ở bảng', 'Tô kín, không lem'] },
      { type: 'me', id: 'ech-tim-o', name: 'Ếch con tìm ô', tag: 'Mê cung · 4–5 tuổi',
        title: 'Ếch con tìm ô', sub: 'Trời sắp mưa, bé giúp ếch con tìm đường đến chiếc ô',
        from: 'nh_ech', to: 'nh_o', cols: 8, rows: 10,
        guide: 'Bé dùng ngón tay dò đường trước, sau đó mới vẽ bằng bút chì theo lối trắng, không vẽ xuyên qua tường. Cô hỏi bé: “Trước khi mưa, bầu trời trông thế nào?”.',
        steps: ['Dò đường bằng ngón tay', 'Vẽ bằng bút chì', 'Tô màu ếch con'] },
      { type: 'khac', id: 'tim-diem-khac', name: 'Tìm điểm khác nhau', tag: 'Quan sát · 5–6 tuổi',
        title: 'Tìm điểm khác nhau', sub: 'Hai bức tranh ngày nắng đẹp có 5 điểm khác nhau',
        bg: 'rung',
        items: [['nh_cauVong', 34, 40, 44], ['nh_dieu', 104, 24, 18], ['nh_ech', 70, 68, 18], ['nh_o', 132, 60, 22], ['nh_ung', 154, 72, 11], ['nh_giotNuoc', 18, 72, 10], ['nh_ung', 104, 73, 10]],
        diffs: [{ i: 1, op: 'bo' }, { i: 2, op: 'co', s: 12 }, { i: 6, op: 'doi', ic: 'nh_giotNuoc' }, { i: 3, op: 'co', s: 15 }, { op: 'them', it: ['nh_may', 128, 14, 15] }],
        guide: 'Cô cho bé so sánh từng góc của hai bức tranh, tìm được điểm nào thì khoanh ở tranh dưới và tô một ô tròn. Đáp án: diều, ếch, ô, ủng, đám mây.',
        steps: ['So sánh từng góc tranh', 'Khoanh điểm khác', 'Tô ô tròn'] },
      { type: 'tochu', id: 'to-chu-thoi-tiet', name: 'Tô chữ ngày mưa', tag: 'Tô chữ · 5–6 tuổi',
        title: 'Tô chữ ngày mưa', sub: 'Bé đọc to rồi tô theo nét chấm tên những hình quen thuộc',
        rows: [['nh_mua', 'mưa'], ['nh_may', 'mây'], ['nh_giotNuoc', 'nước'], ['nh_o', 'ô'], ['nh_ung', 'ủng']],
        guide: 'Dành cho bé 5–6 tuổi: cô đọc mẫu, bé đọc theo, cô cầm tay bé tô chữ chấm đầu tiên, sau đó bé tự tô các chữ còn lại theo đúng chiều nét.',
        steps: ['Đọc to tên hình', 'Nhìn chữ mẫu màu xanh', 'Tô theo nét chấm'] }
    ]
  });
})();
