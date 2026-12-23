/* Phiếu học tập – Tết Dương lịch (1/1). Dữ liệu cho bộ sinh phiếu phieu-su-kien-ve.js; xem cách thêm sự kiện ở đầu file đó.
   Hình dùng tiền tố dl_ (cuối phieu-su-kien-hinh.js). Số năm mới hiện trên hình dl_nam: đổi ở khối hình dl_.
   File này đăng ký thêm 8 dạng bài riêng (tiền tố dl_): khác nhóm, tìm và đếm trong tranh, đếm và cộng, nối số,
   tô màu ô lưới, đường đi theo số, đồng hồ thiếu số, đếm ngược. */
(function(){
  var PSK = window.PSK, V = PSK.ve, T = V.types, ic = V.ic, BR = '#3a2620';
  function f(n){ return Math.round(n * 100) / 100; }
  function esc(t){ return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function tx(x, y, s, size, o){
    o = o || {};
    return '<text' + (o.cls ? ' class="' + o.cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (o.a || 'middle') + '" font-family="' + (o.b ? "'Baloo 2', sans-serif" : "'Nunito', sans-serif") + '" font-weight="' + (o.w || 800) + '" font-size="' + size + '" fill="' + (o.fill || '#2b2b2b') + '">' + esc(s) + '</text>';
  }
  function rect(x, y, w, h, rx, fill, st, sw, x2){ return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + rx + '" fill="' + fill + '" stroke="' + st + '" stroke-width="' + (sw || .6) + '"' + (x2 || '') + '/>'; }
  function shuffle(a, r){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function sao(cx, cy, Ro, Ri, n){
    var d = '';
    for (var i = 0; i < n * 2; i++) { var a = (-90 + i * 180 / n) * Math.PI / 180, q = i % 2 ? Ri : Ro; d += (i ? ' L' : 'M') + f(cx + Math.cos(a) * q) + ',' + f(cy + Math.sin(a) * q); }
    return d + 'Z';
  }
  function elip(cx, cy, rx, ry){ return 'M' + (cx - rx) + ',' + cy + ' a' + rx + ',' + ry + ' 0 1,0 ' + 2 * rx + ',0 a' + rx + ',' + ry + ' 0 1,0 ' + -2 * rx + ',0Z'; }
  function tia(cx, cy, r0, r1, n, a0){
    var d = '';
    for (var i = 0; i < n; i++) { var a = ((a0 || 0) + i * 360 / n) * Math.PI / 180; d += 'M' + f(cx + Math.sin(a) * r0) + ',' + f(cy - Math.cos(a) * r0) + ' L' + f(cx + Math.sin(a) * r1) + ',' + f(cy - Math.cos(a) * r1) + ' '; }
    return d;
  }
  var A = { x: 10, y: 46, w: 170, h: 186 };

  /* ---------- Dạng bài riêng của Tết Dương lịch ---------- */
  /* Hình nào khác nhóm: rows = [[5 tên hình], …], mỗi hàng có đúng 1 hình khác */
  T.dl_khacnhom = function(th, w){
    var c = th.color, n = w.rows.length, gap = 4, h = (A.h - gap * (n - 1)) / n, s = '', B = Math.min(26, h - 7), sz = B - 5;
    w.rows.forEach(function(row, i){
      var y = A.y + i * (h + gap), cy = y + h / 2;
      s += rect(10, y, 170, h, 5, c.soft, c.main, .5);
      row.forEach(function(it, j){
        var cx = 27 + j * 34;
        s += rect(cx - B / 2, cy - B / 2, B, B, 4, '#fff', '#e3d6cc', .4) + ic(it, cx, cy, sz, { fit: 1 });
      });
    });
    return s;
  };
  /* Tìm và đếm trong tranh: kinds = [['hình', số lượng, cỡ nhỏ, cỡ lớn], …] rải ngẫu nhiên không chồng nhau trên bầu trời đêm */
  T.dl_timan = function(th, w, r){
    var c = th.color, s = '', X0 = 10, Y0 = 48, W = 170, H = 136, sky = Y0 + H - 18;
    s += rect(X0, Y0, W, H, 6, '#22366E', c.main, .8);
    /* nhà phố phía dưới, cửa sổ sáng đèn */
    var city = 'M' + (X0 + .4) + ',' + (Y0 + H - 6) + ' L' + (X0 + .4) + ',' + (sky + 6) + ' L24,' + (sky + 6) + ' L24,' + (sky + 1) + ' L40,' + (sky + 1) + ' L40,' + (sky + 7) + ' L52,' + (sky + 7) + ' L52,' + (sky + 3) + ' L66,' + (sky + 3) + ' L66,' + (sky + 8) + ' L80,' + (sky + 8) + ' L80,' + (sky + 2) + ' L96,' + (sky + 2) + ' L96,' + (sky + 6) + ' L110,' + (sky + 6) + ' L110,' + (sky + 1) + ' L124,' + (sky + 1) + ' L124,' + (sky + 7) + ' L138,' + (sky + 7) + ' L138,' + (sky + 3) + ' L152,' + (sky + 3) + ' L152,' + (sky + 6) + ' L166,' + (sky + 6) + ' L166,' + (sky + 2) + ' L' + (X0 + W - .4) + ',' + (sky + 2) + ' L' + (X0 + W - .4) + ',' + (Y0 + H - 6) + ' Q' + (X0 + W - .4) + ',' + (Y0 + H - .4) + ' ' + (X0 + W - 6) + ',' + (Y0 + H - .4) + ' L' + (X0 + 6) + ',' + (Y0 + H - .4) + ' Q' + (X0 + .4) + ',' + (Y0 + H - .4) + ' ' + (X0 + .4) + ',' + (Y0 + H - 6) + 'Z';
    s += '<path d="' + city + '" fill="#3E5596" stroke="' + BR + '" stroke-width=".4"/>';
    [[16, 10], [30, 5], [44, 11], [58, 7], [72, 12], [86, 6], [102, 10], [116, 5], [130, 11], [144, 7], [158, 10], [171, 6]].forEach(function(p){
      s += '<rect x="' + p[0] + '" y="' + f(sky + p[1]) + '" width="3" height="3.4" rx=".6" fill="#FFE27A"/>';
    });
    var placed = [], out = '';
    w.kinds.forEach(function(kd){
      for (var q = 0; q < kd[1]; q++) {
        for (var t = 0; t < 4000; t++) {
          var sz = kd[2] + r() * (kd[3] - kd[2]), half = sz / 2 + .2, x = X0 + 4 + half + r() * (W - 8 - 2 * half), y = Y0 + 4 + half + r() * (sky - Y0 - 6 - 2 * half);
          if (placed.every(function(p){ return Math.abs(p[0] - x) > p[2] + half + 3.2 || Math.abs(p[1] - y) > p[2] + half + 3.2; })) { placed.push([x, y, half]); out += ic(kd[0], x, y, sz, { fit: 1 }); break; }
        }
      }
    });
    s += out;
    var n = w.kinds.length, bw = (A.w - 6 * (n - 1)) / n;
    w.kinds.forEach(function(kd, i){
      var x = A.x + i * (bw + 6), y = 191;
      s += rect(x, y, bw, 34, 6, c.soft, c.main, .6) + ic(kd[0], x + 12, y + 17, 17, { fit: 1 }) + tx(x + 26.5, y + 20.2, '=', 9, { b: 1, fill: c.title }) +
        rect(x + bw - 21, y + 7, 17, 20, 3, '#fff', c.main, .8, ' stroke-dasharray="1.6 1.2"');
    });
    return s;
  };
  /* Đếm và cộng: rows = [['hình', a, b], …] */
  T.dl_cong = function(th, w){
    var c = th.color, n = w.rows.length, gap = 4, h = (A.h - gap * (n - 1)) / n, s = '';
    /* cỡ hình chung cho cả hai nhóm của một hàng để bé không lẫn to – nhỏ với nhiều – ít */
    function cz(k, bw){ var two = k > 3, per = two ? Math.ceil(k / 2) : k; return Math.min(two ? (h - 10.5) / 2 : h - 10, (bw - 9 - 3 * (per - 1)) / per, 18); }
    function nhom(it, k, x, y, bw, sz){
      var two = k > 3, per = two ? Math.ceil(k / 2) : k, o = '';
      for (var j = 0; j < k; j++) {
        var ln = two && j >= per ? 1 : 0, inl = two ? (ln ? k - per : per) : k, col = ln ? j - per : j;
        o += ic(it, x + bw / 2 + (col - (inl - 1) / 2) * (sz + 3), y + h / 2 + (two ? (ln - .5) * (sz + 2.5) : 0), sz, { fit: 1 });
      }
      return o;
    }
    w.rows.forEach(function(row, i){
      var y = A.y + i * (h + gap);
      var sz = Math.min(cz(row[1], 60), cz(row[2], 60));
      s += rect(10, y, 60, h, 5, c.soft, c.main, .5) + nhom(row[0], row[1], 10, y, 60, sz);
      s += tx(77, y + h / 2 + 3.4, '+', 10, { b: 1, fill: c.title });
      s += rect(84, y, 60, h, 5, c.soft, c.main, .5) + nhom(row[0], row[2], 84, y, 60, sz);
      s += tx(151, y + h / 2 + 3.4, '=', 10, { b: 1, fill: c.title });
      s += rect(158, y + h / 2 - 10, 21, 20, 4, '#fff', c.main, .8, ' stroke-dasharray="1.6 1.2"');
    });
    return s;
  };
  /* Nối số thành hình: pts = [[x, y, dx?, dy?], …] (mm trên phiếu), số 1 tô hồng; deco = [['hình', x, y, cỡ], …]; pre = nét vẽ sẵn (nét chấm để tô) */
  T.dl_noiso = function(th, w){
    var c = th.color, s = '', P = w.pts, cx = 0, cy = 0;
    P.forEach(function(p){ cx += p[0] / P.length; cy += p[1] / P.length; });
    if (w.pre) s += '<path d="' + w.pre + '" fill="none" stroke="' + c.trace + '" stroke-width=".9" stroke-dasharray="1.3 1.5" stroke-linecap="round"/>';
    P.forEach(function(p, i){
      var dx = p[0] - cx, dy = p[1] - cy, L = Math.sqrt(dx * dx + dy * dy) || 1, ox = p.length > 2 ? p[2] : dx / L * 6.4, oy = p.length > 2 ? p[3] : dy / L * 6.4;
      s += '<circle class="keep" cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + (i ? 1.5 : 2) + '" fill="' + (i ? BR : '#F25C54') + '"/>';
      s += tx(p[0] + ox, p[1] + oy + 1.9, i + 1, 5.2, { b: 1, fill: i ? '#333' : '#F25C54' });
    });
    (w.deco || []).forEach(function(d){ s += ic(d[0], d[1], d[2], d[3], { fit: 1 }); });
    return s;
  };
  /* Tô màu ô lưới theo số: grid = ['1123…', …] (mỗi chữ số là một ô), legend như dạng tomau */
  T.dl_luoi = function(th, w){
    var c = th.color, G = w.grid, C = G[0].length, R = G.length, cs = Math.min(140 / C, 150 / R), x0 = 95 - C * cs / 2, y0 = A.y + (A.h - R * cs - 24) / 2, s = '';
    G.forEach(function(row, y){
      row.split('').forEach(function(ch, x){
        var X = x0 + x * cs, Y = y0 + y * cs;
        s += rect(X, Y, cs, cs, .8, '#fff', '#8E9BBE', .35) + tx(X + cs / 2, Y + cs / 2 + 1.7, ch, 4.6, { b: 1, fill: '#555' });
      });
    });
    var L = w.legend, ws = L.map(function(x){ return 12 + x[2].length * 1.95; }), tot = ws.reduce(function(a, b){ return a + b; }, 0), gp = Math.min(8, (160 - tot) / (L.length - 1)), lx = 95 - (tot + gp * (L.length - 1)) / 2, ly = y0 + R * cs + 6;
    s += rect(10, ly, 170, 18, 5, c.soft, c.main, .5);
    L.forEach(function(x, i){
      var cx = lx + 5; lx += ws[i] + gp;
      s += '<circle class="keep" cx="' + f(cx) + '" cy="' + f(ly + 9) + '" r="5" fill="' + x[1] + '" stroke="' + BR + '" stroke-width=".45"/>' +
        '<text class="keep" x="' + f(cx) + '" y="' + f(ly + 10.9) + '" text-anchor="middle" font-family="\'Baloo 2\', sans-serif" font-weight="800" font-size="5.4" fill="#fff" stroke="' + BR + '" stroke-width=".25">' + x[0] + '</text>' +
        tx(cx + 7, ly + 10.3, x[2], 3.5, { a: 'start', w: 800, fill: '#333' });
    });
    return s;
  };
  /* Đường đi theo số: lưới cols x rows, đường từ ô trên trái tới ô dưới phải gồm đúng n ô (1 → n); from/to: hình hai đầu */
  T.dl_duongdi = function(th, w, r){
    var c = th.color, C = w.cols, R = w.rows, N = w.n, cs = Math.min(133 / C, 152 / R), x0 = 95 - C * cs / 2, y0 = A.y + Math.max(4, (A.h - R * cs - 16) / 2), path = null, seen = {};
    function k(x, y){ return x + ',' + y; }
    function dfs(p){
      if (path) return;
      var cur = p[p.length - 1], left = N - p.length, md = Math.abs(C - 1 - cur[0]) + Math.abs(R - 1 - cur[1]);
      if (left === 0) { if (md === 0) path = p.slice(); return; }
      if (md > left || (left - md) % 2 || md === 0) return;
      /* đường uốn lượn: không đi thẳng quá 3 ô liền */
      var q = p.length;
      if (q >= 4 && (p[q - 1][0] - p[q - 4][0] === 3 * (p[q - 1][0] - p[q - 2][0])) && (p[q - 1][1] - p[q - 4][1] === 3 * (p[q - 1][1] - p[q - 2][1]))) return;
      shuffle([[1, 0], [0, 1], [-1, 0], [0, -1]], r).forEach(function(d){
        var nx = cur[0] + d[0], ny = cur[1] + d[1];
        if (path || nx < 0 || ny < 0 || nx >= C || ny >= R || seen[k(nx, ny)]) return;
        seen[k(nx, ny)] = 1; p.push([nx, ny]); dfs(p); p.pop(); seen[k(nx, ny)] = 0;
      });
    }
    seen[k(0, 0)] = 1; dfs([[0, 0]]);
    var val = {}, s = '';
    path.forEach(function(p, i){ val[k(p[0], p[1])] = i + 1; });
    for (var y = 0; y < R; y++) for (var x = 0; x < C; x++) {
      if (val[k(x, y)]) continue;
      /* ô ngoài đường: không mang số kế tiếp của ô trên đường ở sát bên, để chỉ có một đường đúng */
      var bad = {};
      [[1, 0], [0, 1], [-1, 0], [0, -1]].forEach(function(d){ var v = val[k(x + d[0], y + d[1])]; if (v) bad[v + 1] = 1; });
      var v; do { v = 2 + Math.floor(r() * (N - 2)); } while (bad[v]); /* không dùng số 1 và số cuối cho ô nhiễu: chỉ có một ô Bắt đầu, một ô Về đích */
      val[k(x, y)] = -v;
    }
    for (y = 0; y < R; y++) for (x = 0; x < C; x++) {
      var v2 = Math.abs(val[k(x, y)]), X = x0 + x * cs, Y = y0 + y * cs, hi = val[k(x, y)] === 1 ? '#FFD6E7' : val[k(x, y)] === N ? '#FFF1B8' : '#fff';
      s += rect(X, Y, cs, cs, 2, hi, c.main, .45) + tx(X + cs / 2, Y + cs / 2 + 2.4, v2, 6.8, { b: 1, fill: c.title });
    }
    s += ic(w.from, x0 / 2 + 3.5, y0 + cs / 2, 16, { fit: 1 }) + tx(x0 / 2 + 3.5, y0 + cs / 2 + 13, 'Bắt đầu', 3.2, { fill: c.title });
    var ex = (x0 + C * cs + 190) / 2 - 3.5, ey = y0 + (R - .5) * cs;
    s += ic(w.to, ex, ey - 5, 16, { fit: 1 }) + tx(ex, ey + 10, 'Về đích', 3.2, { fill: c.title });
    s += tx(95, y0 + R * cs + 12, '1 → 2 → 3 → 4 → … → ' + N, 5.4, { b: 1, fill: c.title });
    return s;
  };
  /* Đồng hồ thiếu số: miss = các số bỏ trống; hai kim cùng chỉ số 12 */
  T.dl_dongho = function(th, w){
    var c = th.color, cx = 95, cy = 136, R0 = 64, s = '';
    s += '<path d="M' + f(cx - 40) + ',' + f(cy + 48) + ' L' + f(cx - 52) + ',' + f(cy + 74) + ' M' + f(cx + 40) + ',' + f(cy + 48) + ' L' + f(cx + 52) + ',' + f(cy + 74) + '" stroke="' + BR + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<circle cx="' + f(cx - 46) + '" cy="' + f(cy - 52) + '" r="15" fill="#FFD23F" stroke="' + BR + '" stroke-width=".6"/><circle cx="' + f(cx + 46) + '" cy="' + f(cy - 52) + '" r="15" fill="#FFD23F" stroke="' + BR + '" stroke-width=".6"/>';
    s += rect(cx - 6, cy - R0 - 9, 12, 11, 2.5, '#FFD23F', BR, .6);
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R0 + '" fill="' + c.main + '" stroke="' + BR + '" stroke-width=".6"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R0 - 7) + '" fill="#fff" stroke="' + BR + '" stroke-width=".6"/>';
    var tk = '';
    for (var m = 0; m < 60; m++) { if (m % 5) { var a = m * 6 * Math.PI / 180; tk += 'M' + f(cx + Math.sin(a) * 54.5) + ',' + f(cy - Math.cos(a) * 54.5) + ' L' + f(cx + Math.sin(a) * 56) + ',' + f(cy - Math.cos(a) * 56) + ' '; } }
    s += '<path d="' + tk + '" stroke="#9aa7c7" stroke-width=".5" stroke-linecap="round"/>';
    for (var h = 1; h <= 12; h++) {
      var b = h * 30 * Math.PI / 180, x = cx + Math.sin(b) * 45, y = cy - Math.cos(b) * 45;
      if (w.miss.indexOf(h) >= 0) s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="7.2" fill="#fff" stroke="' + c.accent + '" stroke-width=".8" stroke-dasharray="1.6 1.2"/>';
      else s += tx(x, y + 3.6, h, 10.5, { b: 1, fill: c.title });
    }
    s += '<path d="M' + cx + ',' + cy + ' L' + cx + ',' + (cy - 26) + '" stroke="' + BR + '" stroke-width="3.4" stroke-linecap="round"/>';
    s += '<path d="M' + cx + ',' + cy + ' L' + cx + ',' + (cy - 36) + '" stroke="' + c.accent + '" stroke-width="1.8" stroke-linecap="round"/>';
    s += '<circle class="keep" cx="' + cx + '" cy="' + cy + '" r="3" fill="' + BR + '"/>';
    s += tx(cx, 225, w.note, 4.4, { b: 1, fill: c.title });
    return s;
  };
  /* Đếm ngược: rows = [[vị trí ô trống, …], …] trên dãy 10 → 1; đầu dãy là đồng hồ, cuối dãy là pháo hoa */
  T.dl_demnguoc = function(th, w){
    var c = th.color, n = w.rows.length, gap = 4, h = (A.h - 30 - gap * (n - 1)) / n, s = '', cw = 11.6, cg = 1.6, x0 = 95 - (10 * cw + 9 * cg) / 2;
    w.rows.forEach(function(miss, i){
      var y = A.y + i * (h + gap), cy = y + h / 2;
      s += rect(10, y, 170, h, 5, c.soft, c.main, .5);
      s += ic(w.from, (10 + x0) / 2, cy, 15, { fit: 1 }) + ic(w.to, (x0 + 10 * cw + 9 * cg + 180) / 2, cy, 15, { fit: 1 });
      for (var j = 0; j < 10; j++) {
        var x = x0 + j * (cw + cg);
        /* ô cao 22 mm để bé có chỗ viết số to */
        if (miss.indexOf(j) >= 0) s += rect(x, cy - 11, cw, 22, 2.5, '#fff', c.accent, .8, ' stroke-dasharray="1.6 1.2"');
        else s += rect(x, cy - 11, cw, 22, 2.5, '#fff', c.main, .5) + tx(x + cw / 2, cy + 3.2, 10 - j, 8.6, { b: 1, fill: c.title });
      }
    });
    /* dải chúc mừng cuối phiếu: số năm mới (đổi ở hình dl_nam) và lời chúc */
    var fy = A.y + A.h - 13;
    s += ic('dl_phaoHoa', 22, fy, 17, { fit: 1 }) + ic('dl_nam', 60, fy, 32, { fit: 1 }) +
      tx(116, fy + 2.6, 'Chúc mừng năm mới!', 7.4, { b: 1, fill: c.accent }) + ic('dl_phaoHoa', 168, fy, 17, { fit: 1 });
    return s;
  };

  /* ---------- Tranh tô màu theo số: bữa tiệc chào năm mới ---------- */
  V.pics.dl_tiec = [
    { d: 'M14,196 L176,196 L176,206 L14,206Z' },
    { l: tia(95, 56, 6, 13, 10) + tia(30, 56, 4, 9, 8, 22) + tia(160, 52, 4, 9, 8, 22) },
    { l: 'M34,112 C28,130 40,146 34,166' },
    { d: elip(34, 90, 16, 21), n: 2, at: [[34, 92, 6]] },
    { d: 'M30.5,115 L34,110.6 L37.5,115Z' },
    { l: 'M156,108 C150,116 162,118 157,126' },
    { d: elip(156, 86, 16, 21), n: 4, at: [[156, 88, 6]] },
    { d: 'M152.5,111 L156,106.6 L159.5,111Z' },
    { d: sao(64, 70, 12, 5.6, 5), n: 3, at: [[64, 71.5, 3.8]] },
    { d: sao(126, 66, 12, 5.6, 5), n: 3, at: [[126, 67.5, 3.8]] },
    { d: elip(95, 196, 46, 5) },
    { d: 'M57,194 L57,156 Q57,152 61,152 L129,152 Q133,152 133,156 L133,194Z', n: 2, at: [[78, 182, 6], [112, 182, 6]] },
    { d: 'M57,160 L57,156 Q57,152 61,152 L129,152 Q133,152 133,156 L133,160 C129,166 125,158 121,163 C117,168 113,158 108,163 C104,168 100,158 95,163 C90,168 86,158 82,163 C77,168 73,158 69,163 C65,168 61,158 57,160Z' },
    { d: 'M70,152 L70,124 Q70,120 74,120 L116,120 Q120,120 120,124 L120,152Z', n: 4, at: [[95, 139, 6]] },
    { d: 'M91,120 L91,96 L99,96 L99,120Z', n: 1, at: [[95, 108.5, 3.8]] },
    { d: 'M95,75 C104,83 104,93 95,94 C86,93 86,83 95,75Z', n: 5, at: [[95, 87.5, 3.8]] },
    { d: 'M18,196 L18,170 L50,170 L50,196Z', n: 1, at: [[24.5, 185, 5.4], [43.5, 185, 5.4]] },
    { d: 'M31,170 L37,170 L37,196 L31,196Z', n: 3, at: [[34, 185, 3.4]] },
    { d: 'M34,162 C26,148 14,153 22,160 C25,162 29,162 34,162Z' },
    { d: 'M34,162 C42,148 54,153 46,160 C43,162 39,162 34,162Z' },
    { d: 'M15,162 L53,162 L53,170 L15,170Z', n: 1, at: [[22, 166.2, 3.4], [46, 166.2, 3.4]] },
    { d: 'M31,162 L37,162 L37,170 L31,170Z' },
    { d: 'M156,142 L173,194 Q156,199 139,194Z', n: 2, at: [[156, 180, 6]] },
    { d: elip(156, 140, 5.5, 5.5), n: 3, at: [[156, 140.4, 3.6]] }
  ];

  V.add({
    id: 'tet-duong-lich', group: 'su-kien', name: 'Tết Dương lịch', date: '1/1',
    color: { main: '#2F4A8A', soft: '#F0F3FC', accent: '#EE5FA0', title: '#24397A', trace: '#EE5FA0' },
    corner: ['dl_phaoHoa', 'dl_bongBay'],
    sheets: [
      { type: 'dem', id: 'dem-do-choi-tiec', name: 'Đếm đồ chơi ngày tiệc', tag: 'Đếm số 1–5',
        title: 'Đếm đồ chơi ngày tiệc', sub: 'Bé đếm số hình trong mỗi hàng rồi khoanh tròn số đúng',
        rows: [['dl_bongBay', 3], ['dl_muTiec', 2], ['dl_ngoiSao', 5], ['dl_hopQua', 4]],
        guide: 'Cô cho bé gọi tên từng hình (bóng bay, mũ tiệc, ngôi sao, hộp quà), chỉ tay đếm từng hình rồi khoanh tròn số đúng.',
        steps: ['Gọi tên hình', 'Chỉ tay đếm', 'Khoanh tròn số đúng'] },
      { type: 'bong', id: 'hinh-va-bong', name: 'Hình và bóng ngày tiệc', tag: 'Nối hình với bóng',
        title: 'Hình và bóng ngày tiệc', sub: 'Bé nối mỗi hình với chiếc bóng giống hệt nó',
        items: ['dl_ken', 'dl_muTiec', 'dl_banhKem', 'dl_dongHo', 'dl_ly'],
        guide: 'Cô gợi ý bé nhìn nét nổi bật của bóng như cây nến trên bánh, hai quả chuông của đồng hồ, ống hút của ly nước, rồi nối hai chấm.',
        steps: ['Quan sát hình', 'Tìm bóng giống hình', 'Nối hai chấm'] },
      { type: 'tonho', id: 'to-nhat-nho-nhat', name: 'To nhất, nhỏ nhất', tag: 'So sánh kích thước',
        title: 'To nhất, nhỏ nhất', sub: 'Bé khoanh tròn hình to nhất và gạch chân hình nhỏ nhất ở mỗi hàng',
        rows: ['dl_hopQua', 'dl_bongVang', 'dl_ngoiSao', 'dl_banhKem', 'dl_muTiec'],
        guide: 'Cô cho bé đặt ngón tay lên từng hình, so sánh to – nhỏ, rồi khoanh tròn hình to nhất và gạch chân hình nhỏ nhất.',
        steps: ['So sánh các hình', 'Khoanh hình to nhất', 'Gạch chân hình nhỏ nhất'] },
      { type: 'tonet', id: 'to-net-don-nam-moi', name: 'Tô nét đón năm mới', tag: 'Tô nét',
        title: 'Tô nét đón năm mới', sub: 'Bé tô theo nét chấm để mang đồ chơi đến bữa tiệc chào năm mới',
        rows: [['dl_ken', 'thang', 'dl_phaoHoa'], ['dl_bongBay', 'song', 'dl_ngoiSao'], ['dl_muTiec', 'rang', 'dl_banhKem'], ['dl_ly', 'cau', 'dl_keo'], ['dl_ruyBang', 'vong', 'dl_hopQua']],
        guide: 'Bé đặt bút ở chấm đỏ, tô theo nét chấm từ trái sang phải, không nhấc bút. Cô nhắc bé ngồi thẳng, cầm bút bằng ba ngón tay.',
        steps: ['Đặt bút ở chấm đỏ', 'Tô từ trái sang phải', 'Tô màu các hình'] },
      { type: 'dl_khacnhom', id: 'hinh-nao-khac-nhom', name: 'Hình nào khác nhóm?', tag: 'Quan sát',
        title: 'Hình nào khác nhóm?', sub: 'Mỗi hàng có một hình không giống các hình còn lại. Bé khoanh tròn hình đó',
        rows: [['dl_bongBay', 'dl_bongBay', 'dl_bongBay', 'dl_ngoiSao', 'dl_bongBay'],
          ['dl_muTiec', 'dl_hopQua', 'dl_muTiec', 'dl_muTiec', 'dl_muTiec'],
          ['dl_dongHo', 'dl_dongHo', 'dl_dongHo', 'dl_dongHo', 'dl_ly'],
          ['dl_banhKem', 'dl_banhKem', 'dl_keo', 'dl_banhKem', 'dl_banhKem'],
          ['dl_ken', 'dl_ken', 'dl_ken', 'dl_ruyBang', 'dl_ken']],
        guide: 'Cô cho bé gọi tên các hình trong hàng, tìm hình không giống các bạn rồi khoanh tròn. Bé nói được vì sao hình đó khác thì cô khen bé.',
        steps: ['Gọi tên các hình', 'Tìm hình khác', 'Khoanh tròn hình đó'] },
      { type: 'nhieuit', id: 'nhieu-hon-it-hon', name: 'Bên nào nhiều hơn?', tag: 'Nhiều – ít',
        title: 'Bên nào nhiều hơn?', sub: 'Bé đếm hai nhóm rồi đánh dấu vào ô dưới nhóm nhiều hơn',
        rows: [['dl_bongBay', 3, 5], ['dl_keo', 4, 2], ['dl_ngoiSao', 6, 4], ['dl_muTiec', 2, 3]],
        guide: 'Cô cho bé đếm từng nhóm hoặc nối mỗi hình bên trái với một hình bên phải. Nhóm còn thừa hình là nhóm nhiều hơn.',
        steps: ['Đếm hai nhóm', 'So sánh nhiều – ít', 'Đánh dấu nhóm nhiều hơn'] },
      { type: 'ghepnua', id: 'ghep-nua-hinh', name: 'Ghép nửa hình', tag: 'Ghép nửa hình',
        title: 'Ghép nửa hình', sub: 'Bé nối nửa trái với nửa phải để được hình đúng',
        items: ['dl_banhKem', 'dl_hopQua', 'dl_dongHo', 'dl_ly', 'dl_muTiec'],
        guide: 'Cô cho bé chú ý màu sắc và hình dáng của từng nửa để tìm hai nửa khớp nhau, rồi nối chấm bên trái với chấm bên phải.',
        steps: ['Quan sát nửa bên trái', 'Tìm nửa còn lại', 'Nối hai chấm'] },
      { type: 'quyluat', id: 'quy-luat', name: 'Quy luật ngày tiệc', tag: 'Quy luật',
        title: 'Quy luật ngày tiệc', sub: 'Bé tìm quy luật rồi khoanh tròn hình đúng ở bên phải',
        rows: [
          { seq: ['dl_bongBay', 'dl_hopQua', 'dl_bongBay', 'dl_hopQua', 'dl_bongBay'], ans: 'dl_hopQua', alt: 'dl_keo' },
          { seq: ['dl_ngoiSao', 'dl_ngoiSao', 'dl_phaoHoa', 'dl_ngoiSao', 'dl_ngoiSao'], ans: 'dl_phaoHoa', alt: 'dl_ngoiSao' },
          { seq: ['dl_muTiec', 'dl_ken', 'dl_muTiec', 'dl_ken', 'dl_muTiec'], ans: 'dl_ken', alt: 'dl_hopQua' },
          { seq: ['dl_banhKem', 'dl_ly', 'dl_keo', 'dl_banhKem', 'dl_ly'], ans: 'dl_keo', alt: 'dl_banhKem' },
          { seq: ['dl_phaoHoa', 'dl_bongBay', 'dl_ken', 'dl_phaoHoa', 'dl_bongBay'], ans: 'dl_ken', alt: 'dl_phaoHoa' }],
        guide: 'Cô cùng bé đọc to tên các hình theo hàng (bóng bay, hộp quà…) để bé nghe ra quy luật, rồi khoanh hình phù hợp.',
        steps: ['Đọc to tên hình', 'Tìm quy luật', 'Khoanh hình đúng'] },
      { type: 'phanloai', id: 'phan-loai', name: 'Đồ ăn hay đồ trang trí?', tag: 'Phân loại',
        title: 'Đồ ăn hay đồ trang trí?', sub: 'Bé nối đồ ăn, đồ uống với bàn tiệc, nối đồ trang trí với ngôi nhà',
        items: [['dl_banhKem', 0], ['dl_ly', 0], ['dl_keo', 0], ['dl_bongBay', 1], ['dl_kimTuyen', 1], ['dl_ruyBang', 1]],
        targets: [{ ic: 'dl_banTiec', size: 52, label: 'Bàn tiệc' }, { ic: 'nha', size: 52, label: 'Trang trí nhà' }],
        guide: 'Cô hỏi bé: Thứ này để ăn uống hay để trang trí? Bé nối chấm dưới mỗi hình với chấm của bàn tiệc hoặc ngôi nhà.',
        steps: ['Gọi tên từng hình', 'Ăn uống hay trang trí?', 'Nối với nhóm đúng'] },
      { type: 'me', id: 'den-bua-tiec', name: 'Đến bữa tiệc năm mới', tag: 'Mê cung',
        title: 'Đến bữa tiệc năm mới', sub: 'Bé tìm đường giúp bạn nhỏ đến bữa tiệc chào năm mới của lớp',
        from: 'beGai', to: 'dl_banhKem', cols: 8, rows: 10,
        guide: 'Bé dùng ngón tay dò đường trước, sau đó mới vẽ bằng bút chì theo lối đi, không vẽ xuyên qua tường.',
        steps: ['Dò đường bằng ngón tay', 'Vẽ bằng bút chì', 'Tô màu chiếc bánh'] },
      { type: 'dl_timan', id: 'dem-trong-tranh', name: 'Bầu trời đêm giao thừa', tag: 'Tìm và đếm',
        title: 'Bầu trời đêm giao thừa', sub: 'Bé tìm và đếm pháo hoa, bóng bay, ngôi sao trên bầu trời rồi viết số vào ô',
        kinds: [['dl_phaoHoa', 4, 19, 23], ['dl_bongBay', 5, 15, 18], ['dl_ngoiSao', 6, 10, 13]],
        guide: 'Cô hướng dẫn bé đếm từng loại một, đếm hình nào thì đánh dấu nhẹ hình đó để không đếm lại, rồi viết số vào ô.',
        steps: ['Tìm từng loại hình', 'Đếm và đánh dấu', 'Viết số vào ô'] },
      { type: 'dl_cong', id: 'dem-va-cong', name: 'Gộp lại được bao nhiêu?', tag: 'Gộp hai nhóm · 5–6 tuổi',
        title: 'Gộp lại được bao nhiêu?', sub: 'Bé đếm hai nhóm, gộp lại có tất cả bao nhiêu thì viết số vào ô trống',
        rows: [['dl_bongBay', 1, 1], ['dl_ngoiSao', 2, 1], ['dl_keo', 2, 2], ['dl_muTiec', 3, 2], ['dl_hopQua', 4, 2]],
        guide: 'Dành cho bé 5–6 tuổi: cô cho bé đếm nhóm bên trái, đếm tiếp sang nhóm bên phải để biết tất cả có bao nhiêu, rồi viết số vào ô trống. Bé chưa viết được số thì vẽ chấm tròn.',
        steps: ['Đếm nhóm thứ nhất', 'Đếm tiếp nhóm thứ hai', 'Viết số vào ô'] },
      { type: 'dl_noiso', id: 'noi-so-mu-tiec', name: 'Nối số thành mũ tiệc', tag: 'Nối số 1–16',
        title: 'Nối số thành mũ tiệc', sub: 'Bé nối các chấm theo thứ tự từ 1 đến 16 để được chiếc mũ tiệc',
        pts: [[95, 68, -6, 0], [102.33, 87, 6.2, 0], [109.67, 106, 6.2, 0], [117, 125, 6.2, 0], [124.33, 144, 6.2, 0], [131.67, 163, 6.2, 0], [139, 182, 5.5, 4], [117, 191, 0, 6.6], [95, 194, 0, 6.6], [73, 191, 0, 6.6], [51, 182, -5.5, 4], [58.33, 163, -6.2, 0], [65.67, 144, -6.2, 0], [73, 125, -6.2, 0], [80.33, 106, -6.2, 0], [87.67, 87, -6.2, 0]],
        pre: elip(95, 58, 6.5, 6.5),
        deco: [['dl_ken', 28, 214, 20], ['dl_bongBay', 162, 212, 22]],
        guide: 'Bé đọc to từng số, nối lần lượt bằng bút chì rồi nối số 16 về số 1. Xong bé tô màu và vẽ thêm chấm bi cho mũ.',
        steps: ['Bắt đầu ở số 1', 'Nối theo thứ tự', 'Tô màu chiếc mũ'] },
      { type: 'dl_luoi', id: 'to-o-luoi-bong-bay', name: 'Bức tranh bí mật', tag: 'Tô màu ô lưới',
        title: 'Bức tranh bí mật', sub: 'Bé tô mỗi ô theo màu của số trong ô để tìm ra bức tranh bí mật',
        grid: ['111111111131', '131122221111', '111222222111', '112222222211', '112222222211', '112222222213', '112222222211', '111222222111', '111122221111', '131112211111', '111114111131', '111111411111', '111114111111'],
        legend: [[1, '#9AD8F0', 'xanh da trời'], [2, '#FF7EB3', 'hồng'], [3, '#FFD23F', 'vàng'], [4, '#A0663E', 'nâu']],
        guide: 'Cô cho bé tô từng màu một: tô hết các ô số 2 trước để thấy hình hiện ra, rồi đến số 3, số 4, cuối cùng là số 1.',
        steps: ['Đọc số trong ô', 'Tô theo bảng màu', 'Đoán bức tranh'] },
      { type: 'tomau', id: 'to-mau-bua-tiec', name: 'Tô màu bữa tiệc', tag: 'Tô màu theo số',
        title: 'Tô màu bữa tiệc', sub: 'Bé tô màu theo số, mỗi số là một màu ở bảng phía dưới',
        pic: 'dl_tiec',
        legend: [[1, '#5B8DEF', 'xanh dương'], [2, '#FF7EB3', 'hồng'], [3, '#FFD23F', 'vàng'], [4, '#B48CF0', 'tím'], [5, '#FF9F1C', 'cam']],
        guide: 'Cô cho bé đọc số trong từng phần, tìm màu ở bảng bên dưới rồi tô. Phần không có số, bé tự chọn màu mình thích.',
        steps: ['Đọc số trong hình', 'Tìm màu ở bảng', 'Tô kín, không lem'] },
      { type: 'khac', id: 'tim-diem-khac', name: 'Tìm điểm khác nhau', tag: 'Quan sát',
        title: 'Tìm điểm khác nhau', sub: 'Hai bức tranh bữa tiệc chào năm mới có 5 điểm khác nhau',
        bg: 'phong',
        items: [['dl_kimTuyen', 36, 18, 30], ['dl_kimTuyen', 140, 18, 30], ['dl_phaoHoa', 89, 19, 15], ['dl_banTiec', 85, 52, 40], ['dl_banhKem', 85, 38.5, 18], ['dl_ly', 100, 42, 11], ['dl_keo', 70, 44, 10],
          ['dl_bongBay', 18, 41, 26], ['dl_bongXanh', 36, 47, 22], ['dl_hopQua', 116, 58, 15], ['beGai', 136, 50, 27], ['dl_ken', 57, 59, 13], ['beTrai', 158.5, 52, 24]],
        diffs: [{ i: 2, op: 'bo' }, { i: 8, op: 'bo' }, { i: 9, op: 'co', s: 10 }, { op: 'them', it: ['dl_ngoiSao', 62, 22, 10] }, { i: 11, op: 'lat' }],
        guide: 'Cô cho bé so sánh từng góc của hai bức tranh, tìm được điểm nào thì khoanh ở tranh dưới và tô một ô tròn.',
        steps: ['So sánh từng góc tranh', 'Khoanh điểm khác', 'Tô ô tròn'] },
      { type: 'dl_duongdi', id: 'duong-di-theo-so', name: 'Đường đi theo số', tag: 'Số 1–20 · 5–6 tuổi',
        title: 'Đường đi theo số', sub: 'Bé tô các ô theo thứ tự 1, 2, 3… đến 20 để bạn nhỏ đến bàn tiệc',
        cols: 7, rows: 8, n: 20, from: 'beTrai', to: 'dl_banhKem',
        guide: 'Dành cho bé 5–6 tuổi (đếm theo khả năng): từ ô số 1, bé tìm ô số 2 nằm sát bên (trên, dưới, trái, phải), cứ thế đến 20. Cô có thể cho bé dùng ngón tay dò trước.',
        steps: ['Bắt đầu ở ô số 1', 'Tìm số kế tiếp', 'Tô màu đường đi'] },
      { type: 'dl_dongho', id: 'dong-ho-giao-thua', name: 'Đồng hồ giao thừa', tag: 'Số 1–12 · 5–6 tuổi',
        title: 'Đồng hồ giao thừa', sub: 'Bé viết số còn thiếu vào ô tròn trên mặt đồng hồ',
        miss: [2, 4, 5, 7, 10, 11], note: 'Kim ngắn, kim dài cùng chỉ số 12: năm mới đến rồi!',
        guide: 'Dành cho bé 5–6 tuổi: bé đọc to các số theo chiều kim đồng hồ từ số 12, viết số còn thiếu vào ô (số 10, 11 cô viết mờ cho bé tô), rồi tô màu.',
        steps: ['Đọc số từ số 12', 'Viết số còn thiếu', 'Tô màu đồng hồ'] },
      { type: 'dl_demnguoc', id: 'dem-nguoc', name: 'Đếm ngược chào năm mới', tag: 'Đếm ngược 10 → 1 · 5–6 tuổi',
        title: 'Đếm ngược chào năm mới', sub: 'Bé đọc to các số đếm ngược từ 10 về 1 và viết số còn thiếu vào ô trống',
        from: 'dl_dongHo', to: 'dl_phaoHoa',
        rows: [[2, 5, 8], [1, 3, 6, 8], [1, 2, 4, 6, 7, 9], [1, 2, 3, 4, 5, 6, 7, 8, 9]],
        guide: 'Dành cho bé 5–6 tuổi: cô cùng cả lớp hô to đếm ngược 10, 9, 8… như lúc giao thừa. Bé viết số còn thiếu, hàng cuối bé tự viết gần hết.',
        steps: ['Đọc to từ 10 về 1', 'Viết số còn thiếu', 'Tô màu pháo hoa'] },
      { type: 'tochu', id: 'to-chu-nam-moi', name: 'Tô chữ năm mới', tag: 'Tô chữ · 5–6 tuổi',
        title: 'Tô chữ năm mới', sub: 'Bé đọc to rồi tô theo nét chấm tên các hình ngày Tết Dương lịch',
        rows: [['dl_ngoiSao', 'sao'], ['dl_hopQua', 'quà'], ['dl_ken', 'kèn'], ['dl_muTiec', 'mũ'], ['dl_keo', 'kẹo']],
        guide: 'Dành cho bé 5–6 tuổi: cô đọc mẫu, bé đọc theo, cô cầm tay bé tô chữ chấm đầu tiên, sau đó bé tự tô các chữ còn lại.',
        steps: ['Đọc to tên hình', 'Nhìn chữ mẫu màu xanh', 'Tô theo nét chấm'] }
    ]
  });

  /* Xếp các sự kiện theo năm học (tháng 9 → tháng 8), theo ngày ghi ở mục */
  (function(){
    var g = PSK.groups.filter(function(x){ return x.id === 'su-kien'; })[0];
    function key(e){ var m = /^(\d+)\/(\d+)/.exec(e.date || ''); return m ? ((+m[2] + 3) % 12) * 100 + +m[1] : 9999; }
    if (g) g.items.sort(function(a, b){ return key(a) - key(b); });
  })();
})();
