/* Phiếu học tập theo sự kiện – Halloween (31/10). Dữ liệu cho bộ sinh phiếu phieu-su-kien-ve.js, hình hw_ trong phieu-su-kien-hinh.js.
   Halloween ở trường mầm non Việt Nam là ngày hội hoá trang vui vẻ: hình dễ thương, không đáng sợ.
   File này đăng ký thêm 6 dạng bài riêng (tiền tố hw_):
     hw_noiso     Nối số thành hình     pts: [[x, y, dx?, dy?], …] (toạ độ 0–100), box: { x, y, s } (đặt vào trang), inner(P), deco
     hw_duongdi   Đường đi theo số      cols, rows, moves: 'RDDL…' (bắt đầu ô 0,0), from, to
     hw_luoi      Tô màu theo số dạng lưới   grid: ['..11..', …] ('.' = ô trống), legend
     hw_congdem   Đếm và cộng           rows: [['hinh', a, b], …]
     hw_khacnhom  Hình nào khác nhóm    rows: [['hinh', …5 hình], …]
     hw_dovui     Đố vui chọn hình      rows: [{ q: 'câu hỏi', a: ['hinh', 'hinh', 'hinh'] }, …] */
(function(){
  var V = PSK.ve, ic = V.ic, T = V.types, BR = '#3a2620', A = { x: 10, y: 46, w: 170, h: 186 };
  function f(n){ return Math.round(n * 100) / 100; }
  function esc(t){ return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function tx(x, y, s, size, o){
    o = o || {};
    return '<text' + (o.c ? ' class="' + o.c + '"' : '') + ' x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (o.a || 'middle') + '" font-family="' + (o.b ? "'Baloo 2', sans-serif" : "'Nunito', sans-serif") + '" font-weight="' + (o.w || 800) + '" font-size="' + size + '" fill="' + (o.fill || '#2b2b2b') + '">' + esc(s) + '</text>';
  }
  function rect(x, y, w, h, rx, fill, st, sw, x2){ return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + rx + '" fill="' + fill + '" stroke="' + st + '" stroke-width="' + (sw || .6) + '"' + (x2 || '') + '/>'; }
  function shuffle(a, r){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- Nối số thành hình ---------- */
  T.hw_noiso = function(th, w){
    var c = th.color, B = w.box, s = '', n = w.pts.length;
    function P(x, y){ return [B.x + x * B.s, B.y + y * B.s]; }
    var ps = w.pts.map(function(p){ return P(p[0], p[1]); }), cx = 0, cy = 0;
    ps.forEach(function(p){ cx += p[0] / n; cy += p[1] / n; });
    if (w.inner) s += w.inner(function(x, y){ var q = P(x, y); return f(q[0]) + ',' + f(q[1]); }, B.s);
    (w.deco || []).forEach(function(d){ s += ic(d[0], d[1], d[2], d[3], { fit: 1 }); });
    var ar = 0;
    ps.forEach(function(p, i){ var q = ps[(i + 1) % n]; ar += p[0] * q[1] - q[0] * p[1]; });
    function nor(a, b){ var ex = b[0] - a[0], ey = b[1] - a[1], L = Math.sqrt(ex * ex + ey * ey) || 1; return ar > 0 ? [ey / L, -ex / L] : [-ey / L, ex / L]; }
    ps.forEach(function(p, i){
      var o = w.pts[i], dx = o[2], dy = o[3];
      /* số đặt ra phía NGOÀI nét viền (theo pháp tuyến ngoài tại đỉnh), cách chấm ≥ 2,5 mm cả bề ngang (số 2 chữ số rộng hơn) lẫn bề dọc */
      if (dx === undefined) {
        var n1 = nor(ps[(i + n - 1) % n], p), n2 = nor(p, ps[(i + 1) % n]), vx = n1[0] + n2[0], vy = n1[1] + n2[1];
        if (Math.sqrt(vx * vx + vy * vy) < .2) { vx = p[0] - cx; vy = p[1] - cy; }
        var L = Math.sqrt(vx * vx + vy * vy) || 1, ux = vx / L, uy = vy / L, hw = (i + 1 > 9 ? 4.8 : 2.4) / 2 + 3.8, hh = 1.6 + 3.8;
        var t = Math.min(Math.abs(ux) > .01 ? hw / Math.abs(ux) : 99, Math.abs(uy) > .01 ? hh / Math.abs(uy) : 99);
        dx = ux * t; dy = uy * t;
      }
      s += '<circle class="keep" cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + (i ? 1.2 : 1.7) + '" fill="' + (i ? '#2b2b2b' : '#F25C54') + '"/>';
      s += tx(p[0] + dx, p[1] + dy + 1.5, i + 1, 4.2, { fill: i ? '#2b2b2b' : '#E5484D' });
    });
    return s;
  };

  /* ---------- Đường đi theo số ---------- */
  T.hw_duongdi = function(th, w, r){
    var c = th.color, C = w.cols, R = w.rows, cs = Math.min(124 / C, 170 / R), x0 = 95 - C * cs / 2, y0 = A.y + (A.h - R * cs) / 2, s = '';
    var path = [[0, 0]], val = {}, i, x, y;
    w.moves.split('').forEach(function(m){ var p = path[path.length - 1]; path.push([p[0] + (m === 'R') - (m === 'L'), p[1] + (m === 'D') - (m === 'U')]); });
    path.forEach(function(p, k){ val[p[0] + ',' + p[1]] = k + 1; });
    var N = path.length;
    for (y = 0; y < R; y++) for (x = 0; x < C; x++) {
      var key = x + ',' + y, v = val[key], st = v === 1 || v === N;
      if (!v) {
        var bad = {};
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function(d){ var q = val[(x + d[0]) + ',' + (y + d[1])]; if (q) bad[q + 1] = 1; });
        do { v = 2 + Math.floor(r() * (N - 2)); } while (bad[v]);
      }
      var X = x0 + x * cs, Y = y0 + y * cs;
      s += rect(X + .8, Y + .8, cs - 1.6, cs - 1.6, 2.4, st ? c.soft : '#fff', st ? c.main : '#d9cbe8', st ? .8 : .45);
      s += tx(X + cs / 2, Y + cs / 2 + 2.1, v, 6, { b: 1, fill: st ? c.title : '#3a3a3a' });
    }
    var a = path[0], b = path[N - 1];
    s += ic(w.from, x0 - 12, y0 + (a[1] + .5) * cs, 17, { fit: 1 });
    s += ic(w.to, x0 + C * cs + 12, y0 + (b[1] + .5) * cs, 17, { fit: 1 });
    return s;
  };

  /* ---------- Tô màu theo số dạng lưới ---------- */
  function legend(c, L){
    var ws = L.map(function(x){ return 12 + x[2].length * 1.95; }), tot = ws.reduce(function(a, b){ return a + b; }, 0), gp = Math.min(8, (160 - tot) / (L.length - 1)), x0 = 95 - (tot + gp * (L.length - 1)) / 2, s = '';
    s += rect(10, 211, 170, 18, 5, c.soft, c.main, .5);
    L.forEach(function(x, i){
      var cx = x0 + 5; x0 += ws[i] + gp;
      s += '<circle class="keep" cx="' + f(cx) + '" cy="220" r="5" fill="' + x[1] + '" stroke="' + BR + '" stroke-width=".45"/>' +
        '<text class="keep" x="' + f(cx) + '" y="221.9" text-anchor="middle" font-family="\'Baloo 2\', sans-serif" font-weight="800" font-size="5.4" fill="#fff" stroke="' + BR + '" stroke-width=".25">' + x[0] + '</text>' +
        tx(cx + 7, 221.3, x[2], 3.5, { a: 'start', fill: '#333' });
    });
    return s;
  }
  T.hw_luoi = function(th, w){
    var c = th.color, G = w.grid, R = G.length, C = G[0].length, cs = Math.min(150 / C, 156 / R), x0 = 95 - C * cs / 2, y0 = 49 + (158 - R * cs) / 2, s = '';
    G.forEach(function(row, y){
      row.split('').forEach(function(ch, x){
        var X = x0 + x * cs, Y = y0 + y * cs;
        s += rect(X, Y, cs, cs, 0, '#fff', '#b9aecb', .35);
        if (ch !== '.') s += tx(X + cs / 2, Y + cs / 2 + 1.5, ch, 4.2, { b: 1, fill: '#555' });
      });
    });
    return s + legend(c, w.legend);
  };

  /* ---------- Đếm và cộng ---------- */
  T.hw_congdem = function(th, w){
    var c = th.color, n = w.rows.length, gap = 3.5, h = (A.h - gap * (n - 1)) / n, s = '';
    w.rows.forEach(function(row, i){
      var y = A.y + i * (h + gap), cy = y + h / 2;
      [[12, row[1]], [88, row[2]]].forEach(function(bx){
        var k = bx[1], m = Math.max(row[1], row[2]), sz = Math.min(h - 11, (56 - 3 * (m - 1)) / m, 17); /* hai nhóm cùng cỡ hình để bé so sánh công bằng */
        s += rect(bx[0], y + 1, 62, h - 2, 5, c.soft, c.main, .5);
        for (var j = 0; j < k; j++) s += ic(row[0], bx[0] + 31 + (j - (k - 1) / 2) * (sz + 3), cy, sz, { fit: 1 });
      });
      s += tx(81, cy + 3.4, '+', 10, { b: 1, fill: c.title }) + tx(157, cy + 3.2, '=', 10, { b: 1, fill: c.title });
      s += rect(164, cy - 8, 15, 16, 3, '#fff', c.main, .8, ' stroke-dasharray="1.6 1.2"');
    });
    return s;
  };

  /* ---------- Hình nào khác nhóm ---------- */
  T.hw_khacnhom = function(th, w){
    var c = th.color, n = w.rows.length, gap = 3.5, h = (A.h - gap * (n - 1)) / n, s = '';
    w.rows.forEach(function(row, i){
      var y = A.y + i * (h + gap), cy = y + h / 2, B = Math.min(28, h - 7);
      s += rect(10, y, 170, h, 5, c.soft, c.main, .5);
      row.forEach(function(it, j){
        var cx = 27 + j * 34;
        s += rect(cx - B / 2, cy - B / 2, B, B, 4, '#fff', '#e3d6cc', .4) + ic(it, cx, cy, B - 6, { fit: 1 });
      });
    });
    return s;
  };

  /* ---------- Đố vui chọn hình ---------- */
  T.hw_dovui = function(th, w){
    var c = th.color, n = w.rows.length, gap = 4, h = (A.h - gap * (n - 1)) / n, s = '';
    w.rows.forEach(function(row, i){
      var y = A.y + i * (h + gap), ch = h - 17, sz = ch - 6;
      s += rect(10, y, 170, h, 5, c.soft, c.main, .5);
      s += '<circle cx="19" cy="' + f(y + 7.6) + '" r="4.3" fill="' + c.main + '" stroke="' + c.main + '" stroke-width=".4"/>' + tx(19, y + 9.6, i + 1, 5.2, { b: 1, fill: '#fff' });
      s += tx(27, y + 9.3, row.q, 4.5, { a: 'start', b: 1, fill: c.title });
      row.a.forEach(function(it, j){
        var cx = 50 + j * 45;
        s += rect(cx - 17, y + 14, 34, ch, 5, '#fff', '#e3d6cc', .45) + ic(it, cx, y + 14 + ch / 2, sz, { fit: 1 });
      });
    });
    return s;
  };

  /* ---------- Tranh tô màu theo số: đêm hội bí ngô ---------- */
  function star(cx, cy, R, r){
    for (var p = [], i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; p.push(f(cx + Math.cos(a) * q) + ',' + f(cy + Math.sin(a) * q)); }
    return 'M' + p.join(' L') + 'Z';
  }
  function ell(cx, cy, rx, ry){ return 'M' + (cx - rx) + ',' + cy + ' a' + rx + ',' + ry + ' 0 1,0 ' + 2 * rx + ',0 a' + rx + ',' + ry + ' 0 1,0 ' + -2 * rx + ',0Z'; }
  V.pics.hw_hoiBiNgo = [
    { d: 'M45,61 L49,54 L50,61.5 C53,60 56,62 57,65 C62,58 71,56 78,62 C73,65 73,70 75,74 C69,71 65,73 63,78 C59,73 55,73 52,76 C50,80 40,80 38,76 C35,73 31,73 27,78 C25,73 21,71 15,74 C17,70 17,65 12,62 C19,56 28,58 33,65 C34,62 37,60 40,61.5 L41,54Z', n: 5, at: [[45, 73.6, 4.2]] },
    { l: 'M40.5,67 Q42.5,65 44.5,67 M45.5,67 Q47.5,65 49.5,67' },
    { d: star(100, 64, 9, 4.3), n: 4, at: [[100, 64.6, 3.6]] },
    { d: star(24, 104, 9, 4.3), n: 4, at: [[24, 104.6, 3.6]] },
    { d: star(166, 110, 8.5, 4.1), n: 4, at: [[166, 110.6, 3.5]] },
    { d: 'M148.6,56.1 A16,16 0 1,0 165.5,75.8 A13,13 0 1,1 148.6,56.1Z', n: 4, at: [[142.3, 78.2, 4.2]] },
    { d: 'M15,206 L15,192 Q55,185 95,191 T175,188 L175,206Z', n: 2, at: [[70, 199.5], [128, 199.5]] },
    { d: 'M21,184 L31,184 L32,197 L20,197Z', n: 3, at: [[26, 191.5, 4]] },
    { d: 'M13,184 C13,173 19,167 26,167 C33,167 39,173 39,184Z', n: 5, at: [[26, 177.5]] },
    { d: 'M159,184 L169,184 L170,197 L158,197Z', n: 3, at: [[164, 191.5, 4]] },
    { d: 'M151,184 C151,173 157,167 164,167 C171,167 177,173 177,184Z', n: 5, at: [[164, 177.5]] },
    { d: ell(68, 148, 30, 37), n: 1, at: [[51, 150]] },
    { d: ell(122, 148, 30, 37), n: 1, at: [[139, 150]] },
    { d: ell(95, 148, 28, 41), n: 1, at: [[95, 179]] },
    { d: 'M88,110 C87,100 90,92 97,88 L104,94 C99,97 98,103 99,110Z', n: 3, at: [[93.6, 101, 4]] },
    { d: 'M103,97 C111,85 127,85 133,93 C123,101 111,102 103,97Z', n: 2, at: [[118, 94.5, 4.2]] },
    { d: 'M75,141 L83,124 L91,141Z', n: 4, at: [[83, 136, 4]] },
    { d: 'M99,141 L107,124 L115,141Z', n: 4, at: [[107, 136, 4]] },
    { d: 'M76,151 Q95,176 114,151 Q95,160 76,151Z', n: 4, at: [[95, 159.2, 3.6]] }
  ];

  /* ---------- Bộ phiếu ---------- */
  var LEG = [[1, '#FF8A1F', 'cam'], [2, '#7CC66B', 'xanh lá'], [3, '#A0663E', 'nâu'], [4, '#FFD23F', 'vàng'], [5, '#8E6CCF', 'tím']];
  var ghost = [];
  for (var i = 0; i <= 10; i++) { var a = Math.PI * (1 + i / 10); ghost.push([f(50 + Math.cos(a) * 30), f(50 + Math.sin(a) * 30)]); }
  ghost = ghost.concat([[80, 72], [80, 90], [70, 82], [60, 90], [50, 82], [40, 90], [30, 82], [20, 90], [20, 72]]);

  V.add({
    id: 'halloween', group: 'su-kien', name: 'Halloween', date: '31/10',
    color: { main: '#F28C28', soft: '#FFF4E6', accent: '#9B7BD8', title: '#7A4BB8', wall: '#8E6CCF', trace: '#8E6CCF' },
    corner: ['hw_biNgo', 'hw_ma'],
    sheets: [
      { type: 'tonet', id: 'to-net', name: 'Tô nét Halloween', tag: 'Luyện nét',
        title: 'Tô nét Halloween', sub: 'Bé đặt bút ở chấm đỏ, tô theo nét chấm từ trái sang phải',
        rows: [['hw_choi', 'thang', 'hw_mu'], ['hw_doi', 'song', 'hw_trang'], ['hw_ma', 'rang', 'hw_lauDai'], ['hw_meo', 'cau', 'hw_gioKeo'], ['hw_cu', 'vong', 'hw_nam']],
        guide: 'Cô cho bé dùng ngón tay đi theo nét chấm trước, sau đó cầm bút chì tô liền một nét từ chấm đỏ sang phải, không nhấc bút.',
        steps: ['Đặt bút ở chấm đỏ', 'Tô theo nét chấm', 'Tô màu hình hai bên'] },
      { type: 'bong', id: 'bong-cua-ai', name: 'Bóng của ai?', tag: 'Nối hình với bóng',
        title: 'Bóng của ai?', sub: 'Bé nối mỗi hình với chiếc bóng giống hệt nó',
        items: ['hw_meo', 'hw_mu', 'hw_cu', 'hw_biNgo', 'hw_choi'],
        guide: 'Cô gợi ý bé nhìn đặc điểm nổi bật của bóng như tai và đuôi mèo, chóp mũ phù thuỷ, cán chổi, rồi kẻ đường nối hai chấm.',
        steps: ['Quan sát hình', 'Tìm bóng giống hình', 'Nối hai chấm'] },
      { type: 'ghepnua', id: 'ghep-nua-hinh', name: 'Ghép nửa hình', tag: 'Ghép hình',
        title: 'Ghép nửa hình', sub: 'Bé nối nửa trái với nửa phải để được hình đúng',
        items: ['hw_biNgo', 'hw_ma', 'hw_cu', 'hw_nam', 'hw_lauDai'],
        guide: 'Cô cho bé gọi tên từng nửa hình, chú ý màu sắc và chi tiết như mắt cú mèo, mái lâu đài, rồi nối chấm hai nửa khớp nhau.',
        steps: ['Gọi tên nửa hình', 'Tìm nửa còn lại', 'Nối hai chấm'] },
      { type: 'tonho', id: 'to-nhat-nho-nhat', name: 'To nhất, nhỏ nhất', tag: 'So sánh to – nhỏ',
        title: 'To nhất, nhỏ nhất', sub: 'Bé khoanh tròn hình to nhất, gạch chân hình nhỏ nhất',
        rows: ['hw_biNgo', 'hw_ma', 'hw_keoMut', 'hw_mu'],
        guide: 'Cô cho bé so sánh từng hàng và nói: hình này to nhất, hình này nhỏ nhất, rồi khoanh tròn hình to nhất và gạch chân hình nhỏ nhất.',
        steps: ['So sánh cả hàng', 'Khoanh hình to nhất', 'Gạch chân hình nhỏ nhất'] },
      { type: 'hw_khacnhom', id: 'hinh-nao-khac', name: 'Hình nào khác?', tag: 'Quan sát',
        title: 'Hình nào khác?', sub: 'Mỗi hàng có một hình không giống các bạn, bé khoanh tròn hình đó',
        rows: [['hw_biNgo', 'hw_biNgo', 'hw_biNgo', 'hw_nam', 'hw_biNgo'], ['hw_ma', 'hw_doi', 'hw_ma', 'hw_ma', 'hw_ma'], ['hw_keo', 'hw_keo', 'hw_keo', 'hw_keo', 'hw_keoMut'],
          ['hw_cu', 'hw_cu', 'hw_meo', 'hw_cu', 'hw_cu'], ['hw_mu', 'hw_mu', 'hw_mu', 'hw_choi', 'hw_mu']],
        guide: 'Cô cho bé gọi tên từng hình trong hàng, tìm hình không giống các bạn còn lại rồi khoanh tròn và nói vì sao hình đó khác.',
        steps: ['Gọi tên từng hình', 'Tìm hình khác', 'Khoanh tròn'] },
      { type: 'dem', id: 'dem-do-halloween', name: 'Đếm đồ Halloween', tag: 'Đếm số 1–6',
        title: 'Đếm đồ Halloween', sub: 'Bé đếm số hình trong mỗi hàng rồi khoanh tròn số đúng',
        rows: [['hw_keo', 3], ['hw_ma', 4], ['hw_biNgo', 5], ['hw_doi', 6]],
        guide: 'Cô cho bé gọi tên từng hình (kẹo, ma nhỏ, bí ngô, dơi), chỉ tay đếm lần lượt từng hình rồi khoanh tròn số đúng.',
        steps: ['Gọi tên hình', 'Chỉ tay đếm', 'Khoanh tròn số đúng'] },
      { type: 'nhieuit', id: 'ben-nao-nhieu-hon', name: 'Bên nào nhiều hơn?', tag: 'Nhiều hơn – ít hơn',
        title: 'Bên nào nhiều hơn?', sub: 'Bé đếm hai nhóm rồi đánh dấu vào ô dưới nhóm nhiều hơn',
        rows: [['hw_keo', 3, 5], ['hw_biNgo', 4, 2], ['hw_doi', 5, 3], ['hw_nam', 2, 4]],
        guide: 'Cô cho bé nối mỗi hình bên trái với một hình bên phải, nhóm còn thừa hình là nhóm nhiều hơn, bé đánh dấu vào ô bên dưới.',
        steps: ['Đếm hai nhóm', 'So sánh', 'Đánh dấu nhóm nhiều hơn'] },
      { type: 'phanloai', id: 'bay-hay-di', name: 'Bay hay ở dưới đất?', tag: 'Phân loại',
        title: 'Bay hay ở dưới đất?', sub: 'Bé nối mỗi hình với bầu trời đêm hoặc lâu đài dưới mặt đất',
        items: [['hw_doi', 0], ['hw_cu', 0], ['hw_ma', 0], ['hw_biNgo', 1], ['hw_nam', 1], ['hw_meo', 1]],
        targets: [{ ic: 'hw_trang', size: 44, label: 'Bay trên trời' }, { ic: 'hw_lauDai', size: 50, label: 'Ở dưới đất' }],
        guide: 'Cô hỏi bé: bạn nào bay được trên trời, bạn nào ở dưới đất? Bé nối hình bay với mặt trăng, hình dưới đất với lâu đài.',
        steps: ['Gọi tên hình', 'Bay hay ở dưới đất?', 'Nối với nhóm đúng'] },
      { type: 'me', id: 'ma-nho-ve-lau-dai', name: 'Ma nhỏ về lâu đài', tag: 'Mê cung · dễ',
        title: 'Ma nhỏ về lâu đài', sub: 'Bé giúp bạn ma nhỏ tìm đường về lâu đài dự hội',
        from: 'hw_ma', to: 'hw_lauDai', cols: 6, rows: 8,
        guide: 'Bé dùng ngón tay dò đường trước, sau đó vẽ bằng bút chì theo lối đi, không vẽ xuyên qua tường.',
        steps: ['Dò đường bằng ngón tay', 'Vẽ bằng bút chì', 'Tô màu ma nhỏ'] },
      { type: 'hw_noiso', id: 'noi-so-mu-phu-thuy', name: 'Nối số 1–12', tag: 'Nối số 1–12 · 4–5 tuổi',
        title: 'Nối số bí mật', sub: 'Bé nối các chấm từ 1 đến 12 rồi về lại số 1, xem hiện ra hình gì nhé',
        /* 12 chấm đều theo viền mũ: chóp nhọn (1), sườn phải (2–4), vành rộng (5–9), sườn trái (10–12); dải mũ vẽ sẵn nhạt để bé dễ nhận ra */
        box: { x: 15, y: 50, s: 1.6 },
        pts: [[66, 8], [60, 24], [64, 48], [70, 72], [94, 78], [74, 88], [50, 90], [26, 88], [6, 78], [30, 72], [37, 48], [48, 26]],
        inner: function(P){
          return '<path class="keep" d="M' + P(32.3, 64) + ' Q' + P(50, 68) + ' ' + P(68, 64) + ' L' + P(69.4, 69.6) + ' Q' + P(50, 74.5) + ' ' + P(30.7, 69.6) + 'Z" fill="#FFE6CC" stroke="#F2B27A" stroke-width=".5" stroke-dasharray="1.4 1" stroke-linejoin="round"/>' +
            '<rect class="keep" x="' + P(45.5, 65.6).split(',')[0] + '" y="' + P(45.5, 65.6).split(',')[1] + '" width="14.4" height="9" rx="1.6" fill="#FFF3B8" stroke="#E8B84A" stroke-width=".5" stroke-dasharray="1.4 1"/>';
        },
        deco: [['hw_meo', 30, 214, 22], ['hw_choi', 160, 214, 22]],
        guide: 'Cô cùng bé đọc to từng số (số 11, 12 cô đọc mẫu), nối từ 1 đến 12 rồi nối 12 về 1. Hiện ra chiếc mũ phù thuỷ, bé tô màu thật đẹp.',
        steps: ['Đọc số', 'Nối chấm theo thứ tự', 'Tô màu chiếc mũ'] },
      { type: 'quyluat', id: 'quy-luat', name: 'Quy luật Halloween', tag: 'Quy luật',
        title: 'Quy luật Halloween', sub: 'Bé tìm quy luật rồi khoanh tròn hình đúng ở bên phải',
        rows: [
          { seq: ['hw_biNgo', 'hw_ma', 'hw_biNgo', 'hw_ma', 'hw_biNgo'], ans: 'hw_ma', alt: 'hw_meo' },
          { seq: ['hw_keo', 'hw_keo', 'hw_keoMut', 'hw_keo', 'hw_keo'], ans: 'hw_keoMut', alt: 'hw_keo' },
          { seq: ['hw_doi', 'hw_trang', 'hw_doi', 'hw_trang', 'hw_doi'], ans: 'hw_trang', alt: 'hw_cu' },
          { seq: ['hw_mu', 'hw_choi', 'hw_nam', 'hw_mu', 'hw_choi'], ans: 'hw_nam', alt: 'hw_mu' },
          { seq: ['hw_cu', 'hw_meo', 'hw_meo', 'hw_cu', 'hw_meo'], ans: 'hw_meo', alt: 'hw_cu' }
        ],
        guide: 'Cô cùng bé đọc to tên các hình theo hàng (bí ngô, ma nhỏ, bí ngô…) để bé nghe ra quy luật, rồi khoanh hình đúng vào ô dấu hỏi.',
        steps: ['Đọc hình từng hàng', 'Tìm quy luật', 'Khoanh hình đúng'] },
      { type: 'tochu', id: 'to-chu', name: 'Tô chữ Halloween', tag: 'Tô chữ',
        title: 'Tô chữ Halloween', sub: 'Bé đọc to rồi tô theo nét chấm tên các hình Halloween',
        rows: [['hw_ma', 'ma'], ['hw_meo', 'mèo'], ['hw_keo', 'kẹo'], ['hw_doi', 'dơi'], ['hw_nam', 'nấm']],
        guide: 'Dành cho bé 5–6 tuổi: cô đọc mẫu, bé đọc theo, cô cầm tay bé tô chữ chấm đầu tiên, sau đó bé tự tô các chữ còn lại.',
        steps: ['Đọc tên hình', 'Tô theo nét chấm', 'Tô màu hình'] },
      { type: 'hw_congdem', id: 'dem-va-cong', name: 'Gộp lại bao nhiêu?', tag: 'Gộp hai nhóm · 5–6 tuổi',
        title: 'Gộp lại bao nhiêu?', sub: 'Bé đếm hai nhóm, gộp lại có tất cả bao nhiêu thì viết số vào ô',
        rows: [['hw_keo', 1, 2], ['hw_biNgo', 2, 2], ['hw_keoMut', 3, 1], ['hw_ma', 2, 3], ['hw_nam', 4, 2]],
        guide: 'Dành cho bé 5–6 tuổi: bé đếm nhóm trái, đếm tiếp nhóm phải để biết có tất cả bao nhiêu rồi viết số vào ô. Chưa viết được số thì vẽ chấm tròn.',
        steps: ['Đếm nhóm thứ nhất', 'Đếm tiếp nhóm thứ hai', 'Viết số vào ô'] },
      { type: 'hw_dovui', id: 'do-vui', name: 'Đố vui Halloween', tag: 'Đố vui',
        title: 'Đố vui Halloween', sub: 'Cô đọc câu đố, bé khoanh tròn hình đúng trong mỗi hàng',
        rows: [
          { q: 'Bạn nào bay được trên trời?', a: ['hw_biNgo', 'hw_doi', 'hw_lauDai'] },
          { q: 'Quả nào màu cam?', a: ['hw_nam', 'hw_keoMut', 'hw_biNgo'] },
          { q: 'Phù thuỷ đội gì trên đầu?', a: ['hw_mu', 'hw_choi', 'hw_keo'] },
          { q: 'Bạn nào kêu “meo meo”?', a: ['hw_cu', 'hw_meo', 'hw_ma'] }
        ],
        guide: 'Cô đọc chậm từng câu đố, cho bé gọi tên ba hình rồi chọn hình đúng và khoanh tròn. Cô khen bé khi bé giải thích được.',
        steps: ['Nghe câu đố', 'Gọi tên ba hình', 'Khoanh hình đúng'] },
      { type: 'tomau', id: 'to-mau-dem-hoi', name: 'Tô màu đêm hội bí ngô', tag: 'Tô màu theo số',
        title: 'Đêm hội bí ngô', sub: 'Bé tô màu theo số, mỗi số là một màu ở bảng phía dưới',
        pic: 'hw_hoiBiNgo', legend: LEG,
        guide: 'Cô cho bé đọc số trong từng phần, tìm màu ở bảng bên dưới rồi tô. Bé tô bí ngô màu cam, mắt và miệng màu vàng như đèn sáng.',
        steps: ['Đọc số', 'Tìm màu ở bảng', 'Tô kín từng phần'] },
      { type: 'hw_luoi', id: 'to-o-bi-mat', name: 'Tô ô bí mật', tag: 'Tô màu theo số',
        title: 'Tô ô bí mật', sub: 'Bé tô màu từng ô theo số để tìm ra hình bí mật',
        grid: ['.....33.....', '.....3322...', '..11111111..', '.1111111111.', '111111111111', '113311113311',
          '113311113311', '111111111111', '111311113111', '111133331111', '.1111111111.', '..11111111..'],
        legend: [[1, '#FF8A1F', 'cam'], [2, '#7CC66B', 'xanh lá'], [3, '#A0663E', 'nâu']],
        guide: 'Cô hướng dẫn bé tô từng hàng từ trên xuống, ô trống không có số thì để trắng. Tô xong, bé kể xem hình bí mật là gì.',
        steps: ['Đọc số trong ô', 'Tô đúng màu', 'Tìm hình bí mật'] },
      { type: 'khac', id: 'tim-diem-khac', name: 'Tìm điểm khác nhau', tag: 'Quan sát',
        title: 'Tìm điểm khác nhau', sub: 'Hai bức tranh phòng hội hoá trang có 5 điểm khác nhau',
        bg: 'phong',
        items: [['hw_mangNhen', 15, 15, 20], ['hw_biNgo', 24, 55, 22], ['hw_ma', 52, 30, 20], ['hw_keo', 70, 62, 10], ['hw_gioKeo', 99, 57.4, 15], ['hw_doi', 125, 16, 16], ['hw_meo', 140, 53.3, 24], ['hw_nam', 161, 58.6, 12]],
        diffs: [{ i: 3, op: 'bo' }, { i: 6, op: 'lat' }, { i: 7, op: 'doi', ic: 'hw_keoMut' }, { i: 5, op: 'doi', ic: 'hw_cu' }, { op: 'them', it: ['hw_trang', 89, 19, 12] }],
        guide: 'Cô cho bé so sánh từng góc của hai bức tranh, tìm thấy điểm khác ở tranh dưới thì khoanh tròn và tô một ô tròn.',
        steps: ['So sánh hai tranh', 'Khoanh điểm khác', 'Tô một ô tròn mỗi điểm'] },
      { type: 'hw_duongdi', id: 'duong-di-theo-so', name: 'Đường đi theo số', tag: 'Đếm 1–20 · 5–6 tuổi',
        title: 'Đường đi theo số', sub: 'Bé tô các ô từ 1 đến 20 theo thứ tự để mèo đen đến giỏ kẹo',
        cols: 7, rows: 9, moves: 'RDDRRUURRDDDDLDDRDR', from: 'hw_meo', to: 'hw_gioKeo',
        guide: 'Dành cho bé 5–6 tuổi (đếm theo khả năng): bắt đầu từ ô số 1, bé tìm ô bên cạnh có số tiếp theo (trên, dưới, trái, phải) rồi tô màu, cứ thế đến ô số 20.',
        steps: ['Bắt đầu ở ô số 1', 'Tìm số tiếp theo', 'Tô ô đến số 20'] },
      { type: 'me', id: 'meo-den-tim-gio-keo', name: 'Mèo đen tìm giỏ kẹo', tag: 'Mê cung · khó',
        title: 'Mèo đen tìm giỏ kẹo', sub: 'Bé giúp mèo đen tìm đường đến giỏ kẹo bí ngô',
        from: 'hw_meo', to: 'hw_gioKeo', cols: 10, rows: 12,
        guide: 'Dành cho bé lớn: bé dò đường bằng ngón tay trước, gặp ngõ cụt thì quay lại, rồi mới vẽ bằng bút chì.',
        steps: ['Dò đường bằng ngón tay', 'Vẽ bằng bút chì', 'Tô màu mèo đen'] },
      { type: 'hw_noiso', id: 'noi-so-ma-nho', name: 'Nối số 1–20', tag: 'Nối số 1–20 · 5–6 tuổi',
        title: 'Ai đến dự hội?', sub: 'Bé nối các chấm từ 1 đến 20 rồi về lại số 1 để biết bạn nào đến dự hội',
        box: { x: 20, y: 36, s: 1.5 }, pts: ghost,
        inner: function(P, s){
          return '<ellipse class="keep" cx="' + P(42, 50).split(',')[0] + '" cy="' + P(42, 50).split(',')[1] + '" rx="' + f(2.4 * s) + '" ry="' + f(2.8 * s) + '" fill="' + BR + '"/>' +
            '<ellipse class="keep" cx="' + P(58, 50).split(',')[0] + '" cy="' + P(58, 50).split(',')[1] + '" rx="' + f(2.4 * s) + '" ry="' + f(2.8 * s) + '" fill="' + BR + '"/>' +
            '<ellipse class="sn" cx="' + P(35, 57).split(',')[0] + '" cy="' + P(35, 57).split(',')[1] + '" rx="' + f(3.6 * s) + '" ry="' + f(2.2 * s) + '" fill="#FF8FA3" opacity=".55"/>' +
            '<ellipse class="sn" cx="' + P(65, 57).split(',')[0] + '" cy="' + P(65, 57).split(',')[1] + '" rx="' + f(3.6 * s) + '" ry="' + f(2.2 * s) + '" fill="#FF8FA3" opacity=".55"/>' +
            '<path d="M' + P(45, 58) + ' Q' + P(50, 64) + ' ' + P(55, 58) + '" fill="none" stroke="' + BR + '" stroke-width="1" stroke-linecap="round"/>';
        },
        deco: [['hw_doi', 24, 66, 20], ['hw_trang', 166, 70, 20], ['hw_keoMut', 26, 212, 22], ['hw_gioKeo', 164, 212, 22]],
        guide: 'Dành cho bé 5–6 tuổi: bé đọc số, nối lần lượt từ 1 đến 20 rồi nối 20 về 1. Hiện ra bạn ma nhỏ, bé vẽ thêm tay và tô màu.',
        steps: ['Đọc số 1 đến 20', 'Nối chấm theo thứ tự', 'Tô màu bạn ma nhỏ'] }
    ]
  });

  /* Nhóm Sự kiện xếp theo năm học (tháng 8 → tháng 7): Halloween 31/10 đứng trước Giáng sinh 25/12. */
  var g = PSK.groups.filter(function(x){ return x.id === 'su-kien'; })[0];
  function key(e){ var m = /^(\d+)\/(\d+)/.exec(e.date || ''); if (!m) return 9999; var mo = +m[2]; return (mo < 8 ? mo + 12 : mo) * 100 + +m[1]; }
  g.items.sort(function(a, b){ return key(a) - key(b); });
})();
