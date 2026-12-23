/* Phiếu học tập – Chủ đề "Thế giới thực vật". Dữ liệu cho bộ sinh phiếu phieu-su-kien-ve.js; xem cách thêm chủ đề ở đầu file đó. */
(function(){
  var V = PSK.ve;
  function petals(cx, cy, n, R, r){
    var d = '', st = Math.PI * 2 / n, i, a;
    function pt(rad, ang){ return (cx + Math.cos(ang) * rad).toFixed(1) + ',' + (cy + Math.sin(ang) * rad).toFixed(1); }
    for (i = 0; i < n; i++) { a = i * st - Math.PI / 2; d += (i ? '' : 'M' + pt(r, a - st / 2)) + ' C' + pt(R * 1.12, a - st / 2.2) + ' ' + pt(R * 1.12, a + st / 2.2) + ' ' + pt(r, a + st / 2); }
    return d + 'Z';
  }
  function tulip(x, y){ return [{ d: 'M' + (x - 5) + ',' + (y - 3) + ' L' + (x - 5) + ',' + (y - 9) + ' L' + (x - 2.5) + ',' + (y - 6) + ' L' + x + ',' + (y - 10) + ' L' + (x + 2.5) + ',' + (y - 6) + ' L' + (x + 5) + ',' + (y - 9) + ' L' + (x + 5) + ',' + (y - 3) + ' C' + (x + 5) + ',' + (y + 2) + ' ' + (x - 5) + ',' + (y + 2) + ' ' + (x - 5) + ',' + (y - 3) + 'Z', n: 1, at: [[x, y - 3.6, 3.8]] }, { l: 'M' + x + ',' + (y + 1) + ' L' + x + ',' + (y + 12) }]; }
  /* Tranh tô màu theo số: chậu hoa hướng dương */
  V.pics.tv_huongDuong = [
    { d: 'M22,72 C17,72 15,65 21,63 C21,56 30,54 33,59 C36,52 47,53 47,61 C54,60 55,72 48,72Z' },
    { d: 'M146,64 a10,10 0 1,0 20,0 a10,10 0 1,0 -20,0Z', n: 2, at: [[156, 64]] },
    { l: 'M156,49 L156,46 M156,79 L156,82 M141,64 L138,64 M171,64 L174,64 M145.5,53.5 L143.5,51.5 M166.5,53.5 L168.5,51.5 M145.5,74.5 L143.5,76.5 M166.5,74.5 L168.5,76.5' },
    { d: 'M91,128 L99,128 L99,172 L91,172Z', n: 4, at: [[95, 142.6, 3.4]] },
    { d: 'M95,160 C80,140 58,142 52,150 C64,164 82,166 95,160Z', n: 4, at: [[74, 153]] },
    { d: 'M95,148 C110,128 132,130 138,138 C126,152 108,154 95,148Z', n: 4, at: [[117, 141]] },
    { d: petals(95, 92, 14, 40, 25), n: 2, at: [[95, 58], [128.1, 84.4], [61.9, 84.4], [80.3, 122.6], [109.7, 122.6]] },
    { d: 'M73,92 a22,22 0 1,0 44,0 a22,22 0 1,0 -44,0Z', n: 6, at: [[95, 104]] },
    { d: 'M86,88 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0Z M98,88 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0Z' },
    { l: 'M89,95 Q95,100 101,95' },
    { d: 'M15,206 L15,198 C26,193 46,195 58,206Z', n: 4, at: [[28, 202, 3.8]] },
    { d: 'M136,206 C142,195 166,193 175,197 L175,206Z', n: 4, at: [[160, 202, 3.8]] },
    { d: 'M64,176 L126,176 L118,206 L72,206Z', n: 5, at: [[95, 193]] },
    { d: 'M58,168 L132,168 L132,179 L58,179Z', n: 1, at: [[95, 173.5, 4.2]] },
    { d: 'M36,112 C26,98 14,102 18,112 C14,122 26,126 36,112Z', n: 3, at: [[24, 112, 3.8]] },
    { d: 'M36,112 C46,98 58,102 54,112 C58,122 46,126 36,112Z', n: 3, at: [[48, 112, 3.8]] },
    { l: 'M36,104 L36,120 M36,104 Q33,98 30,97 M36,104 Q39,98 42,97' }
  ].concat(tulip(148, 186), tulip(162, 184));

  V.add({
    id: 'thuc-vat', group: 'chu-de', name: 'Thế giới thực vật',
    color: { main: '#7AB648', soft: '#F2F9EA', accent: '#FF8FB1', title: '#4F8F25', wall: '#6FAA3E', trace: '#5E9F33' },
    corner: ['tv_hoaHuongDuong', 'tv_tao'],
    sheets: [
      { type: 'tonet', id: 'cham-soc-cay', name: 'Chăm sóc cây xanh', tag: 'Tô nét · 3–4 tuổi',
        title: 'Chăm sóc cây xanh', sub: 'Bé tô theo nét chấm để đưa nước đến cây, đưa ong bướm đến hoa',
        rows: [['tv_binhTuoi', 'thang', 'tv_mam'], ['tv_ong', 'song', 'tv_hoaHuongDuong'], ['tv_buom', 'cau', 'tv_hoa'], ['tv_binhTuoi', 'rang', 'tv_chauCay'], ['tv_ong', 'vong', 'tv_tulip']],
        guide: 'Bé đặt bút ở chấm đỏ, tô theo nét chấm từ trái sang phải, không nhấc bút. Cô trò chuyện với bé: cây cần nước, ánh nắng và sự chăm sóc của chúng mình.',
        steps: ['Đặt bút ở chấm đỏ', 'Tô từ trái sang phải', 'Tô màu cây và hoa'] },
      { type: 'bong', id: 'hinh-va-bong', name: 'Hình và bóng', tag: 'Nối hình với bóng',
        title: 'Hình và bóng', sub: 'Bé nối mỗi hình với chiếc bóng giống hệt nó',
        items: ['tv_hoaHuongDuong', 'tv_tao', 'tv_chuoi', 'tv_binhTuoi', 'tv_la'],
        guide: 'Cô gợi ý bé nhìn kỹ hình dáng của bóng như cánh hoa hướng dương, cuống táo, vòi bình tưới, rồi kẻ đường nối từ chấm bên trái sang chấm bên phải.',
        steps: ['Quan sát hình', 'Tìm bóng giống hình', 'Nối hai chấm'] },
      { type: 'tonho', id: 'to-nhat-nho-nhat', name: 'To nhất, nhỏ nhất', tag: 'So sánh to – nhỏ',
        title: 'To nhất, nhỏ nhất', sub: 'Bé khoanh tròn hình to nhất, gạch chân hình nhỏ nhất',
        rows: ['tv_chauCay', 'tv_tao', 'tv_tulip', 'dv_carot'],
        guide: 'Cô cho bé so sánh từng hàng và nói: hình này to nhất, hình này nhỏ nhất. Sau đó bé khoanh tròn hình to nhất và gạch chân hình nhỏ nhất.',
        steps: ['So sánh cả hàng', 'Khoanh hình to nhất', 'Gạch chân hình nhỏ nhất'] },
      { type: 'dem', id: 'dem-hoa-qua', name: 'Đếm hoa, quả', tag: 'Đếm số 1–6',
        title: 'Đếm hoa, quả', sub: 'Bé đếm số hình trong mỗi hàng rồi khoanh tròn số đúng',
        rows: [['tv_tao', 4], ['tv_dau', 5], ['tv_hoa', 3], ['dv_carot', 6]],
        guide: 'Cô cho bé gọi tên từng hình (quả táo, quả dâu, bông hoa, củ cà rốt), chỉ tay đếm từng hình rồi khoanh tròn số đúng.',
        steps: ['Gọi tên hình', 'Chỉ tay đếm', 'Khoanh tròn số đúng'] },
      { type: 'phanloai', id: 'hoa-hay-qua', name: 'Hoa hay quả?', tag: 'Phân loại',
        title: 'Hoa hay quả?', sub: 'Bé nối bông hoa với lọ hoa, nối quả với giỏ quả',
        items: [['tv_hoa', 0], ['tv_tulip', 0], ['tv_hoaHuongDuong', 0], ['tv_tao', 1], ['tv_cam', 1], ['tv_dau', 1]],
        targets: [{ ic: 'tv_binhHoa', size: 50, label: 'Lọ hoa' }, { ic: 'gio', size: 50, label: 'Giỏ quả' }],
        guide: 'Cô cho bé gọi tên từng hình và hỏi: “Đây là hoa hay là quả?”. Bé nối bông hoa với lọ hoa, nối quả với giỏ quả, rồi kể tên thêm một loại hoa, một loại quả mà bé biết.',
        steps: ['Gọi tên từng hình', 'Chia hoa và quả', 'Nối với lọ hoặc giỏ'] },
      { type: 'quyluat', id: 'quy-luat', name: 'Hình nào tiếp theo?', tag: 'Quy luật',
        title: 'Hình nào tiếp theo?', sub: 'Bé tìm quy luật rồi khoanh tròn hình đúng ở bên phải',
        rows: [
          { seq: ['tv_tao', 'tv_cam', 'tv_tao', 'tv_cam', 'tv_tao'], ans: 'tv_cam', alt: 'tv_dau' },
          { seq: ['tv_hoa', 'tv_hoa', 'tv_la', 'tv_hoa', 'tv_hoa'], ans: 'tv_la', alt: 'tv_hoa' },
          { seq: ['tv_tulip', 'tv_hoaHuongDuong', 'tv_hoa', 'tv_tulip', 'tv_hoaHuongDuong'], ans: 'tv_hoa', alt: 'tv_tulip' },
          { seq: ['tv_dau', 'tv_chuoi', 'tv_chuoi', 'tv_dau', 'tv_chuoi'], ans: 'tv_chuoi', alt: 'tv_dau' },
          { seq: ['tv_mam', 'tv_chauCay', 'tv_mam', 'tv_chauCay', 'tv_mam'], ans: 'tv_chauCay', alt: 'tv_tao' }],
        guide: 'Cô cùng bé đọc to tên các hình theo hàng (táo, cam, táo, cam…) để bé nghe ra quy luật, rồi khoanh hình phù hợp vào ô dấu hỏi.',
        steps: ['Đọc to tên hình', 'Tìm quy luật', 'Khoanh hình đúng'] },
      { type: 'tomau', id: 'to-mau-huong-duong', name: 'Tô màu chậu hoa', tag: 'Tô màu theo số',
        title: 'Tô màu chậu hoa', sub: 'Bé tô màu theo số, mỗi số là một màu ở bảng phía dưới',
        pic: 'tv_huongDuong',
        legend: [[1, '#F25C54', 'đỏ'], [2, '#FFD23F', 'vàng'], [3, '#B48CF0', 'tím'], [4, '#6CC551', 'xanh lá'], [5, '#FF9F1C', 'cam'], [6, '#A0663E', 'nâu']],
        guide: 'Cô cho bé đọc số trong từng phần, tìm màu ở bảng bên dưới rồi tô kín, không lem ra ngoài nét. Đám mây và mắt bông hoa không có số, bé để trắng hoặc tô màu tuỳ thích.',
        steps: ['Đọc số trong hình', 'Tìm màu ở bảng', 'Tô kín, không lem'] },
      { type: 'me', id: 'ong-tim-hoa', name: 'Bạn ong tìm hoa', tag: 'Mê cung · 4–5 tuổi',
        title: 'Bạn ong tìm hoa', sub: 'Bé giúp bạn ong tìm đường đến bông hoa hướng dương',
        from: 'tv_ong', to: 'tv_hoaHuongDuong', cols: 8, rows: 10,
        guide: 'Bé dùng ngón tay dò đường trước, sau đó mới vẽ bằng bút chì theo lối trắng, không vẽ xuyên qua tường. Cô kể cho bé nghe: ong đến hoa để hút mật.',
        steps: ['Dò đường bằng ngón tay', 'Vẽ bằng bút chì', 'Tô màu bông hoa'] },
      { type: 'khac', id: 'tim-diem-khac', name: 'Tìm điểm khác nhau', tag: 'Quan sát · 5–6 tuổi',
        title: 'Tìm điểm khác nhau', sub: 'Hai bức tranh khu vườn của bé có 5 điểm khác nhau',
        bg: 'rung',
        items: [['tv_cay', 28, 40, 44], ['tv_hoaHuongDuong', 68, 58, 28], ['tv_tulip', 92, 66, 18], ['tv_hoa', 110, 70, 14], ['tv_chauCay', 150, 64, 22], ['tv_ong', 104, 32, 11], ['tv_buom', 128, 26, 12], ['tv_mam', 130, 74, 11]],
        diffs: [{ i: 6, op: 'bo' }, { i: 2, op: 'doi', ic: 'tv_hoa' }, { i: 4, op: 'co', s: 15 }, { i: 7, op: 'doi', ic: 'tv_bapCai' }, { op: 'them', it: ['tv_tao', 44, 73, 10] }],
        guide: 'Cô cho bé so sánh từng góc của hai bức tranh, tìm được điểm nào thì khoanh ở tranh dưới và tô một ô tròn. Đáp án: bướm, hoa tulip, chậu cây, mầm cây, quả táo.',
        steps: ['So sánh từng góc tranh', 'Khoanh điểm khác', 'Tô ô tròn'] },
      { type: 'tochu', id: 'to-chu-thuc-vat', name: 'Tô chữ cây, hoa, quả', tag: 'Tô chữ · 5–6 tuổi',
        title: 'Tô chữ cây, hoa, quả', sub: 'Bé đọc to rồi tô theo nét chấm tên mỗi hình',
        rows: [['tv_hoa', 'hoa'], ['tv_la', 'lá'], ['tv_cay', 'cây'], ['tv_tao', 'táo'], ['tv_bapCai', 'rau']],
        guide: 'Dành cho bé 5–6 tuổi: cô đọc mẫu, bé đọc theo, cô cầm tay bé tô chữ chấm đầu tiên, sau đó bé tự tô các chữ còn lại theo đúng chiều nét.',
        steps: ['Đọc to tên hình', 'Nhìn chữ mẫu màu xanh', 'Tô theo nét chấm'] }
    ]
  });
})();
