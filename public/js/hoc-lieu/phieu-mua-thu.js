/* Phiếu học tập – Mùa thu (bộ mẫu). Dữ liệu cho bộ sinh phiếu phieu-su-kien-ve.js; xem cách thêm chủ đề ở đầu file đó. */
(function(){
  var V = PSK.ve;
  var falls = [[28, 66, -30], [160, 60, 25], [165, 104, -15]].map(function(p){
    var r = p[2] * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    function pt(x, y){ return (p[0] + x * c - y * s).toFixed(1) + ',' + (p[1] + x * s + y * c).toFixed(1); }
    return [{ d: 'M' + pt(0, -9) + ' C' + pt(7, -5) + ' ' + pt(8, 4) + ' ' + pt(0, 9) + ' C' + pt(-8, 4) + ' ' + pt(-7, -5) + ' ' + pt(0, -9) + 'Z', n: 6, at: [[p[0], p[1], 4]] }, { l: 'M' + pt(0, 9) + ' L' + pt(0, 12) }];
  });
  V.pics.namThu = [
    { d: 'M104,58 C99,58 97,52 103,50 C103,44 111,42 114,47 C117,41 127,42 127,49 C133,49 134,58 127,58Z' }
  ].concat(falls[0], falls[1], falls[2], [
    { d: 'M56,134 C52,160 52,180 56,196 L134,196 C138,180 138,160 134,134Z', n: 2, at: [[95, 150], [66, 186], [124, 186]] },
    { d: 'M28,132 C28,88 60,66 95,66 C130,66 162,88 162,132 C132,142 58,142 28,132Z', n: 1, at: [[95, 106], [52, 122], [138, 122]] },
    { d: 'M64,92 a8,6 0 1,0 16,0 a8,6 0 1,0 -16,0Z' },
    { d: 'M104,84 a7,5 0 1,0 14,0 a7,5 0 1,0 -14,0Z' },
    { d: 'M121,108 a9,7 0 1,0 18,0 a9,7 0 1,0 -18,0Z' },
    { d: 'M40,112 a6,5 0 1,0 12,0 a6,5 0 1,0 -12,0Z' },
    { d: 'M78,118 a6,4.5 0 1,0 12,0 a6,4.5 0 1,0 -12,0Z' },
    { d: 'M83,196 L83,170 Q95,157 107,170 L107,196Z', n: 3, at: [[95, 183]] },
    { d: 'M62,163 a8,8 0 1,0 16,0 a8,8 0 1,0 -16,0Z', n: 4, at: [[70, 163, 4.2]] },
    { d: 'M112,163 a8,8 0 1,0 16,0 a8,8 0 1,0 -16,0Z', n: 4, at: [[120, 163, 4.2]] },
    { d: 'M15,206 L15,194 Q55,187 95,193 T175,190 L175,206Z', n: 5, at: [[40, 201], [95, 201]] },
    { d: 'M151,186 L151,196 L163,196 L163,186Z', n: 2, at: [[157, 192.5, 3.8]] },
    { d: 'M142,187 C142,175 150,168 157,168 C164,168 172,175 172,187 C162,190 152,190 142,187Z', n: 1, at: [[157, 180]] },
    { d: 'M23,186 C23,196 28,201 31,202 C34,201 39,196 39,186Z', n: 6, at: [[31, 194, 3.8]] },
    { d: 'M20,186 C20,179 25,176 31,176 C37,176 42,179 42,186 C36,188 26,188 20,186Z', n: 3, at: [[31, 182.5, 3.8]] }
  ]);

  V.add({
    id: 'thu', group: 'mua', name: 'Mùa thu',
    color: { main: '#E8892B', soft: '#FFF5E6', accent: '#8BB443', title: '#C2611A', wall: '#D9772A' },
    corner: ['laPhong', 'quaSoi'],
    sheets: [
      { type: 'dem', id: 'dem-qua-mua-thu', name: 'Đếm quà mùa thu', tag: 'Đếm số 1–6',
        title: 'Đếm quà mùa thu', sub: 'Bé đếm số hình trong mỗi hàng rồi khoanh tròn số đúng',
        rows: [['laPhong', 4], ['quaSoi', 3], ['nam', 5], ['quaHong', 6]],
        guide: 'Cô cho bé gọi tên từng loại quà mùa thu (lá phong, quả sồi, nấm, quả hồng), chỉ tay đếm từng hình rồi khoanh số đúng.',
        steps: ['Gọi tên hình', 'Chỉ tay đếm', 'Khoanh tròn số đúng'] },
      { type: 'bong', id: 'hinh-va-bong', name: 'Hình và bóng mùa thu', tag: 'Nối hình với bóng',
        title: 'Hình và bóng mùa thu', sub: 'Bé nối mỗi hình với chiếc bóng giống hệt nó',
        items: ['laPhong', 'nhim', 'biNgo', 'nam', 'quaSoi'],
        guide: 'Cô gợi ý bé nhìn đặc điểm nổi bật của bóng như gai nhím, cuống bí ngô, mũ quả sồi, rồi kẻ đường nối hai chấm.',
        steps: ['Quan sát hình', 'Tìm bóng giống hình', 'Nối hai chấm'] },
      { type: 'tonho', id: 'to-nhat-nho-nhat', name: 'To nhất, nhỏ nhất', tag: 'So sánh to – nhỏ',
        title: 'To nhất, nhỏ nhất', sub: 'Bé khoanh tròn hình to nhất, gạch chân hình nhỏ nhất',
        rows: ['biNgo', 'laVang', 'quaSoi', 'nam'],
        guide: 'Cô cho bé so sánh từng hàng và nói: hình này to nhất, hình này nhỏ nhất. Sau đó bé khoanh tròn hình to nhất và gạch chân hình nhỏ nhất.',
        steps: ['So sánh cả hàng', 'Khoanh hình to nhất', 'Gạch chân hình nhỏ nhất'] },
      { type: 'tonet', id: 'la-roi-ve-gio', name: 'Lá rơi về giỏ', tag: 'Tô nét',
        title: 'Lá rơi về giỏ', sub: 'Bé tô theo nét chấm để đưa chiếc lá về giỏ',
        rows: [['laPhong', 'thang', 'gio'], ['laVang', 'song', 'gio'], ['laPhong', 'rang', 'gio'], ['laVang', 'cau', 'gio'], ['laPhong', 'vong', 'gio']],
        guide: 'Bé đặt bút ở chấm đỏ, tô theo nét chấm từ trái sang phải, không nhấc bút. Bé nhỏ có thể dùng ngón tay đi theo nét trước khi tô bằng bút.',
        steps: ['Đặt bút ở chấm đỏ', 'Tô từ trái sang phải', 'Tô màu chiếc lá'] },
      { type: 'nhieuit', id: 'nhieu-hon-it-hon', name: 'Bên nào nhiều hơn?', tag: 'Nhiều – ít',
        title: 'Bên nào nhiều hơn?', sub: 'Bé đếm hai nhóm rồi đánh dấu vào ô dưới nhóm nhiều hơn',
        rows: [['quaSoi', 3, 5], ['laPhong', 4, 2], ['nam', 6, 4], ['quaHong', 2, 3]],
        guide: 'Cô cho bé đếm từng nhóm hoặc nối mỗi hình bên trái với một hình bên phải. Nhóm còn thừa hình là nhóm nhiều hơn, bé đánh dấu vào ô bên dưới.',
        steps: ['Đếm hai nhóm', 'So sánh nhiều – ít', 'Đánh dấu nhóm nhiều hơn'] },
      { type: 'tomau', id: 'to-mau-nha-nam', name: 'Tô màu nhà nấm', tag: 'Tô màu theo số',
        title: 'Tô màu nhà nấm', sub: 'Bé tô màu theo số, mỗi số là một màu ở bảng phía dưới',
        pic: 'namThu',
        legend: [[1, '#F25C54', 'đỏ'], [2, '#FFD23F', 'vàng'], [3, '#A0663E', 'nâu'], [4, '#4FA8E8', 'xanh dương'], [5, '#6CC551', 'xanh lá'], [6, '#FF9F1C', 'cam']],
        guide: 'Cô cho bé đọc số trong từng phần, tìm màu ở bảng bên dưới rồi tô. Các chấm trên mũ nấm và đám mây không có số, bé để trắng hoặc tô màu tuỳ thích.',
        steps: ['Đọc số trong hình', 'Tìm màu ở bảng', 'Tô kín, không lem'] },
      { type: 'quyluat', id: 'quy-luat', name: 'Quy luật mùa thu', tag: 'Quy luật',
        title: 'Quy luật mùa thu', sub: 'Bé tìm quy luật rồi khoanh tròn hình đúng ở bên phải',
        rows: [
          { seq: ['laPhong', 'laVang', 'laPhong', 'laVang', 'laPhong'], ans: 'laVang', alt: 'nam' },
          { seq: ['nam', 'nam', 'quaSoi', 'nam', 'nam'], ans: 'quaSoi', alt: 'laPhong' },
          { seq: ['biNgo', 'quaHong', 'nhim', 'biNgo', 'quaHong'], ans: 'nhim', alt: 'biNgo' },
          { seq: ['quaSoi', 'laVang', 'laVang', 'quaSoi', 'laVang'], ans: 'laVang', alt: 'quaSoi' },
          { seq: ['nhim', 'nam', 'nhim', 'nam', 'nhim'], ans: 'nam', alt: 'quaHong' }],
        guide: 'Cô cùng bé đọc to tên các hình theo hàng (lá phong, lá vàng, lá phong…) để bé nghe ra quy luật, rồi khoanh hình phù hợp vào ô dấu hỏi.',
        steps: ['Đọc to tên hình', 'Tìm quy luật', 'Khoanh hình đúng'] },
      { type: 'me', id: 'nhim-con-ve-nha', name: 'Nhím con đi hái quả', tag: 'Mê cung',
        title: 'Nhím con đi hái quả', sub: 'Bé giúp nhím con tìm đường đến giỏ quả mùa thu',
        from: 'nhim', to: 'gio', cols: 8, rows: 10,
        guide: 'Bé dùng ngón tay dò đường trước, sau đó mới vẽ bằng bút chì theo lối trắng, không vẽ xuyên qua tường.',
        steps: ['Dò đường bằng ngón tay', 'Vẽ bằng bút chì', 'Tô màu nhím con'] },
      { type: 'khac', id: 'tim-diem-khac', name: 'Tìm điểm khác nhau', tag: 'Quan sát',
        title: 'Tìm điểm khác nhau', sub: 'Hai bức tranh khu rừng mùa thu có 5 điểm khác nhau',
        bg: 'rung',
        items: [['cay', 28, 38, 44], ['cay', 142, 40, 40], ['nhim', 72, 64, 24], ['nam', 103, 68, 14], ['biNgo', 150, 67, 18], ['laPhong', 88, 22, 10], ['laVang', 112, 32, 9], ['quaSoi', 40, 71, 11]],
        diffs: [{ i: 5, op: 'bo' }, { i: 3, op: 'doi', ic: 'quaHong' }, { i: 2, op: 'lat' }, { i: 4, op: 'co', s: 12 }, { op: 'them', it: ['nam', 124, 71, 11] }],
        guide: 'Cô cho bé so sánh từng góc của hai bức tranh, tìm được điểm nào thì khoanh ở tranh dưới và tô một ô tròn.',
        steps: ['So sánh từng góc tranh', 'Khoanh điểm khác', 'Tô ô tròn'] },
      { type: 'ghepnua', id: 'ghep-nua-hinh', name: 'Ghép nửa hình', tag: 'Ghép nửa hình',
        title: 'Ghép nửa hình', sub: 'Bé nối nửa trái với nửa phải để được hình đúng',
        items: ['biNgo', 'nam', 'nhim', 'quaHong', 'laPhong'],
        guide: 'Cô cho bé chú ý màu sắc và hình dáng của từng nửa để tìm hai nửa khớp nhau, rồi nối chấm bên trái với chấm bên phải.',
        steps: ['Quan sát nửa bên trái', 'Tìm nửa còn lại', 'Nối hai chấm'] }
    ]
  });
})();
