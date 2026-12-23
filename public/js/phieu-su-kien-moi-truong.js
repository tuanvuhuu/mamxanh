/* Phiếu học tập theo sự kiện – Ngày Môi trường thế giới (5/6).
   Dữ liệu cho bộ sinh phieu-su-kien-ve.js, cộng thêm các dạng bài riêng (tiền tố mt_) đăng ký ngay trong file này:
     mt_khacnhom  Hình nào khác nhóm      rows: [[5 hình], …]
     mt_dungsai   Việc làm đúng – sai     items: [['hinh', 'chú thích'], …] (8 việc, 2 cột)
     mt_ba        Bỏ rác đúng thùng       mode 'noi' (6 hình, nối với 3 thùng) | 'to' (12 hình, tô ô tròn theo màu thùng); items: [['hinh', 0|1|2], …]
     mt_thutu     Sắp xếp thứ tự          rows: [{ label, items: [hình theo đúng thứ tự], show: [thứ tự hiện] }, …]
     mt_noi       Nối hình với hình       pairs: [['hinhTrai', 'hinhPhai'], …]
     mt_timrac    Tìm rác dưới biển       sea: [['hinh', x, y, cỡ], …], tally: ['hinh', …]
     mt_noiso     Nối số thành hình       pts: [[x, y], …] (theo thứ tự 1, 2, 3…), c: [x, y] tâm hình, deco: [['hinh', x, y, cỡ], …]
     mt_lich      Lịch tuần việc tốt      rows: [['hinh', 'việc tốt'], …]
     mt_camket    Cam kết của bé          rows: [['hinh', 'lời hứa'], …] */
(function(){
  var V = PSK.ve, T = V.types, ic = V.ic, BR = '#3a2620', A = { x: 10, y: 46, w: 170, h: 186 };
  function f(n){ return Math.round(n * 100) / 100; }
  function esc(t){ return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function tx(x, y, s, size, o){
    o = o || {};
    return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (o.a || 'middle') + '" font-family="' + (o.b ? "'Baloo 2', sans-serif" : "'Nunito', sans-serif") + '" font-weight="' + (o.w || 800) + '" font-size="' + size + '" fill="' + (o.fill || '#2b2b2b') + '">' + esc(s) + '</text>';
  }
  function rect(x, y, w, h, rx, fill, st, sw, x2){ return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + rx + '" fill="' + fill + '" stroke="' + st + '" stroke-width="' + (sw || .6) + '"' + (x2 || '') + '/>'; }
  function dot(x, y, c){ return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="1.7" fill="' + c + '" stroke="' + BR + '" stroke-width=".35"/>'; }
  function shuffle(a, r){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function derange(n, r){ var p, b = []; for (var i = 0; i < n; i++) b.push(i); do { p = shuffle(b, r); } while (p.some(function(v, i){ return v === i; })); return p; }
  function wrap(s, n){
    var out = [''];
    s.split(' ').forEach(function(x){ var L = out[out.length - 1]; if ((L + ' ' + x).trim().length > n && L) out.push(x); else out[out.length - 1] = (L ? L + ' ' : '') + x; });
    return out;
  }
  function star(cx, cy, R, c){
    var d = '';
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? R * .45 : R; d += (i ? ' L' : 'M') + f(cx + Math.cos(a) * rr) + ',' + f(cy + Math.sin(a) * rr); }
    return '<path d="' + d + 'Z" fill="#fff" stroke="' + c + '" stroke-width=".55" stroke-linejoin="round" stroke-dasharray="1.2 .9"/>';
  }
  function tick(x, y, c){ return '<path d="M' + f(x - 2.6) + ',' + f(y) + ' L' + f(x - .6) + ',' + f(y + 2.2) + ' L' + f(x + 2.8) + ',' + f(y - 2.6) + '" fill="none" stroke="' + c + '" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, c){ return '<path d="M' + f(x - 2.3) + ',' + f(y - 2.3) + ' L' + f(x + 2.3) + ',' + f(y + 2.3) + ' M' + f(x + 2.3) + ',' + f(y - 2.3) + ' L' + f(x - 2.3) + ',' + f(y + 2.3) + '" fill="none" stroke="' + c + '" stroke-width="1.1" stroke-linecap="round"/>'; }
  var BIN = [['mt_thungHuuCo', 'Hữu cơ', '#6CC551', 'xanh lá'], ['mt_thungTaiChe', 'Tái chế', '#4FB3E8', 'xanh dương'], ['mt_thungConLai', 'Còn lại', '#AEB8C2', 'xám']];

  /* Hình nào khác nhóm: mỗi hàng 5 ô */
  T.mt_khacnhom = function(th, w){
    var c = th.color, n = w.rows.length, gap = 3.5, h = (A.h - gap * (n - 1)) / n, s = '', B = Math.min(26, h - 7), sz = B - 4.4;
    w.rows.forEach(function(row, i){
      var y = A.y + i * (h + gap), cy = y + h / 2;
      s += rect(10, y, 170, h, 5, c.soft, c.main, .5);
      row.forEach(function(it, j){ var cx = 27 + j * 34; s += rect(cx - B / 2, cy - B / 2, B, B, 4, '#fff', '#d9e7d4', .4) + ic(it, cx, cy, sz, { fit: 1 }); });
    });
    return s;
  };
  /* Việc làm đúng – sai: 8 thẻ, 2 cột; mỗi thẻ có ô ✓ và ô ✗ */
  T.mt_dungsai = function(th, w){
    var c = th.color, gap = 4, rows = Math.ceil(w.items.length / 2), h = (A.h - gap * (rows - 1)) / rows, s = '';
    w.items.forEach(function(it, i){
      var x = i % 2 ? 97 : 10, y = A.y + Math.floor(i / 2) * (h + gap), cw = 83, pw = 36;
      s += rect(x, y, cw, h, 5, c.soft, c.main, .5) + rect(x + 4, y + 4, pw, h - 8, 4, '#fff', '#d9e7d4', .4) + ic(it[0], x + 4 + pw / 2, y + h / 2, Math.min(pw, h - 8) - 5, { fit: 1 });
      var L = wrap(it[1], 16);
      L.forEach(function(t, j){ s += tx(x + 44, y + 11 + j * 5.4, t, 4.1, { a: 'start', w: 800, fill: '#333' }); });
      var by = y + h - 14.5;
      s += tick(x + 48, by + 4.5, '#2E9D5A') + rect(x + 53, by, 9, 9, 2, '#fff', c.main, .7);
      s += cross(x + 67.5, by + 4.5, '#E5484D') + rect(x + 72, by, 9, 9, 2, '#fff', c.main, .7);
    });
    return s;
  };
  /* Bỏ rác đúng thùng */
  T.mt_ba = function(th, w, r){
    var c = th.color, s = '';
    if (w.mode === 'to') {
      /* bảng màu: 3 thùng ở trên, lưới 4 x 3 hình, dưới mỗi hình một ô tròn để tô màu thùng */
      BIN.forEach(function(b, i){
        var x = 10 + i * 58, bw = 54;
        s += rect(x, 48, bw, 32, 5, '#fff', c.main, .6) + ic(b[0], x + 13.5, 64, 23, { fit: 1 });
        s += tx(x + 39.5, 61, b[1], 5, { b: 1, fill: c.title }) + '<circle class="keep" cx="' + f(x + 30) + '" cy="70" r="3.4" fill="' + b[2] + '" stroke="' + BR + '" stroke-width=".35"/>' +
          tx(x + 30, 71.5, String(i + 1), 4.2, { b: 1, fill: '#2b2b2b' }) + tx(x + 34.4, 71.1, b[3], 3, { a: 'start', w: 700, fill: '#444' });
      });
      var its = shuffle(w.items, r), cols = 4, rows = Math.ceil(its.length / cols), gap = 4, gy = 86, cw = (170 - gap * (cols - 1)) / cols, ch = (232 - gy - gap * (rows - 1)) / rows;
      its.forEach(function(it, i){
        var x = 10 + (i % cols) * (cw + gap), y = gy + Math.floor(i / cols) * (ch + gap), isz = Math.min(cw - 10, ch - 20);
        var ih = ch - 12.5; isz = Math.min(cw - 10, ih - 6);
        s += rect(x + 2, y, cw - 4, ih, 5, c.soft, c.main, .5) + ic(it[0], x + cw / 2, y + ih / 2, isz, { fit: 1 });
        s += '<circle cx="' + f(x + cw / 2) + '" cy="' + f(y + ch - 5.6) + '" r="4.6" fill="#fff" stroke="' + c.main + '" stroke-width=".7"/>';
      });
      return s;
    }
    var its2 = shuffle(w.items, r), n = its2.length, cw2 = A.w / n;
    its2.forEach(function(it, i){
      var cx = A.x + cw2 * (i + .5);
      s += rect(cx - cw2 / 2 + 1.5, 50, cw2 - 3, 38, 6, c.soft, c.main, .5) + ic(it[0], cx, 69, Math.min(cw2 - 9, 29), { fit: 1 }) + dot(cx, 94, c.main);
    });
    BIN.forEach(function(b, i){
      var cx = 38 + i * 57;
      s += dot(cx, 160, c.main) + ic(b[0], cx, 188, 46, { fit: 1 }) + tx(cx, 222, b[1], 5.4, { b: 1, fill: c.title });
    });
    return s;
  };
  /* Sắp xếp thứ tự: bé viết số 1, 2, 3… vào ô tròn dưới mỗi thẻ */
  T.mt_thutu = function(th, w){
    var c = th.color, n = w.rows.length, gap = 4, h = (A.h - gap * (n - 1)) / n, s = '';
    w.rows.forEach(function(row, i){
      var y = A.y + i * (h + gap), k = row.show.length, cw = Math.min(34, (162 - 5 * (k - 1)) / k), ch = Math.min(cw, h - 27), sp = Math.min(46, (162 - cw) / Math.max(k - 1, 1));
      s += rect(10, y, 170, h, 5, c.soft, c.main, .5) + tx(15, y + 7.6, row.label, 4.2, { a: 'start', b: 1, fill: c.title });
      row.show.forEach(function(idx, j){
        var cx = 95 + (j - (k - 1) / 2) * sp, top = y + 11.5;
        s += rect(cx - cw / 2, top, cw, ch, 4, '#fff', '#d9e7d4', .5) + ic(row.items[idx], cx, top + ch / 2, Math.min(cw, ch) - 5, { fit: 1 });
        s += '<circle cx="' + f(cx) + '" cy="' + f(top + ch + 7.5) + '" r="4.8" fill="#fff" stroke="' + c.main + '" stroke-width=".7"/>';
      });
    });
    return s;
  };
  /* Nối hình với hình (hai cột, đều là hình màu) */
  T.mt_noi = function(th, w, r){
    var c = th.color, n = w.pairs.length, h = A.h / n, p = derange(n, r), s = '', sz = Math.min(h - 10, 28);
    w.pairs.forEach(function(pr, i){
      var y = A.y + i * h + h / 2;
      s += rect(15, y - h / 2 + 2, 40, h - 4, 6, c.soft, c.main, .5) + ic(pr[0], 35, y, sz, { fit: 1 }) + dot(60, y, c.main);
      s += rect(135, y - h / 2 + 2, 40, h - 4, 6, '#EEF6FD', c.accent, .5) + ic(w.pairs[p[i]][1], 155, y, sz, { fit: 1 }) + dot(130, y, c.accent);
    });
    return s;
  };
  /* Tìm rác dưới biển: tranh biển + bảng đếm */
  T.mt_timrac = function(th, w){
    var c = th.color, s = '', X = 10, Y = 48, W = 170, Hh = 140;
    s += rect(X, Y, W, Hh, 6, '#E3F3FC', c.accent, .9);
    s += '<path d="M' + (X + .5) + ',' + (Y + 14) + ' Q' + (X + 14) + ',' + (Y + 9) + ' ' + (X + 28) + ',' + (Y + 14) + ' T' + (X + 56) + ',' + (Y + 14) + ' T' + (X + 84) + ',' + (Y + 14) + ' T' + (X + 112) + ',' + (Y + 14) + ' T' + (X + 140) + ',' + (Y + 14) + ' T' + (X + 169.5) + ',' + (Y + 14) + '" fill="none" stroke="' + c.accent + '" stroke-width=".6"/>';
    s += '<path d="M' + (X + .4) + ',' + (Y + Hh - 16) + ' Q' + (X + 40) + ',' + (Y + Hh - 24) + ' ' + (X + 85) + ',' + (Y + Hh - 17) + ' T' + (X + 169.6) + ',' + (Y + Hh - 18) + ' L' + (X + 169.6) + ',' + (Y + Hh - 6) + ' Q' + (X + 169.6) + ',' + (Y + Hh - .4) + ' ' + (X + 164) + ',' + (Y + Hh - .4) + ' L' + (X + 6) + ',' + (Y + Hh - .4) + ' Q' + (X + .4) + ',' + (Y + Hh - .4) + ' ' + (X + .4) + ',' + (Y + Hh - 6) + 'Z" fill="#F9E2B8" stroke="' + BR + '" stroke-width=".4"/>';
    w.sea.forEach(function(it){ s += ic(it[0], X + it[1], Y + it[2], it[3], { fit: 1, flip: it[4] }); });
    var k = w.tally.length, bw = (170 - 6 * (k - 1)) / k;
    w.tally.forEach(function(t, i){
      var x = 10 + i * (bw + 6), y = 194;
      s += rect(x, y, bw, 34, 5, c.soft, c.main, .5) + ic(t, x + 14, y + 17, 22, { fit: 1 }) + tx(x + 29, y + 19.6, '=', 7, { b: 1, fill: c.title }) + rect(x + 34, y + 8, 15, 18, 3, '#fff', c.main, .7);
    });
    return s;
  };
  /* Nối số thành hình */
  T.mt_noiso = function(th, w){
    var c = th.color, s = '', P = w.pts, C = w.c;
    (w.deco || []).forEach(function(d){ s += ic(d[0], d[1], d[2], d[3], { fit: 1 }); });
    P.forEach(function(p, i){
      var dx = p[0] - C[0], dy = p[1] - C[1], L = Math.sqrt(dx * dx + dy * dy) || 1, o = w.off && w.off[i + 1] ? w.off[i + 1] : [dx / L * 5.2, dy / L * 5.2];
      s += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="1.5" class="keep" fill="' + (i ? BR : '#E5484D') + '"/>';
      s += tx(p[0] + o[0], p[1] + o[1] + 1.4, String(i + 1), 3.9, { b: 1, fill: i ? '#333' : '#E5484D' });
    });
    return s;
  };
  /* Lịch tuần: bé tô một ngôi sao mỗi ngày làm việc tốt */
  T.mt_lich = function(th, w){
    var c = th.color, s = '', D = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'CN'], lw = 54, dw = (170 - lw - 2) / 7, n = w.rows.length;
    s += rect(10, 47, 170, 11, 4, c.soft, c.main, .5) + tx(10 + lw / 2, 54.4, 'Việc tốt của bé', 4, { b: 1, fill: c.title });
    D.forEach(function(d, j){ s += tx(10 + lw + 2 + dw * (j + .5), 54.4, d, 3.6, { fill: j > 4 ? '#E5802F' : c.title }); });
    var top = 61, bot = 216, gap = 3, h = (bot - top - gap * (n - 1)) / n;
    w.rows.forEach(function(row, i){
      var y = top + i * (h + gap);
      s += rect(10, y, lw, h, 4, c.soft, c.main, .5) + ic(row[0], 10 + 3 + (h - 6) / 2, y + h / 2, h - 7, { fit: 1 });
      var L = wrap(row[1], 13), x0 = 10 + h - 1;
      L.forEach(function(t, j){ s += tx(x0, y + h / 2 + 1.3 + (j - (L.length - 1) / 2) * 4.6, t, 3.5, { a: 'start', w: 800, fill: '#333' }); });
      for (var j = 0; j < 7; j++) { var x = 10 + lw + 2 + dw * j; s += rect(x + .8, y, dw - 1.6, h, 3, '#fff', '#cfe3c8', .45) + star(x + dw / 2, y + h / 2 + .6, Math.min(dw, h) * .34, c.accent); }
    });
    s += tx(14, 227.5, 'Cả tuần bé được', 4.4, { a: 'start', fill: c.title }) + rect(52, 220.5, 16, 10, 2.5, '#fff', c.main, .7) + tx(71, 227.5, 'ngôi sao', 4.4, { a: 'start', fill: c.title });
    s += star(98, 225.5, 4.2, '#E5802F').replace('stroke-dasharray="1.2 .9"', '').replace('fill="#fff"', 'fill="#FFD23F"');
    return s;
  };
  /* Cam kết của bé */
  T.mt_camket = function(th, w){
    var c = th.color, s = '', n = w.rows.length, rh = 14, g = 2.6;
    w.rows.forEach(function(row, i){
      var y = 48 + i * (rh + g);
      s += rect(10, y, 170, rh, 4, c.soft, c.main, .5) + rect(14.5, y + 3.5, 7, 7, 1.8, '#fff', c.main, .7);
      s += tx(26, y + rh / 2 + 1.5, row[1], 4.2, { a: 'start', w: 800, fill: '#333' }) + ic(row[0], 170, y + rh / 2, rh - 4.2, { fit: 1 });
    });
    var fy = 48 + n * (rh + g) + 1.5, fh = 207 - fy;
    s += rect(10, fy, 170, fh, 6, '#fff', c.accent, .8, ' stroke-dasharray="2.4 1.6"');
    s += tx(95, fy + 8, 'Bé vẽ mình đang bảo vệ môi trường', 4.2, { b: 1, fill: c.accent });
    s += ic('mt_traiDat', 22, fy + fh - 12, 16, { fit: 1 }) + ic('mt_cay', 168, fy + fh - 12, 16, { fit: 1 });
    s += tx(14, 220, 'Chữ ký của bé:', 4.2, { a: 'start', fill: c.title }) + '<line x1="44" y1="220.5" x2="98" y2="220.5" stroke="#999" stroke-width=".35" stroke-dasharray=".6 1.2"/>';
    s += tx(106, 220, 'Ngày', 4.2, { a: 'start', fill: c.title }) + '<line x1="117" y1="220.5" x2="131" y2="220.5" stroke="#999" stroke-width=".35" stroke-dasharray=".6 1.2"/>' +
      tx(133, 220, 'tháng 6 năm', 4.2, { a: 'start', fill: c.title }) + '<line x1="158" y1="220.5" x2="176" y2="220.5" stroke="#999" stroke-width=".35" stroke-dasharray=".6 1.2"/>';
    s += tx(95, 229.5, 'Cô và bố mẹ cùng đọc lời hứa, khen bé nhé!', 3.5, { w: 700, fill: '#666' });
    return s;
  };

  /* Tranh tô màu theo số: Trái Đất xanh */
  V.pics.mt_traiDat = [
    { d: 'M18,62 a12,12 0 1,0 24,0 a12,12 0 1,0 -24,0Z', n: 3, at: [[30, 62]] },
    { l: 'M30,45 L30,42 M30,79 L30,82 M13,62 L10,62 M47,62 L50,62 M18,50 L16,48 M42,50 L44,48 M18,74 L16,76 M42,74 L44,76' },
    { d: 'M146,64 C141,64 139,58 144,56 C144,50 152,48 155,52 C158,46 168,47 168,54 C174,54 175,64 169,64Z' },
    { d: 'M93.5,54 L96.5,54 L96.5,72 L93.5,72Z' },
    { d: 'M95,60 C86,48 72,48 66,54 C72,64 86,66 95,60Z', n: 1, at: [[79, 57]] },
    { d: 'M95,58 C104,44 120,44 126,50 C120,60 106,62 95,58Z', n: 1, at: [[111, 53]] },
    { d: 'M37,128 a58,58 0 1,0 116,0 a58,58 0 1,0 -116,0Z', n: 2, at: [[70, 132], [124, 122], [95, 172], [141, 132], [100, 94]] },
    { d: 'M58,92 C66,80 84,77 91,84 C95,92 86,96 84,104 C80,112 68,112 62,118 C52,114 50,102 58,92Z', n: 1, at: [[71, 99]] },
    { d: 'M110,84 C120,82 132,88 138,98 C132,104 126,100 120,104 C112,102 106,92 110,84Z', n: 1, at: [[121, 93]] },
    { d: 'M122,150 C130,144 140,146 140,154 C138,164 128,170 120,168 C116,162 116,156 122,150Z', n: 1, at: [[129, 158]] },
    { d: 'M55,145 C60,140 70,142 70,149 C68,156 59,159 54,155 C51,151 52,148 55,145Z', n: 1, at: [[61.5, 150]] },
    { l: 'M80,128 Q85,122 90,128 M100,128 Q105,122 110,128 M86,140 Q95,149 104,140' },
    { d: 'M76,137 a4,3 0 1,0 8,0 a4,3 0 1,0 -8,0Z M106,137 a4,3 0 1,0 8,0 a4,3 0 1,0 -8,0Z' },
    { d: 'M30,186 C22,180 18,174 22,170 C25,167 29,168 30,172 C31,168 35,167 38,170 C42,174 38,180 30,186Z', n: 4, at: [[30, 175.5, 4]] },
    { d: 'M160,186 C152,180 148,174 152,170 C155,167 159,168 160,172 C161,168 165,167 168,170 C172,174 168,180 160,186Z', n: 4, at: [[160, 175.5, 4]] },
    { l: 'M150,92 q3,-3 6,0 q3,-3 6,0 M24,104 q3,-3 6,0 q3,-3 6,0' }
  ];

  V.add({
    id: 'moi-truong', group: 'su-kien', name: 'Ngày Môi trường thế giới', date: '5/6',
    color: { main: '#3BA55C', soft: '#EFF8EA', accent: '#2F8FD6', title: '#2A7F45', wall: '#2F86C6', trace: '#2F8FD6' },
    corner: ['mt_traiDat', 'mt_taiChe'],
    sheets: [
      { type: 'dem', id: 'dem-do-tai-che', name: 'Đếm đồ tái chế', tag: 'Đếm số 1–5',
        title: 'Đếm đồ tái chế', sub: 'Bé đếm số đồ vật trong mỗi hàng rồi khoanh tròn số đúng',
        rows: [['mt_chaiNhua', 4], ['mt_lon', 3], ['mt_hopSua', 5], ['mt_giay', 2]],
        guide: 'Cô cho bé gọi tên chai nhựa, vỏ lon, hộp sữa, giấy báo và nói: những thứ này dùng xong có thể tái chế. Bé chỉ tay đếm rồi khoanh số đúng.',
        steps: ['Gọi tên đồ vật', 'Chỉ tay đếm', 'Khoanh tròn số đúng'] },
      { type: 'bong', id: 'hinh-va-bong', name: 'Hình và bóng', tag: 'Nối hình với bóng',
        title: 'Hình và bóng', sub: 'Bé nối mỗi hình với chiếc bóng giống hệt nó',
        items: ['mt_traiDat', 'mt_ruaBien', 'mt_chim', 'mt_bongDen', 'mt_cay'],
        guide: 'Cô gợi ý bé nhìn kỹ hình dáng: chân rùa, mỏ chim, tán cây… rồi nối chấm bên trái với chấm bên phải.',
        steps: ['Quan sát hình', 'Tìm bóng giống hình', 'Nối hai chấm'] },
      { type: 'tonet', id: 'to-net', name: 'Tô nét xanh', tag: 'Tô nét',
        title: 'Tô nét xanh', sub: 'Bé tô theo nét chấm, đưa mỗi bạn đến đúng nơi',
        rows: [['nh_giotNuoc', 'thang', 'mt_mam'], ['mt_chim', 'song', 'mt_cay'], ['mt_ruaBien', 'cau', 'mt_rong'], ['mt_chaiNhua', 'rang', 'mt_thungTaiChe'], ['nh_matTroi', 'vong', 'mt_cayHoa']],
        guide: 'Bé đặt bút ở chấm đỏ, tô từ trái sang phải. Cô trò chuyện: giọt nước tưới mầm, chim về cây, rùa về biển, chai nhựa vào thùng tái chế.',
        steps: ['Đặt bút ở chấm đỏ', 'Tô từ trái sang phải', 'Tô màu hình'] },
      { type: 'nhieuit', id: 'nhieu-hon-it-hon', name: 'Bên nào nhiều hơn?', tag: 'Nhiều – ít',
        title: 'Bên nào nhiều hơn?', sub: 'Bé đếm hai nhóm rồi đánh dấu vào ô dưới nhóm nhiều hơn',
        rows: [['mt_cay', 3, 5], ['mt_chaiNhua', 4, 2], ['mt_ca', 6, 4], ['nh_giotNuoc', 2, 3]],
        guide: 'Cô cho bé đếm từng nhóm hoặc nối mỗi hình bên trái với một hình bên phải. Nhóm còn thừa hình là nhóm nhiều hơn.',
        steps: ['Đếm hai nhóm', 'So sánh nhiều – ít', 'Đánh dấu nhóm nhiều hơn'] },
      { type: 'tonho', id: 'to-nhat-nho-nhat', name: 'To nhất, nhỏ nhất', tag: 'So sánh to – nhỏ',
        title: 'To nhất, nhỏ nhất', sub: 'Bé khoanh tròn hình to nhất, gạch chân hình nhỏ nhất',
        rows: ['mt_traiDat', 'mt_cay', 'mt_ruaBien', 'mt_chaiNhua'],
        guide: 'Cô cho bé so sánh từng hàng và nói: hình này to nhất, hình này nhỏ nhất, rồi khoanh tròn hình to nhất, gạch chân hình nhỏ nhất.',
        steps: ['So sánh cả hàng', 'Khoanh hình to nhất', 'Gạch chân hình nhỏ nhất'] },
      { type: 'ghepnua', id: 'ghep-nua-hinh', name: 'Ghép nửa hình', tag: 'Ghép nửa hình',
        title: 'Ghép nửa hình', sub: 'Bé nối nửa trái với nửa phải để được hình đúng',
        items: ['mt_traiDat', 'mt_ruaBien', 'mt_bongDen', 'mt_chaiNhua', 'mt_ca'],
        guide: 'Cô cho bé chú ý màu sắc và đường nét của từng nửa để tìm hai nửa khớp nhau, rồi nối chấm bên trái với chấm bên phải.',
        steps: ['Quan sát nửa bên trái', 'Tìm nửa còn lại', 'Nối hai chấm'] },
      { type: 'mt_dungsai', id: 'dung-hay-sai', name: 'Việc làm đúng hay sai?', tag: 'Đúng – sai',
        title: 'Việc làm đúng hay sai?', sub: 'Việc tốt cho môi trường bé tích vào ô ✓, việc chưa tốt bé tích vào ô ✗',
        items: [['mt_bongDenTat', 'Tắt điện khi ra khỏi phòng'], ['mt_racBua', 'Vứt rác bừa bãi'], ['mt_voiNuoc', 'Khoá vòi nước sau khi dùng'], ['mt_beCanh', 'Bẻ cành, ngắt lá cây'],
          ['mt_trongCay', 'Trồng và tưới cây xanh'], ['mt_voiChay', 'Để vòi nước chảy mãi'], ['mt_tuiVai', 'Đi chợ bằng túi vải'], ['gt_xeDap', 'Đi xe đạp, đi bộ']],
        guide: 'Cô đọc to từng việc, hỏi bé: việc này tốt hay chưa tốt cho Trái Đất? Vì sao? Việc tốt bé tích ô ✓, việc chưa tốt bé tích ô ✗.',
        steps: ['Nghe cô đọc', 'Nghĩ: tốt hay chưa tốt?', 'Tích vào ô ✓ hoặc ✗'] },
      { type: 'phanloai', id: 'dung-nuoc-dung-dien', name: 'Dùng nước hay dùng điện?', tag: 'Phân loại',
        title: 'Dùng nước hay dùng điện?', sub: 'Bé nối đồ dùng cần nước với giọt nước, đồ dùng cần điện với tia điện',
        items: [['mt_voiNuoc', 0], ['tv_binhTuoi', 0], ['bt_xaPhong', 0], ['mt_bongDen', 1], ['mh_quat', 1], ['mt_tivi', 1]],
        targets: [{ ic: 'nh_giotNuoc', size: 46, label: 'Dùng nước' }, { ic: 'mt_tiaSet', size: 46, label: 'Dùng điện' }],
        guide: 'Sau khi nối, cô hỏi: dùng nước, dùng điện xong mình phải làm gì? Bé nhắc: khoá vòi nước, tắt đèn, tắt quạt để tiết kiệm.',
        steps: ['Gọi tên đồ dùng', 'Cần nước hay cần điện?', 'Nối với nhóm đúng'] },
      { type: 'mt_ba', mode: 'noi', id: 'bo-rac-dung-thung', name: 'Bỏ rác đúng thùng', tag: 'Phân loại rác',
        title: 'Bỏ rác đúng thùng', sub: 'Bé nối mỗi loại rác với thùng rác đúng',
        items: [['mt_voChuoi', 0], ['mt_voTrung', 0], ['mt_chaiNhua', 1], ['mt_lon', 1], ['mt_tuiNilon', 2], ['mt_giay', 1]],
        guide: 'Thùng xanh lá: rác hữu cơ (vỏ trái cây, thức ăn thừa). Thùng xanh dương: rác tái chế (chai, lon, giấy). Thùng xám: rác còn lại (túi nilon bẩn…).',
        steps: ['Gọi tên loại rác', 'Chọn thùng đúng', 'Nối hai chấm'] },
      { type: 'me', id: 'chai-ve-thung', name: 'Đưa chai về thùng tái chế', tag: 'Mê cung',
        title: 'Đưa chai về thùng tái chế', sub: 'Bé tìm đường giúp chai nhựa về thùng rác tái chế',
        from: 'mt_chaiNhua', to: 'mt_thungTaiChe', cols: 8, rows: 10,
        guide: 'Bé dò đường bằng ngón tay trước, sau đó vẽ bằng bút chì, không vẽ xuyên tường. Cô kể: chai nhựa được tái chế thành nhiều đồ dùng mới.',
        steps: ['Dò đường bằng ngón tay', 'Vẽ bằng bút chì', 'Tô màu thùng rác'] },
      { type: 'mt_thutu', id: 'cay-lon-len', name: 'Cây lớn lên thế nào?', tag: 'Sắp xếp thứ tự',
        title: 'Cây lớn lên thế nào?', sub: 'Bé viết số 1, 2, 3… vào ô tròn theo đúng thứ tự',
        rows: [
          { label: 'Hạt nảy mầm', items: ['mt_hat', 'mt_mam', 'mt_cayNon'], show: [1, 2, 0] },
          { label: 'Cây ra hoa, kết quả', items: ['mt_hat', 'mt_mam', 'mt_cayNon', 'mt_cayHoa', 'mt_cayQua'], show: [3, 0, 4, 2, 1] },
          { label: 'Chai nhựa thành chậu cây', items: ['mt_chaiNhua', 'mt_chaiCat', 'mt_chauChai'], show: [2, 0, 1] }],
        guide: 'Cô kể: hạt nảy mầm, thành cây non, ra hoa rồi kết quả. Hàng cuối: chai nhựa được cắt đôi, phần đáy cho đất vào trồng cây. Bé tìm hình xảy ra trước, viết số 1.',
        steps: ['Nghe cô kể', 'Tìm hình xảy ra trước', 'Viết số 1, 2, 3…'] },
      { type: 'quyluat', id: 'quy-luat', name: 'Hình nào tiếp theo?', tag: 'Quy luật',
        title: 'Hình nào tiếp theo?', sub: 'Bé tìm quy luật rồi khoanh tròn hình đúng ở bên phải',
        rows: [
          { seq: ['mt_traiDat', 'mt_cay', 'mt_traiDat', 'mt_cay', 'mt_traiDat'], ans: 'mt_cay', alt: 'mt_chim' },
          { seq: ['mt_chaiNhua', 'mt_lon', 'mt_chaiNhua', 'mt_lon', 'mt_chaiNhua'], ans: 'mt_lon', alt: 'mt_giay' },
          { seq: ['mt_ca', 'mt_ca', 'mt_ruaBien', 'mt_ca', 'mt_ca'], ans: 'mt_ruaBien', alt: 'mt_ca' },
          { seq: ['mt_bongDen', 'mt_bongDenTat', 'mt_bongDen', 'mt_bongDenTat', 'mt_bongDen'], ans: 'mt_bongDenTat', alt: 'mt_bongDen' },
          { seq: ['mt_thungHuuCo', 'mt_thungTaiChe', 'mt_thungConLai', 'mt_thungHuuCo', 'mt_thungTaiChe'], ans: 'mt_thungConLai', alt: 'mt_thungHuuCo' }],
        guide: 'Cô cùng bé đọc to tên các hình theo hàng (đèn sáng, đèn tắt…) để bé nghe ra quy luật, rồi khoanh hình phù hợp vào ô dấu hỏi.',
        steps: ['Đọc to tên hình', 'Tìm quy luật', 'Khoanh hình đúng'] },
      { type: 'mt_khacnhom', id: 'hinh-nao-khac-nhom', name: 'Hình nào khác nhóm?', tag: 'Quan sát',
        title: 'Hình nào khác nhóm?', sub: 'Mỗi hàng có một hình không cùng nhóm, bé khoanh tròn hình đó',
        rows: [['mt_cay', 'mt_cay', 'mt_cay', 'mt_chaiNhua', 'mt_cay'], ['mt_ruaBien', 'mt_ca', 'mt_lon', 'mh_saoBien', 'mh_cua'], ['mt_chaiNhua', 'mt_lon', 'mt_giay', 'mt_hopSua', 'mt_voChuoi'],
          ['mt_voChuoi', 'mt_tuiNilon', 'mt_loiTao', 'mt_voTrung', 'laVang'], ['nh_giotNuoc', 'mt_voiNuoc', 'tv_binhTuoi', 'bt_xaPhong', 'mt_bongDen']],
        guide: 'Hàng 2: lon là rác lẫn giữa các con vật biển. Hàng 3: vỏ chuối là rác hữu cơ. Hàng 4: túi nilon không phải rác hữu cơ. Hàng 5: bóng đèn dùng điện.',
        steps: ['Gọi tên cả hàng', 'Tìm hình khác nhóm', 'Khoanh tròn hình đó'] },
      { type: 'mt_noi', id: 'chai-nhua-thanh-gi', name: 'Chai nhựa thành gì?', tag: 'Tái chế · nối',
        title: 'Chai nhựa thành gì?', sub: 'Bé nối đồ cũ bên trái với đồ dùng mới làm từ nó bên phải',
        pairs: [['mt_chaiNhua', 'mt_chauChai'], ['mt_lon', 'mt_ongBut'], ['mt_hopSua', 'mt_otoHop'], ['mt_voTrung', 'mt_trungMam'], ['mt_giay', 'mt_thuyenGiay']],
        guide: 'Cô cho bé xem đồ thật: chai nhựa cắt đôi trồng cây, vỏ lon làm ống bút, giấy báo gấp thuyền. Cả lớp cùng làm một món đồ tái chế nhé.',
        steps: ['Gọi tên đồ cũ', 'Tìm đồ mới làm từ nó', 'Nối hai chấm'] },
      { type: 'mt_ba', mode: 'to', id: 'phan-loai-rac', name: 'Phân loại rác', tag: 'Phân loại rác · tô màu hoặc viết số',
        title: 'Phân loại rác', sub: 'Bé tô ô tròn dưới mỗi hình theo màu thùng rác đúng, hoặc viết số của thùng (1, 2, 3)',
        items: [['mt_voChuoi', 0], ['mt_voTrung', 0], ['mt_loiTao', 0], ['laVang', 0], ['mt_chaiNhua', 1], ['mt_lon', 1], ['mt_giay', 1], ['mt_hopSua', 1], ['mt_tuiNilon', 2], ['mt_hopXop', 2], ['mt_voKeo', 2], ['mt_cocVo', 2]],
        guide: 'Hữu cơ: vỏ trái cây, lá khô, thức ăn thừa. Tái chế: chai, lon, giấy, hộp sữa sạch. Còn lại: túi nilon, hộp xốp, vỏ kẹo, cốc vỡ.',
        steps: ['Gọi tên từng hình', 'Chọn thùng đúng', 'Tô màu hoặc viết số thùng'] },
      { type: 'mt_timrac', id: 'bien-can-be-giup', name: 'Biển cần bé giúp', tag: 'Tìm và đếm',
        title: 'Biển cần bé giúp', sub: 'Bé tìm và khoanh tròn rác dưới biển, rồi đếm và viết số vào ô',
        sea: [['mt_ruaBien', 32, 42, 30], ['mt_ca', 84, 32, 22], ['mt_ca', 140, 56, 18, 1], ['mt_chaiNhua', 62, 56, 16], ['mt_tuiNilon', 116, 32, 17], ['mt_lon', 154, 30, 15],
          ['mt_rong', 14, 104, 24], ['mt_rong', 158, 104, 22], ['mh_saoBien', 46, 124, 14], ['mh_cua', 122, 124, 16], ['mt_chaiNhua', 98, 118, 15], ['mt_lon', 76, 84, 15],
          ['mt_tuiNilon', 32, 82, 16], ['mt_chaiNhua', 140, 90, 15], ['mt_ca', 104, 78, 15, 1]],
        tally: ['mt_chaiNhua', 'mt_tuiNilon', 'mt_lon'],
        guide: 'Cô kể: rùa biển tưởng túi nilon là sứa nên ăn nhầm. Bé khoanh rác, đếm từng loại, viết số. Cả lớp hứa không vứt rác xuống sông, biển.',
        steps: ['Tìm rác trong tranh', 'Khoanh tròn rác', 'Đếm và viết số'] },
      { type: 'khac', id: 'tim-diem-khac', name: 'Tìm điểm khác nhau', tag: 'Quan sát',
        title: 'Tìm điểm khác nhau', sub: 'Hai bức tranh công viên xanh có 5 điểm khác nhau',
        bg: 'rung',
        items: [['mt_cay', 26, 38, 46], ['mt_thungTaiChe', 64, 60, 22], ['mt_chim', 94, 26, 14], ['gt_xeDap', 102, 64, 24], ['mt_tuiVai', 82, 68, 13], ['tv_buom', 122, 28, 12], ['mt_mam', 140, 68, 15], ['tv_hoa', 160, 50, 14]],
        diffs: [{ i: 2, op: 'bo' }, { i: 4, op: 'doi', ic: 'mt_chaiNhua' }, { i: 6, op: 'co', s: 10 }, { i: 7, op: 'doi', ic: 'tv_hoaHuongDuong' }, { op: 'them', it: ['mt_voChuoi', 44, 72, 10] }],
        guide: 'Cô cho bé so sánh từng góc của hai bức tranh, tìm được điểm nào thì khoanh ở tranh dưới và tô một ô tròn.',
        steps: ['So sánh từng góc tranh', 'Khoanh điểm khác', 'Tô ô tròn'] },
      { type: 'tomau', id: 'to-mau-trai-dat', name: 'Trái Đất xanh', tag: 'Tô màu theo số',
        title: 'Trái Đất xanh', sub: 'Bé tô màu theo số, mỗi số là một màu ở bảng phía dưới',
        pic: 'mt_traiDat',
        legend: [[1, '#6CC551', 'xanh lá'], [2, '#4FB3E8', 'xanh dương'], [3, '#FFD23F', 'vàng'], [4, '#FF8FB1', 'hồng']],
        guide: 'Cô cho bé đọc số trong từng phần, tìm màu ở bảng rồi tô kín. Cô nói: đất liền màu xanh lá, biển màu xanh dương, Trái Đất là ngôi nhà chung.',
        steps: ['Đọc số trong hình', 'Tìm màu ở bảng', 'Tô kín, không lem'] },
      { type: 'mt_noiso', id: 'noi-so-ca', name: 'Nối số bí mật', tag: 'Nối số 1–20 · 5–6 tuổi',
        title: 'Nối số bí mật', sub: 'Bé nối các chấm theo thứ tự từ 1 đến 20 xem hiện ra con gì nhé',
        pts: [[26.6, 124.0], [36.2, 100.0], [55.4, 83.2], [79.4, 76.0], [103.4, 78.4], [125.0, 90.4], [137.0, 107.2], [151.4, 94.0], [165.8, 80.8], [161.0, 102.4], [156.2, 124.0], [161.0, 145.6], [165.8, 167.2], [151.4, 154.0], [137.0, 140.8], [125.0, 157.6], [103.4, 169.6], [79.4, 172.0], [55.4, 164.8], [36.2, 148.0]],
        c: [94, 124], off: { 16: [3.2, 5.6], 19: [-3.4, 5.6] },
        deco: [['mt_rong', 22, 196, 26], ['mt_rong', 170, 196, 24], ['mh_saoBien', 60, 204, 14], ['mt_ruaBien', 126, 202, 22]],
        guide: 'Bé nối từ chấm đỏ số 1 lần lượt đến 20 rồi nối về 1. Hiện ra con cá thì bé vẽ thêm mắt, vây và tô màu. Cô nhắc: giữ nước sạch cho cá bơi.',
        steps: ['Nối chấm từ 1 đến 20', 'Vẽ mắt cho cá', 'Tô màu tranh'] },
      { type: 'tochu', id: 'to-chu', name: 'Tô chữ', tag: 'Tô chữ · 5–6 tuổi',
        title: 'Tô chữ cây, lá, cá', sub: 'Bé đọc to rồi tô theo nét chấm tên mỗi hình',
        rows: [['mt_cay', 'cây'], ['tv_la', 'lá'], ['mt_ca', 'cá'], ['mt_cayHoa', 'hoa'], ['mt_hat', 'hạt']],
        guide: 'Dành cho bé 5–6 tuổi: cô đọc mẫu, bé đọc theo, cô cầm tay bé tô chữ chấm đầu tiên, sau đó bé tự tô các chữ còn lại theo đúng chiều nét.',
        steps: ['Đọc to tên hình', 'Nhìn chữ mẫu màu xanh', 'Tô theo nét chấm'] },
      { type: 'mt_lich', id: 'be-lam-viec-tot', name: 'Bé làm việc tốt', tag: 'Lịch tuần',
        title: 'Bé làm việc tốt', sub: 'Mỗi ngày làm được việc tốt, bé tô một ngôi sao',
        rows: [['mt_bongDenTat', 'Tắt điện khi ra khỏi phòng'], ['mt_voiNuoc', 'Khoá vòi nước sau khi rửa tay'], ['mt_thungTaiChe', 'Bỏ rác đúng thùng'], ['tv_binhTuoi', 'Tưới cây, chăm cây'], ['mt_tuiVai', 'Dùng túi vải, bình nước riêng']],
        guide: 'Cô gửi phiếu về nhà một tuần. Mỗi tối bố mẹ cùng bé nhớ lại việc tốt trong ngày và tô sao. Cuối tuần cả lớp đếm sao, khen bé.',
        steps: ['Làm việc tốt', 'Tô một ngôi sao', 'Cuối tuần đếm sao'] },
      { type: 'mt_camket', id: 'em-hua', name: 'Em hứa bảo vệ môi trường', tag: 'Cam kết · vẽ tranh',
        title: 'Em hứa bảo vệ môi trường', sub: 'Bé tích vào ô những điều em hứa, vẽ tranh và ký tên',
        rows: [['mt_thungTaiChe', 'Em bỏ rác đúng nơi, đúng thùng.'], ['mt_voiNuoc', 'Em tiết kiệm nước: dùng xong khoá vòi.'], ['mt_bongDenTat', 'Em tiết kiệm điện: ra khỏi phòng tắt đèn.'], ['mt_cay', 'Em chăm sóc cây xanh, không bẻ cành.'], ['mt_tuiVai', 'Em dùng túi vải, ít dùng túi nilon.']],
        guide: 'Cô đọc từng lời hứa để bé tích. Bé vẽ mình đang làm một việc tốt cho môi trường. Treo phiếu ở góc lớp để cả lớp cùng nhắc nhau.',
        steps: ['Tích vào lời hứa', 'Vẽ tranh', 'Ký tên'] }
    ]
  });

  /* Sự kiện xếp theo năm học (tháng 9 → tháng 8), theo ngày "d/m"; mục không có ngày giữ chỗ cũ ở cuối */
  var g = PSK.groups.filter(function(x){ return x.id === 'su-kien'; })[0];
  function key(e){ var m = /^(\d{1,2})\/(\d{1,2})$/.exec(e.date || ''); return m ? ((+m[2] + 3) % 12) * 40 + +m[1] : 999; }
  g.items = g.items.map(function(e, i){ return [e, i]; }).sort(function(a, b){ return key(a[0]) - key(b[0]) || a[1] - b[1]; }).map(function(x){ return x[0]; });
})();
