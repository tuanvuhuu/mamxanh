/* Phiếu học tập – Chủ đề "Gia đình" (bộ mẫu). Dữ liệu cho bộ sinh phiếu phieu-su-kien-ve.js; xem cách thêm chủ đề ở đầu file đó. */
(function(){
  var V = PSK.ve;
  function tulip(x, y){ return [{ d: 'M' + (x - 5) + ',' + (y - 3) + ' L' + (x - 5) + ',' + (y - 9) + ' L' + (x - 2.5) + ',' + (y - 6) + ' L' + x + ',' + (y - 10) + ' L' + (x + 2.5) + ',' + (y - 6) + ' L' + (x + 5) + ',' + (y - 9) + ' L' + (x + 5) + ',' + (y - 3) + ' C' + (x + 5) + ',' + (y + 2) + ' ' + (x - 5) + ',' + (y + 2) + ' ' + (x - 5) + ',' + (y - 3) + 'Z', n: 6, at: [[x, y - 3.6, 3.8]] }, { l: 'M' + x + ',' + (y + 1) + ' L' + x + ',' + (y + 9) }]; }
  V.pics.nhaGiaDinh = [
    { d: 'M22,72 C17,72 15,65 21,63 C21,56 30,54 33,59 C36,52 47,53 47,61 C54,60 55,72 48,72Z' },
    { d: 'M146,64 a10,10 0 1,0 20,0 a10,10 0 1,0 -20,0Z', n: 2, at: [[156, 64]] },
    { l: 'M156,49 L156,46 M156,79 L156,82 M141,64 L138,64 M171,64 L174,64 M145.5,53.5 L143.5,51.5 M166.5,53.5 L168.5,51.5 M145.5,74.5 L143.5,76.5 M166.5,74.5 L168.5,76.5' },
    { d: 'M117,80 L131,80 L131,105.1 L117,94.2Z', n: 3, at: [[124, 89]] },
    { d: 'M36,123 L95,77 L154,123Z', n: 1, at: [[68, 116], [122, 116]] },
    { d: 'M50,123 L140,123 L140,193 L50,193Z', n: 2, at: [[95, 132], [62, 168], [128, 168]] },
    { d: 'M88,103 a7,7 0 1,0 14,0 a7,7 0 1,0 -14,0Z', n: 4, at: [[95, 103]] },
    { d: 'M85,193 L85,163 Q95,151 105,163 L105,193Z', n: 3, at: [[95, 179]] },
    { d: 'M58,137 L78,137 L78,155 L58,155Z', n: 4, at: [[63, 142.5, 4], [73, 151, 4]] },
    { l: 'M68,137 L68,155 M58,146 L78,146' },
    { d: 'M112,137 L132,137 L132,155 L112,155Z', n: 4, at: [[117, 142.5, 4], [127, 151, 4]] },
    { l: 'M122,137 L122,155 M112,146 L132,146' },
    { d: 'M24,194 L26,163 L32,163 L34,194Z', n: 3, at: [[29, 182, 4]] },
    { d: 'M13,154 C9,140 19,130 29,132 C39,128 49,138 45,152 C47,163 35,167 29,163 C22,167 11,163 13,154Z', n: 5, at: [[29, 149]] },
  ].concat(tulip(152, 184), tulip(166, 185), [
    /* bãi cỏ vẽ sau cùng, mép trên luôn cao hơn chân tường nhà (193) để không sinh dải hẹp khó tô; che gốc thân cây và cuống hoa */
    { d: 'M15,206 L15,192 Q55,184 95,189 T175,188 L175,206Z', n: 5, at: [[60, 199], [125, 199]] }
  ]);

  V.add({
    id: 'gia-dinh', group: 'chu-de', name: 'Gia đình',
    color: { main: '#F07C5A', soft: '#FFF3EC', accent: '#4AB1BB', title: '#D9573A', wall: '#E8704E' },
    corner: ['tim', 'nha'],
    /* Thứ tự phiếu: dễ đến khó (đầu bộ cho bé 3–4 tuổi, cuối bộ cho bé 5–6 tuổi), phiếu tô chữ đặt cuối. */
    sheets: [
      { type: 'bong', id: 'hinh-va-bong', name: 'Hình và bóng', tag: 'Nối hình với bóng',
        title: 'Hình và bóng', sub: 'Bé nối mỗi đồ vật với chiếc bóng giống hệt nó',
        items: ['nha', 'coc', 'gau', 'ghe', 'ao'],
        guide: 'Cô gợi ý bé nhìn kỹ dáng bóng như tai gấu, quai cốc, ống khói, rồi nối chấm bên trái với chấm bên phải. Mỗi bóng chỉ nối với một hình.',
        steps: ['Quan sát đồ vật', 'Tìm bóng giống hình', 'Nối hai chấm'] },
      { type: 'dem', id: 'dem-do-dung', name: 'Đếm đồ dùng trong nhà', tag: 'Đếm số 1–6',
        title: 'Đếm đồ dùng trong nhà', sub: 'Bé đếm số đồ vật trong mỗi hàng rồi khoanh tròn số đúng',
        rows: [['gau', 3], ['coc', 4], ['ao', 5], ['bat', 6]],
        guide: 'Cô cho bé chỉ tay vào từng hình và đếm to, số cuối cùng là số cần khoanh. Bé 3 tuổi làm 2 hàng đầu, bé 5–6 tuổi tự làm cả phiếu.',
        steps: ['Chỉ tay đếm từng hình', 'Nói to số đếm được', 'Khoanh tròn số đúng'] },
      { type: 'phanloai', id: 'ghe-cua-ai', name: 'Ghế của ai?', tag: 'Phân loại · to – nhỏ',
        title: 'Ghế của ai?', sub: 'Bé nối người lớn với ghế to, nối trẻ em với ghế nhỏ',
        items: [['bo', 0], ['me', 0], ['ong', 0], ['beTrai', 1], ['beGai', 1], ['emBe', 1]],
        targets: [{ ic: 'ghe', size: 70, label: 'Ghế to' }, { ic: 'ghe', size: 38, label: 'Ghế nhỏ' }],
        guide: 'Cô hỏi bé: “Ai là người lớn, ai là trẻ em?” Bé gọi tên từng người thân trong gia đình rồi nối với chiếc ghế phù hợp. Cô hỏi thêm: “Ở nhà, con thường giúp bố mẹ việc gì?”',
        steps: ['Gọi tên người thân', 'Chia người lớn, trẻ em', 'Nối với ghế'] },
      { type: 'tomau', id: 'to-mau-ngoi-nha', name: 'Tô màu ngôi nhà', tag: 'Tô màu theo số',
        title: 'Tô màu ngôi nhà', sub: 'Bé tô màu theo số, mỗi số là một màu ở bảng phía dưới',
        pic: 'nhaGiaDinh',
        legend: [[1, '#F25C54', 'đỏ'], [2, '#FFD23F', 'vàng'], [3, '#A0663E', 'nâu'], [4, '#4FA8E8', 'xanh dương'], [5, '#6CC551', 'xanh lá'], [6, '#FF8FB1', 'hồng']],
        guide: 'Cô cho bé đọc số trong từng phần, tìm màu ở bảng bên dưới rồi tô. Nhắc bé tô kín, không tô lem ra ngoài nét. Phần không có số như đám mây, ô cửa sổ, bé tô màu tuỳ thích.',
        steps: ['Đọc số trong hình', 'Tìm màu ở bảng', 'Tô kín, không lem'] },
      { type: 'ghepnua', id: 'ghep-nua-khuon-mat', name: 'Ghép nửa khuôn mặt', tag: 'Ghép nửa hình',
        title: 'Ghép nửa khuôn mặt', sub: 'Bé nối nửa trái với nửa phải để được khuôn mặt đúng',
        items: ['ong', 'ba', 'bo', 'me', 'beGai'],
        guide: 'Cô cho bé chú ý mái tóc, cặp kính, cổ áo của từng người để tìm hai nửa khớp nhau, rồi nối chấm bên trái với chấm bên phải và gọi tên người thân.',
        steps: ['Quan sát nửa bên trái', 'Tìm nửa còn lại', 'Nối hai chấm'] },
      { type: 'me', id: 'be-ve-nha', name: 'Bé về nhà', tag: 'Mê cung',
        title: 'Bé về nhà', sub: 'Bé giúp bạn nhỏ tìm đường về ngôi nhà thân yêu',
        from: 'beTrai', to: 'nha', cols: 8, rows: 10,
        guide: 'Cô cho bé dùng ngón tay dò đường trước, sau đó mới vẽ bằng bút chì theo lối trắng, không vẽ xuyên qua tường. Đi vào ngõ cụt thì bé quay lại tìm lối khác.',
        steps: ['Dò đường bằng ngón tay', 'Vẽ bằng bút chì', 'Tô màu ngôi nhà'] },
      { type: 'quyluat', id: 'quy-luat', name: 'Hình nào tiếp theo?', tag: 'Quy luật',
        title: 'Hình nào tiếp theo?', sub: 'Bé tìm quy luật rồi khoanh tròn hình đúng ở bên phải',
        rows: [
          { seq: ['tim', 'coc', 'tim', 'coc', 'tim'], ans: 'coc', alt: 'gau' },
          { seq: ['bo', 'me', 'bo', 'me', 'bo'], ans: 'me', alt: 'ong' },
          { seq: ['nha', 'nha', 'tim', 'nha', 'nha'], ans: 'tim', alt: 'nha' },
          { seq: ['ao', 'gau', 'bat', 'ao', 'gau'], ans: 'bat', alt: 'ao' },
          { seq: ['beTrai', 'beGai', 'beGai', 'beTrai', 'beGai'], ans: 'beGai', alt: 'beTrai' }],
        guide: 'Cô cùng bé đọc to tên các hình theo hàng (tim, cốc, tim, cốc…) để nghe ra quy luật, rồi khoanh hình đúng. Bé đọc lại cả hàng để tự kiểm tra.',
        steps: ['Đọc to tên hình', 'Tìm quy luật', 'Khoanh hình đúng'] },
      { type: 'khac', id: 'tim-diem-khac', name: 'Tìm điểm khác nhau', tag: 'Quan sát',
        title: 'Tìm điểm khác nhau', sub: 'Hai bức tranh góc nhà của bé có 5 điểm khác nhau',
        bg: 'phong',
        items: [['ghe', 26, 50, 32], ['gau', 26, 45, 18], ['coc', 96, 70, 12], ['bat', 116, 70, 14], ['nha', 160, 22, 17], ['tim', 42, 16, 11], ['ao', 150, 63, 20], ['bo', 121, 20, 15], ['me', 138, 20, 15]],
        diffs: [{ i: 5, op: 'bo' }, { i: 3, op: 'doi', ic: 'coc' }, { i: 1, op: 'co', s: 12 }, { i: 8, op: 'doi', ic: 'ba' }, { op: 'them', it: ['coc', 66, 70, 11] }],
        guide: 'Cô cho bé so sánh từng góc của hai bức tranh, tìm được điểm nào thì khoanh ở tranh dưới và tô một ô tròn. Tô đủ 5 ô tròn là bé đã tìm hết.',
        steps: ['So sánh từng góc tranh', 'Khoanh điểm khác', 'Tô ô tròn'] },
      { type: 'tochu', id: 'to-chu-nguoi-than', name: 'Tô chữ người thân', tag: 'Tô chữ · 5–6 tuổi',
        title: 'Tô chữ người thân', sub: 'Bé đọc to rồi tô theo nét chấm tên người thân yêu',
        rows: [['bo', 'bố'], ['me', 'mẹ'], ['ong', 'ông'], ['ba', 'bà'], ['emBe', 'em']],
        guide: 'Dành cho bé 5–6 tuổi: cô đọc mẫu, bé đọc theo, cô cầm tay bé tô chữ chấm đầu tiên, sau đó bé tự tô các chữ còn lại theo đúng chiều nét.',
        steps: ['Đọc to tên người thân', 'Nhìn chữ mẫu màu cam', 'Tô theo nét chấm'] }
    ]
  });
})();
