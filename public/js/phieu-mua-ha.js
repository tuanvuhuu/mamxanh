/* Phiếu học tập – Mùa hạ. Dữ liệu cho bộ sinh phiếu phieu-su-kien-ve.js; xem cách thêm chủ đề ở đầu file đó. */
(function(){
  var V = PSK.ve;
  function tron(cx, cy, r){ return 'M' + (cx - r) + ',' + cy + ' a' + r + ',' + r + ' 0 1,0 ' + 2 * r + ',0 a' + r + ',' + r + ' 0 1,0 ' + -2 * r + ',0Z'; }
  function sao(cx, cy, ri, rc){
    var d = '', i;
    function P(r, a){ a = a * Math.PI / 180; return (cx + Math.cos(a) * r).toFixed(1) + ',' + (cy + Math.sin(a) * r).toFixed(1); }
    d = 'M' + P(ri, -126);
    for (i = 0; i < 5; i++) { var t = -90 + i * 72; d += ' Q' + P(rc, t) + ' ' + P(ri, t + 36); }
    return d + 'Z';
  }
  V.pics.mh_baiBien = [
    { d: tron(155, 66, 13), n: 2, at: [[155, 66]] },
    { l: 'M155,46 L155,42 M170,51 L173,48 M175,66 L172,66 M140,51 L137,48 M170,81 L173,84 M140,81 L137,84' },
    { d: 'M98,72 C90,72 90,62 98,61 C98,53 108,50 112,55 C116,48 128,50 128,58 C134,58 135,72 128,72Z' },
    { l: 'M24,62 q4,-4 8,0 q4,-4 8,0 M40,54 q3,-3 6,0 q3,-3 6,0' },
    { d: 'M15,118 Q25,112 35,118 T55,118 T75,118 T95,118 T115,118 T135,118 T155,118 T175,118 L175,152 L15,152Z', n: 3, at: [[30, 136], [102, 134]] },
    { l: 'M76,128 q4,-3 8,0 q4,-3 8,0 M112,128 q4,-3 8,0 M24,127 q4,-3 8,0' },
    { d: 'M15,206 L15,150 Q95,140 175,150 L175,206Z', n: 2, at: [[82, 196], [155, 196]] },
    { l: 'M150,132 L150,100' },
    { d: 'M151,103 L151,129 L166,129Z' },
    { d: 'M132,131 L168,131 L162,140 L138,140Z', n: 1, at: [[150, 135.5, 3.6]] },
    { d: 'M22,104 C26,84 44,74 60,74 C76,74 94,84 98,104 C92,100 86,100 80,104 C74,100 66,100 60,104 C54,100 46,100 40,104 C34,100 28,100 22,104Z', n: 1, at: [[36, 96], [84, 96]] },
    { d: 'M52,75.5 C49,84 48,94 48,102 C52,100 56,100 60,104 C64,100 68,100 72,102 C72,94 71,84 68,75.5 C63,74 57,74 52,75.5Z', n: 2, at: [[60, 90]] },
    { d: 'M58,104 L62,104 L62,178 L58,178Z' },
    { d: tron(60, 72, 2.6) },
    { l: 'M106,166 C106,152 130,152 130,166' },
    { d: 'M105,166 L131,166 L127,190 L109,190Z', n: 5, at: [[118, 178]] },
    { d: sao(38, 184, 5, 18), n: 4, at: [[38, 184, 3.8]] }
  ];

  V.add({
    id: 'ha', group: 'mua', name: 'Mùa hạ',
    color: { main: '#22A6C8', soft: '#EAF8FC', accent: '#FFB547', title: '#0E7FA3' },
    corner: ['mh_matTroi', 'mh_duaHau'],
    sheets: [
      { type: 'dem', id: 'dem-qua-mua-he', name: 'Đếm quà mùa hè', tag: 'Đếm số 1–6',
        title: 'Đếm quà mùa hè', sub: 'Bé đếm số hình trong mỗi hàng rồi khoanh tròn số đúng',
        rows: [['mh_kem', 3], ['mh_duaHau', 5], ['mh_saoBien', 4], ['mh_vo', 6]],
        guide: 'Cô cho bé gọi tên từng hình (que kem, miếng dưa hấu, sao biển, vỏ sò), chỉ tay đếm từng hình rồi khoanh tròn số đúng.',
        steps: ['Gọi tên hình', 'Chỉ tay đếm', 'Khoanh tròn số đúng'] },
      { type: 'bong', id: 'hinh-va-bong', name: 'Hình và bóng mùa hè', tag: 'Nối hình với bóng',
        title: 'Hình và bóng mùa hè', sub: 'Bé nối mỗi hình với chiếc bóng giống hệt nó',
        items: ['mh_kem', 'mh_cua', 'mh_quat', 'mh_veSau', 'mh_saoBien'],
        guide: 'Cô gợi ý bé nhìn đặc điểm nổi bật của bóng như đôi càng cua, cánh ve sầu, năm cánh sao biển, rồi kẻ đường nối hai chấm.',
        steps: ['Quan sát hình', 'Tìm bóng giống hình', 'Nối hai chấm'] },
      { type: 'tonho', id: 'to-nhat-nho-nhat', name: 'To nhất, nhỏ nhất', tag: 'So sánh to – nhỏ',
        title: 'To nhất, nhỏ nhất', sub: 'Bé khoanh tròn hình to nhất, gạch chân hình nhỏ nhất',
        rows: ['mh_duaHau', 'mh_kem', 'mh_phao', 'mh_vo'],
        guide: 'Cô cho bé so sánh từng hàng và nói: hình này to nhất, hình này nhỏ nhất. Sau đó bé khoanh tròn hình to nhất và gạch chân hình nhỏ nhất.',
        steps: ['So sánh cả hàng', 'Khoanh hình to nhất', 'Gạch chân hình nhỏ nhất'] },
      { type: 'tonet', id: 've-sau-va-cua-con', name: 'Ve sầu và cua con', tag: 'Tô nét',
        title: 'Ve sầu và cua con', sub: 'Bé tô theo nét chấm đưa ve sầu đến hoa phượng, cua con đến xô cát',
        rows: [['mh_veSau', 'thang', 'mh_hoaPhuong'], ['mh_cua', 'song', 'mh_xo'], ['mh_veSau', 'rang', 'mh_hoaPhuong'], ['mh_cua', 'cau', 'mh_xo'], ['mh_veSau', 'vong', 'mh_hoaPhuong']],
        guide: 'Bé đặt bút ở chấm đỏ, tô theo nét chấm từ trái sang phải, không nhấc bút. Bé nhỏ có thể dùng ngón tay đi theo nét trước khi tô bằng bút.',
        steps: ['Đặt bút ở chấm đỏ', 'Tô từ trái sang phải', 'Tô màu ve sầu, cua con'] },
      { type: 'phanloai', id: 'mua-he-hay-mua-dong', name: 'Mùa hè hay mùa đông?', tag: 'Phân loại',
        title: 'Mùa hè hay mùa đông?', sub: 'Bé nối đồ dùng mùa hè với mặt trời, mùa đông với người tuyết',
        items: [['mh_kem', 0], ['mh_quat', 0], ['mh_muRong', 0], ['md_muLen', 1], ['md_gangTay', 1], ['md_aoAm', 1]],
        targets: [{ ic: 'mh_matTroi', size: 54, label: 'Mùa hè' }, { ic: 'md_nguoiTuyet', size: 54, label: 'Mùa đông' }],
        guide: 'Cô hỏi bé: “Trời nóng bé cần gì, trời lạnh bé cần gì?” Bé gọi tên từng đồ dùng rồi nối với mùa hè hoặc mùa đông cho phù hợp.',
        steps: ['Gọi tên đồ dùng', 'Nghĩ: nóng hay lạnh?', 'Nối với mùa phù hợp'] },
      { type: 'tomau', id: 'to-mau-bai-bien', name: 'Tô màu bãi biển', tag: 'Tô màu theo số',
        title: 'Tô màu bãi biển', sub: 'Bé tô màu theo số, mỗi số là một màu ở bảng phía dưới',
        pic: 'mh_baiBien',
        legend: [[1, '#F25C54', 'đỏ'], [2, '#FFD23F', 'vàng'], [3, '#4FA8E8', 'xanh dương'], [4, '#FF9F1C', 'cam'], [5, '#FF8FB1', 'hồng']],
        guide: 'Cô cho bé đọc số trong từng phần, tìm màu ở bảng bên dưới rồi tô. Cánh buồm, đám mây và cán ô không có số, bé để trắng hoặc tô màu tuỳ thích.',
        steps: ['Đọc số trong hình', 'Tìm màu ở bảng', 'Tô kín, không lem'] },
      { type: 'quyluat', id: 'quy-luat', name: 'Quy luật mùa hè', tag: 'Quy luật',
        title: 'Quy luật mùa hè', sub: 'Bé tìm quy luật rồi khoanh tròn hình đúng ở bên phải',
        rows: [
          { seq: ['mh_kem', 'mh_duaHau', 'mh_kem', 'mh_duaHau', 'mh_kem'], ans: 'mh_duaHau', alt: 'mh_vo' },
          { seq: ['mh_saoBien', 'mh_saoBien', 'mh_vo', 'mh_saoBien', 'mh_saoBien'], ans: 'mh_vo', alt: 'mh_saoBien' },
          { seq: ['mh_matTroi', 'mh_quat', 'mh_hoaPhuong', 'mh_matTroi', 'mh_quat'], ans: 'mh_hoaPhuong', alt: 'mh_matTroi' },
          { seq: ['mh_phao', 'mh_xo', 'mh_xo', 'mh_phao', 'mh_xo'], ans: 'mh_xo', alt: 'mh_phao' },
          { seq: ['mh_cua', 'mh_veSau', 'mh_cua', 'mh_veSau', 'mh_cua'], ans: 'mh_veSau', alt: 'mh_kem' }],
        guide: 'Cô cùng bé đọc to tên các hình theo hàng (que kem, dưa hấu, que kem…) để bé nghe ra quy luật, rồi khoanh hình phù hợp vào ô dấu hỏi.',
        steps: ['Đọc to tên hình', 'Tìm quy luật', 'Khoanh hình đúng'] },
      { type: 'me', id: 'cua-con-ra-bien', name: 'Cua con ra biển', tag: 'Mê cung',
        title: 'Cua con ra biển', sub: 'Bé giúp cua con tìm đường đến chiếc xô đồ chơi trên bãi cát',
        from: 'mh_cua', to: 'mh_xo', cols: 8, rows: 10,
        guide: 'Cô kể: “Cua con muốn ra bãi cát chơi với chiếc xô.” Bé dùng ngón tay dò đường trước, sau đó mới vẽ bằng bút chì theo lối trắng, không vẽ xuyên qua tường.',
        steps: ['Dò đường bằng ngón tay', 'Vẽ bằng bút chì', 'Tô màu cua con'] },
      { type: 'khac', id: 'tim-diem-khac', name: 'Tìm điểm khác nhau', tag: 'Quan sát',
        title: 'Tìm điểm khác nhau', sub: 'Hai bức tranh sân chơi mùa hè có 5 điểm khác nhau',
        bg: 'rung',
        items: [['mh_cayPhuong', 28, 38, 44], ['mh_cayPhuong', 140, 40, 40], ['mh_kem', 66, 66, 14], ['mh_phao', 92, 68, 14], ['mh_xo', 116, 70, 12], ['mh_duaHau', 160, 72, 12], ['mh_hoaPhuong', 138, 72, 10], ['mh_muRong', 44, 73, 13]],
        diffs: [{ i: 6, op: 'bo' }, { i: 2, op: 'doi', ic: 'mh_saoBien' }, { i: 4, op: 'co', s: 8 }, { op: 'them', it: ['mh_veSau', 92, 22, 10] }, { i: 7, op: 'doi', ic: 'mh_vo' }],
        guide: 'Cô cho bé so sánh từng góc của hai bức tranh, tìm được điểm nào thì khoanh ở tranh dưới và tô một ô tròn.',
        steps: ['So sánh từng góc tranh', 'Khoanh điểm khác', 'Tô ô tròn'] },
      { type: 'ghepnua', id: 'ghep-nua-hinh', name: 'Ghép nửa hình', tag: 'Ghép nửa hình',
        title: 'Ghép nửa hình', sub: 'Bé nối nửa trái với nửa phải để được hình đúng',
        items: ['mh_duaHau', 'mh_kem', 'mh_cua', 'mh_quat', 'mh_saoBien'],
        guide: 'Cô cho bé chú ý màu sắc và hình dáng của từng nửa để tìm hai nửa khớp nhau, rồi nối chấm bên trái với chấm bên phải.',
        steps: ['Quan sát nửa bên trái', 'Tìm nửa còn lại', 'Nối hai chấm'] }
    ]
  });
})();
