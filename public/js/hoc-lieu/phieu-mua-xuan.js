/* Phiếu học tập – Mùa xuân. Dữ liệu cho bộ sinh phiếu phieu-su-kien-ve.js; xem cách thêm chủ đề ở đầu file đó. */
(function(){
  var V = PSK.ve;
  /* Bông hoa 5 cánh (một vùng tô): tâm (cx, cy), bán kính chân cánh rho, bán kính cánh r */
  function hoa(cx, cy, rho, r){
    var d = '', i;
    function P(a){ a = a * Math.PI / 180; return (cx + Math.cos(a) * rho).toFixed(1) + ',' + (cy + Math.sin(a) * rho).toFixed(1); }
    for (i = 0; i < 5; i++) { var a = -126 + i * 72; d += (i ? ' ' : 'M' + P(a)) + ' A' + r + ',' + r + ' 0 1,1 ' + P(a + 72); }
    return d + 'Z';
  }
  function tron(cx, cy, r){ return 'M' + (cx - r) + ',' + cy + ' a' + r + ',' + r + ' 0 1,0 ' + 2 * r + ',0 a' + r + ',' + r + ' 0 1,0 ' + -2 * r + ',0Z'; }
  V.pics.mx_vuonXuan = [
    { d: tron(158, 64, 12), n: 2, at: [[158, 64]] },
    { l: 'M158,46 L158,42 M172,52 L175,49 M176,64 L180,64 M144,52 L141,49 M172,76 L175,79' },
    { d: 'M28,72 C20,72 20,62 28,61 C28,53 38,50 42,55 C46,48 58,50 58,58 C64,58 65,72 58,72Z' },
    { l: 'M98,58 q4,-4 8,0 q4,-4 8,0 M118,52 q3,-3 6,0 q3,-3 6,0' },
    { d: 'M15,206 L15,184 Q55,176 95,182 T175,180 L175,206Z', n: 3, at: [[95, 196]] },
    { d: 'M43,160 L47,160 L47,186 L43,186Z' },
    { d: 'M45,184 C36,184 29,178 29,171 C37,171 44,176 45,184Z', n: 3, at: [[37.5, 178, 3.4]] },
    { d: hoa(45, 148, 9, 7.6), n: 1, at: [[45, 135.5, 4]] },
    { d: tron(45, 148, 5.5), n: 2, at: [[45, 148, 4]] },
    { d: 'M143,160 L147,160 L147,184 L143,184Z' },
    { d: 'M145,182 C154,182 161,176 161,169 C153,169 146,174 145,182Z', n: 3, at: [[152.5, 176, 3.4]] },
    { d: hoa(145, 148, 9, 7.6), n: 2, at: [[145, 135.5, 4]] },
    { d: tron(145, 148, 5.5), n: 5, at: [[145, 148, 4]] },
    { d: 'M93,100 C80,72 50,66 48,86 C46,104 70,112 93,108Z', n: 4, at: [[70, 94]] },
    { d: 'M97,100 C110,72 140,66 142,86 C144,104 120,112 97,108Z', n: 4, at: [[120, 94]] },
    { d: 'M93,110 C76,110 62,124 68,136 C74,146 90,136 93,118Z', n: 1, at: [[80, 126, 4]] },
    { d: 'M97,110 C114,110 128,124 122,136 C116,146 100,136 97,118Z', n: 1, at: [[110, 126, 4]] },
    { d: tron(58, 82, 4) }, { d: tron(132, 82, 4) },
    { d: 'M91,114 a4,18 0 1,0 8,0 a4,18 0 1,0 -8,0Z' },
    { d: tron(95, 92, 6) },
    { l: 'M93,87 C90,80 86,76 82,75 M97,87 C100,80 104,76 108,75' },
    { l: [[72, 193], [118, 194], [26, 198], [164, 198]].map(function(p){ var x = p[0], y = p[1]; return 'M' + (x - 7) + ',' + y + ' L' + (x - 5) + ',' + (y - 5) + ' L' + (x - 3) + ',' + y + ' L' + x + ',' + (y - 8) + ' L' + (x + 3) + ',' + y + ' L' + (x + 5) + ',' + (y - 5) + ' L' + (x + 7) + ',' + y; }).join(' ') }
  ];

  V.add({
    id: 'xuan', group: 'mua', name: 'Mùa xuân',
    color: { main: '#EC6A9C', soft: '#FFF0F5', accent: '#7CC66B', title: '#C93F7A' },
    corner: ['mx_hoaDao', 'mx_hoaMai'],
    sheets: [
      { type: 'dem', id: 'dem-mua-xuan', name: 'Đếm cùng mùa xuân', tag: 'Đếm số 1–6',
        title: 'Đếm cùng mùa xuân', sub: 'Bé đếm số hình trong mỗi hàng rồi khoanh tròn số đúng',
        rows: [['mx_hoaDao', 4], ['mx_chimEn', 3], ['mx_buom', 5], ['mx_choiNon', 6]],
        guide: 'Cô cho bé gọi tên từng hình (hoa đào, chim én, bướm, chồi non), chỉ tay đếm từng hình rồi khoanh tròn số đúng.',
        steps: ['Gọi tên hình', 'Chỉ tay đếm', 'Khoanh tròn số đúng'] },
      { type: 'bong', id: 'hinh-va-bong', name: 'Hình và bóng mùa xuân', tag: 'Nối hình với bóng',
        title: 'Hình và bóng mùa xuân', sub: 'Bé nối mỗi hình với chiếc bóng giống hệt nó',
        items: ['mx_chimEn', 'mx_buom', 'mx_hoaDao', 'mx_ong', 'mx_choiNon'],
        guide: 'Cô gợi ý bé nhìn đặc điểm nổi bật của bóng như đuôi chẻ của chim én, đôi cánh bướm, cánh hoa đào, rồi kẻ đường nối hai chấm.',
        steps: ['Quan sát hình', 'Tìm bóng giống hình', 'Nối hai chấm'] },
      { type: 'tonet', id: 'ong-buom-tim-hoa', name: 'Ong bướm tìm hoa', tag: 'Tô nét',
        title: 'Ong bướm tìm hoa', sub: 'Bé tô theo nét chấm để đưa ong và bướm đến với hoa',
        rows: [['mx_ong', 'thang', 'mx_hoaDao'], ['mx_buom', 'song', 'mx_hoaMai'], ['mx_ong', 'rang', 'mx_hoaMai'], ['mx_buom', 'cau', 'mx_hoaDao'], ['mx_ong', 'vong', 'mx_hoaDao']],
        guide: 'Bé đặt bút ở chấm đỏ, tô theo nét chấm từ trái sang phải, không nhấc bút. Bé nhỏ có thể dùng ngón tay đi theo nét trước khi tô bằng bút.',
        steps: ['Đặt bút ở chấm đỏ', 'Tô từ trái sang phải', 'Tô màu bông hoa'] },
      { type: 'phanloai', id: 'cam-hoa-ngay-xuan', name: 'Cắm hoa ngày xuân', tag: 'Phân loại',
        title: 'Cắm hoa ngày xuân', sub: 'Bé nối hoa đào với bình hoa đào, nối hoa mai với bình hoa mai',
        items: [['mx_hoaDao', 0], ['mx_hoaMai', 1], ['mx_hoaDao', 0], ['mx_hoaMai', 1], ['mx_hoaDao', 0], ['mx_hoaMai', 1]],
        targets: [{ ic: 'mx_binhDao', size: 58, label: 'Bình hoa đào' }, { ic: 'mx_binhMai', size: 58, label: 'Bình hoa mai' }],
        guide: 'Ngày Tết, miền Bắc thường chơi hoa đào (cánh tròn, màu hồng), miền Nam chơi hoa mai (cánh nhọn, màu vàng). Bé nhìn cánh hoa, gọi tên rồi nối với bình hoa cùng loại.',
        steps: ['Nhìn cánh hoa, gọi tên', 'Chia hoa đào, hoa mai', 'Nối với bình hoa'] },
      { type: 'tomau', id: 'to-mau-vuon-xuan', name: 'Tô màu vườn xuân', tag: 'Tô màu theo số',
        title: 'Tô màu vườn xuân', sub: 'Bé tô màu theo số, mỗi số là một màu ở bảng phía dưới',
        pic: 'mx_vuonXuan',
        legend: [[1, '#FF8FB1', 'hồng'], [2, '#FFD23F', 'vàng'], [3, '#6CC551', 'xanh lá'], [4, '#B48CF0', 'tím'], [5, '#FF9F1C', 'cam']],
        guide: 'Cô cho bé đọc số trong từng phần, tìm màu ở bảng bên dưới rồi tô. Thân bướm, chấm trên cánh, đám mây và cành hoa không có số, bé tô màu tuỳ thích.',
        steps: ['Đọc số trong hình', 'Tìm màu ở bảng', 'Tô kín, không lem'] },
      { type: 'quyluat', id: 'quy-luat', name: 'Quy luật mùa xuân', tag: 'Quy luật',
        title: 'Quy luật mùa xuân', sub: 'Bé tìm quy luật rồi khoanh tròn hình đúng ở bên phải',
        rows: [
          { seq: ['mx_hoaDao', 'mx_hoaMai', 'mx_hoaDao', 'mx_hoaMai', 'mx_hoaDao'], ans: 'mx_hoaMai', alt: 'mx_buom' },
          { seq: ['mx_buom', 'mx_buom', 'mx_ong', 'mx_buom', 'mx_buom'], ans: 'mx_ong', alt: 'mx_buom' },
          { seq: ['mx_chimEn', 'mx_choiNon', 'mx_mayMua', 'mx_chimEn', 'mx_choiNon'], ans: 'mx_mayMua', alt: 'mx_chimEn' },
          { seq: ['mx_banhChung', 'mx_hoaDao', 'mx_hoaDao', 'mx_banhChung', 'mx_hoaDao'], ans: 'mx_hoaDao', alt: 'mx_banhChung' },
          { seq: ['mx_ong', 'mx_hoaMai', 'mx_ong', 'mx_hoaMai', 'mx_ong'], ans: 'mx_hoaMai', alt: 'mx_choiNon' }],
        guide: 'Cô cùng bé đọc to tên các hình theo hàng (hoa đào, hoa mai, hoa đào…) để bé nghe ra quy luật, rồi khoanh hình phù hợp vào ô dấu hỏi.',
        steps: ['Đọc to tên hình', 'Tìm quy luật', 'Khoanh hình đúng'] },
      { type: 'me', id: 'chim-en-ve-to', name: 'Chim én về tổ', tag: 'Mê cung',
        title: 'Chim én về tổ', sub: 'Bé giúp chim én tìm đường bay về tổ khi mùa xuân đến',
        from: 'mx_chimEn', to: 'mx_toChim', cols: 8, rows: 10,
        guide: 'Cô kể: “Mùa xuân đến, đàn chim én bay về.” Bé dùng ngón tay dò đường trước, sau đó vẽ bằng bút chì theo lối trắng, không vẽ xuyên qua tường.',
        steps: ['Dò đường bằng ngón tay', 'Vẽ bằng bút chì', 'Tô màu chim én'] },
      { type: 'khac', id: 'tim-diem-khac', name: 'Tìm điểm khác nhau', tag: 'Quan sát',
        title: 'Tìm điểm khác nhau', sub: 'Hai bức tranh vườn cây mùa xuân có 5 điểm khác nhau',
        bg: 'rung',
        items: [['mx_cayXuan', 26, 38, 44], ['mx_cayXuan', 144, 40, 40], ['mx_chimEn', 84, 18, 14], ['mx_buom', 60, 36, 12], ['mx_ong', 110, 30, 11], ['mx_hoaDao', 70, 68, 12], ['mx_choiNon', 98, 68, 14], ['mx_hoaMai', 122, 70, 11]],
        diffs: [{ i: 3, op: 'bo' }, { i: 7, op: 'doi', ic: 'mx_hoaDao' }, { i: 2, op: 'lat' }, { i: 6, op: 'co', s: 9 }, { op: 'them', it: ['mx_buom', 160, 70, 10] }],
        guide: 'Cô cho bé so sánh từng góc của hai bức tranh, tìm được điểm nào thì khoanh ở tranh dưới và tô một ô tròn.',
        steps: ['So sánh từng góc tranh', 'Khoanh điểm khác', 'Tô ô tròn'] },
      { type: 'ghepnua', id: 'ghep-nua-hinh', name: 'Ghép nửa hình', tag: 'Ghép nửa hình',
        title: 'Ghép nửa hình', sub: 'Bé nối nửa trái với nửa phải để được hình đúng',
        items: ['mx_buom', 'mx_hoaMai', 'mx_chimEn', 'mx_banhChung', 'mx_ong'],
        guide: 'Cô cho bé chú ý màu sắc và hình dáng của từng nửa để tìm hai nửa khớp nhau, rồi nối chấm bên trái với chấm bên phải.',
        steps: ['Quan sát nửa bên trái', 'Tìm nửa còn lại', 'Nối hai chấm'] },
      { type: 'tochu', id: 'to-chu-mua-xuan', name: 'Tô chữ mùa xuân', tag: 'Tô chữ · 5–6 tuổi',
        title: 'Tô chữ mùa xuân', sub: 'Bé đọc to rồi tô theo nét chấm tên các hình mùa xuân',
        rows: [['mx_hoaDao', 'đào'], ['mx_hoaMai', 'mai'], ['mx_chimEn', 'én'], ['mx_ong', 'ong'], ['mx_mayMua', 'mưa']],
        guide: 'Dành cho bé 5–6 tuổi: cô đọc mẫu, bé đọc theo, cô cầm tay bé tô chữ chấm đầu tiên, sau đó bé tự tô các chữ còn lại theo đúng chiều nét.',
        steps: ['Đọc to tên hình', 'Nhìn chữ mẫu màu hồng', 'Tô theo nét chấm'] }
    ]
  });
})();
