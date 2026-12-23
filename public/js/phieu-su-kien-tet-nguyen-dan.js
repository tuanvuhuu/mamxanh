/* Phiếu học tập – Sự kiện Tết Nguyên đán (20 phiếu). Dữ liệu cho bộ sinh phieu-su-kien-ve.js; hình tiền tố nd_ ở cuối phieu-su-kien-hinh.js.
   File này đăng ký thêm 6 dạng bài riêng (tiền tố nd_): nd_cong, nd_dovui, nd_demnguoc, nd_noicham, nd_duongdi, nd_luoi. */
(function(){
  var V = PSK.ve, T = V.types, ic = V.ic, BR = '#3a2620', A = { x: 10, y: 46, w: 170, h: 186 };
  function f(n){ return Math.round(n * 100) / 100; }
  function esc(t){ return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function tx(x, y, s, size, o){
    o = o || {};
    return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (o.a || 'middle') + '" font-family="' + (o.b ? "'Baloo 2', sans-serif" : "'Nunito', sans-serif") + '" font-weight="' + (o.w || 800) + '" font-size="' + size + '" fill="' + (o.fill || '#2b2b2b') + '"' + (o.x || '') + '>' + esc(s) + '</text>';
  }
  function rect(x, y, w, h, rx, fill, st, sw, x2){ return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + rx + '" fill="' + fill + '" stroke="' + st + '" stroke-width="' + (sw || .6) + '"' + (x2 || '') + '/>'; }
  function wrap(s, n){
    var out = [''];
    s.split(' ').forEach(function(x){ var L = out[out.length - 1]; if ((L + ' ' + x).trim().length > n && L) out.push(x); else out[out.length - 1] = (L ? L + ' ' : '') + x; });
    return out;
  }
  /* chia đôi câu ngắn thành hai dòng dài gần bằng nhau (không để một chữ lẻ loi ở dòng dưới) */
  function half(s, n){
    if (s.length <= n) return [s];
    var w = s.split(' '), best = null;
    for (var i = 1; i < w.length; i++) { var a = w.slice(0, i).join(' '), b = w.slice(i).join(' '), d = Math.abs(a.length - b.length); if (!best || d < best[0]) best = [d, a, b]; }
    return [best[1], best[2]];
  }
  function shuffle(a, r){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* bảng màu chú thích (dùng chung cho tô màu dạng lưới) */
  function legend(c, L, y){
    var ws = L.map(function(x){ return 12 + x[2].length * 1.95; }), tot = ws.reduce(function(a, b){ return a + b; }, 0), gp = Math.min(8, (160 - tot) / (L.length - 1)), x0 = 95 - (tot + gp * (L.length - 1)) / 2, s = rect(10, y, 170, 18, 5, c.soft, c.main, .5);
    L.forEach(function(x, i){
      var cx = x0 + 5; x0 += ws[i] + gp;
      s += '<circle class="keep" cx="' + f(cx) + '" cy="' + (y + 9) + '" r="5" fill="' + x[1] + '" stroke="' + BR + '" stroke-width=".45"/>' +
        '<text class="keep" x="' + f(cx) + '" y="' + (y + 10.9) + '" text-anchor="middle" font-family="\'Baloo 2\', sans-serif" font-weight="800" font-size="5.4" fill="#fff" stroke="' + BR + '" stroke-width=".25">' + x[0] + '</text>' +
        tx(cx + 7, y + 10.3, x[2], 3.5, { a: 'start', w: 800, fill: '#333' });
    });
    return s;
  }

  /* Đếm và cộng: rows [['hinh', a, b], …] — hai nhóm hình, bé viết tổng vào ô */
  T.nd_cong = function(th, w){
    var c = th.color, n = w.rows.length, gap = 4, h = (A.h - gap * (n - 1)) / n, s = '';
    w.rows.forEach(function(row, i){
      var y = A.y + i * (h + gap), cy = y + h / 2, bh = h - 6;
      s += rect(10, y, 170, h, 5, c.soft, c.main, .5);
      [[14, row[1]], [86, row[2]]].forEach(function(g){
        var bx = g[0], k = g[1], bw = 60, sz = Math.min(bh - 6, (bw - 6 - 3 * (k - 1)) / k, 16);
        s += rect(bx, cy - bh / 2, bw, bh, 4, '#fff', '#e3d6cc', .4);
        for (var j = 0; j < k; j++) s += ic(row[0], bx + bw / 2 + (j - (k - 1) / 2) * (sz + 3), cy, sz, { fit: 1 });
      });
      s += tx(80, cy + 3.2, '+', 9, { b: 1, fill: c.title }) + tx(152, cy + 3.2, '=', 9, { b: 1, fill: c.title });
      s += rect(159, cy - 8, 16, 16, 3, '#fff', c.main, .7, ' stroke-dasharray="1.6 1.2"');
    });
    return s;
  };
  /* Đố vui chọn đáp án: rows [{ q: 'câu đố', opts: ['hinh', 'hinh', 'hinh'] }, …] */
  T.nd_dovui = function(th, w){
    var c = th.color, n = w.rows.length, gap = 3.5, h = (A.h - gap * (n - 1)) / n, s = '';
    w.rows.forEach(function(row, i){
      var y = A.y + i * (h + gap), cy = y + h / 2, L = wrap(row.q, 34), B = Math.min(26, h - 7);
      s += rect(10, y, 170, h, 5, c.soft, c.main, .5);
      s += '<circle cx="18.5" cy="' + f(cy) + '" r="4.2" fill="' + c.main + '" stroke="' + c.main + '" stroke-width=".4"/>' + tx(18.5, cy + 1.75, i + 1, 4.8, { b: 1, fill: '#fff' });
      L.forEach(function(t, j){ s += tx(26, cy + 1.3 + (j - (L.length - 1) / 2) * 5.4, t, 3.75, { a: 'start', w: 800, fill: '#333' }); });
      row.opts.forEach(function(it, j){
        var cx = 107 + j * 29.5;
        s += rect(cx - B / 2, cy - B / 2, B, B, 5, '#fff', '#e3d6cc', .45) + ic(it, cx, cy, B - 6, { fit: 1 });
      });
    });
    return s;
  };
  /* Lịch đếm ngược: cells [['nhãn ngày', 'hinh', 'việc làm'], …] (9 ô, lưới 3 x 3) */
  T.nd_demnguoc = function(th, w){
    var c = th.color, s = '', cw = (A.w - 8) / 3, chh = (A.h - 8) / 3;
    w.cells.forEach(function(cell, i){
      var x = A.x + (i % 3) * (cw + 4), y = A.y + Math.floor(i / 3) * (chh + 4), last = i === w.cells.length - 1;
      s += rect(x, y, cw, chh, 5, last ? '#FFF6D6' : c.soft, last ? c.accent : c.main, last ? .9 : .5);
      s += rect(x + 4, y + 3.5, cw - 15, 8, 4, last ? c.accent : c.main, 'none', 0) + tx(x + 4 + (cw - 15) / 2, y + 9.1, cell[0], 4, { b: 1, fill: '#fff' });
      s += '<circle cx="' + f(x + cw - 6) + '" cy="' + f(y + 7.5) + '" r="3.4" fill="#fff" stroke="' + c.main + '" stroke-width=".6"/>';
      s += ic(cell[1], x + cw / 2, y + 28.5, 24, { fit: 1 });
      half(cell[2], 22).forEach(function(t, j, a){ s += tx(x + cw / 2, y + 49 + j * 4.8 - (a.length - 1) * 2, t, 3.5, { w: 800, fill: '#333' }); });
    });
    return s;
  };
  /* Nối chấm theo số: pts [[x, y], …] (đơn vị mm trên trang), deco: hình vẽ sẵn, icons: [['hinh', x, y, cỡ], …] */
  T.nd_noicham = function(th, w){
    var c = th.color, s = w.deco || '', n = w.pts.length, cx = 0, cy = 0;
    w.pts.forEach(function(p){ cx += p[0] / n; cy += p[1] / n; });
    if (w.cx) { cx = w.cx; cy = w.cy; }
    (w.icons || []).forEach(function(q){ s += ic(q[0], q[1], q[2], q[3], { fit: 1 }); });
    w.pts.forEach(function(p, i){
      var dx = p[0] - cx, dy = p[1] - cy, d = Math.sqrt(dx * dx + dy * dy) || 1, o = (w.off && w.off[i]) || [dx / d * 6.2, dy / d * 5.6 + 1.4];
      s += '<circle class="keep" cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="1.5" fill="' + (i ? BR : '#F25C54') + '" stroke="' + BR + '" stroke-width=".3"/>';
      s += tx(p[0] + o[0], p[1] + o[1], i + 1, 4, { b: 1, fill: c.title });
    });
    return s;
  };
  /* Đường đi theo số: path [[cột, hàng], …] theo thứ tự 1, 2, 3…; cols, rows; from, to: hình hai đầu */
  T.nd_duongdi = function(th, w, r){
    var c = th.color, C = w.cols, R = w.rows, cs = Math.min(128 / C, 164 / R), x0 = 95 - C * cs / 2, y0 = A.y + (A.h - R * cs) / 2, N = w.path.length, s = '';
    var g = {}, k = function(x, y){ return x + ',' + y; };
    w.path.forEach(function(p, i){ g[k(p[0], p[1])] = i + 1; });
    /* số nhiễu: không được đứng cạnh ô có số liền trước (tránh rẽ nhầm đường) */
    for (var y = 0; y < R; y++) for (var x = 0; x < C; x++) {
      if (g[k(x, y)]) continue;
      var bad = {};
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function(v){ var q = g[k(x + v[0], y + v[1])]; if (q && w.path.some(function(p){ return p[0] === x + v[0] && p[1] === y + v[1]; })) bad[q + 1] = 1; });
      var val; do { val = 2 + Math.floor(r() * (N - 2)); } while (bad[val]);
      g[k(x, y)] = -val;
    }
    for (y = 0; y < R; y++) for (x = 0; x < C; x++) {
      var v = g[k(x, y)], cx = x0 + x * cs + cs / 2, cy = y0 + y * cs + cs / 2, end = v === 1 || v === N;
      s += rect(x0 + x * cs + .8, y0 + y * cs + .8, cs - 1.6, cs - 1.6, 2.5, end ? '#FFF6D6' : '#fff', end ? c.accent : c.main, end ? .9 : .5);
      s += tx(cx, cy + 2.3, Math.abs(v), 6.4, { b: 1, fill: end ? c.title : '#444' });
    }
    var a = w.path[0], b = w.path[N - 1];
    s += ic(w.from, x0 - 11, y0 + a[1] * cs + cs / 2, 16, { fit: 1 }) + ic(w.to, x0 + C * cs + 11, y0 + b[1] * cs + cs / 2, 16, { fit: 1 });
    return s;
  };
  /* Tô màu theo số dạng lưới: grid ['1122…', …] mỗi chữ số là một ô; legend như tô màu theo số */
  T.nd_luoi = function(th, w){
    var c = th.color, R = w.grid.length, C = w.grid[0].length, cs = Math.min(150 / C, 154 / R), x0 = 95 - C * cs / 2, y0 = 50 + (156 - R * cs) / 2, s = '';
    w.grid.forEach(function(row, y){
      row.split('').forEach(function(d, x){
        s += '<rect x="' + f(x0 + x * cs) + '" y="' + f(y0 + y * cs) + '" width="' + f(cs) + '" height="' + f(cs) + '" fill="#fff" stroke="#8d7b74" stroke-width=".3"/>';
        s += tx(x0 + x * cs + cs / 2, y0 + y * cs + cs / 2 + cs * .17, d, f(cs * .46), { b: 1, w: 700, fill: '#666' });
      });
    });
    s += '<rect class="keep" x="' + f(x0) + '" y="' + f(y0) + '" width="' + f(C * cs) + '" height="' + f(R * cs) + '" fill="none" stroke="' + BR + '" stroke-width=".7"/>';
    return s + legend(c, w.legend, 211);
  };

  /* Tranh tô màu theo số: đèn lồng, hoa đào, hoa mai, bao lì xì, bánh chưng */
  function hoa(cx, cy, rho, r){
    var d = '', i;
    function P(a){ a = a * Math.PI / 180; return (cx + Math.cos(a) * rho).toFixed(1) + ',' + (cy + Math.sin(a) * rho).toFixed(1); }
    for (i = 0; i < 5; i++) { var a = -126 + i * 72; d += (i ? ' ' : 'M' + P(a)) + ' A' + r + ',' + r + ' 0 1,1 ' + P(a + 72); }
    return d + 'Z';
  }
  function tron(cx, cy, r){ return 'M' + (cx - r) + ',' + cy + ' a' + r + ',' + r + ' 0 1,0 ' + 2 * r + ',0 a' + r + ',' + r + ' 0 1,0 ' + -2 * r + ',0Z'; }
  function elip(cx, cy, rx, ry){ return 'M' + (cx - rx) + ',' + cy + ' a' + rx + ',' + ry + ' 0 1,0 ' + 2 * rx + ',0 a' + rx + ',' + ry + ' 0 1,0 ' + -2 * rx + ',0Z'; }
  V.pics.nd_denLongTet = [
    { l: 'M95,64 L95,84 M36,87 C37,94 39,98 40,102 M154,87 C153,94 151,98 150,102' },
    { d: elip(95, 128, 38, 34), n: 1, at: [[70, 128], [120, 128]] },
    { d: 'M84,95.4 C73,108 73,148 84,160.6 L106,160.6 C117,148 117,108 106,95.4Z', n: 5, at: [[95, 128]] },
    { d: 'M82,84 L108,84 Q110,84 110,86 L110,96 L80,96 L80,86 Q80,84 82,84Z', n: 2, at: [[95, 90, 4]] },
    { d: 'M80,159 L110,159 L110,168 Q110,170 108,170 L82,170 Q80,170 80,168Z', n: 2, at: [[95, 164.5, 4]] },
    { d: 'M89,170 L101,170 L105,196 L85,196Z', n: 2, at: [[95, 186]] },
    { l: 'M91,175 L89.5,194 M99,175 L100.5,194' },
    { d: hoa(36, 72, 8.4, 7), n: 4, at: [[36, 60.6, 3.8]] },
    { d: tron(36, 72, 4.8), n: 2, at: [[36, 72, 3.6]] },
    { d: hoa(40, 112, 6, 5), n: 4, at: [[40, 103.8, 3.2]] },
    { d: tron(40, 112, 3.6), n: 2, at: [[40, 112, 3]] },
    { d: hoa(154, 72, 8.4, 7), n: 2, at: [[154, 60.6, 3.8]] },
    { d: tron(154, 72, 4.8), n: 5, at: [[154, 72, 3.6]] },
    { d: hoa(150, 112, 6, 5), n: 2, at: [[150, 103.8, 3.2]] },
    { d: tron(150, 112, 3.6), n: 5, at: [[150, 112, 3]] },
    { d: 'M25,152 L49,152 Q52,152 52,155 L52,193 Q52,196 49,196 L25,196 Q22,196 22,193 L22,155 Q22,152 25,152Z', n: 1, at: [[37, 188]] },
    { d: 'M22,156 L37,167 L52,156 L52,155 Q52,152 49,152 L25,152 Q22,152 22,155Z', n: 1, at: [[37, 157.6, 3.6]] },
    { d: tron(37, 172, 4.6), n: 2, at: [[37, 172, 3.6]] },
    { d: 'M141,162 L165,162 Q168,162 168,165 L168,189 Q168,192 165,192 L141,192 Q138,192 138,189 L138,165 Q138,162 141,162Z', n: 3, at: [[145.5, 168.5, 3.8], [160.5, 168.5, 3.8], [145.5, 185.5, 3.8], [160.5, 185.5, 3.8]] },
    { d: 'M150.5,162 L155.5,162 L155.5,192 L150.5,192Z', n: 1 },
    { d: 'M138,174.5 L168,174.5 L168,179.5 L138,179.5Z', n: 1 }
  ];

  /* Bánh chưng dạng lưới 12 x 12: 4 nền, 1 viền lá, 2 ruột lá, 3 lạt đỏ */
  var BC = [];
  for (var y = 0; y < 12; y++) {
    var row = '';
    for (var x = 0; x < 12; x++) row += (y === 0 || y === 11 || x === 0 || x === 11) ? '4' : (x === 4 || x === 7 || y === 4 || y === 7) ? '3' : (y === 1 || y === 10 || x === 1 || x === 10) ? '1' : '2';
    BC.push(row);
  }

  /* Đèn lồng nối chấm (18 chấm cách đều theo viền): nắp trên, thân bầu dục, nắp dưới (tâm 95, 134) */
  function E(t){ t = t * Math.PI / 180; return [f(95 + 54 * Math.cos(t)), f(134 + 44 * Math.sin(t))]; }
  var LP = [[80, 76], [110, 76], [110, 92]].concat([-50, -25, 0, 25, 50].map(E), [[110, 176], [110, 190], [80, 190], [80, 176]], [130, 155, 180, 205, 230].map(E), [[80, 92]]);

  V.add({
    id: 'tet-nguyen-dan', group: 'su-kien', name: 'Tết Nguyên đán', date: 'Tết',
    color: { main: '#E0393E', soft: '#FFF0F2', accent: '#F2B705', title: '#C8102E' },
    corner: ['mx_hoaDao', 'nd_denLong'],
    sheets: [
      { type: 'dem', id: 'dem-do-tet', name: 'Đếm đồ ngày Tết', tag: 'Đếm số 1–5',
        title: 'Đếm đồ ngày Tết', sub: 'Bé đếm số hình trong mỗi hàng rồi khoanh tròn số đúng',
        rows: [['nd_liXi', 3], ['nd_denLong', 2], ['nd_banhChung', 4], ['mx_hoaMai', 5]],
        guide: 'Cô cho bé gọi tên từng hình (bao lì xì, đèn lồng, bánh chưng, hoa mai), chỉ tay đếm từng hình rồi khoanh tròn số đúng.',
        steps: ['Gọi tên hình', 'Chỉ tay đếm', 'Khoanh tròn số đúng'] },
      { type: 'bong', id: 'hinh-va-bong', name: 'Hình và bóng ngày Tết', tag: 'Nối hình với bóng',
        title: 'Hình và bóng ngày Tết', sub: 'Bé nối mỗi hình với chiếc bóng giống hệt nó',
        items: ['nd_caChep', 'nd_de', 'nd_lan', 'nd_quat', 'nd_denLong'],
        guide: 'Cô gợi ý bé nhìn đặc điểm nổi bật như đuôi cá chép, sừng con dê, bờm lân, chậu cây quất, rồi kẻ đường nối hai chấm.',
        steps: ['Quan sát hình', 'Tìm bóng giống hình', 'Nối hai chấm'] },
      { type: 'tonho', id: 'to-nhat-nho-nhat', name: 'To nhất, nhỏ nhất', tag: 'So sánh to – nhỏ',
        title: 'To nhất, nhỏ nhất', sub: 'Bé khoanh tròn hình to nhất, gạch chân hình nhỏ nhất',
        rows: ['nd_denLong', 'nd_banhChung', 'nd_duaHau', 'nd_quat'],
        guide: 'Cô cho bé so sánh từng hàng và nói: hình này to nhất, hình này nhỏ nhất. Sau đó bé khoanh tròn hình to nhất và gạch chân hình nhỏ nhất.',
        steps: ['So sánh từng hàng', 'Khoanh hình to nhất', 'Gạch chân hình nhỏ nhất'] },
      { type: 'nhieuit', id: 'nhieu-hon-it-hon', name: 'Bên nào nhiều hơn?', tag: 'Nhiều – ít',
        title: 'Bên nào nhiều hơn?', sub: 'Bé đếm hai nhóm rồi đánh dấu vào ô dưới nhóm nhiều hơn',
        rows: [['nd_liXi', 3, 5], ['nd_banhTet', 4, 2], ['mx_hoaDao', 6, 4], ['nd_caChep', 2, 3]],
        guide: 'Cô cho bé đếm từng nhóm hoặc nối mỗi hình bên trái với một hình bên phải. Nhóm còn thừa hình là nhóm nhiều hơn, bé đánh dấu vào ô bên dưới.',
        steps: ['Đếm từng nhóm', 'So sánh hai nhóm', 'Đánh dấu nhóm nhiều hơn'] },
      { type: 'tonet', id: 'to-net-don-tet', name: 'Tô nét đón Tết', tag: 'Tô nét',
        title: 'Tô nét đón Tết', sub: 'Bé tô theo nét chấm để đưa các bạn đến với đồ Tết',
        rows: [['nd_beTrai', 'thang', 'nd_liXi'], ['nd_caChep', 'song', 'nd_ongTao'], ['nd_lan', 'rang', 'nd_denLong'], ['nd_de', 'cau', 'nd_quat'], ['nd_beGai', 'vong', 'mx_hoaDao']],
        guide: 'Bé đặt bút ở chấm đỏ, tô theo nét chấm từ trái sang phải, không nhấc bút. Bé nhỏ có thể dùng ngón tay đi theo nét trước khi tô bằng bút.',
        steps: ['Đặt bút ở chấm đỏ', 'Tô từ trái sang phải', 'Tô màu hình'] },
      { type: 'me', id: 'be-di-chuc-tet', name: 'Bé đi chúc Tết ông', tag: 'Mê cung · dễ',
        title: 'Bé đi chúc Tết ông', sub: 'Bé giúp bạn nhỏ mặc áo dài tìm đường đến chúc Tết ông',
        from: 'nd_beGai', to: 'ong', cols: 6, rows: 8,
        guide: 'Cô hỏi bé: Mùng 1 Tết, bé chúc ông bà điều gì? Bé dò đường bằng ngón tay trước, sau đó vẽ bằng bút chì theo lối đi.',
        steps: ['Dò đường bằng ngón tay', 'Vẽ bằng bút chì', 'Nói một lời chúc Tết'] },
      { type: 'ghepnua', id: 'ghep-nua-hinh', name: 'Ghép nửa hình', tag: 'Ghép nửa hình',
        title: 'Ghép nửa hình ngày Tết', sub: 'Bé nối nửa trái với nửa phải để được hình đúng',
        items: ['nd_caChep', 'nd_lan', 'nd_de', 'nd_quat', 'nd_beGai'],
        guide: 'Cô cho bé chú ý màu sắc và hình dáng của từng nửa để tìm hai nửa khớp nhau, rồi nối chấm bên trái với chấm bên phải.',
        steps: ['Quan sát nửa hình', 'Tìm nửa còn lại', 'Nối hai chấm'] },
      { type: 'phanloai', id: 'mon-an-do-trang-tri', name: 'Món ăn hay đồ trang trí?', tag: 'Phân loại',
        title: 'Món ăn hay đồ trang trí?', sub: 'Bé nối món ăn ngày Tết với mâm quả, đồ trang trí với cây quất',
        items: [['nd_banhChung', 0], ['nd_cauDoi', 1], ['nd_duaHau', 0], ['nd_denLong', 1], ['nd_banhTet', 0], ['nd_phao', 1]],
        targets: [{ ic: 'nd_mamNguQua', size: 56, label: 'Món ăn ngày Tết' }, { ic: 'nd_quat', size: 56, label: 'Đồ trang trí' }],
        guide: 'Cô hỏi bé: Món nào để ăn, đồ nào để trang trí ngày Tết? Bé nối vào đúng nhóm. Cô nhắc: dây pháo là pháo giấy trang trí, bé không chơi pháo nổ.',
        steps: ['Gọi tên từng hình', 'Chia hai nhóm', 'Nối vào nhóm đúng'] },
      { type: 'quyluat', id: 'quy-luat', name: 'Quy luật ngày Tết', tag: 'Quy luật',
        title: 'Quy luật ngày Tết', sub: 'Bé tìm quy luật rồi khoanh tròn hình đúng ở bên phải',
        rows: [
          { seq: ['nd_denLong', 'nd_liXi', 'nd_denLong', 'nd_liXi', 'nd_denLong'], ans: 'nd_liXi', alt: 'nd_banhChung' },
          { seq: ['mx_hoaDao', 'mx_hoaDao', 'mx_hoaMai', 'mx_hoaDao', 'mx_hoaDao'], ans: 'mx_hoaMai', alt: 'mx_hoaDao' },
          { seq: ['nd_banhChung', 'nd_banhTet', 'nd_banhChung', 'nd_banhTet', 'nd_banhChung'], ans: 'nd_banhTet', alt: 'nd_duaHau' },
          { seq: ['nd_caChep', 'nd_caChep', 'nd_de', 'nd_caChep', 'nd_caChep'], ans: 'nd_de', alt: 'nd_caChep' },
          { seq: ['nd_beTrai', 'nd_beGai', 'nd_beTrai', 'nd_beGai', 'nd_beTrai'], ans: 'nd_beGai', alt: 'nd_ongDo' }],
        guide: 'Cô cùng bé đọc to tên các hình theo hàng (đèn lồng, lì xì, đèn lồng…) để bé nghe ra quy luật, rồi khoanh hình phù hợp vào ô dấu hỏi.',
        steps: ['Đọc to tên hình', 'Tìm quy luật', 'Khoanh hình đúng'] },
      { type: 'nd_cong', id: 'dem-va-cong', name: 'Gộp lại bao nhiêu?', tag: 'Gộp hai nhóm · 5–6 tuổi',
        title: 'Gộp lại bao nhiêu?', sub: 'Bé đếm cả hai nhóm, gộp lại rồi viết số vào ô trống',
        rows: [['nd_liXi', 1, 2], ['nd_denLong', 2, 2], ['mx_hoaMai', 3, 1], ['nd_banhChung', 2, 3], ['nd_caChep', 3, 3]],
        guide: 'Dành cho bé 5–6 tuổi: cô cho bé đếm nhóm bên trái, đếm tiếp sang nhóm bên phải để biết tất cả có bao nhiêu, rồi viết số vào ô. Bé chưa biết viết số thì vẽ chấm tròn.',
        steps: ['Đếm nhóm thứ nhất', 'Đếm tiếp nhóm thứ hai', 'Viết số vào ô'] },
      { type: 'nd_dovui', id: 'do-vui-ngay-tet', name: 'Đố vui ngày Tết', tag: 'Đố vui chọn hình',
        title: 'Đố vui ngày Tết', sub: 'Cô đọc câu đố, bé khoanh tròn hình đúng',
        rows: [
          { q: 'Bánh gì hình vuông, gói bằng lá dong, ngày Tết nhà nào cũng có?', opts: ['nd_banhTet', 'nd_banhChung', 'nd_duaHau'] },
          { q: 'Bao nhỏ màu đỏ, đựng tiền mừng tuổi bé nhận ngày Tết là gì?', opts: ['nd_cauDoi', 'nd_denLong', 'nd_liXi'] },
          { q: 'Con gì đầu to, mắt tròn, nhảy múa theo tiếng trống ngày Tết?', opts: ['nd_de', 'nd_lan', 'nd_caChep'] },
          { q: 'Ông Công ông Táo cưỡi con gì để bay về trời?', opts: ['nd_caChep', 'nd_de', 'nd_lan'] },
          { q: 'Năm 2027 là năm Đinh Mùi, là năm con gì?', opts: ['dv_ga', 'dv_tho', 'nd_de'] }],
        guide: 'Cô đọc chậm từng câu đố, gợi ý bé tìm từ khoá (lá dong, tiền mừng tuổi, tiếng trống…), bé chọn và khoanh tròn hình đúng.',
        steps: ['Nghe cô đọc câu đố', 'Suy nghĩ, trả lời', 'Khoanh tròn hình đúng'] },
      { type: 'tochu', id: 'to-chu-ngay-tet', name: 'Tô chữ ngày Tết', tag: 'Tô chữ · 5–6 tuổi',
        title: 'Tô chữ ngày Tết', sub: 'Bé đọc to rồi tô theo nét chấm tên các hình ngày Tết',
        rows: [['nd_banhChung', 'Tết'], ['mx_hoaDao', 'đào'], ['mx_hoaMai', 'mai'], ['nd_lan', 'lân'], ['nd_quat', 'quất']],
        guide: 'Dành cho bé 5–6 tuổi: cô đọc mẫu, bé đọc theo, cô chỉ cách tô từng chữ cái, sau đó bé tự tô các chữ còn lại theo đúng chiều nét.',
        steps: ['Đọc to tên hình', 'Tô theo nét chấm', 'Tô màu hình'] },
      { type: 'nd_demnguoc', id: 'dem-ngay-den-tet', name: 'Đếm ngày đến Tết', tag: 'Lịch đếm ngược',
        title: 'Đếm ngày đến Tết', sub: 'Mỗi ngày bé làm một việc đón Tết rồi tô màu ô tròn của ngày hôm đó',
        cells: [['23 tháng Chạp', 'nd_caChep', 'Tiễn ông Công ông Táo'], ['24 tháng Chạp', 'nd_beTrai', 'Cùng cả nhà dọn dẹp nhà cửa'], ['25 tháng Chạp', 'mx_binhDao', 'Cùng bố mẹ đi chợ hoa'],
          ['26 tháng Chạp', 'nd_banhChung', 'Xem bố mẹ gói bánh chưng'], ['27 tháng Chạp', 'nd_cauDoi', 'Treo câu đối đỏ'], ['28 tháng Chạp', 'nd_mamNguQua', 'Bày mâm ngũ quả'],
          ['29 tháng Chạp', 'nd_quat', 'Trang trí cây quất'], ['Giao thừa', 'nd_denLong', 'Đón giao thừa cùng gia đình'], ['Mùng 1 Tết', 'nd_liXi', 'Chúc Tết ông bà, bố mẹ']],
        guide: 'Cô phát phiếu để bé mang về nhà từ 23 tháng Chạp. Mỗi ngày bé cùng bố mẹ làm một việc đón Tết rồi tô ô tròn. Sau Tết, bé mang phiếu đến lớp kể lại.',
        steps: ['Đọc tên ngày', 'Kể việc đón Tết', 'Tô màu ô tròn'] },
      { type: 'khac', id: 'tim-diem-khac', name: 'Tìm điểm khác nhau', tag: 'Quan sát',
        title: 'Tìm điểm khác nhau', sub: 'Hai bức tranh nhà bé ngày Tết có 5 điểm khác nhau',
        bg: 'phong',
        items: [['nd_quat', 24, 46, 40], ['nd_cauDoi', 55, 24, 24], ['nd_denLong', 118, 20, 18], ['mx_binhDao', 148, 47, 38], ['nd_banhChung', 62, 71, 13], ['nd_duaHau', 82, 70, 15], ['nd_beGai', 104, 53, 28], ['nd_liXi', 124, 72, 11]],
        diffs: [{ i: 7, op: 'bo' }, { i: 4, op: 'doi', ic: 'nd_banhTet' }, { i: 2, op: 'doi', ic: 'nd_phao' }, { i: 5, op: 'co', s: 10 }, { op: 'them', it: ['mx_hoaMai', 150, 72, 10] }],
        guide: 'Cô cho bé so sánh từng góc của hai bức tranh, tìm được điểm nào thì khoanh ở tranh dưới và tô một ô tròn.',
        steps: ['So sánh từng góc tranh', 'Khoanh điểm khác', 'Tô ô tròn'] },
      { type: 'nd_noicham', id: 'noi-so-den-long', name: 'Nối số đèn lồng', tag: 'Nối chấm 1–18 · 5–6 tuổi',
        title: 'Nối số đèn lồng', sub: 'Bé nối các chấm theo thứ tự từ 1 đến 18, rồi nối 18 về 1',
        pts: LP, cx: 95, cy: 134,
        off: { 0: [-5.6, 1.4], 1: [5.6, 1.4], 2: [5.6, 1.4], 8: [5.6, 1.4], 9: [5.6, 1.4], 10: [-5.6, 1.4], 11: [-5.6, 1.4], 17: [-5.6, 1.4] },
        deco: '<path d="M95,62 L95,76" stroke="#3a2620" stroke-width=".8" stroke-linecap="round"/><path d="M95,190 L95,192" stroke="#3a2620" stroke-width=".8" stroke-linecap="round"/><circle cx="95" cy="194.2" r="2.3" fill="#F2B705" stroke="#3a2620" stroke-width=".6"/><path d="M91.5,197 Q95,196 98.5,197 L102,214 Q95,215.5 88,214Z" fill="#F2B705" stroke="#3a2620" stroke-width=".6" stroke-linejoin="round"/><path d="M92,200 L90.8,212.6 M95,200 L95,213 M98,200 L99.2,212.6" fill="none" stroke="#3a2620" stroke-width=".45" stroke-linecap="round"/>',
        icons: [['mx_hoaMai', 26, 214, 22], ['mx_hoaDao', 164, 214, 22]],
        guide: 'Dành cho bé 5–6 tuổi: cô cho bé đọc số và nối lần lượt từ 1, chấm đỏ là điểm bắt đầu. Nối xong, bé vẽ thêm mắt, miệng cho đèn lồng và tô màu đỏ, vàng.',
        steps: ['Bắt đầu ở chấm đỏ', 'Nối theo thứ tự số', 'Tô màu đèn lồng'] },
      { type: 'nd_duongdi', id: 'lan-di-chuc-tet', name: 'Lân đi chúc Tết', tag: 'Đường đi theo số 1–20 · 5–6 tuổi',
        title: 'Lân đi chúc Tết', sub: 'Bé tô màu các ô từ 1 đến 20 để đưa lân đến nhà bạn',
        cols: 6, rows: 7, from: 'nd_lan', to: 'nha',
        path: [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [2, 2], [2, 1], [3, 1], [4, 1], [4, 2], [4, 3], [4, 4], [3, 4], [3, 5], [3, 6], [4, 6], [5, 6]],
        guide: 'Dành cho bé 5–6 tuổi: từ ô số 1 cạnh chú lân, bé tìm ô có số tiếp theo ngay sát bên (trên, dưới, trái, phải) rồi tô màu, cứ thế đến ô số 20.',
        steps: ['Bắt đầu ở ô số 1', 'Tìm số tiếp theo', 'Tô màu đến số 20'] },
      { type: 'tomau', id: 'to-mau-den-long', name: 'Tô màu đèn lồng ngày Tết', tag: 'Tô màu theo số',
        title: 'Tô màu đèn lồng ngày Tết', sub: 'Bé tô màu theo số, mỗi số là một màu ở bảng phía dưới',
        pic: 'nd_denLongTet',
        legend: [[1, '#E53935', 'đỏ'], [2, '#FFD23F', 'vàng'], [3, '#43A047', 'xanh lá'], [4, '#FF8FB1', 'hồng'], [5, '#FF9F1C', 'cam']],
        guide: 'Cô cho bé đọc số trong từng phần, tìm màu ở bảng bên dưới rồi tô. Cành hoa, dây treo và lạt bánh chưng không có số, bé tô tuỳ thích.',
        steps: ['Đọc số trong hình', 'Tìm màu ở bảng', 'Tô kín, không lem'] },
      { type: 'nd_luoi', id: 'o-mau-banh-chung', name: 'Ô màu bí mật', tag: 'Tô màu ô theo số',
        title: 'Ô màu bí mật', sub: 'Bé tô mỗi ô theo màu của số để tìm ra món ăn ngày Tết',
        grid: BC,
        legend: [[1, '#2E7D32', 'xanh đậm'], [2, '#9CCC65', 'xanh nhạt'], [3, '#E53935', 'đỏ'], [4, '#FFD23F', 'vàng']],
        guide: 'Cô cho bé tô lần lượt từng màu: tô hết các ô số 1 rồi mới đến số 2, 3, 4. Tô xong, bé đoán xem bức tranh là món ăn gì.',
        steps: ['Đọc số trong ô', 'Tô từng màu một', 'Đoán món ăn'] },
      { type: 'quyluat', id: 'quy-luat-kho', name: 'Quy luật khó hơn', tag: 'Quy luật · nâng cao',
        title: 'Quy luật khó hơn', sub: 'Mỗi hàng có quy luật riêng, bé khoanh tròn hình tiếp theo',
        rows: [
          { seq: ['nd_lan', 'nd_phao', 'nd_denLong', 'nd_lan', 'nd_phao'], ans: 'nd_denLong', alt: 'nd_lan' },
          { seq: ['nd_liXi', 'nd_quat', 'nd_quat', 'nd_liXi', 'nd_quat'], ans: 'nd_quat', alt: 'nd_liXi' },
          { seq: ['mx_hoaMai', 'mx_hoaMai', 'mx_hoaDao', 'mx_hoaDao', 'mx_hoaMai'], ans: 'mx_hoaMai', alt: 'mx_hoaDao' },
          { seq: ['nd_de', 'nd_caChep', 'nd_ongTao', 'nd_de', 'nd_caChep'], ans: 'nd_ongTao', alt: 'nd_de' },
          { seq: ['nd_banhChung', 'nd_duaHau', 'nd_khayMut', 'nd_banhChung', 'nd_duaHau'], ans: 'nd_khayMut', alt: 'nd_mamNguQua' }],
        guide: 'Mỗi hàng lặp lại theo nhóm ba hình (A B C) hoặc theo cặp (A B B, A A B B). Cô cho bé vỗ tay theo nhịp tên hình để tìm ra quy luật.',
        steps: ['Đọc to tên hình', 'Vỗ tay theo nhịp', 'Khoanh hình tiếp theo'] },
      { type: 'me', id: 'ca-chep-don-ong-tao', name: 'Cá chép đón ông Táo', tag: 'Mê cung · khó',
        title: 'Cá chép đón ông Táo', sub: 'Ngày 23 tháng Chạp, bé giúp cá chép tìm đường đến đón ông Táo',
        from: 'nd_caChep', to: 'nd_ongTao', cols: 10, rows: 13,
        guide: 'Cô kể sự tích ông Công ông Táo cưỡi cá chép về trời. Bé dò đường bằng ngón tay trước, rồi vẽ bằng bút chì, không vẽ xuyên tường.',
        steps: ['Nghe cô kể chuyện', 'Dò đường bằng ngón tay', 'Vẽ bằng bút chì'] }
    ]
  });

  /* Xếp các mục trong nhóm Sự kiện theo thứ tự năm học (tháng 9 → tháng 5), kể cả mục nạp sau file này. */
  var ORD = { 'khai-giang': 9.05, 'trung-thu': 9.5, 'halloween': 10.9, '20-11': 11.6, 'nha-giao': 11.6, 'nha-giao-viet-nam': 11.6, 'giang-sinh': 12.8,
    'tet-duong-lich': 13.0, 'tet-nguyen-dan': 13.9, '8-3': 15.2, 'quoc-te-phu-nu': 15.2, 'gio-to': 16.3, '30-4': 16.9, '1-6': 18.0, 'quoc-te-thieu-nhi': 18.0 };
  function sortEv(){
    var g = PSK.groups.filter(function(x){ return x.id === 'su-kien'; })[0];
    g.items.forEach(function(e, i){ e._i = e._i === undefined ? i : e._i; });
    g.items.sort(function(a, b){ var x = a.ord || ORD[a.id] || 99, y = b.ord || ORD[b.id] || 99; return x - y || a._i - b._i; });
  }
  sortEv();
  if (!PSK.add._ord) {
    var add0 = PSK.add;
    PSK.add = function(ev, tpls){
      add0(ev, tpls);
      if (ev.ord) PSK.groups.forEach(function(g){ g.items.forEach(function(e){ if (e.id === ev.id) e.ord = ev.ord; }); });
      sortEv();
    };
    PSK.add._ord = 1;
  }
})();
