/* Phiếu học tập sự kiện – Trung thu (Rằm tháng Tám), 20 phiếu.
   Dữ liệu cho bộ sinh phieu-su-kien-ve.js; hình sticker tiền tố tt_ ở cuối phieu-su-kien-hinh.js.
   File này đăng ký thêm 6 dạng bài mới (tiền tố tt_) và một biến thể tìm điểm khác nền đêm trăng:
     tt_khacnhom  Hình nào khác nhóm     rows: [{ ic, odd, at }, …] (5 hàng, at = vị trí hình khác 0–4)
     tt_cong      Gộp hai nhóm           rows: [['hinh', a, b], …] (a, b ≤ 3)
     tt_lich      Lịch ngắm trăng        15 ô từ mùng 1 đến Rằm, trăng tròn dần
     tt_doivui    Đố vui chọn đáp án     rows: [{ q: 'câu đố', opts: ['đúng', 'sai', 'sai'] }, …]
     tt_noiso     Nối chấm theo số       pts: [[x, y], …] (tọa độ mm trên phiếu), lab: [[dx, dy]] chỉnh chỗ số, extra: nét vẽ sẵn, deco: hình trang trí
     tt_luoi      Tô màu ô theo số       grid: ['..RR..', …], map: { R: 1 }, legend như tô màu theo số
     tt_khac      Tìm điểm khác (đêm trăng) giống dạng khac, hình đặt theo tâm và cỡ thật */
(function(){
  var V = PSK.ve, T = V.types, ic = V.ic, BR = '#3a2620', A = { x: 10, y: 46, w: 170, h: 186 };
  function f(n){ return Math.round(n * 100) / 100; }
  function esc(t){ return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function tx(x, y, s, size, o){
    o = o || {};
    return '<text' + (o.cls ? ' class="' + o.cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (o.a || 'middle') + '" font-family="' + (o.b ? "'Baloo 2', sans-serif" : "'Nunito', sans-serif") + '" font-weight="' + (o.w || 800) + '" font-size="' + size + '" fill="' + (o.fill || '#2b2b2b') + '">' + esc(s) + '</text>';
  }
  function rect(x, y, w, h, rx, fill, st, sw, x2){ return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + rx + '" fill="' + fill + '" stroke="' + st + '" stroke-width="' + (sw || .6) + '"' + (x2 || '') + '/>'; }
  function shuffle(a, r){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function wrap(s, n){
    var out = [''];
    s.split(' ').forEach(function(x){ var L = out[out.length - 1]; if ((L + ' ' + x).trim().length > n && L) out.push(x); else out[out.length - 1] = (L ? L + ' ' : '') + x; });
    return out;
  }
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

  /* ---------- Dạng bài mới ---------- */
  /* Hình nào khác nhóm: mỗi hàng 5 ô, một ô có hình khác, bé khoanh tròn */
  T.tt_khacnhom = function(th, w){
    var c = th.color, R = rows(w.rows.length, 3.5), s = '';
    w.rows.forEach(function(row, i){
      var y = R.y(i), cy = y + R.h / 2, B = Math.min(27, R.h - 6);
      s += rect(10, y, 170, R.h, 5, c.soft, c.main, .5);
      for (var j = 0; j < 5; j++) {
        var cx = 95 + (j - 2) * 32.5;
        s += rect(cx - B / 2, cy - B / 2, B, B, 4, '#fff', '#e3d6cc', .4) + ic(j === row.at ? row.odd : row.ic, cx, cy, B - 5, { fit: 1 });
      }
    });
    return s;
  };
  /* Gộp hai nhóm: [nhóm a] + [nhóm b] = [ô ghi số]; dấu + là gộp lại, dấu = là có tất cả */
  T.tt_cong = function(th, w){
    var c = th.color, R = rows(w.rows.length, 3.5), s = '';
    /* m: số hình nhiều nhất của hàng — hai nhóm cùng cỡ hình để bé không lẫn to/nhỏ với nhiều/ít */
    function grp(n, k, x, y, bw, bh, m){
      var sz = Math.min(bh - 7, (bw - 7 - 3 * (m - 1)) / m, 17), o = '';
      for (var j = 0; j < k; j++) o += ic(n, x + bw / 2 + (j - (k - 1) / 2) * (sz + 3), y + bh / 2, sz, { fit: 1 });
      return rect(x, y, bw, bh, 5, '#fff', c.main, .5) + o;
    }
    w.rows.forEach(function(row, i){
      var y = R.y(i), bh = R.h - 7, by = y + 3.5, cy = y + R.h / 2;
      s += rect(10, y, 170, R.h, 5, c.soft, c.main, .5);
      var m = Math.max(row[1], row[2]);
      s += grp(row[0], row[1], 14, by, 57, bh, m) + tx(77, cy + 3.2, '+', 9, { b: 1, fill: c.title });
      s += grp(row[0], row[2], 83, by, 57, bh, m) + tx(146.5, cy + 3.2, '=', 9, { b: 1, fill: c.title });
      s += rect(153, cy - 10.5, 22, 21, 4, '#fff', c.main, .7, ' stroke-dasharray="1.6 1.2"');
    });
    return s;
  };
  /* Lịch ngắm trăng: mùng 1 đến Rằm, mỗi tối tô phần trăng sáng */
  function moon(cx, cy, R, d){
    /* mùng 2 đã thấy lưỡi liềm rõ, ngày 14 còn khuyết rõ (để bé tô được), Rằm tròn đủ */
    var t = Math.PI * (.22 + .56 * (d - 2) / 12), rx = f(Math.abs(Math.cos(t)) * R), top = f(cx) + ',' + f(cy - R), bot = f(cx) + ',' + f(cy + R), o = '<g class="ic" transform="translate(0,0)">';
    o += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + R + '" fill="#ECE8F6" stroke="' + BR + '" stroke-width=".5"/>';
    if (d > 1 && d < 15) o += '<path d="M' + top + ' A' + R + ',' + R + ' 0 0,1 ' + bot + ' A' + rx + ',' + R + ' 0 0,' + (t < Math.PI / 2 ? 0 : 1) + ' ' + top + 'Z" fill="#FFD84D" stroke="' + BR + '" stroke-width=".5" stroke-linejoin="round"/>';
    if (d === 15) o += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + R + '" fill="#FFD84D" stroke="' + BR + '" stroke-width=".5"/>';
    return o + '</g>';
  }
  T.tt_lich = function(th, w){
    var c = th.color, s = '', cw = (170 - 16) / 5, ch = 46;
    for (var d = 1; d <= 15; d++) {
      var i = Math.floor((d - 1) / 5), j = (d - 1) % 5, x = 10 + j * (cw + 4), y = A.y + i * (ch + 4), last = d === 15;
      s += rect(x, y, cw, ch, 5, last ? '#FFF1C9' : c.soft, last ? c.main : c.accent, last ? 1.1 : .5);
      s += tx(x + cw / 2, y + 8.6, d <= 10 ? 'Mùng ' + d : last ? 'Rằm' : 'Ngày ' + d, last ? 5 : 4, { b: last, fill: last ? c.title : '#3a3a3a' });
      s += moon(x + cw / 2, y + 27.5, 11, d);
    }
    s += rect(10, 198, 170, 34, 5, c.soft, c.main, .5) + ic('tt_thoNgoc', 25, 215, 24, { fit: 1 }) + ic('tt_chiHang', 165, 215, 24, { fit: 1 });
    s += tx(95, 212.5, 'Mỗi tối bé ngắm trăng rồi tô phần trăng sáng.', 4, { w: 800, fill: '#333' });
    s += tx(95, 221.5, 'Đêm Rằm tháng Tám, trăng tròn nhất!', 4.4, { b: 1, fill: c.title });
    return s;
  };
  /* Đố vui chọn đáp án: câu đố bên trái, ba hình bên phải, bé khoanh hình đúng */
  T.tt_doivui = function(th, w, r){
    var c = th.color, R = rows(w.rows.length, 3.5), s = '';
    w.rows.forEach(function(row, i){
      var y = R.y(i), cy = y + R.h / 2, B = Math.min(R.h - 7, 23), L = wrap(row.q, 38);
      s += rect(10, y, 170, R.h, 5, c.soft, c.main, .5);
      s += '<circle class="keep" cx="18.5" cy="' + f(cy) + '" r="4.6" fill="' + c.main + '" stroke="' + c.main + '" stroke-width=".5"/>' + tx(18.5, cy + 1.9, i + 1, 5.2, { b: 1, fill: '#fff', cls: 'keep' });
      L.forEach(function(t, k){ s += tx(26.5, cy + 1.3 + (k - (L.length - 1) / 2) * 5.4, t, 3.7, { a: 'start', w: 700, fill: '#333' }); });
      shuffle(row.opts, r).forEach(function(n, k){
        var cx = 115.5 + k * 25;
        s += rect(cx - B / 2, cy - B / 2, B, B, 4, '#fff', '#e3d6cc', .4) + ic(n, cx, cy, B - 5, { fit: 1 });
      });
    });
    return s;
  };
  /* Nối chấm theo số: số đặt ra phía ngoài góc của đường nối (theo hai điểm kề), lab chỉnh tay khi cần */
  T.tt_noiso = function(th, w){
    var c = th.color, P = w.pts, n = P.length, s = w.extra || '', gx = 0, gy = 0;
    P.forEach(function(p){ gx += p[0] / n; gy += p[1] / n; });
    (w.deco || []).forEach(function(d){ s += ic(d[0], d[1], d[2], d[3], { fit: 1 }); });
    P.forEach(function(p, i){
      var a = P[(i + n - 1) % n], b = P[(i + 1) % n], dx = p[0] - (a[0] + b[0]) / 2, dy = p[1] - (a[1] + b[1]) / 2, L = Math.sqrt(dx * dx + dy * dy);
      if (L < 1.5) { dx = p[0] - gx; dy = p[1] - gy; L = Math.sqrt(dx * dx + dy * dy) || 1; }
      /* đẩy số ra đến khi hộp chữ cách chấm ≥ 1,4 mm (hộp chữ rộng ~1,2 mm mỗi chữ số, cao ~3 mm) */
      var ux = Math.abs(dx / L), uy = Math.abs(dy / L), hw = String(i + 1).length * 1.25 + 3.1, hh = 1.6 + 3.1;
      var d = Math.min(ux > .01 ? hw / ux : 99, uy > .01 ? hh / uy : 99);
      var o = w.lab && w.lab[i], lx = o ? p[0] + o[0] : p[0] + dx / L * d, ly = o ? p[1] + o[1] : p[1] + dy / L * d;
      s += '<circle class="keep" cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + (i ? 1.25 : 1.6) + '" fill="' + (i ? BR : '#F25C54') + '" stroke="' + BR + '" stroke-width=".3"/>';
      s += tx(lx, ly + 1.45, i + 1, 4, { w: 800, fill: i ? '#333' : '#D62828' });
    });
    return s;
  };
  /* Tô màu ô theo số: lưới ô vuông, ô có số tô theo bảng màu, ô trống để trắng */
  T.tt_luoi = function(th, w){
    var c = th.color, G = w.grid, C = G[0].length, Rn = G.length, cs = Math.min(160 / C, 152 / Rn, 13), x0 = 95 - C * cs / 2, y0 = 50 + (156 - Rn * cs) / 2, s = '';
    G.forEach(function(L, i){
      L.split('').forEach(function(ch, j){
        var x = x0 + j * cs, y = y0 + i * cs, n = w.map[ch];
        s += '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(cs) + '" height="' + f(cs) + '" fill="#fff" stroke="#a89a92" stroke-width=".35"/>';
        if (n) s += tx(x + cs / 2, y + cs / 2 + 1.6, n, 4.4, { b: 1, fill: '#666' });
      });
    });
    s += '<rect x="' + f(x0) + '" y="' + f(y0) + '" width="' + f(C * cs) + '" height="' + f(Rn * cs) + '" rx="1" fill="none" stroke="' + c.main + '" stroke-width=".8"/>';
    return s + legend(c, w.legend);
  };
  /* Tìm điểm khác nhau – nền đêm trăng; items: [['hinh', tâm x, tâm y, cỡ], …] trong khung 170 x 82 */
  function night(){
    var st = '';
    [[10, 12], [64, 8], [128, 34], [100, 10], [22, 30]].forEach(function(p){ st += '<path d="M' + p[0] + ',' + (p[1] - 2.2) + ' L' + (p[0] + .7) + ',' + (p[1] - .7) + ' L' + (p[0] + 2.2) + ',' + p[1] + ' L' + (p[0] + .7) + ',' + (p[1] + .7) + ' L' + p[0] + ',' + (p[1] + 2.2) + ' L' + (p[0] - .7) + ',' + (p[1] + .7) + ' L' + (p[0] - 2.2) + ',' + p[1] + ' L' + (p[0] - .7) + ',' + (p[1] - .7) + 'Z" fill="#FFE58A" stroke="' + BR + '" stroke-width=".3"/>'; });
    return rect(0, 0, 170, 82, 5, '#E4E6FA', 'none', 0) + st + '<path d="M0,66 Q42,58 86,64 T170,62 L170,77 Q170,82 165,82 L5,82 Q0,82 0,77Z" fill="#D5EDC2" stroke="' + BR + '" stroke-width=".4"/>';
  }
  T.tt_khac = function(th, w){
    var c = th.color, s = '', its2 = w.items.map(function(x){ return x.slice(); }), extra = [];
    w.diffs.forEach(function(d){
      if (d.op === 'bo') its2[d.i] = null;
      else if (d.op === 'doi') its2[d.i][0] = d.ic;
      else if (d.op === 'lat') its2[d.i][4] = 1;
      else if (d.op === 'co') its2[d.i][3] = d.s;
      else if (d.op === 'them') extra.push(d.it);
    });
    function panel(y, its){
      var p = '<g transform="translate(10,' + y + ')">' + night();
      its.forEach(function(it){ if (it) p += ic(it[0], it[1], it[2], it[3], { fit: 1, flip: it[4] }); });
      return p + rect(0, 0, 170, 82, 5, 'none', c.main, 1) + '</g>';
    }
    s += panel(48, w.items) + panel(136, its2.concat(extra));
    s += tx(14, 228.5, 'Bé tìm được:', 4.2, { a: 'start', fill: c.title });
    for (var i = 0; i < 5; i++) s += '<circle cx="' + (52 + i * 11) + '" cy="227" r="3.8" fill="#fff" stroke="' + c.main + '" stroke-width=".7"/>';
    s += tx(176, 228.5, 'Mỗi điểm tìm được, tô một ô tròn', 3.4, { a: 'end', w: 700, fill: '#666' });
    return s;
  };

  /* ---------- Tranh tô màu theo số: Đèn ông sao đêm trăng ---------- */
  (function(){
    function P(cx, cy, r, deg){ var a = deg * Math.PI / 180; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; }
    function xy(p){ return p[0].toFixed(1) + ',' + p[1].toFixed(1); }
    var cx = 95, cy = 112, out = [], inn = [], i, reg = [];
    for (i = 0; i < 5; i++) { out.push(P(cx, cy, 62, -90 + i * 72)); inn.push(P(cx, cy, 25, -54 + i * 72)); }
    reg.push({ d: 'M123,86 C117,86 115,79 122,77 C122,70 132,68 135,74 C139,68 150,70 149,78 C156,78 156,86 149,86Z', n: 5, at: [[135, 81.4, 4]] });
    [[28, 92], [166, 124], [24, 140]].forEach(function(q){ var x = q[0], y = q[1]; reg.push({ d: 'M' + x + ',' + (y - 6) + ' Q' + (x + 1) + ',' + (y - 1) + ' ' + (x + 6) + ',' + y + ' Q' + (x + 1) + ',' + (y + 1) + ' ' + x + ',' + (y + 6) + ' Q' + (x - 1) + ',' + (y + 1) + ' ' + (x - 6) + ',' + y + ' Q' + (x - 1) + ',' + (y - 1) + ' ' + x + ',' + (y - 6) + 'Z' }); });
    reg.push({ d: 'M22,64 C17,64 16,58 22,57 C22,51 30,50 32,55 C35,50 44,52 43,58 C49,58 49,64 43,64Z', n: 5, at: [[32, 59.8, 4]] });
    reg.push({ d: 'M151,57 a11,11 0 1,0 22,0 a11,11 0 1,0 -22,0Z', n: 2, at: [[162, 57]] });
    reg.push({ d: 'M15,206 L15,192 Q55,183 95,189 T175,187 L175,206Z', n: 4, at: [[40, 198.5], [150, 197.5]] });
    reg.push({ d: 'M91.5,134 L98.5,134 L98.5,204 L91.5,204Z', n: 3, at: [[95, 176]] });
    [out[2], out[3]].forEach(function(p){ reg.push({ d: 'M' + xy(p) + ' L' + (p[0] - 6).toFixed(1) + ',' + (p[1] + 10).toFixed(1) + ' L' + xy(p).replace(/,.*/, '') + ',' + (p[1] + 20).toFixed(1) + ' L' + (p[0] + 6).toFixed(1) + ',' + (p[1] + 10).toFixed(1) + 'Z', n: 6, at: [[p[0], p[1] + 10.6, 4]] }); });
    for (i = 0; i < 5; i++) {
      var a = inn[(i + 4) % 5], b = inn[i], o = out[i];
      reg.push({ d: 'M' + xy(o) + ' L' + xy(b) + ' L' + xy(a) + 'Z', n: 1, at: [[(o[0] * 1.25 + a[0] + b[0]) / 3.25, (o[1] * 1.25 + a[1] + b[1]) / 3.25]] });
    }
    reg.push({ d: 'M' + inn.map(xy).join(' L') + 'Z', n: 2, at: [[95, 128]] });
    reg.push({ d: 'M86,111 a9,9 0 1,0 18,0 a9,9 0 1,0 -18,0Z', n: 6, at: [[95, 111]] });
    V.pics.tt_ongSao = reg;
  })();

  /* ---------- Hình nối số ---------- */
  function star10(cx, cy, R, r){ var p = []; for (var i = 0; i < 10; i++) { var a = (-90 + i * 36) * Math.PI / 180, q = i % 2 ? r : R; p.push([f(cx + Math.cos(a) * q), f(cy + Math.sin(a) * q)]); } return p; }
  var CA = [[3,31],[9.4,18.8],[20.6,10.7],[34,7],[52,-4],[60,9],[68.5,12.2],[76.3,16.8],[83,23],[98,7],[91,31],[98,55],[83,39],[71.2,48.5],[57,54],[50,64],[44,56],[31.4,54.7],[20,49.5],[10.4,41.3]]
    .map(function(p){ return [f(25 + p[0] * 1.5), f(88 + p[1] * 1.5)]; });

  V.add({
    id: 'trung-thu', group: 'su-kien', name: 'Trung thu', date: 'Rằm tháng 8',
    color: { main: '#D9483B', soft: '#FFF5E1', accent: '#F0A81C', title: '#A8322B', wall: '#C93F33', trace: '#D9483B' },
    corner: ['tt_denOngSao', 'tt_trang'],
    sheets: [
      { type: 'tonet', id: 'ruoc-den-theo-net', name: 'Rước đèn theo nét', tag: 'Tô nét · 3–4 tuổi',
        title: 'Rước đèn theo nét', sub: 'Bé tô theo nét chấm để đưa các bạn đến vui Trung thu',
        rows: [['tt_thoNgoc', 'thang', 'tt_trang'], ['tt_chuCuoi', 'song', 'tt_cayDa'], ['tt_lan', 'rang', 'tt_trong'], ['beTrai', 'cau', 'tt_denOngSao'], ['beGai', 'vong', 'tt_denCaChep']],
        guide: 'Bé đặt bút ở chấm đỏ, tô theo nét chấm từ trái sang phải, không nhấc bút. Cô kể: “Thỏ ngọc về cung trăng, chú Cuội về gốc đa, lân tìm trống.”',
        steps: ['Đặt bút ở chấm đỏ', 'Tô từ trái sang phải', 'Tô màu hình'] },
      { type: 'bong', id: 'hinh-va-bong', name: 'Hình và bóng Trung thu', tag: 'Nối hình với bóng',
        title: 'Hình và bóng Trung thu', sub: 'Bé nối mỗi hình với chiếc bóng giống hệt nó',
        items: ['tt_denOngSao', 'tt_denCaChep', 'tt_thoNgoc', 'tt_trong', 'tt_buoi'],
        guide: 'Cô gợi ý bé nhìn đặc điểm nổi bật của bóng: năm cánh đèn ông sao, đuôi cá chép, đôi tai thỏ, hai dùi trống, rồi nối hai chấm.',
        steps: ['Gọi tên hình', 'Tìm bóng giống hình', 'Nối hai chấm'] },
      { type: 'ghepnua', id: 'ghep-nua-hinh', name: 'Ghép nửa hình', tag: 'Ghép nửa hình',
        title: 'Ghép nửa hình Trung thu', sub: 'Bé nối nửa trái với nửa phải để được hình đúng',
        items: ['tt_trang', 'tt_banhDeo', 'tt_lan', 'tt_hong', 'tt_denKeoQuan'],
        guide: 'Cô cho bé chú ý màu sắc và hoa văn của từng nửa (trăng vàng, bánh dẻo trắng, đầu lân đỏ…) để tìm hai nửa khớp nhau, rồi nối hai chấm.',
        steps: ['Quan sát nửa bên trái', 'Tìm nửa còn lại', 'Nối hai chấm'] },
      { type: 'tonho', id: 'to-nhat-nho-nhat', name: 'To nhất, nhỏ nhất', tag: 'So sánh to – nhỏ',
        title: 'To nhất, nhỏ nhất', sub: 'Bé khoanh tròn hình to nhất, gạch chân hình nhỏ nhất',
        rows: ['tt_denOngSao', 'tt_banhNuong', 'tt_trong', 'tt_buoi'],
        guide: 'Cô cho bé so sánh từng hàng và nói: “Cái này to nhất, cái này nhỏ nhất.” Sau đó bé khoanh hình to nhất, gạch chân hình nhỏ nhất.',
        steps: ['So sánh cả hàng', 'Khoanh hình to nhất', 'Gạch chân hình nhỏ nhất'] },
      { type: 'dem', id: 'dem-qua-trung-thu', name: 'Đếm quà Trung thu', tag: 'Đếm số 1–6',
        title: 'Đếm quà Trung thu', sub: 'Bé đếm số hình trong mỗi hàng rồi khoanh tròn số đúng',
        rows: [['tt_banhNuong', 3], ['tt_denOngSao', 5], ['tt_hong', 4], ['tt_banhDeo', 6]],
        guide: 'Cô cho bé gọi tên từng món quà Trung thu (bánh nướng, đèn ông sao, quả hồng, bánh dẻo), chỉ tay đếm từng hình rồi khoanh số đúng.',
        steps: ['Gọi tên hình', 'Chỉ tay đếm', 'Khoanh tròn số đúng'] },
      { type: 'tt_khacnhom', id: 'hinh-nao-khac', name: 'Hình nào khác?', tag: 'Tìm hình khác nhóm',
        title: 'Hình nào khác?', sub: 'Mỗi hàng có một hình không giống các hình còn lại, bé khoanh tròn hình đó',
        rows: [{ ic: 'tt_trang', odd: 'tt_buoi', at: 3 }, { ic: 'tt_denCaChep', odd: 'tt_denOngSao', at: 1 }, { ic: 'tt_banhNuong', odd: 'tt_banhDeo', at: 4 },
          { ic: 'tt_thoNgoc', odd: 'tt_lan', at: 0 }, { ic: 'tt_hong', odd: 'tt_trang', at: 2 }],
        guide: 'Cô cho bé gọi tên các hình trong hàng. Hình nào có tên khác thì bé khoanh tròn. Hàng cuối khó hơn: quả hồng và ông trăng đều tròn, có màu vàng cam.',
        steps: ['Gọi tên từng hình', 'Tìm hình khác', 'Khoanh tròn'] },
      { type: 'nhieuit', id: 'ben-nao-nhieu-hon', name: 'Bên nào nhiều hơn?', tag: 'Nhiều – ít',
        title: 'Bên nào nhiều hơn?', sub: 'Bé đếm hai nhóm rồi đánh dấu vào ô dưới nhóm nhiều hơn',
        rows: [['tt_banhDeo', 3, 5], ['tt_denCaChep', 4, 2], ['tt_buoi', 2, 3], ['tt_trong', 6, 4]],
        guide: 'Cô cho bé đếm từng nhóm hoặc nối mỗi hình bên trái với một hình bên phải. Nhóm còn thừa hình là nhóm nhiều hơn, bé đánh dấu ô bên dưới.',
        steps: ['Đếm hai nhóm', 'So sánh nhiều – ít', 'Đánh dấu nhóm nhiều hơn'] },
      { type: 'quyluat', id: 'quy-luat', name: 'Quy luật đêm rằm', tag: 'Quy luật',
        title: 'Quy luật đêm rằm', sub: 'Bé tìm quy luật rồi khoanh tròn hình đúng ở bên phải',
        rows: [
          { seq: ['tt_denOngSao', 'tt_trang', 'tt_denOngSao', 'tt_trang', 'tt_denOngSao'], ans: 'tt_trang', alt: 'tt_trong' },
          { seq: ['tt_banhNuong', 'tt_banhNuong', 'tt_banhDeo', 'tt_banhNuong', 'tt_banhNuong'], ans: 'tt_banhDeo', alt: 'tt_buoi' },
          { seq: ['tt_buoi', 'tt_hong', 'tt_hong', 'tt_buoi', 'tt_hong'], ans: 'tt_hong', alt: 'tt_buoi' },
          { seq: ['tt_lan', 'tt_trong', 'tt_denCaChep', 'tt_lan', 'tt_trong'], ans: 'tt_denCaChep', alt: 'tt_lan' },
          { seq: ['tt_thoNgoc', 'tt_chiHang', 'tt_chuCuoi', 'tt_thoNgoc', 'tt_chiHang'], ans: 'tt_chuCuoi', alt: 'tt_cayDa' }],
        guide: 'Cô cùng bé đọc to tên các hình theo hàng (đèn ông sao, ông trăng, đèn ông sao…) để bé nghe ra quy luật, rồi khoanh hình đúng vào ô dấu hỏi.',
        steps: ['Đọc to tên hình', 'Tìm quy luật', 'Khoanh hình đúng'] },
      { type: 'phanloai', id: 'mam-co-va-do-choi', name: 'Mâm cỗ hay đồ chơi?', tag: 'Phân loại',
        title: 'Mâm cỗ hay đồ chơi?', sub: 'Bé nối món ăn với mâm cỗ, nối đồ chơi với chiếc đèn kéo quân',
        items: [['tt_banhNuong', 0], ['tt_denOngSao', 1], ['tt_buoi', 0], ['tt_trong', 1], ['tt_banhDeo', 0], ['tt_denCaChep', 1]],
        targets: [{ ic: 'tt_mam', size: 62, label: 'Mâm cỗ' }, { ic: 'tt_denKeoQuan', size: 62, label: 'Đồ chơi' }],
        guide: 'Cô hỏi: “Món nào để ăn, món nào để chơi?” Bánh nướng, bánh dẻo, quả bưởi bày mâm cỗ. Đèn ông sao, đèn cá chép, trống là đồ chơi.',
        steps: ['Gọi tên từng hình', 'Để ăn hay để chơi?', 'Nối với nhóm đúng'] },
      { type: 'tt_lich', id: 'lich-ngam-trang', name: 'Lịch ngắm trăng', tag: 'Đếm ngược đến Rằm',
        title: 'Đếm ngày đến Rằm tháng Tám', sub: 'Mỗi tối bé tô một ông trăng, trăng tròn dần đến đêm Rằm',
        guide: 'Phát phiếu từ mùng 1 tháng Tám âm lịch. Tối nào bé cùng bố mẹ ngắm trăng thì tô phần trăng sáng của ngày đó. Mùng 1 trăng chưa hiện.',
        steps: ['Ngắm trăng mỗi tối', 'Tô phần trăng sáng', 'Đếm ngày còn lại'] },
      { type: 'tt_cong', id: 'dem-va-cong', name: 'Gộp lại bao nhiêu?', tag: 'Gộp hai nhóm · 5–6 tuổi',
        title: 'Gộp quà Trung thu', sub: 'Bé đếm hai nhóm, gộp lại rồi ghi số quà có tất cả vào ô trống',
        rows: [['tt_hong', 1, 2], ['tt_banhNuong', 2, 2], ['tt_denOngSao', 3, 1], ['tt_buoi', 2, 3], ['tt_banhDeo', 3, 3]],
        guide: 'Dành cho bé 5–6 tuổi: dấu + là gộp lại, dấu = là có tất cả. Bé đếm tiếp từ nhóm này sang nhóm kia rồi ghi số, bé chưa viết được số thì vẽ chấm tròn.',
        steps: ['Đếm nhóm thứ nhất', 'Đếm tiếp nhóm thứ hai', 'Ghi số tất cả vào ô'] },
      { type: 'me', id: 'tho-ngoc-ve-cung-trang', name: 'Thỏ ngọc về cung trăng', tag: 'Mê cung',
        title: 'Thỏ ngọc về cung trăng', sub: 'Bé giúp thỏ ngọc tìm đường về với chị Hằng',
        from: 'tt_thoNgoc', to: 'tt_chiHang', cols: 8, rows: 10,
        guide: 'Bé dùng ngón tay dò đường trước, sau đó mới vẽ bằng bút chì theo lối trắng, không vẽ xuyên qua tường. Vẽ xong, bé tô màu thỏ ngọc.',
        steps: ['Dò đường bằng ngón tay', 'Vẽ bằng bút chì', 'Tô màu thỏ ngọc'] },
      { type: 'tt_doivui', id: 'do-vui-trung-thu', name: 'Đố vui Trung thu', tag: 'Đố vui · chọn đáp án',
        title: 'Đố vui Trung thu', sub: 'Cô đọc câu đố, bé khoanh tròn hình đúng ở bên phải',
        rows: [
          { q: 'Đêm rằm tháng Tám, cái gì tròn và sáng nhất trên bầu trời?', opts: ['tt_trang', 'tt_sao', 'tt_hong'] },
          { q: 'Ai ngồi dưới gốc cây đa trên cung trăng?', opts: ['tt_chuCuoi', 'tt_chiHang', 'tt_thoNgoc'] },
          { q: 'Đèn gì có năm cánh, bé cầm đi rước đêm Trung thu?', opts: ['tt_denOngSao', 'tt_denCaChep', 'tt_denKeoQuan'] },
          { q: 'Quả gì vỏ xanh, bên trong có nhiều múi, bày trên mâm cỗ?', opts: ['tt_buoi', 'tt_hong', 'tt_banhNuong'] },
          { q: 'Con gì đầu to, mắt tròn, nhảy múa theo tiếng trống “tùng tùng cắc”?', opts: ['tt_lan', 'tt_thoNgoc', 'tt_trong'] }],
        guide: 'Cô đọc chậm từng câu đố, cho bé gọi tên ba hình rồi chọn. Đáp án: ông trăng, chú Cuội, đèn ông sao, quả bưởi, con lân.',
        steps: ['Nghe cô đọc câu đố', 'Gọi tên ba hình', 'Khoanh hình đúng'] },
      { type: 'tomau', id: 'to-mau-den-ong-sao', name: 'Tô màu đèn ông sao', tag: 'Tô màu theo số',
        title: 'Tô màu đèn ông sao', sub: 'Bé tô màu theo số, mỗi số là một màu ở bảng phía dưới',
        pic: 'tt_ongSao',
        legend: [[1, '#E63946', 'đỏ'], [2, '#FFD23F', 'vàng'], [3, '#A0663E', 'nâu'], [4, '#6CC551', 'xanh lá'], [5, '#4FA8E8', 'xanh dương'], [6, '#FF8FB1', 'hồng']],
        guide: 'Cô cho bé đọc số trong từng phần, tìm màu ở bảng bên dưới rồi tô kín, không lem ra ngoài. Tô xong, bé kể về chiếc đèn ông sao của mình.',
        steps: ['Đọc số trong hình', 'Tìm màu ở bảng', 'Tô kín, không lem'] },
      { type: 'tt_noiso', id: 'noi-so-ong-sao', name: 'Nối số thành đèn ông sao', tag: 'Nối số 1–10',
        title: 'Nối số thành đèn ông sao', sub: 'Bé nối các chấm theo thứ tự từ 1 đến 10, rồi nối 10 về 1',
        pts: star10(95, 127, 66, 28),
        extra: '<path d="M95,155.5 L95,214" fill="none" stroke="#9a8f8a" stroke-width=".9" stroke-dasharray="1.3 1.5" stroke-linecap="round"/>',
        deco: [['tt_thoNgoc', 30, 202, 26], ['tt_trang', 160, 60, 22]],
        guide: 'Bé đặt bút ở chấm đỏ số 1, nối lần lượt đến số 10 rồi nối về số 1. Sau đó tô cán đèn theo nét chấm và tô màu chiếc đèn ông sao.',
        steps: ['Đọc số 1 đến 10', 'Nối chấm theo thứ tự', 'Tô màu đèn ông sao'] },
      { type: 'tt_khac', id: 'tim-diem-khac', name: 'Tìm điểm khác nhau', tag: 'Quan sát',
        title: 'Tìm điểm khác nhau', sub: 'Hai bức tranh đêm trăng rằm có 5 điểm khác nhau',
        items: [['tt_trang', 150, 18, 20], ['tt_cayDa', 30, 40, 46], ['tt_chuCuoi', 66, 56, 22], ['tt_thoNgoc', 92, 64, 20], ['tt_denOngSao', 118, 54, 24], ['tt_denCaChep', 148, 64, 22], ['tt_sao', 86, 18, 9], ['tt_sao', 112, 24, 7]],
        diffs: [{ i: 6, op: 'bo' }, { i: 4, op: 'doi', ic: 'tt_denKeoQuan' }, { i: 5, op: 'lat' }, { i: 0, op: 'co', s: 14 }, { op: 'them', it: ['tt_banhNuong', 20, 72, 10] }],
        guide: 'Cô cho bé so sánh từng góc của hai bức tranh, tìm được điểm nào thì khoanh ở tranh dưới và tô một ô tròn.',
        steps: ['So sánh từng góc tranh', 'Khoanh điểm khác', 'Tô ô tròn'] },
      { type: 'tt_luoi', id: 'to-o-ca-chep', name: 'Tô ô thành cá chép', tag: 'Tô màu ô theo số',
        title: 'Tô ô thành đèn cá chép', sub: 'Bé tô mỗi ô theo màu của số, ô không có số để trắng',
        grid: ['.KKKKKKKKKKK.', '......K......', '.....YYY.....', '...RRRRRR....', '..RRRRRRRR.YY', '.RRKRRRRRRRYY', 'RRRRRRRRRRYY.', '.ROORRRRRRRYY', '..OOOORRRR.YY', '...OOOORR....', '.....YY......'],
        map: { R: 1, Y: 2, O: 3, K: 4 },
        legend: [[1, '#E63946', 'đỏ'], [2, '#FFD23F', 'vàng'], [3, '#FF9F1C', 'cam'], [4, '#5B3A29', 'nâu']],
        guide: 'Cô cho bé tô từng hàng từ trên xuống: đọc số, tìm màu ở bảng rồi tô kín ô. Tô xong, cô hỏi: “Bé vừa tô được chiếc đèn hình con gì?”',
        steps: ['Đọc số trong ô', 'Tìm màu ở bảng', 'Tô kín từng ô'] },
      { type: 'tt_noiso', id: 'noi-so-ca-chep', name: 'Nối số thành cá chép', tag: 'Nối số 1–20 · 5–6 tuổi',
        title: 'Nối số thành đèn cá chép', sub: 'Bé nối các chấm theo thứ tự từ 1 đến 20, rồi nối 20 về 1',
        pts: CA, lab: { 14: [5.4, -3.4], 16: [-4.6, -2.4] },
        extra: '<circle cx="46" cy="126" r="3.2" fill="none" stroke="#9a8f8a" stroke-width=".8" stroke-dasharray="1 1.2"/>' +
          '<path d="M55,70 L175,70 M121,70 L121,102.6" fill="none" stroke="#9a8f8a" stroke-width=".9" stroke-dasharray="1.3 1.5" stroke-linecap="round"/>',
        deco: [['beGai', 32, 206, 26], ['tt_denOngSao', 160, 206, 26]],
        guide: 'Dành cho bé 5–6 tuổi: bé đọc số, nối từ chấm đỏ số 1 đến số 20 rồi nối về số 1. Sau đó bé tô nét chấm mắt cá, cán đèn và tô màu.',
        steps: ['Đọc số 1 đến 20', 'Nối chấm theo thứ tự', 'Tô màu đèn cá chép'] },
      { type: 'tochu', id: 'to-chu-trung-thu', name: 'Tô chữ Trung thu', tag: 'Tô chữ · 5–6 tuổi',
        title: 'Tô chữ Trung thu', sub: 'Bé đọc to rồi tô theo nét chấm tên các hình đêm rằm',
        rows: [['tt_denOngSao', 'đèn'], ['tt_lan', 'lân'], ['tt_thoNgoc', 'thỏ'], ['tt_mam', 'cỗ'], ['tt_cayDa', 'đa']],
        guide: 'Dành cho bé 5–6 tuổi: cô đọc mẫu, bé đọc theo, cô cầm tay bé tô chữ chấm đầu tiên, sau đó bé tự tô các chữ còn lại theo đúng chiều nét.',
        steps: ['Đọc to tên hình', 'Nhìn chữ mẫu màu đỏ', 'Tô theo nét chấm'] },
      { type: 'me', id: 'chu-cuoi-ve-cay-da', name: 'Chú Cuội về gốc đa', tag: 'Mê cung · khó',
        title: 'Chú Cuội về gốc đa', sub: 'Mê cung khó: bé giúp chú Cuội tìm đường về gốc cây đa',
        from: 'tt_chuCuoi', to: 'tt_cayDa', cols: 10, rows: 13,
        guide: 'Dành cho bé 5–6 tuổi: bé dò đường bằng ngón tay trước, gặp ngõ cụt thì quay lại tìm lối khác, rồi mới vẽ bằng bút chì.',
        steps: ['Dò đường bằng ngón tay', 'Vẽ bằng bút chì', 'Tô màu cây đa'] }
    ]
  });

  /* Xếp các sự kiện theo năm học (tháng 9 → tháng 8): Trung thu đứng trước Giáng sinh, Tết… */
  var NH = { 'khai-giang': 1, 'trung-thu': 2, '20-10': 3, 'phu-nu-viet-nam': 3, 'halloween': 4, '20-11': 5, 'nha-giao': 5, 'giang-sinh': 6, 'tet': 7, 'tet-nguyen-dan': 7, '8-3': 8, '1-6': 10 };
  PSK.groups.forEach(function(g){
    if (g.id !== 'su-kien') return;
    var pos = {}; g.items.forEach(function(e, i){ pos[e.id] = i; });
    g.items.sort(function(a, b){ var x = NH[a.id] || 99, y = NH[b.id] || 99; return x - y || pos[a.id] - pos[b.id]; });
  });
})();
