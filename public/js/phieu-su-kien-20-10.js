/* Phiếu học tập – Sự kiện "Ngày Phụ nữ Việt Nam 20/10" (20 phiếu). Dữ liệu cho bộ sinh phiếu phieu-su-kien-ve.js.
   File này cũng đăng ký 8 dạng bài mới tiền tố pn_ (dùng chung cho bộ 8/3 trong phieu-su-kien-8-3.js, nạp sau file này):
     pn_thiep    Bé làm thiệp           pic, text (chữ to để tô), label (dòng viết lời chúc), decor: [['hinh', x, y, cỡ], …]
     pn_chon     Tô trái tim chọn việc  items: [['hinh', 'nhãn ngắn'], …] (6 ô, 2 cột)
     pn_noicham  Nối chấm theo số       pts: [[x, y], …] (toạ độ trên trang 190 x 260, theo thứ tự 1, 2, 3…)
     pn_cong     Gộp hai nhóm           rows: [['hinh', a, b], …] (4–5 hàng, a, b ≤ 4); dấu + là gộp lại, dấu = là có tất cả
     pn_khacnhom Hình nào khác nhóm     rows: [{ g: ['4 hình cùng nhóm'], odd: 'hình khác nhóm' }, …] (5 hàng)
     pn_luoi     Tô màu theo số (lưới)  grid: ['chuỗi số mỗi hàng', …], legend như dạng tomau
     pn_duongdi  Đường đi theo số       from, to, n (mặc định 20), cols 7, rows 8
     pn_doan     Đố vui chọn đáp án     rows: [{ q: 'câu hỏi', ops: ['đáp án đúng', 'sai', 'sai'] }, …] (4 hàng) */
(function(){
  var V = PSK.ve, T = V.types, ic = V.ic, BR = '#3a2620', A = { x: 10, y: 46, w: 170, h: 186 };
  function f(n){ return Math.round(n * 100) / 100; }
  function esc(t){ return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function tx(x, y, s, size, o){
    o = o || {};
    return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (o.a || 'middle') + '" font-family="' + (o.b ? "'Baloo 2', sans-serif" : "'Nunito', sans-serif") + '" font-weight="' + (o.w || 800) + '" font-size="' + size + '" fill="' + (o.fill || '#2b2b2b') + '"' + (o.x || '') + '>' + esc(s) + '</text>';
  }
  function rect(x, y, w, h, rx, fill, st, sw, x2){ return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + rx + '" fill="' + fill + '" stroke="' + st + '" stroke-width="' + (sw || .6) + '"' + (x2 || '') + '/>'; }
  function shuffle(a, r){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* trái tim tâm (x, y), s = 1 rộng 40 mm */
  function heart(x, y, s){ return 'M0,14 C-12,6 -20,-1 -20,-9 C-20,-16 -14,-20 -9,-20 C-5,-20 -2,-18 0,-14 C2,-18 5,-20 9,-20 C14,-20 20,-16 20,-9 C20,-1 12,6 0,14Z'.replace(/(-?[\d.]+),(-?[\d.]+)/g, function(m, a, b){ return f(x + a * s) + ',' + f(y + b * s); }); }
  /* bảng màu (dùng chung cho tô màu theo số dạng lưới) */
  function legend(c, L, y){
    var ws = L.map(function(x){ return 12 + x[2].length * 1.95; }), tot = ws.reduce(function(a, b){ return a + b; }, 0), gp = Math.min(8, (160 - tot) / Math.max(1, L.length - 1)), x0 = 95 - (tot + gp * (L.length - 1)) / 2, s = rect(10, y, 170, 18, 5, c.soft, c.main, .5);
    L.forEach(function(x, i){
      var cx = x0 + 5; x0 += ws[i] + gp;
      s += '<circle class="keep" cx="' + f(cx) + '" cy="' + f(y + 9) + '" r="5" fill="' + x[1] + '" stroke="' + BR + '" stroke-width=".45"/>' +
        '<text class="keep" x="' + f(cx) + '" y="' + f(y + 10.9) + '" text-anchor="middle" font-family="\'Baloo 2\', sans-serif" font-weight="800" font-size="5.4" fill="#fff" stroke="' + BR + '" stroke-width=".25">' + x[0] + '</text>' +
        tx(cx + 7, y + 10.3, x[2], 3.5, { a: 'start', w: 800, fill: '#333' });
    });
    return s;
  }
  /* các hình xếp đều trong một ô (x, y, w, h): k hình, quá 3 hình thì chia 2 dòng */
  function group(n, k, x, y, w, h, mx){
    var two = k > 3, per = two ? Math.ceil(k / 2) : k, s = '', sz = Math.min(two ? (h - 9) / 2 : h - 8, (w - 8 - 3 * (per - 1)) / per, mx || 16);
    for (var j = 0; j < k; j++) {
      var ln = two && j >= per ? 1 : 0, inl = two ? (ln ? k - per : per) : k, col = ln ? j - per : j;
      s += ic(n, x + w / 2 + (col - (inl - 1) / 2) * (sz + 3), y + h / 2 + (two ? (ln - .5) * (sz + 2.5) : 0), sz, { fit: 1 });
    }
    return s;
  }

  /* Bé làm thiệp: hình to để tô, chữ chấm để tô, dòng kẻ viết hoặc vẽ lời chúc */
  T.pn_thiep = function(th, w){
    var c = th.color, s = rect(14, 48, 162, 182, 8, '#fff', c.main, 1, ' stroke-dasharray="3 2"') + rect(19, 53, 152, 172, 6, c.soft, c.accent, .5);
    (w.decor || []).forEach(function(d){ s += ic(d[0], d[1], d[2], d[3], { fit: 1 }); });
    s += ic(w.pic, 95, 95, 64, { fit: 1 });
    var fs = f(Math.min(17, 135 / (w.text.length * .52)));
    /* Nunito: nét chữ một đường viền, không lộ nét chồng bên trong như Baloo 2 khi tô nét đứt */
    s += '<text class="keep" x="95" y="150" text-anchor="middle" font-family="\'Nunito\', sans-serif" font-weight="800" font-size="' + fs + '" fill="none" stroke="' + c.title + '" stroke-width=".7" stroke-dasharray="1.3 .8">' + esc(w.text) + '</text>';
    s += tx(27, 165, w.label, 4, { a: 'start', fill: c.title });
    [179, 193, 207].forEach(function(y){ s += '<line x1="27" y1="' + y + '" x2="163" y2="' + y + '" stroke="#b9b9b9" stroke-width=".35" stroke-dasharray="1 1"/>'; });
    return s;
  };
  /* Chọn việc tốt: 6 ô, mỗi ô một hình, nhãn và trái tim để tô */
  T.pn_chon = function(th, w){
    var c = th.color, s = '', n = w.items.length, rows = Math.ceil(n / 2), gy = 5, h = (A.h - gy * (rows - 1)) / rows, cw = 82;
    w.items.forEach(function(it, i){
      var x = 10 + (i % 2) * 88, y = A.y + Math.floor(i / 2) * (h + gy), cy = y + h / 2, sz = Math.min(h - 12, 36);
      s += rect(x, y, cw, h, 6, c.soft, c.main, .6) + ic(it[0], x + 25, cy, sz, { fit: 1 });
      s += tx(x + 62, cy - 4, it[1], 4.6, { b: 1, fill: '#333' });
      s += '<g class="ic"><path d="' + heart(x + 62, cy + 10, .3) + '" fill="#fff" stroke="' + c.main + '" stroke-width=".7" stroke-linejoin="round"/></g>';
    });
    return s;
  };
  /* Nối chấm theo số: số đặt phía ngoài hình, theo pháp tuyến tại mỗi chấm */
  T.pn_noicham = function(th, w){
    /* w.pts là các góc của đường viền; chấm được rải đều theo đường viền (mỗi góc luôn có một chấm), khoảng cách ~ w.step mm */
    var c = th.color, Q = w.pts, P = [], s = '';
    Q.forEach(function(a, i){
      var b = Q[(i + 1) % Q.length], L = Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2)), m = Math.max(1, Math.round(L / (w.step || 14)));
      for (var j = 0; j < m; j++) P.push([a[0] + (b[0] - a[0]) * j / m, a[1] + (b[1] - a[1]) * j / m]);
    });
    var n = P.length;
    function inside(x, y){ var o = false; for (var i = 0, j = n - 1; i < n; j = i++) { var a = P[i], b = P[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) o = !o; } return o; }
    s += '<path d="M' + f(P[0][0]) + ',' + f(P[0][1]) + ' L' + f(P[1][0]) + ',' + f(P[1][1]) + '" fill="none" stroke="' + c.main + '" stroke-width=".6" stroke-dasharray="1.2 1.2"/>';
    P.forEach(function(p, i){
      var a = P[(i + n - 1) % n], b = P[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy) || 1, nx = dy / L, ny = -dx / L;
      if (inside(p[0] + nx * 2, p[1] + ny * 2)) { nx = -nx; ny = -ny; }
      /* số đặt sát chấm nhưng hộp chữ luôn cách chấm ≥ 1,3 mm */
      var hw = String(i + 1).length * 1.1 + .2, o = 3.1 + Math.abs(nx) * hw + Math.abs(ny) * 1.9, lx = p[0] + nx * o, ly = p[1] + ny * o;
      s += '<circle class="keep" cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="1.25" fill="' + (i ? BR : c.main) + '"/>';
      s += tx(lx, ly + 1.35, i + 1, 3.8, { fill: i ? '#333' : c.title });
    });
    if (w.hint) s += ic(w.hint[0], w.hint[1], w.hint[2], w.hint[3], { fit: 1 });
    return s;
  };
  /* Đếm và cộng: nhóm a + nhóm b = ô trống */
  T.pn_cong = function(th, w){
    var c = th.color, n = w.rows.length, gap = 4, h = (A.h - gap * (n - 1)) / n, s = '';
    w.rows.forEach(function(row, i){
      var y = A.y + i * (h + gap), cy = y + h / 2;
      s += rect(10, y, 60, h, 5, c.soft, c.main, .5) + group(row[0], row[1], 10, y, 60, h);
      s += tx(78, cy + 3.2, '+', 9, { b: 1, fill: c.title });
      s += rect(86, y, 60, h, 5, c.soft, c.main, .5) + group(row[0], row[2], 86, y, 60, h);
      s += tx(154, cy + 3.2, '=', 9, { b: 1, fill: c.title });
      s += rect(162, cy - 9, 18, 18, 3, '#fff', c.main, .8, ' stroke-dasharray="1.6 1.2"');
    });
    return s;
  };
  /* Hình nào khác nhóm: 4 hình cùng nhóm, 1 hình khác */
  T.pn_khacnhom = function(th, w, r){
    var c = th.color, n = w.rows.length, gap = 3.5, h = (A.h - gap * (n - 1)) / n, s = '';
    w.rows.forEach(function(row, i){
      var y = A.y + i * (h + gap), cy = y + h / 2, B = Math.min(27, h - 6), sz = B - 5, its = shuffle(row.g.concat([row.odd]), r);
      s += rect(10, y, 170, h, 5, c.soft, c.main, .5);
      its.forEach(function(it, j){ var cx = 27 + j * 34; s += rect(cx - B / 2, cy - B / 2, B, B, 4, '#fff', '#e3d6cc', .4) + ic(it, cx, cy, sz, { fit: 1 }); });
    });
    return s;
  };
  /* Tô màu theo số dạng lưới */
  T.pn_luoi = function(th, w){
    var c = th.color, G = w.grid, R = G.length, C = G[0].length, cs = Math.min(154 / C, 156 / R, 14), x0 = 95 - C * cs / 2, y0 = 48 + (158 - R * cs) / 2, s = '';
    G.forEach(function(row, y){ row.split('').forEach(function(ch, x){
      var X = x0 + x * cs, Y = y0 + y * cs;
      s += rect(X, Y, cs, cs, 0, '#fff', BR, .35);
      if (ch !== '.') s += tx(X + cs / 2, Y + cs / 2 + cs * .14, ch, f(Math.min(5, cs * .38)), { b: 1, fill: '#666' });
    }); });
    return s + legend(c, w.legend, 211);
  };
  /* Đường đi theo số: một đường duy nhất 1 → n qua các ô kề nhau */
  T.pn_duongdi = function(th, w, r){
    var c = th.color, C = w.cols || 7, R = w.rows || 8, N = w.n || 20, cs = 17, x0 = 95 - C * cs / 2, y0 = 50, path = null, seen = {}, s = '';
    function k(x, y){ return x + ',' + y; }
    (function go(p){
      if (path) return;
      var cur = p[p.length - 1];
      if (p.length === N) { if (cur[0] === C - 1 && cur[1] === R - 1) path = p.slice(); return; }
      var left = N - p.length, d = (C - 1 - cur[0]) + (R - 1 - cur[1]);
      if (d > left || (left - d) % 2) return;
      shuffle([[1, 0], [-1, 0], [0, 1], [0, -1]], r).forEach(function(v){
        var nx = cur[0] + v[0], ny = cur[1] + v[1];
        if (path || nx < 0 || ny < 0 || nx >= C || ny >= R || seen[k(nx, ny)]) return;
        seen[k(nx, ny)] = 1; p.push([nx, ny]); go(p); p.pop(); seen[k(nx, ny)] = 0;
      });
    })((seen[k(0, 0)] = 1, [[0, 0]]));
    var val = {};
    path.forEach(function(p, i){ val[k(p[0], p[1])] = i + 1; });
    for (var y = 0; y < R; y++) for (var x = 0; x < C; x++) {
      if (val[k(x, y)]) continue;
      var bad = {};
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function(v){ var q = val[k(x + v[0], y + v[1])]; if (q) bad[q + 1] = 1; });
      /* số nhiễu chỉ trong 2..N-1 (chỉ một ô 1 và một ô N) và không bằng số kế tiếp của ô đường kề bên → chỉ có một lối */
      var ok = []; for (var v2 = 2; v2 < N; v2++) if (!bad[v2]) ok.push(v2);
      val[k(x, y)] = -ok[Math.floor(r() * ok.length)];
    }
    for (y = 0; y < R; y++) for (x = 0; x < C; x++) {
      var v3 = Math.abs(val[k(x, y)]), end = (x === 0 && y === 0) || (x === C - 1 && y === R - 1);
      s += rect(x0 + x * cs, y0 + y * cs, cs, cs, 2, end ? c.soft : '#fff', end ? c.main : BR, end ? .8 : .35);
      s += tx(x0 + x * cs + cs / 2, y0 + y * cs + cs / 2 + 2.3, v3, 6.4, { b: 1, fill: end ? c.title : '#444' });
    }
    s += ic(w.from, x0 - 12, y0 + cs / 2, 17, { fit: 1 }) + ic(w.to, x0 + C * cs + 12, y0 + (R - .5) * cs, 17, { fit: 1 });
    /* dãy số nhắc thứ tự đếm */
    s += tx(95, 197, 'Dãy số giúp bé đếm: 1, 2, 3… đến ' + N, 3.8, { fill: c.title });
    for (var i = 0; i < N; i++) {
      var per = Math.ceil(N / 2), ln = i >= per ? 1 : 0, cx = 95 + ((ln ? i - per : i) - (per - 1) / 2) * 11.5, cy = 207 + ln * 11;
      s += '<circle cx="' + f(cx) + '" cy="' + cy + '" r="4.3" fill="#fff" stroke="' + c.main + '" stroke-width=".55"/>' + tx(cx, cy + 1.5, i + 1, 4, { b: 1, fill: '#444' });
    }
    return s;
  };
  /* Đố vui: câu hỏi và 3 đáp án hình, bé khoanh đáp án đúng */
  T.pn_doan = function(th, w, r){
    var c = th.color, n = w.rows.length, gap = 4, h = (A.h - gap * (n - 1)) / n, s = '';
    w.rows.forEach(function(row, i){
      var y = A.y + i * (h + gap), B = h - 15, ops = shuffle(row.ops, r);
      s += rect(10, y, 170, h, 5, c.soft, c.main, .5);
      s += '<circle class="keep" cx="19" cy="' + f(y + 7.6) + '" r="4" fill="' + c.main + '" stroke="none"/>' + tx(19, y + 9.2, i + 1, 4.4, { b: 1, fill: '#fff', x: ' class="keep"' });
      s += tx(27, y + 9.4, row.q, 4.6, { a: 'start', b: 1, fill: c.title });
      ops.forEach(function(o, j){ var cx = 50 + j * 45, cy = y + 13 + B / 2; s += rect(cx - B / 2 - 3, cy - B / 2, B + 6, B, 5, '#fff', '#e3d6cc', .45) + ic(o, cx, cy, B - 5, { fit: 1 }); });
    });
    return s;
  };

  /* Tranh tô màu theo số: Bình hoa sen tặng mẹ */
  V.pics.pn_binhSen = [
    { d: heart(34, 70, .55), n: 1, at: [[34, 66.5, 4.2]] },
    { d: heart(156, 70, .55), n: 1, at: [[156, 66.5, 4.2]] },
    { l: 'M95,112 L95,102 M82,112 C76,106 70,103 60,100 M108,112 C114,106 120,103 130,100' },
    { d: 'M80,113 C60,120 30,118 24,106 C20,96 40,92 54,100 C66,106 76,108 80,113Z', n: 5, at: [[38, 107]] },
    { d: 'M110,113 C130,120 160,118 166,106 C170,96 150,92 136,100 C124,106 114,108 110,113Z', n: 5, at: [[152, 107]] },
    { d: 'M60,100 C49.2,100 40.56,91.36 40.56,76.96 C49.2,79.84 56.4,87.04 60,100Z', n: 2, at: [[48.3, 91, 3.4]] },
    { d: 'M60,100 C53.52,94.24 52.8,75.52 60,62.56 C67.2,75.52 66.48,94.24 60,100Z', n: 2, at: [[60, 82.7, 3.8]] },
    { d: 'M130,100 C140.8,100 149.44,91.36 149.44,76.96 C140.8,79.84 133.6,87.04 130,100Z', n: 2, at: [[141.7, 91, 3.4]] },
    { d: 'M130,100 C123.52,94.24 122.8,75.52 130,62.56 C137.2,75.52 136.48,94.24 130,100Z', n: 2, at: [[130, 82.7, 3.8]] },
    { d: 'M95,103 C80,103 68,91 68,71 C80,75 90,85 95,103Z', n: 2, at: [[78, 90, 4.2]] },
    { d: 'M95,103 C110,103 122,91 122,71 C110,75 100,85 95,103Z', n: 2, at: [[112, 90, 4.2]] },
    { d: 'M95,103 C86,95 85,69 95,51 C105,69 104,95 95,103Z', n: 2, at: [[95, 79, 4.2]] },
    { d: 'M68,112 L122,112 L122,121 L68,121Z', n: 6, at: [[95, 116.5, 3.8]] },
    { d: 'M74,121 L116,121 C116,128 136,140 136,160 C136,176 128,186 118,190 L72,190 C62,186 54,176 54,160 C54,140 74,128 74,121Z', n: 4, at: [[68, 166], [122, 166]] },
    { d: heart(95, 156, .6), n: 1, at: [[95, 152.5, 4.2]] },
    { d: 'M15,190 L175,190 L175,205 L15,205Z', n: 3, at: [[40, 197.5], [150, 197.5]] }
  ];

  V.add({
    id: '20-10', group: 'su-kien', name: 'Ngày Phụ nữ Việt Nam', date: '20/10',
    color: { main: '#E8506A', soft: '#FFF1F3', accent: '#F2B33D', title: '#C8304D' },
    corner: ['pn_hoaHong', 'qh_nonLa'],
    sheets: [
      { type: 'dem', id: 'dem-qua', name: 'Đếm quà tặng mẹ', tag: 'Đếm số 1–5',
        title: 'Đếm quà tặng mẹ', sub: 'Bé đếm số đồ vật trong mỗi hàng rồi khoanh tròn số đúng',
        rows: [['pn_hoaHong', 3], ['qh_nonLa', 2], ['pn_thiep', 4], ['qh_sen', 5]],
        guide: 'Cô cho bé chỉ tay vào từng hình và đếm to, số cuối cùng bé đếm được là số cần khoanh.',
        steps: ['Chỉ tay đếm từng hình', 'Nói to số đếm được', 'Khoanh tròn số đúng'] },
      { type: 'bong', id: 'hinh-va-bong', name: 'Tìm bóng cho hình', tag: 'Nối hình với bóng',
        title: 'Tìm bóng cho hình', sub: 'Bé nối mỗi hình bên trái với chiếc bóng giống hệt nó',
        items: ['qh_aoDai', 'qh_nonLa', 'pn_hoaHong', 'qh_sen', 'pn_thiep'],
        guide: 'Cô gợi ý bé nhìn kỹ dáng của bóng như vành nón, tà áo dài, cánh hoa sen, rồi nối chấm trái với chấm phải.',
        steps: ['Quan sát hình', 'Tìm bóng giống hình', 'Nối hai chấm'] },
      { type: 'tonho', id: 'to-nho', name: 'To nhất, nhỏ nhất', tag: 'So sánh kích thước',
        title: 'To nhất, nhỏ nhất', sub: 'Bé khoanh tròn hình to nhất, gạch chân hình nhỏ nhất ở mỗi hàng',
        rows: ['qh_sen', 'qh_nonLa', 'pn_hoaHong', 'tim'],
        guide: 'Cô cho bé so sánh từng hàng bằng mắt rồi chỉ tay vào hình to nhất, hình nhỏ nhất trước khi khoanh và gạch chân.',
        steps: ['So sánh các hình', 'Khoanh hình to nhất', 'Gạch chân hình nhỏ nhất'] },
      { type: 'nhieuit', id: 'nhieu-it', name: 'Bên nào nhiều hơn?', tag: 'Nhiều hơn – ít hơn',
        title: 'Bên nào nhiều hơn?', sub: 'Bé đếm hai bên rồi đánh dấu vào ô dưới nhóm có nhiều hình hơn',
        rows: [['pn_hoaHong', 3, 5], ['qh_nonLa', 4, 2], ['tim', 6, 3], ['qh_sen', 2, 4]],
        guide: 'Bé đếm từng nhóm và nói to kết quả, nhóm nào có số lớn hơn thì bé đánh dấu vào ô vuông bên dưới nhóm đó.',
        steps: ['Đếm nhóm bên trái', 'Đếm nhóm bên phải', 'Đánh dấu nhóm nhiều hơn'] },
      { type: 'tonet', id: 'to-net', name: 'Bé đến với mẹ', tag: 'Tô nét',
        title: 'Bé đến với mẹ', sub: 'Bé tô theo nét chấm từ chấm đỏ, đưa các bạn nhỏ đến với người thân, cô giáo và món quà',
        rows: [['beGai', 'thang', 'me'], ['beTrai', 'song', 'ba'], ['tm_banGai', 'rang', 'tm_coGiao'], ['emBe', 'cau', 'pn_hoaHong'], ['tm_banTrai', 'vong', 'pn_thiep']],
        guide: 'Bé đặt bút ở chấm đỏ, tô chậm theo nét chấm từ trái sang phải, không nhấc bút giữa chừng.',
        steps: ['Đặt bút ở chấm đỏ', 'Tô theo nét chấm', 'Tô màu hình hai đầu'] },
      { type: 'pn_khacnhom', id: 'khac-nhom', name: 'Hình nào khác nhóm?', tag: 'Phân nhóm',
        title: 'Hình nào khác nhóm?', sub: 'Mỗi hàng có một hình không cùng nhóm với các hình còn lại, bé khoanh tròn hình đó',
        rows: [{ g: ['pn_hoaHong', 'qh_sen', 'tv_hoa', 'mx_hoaMai'], odd: 'pn_choi' }, { g: ['me', 'ba', 'tm_coGiao', 'beGai'], odd: 'pn_thiep' },
          { g: ['qh_aoDai', 'ao', 'md_aoAm', 'nh_aoMua'], odd: 'qh_sen' }, { g: ['coc', 'bat', 'nn_noi', 'nn_chao'], odd: 'qh_nonLa' },
          { g: ['pn_choi', 'tv_binhTuoi', 'bt_khan', 'pn_banLa'], odd: 'pn_thiep' }],
        guide: 'Cô hỏi bé: “Các hình này giống nhau ở điểm nào?” (ví dụ: đều là bông hoa, đều là áo), rồi bé tìm hình khác nhóm.',
        steps: ['Gọi tên các hình', 'Tìm điểm chung', 'Khoanh hình khác nhóm'] },
      { type: 'ghepnua', id: 'ghep-nua', name: 'Ghép nửa hình', tag: 'Ghép nửa hình',
        title: 'Ghép nửa hình', sub: 'Bé nối nửa bên trái với nửa bên phải để được hình hoàn chỉnh',
        items: ['me', 'ba', 'tm_coGiao', 'qh_aoDai', 'pn_hoaHong'],
        guide: 'Cô cho bé chú ý mái tóc, cặp kính, màu áo, màu cánh hoa để tìm hai nửa khớp nhau rồi nối hai chấm.',
        steps: ['Quan sát nửa bên trái', 'Tìm nửa còn lại', 'Nối hai chấm'] },
      { type: 'pn_chon', id: 'be-giup-me', name: 'Bé cùng mẹ làm việc nhà', tag: 'Kỹ năng sống',
        title: 'Bé cùng mẹ làm việc nhà', sub: 'Việc nào bé đã cùng mẹ và người thân làm được, bé tô màu trái tim nhé',
        items: [['pn_choi', 'Quét nhà'], ['tv_binhTuoi', 'Tưới cây'], ['pn_quanAo', 'Gấp quần áo'], ['pn_dep', 'Xếp dép'], ['bat', 'Dọn bát'], ['bt_khan', 'Lau bàn']],
        guide: 'Cô trò chuyện để bé kể ở nhà bé đã cùng bố mẹ, cả nhà làm việc gì. Việc nhà là việc chung của cả nhà. Cô khen bé và gửi phiếu về để gia đình cùng xem.',
        steps: ['Gọi tên từng việc', 'Nhớ việc bé đã làm', 'Tô màu trái tim'] },
      { type: 'phanloai', id: 'viec-cua-ai', name: 'Việc của ai?', tag: 'Phân loại',
        title: 'Việc của ai?', sub: 'Bé nối việc bé làm được với bạn nhỏ, việc cần người lớn làm với hình người lớn',
        items: [['pn_choi', 0], ['tv_binhTuoi', 0], ['pn_quanAo', 0], ['pn_banLa', 1], ['nn_chao', 1], ['nn_noi', 1]],
        targets: [{ ic: 'beGai', size: 50, label: 'Bé làm được' }, { ic: 'me', size: 50, label: 'Người lớn làm' }],
        guide: 'Cô giải thích bàn là, chảo, nồi nóng rất nguy hiểm, bé không tự dùng. Việc nhà là việc chung của cả bố và mẹ, bé giúp người lớn những việc an toàn.',
        steps: ['Gọi tên đồ vật', 'Nghĩ xem ai dùng', 'Nối với bé hoặc người lớn'] },
      { type: 'quyluat', id: 'quy-luat', name: 'Hình nào tiếp theo?', tag: 'Quy luật',
        title: 'Hình nào tiếp theo?', sub: 'Bé tìm quy luật rồi khoanh tròn hình đúng ở bên phải',
        rows: [
          { seq: ['pn_hoaHong', 'tim', 'pn_hoaHong', 'tim', 'pn_hoaHong'], ans: 'tim', alt: 'qh_sen' },
          { seq: ['qh_nonLa', 'qh_nonLa', 'qh_aoDai', 'qh_nonLa', 'qh_nonLa'], ans: 'qh_aoDai', alt: 'qh_nonLa' },
          { seq: ['me', 'ba', 'me', 'ba', 'me'], ans: 'ba', alt: 'tm_coGiao' },
          { seq: ['qh_sen', 'pn_thiep', 'pn_hoaHong', 'qh_sen', 'pn_thiep'], ans: 'pn_hoaHong', alt: 'qh_sen' },
          { seq: ['tim', 'tim', 'pn_phongBi', 'pn_phongBi', 'tim'], ans: 'tim', alt: 'pn_phongBi' }],
        guide: 'Cô cùng bé đọc to tên các hình theo hàng (hoa hồng, trái tim…) để bé nghe ra quy luật rồi khoanh hình đúng.',
        steps: ['Đọc to tên hình', 'Tìm quy luật', 'Khoanh hình đúng'] },
      { type: 'pn_cong', id: 'dem-va-cong', name: 'Gộp lại bao nhiêu?', tag: 'Gộp hai nhóm · 5–6 tuổi',
        title: 'Gộp lại bao nhiêu?', sub: 'Bé đếm hai nhóm, gộp lại rồi viết số hoặc vẽ chấm tròn vào ô trống',
        rows: [['pn_hoaHong', 2, 1], ['tim', 3, 2], ['qh_sen', 1, 3], ['pn_thiep', 2, 2], ['qh_nonLa', 3, 1]],
        guide: 'Dành cho bé 5–6 tuổi: dấu + là gộp lại, dấu = là có tất cả. Bé đếm tiếp từ nhóm này sang nhóm kia rồi ghi số, bé chưa viết được số thì vẽ chấm tròn.',
        steps: ['Đếm nhóm thứ nhất', 'Đếm tiếp nhóm thứ hai', 'Ghi kết quả'] },
      { type: 'me', id: 'tang-hoa-me', name: 'Mang hoa tặng mẹ', tag: 'Mê cung',
        title: 'Mang hoa tặng mẹ', sub: 'Bé giúp bạn nhỏ tìm đường mang hoa đến tặng mẹ',
        from: 'beGai', to: 'me', cols: 8, rows: 10,
        guide: 'Bé dùng ngón tay dò đường trước, sau đó mới vẽ bằng bút chì theo lối trắng, không vẽ xuyên qua tường.',
        steps: ['Dò đường bằng ngón tay', 'Vẽ bằng bút chì', 'Tô màu hình mẹ'] },
      { type: 'tomau', id: 'to-mau-binh-sen', name: 'Bình hoa sen', tag: 'Tô màu theo số',
        title: 'Bình hoa sen tặng mẹ', sub: 'Bé tô màu theo số, mỗi số là một màu ở bảng phía dưới',
        pic: 'pn_binhSen',
        legend: [[1, '#F25C54', 'đỏ'], [2, '#FF8FB1', 'hồng'], [3, '#A0663E', 'nâu'], [4, '#4FA8E8', 'xanh dương'], [5, '#6CC551', 'xanh lá'], [6, '#FFD23F', 'vàng']],
        guide: 'Bé đọc số trong từng phần, tìm màu ở bảng rồi tô kín, không lem ra ngoài nét. Phần không có số, bé tô tuỳ thích.',
        steps: ['Đọc số trong hình', 'Tìm màu ở bảng', 'Tô kín, không lem'] },
      { type: 'pn_luoi', id: 'luoi-trai-tim', name: 'Trái tim yêu thương', tag: 'Tô màu theo số · lưới',
        title: 'Trái tim yêu thương', sub: 'Bé tô mỗi ô theo màu của số, tô xong sẽ hiện ra một hình bí mật',
        grid: ['31113331113', '11211311111', '12111111111', '11111111111', '11111111111', '31111111113', '33111111133', '33311111333', '33331113333', '33333133333'],
        legend: [[1, '#F25C54', 'đỏ'], [2, '#FF8FB1', 'hồng'], [3, '#9ADCF5', 'xanh da trời']],
        guide: 'Bé tô lần lượt từng hàng từ trên xuống, xong thì đoán hình. Cô gợi ý bé tặng trái tim cho người bé yêu thương.',
        steps: ['Đọc số trong ô', 'Tô theo màu của số', 'Đoán hình bí mật'] },
      { type: 'khac', id: 'tim-diem-khac', name: 'Tìm điểm khác nhau', tag: 'Quan sát',
        title: 'Tìm điểm khác nhau', sub: 'Hai bức tranh góc nhà chuẩn bị quà tặng mẹ có 5 điểm khác nhau',
        bg: 'phong',
        items: [['pn_quaTang', 20, 53, 22], ['pn_banhKem', 49, 51, 26], ['pn_thiep', 79, 53, 22], ['tv_binhHoa', 110, 48, 30], ['qh_aoDai', 146, 46, 34], ['qh_nonLa', 20, 18, 18], ['tim', 45, 17, 14], ['pn_phongBi', 124, 17, 18], ['tim', 156, 15, 14]],
        diffs: [{ i: 6, op: 'bo' }, { i: 3, op: 'doi', ic: 'pn_boHoa' }, { i: 1, op: 'co', s: 19 }, { i: 5, op: 'doi', ic: 'qh_sen' }, { op: 'them', it: ['pn_hoaHong', 63, 18, 16] }],
        guide: 'Cô cho bé so sánh từng góc của hai bức tranh, tìm được điểm nào thì khoanh ở tranh dưới và tô một ô tròn.',
        steps: ['So sánh từng góc tranh', 'Khoanh điểm khác', 'Tô ô tròn'] },
      { type: 'pn_doan', id: 'do-vui', name: 'Đố vui 20/10', tag: 'Đố vui · chọn đáp án',
        title: 'Đố vui 20/10', sub: 'Cô đọc câu hỏi, bé khoanh tròn hình đúng',
        rows: [{ q: 'Bông hoa nào là hoa sen?', ops: ['qh_sen', 'pn_hoaHong', 'tv_hoa'] },
          { q: 'Chiếc nón nào là nón lá?', ops: ['qh_nonLa', 'nh_mu', 'md_muLen'] },
          { q: 'Trang phục nào là áo dài?', ops: ['qh_aoDai', 'nh_aoMua', 'md_aoAm'] },
          { q: 'Ai là cô giáo của bé?', ops: ['tm_coGiao', 'nn_bacSi', 'nn_daubep'] }],
        guide: 'Cô đọc chậm từng câu hỏi, cho bé gọi tên cả ba hình rồi mới chọn. Cô kể thêm về áo dài, nón lá của phụ nữ Việt Nam.',
        steps: ['Nghe cô đọc câu hỏi', 'Gọi tên ba hình', 'Khoanh hình đúng'] },
      { type: 'pn_noicham', id: 'noi-cham-ao-dai', name: 'Nối số bí mật', tag: 'Nối số 1–21 · 5–6 tuổi',
        title: 'Nối số bí mật', sub: 'Bé nối các chấm theo thứ tự số từ 1 xem hiện ra hình gì nhé',
        pts: [[85, 58], [105, 58], [122, 70], [166, 108], [158, 120], [120, 98], [116, 132], [128, 218], [62, 218], [74, 132], [70, 98], [32, 120], [24, 108], [68, 70]], step: 30, hint: ['qh_nonLa', 160, 200, 26],
        guide: 'Bé đếm và nối lần lượt 1, 2, 3… đến số cuối rồi nối về số 1. Hiện ra chiếc áo dài, bé tô màu thật đẹp.',
        steps: ['Tìm số 1', 'Nối theo thứ tự số', 'Tô màu hình hiện ra'] },
      { type: 'pn_duongdi', id: 'duong-di-theo-so', name: 'Đường đi theo số', tag: 'Đếm 1–20 · 5–6 tuổi',
        title: 'Đường đi theo số', sub: 'Bé tô màu các ô theo thứ tự 1, 2, 3… đến 20 để bạn nhỏ mang hoa đến tặng cô',
        from: 'beTrai', to: 'tm_coGiao', n: 20,
        guide: 'Bắt đầu ở ô số 1, bé tìm số tiếp theo ở ô bên cạnh (trên, dưới, trái, phải). Bé quên số thì nhìn dãy số phía dưới.',
        steps: ['Bắt đầu ở số 1', 'Tìm số tiếp theo ở ô kề', 'Tô màu đến số 20'] },
      { type: 'tochu', id: 'to-chu', name: 'Tô chữ yêu thương', tag: 'Tô chữ · 5–6 tuổi',
        title: 'Tô chữ yêu thương', sub: 'Bé đọc to rồi tô theo nét chấm',
        rows: [['me', 'mẹ'], ['ba', 'bà'], ['qh_sen', 'sen'], ['qh_nonLa', 'nón'], ['pn_hoaHong', 'hồng']],
        guide: 'Dành cho bé 5–6 tuổi: cô đọc mẫu, bé đọc theo, cô cầm tay bé tô chữ đầu tiên rồi bé tự tô theo đúng chiều nét.',
        steps: ['Đọc to chữ mẫu', 'Nhìn chữ màu', 'Tô theo nét chấm'] },
      { type: 'pn_thiep', id: 'thiep-tang-me', name: 'Thiệp tặng mẹ', tag: 'Bé làm thiệp',
        title: 'Thiệp tặng mẹ', sub: 'Bé tô màu bó hoa, tô chữ rồi viết hoặc vẽ lời chúc tặng mẹ',
        pic: 'pn_boHoa', text: 'Con yêu mẹ!', label: 'Lời chúc của bé (bé viết hoặc vẽ):',
        decor: [['qh_sen', 36, 70, 18], ['tim', 154, 70, 15]],
        guide: 'Cô cắt theo nét đứt. Bé tô màu bó hoa, vẽ lời chúc, bé 5–6 tuổi tô thêm dòng chữ. Cô ghi giúp lời bé nói để bé tặng mẹ hoặc người phụ nữ bé yêu thương.',
        steps: ['Tô màu bó hoa', 'Tô chữ nét đứt', 'Viết, vẽ lời chúc'] }
    ]
  });

  /* Sự kiện xếp theo năm học (tháng 9 → tháng 8) */
  function key(e){ var m = /(\d+)\/(\d+)/.exec(e.date || ''); return m ? ((+m[2] + 3) % 12) * 40 + (+m[1]) : 999; }
  PSK.groups.forEach(function(g){ if (g.id === 'su-kien') g.items.sort(function(a, b){ return key(a) - key(b); }); });
})();
