/* Phiếu học tập – Sự kiện "Khai giảng" (5/9). Dữ liệu cho bộ sinh phiếu phieu-su-kien-ve.js; xem cách thêm sự kiện ở đầu file đó.
   File này đăng ký thêm 6 dạng bài riêng (tiền tố kg_): kg_gioi, kg_chon, kg_khacNhom, kg_noi, kg_tkb, kg_duong. */
(function(){
  var V = PSK.ve, ic = V.ic, BR = '#3a2620', A = { x: 10, y: 46, w: 170, h: 186 };
  function f(n){ return Math.round(n * 100) / 100; }
  function esc(t){ return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function tx(x, y, s, size, o){
    o = o || {};
    return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (o.a || 'middle') + '" font-family="' + (o.b ? "'Baloo 2', sans-serif" : "'Nunito', sans-serif") + '" font-weight="' + (o.w || 800) + '" font-size="' + size + '" fill="' + (o.fill || '#2b2b2b') + '">' + esc(s) + '</text>';
  }
  function rect(x, y, w, h, rx, fill, st, sw, x2){ return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + rx + '" fill="' + fill + '" stroke="' + st + '" stroke-width="' + (sw || .6) + '"' + (x2 || '') + '/>'; }
  function shuffle(a, r){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function dline(x1, x2, y){ return '<line x1="' + f(x1) + '" y1="' + f(y) + '" x2="' + f(x2) + '" y2="' + f(y) + '" stroke="#9a9a9a" stroke-width=".35" stroke-dasharray=".7 1.2"/>'; }
  var T = V.types;

  /* Giới thiệu bản thân: khung dán ảnh/vẽ chân dung, tên, lớp, tuổi (khoanh số), điều bé thích (khoanh hình).
     likes: [['hinh', 'tên'], …] (8 hình), ages: [3, 4, 5, 6] */
  T.kg_gioi = function(th, w){
    var c = th.color, s = '';
    s += rect(12, 49, 74, 80, 6, '#fff', c.main, .9) + rect(16, 53, 66, 72, 4, 'none', c.accent, .5, ' stroke-dasharray="2 1.5"');
    s += tx(49, 135.5, 'Ảnh hoặc chân dung bé vẽ', 3.4, { w: 700, fill: '#666' });
    s += tx(94, 56, 'Ở nhà, bé được gọi là:', 4.2, { a: 'start', fill: c.title }) + dline(94, 176, 69);
    s += tx(94, 81, 'Cô giáo của bé là:', 4.2, { a: 'start', fill: c.title }) + dline(94, 176, 94);
    s += tx(94, 106, 'Năm nay bé mấy tuổi?', 4.2, { a: 'start', fill: c.title });
    (w.ages || [3, 4, 5, 6]).forEach(function(v, j){
      var x = 101 + j * 17.5;
      s += '<circle cx="' + x + '" cy="120" r="7" fill="#fff" stroke="' + c.main + '" stroke-width=".8"/>' + tx(x, 122.6, v, 7.5, { b: 1, fill: c.title });
    });
    s += tx(168, 121.6, 'tuổi', 4.2, { a: 'start', fill: c.title });
    s += tx(95, 147.5, 'Bé thích gì nhất? Bé khoanh tròn nhé!', 4.6, { b: 1, fill: c.title });
    var cw = (170 - 3 * 4) / 4, ch = 37;
    w.likes.forEach(function(it, i){
      var x = 10 + (i % 4) * (cw + 4), y = 152 + Math.floor(i / 4) * (ch + 4);
      s += rect(x, y, cw, ch, 5, c.soft, c.main, .5) + ic(it[0], x + cw / 2, y + 14.5, 21, { fit: 1 }) + tx(x + cw / 2, y + 32.5, it[1], 3.6, { w: 800, fill: '#333' });
    });
    return s;
  };

  /* Chọn đồ dùng: lưới 3 x 3, mỗi ô một hình có tên; bé khoanh hình đúng, gạch hình sai.
     items: [['hinh', 'tên', 1|0], …] (9 hình) */
  T.kg_chon = function(th, w, r){
    var c = th.color, s = '', its = shuffle(w.items, r), gp = 5, cw = (A.w - 2 * gp) / 3, ch = (A.h - 2 * gp) / 3;
    its.forEach(function(it, i){
      var x = A.x + (i % 3) * (cw + gp), y = A.y + Math.floor(i / 3) * (ch + gp);
      s += rect(x, y, cw, ch, 6, c.soft, c.main, .6) + ic(it[0], x + cw / 2, y + 25, 36, { fit: 1 }) + tx(x + cw / 2, y + ch - 6.5, it[1], 4, { fill: '#333' });
    });
    return s;
  };

  /* Hình nào khác nhóm: mỗi hàng 5 hình, có 1 hình khác nhóm.
     rows: [['hinh', …5 hình], …] */
  T.kg_khacNhom = function(th, w){
    var c = th.color, n = w.rows.length, gap = 4, h = (A.h - gap * (n - 1)) / n, s = '';
    w.rows.forEach(function(row, i){
      var y = A.y + i * (h + gap), B = Math.min(26, h - 6), sz = B - 6;
      s += rect(10, y, 170, h, 5, c.soft, c.main, .5);
      s += '<circle cx="19" cy="' + f(y + h / 2) + '" r="4.2" fill="' + c.main + '" stroke="' + BR + '" stroke-width=".35"/>' + tx(19, y + h / 2 + 1.9, i + 1, 5, { b: 1, fill: '#fff' });
      row.forEach(function(it, j){
        var cx = 44 + j * 29.5;
        s += rect(cx - B / 2, y + (h - B) / 2, B, B, 4, '#fff', '#e3d6cc', .4) + ic(it, cx, y + h / 2, sz, { fit: 1 });
      });
    });
    return s;
  };

  /* Nối chấm theo số: pts [[x, y], …] (mm), số đặt hướng ra ngoài tâm hình; deco: [['hinh', x, y, cỡ], …];
     hint: nét gợi ý vẽ sẵn (nét liền); start: số chấm bắt đầu (mặc định 1) */
  T.kg_noi = function(th, w){
    var c = th.color, s = '', n = w.pts.length, cx = 0, cy = 0;
    w.pts.forEach(function(p){ cx += p[0] / n; cy += p[1] / n; });
    if (w.center) { cx = w.center[0]; cy = w.center[1]; }
    if (w.hint) s += '<path d="' + w.hint + '" fill="none" stroke="' + BR + '" stroke-width=".7" stroke-linecap="round" stroke-linejoin="round"/>';
    w.pts.forEach(function(p, i){
      var dx = p[0] - cx, dy = p[1] - cy, L = Math.sqrt(dx * dx + dy * dy) || 1, o = w.off && w.off[i] ? w.off[i] : [dx / L, dy / L], d = w.dist || 5.2;
      s += '<circle class="keep" cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="1.3" fill="' + (i ? BR : '#F25C54') + '"/>';
      s += tx(p[0] + o[0] * d, p[1] + o[1] * d + 1.5, i + 1, 4.2, { fill: i ? '#333' : '#E0453A' });
    });
    (w.deco || []).forEach(function(d){ s += ic(d[0], d[1], d[2], d[3], { fit: 1 }); });
    return s;
  };

  /* Thời khoá biểu hình ảnh: hai dãy 4 thẻ hoạt động bị xáo, bé viết số thứ tự 1–4 vào ô.
     parts: [{ label, cards: [['hinh', 'tên'], …4 thẻ theo đúng thứ tự] }, …2 dãy] */
  T.kg_tkb = function(th, w, r){
    var c = th.color, s = '', gp = 5, cw = (A.w - 3 * gp) / 4, ch = 76;
    w.parts.forEach(function(pt, k){
      var y0 = k ? 150 : 55, ord;
      do { ord = shuffle([0, 1, 2, 3], r); } while (ord.every(function(v, i){ return v === i; }));
      s += tx(10, y0 - 3.5, (k + 1) + '. ' + pt.label, 4.6, { a: 'start', b: 1, fill: c.title });
      ord.forEach(function(o, j){
        var it = pt.cards[o], x = A.x + j * (cw + gp);
        s += rect(x, y0, cw, ch, 6, c.soft, c.main, .6) + ic(it[0], x + cw / 2, y0 + 22, 32, { fit: 1 }) + tx(x + cw / 2, y0 + 48.5, it[1], 3.7, { fill: '#333' });
        s += rect(x + cw / 2 - 6.5, y0 + 56, 13, 13, 2.5, '#fff', c.main, .8, ' stroke-dasharray="1.6 1.1"');
      });
    });
    return s;
  };

  /* Đường đi theo số: lưới số, bé tô các ô theo thứ tự 1, 2, 3… để đi từ hình bắt đầu tới đích.
     path: [[cột, hàng], …] theo thứ tự; cols, rows; from, to: hình */
  T.kg_duong = function(th, w, r){
    var c = th.color, s = '', C = w.cols, R = w.rows, cs = 19, x0 = 95 - C * cs / 2, y0 = 52, N = w.path.length, g = {}, i, x, y;
    w.path.forEach(function(p, k){ g[p[0] + ',' + p[1]] = k + 1; });
    for (y = 0; y < R; y++) for (x = 0; x < C; x++) {
      if (g[x + ',' + y]) continue;
      /* số gây nhiễu: không đứng sát ô đường đi có số liền trước nó, để chỉ có một đường đúng */
      var bad = {}; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function(d){ var v = g[(x + d[0]) + ',' + (y + d[1])]; if (v > 0) bad[v + 1] = 1; });
      var v; do { v = 2 + Math.floor(r() * (N - 2)); } while (bad[v]);
      g[x + ',' + y] = -v;
    }
    for (y = 0; y < R; y++) for (x = 0; x < C; x++) {
      var val = Math.abs(g[x + ',' + y]), end = g[x + ',' + y] === 1 || g[x + ',' + y] === N;
      s += rect(x0 + x * cs + .8, y0 + y * cs + .8, cs - 1.6, cs - 1.6, 3, end ? '#FFE9A8' : '#fff', c.main, end ? .9 : .5);
      s += tx(x0 + x * cs + cs / 2, y0 + y * cs + cs / 2 + 2.2, val, 6.2, { b: 1, fill: end ? c.title : '#3a3a3a' });
    }
    var a = w.path[0], b = w.path[N - 1];
    s += ic(w.from, x0 - 10.5, y0 + a[1] * cs + cs / 2 - 1, 16, { fit: 1 }) + tx(x0 - 10.5, y0 + a[1] * cs + cs / 2 + 12, 'Bắt đầu', 3.2, { fill: c.title });
    s += ic(w.to, x0 + C * cs + 10.5, y0 + b[1] * cs + cs / 2 - 4, 16, { fit: 1 }) + tx(x0 + C * cs + 10.5, y0 + b[1] * cs + cs / 2 + 9.5, 'Đích', 3.2, { fill: c.title });
    s += tx(95, y0 + R * cs + 8, 'Bắt đầu từ số 1, bé tô màu các ô theo thứ tự 1, 2, 3… đến ' + N + '.', 4, { w: 800, fill: '#333' });
    s += tx(95, y0 + R * cs + 14, 'Ô kế tiếp luôn nằm sát bên cạnh (trên, dưới, trái, phải).', 3.4, { w: 700, fill: '#666' });
    return s;
  };

  /* Tranh tô màu theo số: trống trường ngày khai giảng */
  function el(cx, cy, rx, ry){ return 'M' + (cx - rx) + ',' + cy + ' A' + rx + ',' + ry + ' 0 1,0 ' + (cx + rx) + ',' + cy + ' A' + rx + ',' + ry + ' 0 1,0 ' + (cx - rx) + ',' + cy + 'Z'; }
  V.pics.kg_trongTruong = [
    { d: 'M150,66 C146,66 145,60 150,59 C150,54 157,53 159,57 C161,52 170,53 170,59 C175,59 175,66 170,66Z' },
    { l: 'M28,85 L40,110 M48,76 L40,110 M66,88 L40,110' },
    { d: el(28, 72, 10, 13), n: 4, at: [[28, 72]] },
    { d: el(66, 76, 10, 12), n: 5, at: [[66, 76]] },
    { d: el(48, 62, 11, 14), n: 2, at: [[48, 62]] },
    { d: 'M93,52 L97,52 L97,100 L93,100Z' },
    { d: el(95, 51, 2.6, 2.6) },
    { d: 'M97,55 C108,51 122,59 136,55 L136,79 C122,83 108,75 97,79Z', n: 1, at: [[130, 67, 4]] },
    { d: 'M116,58 L118,63.6 L124,63.7 L119.3,67.3 L121,73 L116,69.6 L111,73 L112.7,67.3 L108,63.7 L114,63.6Z', n: 2, at: [[116, 66.6, 3.2]] },
    { d: 'M48,202 L58,202 L84,152 L76,148Z', n: 3, at: [[69.5, 171, 4]] },
    { d: 'M142,202 L132,202 L106,152 L114,148Z', n: 3, at: [[120.5, 171, 4]] },
    { d: 'M58,182 L132,182 L132,189 L58,189Z', n: 3, at: [[95, 185.5, 4]] },
    { d: el(108, 122, 40, 40), n: 1, at: [[137.9, 108.2, 4]] },
    { d: el(95, 128, 40, 40), n: 1, at: [[60.7, 137.2, 4], [129.3, 137.2, 4]] },
    { d: el(130.5, 128.0, 1.8, 1.8) },
    { d: el(125.7, 145.8, 1.8, 1.8) },
    { d: el(112.8, 158.7, 1.8, 1.8) },
    { d: el(95.0, 163.5, 1.8, 1.8) },
    { d: el(77.2, 158.7, 1.8, 1.8) },
    { d: el(64.3, 145.8, 1.8, 1.8) },
    { d: el(59.5, 128.0, 1.8, 1.8) },
    { d: el(64.3, 110.2, 1.8, 1.8) },
    { d: el(77.2, 97.3, 1.8, 1.8) },
    { d: el(95.0, 92.5, 1.8, 1.8) },
    { d: el(112.8, 97.3, 1.8, 1.8) },
    { d: el(125.7, 110.2, 1.8, 1.8) },
    { d: el(95, 128, 31, 31), n: 6, at: [[95, 107], [95, 149]] },
    { d: el(95, 128, 11, 11), n: 2, at: [[95, 128]] },
    { d: 'M142.3,198.7 L166.3,150.7 L171.7,153.3 L147.7,201.3Z', n: 3, at: [[162, 166, 3.4]] },
    { d: el(168.5, 149.5, 4.5, 4.5) },
    { d: 'M173.7,198.7 L149.7,150.7 L144.3,153.3 L168.3,201.3Z', n: 3, at: [[154, 166, 3.4]] },
    { d: el(146.5, 149.5, 4.5, 4.5) },
    { d: 'M14,207 L14,196 Q55,190 95,195 T176,193 L176,207Z', n: 5, at: [[30, 201.5], [100, 201.5]] }
  ];

  V.add({
    id: 'khai-giang', group: 'su-kien', name: 'Khai giảng', date: '5/9',
    color: { main: '#3A8DDE', soft: '#EAF4FD', accent: '#FFC23D', title: '#E0453A', wall: '#2F7FC6' },
    corner: ['kg_trong', 'kg_chumBong'],
    sheets: [
      { type: 'kg_gioi', id: 'gioi-thieu-ban-than', name: 'Giới thiệu bản thân', tag: 'Làm quen · ngày đầu',
        title: 'Bé giới thiệu bản thân', sub: 'Bé dán ảnh hoặc vẽ mình, kể tên ở nhà, cô giáo, tuổi và điều bé thích nhất',
        likes: [['tm_bong', 'quả bóng'], ['gt_oto', 'ô tô'], ['gau', 'gấu bông'], ['kg_butMau', 'vẽ tranh'], ['kg_sachVo', 'đọc sách'], ['mh_kem', 'ăn kem'], ['bt_tao', 'quả táo'], ['dv_meo', 'mèo con']],
        guide: 'Cô viết giúp tên ở nhà và tên cô giáo, bé tự vẽ chân dung, khoanh số tuổi và điều bé thích, rồi kể cho các bạn mới nghe.',
        steps: ['Dán ảnh hoặc vẽ chân dung', 'Khoanh tuổi, điều bé thích', 'Kể cho bạn mới nghe'] },
      { type: 'tonet', id: 'to-net-den-truong', name: 'Tô nét ngày khai giảng', tag: 'Luyện nét',
        title: 'Tô nét ngày khai giảng', sub: 'Bé tô theo nét chấm từ hình bên trái sang hình bên phải',
        rows: [['kg_chaoCo', 'thang', 'kg_congTruong'], ['kg_butMau', 'song', 'kg_sachVo'], ['kg_bongXanh', 'cau', 'kg_chumBong'], ['tm_banTrai', 'rang', 'kg_trong'], ['kg_sao', 'vong', 'kg_co']],
        guide: 'Bé đặt bút ở chấm đỏ, tô theo nét chấm từ trái sang phải, không nhấc bút. Bé nhỏ có thể đưa ngón tay theo nét trước.',
        steps: ['Đặt bút ở chấm đỏ', 'Tô từ trái sang phải', 'Tô màu hình hai đầu'] },
      { type: 'bong', id: 'hinh-va-bong', name: 'Hình và bóng', tag: 'Nối hình với bóng',
        title: 'Hình và bóng', sub: 'Bé nối mỗi đồ vật ngày khai giảng với chiếc bóng giống hệt nó',
        items: ['kg_trong', 'kg_chuong', 'kg_cap', 'kg_co', 'kg_dongPhuc'],
        guide: 'Cô gợi ý bé nhìn đặc điểm nổi bật của bóng như dùi trống, quai cặp, cán cờ, tay áo, rồi kẻ đường nối hai chấm.',
        steps: ['Quan sát đồ vật', 'Tìm bóng giống hình', 'Nối hai chấm'] },
      { type: 'tonho', id: 'to-nhat-nho-nhat', name: 'To nhất, nhỏ nhất', tag: 'So sánh to – nhỏ',
        title: 'To nhất, nhỏ nhất', sub: 'Bé khoanh tròn hình to nhất, gạch chân hình nhỏ nhất trong mỗi hàng',
        rows: ['kg_bongBay', 'kg_trong', 'kg_cap', 'kg_sao'],
        guide: 'Cô cho bé so sánh từng hàng và nói: “Cái này to nhất, cái này nhỏ nhất.” Sau đó bé khoanh hình to nhất, gạch chân hình nhỏ nhất.',
        steps: ['So sánh cả hàng', 'Khoanh hình to nhất', 'Gạch chân hình nhỏ nhất'] },
      { type: 'dem', id: 'dem-do-trang-tri', name: 'Đếm đồ trang trí lễ khai giảng', tag: 'Đếm số 1–7',
        title: 'Đếm đồ trang trí', sub: 'Sân trường ngày khai giảng thật đẹp! Bé đếm rồi khoanh tròn số đúng',
        rows: [['kg_co', 4], ['kg_bongBay', 6], ['kg_chuong', 3], ['kg_hoa', 5]],
        guide: 'Cô cho bé gọi tên từng đồ trang trí (lá cờ, bóng bay, chuông, bó hoa), chỉ tay đếm từng hình rồi khoanh tròn số đúng.',
        steps: ['Gọi tên đồ trang trí', 'Chỉ tay đếm', 'Khoanh tròn số đúng'] },
      { type: 'nhieuit', id: 'nhieu-hon-it-hon', name: 'Bên nào nhiều hơn?', tag: 'Nhiều – ít',
        title: 'Bên nào nhiều hơn?', sub: 'Bé đếm hai nhóm rồi đánh dấu vào ô dưới nhóm nhiều hơn',
        rows: [['kg_co', 3, 5], ['kg_bongXanh', 4, 2], ['kg_sao', 6, 3], ['kg_cap', 2, 4]],
        guide: 'Cô cho bé đếm từng nhóm hoặc nối mỗi hình bên trái với một hình bên phải. Nhóm còn thừa hình là nhóm nhiều hơn.',
        steps: ['Đếm hai nhóm', 'So sánh nhiều – ít', 'Đánh dấu nhóm nhiều hơn'] },
      { type: 'kg_noi', id: 'noi-so-ngoi-sao', name: 'Nối số ngôi sao', tag: 'Nối số 1–10',
        title: 'Nối số ngôi sao', sub: 'Bé nối các chấm theo thứ tự từ 1 đến 10 để được ngôi sao khai giảng',
        pts: (function(){ var p = []; for (var i = 0; i < 10; i++) { var a = (-90 + i * 36) * Math.PI / 180, q = i % 2 ? 29 : 66; p.push([f(95 + q * Math.cos(a)), f(146 + q * Math.sin(a))]); } return p; })(),
        center: [95, 146], dist: 7.4,
        hint: 'M81,145 Q85,140 89,145 M101,145 Q105,140 109,145 M88,155 Q95,161 102,155',
        deco: [['kg_bongBay', 26, 66, 22], ['kg_bongXanh', 164, 66, 22], ['kg_chumBong', 27, 212, 22], ['kg_trong', 163, 212, 22]],
        guide: 'Bé đặt bút ở chấm đỏ số 1, đếm to và nối lần lượt đến số 10, rồi nối số 10 về số 1. Xong, bé tô màu ngôi sao.',
        steps: ['Bắt đầu ở chấm đỏ số 1', 'Nối theo thứ tự đến 10', 'Tô màu ngôi sao'] },
      { type: 'ghepnua', id: 'ghep-nua-hinh', name: 'Ghép nửa hình', tag: 'Ghép hình',
        title: 'Ghép nửa hình', sub: 'Bé nối nửa bên trái với nửa bên phải của cùng một hình',
        items: ['kg_cap', 'kg_chuong', 'kg_bongVang', 'kg_trong', 'kg_sao'],
        guide: 'Cô cho bé gọi tên nửa hình bên trái, tìm nửa còn lại bên phải có cùng màu và chi tiết, rồi nối hai chấm với nhau.',
        steps: ['Gọi tên nửa hình', 'Tìm nửa còn lại', 'Nối hai chấm'] },
      { type: 'kg_chon', id: 'do-dung-mang-toi-lop', name: 'Đồ dùng nào mang tới lớp?', tag: 'Chọn đúng – sai',
        title: 'Đồ dùng nào mang tới lớp?', sub: 'Bé khoanh tròn đồ dùng mang tới lớp, gạch chéo đồ vật để ở nhà',
        items: [['kg_cap', 'cặp sách', 1], ['kg_binhNuoc', 'bình nước', 1], ['kg_dongPhuc', 'đồng phục', 1], ['kg_butMau', 'bút chì màu', 1], ['kg_sachVo', 'sách vở', 1], ['nh_mu', 'mũ', 1], ['nn_noi', 'cái nồi', 0], ['nn_bua', 'cái búa', 0], ['dv_meo', 'mèo cưng', 0]],
        guide: 'Cô hỏi bé: “Đến lớp, bé cần mang gì?” Bé khoanh tròn đồ dùng cần mang, gạch chéo đồ vật để ở nhà và nói vì sao.',
        steps: ['Gọi tên đồ vật', 'Khoanh đồ mang tới lớp', 'Gạch đồ để ở nhà'] },
      { type: 'phanloai', id: 'cat-vao-cap-hay-trang-tri', name: 'Cất vào cặp hay trang trí?', tag: 'Phân loại',
        title: 'Cất vào cặp hay trang trí?', sub: 'Đồ dùng học tập cất vào cặp, đồ trang trí treo ở cổng trường',
        items: [['kg_sachVo', 0], ['kg_butMau', 0], ['tm_hopMau', 0], ['kg_bongBay', 1], ['kg_co', 1], ['kg_hoa', 1]],
        targets: [{ ic: 'kg_cap', size: 46, label: 'Cặp sách' }, { ic: 'kg_congTruong', size: 50, label: 'Cổng trường' }],
        guide: 'Cô hỏi bé: “Đồ vật nào dùng để học, đồ vật nào để trang trí ngày lễ?” Bé nối đồ học tập với cặp, đồ trang trí với cổng trường.',
        steps: ['Gọi tên đồ vật', 'Chia đồ học, đồ trang trí', 'Nối đúng chỗ'] },
      { type: 'kg_khacNhom', id: 'hinh-nao-khac-nhom', name: 'Hình nào khác nhóm?', tag: 'Tư duy · phân nhóm',
        title: 'Hình nào khác nhóm?', sub: 'Mỗi hàng có một hình không cùng nhóm với các hình còn lại. Bé khoanh tròn hình đó',
        rows: [['kg_bongBay', 'kg_bongBay', 'kg_sao', 'kg_bongBay', 'kg_bongBay'], ['kg_co', 'kg_co', 'kg_co', 'kg_co', 'kg_chuong'],
          ['kg_bongXanh', 'kg_trong', 'kg_bongBay', 'kg_bongVang', 'kg_bongXanh'], ['kg_sachVo', 'kg_butMau', 'nn_noi', 'kg_cap', 'tm_hopMau'],
          ['tm_banTrai', 'tm_banGai', 'tm_coGiao', 'kg_binhNuoc', 'kg_chaoCo']],
        guide: 'Cô cùng bé gọi tên các hình trong hàng rồi hỏi: “Hình nào không cùng nhóm với các hình còn lại? Vì sao?” Bé nói lý do rồi khoanh tròn.',
        steps: ['Gọi tên các hình', 'Tìm hình khác nhóm', 'Khoanh tròn, nói lý do'] },
      { type: 'me', id: 'bong-bay-ve-chum', name: 'Bóng bay về với các bạn', tag: 'Mê cung',
        title: 'Bóng bay về với các bạn', sub: 'Bé giúp quả bóng bay nhỏ tìm đường về với chùm bóng ở sân trường',
        from: 'kg_bongBay', to: 'kg_chumBong', cols: 8, rows: 10,
        guide: 'Bé dùng ngón tay dò đường trước, sau đó mới vẽ bằng bút chì theo lối trắng, không vẽ xuyên qua tường.',
        steps: ['Dò đường bằng ngón tay', 'Vẽ bằng bút chì', 'Tô màu bóng bay'] },
      { type: 'tomau', id: 'to-mau-trong-truong', name: 'Tô màu trống trường', tag: 'Tô màu theo số',
        title: 'Tô màu trống trường', sub: 'Bé tô màu theo số, mỗi số là một màu ở bảng phía dưới',
        pic: 'kg_trongTruong',
        legend: [[1, '#F25C54', 'đỏ'], [2, '#FFD23F', 'vàng'], [3, '#A0663E', 'nâu'], [4, '#4FA8E8', 'xanh dương'], [5, '#6CC551', 'xanh lá'], [6, '#FFE7C2', 'kem']],
        guide: 'Cô cho bé đọc số trong từng phần, tìm màu ở bảng rồi tô kín, không lem. Mây, cán cờ, đinh và đầu dùi bé tô tuỳ thích.',
        steps: ['Đọc số trong hình', 'Tìm màu ở bảng', 'Tô kín, không lem'] },
      { type: 'quyluat', id: 'quy-luat', name: 'Hình nào tiếp theo?', tag: 'Quy luật',
        title: 'Hình nào tiếp theo?', sub: 'Bé tìm quy luật rồi khoanh tròn hình đúng ở bên phải',
        rows: [
          { seq: ['kg_bongBay', 'kg_sao', 'kg_bongBay', 'kg_sao', 'kg_bongBay'], ans: 'kg_sao', alt: 'kg_chuong' },
          { seq: ['kg_co', 'kg_trong', 'kg_co', 'kg_trong', 'kg_co'], ans: 'kg_trong', alt: 'kg_chuong' },
          { seq: ['kg_cap', 'kg_cap', 'kg_sachVo', 'kg_cap', 'kg_cap'], ans: 'kg_sachVo', alt: 'kg_cap' },
          { seq: ['kg_sao', 'kg_hoa', 'kg_hoa', 'kg_sao', 'kg_hoa'], ans: 'kg_hoa', alt: 'kg_sao' },
          { seq: ['kg_chuong', 'kg_sao', 'kg_co', 'kg_chuong', 'kg_sao'], ans: 'kg_co', alt: 'kg_chuong' }],
        guide: 'Cô cùng bé đọc to tên các hình theo hàng (bóng bay, ngôi sao, bóng bay…) để bé nghe ra quy luật, rồi khoanh hình đúng.',
        steps: ['Đọc to tên hình', 'Tìm quy luật', 'Khoanh hình đúng'] },
      { type: 'kg_tkb', id: 'thoi-khoa-bieu-hinh-anh', name: 'Thời khoá biểu hình ảnh', tag: 'Sắp xếp thứ tự 1–4 · 4–5 tuổi',
        title: 'Thời khoá biểu của bé', sub: 'Bé viết số 1, 2, 3, 4 vào ô theo thứ tự việc làm trước, làm sau',
        parts: [
          { label: 'Sáng khai giảng', cards: [['kg_dongPhuc', 'Mặc đồng phục'], ['kg_chaoCo', 'Chào cô, chào bạn'], ['kg_co', 'Chào cờ'], ['kg_trong', 'Đánh trống']] },
          { label: 'Một ngày ở lớp', cards: [['kg_gocLop', 'Chơi ở góc lớp'], ['bat', 'Ăn trưa'], ['kg_ngu', 'Ngủ trưa'], ['nha', 'Về nhà']] }],
        guide: 'Cô kể lại buổi lễ và một ngày ở lớp, hỏi bé việc nào làm trước, việc nào làm sau, rồi bé viết hoặc chấm số vào ô.',
        steps: ['Xem từng thẻ hình', 'Nói việc trước, việc sau', 'Viết số 1–4 vào ô'] },
      { type: 'kg_duong', id: 'duong-toi-truong', name: 'Đường tới trường', tag: 'Đường đi theo số 1–20 · 5–6 tuổi',
        title: 'Đường tới trường', sub: 'Bé tô màu các ô số theo thứ tự để đưa bạn nhỏ tới cổng trường',
        cols: 7, rows: 8, from: 'kg_chaoCo', to: 'kg_congTruong',
        path: [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [1, 2], [1, 3], [1, 4], [2, 4], [3, 4], [3, 3], [4, 3], [5, 3], [5, 4], [5, 5], [4, 5], [4, 6], [4, 7], [5, 7], [6, 7]],
        guide: 'Cô cùng bé tìm số 1, rồi tìm số 2 ở ô sát bên, cứ thế đến 20. Bé tô màu từng ô hoặc nối các ô bằng bút chì.',
        steps: ['Tìm số 1', 'Tìm số tiếp theo ở ô sát bên', 'Tô màu đến số 20'] },
      { type: 'kg_noi', id: 'noi-so-chiec-cap', name: 'Nối số chiếc cặp', tag: 'Nối số 1–20 · 5–6 tuổi',
        title: 'Nối số chiếc cặp', sub: 'Bé nối các chấm từ 1 đến 20 để được chiếc cặp đi học mới',
        pts: [[36, 104], [57, 100], [74, 100], [74, 79], [95, 76], [116, 79], [116, 100], [133, 100], [154, 104], [156, 128], [156, 154], [156, 180], [152, 202], [124, 206], [95, 206], [66, 206], [38, 202], [34, 180], [34, 154], [34, 128]],
        center: [95, 150], dist: 6.4,
        off: { 1: [0, -1], 2: [-1, .25], 3: [-.75, -.65], 4: [0, -1], 5: [.75, -.65], 6: [1, .25], 7: [0, -1] },
        hint: 'M74,100 L116,100 M84,100 L84,89 Q84,86 87,86 L103,86 Q106,86 106,89 L106,100 M34,140 C70,148 120,148 156,140 M89,140 L101,140 L101,154 L89,154 Z',
        deco: [['kg_sachVo', 28, 66, 22], ['kg_butMau', 162, 66, 22]],
        guide: 'Bé đặt bút ở chấm đỏ số 1, nối lần lượt đến 20 rồi nối về số 1. Xong, bé vẽ thêm hình trang trí và tô màu chiếc cặp.',
        steps: ['Bắt đầu ở chấm đỏ số 1', 'Nối theo thứ tự đến 20', 'Trang trí, tô màu cặp'] },
      { type: 'khac', id: 'tim-diem-khac', name: 'Tìm điểm khác nhau', tag: 'Quan sát',
        title: 'Tìm điểm khác nhau', sub: 'Hai bức tranh sân trường ngày khai giảng có 5 điểm khác nhau',
        bg: 'rung',
        items: [['kg_congTruong', 30, 40, 46], ['kg_co', 68, 44, 30], ['kg_trong', 102, 52, 28], ['kg_chumBong', 130, 31, 28], ['kg_banMoi', 151, 62, 26], ['kg_hoa', 79, 70, 14], ['kg_cap', 60, 72, 12]],
        diffs: [{ i: 6, op: 'bo' }, { i: 3, op: 'doi', ic: 'kg_bongXanh' }, { i: 1, op: 'lat' }, { i: 2, op: 'co', s: 19 }, { op: 'them', it: ['kg_sao', 100, 16, 11] }],
        guide: 'Cô cho bé so sánh từng góc của hai bức tranh, tìm được điểm nào thì khoanh ở tranh dưới và tô một ô tròn.',
        steps: ['So sánh từng góc tranh', 'Khoanh điểm khác', 'Tô ô tròn'] },
      { type: 'quyluat', id: 'quy-luat-kho', name: 'Quy luật khai giảng', tag: 'Quy luật · khó',
        title: 'Quy luật khai giảng', sub: 'Quy luật dài hơn rồi đấy! Bé tìm và khoanh tròn hình tiếp theo',
        rows: [
          { seq: ['kg_bongBay', 'kg_chuong', 'kg_cap', 'kg_bongBay', 'kg_chuong'], ans: 'kg_cap', alt: 'kg_bongBay' },
          { seq: ['kg_dongPhuc', 'kg_dongPhuc', 'kg_cap', 'kg_cap', 'kg_dongPhuc'], ans: 'kg_dongPhuc', alt: 'kg_cap' },
          { seq: ['kg_trong', 'kg_co', 'kg_hoa', 'kg_trong', 'kg_co'], ans: 'kg_hoa', alt: 'kg_trong' },
          { seq: ['kg_sao', 'kg_sao', 'kg_chuong', 'kg_sao', 'kg_sao'], ans: 'kg_chuong', alt: 'kg_sao' },
          { seq: ['kg_butMau', 'kg_sachVo', 'kg_sachVo', 'kg_butMau', 'kg_sachVo'], ans: 'kg_sachVo', alt: 'kg_butMau' }],
        guide: 'Cô che bớt, cho bé đọc to từng nhóm lặp lại (trống, cờ, hoa, rồi lại trống, cờ…) để tìm khuôn mẫu, rồi khoanh hình đúng.',
        steps: ['Đọc to tên hình', 'Tìm nhóm lặp lại', 'Khoanh hình đúng'] },
      { type: 'tochu', id: 'to-chu-khai-giang', name: 'Tô chữ ngày khai giảng', tag: 'Tô chữ · 5–6 tuổi',
        title: 'Tô chữ ngày khai giảng', sub: 'Bé đọc to rồi tô theo nét chấm tên những đồ vật trong ngày khai giảng',
        rows: [['kg_co', 'cờ'], ['kg_hoa', 'hoa'], ['kg_sao', 'sao'], ['kg_cap', 'cặp'], ['kg_sachVo', 'sách']],
        guide: 'Dành cho bé 5–6 tuổi: cô đọc mẫu, bé đọc theo, cô cầm tay bé tô chữ đầu tiên, sau đó bé tự tô các chữ còn lại đúng chiều nét.',
        steps: ['Đọc to tiếng', 'Nhìn chữ mẫu màu đỏ', 'Tô theo nét chấm'] }
    ]
  });

  /* Xếp các sự kiện theo năm học (tháng 9 → tháng 8); ngày dạng "ngày/tháng", sự kiện không rõ ngày giữ thứ tự cũ ở cuối. */
  var G = PSK.groups.filter(function(g){ return g.id === 'su-kien'; })[0];
  if (G) {
    var key = function(e, i){ var m = /^(\d{1,2})\/(\d{1,2})/.exec(e.date || ''); return m ? ((+m[2] + 3) % 12) * 100 + (+m[1]) : 5000 + i; };
    G.items = G.items.map(function(e, i){ return [key(e, i), i, e]; }).sort(function(a, b){ return a[0] - b[0] || a[1] - b[1]; }).map(function(x){ return x[2]; });
  }
})();
