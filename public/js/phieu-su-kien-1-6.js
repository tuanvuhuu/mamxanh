/* Phiếu học tập sự kiện – Quốc tế Thiếu nhi 1/6, 20 phiếu.
   Dữ liệu cho bộ sinh phieu-su-kien-ve.js; hình sticker tiền tố tn_ ở cuối phieu-su-kien-hinh.js.
   File này đăng ký thêm 8 dạng bài mới (tiền tố tn_):
     tn_khacnhom  Hình nào khác nhóm     rows: [['hinh' x 5], …] (5 hàng, một hình khác nhóm)
     tn_cong      Đếm và cộng            rows: [['hinh', a, b], …] (a, b ≤ 3)
     tn_luoi      Tô màu ô theo số       grid: ['..33..', …] (chữ số = số màu, '.' = ô trắng), legend như tô màu theo số
     tn_noiso     Nối chấm theo số       pts: [[x, y], …] (mm trên phiếu), tail: nét vẽ sẵn, deco: [['hinh', x, y, cỡ], …]
     tn_duongso   Đường đi theo số       path: [[cột, hàng], …] (lưới 6 x 6), from, to: hình bắt đầu / về đích
     tn_trochoi   Trò chơi bé thích      items: [['hinh', 'tên trò chơi'], …] (6 ô), bé tô 1–3 trái tim
     tn_banbe     Bạn bè khắp thế giới   hello: [['lời chào', 'tiếng …'], …] (5 ô)
     tn_dieuuoc   Điều ước của bé        khung vẽ, dòng cô ghi lời bé, hàng hình trang trí deco: ['hinh', …] */
(function(){
  var V = PSK.ve, T = V.types, ic = V.ic, BR = '#3a2620', A = { x: 10, y: 46, w: 170, h: 186 };
  function f(n){ return Math.round(n * 100) / 100; }
  function esc(t){ return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function tx(x, y, s, size, o){
    o = o || {};
    return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (o.a || 'middle') + '" font-family="' + (o.b ? "'Baloo 2', sans-serif" : "'Nunito', sans-serif") + '" font-weight="' + (o.w || 800) + '" font-size="' + size + '" fill="' + (o.fill || '#2b2b2b') + '">' + esc(s) + '</text>';
  }
  function rect(x, y, w, h, rx, fill, st, sw, x2){ return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + rx + '" fill="' + fill + '" stroke="' + st + '" stroke-width="' + (sw || .6) + '"' + (x2 || '') + '/>'; }
  function rows(n, gap){ var h = (A.h - gap * (n - 1)) / n; return { h: h, y: function(i){ return A.y + i * (h + gap); } }; }
  /* bảng màu ở chân phiếu (giống dạng tô màu theo số) */
  function legend(c, L){
    var ws = L.map(function(x){ return 12 + x[2].length * 1.95; }), tot = ws.reduce(function(a, b){ return a + b; }, 0), gp = Math.min(8, (160 - tot) / (L.length - 1)), x0 = 95 - (tot + gp * (L.length - 1)) / 2, s = rect(10, 211, 170, 18, 5, c.soft, c.main, .5);
    L.forEach(function(x, i){
      var cx = x0 + 5; x0 += ws[i] + gp;
      s += '<circle class="keep" cx="' + f(cx) + '" cy="220" r="5" fill="' + x[1] + '" stroke="' + BR + '" stroke-width=".45"/>' +
        '<text class="keep" x="' + f(cx) + '" y="221.9" text-anchor="middle" font-family="\'Baloo 2\', sans-serif" font-weight="800" font-size="5.4" fill="#fff" stroke="' + BR + '" stroke-width=".25">' + x[0] + '</text>' +
        tx(cx + 7, 221.3, x[2], 3.5, { a: 'start', w: 800, fill: '#333' });
    });
    return s;
  }
  /* trái tim để trống cho bé tô (đo được như một hình) */
  function heart(cx, cy, s, c){
    var k = s / 100;
    return '<g class="ic" transform="translate(' + f(cx - 50 * k) + ',' + f(cy - 50 * k) + ') scale(' + f(k) + ')"><path d="M50,86 C22,66 10,50 14,33 C18,17 40,14 50,30 C60,14 82,17 86,33 C90,50 78,66 50,86Z" fill="#fff" stroke="' + c + '" stroke-width="' + f(.55 / k) + '" stroke-linejoin="round"/></g>';
  }

  /* ---------- Dạng bài mới ---------- */
  /* Hình nào khác nhóm: mỗi hàng 5 ô, bé khoanh tròn hình không cùng nhóm */
  T.tn_khacnhom = function(th, w){
    var c = th.color, R = rows(w.rows.length, 3.5), s = '';
    w.rows.forEach(function(row, i){
      var y = R.y(i), cy = y + R.h / 2, B = Math.min(27, R.h - 6);
      s += rect(10, y, 170, R.h, 5, c.soft, c.main, .5);
      s += '<circle cx="18.5" cy="' + f(cy) + '" r="4.2" fill="' + c.main + '" stroke="' + c.main + '" stroke-width=".4"/>' + tx(18.5, cy + 1.75, i + 1, 4.8, { b: 1, fill: '#fff' });
      row.forEach(function(n, j){
        var cx = 101 + (j - 2) * 31.5;
        s += rect(cx - B / 2, cy - B / 2, B, B, 4, '#fff', '#e3d6cc', .4) + ic(n, cx, cy, B - 5.5, { fit: 1 });
      });
    });
    return s;
  };
  /* Đếm và cộng: [nhóm a] + [nhóm b] = [ô viết số] */
  T.tn_cong = function(th, w){
    var c = th.color, R = rows(w.rows.length, 3.5), s = '';
    function grp(n, k, x, y, bw, bh){
      var sz = Math.min(bh - 6, (bw - 8 - 3 * (k - 1)) / k, 16), o = '';
      for (var j = 0; j < k; j++) o += ic(n, x + bw / 2 + (j - (k - 1) / 2) * (sz + 3), y + bh / 2, sz, { fit: 1 });
      return rect(x, y, bw, bh, 5, '#fff', c.main, .5) + o;
    }
    w.rows.forEach(function(row, i){
      var y = R.y(i), bh = R.h - 7, by = y + 3.5, cy = y + R.h / 2;
      s += rect(10, y, 170, R.h, 5, c.soft, c.main, .5);
      s += grp(row[0], row[1], 14, by, 57, bh) + tx(77, cy + 3.2, '+', 9, { b: 1, fill: c.title });
      s += grp(row[0], row[2], 83, by, 57, bh) + tx(146.5, cy + 3.2, '=', 9, { b: 1, fill: c.title });
      s += rect(153, cy - 10.5, 22, 21, 4, '#fff', c.main, .7, ' stroke-dasharray="1.6 1.2"');
    });
    return s;
  };
  /* Tô màu ô theo số (tranh điểm ảnh) */
  T.tn_luoi = function(th, w){
    var c = th.color, G = w.grid, R = G.length, C = G[0].length, cs = Math.min(156 / R, 150 / C), x0 = 95 - C * cs / 2, y0 = 49 + (158 - R * cs) / 2, s = '';
    G.forEach(function(row, j){
      row.split('').forEach(function(ch, i){
        var x = x0 + i * cs, y = y0 + j * cs;
        s += rect(x, y, cs, cs, 0, '#fff', '#b9b9b9', .3);
        if (ch !== '.') s += tx(x + cs / 2, y + cs / 2 + 1.5, ch, 4.2, { b: 1, fill: '#555' });
      });
    });
    s += rect(x0, y0, C * cs, R * cs, 1, 'none', c.main, .8);
    return s + legend(c, w.legend);
  };
  /* Nối chấm theo số: số đặt ra phía ngoài chấm, theo hướng từ tâm hình */
  T.tn_noiso = function(th, w){
    var c = th.color, P = w.pts, cx = 0, cy = 0, s = '';
    P.forEach(function(p){ cx += p[0] / P.length; cy += p[1] / P.length; });
    if (w.str) s += '<path d="' + w.str + '" fill="none" stroke="#9a8a80" stroke-width=".45" stroke-dasharray="1 1.2" stroke-linecap="round"/>';
    if (w.tail) s += '<path d="' + w.tail + '" fill="none" stroke="' + c.main + '" stroke-width=".8" stroke-dasharray="1.4 1.2" stroke-linecap="round"/>';
    (w.bows || []).forEach(function(b){ s += '<path d="M' + b[0] + ',' + b[1] + ' l-5,-3.2 l0,6.4Z M' + b[0] + ',' + b[1] + ' l5,-3.2 l0,6.4Z" fill="' + b[2] + '" stroke="' + BR + '" stroke-width=".4" stroke-linejoin="round"/>'; });
    (w.deco || []).forEach(function(d){ s += ic(d[0], d[1], d[2], d[3], { fit: 1 }); });
    P.forEach(function(p, i){
      var dx = p[0] - cx, dy = p[1] - cy, L = Math.sqrt(dx * dx + dy * dy) || 1, o = (w.lab && w.lab[i]) || [dx / L * 5.8, dy / L * 5.8];
      s += '<circle class="keep" cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="1.5" fill="' + (i ? BR : '#F25C54') + '" stroke="' + BR + '" stroke-width=".3"/>';
      s += tx(p[0] + o[0], p[1] + o[1] + 1.6, i + 1, 4.6, { b: 1, fill: i ? '#333' : '#F25C54' });
    });
    return s;
  };
  /* Đường đi theo số: lưới 6 x 6, bé tô các ô theo thứ tự 1, 2, 3… */
  T.tn_duongso = function(th, w, r){
    var c = th.color, N = 6, cs = 21, x0 = 32, y0 = 50, path = w.path, n = path.length, val = {}, s = '';
    function key(x, y){ return x + ',' + y; }
    path.forEach(function(p, i){ val[key(p[0], p[1])] = i + 1; });
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      if (val[key(x, y)]) continue;
      /* số gây nhiễu: không được tạo lối tắt (khác số liền trước / liền sau của ô đường đi kề bên) */
      var bad = {}; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function(d){ var v = val[key(x + d[0], y + d[1])]; if (v) { bad[v - 1] = bad[v] = bad[v + 1] = 1; } });
      var v2, tries = 0; do { v2 = 1 + Math.floor(r() * n); tries++; } while (bad[v2] && tries < 200);
      val[key(x, y)] = -v2;
    }
    for (y = 0; y < N; y++) for (x = 0; x < N; x++) {
      var v = val[key(x, y)], X = x0 + x * cs, Y = y0 + y * cs, st = v === 1 || v === n;
      s += rect(X + .8, Y + .8, cs - 1.6, cs - 1.6, 3, st ? c.soft : '#fff', st ? c.main : '#cfc4bd', st ? .8 : .45);
      s += tx(X + cs / 2, Y + cs / 2 + 2.4, Math.abs(v), 6.8, { b: 1, fill: st ? c.title : '#3a3a3a' });
    }
    var fy = y0 + (path[0][1] + .5) * cs, ty = y0 + (path[n - 1][1] + .5) * cs;
    s += ic(w.from, 20.5, fy - 2, 17, { fit: 1 }) + tx(20.5, fy + 11.5, 'Bắt đầu', 3.2, { fill: c.title });
    s += ic(w.to, 169.5, ty - 2, 17, { fit: 1 }) + tx(169.5, ty + 11.5, 'Về đích', 3.2, { fill: c.title });
    s += tx(14, 192, 'Bé đếm theo dãy số:', 4.2, { a: 'start', fill: c.title });
    for (var i = 1; i <= n; i++) {
      var qx = 95 + (i - (n + 1) / 2) * 10.6;
      s += '<circle cx="' + f(qx) + '" cy="206" r="4.3" fill="#fff" stroke="' + c.main + '" stroke-width=".6"/>' + tx(qx, 207.8, i, 4.8, { b: 1, fill: c.title });
    }
    s += tx(95, 222, 'Ô xuất phát và ô về đích đã được tô sẵn viền màu.', 3.4, { w: 700, fill: '#666' });
    return s;
  };
  /* Trò chơi bé thích: 6 ô, bé tô 1, 2 hoặc 3 trái tim */
  T.tn_trochoi = function(th, w){
    var c = th.color, R = rows(3, 4), s = '';
    w.items.forEach(function(it, i){
      var x = i % 2 ? 97 : 10, y = R.y(Math.floor(i / 2)), cy = y + R.h / 2;
      s += rect(x, y, 83, R.h, 6, c.soft, c.main, .5) + rect(x + 4, y + 4, 42, R.h - 8, 5, '#fff', '#e3d6cc', .4) + ic(it[0], x + 25, cy, Math.min(34, R.h - 16), { fit: 1 });
      s += tx(x + 64.5, cy - 4, it[1], 5, { b: 1, fill: c.title });
      for (var j = 0; j < 3; j++) s += heart(x + 64.5 + (j - 1) * 10.5, cy + 8, 8.5, c.main);
    });
    return s;
  };
  /* Bạn bè khắp thế giới */
  T.tn_banbe = function(th, w){
    var c = th.color, s = rect(10, 47, 170, 78, 6, c.soft, c.main, .5);
    s += ic('tn_namTay', 39, 87, 48, { fit: 1 }) + ic('tn_diaCau', 95, 86, 46, { fit: 1 }) + ic('tn_namTay2', 151, 87, 48, { fit: 1 });
    s += tx(14, 135.5, 'Bé nói lời chào như các bạn:', 4.4, { a: 'start', fill: c.title });
    var cw = (170 - 4 * 4) / 5;
    w.hello.forEach(function(h, i){
      var x = 10 + i * (cw + 4);
      s += rect(x, 140, cw, 26, 6, '#fff', c.main, .6) + tx(x + cw / 2, 153, h[0], f(Math.min(5.2, (cw - 6) / (h[0].length * .55))), { b: 1, fill: c.title }) + tx(x + cw / 2, 161, h[1], 3, { w: 700, fill: '#666' });
    });
    s += rect(10, 172, 170, 58, 6, '#fff', c.main, .7, ' stroke-dasharray="2 1.6"');
    s += tx(16, 180.5, 'Bé vẽ mình và một người bạn cùng nắm tay nhau', 4, { a: 'start', w: 800, fill: c.title });
    return s;
  };
  /* Điều ước của bé */
  T.tn_dieuuoc = function(th, w){
    var c = th.color, s = rect(10, 47, 170, 112, 7, '#fff', c.main, .8, ' stroke-dasharray="2.4 1.8"');
    s += tx(16, 56.5, 'Ngày 1/6 này, bé ước…', 5, { a: 'start', b: 1, fill: c.title });
    s += ic('tn_bongBayXanh', 160, 59, 15, { fit: 1 }) + ic('tn_bongBay', 171, 61, 13, { fit: 1 });
    s += tx(14, 170, 'Cô ghi lại điều ước bé kể:', 4.2, { a: 'start', fill: c.title });
    [180, 191, 202].forEach(function(y){ s += '<line x1="14" y1="' + y + '" x2="176" y2="' + y + '" stroke="#9a9a9a" stroke-width=".35" stroke-dasharray=".7 1.3"/>'; });
    w.deco.forEach(function(n, i){ s += ic(n, 95 + (i - (w.deco.length - 1) / 2) * 33, 219, n === 'tn_namTay' ? 22 : 19, { fit: 1 }); });
    return s;
  };

  /* ---------- Tranh tô màu theo số: chùm bóng bay, hộp quà và con diều ---------- */
  V.pics.tn_bongBayQua = [
    { d: 'M12,206 L12,180 Q50,164 95,176 Q140,188 178,170 L178,206Z', n: 4, at: [[22, 197], [160, 193]] },
    { d: 'M20,66 a12,12 0 1,0 24,0 a12,12 0 1,0 -24,0Z', n: 2, at: [[32, 66]] },
    { l: 'M32,49 L32,46 M32,83 L32,86 M15,66 L12,66 M49,66 L52,66 M20,54 L18,52 M44,54 L46,52 M20,78 L18,80 M44,78 L46,80' },
    { d: 'M26,128 C22,120 30,114 36,118 C38,110 50,110 52,118 C58,116 62,126 56,128Z' },
    { l: 'M70,107 Q80,130 93,160 M95,97 Q92,126 95,160 M120,107 Q110,130 97,160' },
    { d: 'M70,103 L67,107.5 L73,107.5Z M95,93 L92,97.5 L98,97.5Z M120,103 L117,107.5 L123,107.5Z' },
    { d: 'M57,86 C57,74 63,66 70,66 C77,66 83,74 83,86 C83,96 76,104 70,104 C64,104 57,96 57,86Z', n: 1, at: [[70, 86]] },
    { d: 'M107,86 C107,74 113,66 120,66 C127,66 133,74 133,86 C133,96 126,104 120,104 C114,104 107,96 107,86Z', n: 6, at: [[120, 86]] },
    { d: 'M82,74 C82,62 88,54 95,54 C102,54 108,62 108,74 C108,84 101,94 95,94 C89,94 82,84 82,74Z', n: 3, at: [[95, 74]] },
    { d: 'M150,48 L134,72 L150,72Z', n: 5, at: [[145, 66]] },
    { d: 'M150,48 L166,72 L150,72Z', n: 2, at: [[155, 66]] },
    { d: 'M134,72 L150,100 L150,72Z', n: 3, at: [[145, 80]] },
    { d: 'M166,72 L150,100 L150,72Z', n: 4, at: [[155, 80]] },
    { l: 'M150,100 C140,112 162,120 150,134 C142,144 156,150 150,160' },
    { d: 'M38,186 a10,10 0 1,0 20,0 a10,10 0 1,0 -20,0Z', n: 5, at: [[42.5, 186, 3.8], [53.5, 186, 3.8]] },
    { d: 'M48,176 C53,180 53,192 48,196 C43,192 43,180 48,176Z', n: 3, at: [[48, 186, 3.6]] },
    { l: 'M140,190 L140,204 M140,199 Q135,195 133,197 M140,199 Q145,195 147,197' },
    { d: 'M134,185 a6,6 0 1,0 12,0 a6,6 0 1,0 -12,0Z', n: 6, at: [[140, 185.4, 3.6]] },
    { d: 'M78,170 L112,170 L112,200 L78,200Z', n: 1, at: [[85, 187], [105, 187]] },
    { d: 'M91,170 L99,170 L99,200 L91,200Z', n: 2, at: [[95, 186, 3.6]] },
    { d: 'M74,160 L116,160 L116,170 L74,170Z', n: 6, at: [[84, 165.4, 3.8], [106, 165.4, 3.8]] },
    { d: 'M91,160 L99,160 L99,170 L91,170Z', n: 2, at: [[95, 166.6, 3.4]] }
  ];

  V.add({
    id: '1-6', group: 'su-kien', name: 'Quốc tế Thiếu nhi', date: '1/6',
    color: { main: '#EF5D8E', soft: '#FFF1F6', accent: '#FFC233', title: '#CC3A6E', wall: '#EF6F98', trace: '#E5507F' },
    corner: ['tn_bongBay', 'tn_chongChong'],
    sheets: [
      { type: 'dem', id: 'dem-qua-1-6', name: 'Đếm quà Tết thiếu nhi', tag: 'Đếm số 1–6',
        title: 'Đếm quà Tết thiếu nhi', sub: 'Bé đếm số hình trong mỗi hàng rồi khoanh tròn số đúng',
        rows: [['tn_bongBay', 3], ['tn_keo', 5], ['tn_gau', 4], ['tn_kem', 6]],
        guide: 'Cô cho bé gọi tên từng hình (bóng bay, kẹo, gấu bông, kem), chỉ tay đếm từng hình rồi khoanh tròn số đúng.',
        steps: ['Gọi tên hình', 'Chỉ tay đếm', 'Khoanh tròn số đúng'] },
      { type: 'bong', id: 'do-choi-va-bong', name: 'Đồ chơi và bóng', tag: 'Nối hình với bóng',
        title: 'Đồ chơi và bóng', sub: 'Bé nối mỗi đồ chơi với chiếc bóng giống hệt nó',
        items: ['tn_gau', 'tn_oto', 'tn_chongChong', 'tn_dieu', 'tn_bupBe'],
        guide: 'Cô gợi ý bé nhìn kỹ hình dáng của bóng như tai gấu, bánh ô tô, đuôi diều, rồi kẻ đường nối từ chấm bên trái sang chấm bên phải.',
        steps: ['Quan sát hình', 'Tìm bóng giống hình', 'Nối hai chấm'] },
      { type: 'tn_trochoi', id: 'tro-choi-be-thich', name: 'Trò chơi bé thích', tag: 'Trò chuyện · Bày tỏ',
        title: 'Trò chơi bé thích', sub: 'Bé thích trò chơi nào? Thích một chút tô 1 trái tim, rất thích tô 3 trái tim',
        items: [['tn_cauTruot', 'Cầu trượt'], ['tn_xichDu', 'Xích đu'], ['tn_dieu', 'Thả diều'], ['tn_bong', 'Chơi bóng'], ['tn_bupBe', 'Chơi búp bê'], ['tn_oto', 'Ô tô đồ chơi']],
        guide: 'Cô hỏi bé thích trò chơi nào nhất, vì sao, bé thích chơi cùng ai. Bé tô trái tim theo mức bé thích rồi kể cho bạn nghe.',
        steps: ['Gọi tên trò chơi', 'Tô trái tim', 'Kể cho bạn nghe'] },
      { type: 'nhieuit', id: 'nhieu-hon-it-hon', name: 'Bên nào nhiều hơn?', tag: 'Nhiều – ít',
        title: 'Bên nào nhiều hơn?', sub: 'Bé đếm hai nhóm rồi đánh dấu vào ô dưới nhóm nhiều hơn',
        rows: [['tn_bongBayXanh', 3, 5], ['tn_keoMut', 4, 2], ['tn_qua', 1, 3], ['tn_bong', 6, 4]],
        guide: 'Cô cho bé đếm từng nhóm hoặc nối mỗi hình bên trái với một hình bên phải. Nhóm còn thừa hình là nhóm nhiều hơn.',
        steps: ['Đếm hai nhóm', 'So sánh nhiều – ít', 'Đánh dấu nhóm nhiều hơn'] },
      { type: 'tonho', id: 'to-nhat-nho-nhat', name: 'To nhất, nhỏ nhất', tag: 'So sánh to – nhỏ',
        title: 'To nhất, nhỏ nhất', sub: 'Bé khoanh tròn hình to nhất, gạch chân hình nhỏ nhất',
        rows: ['tn_gau', 'tn_bongBayVang', 'tn_qua', 'tn_kem'],
        guide: 'Cô cho bé so sánh từng hàng và nói: hình này to nhất, hình này nhỏ nhất. Sau đó bé khoanh tròn và gạch chân.',
        steps: ['So sánh cả hàng', 'Khoanh hình to nhất', 'Gạch chân hình nhỏ nhất'] },
      { type: 'ghepnua', id: 'ghep-nua-hinh', name: 'Ghép nửa hình', tag: 'Ghép nửa hình',
        title: 'Ghép nửa hình', sub: 'Bé nối nửa trái với nửa phải để được hình đúng',
        items: ['tn_gau', 'tn_oto', 'tn_kem', 'tn_diaCau', 'tn_qua'],
        guide: 'Cô cho bé chú ý màu sắc và hình dáng của từng nửa để tìm hai nửa khớp nhau, rồi nối chấm bên trái với chấm bên phải.',
        steps: ['Quan sát nửa hình', 'Tìm nửa còn lại', 'Nối hai chấm'] },
      { type: 'phanloai', id: 'do-choi-hay-banh-keo', name: 'Đồ chơi hay bánh kẹo?', tag: 'Phân loại',
        title: 'Đồ chơi hay bánh kẹo?', sub: 'Bé nối đồ chơi với hộp đồ chơi, nối bánh kẹo với hũ kẹo',
        items: [['tn_gau', 0], ['tn_oto', 0], ['tn_bupBe', 0], ['tn_keo', 1], ['tn_banhQuy', 1], ['tn_keoMut', 1]],
        targets: [{ ic: 'tn_hopDoChoi', size: 50, label: 'Hộp đồ chơi' }, { ic: 'tn_huKeo', size: 48, label: 'Hũ bánh kẹo' }],
        guide: 'Cô hỏi bé: Đây là đồ chơi hay bánh kẹo? Bé nối cho đúng, rồi kể món quà 1/6 bé thích nhất. Cô nhắc bé ăn ít đồ ngọt.',
        steps: ['Gọi tên từng hình', 'Chia hai nhóm', 'Nối với hộp hoặc hũ'] },
      { type: 'tn_khacnhom', id: 'hinh-nao-khac', name: 'Hình nào khác?', tag: 'Khác nhóm',
        title: 'Hình nào khác?', sub: 'Mỗi hàng có một hình không cùng nhóm với các hình còn lại, bé khoanh tròn hình đó',
        rows: [['tn_bongBay', 'tn_bongBay', 'tn_bongBay', 'tn_kem', 'tn_bongBay'], ['tn_gau', 'tn_qua', 'tn_gau', 'tn_gau', 'tn_gau'],
          ['tn_keo', 'tn_kem', 'tn_keoMut', 'tn_kem', 'tn_oto'], ['tn_gau', 'tn_bupBe', 'tn_keo', 'tn_bong', 'tn_oto'], ['tn_dieu', 'tn_bongBayXanh', 'tn_dieu', 'tn_xichDu', 'tn_bongBayVang']],
        guide: 'Hai hàng đầu bé tìm hình khác. Ba hàng sau cô hỏi: Các hình này đều là gì? (đồ ăn, đồ chơi, bay trên trời) rồi bé tìm hình khác nhóm.',
        steps: ['Gọi tên các hình', 'Tìm điểm chung', 'Khoanh hình khác nhóm'] },
      { type: 'quyluat', id: 'quy-luat', name: 'Hình nào tiếp theo?', tag: 'Quy luật',
        title: 'Hình nào tiếp theo?', sub: 'Bé tìm quy luật rồi khoanh tròn hình đúng ở bên phải',
        rows: [
          { seq: ['tn_bongBay', 'tn_qua', 'tn_bongBay', 'tn_qua', 'tn_bongBay'], ans: 'tn_qua', alt: 'tn_keoMut' },
          { seq: ['tn_gau', 'tn_oto', 'tn_gau', 'tn_oto', 'tn_gau'], ans: 'tn_oto', alt: 'tn_gau' },
          { seq: ['tn_keo', 'tn_keo', 'tn_kem', 'tn_keo', 'tn_keo'], ans: 'tn_kem', alt: 'tn_keo' },
          { seq: ['tn_dieu', 'tn_chongChong', 'tn_qua', 'tn_dieu', 'tn_chongChong'], ans: 'tn_qua', alt: 'tn_dieu' },
          { seq: ['tn_bong', 'tn_bupBe', 'tn_bupBe', 'tn_bong', 'tn_bupBe'], ans: 'tn_bupBe', alt: 'tn_bong' }],
        guide: 'Cô cùng bé đọc to tên các hình theo hàng (bóng bay, hộp quà, bóng bay…) để bé nghe ra quy luật, rồi khoanh hình phù hợp.',
        steps: ['Đọc to tên hình', 'Tìm quy luật', 'Khoanh hình đúng'] },
      { type: 'tn_banbe', id: 'ban-be-khap-the-gioi', name: 'Bạn bè khắp thế giới', tag: 'Làm quen · Vẽ',
        title: 'Bạn bè khắp thế giới', sub: 'Trẻ em ở mọi nơi trên Trái Đất đều là bạn của nhau',
        hello: [['Xin chào', 'tiếng Việt'], ['Hello', 'tiếng Anh'], ['Bonjour', 'tiếng Pháp'], ['Ni hao', 'tiếng Trung'], ['Konnichiwa', 'tiếng Nhật']],
        guide: 'Cô kể: 1/6 là ngày của trẻ em khắp thế giới. Bé nói lời chào theo cô, tô màu các bạn rồi vẽ mình nắm tay một người bạn.',
        steps: ['Nghe cô kể', 'Nói lời chào', 'Vẽ mình và bạn'] },
      { type: 'tonet', id: 'to-net-vui-choi', name: 'Đường đến khu vui chơi', tag: 'Tô nét',
        title: 'Đường đến khu vui chơi', sub: 'Bé tô theo nét chấm để đưa các bạn và đồ chơi về đúng chỗ',
        rows: [['tn_be', 'thang', 'tn_cauTruot'], ['tn_dieu', 'song', 'tn_cauVong'], ['tn_bongBay', 'cau', 'tn_qua'], ['tn_oto', 'rang', 'tn_gau'], ['tn_chongChong', 'vong', 'tn_beGai']],
        guide: 'Bé đặt bút ở chấm đỏ, tô theo nét chấm từ trái sang phải, không nhấc bút. Bé nhỏ có thể đưa ngón tay theo nét trước.',
        steps: ['Đặt bút ở chấm đỏ', 'Tô từ trái sang phải', 'Tô màu hình hai bên'] },
      { type: 'tn_cong', id: 'dem-va-cong', name: 'Gộp lại có bao nhiêu?', tag: 'Gộp hai nhóm · 5–6 tuổi',
        title: 'Gộp lại có bao nhiêu?', sub: 'Bé đếm hai nhóm, gộp lại rồi viết số vào ô trống',
        rows: [['tn_keo', 2, 1], ['tn_bongBay', 1, 3], ['tn_kem', 2, 2], ['tn_qua', 3, 1], ['tn_keoMut', 3, 2]],
        guide: 'Bé đếm nhóm thứ nhất, đếm tiếp sang nhóm thứ hai. Dấu + là gộp lại, dấu = là có tất cả. Bé viết số hoặc vẽ chấm vào ô.',
        steps: ['Đếm nhóm thứ nhất', 'Đếm tiếp nhóm thứ hai', 'Viết số vào ô'] },
      { type: 'me', id: 'be-den-cong-vien', name: 'Bé đến công viên', tag: 'Mê cung',
        title: 'Bé đến công viên', sub: 'Bé giúp bạn nhỏ tìm đường đến cầu trượt trong công viên',
        from: 'tn_be', to: 'tn_cauTruot', cols: 8, rows: 10,
        guide: 'Bé dùng ngón tay dò đường trước, sau đó mới vẽ bằng bút chì theo lối trắng, không vẽ xuyên qua tường.',
        steps: ['Dò đường bằng ngón tay', 'Vẽ bằng bút chì', 'Tô màu cầu trượt'] },
      { type: 'khac', id: 'tim-diem-khac', name: 'Tìm điểm khác nhau', tag: 'Quan sát',
        title: 'Tìm điểm khác nhau', sub: 'Hai bức tranh công viên ngày 1/6 có 5 điểm khác nhau',
        bg: 'rung',
        items: [['tn_cauTruot', 30, 40, 42], ['tn_xichDu', 132, 42, 38], ['tn_namTay', 82, 51, 30], ['tn_bongBay', 100, 21, 16], ['tn_bong', 112, 69, 12], ['tn_gau', 54, 69, 14], ['tn_kem', 160, 70, 12]],
        diffs: [{ i: 3, op: 'bo' }, { i: 4, op: 'doi', ic: 'tn_qua' }, { i: 1, op: 'co', s: 26 }, { i: 2, op: 'lat' }, { op: 'them', it: ['tn_dieu', 62, 27, 15] }],
        guide: 'Cô cho bé so sánh từng góc của hai bức tranh, tìm được điểm nào thì khoanh ở tranh dưới và tô một ô tròn.',
        steps: ['So sánh từng góc tranh', 'Khoanh điểm khác', 'Tô ô tròn'] },
      { type: 'tomau', id: 'to-mau-bong-bay', name: 'Tô màu bóng bay và quà', tag: 'Tô màu theo số',
        title: 'Tô màu bóng bay và quà', sub: 'Bé tô màu theo số, mỗi số là một màu ở bảng phía dưới',
        pic: 'tn_bongBayQua',
        legend: [[1, '#F25C54', 'đỏ'], [2, '#FFD23F', 'vàng'], [3, '#4AA3DF', 'xanh dương'], [4, '#6CC551', 'xanh lá'], [5, '#FF9F1C', 'cam'], [6, '#FF8FB1', 'hồng']],
        guide: 'Cô cho bé đọc số trong từng phần, tìm màu ở bảng rồi tô kín, không lem ra ngoài nét. Phần không có số bé tô tuỳ thích.',
        steps: ['Đọc số trong hình', 'Tìm màu ở bảng', 'Tô kín, không lem'] },
      { type: 'tn_luoi', id: 'to-o-que-kem', name: 'Tô ô thành cây kem', tag: 'Tô màu ô theo số',
        title: 'Tô ô thành cây kem', sub: 'Bé tô màu từng ô theo số để hiện ra một cây kem ốc quế mát lạnh',
        grid: ['.....33.....', '.....33.....', '...111111...', '..11111111..', '.1141111411.', '.1111111111.', '.1111411111.', '..11111111..', '..22222222..', '...222222...', '...222222...', '....2222....', '....2222....', '.....22.....'],
        legend: [[1, '#FF8FB1', 'hồng'], [2, '#C98B5A', 'nâu'], [3, '#F25C54', 'đỏ'], [4, '#FFD23F', 'vàng']],
        guide: 'Cô hướng dẫn bé tô lần lượt từng màu: tìm hết các ô số 1 tô hồng, rồi đến số 2, 3, 4. Ô không có số để trắng.',
        steps: ['Đọc số trong ô', 'Tô từng màu một', 'Gọi tên hình hiện ra'] },
      { type: 'tn_noiso', id: 'noi-so-chiec-dieu', name: 'Nối số thành chiếc diều', tag: 'Nối chấm 1–12 · 5–6 tuổi',
        title: 'Nối số thành chiếc diều', sub: 'Bé nối các chấm theo thứ tự từ 1 đến 12 rồi nối số 12 về số 1',
        pts: [[95, 52], [110.7, 68.7], [126.3, 85.3], [142, 102], [126.3, 125.3], [110.7, 148.7], [95, 172], [79.3, 148.7], [63.7, 125.3], [48, 102], [63.7, 85.3], [79.3, 68.7]],
        lab: { 6: [6.2, 1.2] },
        str: 'M30,192.5 C22,168 46,149 71.5,137',
        tail: 'M95,174 C84,184 106,192 96,202 C88,210 102,216 98,224',
        bows: [[90.5, 186.5, '#FF8FB1'], [100, 207, '#FFD23F']],
        deco: [['tn_bongBay', 30, 66, 24], ['tn_bongBayVang', 163, 64, 20], ['tn_be', 38, 204, 36], ['tn_cauVong', 154, 208, 30]],
        guide: 'Bé đọc to từng số rồi nối chấm theo thứ tự. Nối xong, bé vẽ thêm hai que chéo cho diều và tô màu thật đẹp.',
        steps: ['Đọc to từng số', 'Nối chấm theo thứ tự', 'Vẽ thêm và tô màu'] },
      { type: 'tn_duongso', id: 'duong-di-theo-so', name: 'Đường đi theo số', tag: 'Đếm 1–15 · 5–6 tuổi',
        title: 'Đường đi theo số', sub: 'Bé tô các ô theo thứ tự 1, 2, 3… đến 15 để đưa bạn nhỏ tới cầu trượt',
        path: [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [2, 2], [3, 2], [4, 2], [4, 3], [4, 4], [4, 5], [5, 5]],
        from: 'tn_be', to: 'tn_cauTruot',
        guide: 'Bắt đầu từ ô số 1, bé tìm ô số tiếp theo nằm ngay cạnh (trên, dưới, trái, phải) rồi tô màu, cứ thế đến ô số 15.',
        steps: ['Bắt đầu ở ô số 1', 'Tìm số tiếp theo kề bên', 'Tô màu đến số 15'] },
      { type: 'tochu', id: 'to-chu-1-6', name: 'Tô chữ ngày 1/6', tag: 'Tô chữ · 5–6 tuổi',
        title: 'Tô chữ ngày 1/6', sub: 'Bé đọc to rồi tô theo nét chấm tên mỗi hình',
        rows: [['tn_kem', 'kem'], ['tn_gau', 'gấu'], ['tn_qua', 'quà'], ['tn_keo', 'kẹo'], ['tn_oto', 'xe']],
        guide: 'Dành cho bé 5–6 tuổi: cô đọc mẫu, bé đọc theo, cô cầm tay bé tô chữ đầu tiên, sau đó bé tự tô các chữ còn lại theo đúng chiều nét.',
        steps: ['Đọc to tên hình', 'Nhìn chữ mẫu', 'Tô theo nét chấm'] },
      { type: 'tn_dieuuoc', id: 'dieu-uoc-cua-be', name: 'Điều ước của bé', tag: 'Vẽ · Kể chuyện',
        title: 'Điều ước của bé', sub: 'Bé vẽ điều ước của mình trong ngày Quốc tế Thiếu nhi',
        deco: ['tn_qua', 'tn_bongBayVang', 'tn_namTay', 'tn_kem', 'tn_chongChong'],
        guide: 'Cô gợi ý bé nhắm mắt nghĩ về một điều ước, vẽ vào khung rồi kể cho cô. Cô ghi lại đúng lời bé để gửi bố mẹ.',
        steps: ['Nghĩ điều ước', 'Vẽ vào khung', 'Kể cho cô nghe'] }
    ]
  });
})();
