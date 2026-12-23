/* Bộ sinh phiếu học tập theo CHỦ ĐỀ, MÙA và SỰ KIỆN (chạy ngay trên trình duyệt).
   Cần nạp sau phieu-su-kien.js và phieu-su-kien-hinh.js.

   ===== CÁCH THÊM MỘT CHỦ ĐỀ / MÙA / SỰ KIỆN MỚI =====
   1. Nếu cần hình mới: vẽ thêm vào phieu-su-kien-hinh.js (khung 100 x 100, xem hướng dẫn đầu file đó).
   2. Tạo file dữ liệu, ví dụ phieu-chu-de-dong-vat.js, theo mẫu phieu-chu-de-gia-dinh.js:
        PSK.ve.add({
          id: 'dong-vat',               // trùng mã trong danh sách PSK.groups (phieu-su-kien.js)
          group: 'chu-de',              // 'chu-de' | 'mua' | 'su-kien'
          name: 'Thế giới động vật',
          color: { main: '#…', soft: '#…', accent: '#…', title: '#…' },
          corner: ['tenHinh1', 'tenHinh2'],   // 2 hình nhỏ ở góc trên
          sheets: [ { type: 'dem', id: '…', name: '…', tag: '…', title: '…', sub: '…', guide: '…', steps: [..3 bước..], …dữ liệu riêng… }, … ]
        });
   3. Thêm <script src="js/phieu-chu-de-dong-vat.js"></script> vào phieu-su-kien.html (sau phieu-su-kien-ve.js).
      Chủ đề có phiếu sẽ tự hết nhãn "Sắp có".
   4. Kiểm tra bằng Playwright: chụp mọi phiếu ở cả hai chế độ (màu và tô), không chữ đè hình, không tràn khung.

   ===== CÁC DẠNG BÀI (type) VÀ DỮ LIỆU CẦN =====
     dem       Đếm và khoanh số       rows: [['hinh', số], …]  (3–4 hàng, số 1–8)
     bong      Nối hình với bóng      items: ['hinh', …] (4–5 hình)
     me        Mê cung                from: 'hinh', to: 'hinh', cols, rows (mặc định 8 x 10)
     khac      Tìm điểm khác nhau     bg: 'phong' | 'rung', items: [['hinh', x, y, cỡ], …] (khung 170 x 82), diffs (5 điểm, xem hàm khac)
     quyluat   Quy luật               rows: [{ seq: ['a','b','a','b','a'], ans: 'b', alt: 'c' }, …]
     phanloai  Phân loại, nối nhóm    items: [['hinh', 0|1], …] (6 hình), targets: [{ ic, size, label }, { … }]
     tomau     Tô màu theo số         pic: tên tranh trong V.pics, legend: [[số, '#màu', 'tên màu'], …]
     tonet     Tô nét theo đường chấm rows: [['hinhTrai', 'kieuNet', 'hinhPhai'], …] kieuNet: thang | song | rang | cau | vong
     tochu     Tô chữ                 rows: [['hinh', 'chữ'], …]
     ghepnua   Ghép nửa hình          items: ['hinh', …]
     tonho     To nhất – nhỏ nhất     rows: ['hinh', …]
     nhieuit   Nhiều hơn – ít hơn     rows: [['hinh', a, b], …]
   Phiếu vẽ trong khung 190 x 260 (đơn vị mm). Chữ viết tiếng Việt có dấu, câu đủ ý. */
(function(){
  var PSK = window.PSK, H = window.PSK_HINH, BR = '#3a2620', V = {};
  function f(n){ return Math.round(n * 100) / 100; }
  function esc(t){ return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function rng(seed){
    var h = 2166136261; for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function(){ h += 0x6D2B79F5; var t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function range(n){ for (var a = [], i = 0; i < n; i++) a.push(i); return a; }
  function shuffle(a, r){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function derange(n, r){ var p; do { p = shuffle(range(n), r); } while (p.some(function(v, i){ return v === i; })); return p; }

  /* ---------- Bộ công cụ vẽ hình (truyền cho từng hình trong thư viện) ---------- */
  function kit(o){
    var st = o.sil || BR, sw = f(o.sw);
    function col(c){ return o.sil || c; }
    var a = ' stroke="' + st + '" stroke-width="' + sw + '" stroke-linejoin="round"';
    var k = {
      p: function(d, c){ return '<path d="' + d + '" fill="' + col(c) + '"' + a + '/>'; },
      c: function(x, y, r, c){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + col(c) + '"' + a + '/>'; },
      e: function(x, y, rx, ry, c){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + col(c) + '"' + a + '/>'; },
      r: function(x, y, w, h, rx, c){ return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + col(c) + '"' + a + '/>'; },
      /* nét chi tiết; ở bóng vẫn vẽ cùng màu bóng để bóng giữ đủ dáng (quai giỏ, cuống lá, hơi nóng) */
      l: function(d, w){ return '<path d="' + d + '" fill="none" stroke="' + (o.sil || BR) + '" stroke-width="' + f(sw * (w || 1)) + '" stroke-linecap="round" stroke-linejoin="round"/>'; },
      eye: function(x, y, r){ return o.sil ? '' : '<circle class="keep" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + BR + '"/><circle class="sn" cx="' + f(x + r * .35) + '" cy="' + f(y - r * .35) + '" r="' + f(r * .38) + '" fill="#fff"/>'; },
      blush: function(x, y, rx){ return o.sil ? '' : '<ellipse class="sn" cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + f(rx * .62) + '" fill="#FF8FA3" opacity=".55"/>'; },
      hl: function(d){ return o.sil ? '' : '<path class="sn" d="' + d + '" fill="none" stroke="#fff" stroke-width="' + f(sw * 1.6) + '" stroke-linecap="round" opacity=".85"/>'; }
    };
    k.face = function(x, y, s){ s = s || 1; return k.eye(f(x - 8 * s), y, f(3 * s)) + k.eye(f(x + 8 * s), y, f(3 * s)) + k.blush(f(x - 14 * s), f(y + 6 * s), f(4.2 * s)) + k.blush(f(x + 14 * s), f(y + 6 * s), f(4.2 * s)) + k.l('M' + f(x - 4 * s) + ',' + f(y + 5 * s) + ' Q' + x + ',' + f(y + 10 * s) + ' ' + f(x + 4 * s) + ',' + f(y + 5 * s), 1.1); };
    return k;
  }
  /* Đo khung nét thật của một hình (trong khung 100 x 100) một lần, để căn giữa và co giãn hình theo ô.
     Không đo được (không có trình duyệt) thì coi như hình chiếm trọn khung 100 x 100. */
  var BB = {}, MS = null;
  function bb(n){
    if (BB[n]) return BB[n];
    var r = { x: 0, y: 0, w: 100, h: 100 };
    try {
      if (!MS) {
        MS = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        MS.setAttribute('width', '100'); MS.setAttribute('height', '100'); MS.setAttribute('aria-hidden', 'true');
        MS.style.cssText = 'position:absolute;left:-9999px;top:0;width:100px;height:100px;visibility:hidden;pointer-events:none';
        (document.body || document.documentElement).appendChild(MS);
      }
      MS.innerHTML = '<g>' + H[n](kit({ sw: 1 })) + '</g>';
      var b = MS.firstChild.getBBox();
      if (b.width > 0 && b.height > 0) r = { x: b.x - .5, y: b.y - .5, w: b.width + 1, h: b.height + 1 };
    } catch (e) {}
    return (BB[n] = r);
  }
  /* Đặt một hình: tâm (cx, cy), cạnh s (mm).
     o: { sil: màu bóng, flip, clip: 'l' | 'r' (giữ nửa trái/phải, cắt đúng giữa nét hình),
          fit: 1 — nét thật của hình nằm gọn và căn giữa trong ô vuông s x s (dùng cho mọi ô; hình to nhỏ đều nhau),
          ground: 1 — như fit nhưng đáy hình đặt đúng cạnh dưới ô (dùng khi hình đứng trên vạch) } */
  function ic(n, cx, cy, s, o){
    o = o || {}; var fn = H[n];
    if (!fn) throw new Error('Thiếu hình: ' + n);
    var b = { x: 0, y: 0, w: 100, h: 100 }, k = s / 100;
    if (o.fit || o.ground || o.clip) { b = bb(n); }
    if (o.fit || o.ground) k = s / Math.max(b.w, b.h);
    var mx = b.x + b.w / 2, my = b.y + b.h / 2;
    var body = fn(kit({ sw: .5 / k, sil: o.sil }));
    if (o.clip) {
      var id = 'h' + o.clip + n + '@@', x0 = o.clip === 'l' ? b.x - 5 : mx;
      body = '<defs><clipPath id="' + id + '"><rect x="' + f(x0) + '" y="' + f(b.y - 5) + '" width="' + f(b.w / 2 + 5) + '" height="' + f(b.h + 10) + '"/></clipPath></defs><g clip-path="url(#' + id + ')">' + body + '</g>';
    }
    var ty = o.ground ? cy + s / 2 - (b.y + b.h) * k : cy - my * k;
    if (!(o.fit || o.ground)) { mx = 50; ty = cy - s / 2; }
    var tr = o.flip ? 'translate(' + f(cx + mx * k) + ',' + f(ty) + ') scale(' + f(-k) + ',' + f(k) + ')' : 'translate(' + f(cx - mx * k) + ',' + f(ty) + ') scale(' + f(k) + ')';
    return '<g class="ic' + (o.sil ? ' keep' : '') + '" transform="' + tr + '">' + body + '</g>';
  }
  /* Bề ngang thật của hình khi đặt fit trong ô s (mm) */
  function icw(n, s){ var b = bb(n); return s * b.w / Math.max(b.w, b.h); }
  /* Chiều cao thật của hình khi đặt fit trong ô s (mm) — để chấm nối bám sát nét hình, không lơ lửng trên khung */
  function ich(n, s){ var b = bb(n); return s * b.h / Math.max(b.w, b.h); }
  function tx(x, y, s, size, o){
    o = o || {};
    return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (o.a || 'middle') + '" font-family="' + (o.b ? "'Baloo 2', sans-serif" : "'Nunito', sans-serif") + '" font-weight="' + (o.w || 800) + '" font-size="' + size + '" fill="' + (o.fill || '#2b2b2b') + '"' + (o.x || '') + '>' + esc(s) + '</text>';
  }
  function rect(x, y, w, h, rx, fill, st, sw, x2){ return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + rx + '" fill="' + fill + '" stroke="' + st + '" stroke-width="' + (sw || .6) + '"' + (x2 || '') + '/>'; }
  function dot(x, y, c){ return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="1.7" fill="' + c + '" stroke="' + BR + '" stroke-width=".35"/>'; }
  function wrap(s, n){
    var out = [''], w = s.split(' ');
    w.forEach(function(x){ var L = out[out.length - 1]; if ((L + ' ' + x).trim().length > n && L) out.push(x); else out[out.length - 1] = (L ? L + ' ' : '') + x; });
    return out;
  }

  /* ---------- Khung trang chung ---------- */
  var A = { x: 10, y: 46, w: 170, h: 186 };
  function page(th, w, body){
    var c = th.color, s = '<rect width="190" height="260" fill="#fff"/>';
    s += '<rect class="keep" x="3.5" y="3.5" width="183" height="253" rx="8" fill="none" stroke="' + c.main + '" stroke-width="1.6"/>';
    s += '<rect class="keep" x="6.2" y="6.2" width="177.6" height="247.6" rx="6" fill="none" stroke="' + c.accent + '" stroke-width=".45" stroke-dasharray="2 1.6"/>';
    s += ic(th.corner[0], 20, 20, 15, { fit: 1 }) + ic(th.corner[1], 170, 20, 15, { fit: 1 });
    /* tên phiếu và câu dặn dài thì tự co chữ để không chạm hai hình ở góc (khoảng trống giữa hai hình ~126 mm) */
    s += tx(95, 21.5, w.title, f(Math.min(8.6, 126 / (w.title.length * .5))), { b: 1, fill: c.title });
    s += tx(95, 29.6, w.sub, f(Math.min(3.9, 128 / (w.sub.length * .5))), { w: 700, fill: '#444' });
    s += tx(14, 39.5, 'Bé:', 4, { a: 'start', fill: '#2b2b2b' }) + '<line x1="22" y1="40" x2="104" y2="40" stroke="#999" stroke-width=".35" stroke-dasharray=".6 1.2"/>';
    s += tx(111, 39.5, 'Lớp:', 4, { a: 'start', fill: '#2b2b2b' }) + '<line x1="121.5" y1="40" x2="176" y2="40" stroke="#999" stroke-width=".35" stroke-dasharray=".6 1.2"/>';
    s += body;
    var g = wrap('Gợi ý cho cô: ' + w.guide, 92);
    s += rect(10, 236, 170, g.length > 1 ? 15 : 10, 3, c.soft, c.main, .4);
    g.forEach(function(L, i){
      var y = 242 + i * 5.6;
      if (i === 0) s += '<text x="14" y="' + y + '" font-family="\'Nunito\', sans-serif" font-weight="700" font-size="3.4" fill="#333"><tspan class="keep" font-weight="800" fill="' + c.title + '">Gợi ý cho cô:</tspan>' + esc(L.slice(13)) + '</text>';
      else s += tx(14, y, L, 3.4, { a: 'start', w: 700, fill: '#333' });
    });
    return s;
  }

  /* ---------- Các dạng bài ---------- */
  var T = {};
  /* Đếm và khoanh số */
  T.dem = function(th, w, r){
    var c = th.color, n = w.rows.length, gap = 4, h = (A.h - gap * (n - 1)) / n, s = '';
    w.rows.forEach(function(row, i){
      var y = A.y + i * (h + gap), k = row[1], two = k > 5, per = two ? Math.ceil(k / 2) : k;
      /* ô 113 mm: chừa lề 4 mm quanh ô, khe 4 mm giữa hai hình, 3 mm giữa hai dòng */
      var sz = Math.min(two ? (h - 11) / 2 : h - 10, (105 - 4 * (per - 1)) / per, 22);
      s += rect(10, y, 113, h, 5, c.soft, c.main, .6);
      for (var j = 0; j < k; j++) {
        var ln = two && j >= per ? 1 : 0, inl = two ? (ln ? k - per : per) : k, col = ln ? j - per : j;
        var cx = 66.5 + (col - (inl - 1) / 2) * (sz + 4), cy = y + h / 2 + (two ? (ln - .5) * (sz + 3) : 0);
        s += ic(row[0], cx, cy, sz, { fit: 1 });
      }
      var opts = w.opts ? w.opts[i] : shuffle([k - 1, k, k + 1].map(function(v){ return v < 1 ? k + 2 : v; }), r);
      opts.forEach(function(v, j){
        var x = 137 + j * 16.5;
        s += '<circle cx="' + x + '" cy="' + f(y + h / 2) + '" r="7" fill="#fff" stroke="' + c.main + '" stroke-width=".8"/>' + tx(x, y + h / 2 + 2.6, v, 7.5, { b: 1, fill: c.title });
      });
    });
    return s;
  };
  /* Nối hình với bóng */
  T.bong = function(th, w, r){
    var c = th.color, n = w.items.length, h = A.h / n, p = derange(n, r), s = '', sz = Math.min(h - 10, 30);
    w.items.forEach(function(it, i){
      var y = A.y + i * h + h / 2, j = p[i];
      s += rect(13, y - h / 2 + 2, 40, h - 4, 6, c.soft, c.main, .5) + ic(it, 33, y, sz, { fit: 1 }) + dot(58, y, c.main);
      s += rect(137, y - h / 2 + 2, 40, h - 4, 6, '#fff', '#cfcfcf', .5) + ic(w.items[j], 157, y, sz, { sil: '#6f6460', fit: 1 }) + dot(132, y, c.main);
    });
    return s;
  };
  /* Mê cung */
  T.me = function(th, w, r){
    /* mê cung rộng tối đa 124 mm để hai bên còn chỗ cho hình Bắt đầu / Về đích (không chạm nền mê cung), căn giữa theo chiều dọc */
    var c = th.color, C = w.cols || 8, R = w.rows || 10, cs = Math.min(124 / C, 166 / R), x0 = 95 - C * cs / 2, y0 = A.y + 2 + (A.h - 8 - R * cs) / 2;
    var seen = {}, link = {}, st = [[0, 0]], d = '';
    function key(x, y){ return x + ',' + y; }
    seen[key(0, 0)] = 1;
    while (st.length) {
      var cur = st[st.length - 1], nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(function(v){ return [cur[0] + v[0], cur[1] + v[1]]; })
        .filter(function(v){ return v[0] >= 0 && v[1] >= 0 && v[0] < C && v[1] < R && !seen[key(v[0], v[1])]; });
      if (!nb.length) { st.pop(); continue; }
      var nx = nb[Math.floor(r() * nb.length)];
      seen[key(nx[0], nx[1])] = 1; link[key(cur[0], cur[1]) + '|' + key(nx[0], nx[1])] = link[key(nx[0], nx[1]) + '|' + key(cur[0], cur[1])] = 1; st.push(nx);
    }
    function L(ax, ay, bx, by){ d += 'M' + f(x0 + ax * cs) + ',' + f(y0 + ay * cs) + ' L' + f(x0 + bx * cs) + ',' + f(y0 + by * cs) + ' '; }
    for (var y = 0; y < R; y++) for (var x = 0; x < C; x++) {
      if (y === 0) L(x, 0, x + 1, 0);
      if (x === 0 && y !== 0) L(0, y, 0, y + 1);
      if (x === C - 1 ? y !== R - 1 : !link[key(x, y) + '|' + key(x + 1, y)]) L(x + 1, y, x + 1, y + 1);
      if (y === R - 1 || !link[key(x, y) + '|' + key(x, y + 1)]) L(x, y + 1, x + 1, y + 1);
    }
    var s = rect(x0 - 2, y0 - 2, C * cs + 4, R * cs + 4, 4, c.soft, 'none', 0, ' class="bg"');
    s += '<path d="' + d + '" fill="none" stroke="' + c.wall + '" stroke-width="1.7" stroke-linecap="round"/>';
    var ex = x0 + C * cs + 13, ey = y0 + (R - .5) * cs - 6;
    s += ic(w.from, x0 - 13, y0 + cs / 2 + 1, 18, { fit: 1 }) + tx(x0 - 13, y0 + cs / 2 + 16, 'Bắt đầu', 3.2, { fill: c.title });
    s += ic(w.to, ex, ey, 18, { fit: 1 }) + tx(ex, ey + 15, 'Về đích', 3.2, { fill: c.title });
    return s;
  };
  /* Tìm điểm khác nhau: diffs = [{ i, op: 'bo' }, { i, op: 'doi', ic }, { op: 'them', it: [...] }, { i, op: 'lat' }, { i, op: 'co', s }] */
  var BG = {
    phong: function(c){ return rect(0, 0, 170, 82, 5, '#FFF6DA', 'none', 0) + '<path d="M0,64 L170,64 L170,77 Q170,82 165,82 L5,82 Q0,82 0,77Z" fill="#F5D9B5" stroke="' + BR + '" stroke-width=".4"/>' +
      rect(76, 8, 26, 22, 2, '#CFEFFA', BR, .45) + '<path d="M89,8 L89,30 M76,19 L102,19" stroke="' + BR + '" stroke-width=".45"/>' + '<path d="M70,30 L108,30" stroke="' + BR + '" stroke-width="1.2" stroke-linecap="round"/>'; },
    rung: function(c){ return rect(0, 0, 170, 82, 5, '#EAF6FB', 'none', 0) + '<path d="M0,60 Q40,52 85,60 T170,58 L170,77 Q170,82 165,82 L5,82 Q0,82 0,77Z" fill="#F9E2B8" stroke="' + BR + '" stroke-width=".4"/>' +
      '<circle cx="150" cy="14" r="7" fill="#FFD23F" stroke="' + BR + '" stroke-width=".45"/>' + '<path d="M60,16 C56,16 55,11 59,10 C59,6 65,5 67,8 C69,5 75,6 75,10 C79,10 79,16 75,16Z" fill="#fff" stroke="' + BR + '" stroke-width=".45"/>'; }
  };
  T.khac = function(th, w){
    var c = th.color, s = '', its2 = w.items.map(function(x){ return x.slice(); }), extra = [];
    w.diffs.forEach(function(d){
      if (d.op === 'bo') its2[d.i] = null;
      else if (d.op === 'doi') its2[d.i][0] = d.ic;
      else if (d.op === 'lat') its2[d.i][4] = 1;
      else if (d.op === 'co') its2[d.i][3] = d.s;
      else if (d.op === 'them') extra.push(d.it);
    });
    function panel(y, its){
      var p = '<g transform="translate(10,' + y + ')">' + BG[w.bg](c);
      its.forEach(function(it){ if (it) p += ic(it[0], it[1], it[2], it[3], { flip: it[4] }); });
      return p + rect(0, 0, 170, 82, 5, 'none', c.main, 1) + '</g>';
    }
    s += panel(48, w.items) + panel(136, its2.concat(extra));
    s += tx(14, 228.5, 'Bé tìm được:', 4.2, { a: 'start', fill: c.title });
    for (var i = 0; i < 5; i++) s += '<circle cx="' + (52 + i * 11) + '" cy="227" r="3.8" fill="#fff" stroke="' + c.main + '" stroke-width=".7"/>';
    s += tx(176, 228.5, 'Mỗi điểm tìm được, tô một ô tròn', 3.4, { a: 'end', w: 700, fill: '#666' });
    return s;
  };
  /* Quy luật */
  T.quyluat = function(th, w, r){
    var c = th.color, n = w.rows.length, gap = 3.5, h = (A.h - gap * (n - 1)) / n, s = '';
    w.rows.forEach(function(row, i){
      /* ô 18,4 mm cách nhau 1,6 mm, hình 14 mm: chừa 2,2 mm quanh hình; hai hình đáp án cách nhau và cách viền hàng ≥ 2 mm */
      var y = A.y + i * (h + gap), cy = y + h / 2, B = Math.min(18.4, h - 6), sz = B - 4.4;
      s += rect(10, y, 170, h, 5, c.soft, c.main, .5);
      row.seq.concat(['?']).forEach(function(it, j){
        var cx = 21.5 + j * 20;
        if (it === '?') s += rect(cx - B / 2, cy - B / 2, B, B, 3, '#fff', c.main, .7, ' stroke-dasharray="1.6 1.2"') + tx(cx, cy + 3.6, '?', 10, { b: 1, fill: c.main });
        else s += rect(cx - B / 2, cy - B / 2, B, B, 3, '#fff', '#e3d6cc', .4) + ic(it, cx, cy, sz, { fit: 1 });
      });
      s += '<line x1="140" y1="' + f(y + 5) + '" x2="140" y2="' + f(y + h - 5) + '" stroke="' + c.main + '" stroke-width=".5" stroke-dasharray="1.4 1.2"/>';
      shuffle([row.ans, row.alt], r).forEach(function(it, j){ s += ic(it, 152.5 + j * 17.5, cy, sz + .4, { fit: 1 }); });
    });
    return s;
  };
  /* Phân loại: nối mỗi hình với một trong hai nhóm */
  T.phanloai = function(th, w, r){
    var c = th.color, n = w.items.length, its = shuffle(w.items, r), s = '', cw = A.w / n;
    its.forEach(function(it, i){
      var cx = A.x + cw * (i + .5);
      s += rect(cx - cw / 2 + 1.5, 50, cw - 3, 38, 6, c.soft, c.main, .5) + ic(it[0], cx, 69, Math.min(cw - 8, 30), { fit: 1 }) + dot(cx, 94, c.main);
    });
    w.targets.forEach(function(t, i){
      var cx = i ? 138 : 56, sz = Math.min(t.size, 76), cy = 212 - ich(t.ic, sz) / 2;
      s += dot(cx, cy - ich(t.ic, sz) / 2 - 5, c.main) + ic(t.ic, cx, cy, sz, { fit: 1 }) + tx(cx, 223, t.label, 5, { b: 1, fill: c.title });
    });
    return s;
  };
  /* Tô màu theo số */
  V.pics = {};
  T.tomau = function(th, w){
    var c = th.color, pic = V.pics[w.pic], s = '';
    pic.forEach(function(p){
      if (p.l) { s += '<path d="' + p.l + '" fill="none" stroke="' + BR + '" stroke-width=".6" stroke-linecap="round" stroke-linejoin="round"/>'; return; }
      s += '<path d="' + p.d + '" fill="#fff" stroke="' + BR + '" stroke-width=".7" stroke-linejoin="round"/>';
      (p.n ? [].concat(p.at || []) : []).forEach(function(q){ s += tx(q[0], q[1] + 1.5, p.n, q[2] || 4.6, { b: 1, fill: '#555' }); });
    });
    var L = w.legend, ws = L.map(function(x){ return 12 + x[2].length * 1.95; }), tot = ws.reduce(function(a, b){ return a + b; }, 0), gp = Math.min(8, (160 - tot) / (L.length - 1)), x0 = 95 - (tot + gp * (L.length - 1)) / 2;
    s += rect(10, 211, 170, 18, 5, c.soft, c.main, .5);
    L.forEach(function(x, i){
      var cx = x0 + 5; x0 += ws[i] + gp;
      s += '<circle class="keep" cx="' + f(cx) + '" cy="220" r="5" fill="' + x[1] + '" stroke="' + BR + '" stroke-width=".45"/>' +
        '<text class="keep" x="' + f(cx) + '" y="221.9" text-anchor="middle" font-family="\'Baloo 2\', sans-serif" font-weight="800" font-size="5.4" fill="#fff" stroke="' + BR + '" stroke-width=".25">' + x[0] + '</text>' +
        tx(cx + 7, 221.3, x[2], 3.5, { a: 'start', w: 800, fill: '#333' });
    });
    return s;
  };
  /* Tô nét theo đường chấm */
  function trail(kind, x0, x1, y){
    var L = x1 - x0, d = 'M' + f(x0) + ',' + f(y), i, n, q;
    if (kind === 'thang') return d + ' L' + f(x1) + ',' + f(y);
    if (kind === 'song') { n = 6; q = L / n; for (i = 0; i < n; i++) d += ' Q' + f(x0 + q * i + q / 2) + ',' + f(y + (i % 2 ? 9 : -9)) + ' ' + f(x0 + q * (i + 1)) + ',' + f(y); return d; }
    if (kind === 'rang') { n = 9; q = L / n; for (i = 1; i <= n; i++) d += ' L' + f(x0 + q * i) + ',' + f(i === n ? y : y + (i % 2 ? -7 : 7)); return d; }
    if (kind === 'cau') { n = 5; q = L / n; for (i = 0; i < n; i++) d += ' A' + f(q / 2) + ',' + f(q / 2) + ' 0 0,1 ' + f(x0 + q * (i + 1)) + ',' + f(y); return d; }
    if (kind === 'vong') { n = 7; q = L / n; for (i = 0; i < n; i++) { var a = x0 + q * i; d += ' C' + f(a + q * 1.1) + ',' + f(y) + ' ' + f(a + q * 1.15) + ',' + f(y - 12) + ' ' + f(a + q * .55) + ',' + f(y - 12) + ' C' + f(a - .05 * q) + ',' + f(y - 12) + ' ' + f(a - .05 * q) + ',' + f(y) + ' ' + f(a + q) + ',' + f(y); } return d; }
    return d;
  }
  T.tonet = function(th, w){
    var c = th.color, n = w.rows.length, gap = 3.5, h = (A.h - gap * (n - 1)) / n, s = '';
    w.rows.forEach(function(row, i){
      var y = A.y + i * (h + gap), cy = y + h / 2 + (row[1] === 'vong' ? 5 : row[1] === 'cau' ? 4 : 0);
      s += rect(10, y, 170, h, 5, c.soft, c.main, .5);
      s += ic(row[0], 23, y + h / 2, Math.min(h - 8, 20), { fit: 1 }) + ic(row[2], 167, y + h / 2, Math.min(h - 8, 20), { fit: 1 });
      s += '<path d="' + trail(row[1], 37, 153, cy) + '" fill="none" stroke="' + c.trace + '" stroke-width=".9" stroke-dasharray="1.3 1.5" stroke-linecap="round"/>';
      s += '<circle class="keep" cx="37" cy="' + f(cy) + '" r="1.8" fill="#F25C54"/>';
    });
    return s;
  };
  /* Tô chữ */
  T.tochu = function(th, w){
    var c = th.color, n = w.rows.length, gap = 3.5, h = (A.h - gap * (n - 1)) / n, s = '';
    w.rows.forEach(function(row, i){
      var y = A.y + i * (h + gap), base = y + h / 2 + 6, xs = [44, 78, 112, 146];
      s += rect(10, y, 170, h, 5, c.soft, c.main, .5) + ic(row[0], 24, y + h / 2, Math.min(h - 8, 22), { fit: 1 });
      s += '<path d="M38,' + f(base) + ' L176,' + f(base) + ' M38,' + f(base - 8) + ' L176,' + f(base - 8) + '" stroke="#bcbcbc" stroke-width=".3"/>';
      s += '<path d="M38,' + f(base - 16) + ' L176,' + f(base - 16) + '" stroke="#d6d6d6" stroke-width=".3" stroke-dasharray="1 1"/>';
      /* co chữ cho vừa ô 32 mm: ước lượng bề rộng Nunito 800 */
      var wd = 0; String(row[1]).normalize('NFC').split('').forEach(function(ch){ wd += /[mwMW]/.test(ch) ? .92 : /[ilj\.,]/.test(ch) ? .3 : /[a-zà-ỹ]/i.test(ch) ? .6 : .62; });
      var fs = f(Math.min(15, 29 / Math.max(wd, .1)));
      xs.forEach(function(x, j){
        s += j ? '<text class="keep" x="' + x + '" y="' + f(base) + '" font-family="\'Nunito\', sans-serif" font-weight="800" font-size="' + fs + '" fill="none" stroke="#8f8f8f" stroke-width=".4" stroke-dasharray=".8 .7">' + esc(row[1]) + '</text>'
          : tx(x, base, row[1], fs, { a: 'start', fill: c.title });
      });
    });
    return s;
  };
  /* Ghép nửa hình */
  T.ghepnua = function(th, w, r){
    /* mỗi nửa hình cắt đúng giữa nét thật của hình và được căn giữa trong ô 34 mm */
    var c = th.color, n = w.items.length, h = A.h / n, p = derange(n, r), sz = Math.min(h - 10, 30), s = '';
    function half(it, side, y){
      var q = icw(it, sz) / 4, cut = side === 'l' ? 33 + q : 157 - q;
      return ic(it, cut, y, sz, { fit: 1, clip: side }) + '<line x1="' + f(cut) + '" y1="' + f(y - sz / 2) + '" x2="' + f(cut) + '" y2="' + f(y + sz / 2) + '" stroke="' + c.main + '" stroke-width=".5" stroke-dasharray="1.2 1"/>';
    }
    w.items.forEach(function(it, i){
      var y = A.y + i * h + h / 2;
      s += rect(16, y - h / 2 + 2, 34, h - 4, 6, c.soft, c.main, .5) + half(it, 'l', y) + dot(57, y, c.main);
      s += rect(140, y - h / 2 + 2, 34, h - 4, 6, c.soft, c.main, .5) + half(w.items[p[i]], 'r', y) + dot(133, y, c.main);
    });
    return s;
  };
  /* To nhất – nhỏ nhất */
  T.tonho = function(th, w, r){
    var c = th.color, n = w.rows.length, gap = 4, h = (A.h - gap * (n - 1)) / n, s = '', S = [13, 19, 26, 34];
    w.rows.forEach(function(it, i){
      var y = A.y + i * (h + gap), sz = shuffle(S, r);
      s += rect(10, y, 170, h, 5, c.soft, c.main, .5) + '<path d="M16,' + f(y + h - 5) + ' L174,' + f(y + h - 5) + '" stroke="' + c.main + '" stroke-width=".4" stroke-dasharray="1.2 1.2"/>';
      /* bốn cỡ co theo chiều cao hàng; đáy hình cách vạch 2 mm, đỉnh hình to nhất cách viền trên ≥ 3 mm */
      var q = Math.min(1, (h - 10) / 34);
      sz.forEach(function(z, j){ var zz = z * q; s += ic(it, 32 + j * 42, y + h - 7 - zz / 2, zz, { ground: 1 }); });
    });
    return s;
  };
  /* Nhiều hơn – ít hơn */
  T.nhieuit = function(th, w){
    var c = th.color, n = w.rows.length, gap = 4, h = (A.h - gap * (n - 1)) / n, s = '';
    w.rows.forEach(function(row, i){
      var y = A.y + i * (h + gap);
      [row[1], row[2]].forEach(function(k, b){
        var x = b ? 98 : 10, bw = 82, bh = h - 11, cols = k > 4 ? Math.ceil(k / 2) : k, rows = k > 4 ? 2 : 1, sz = Math.min(17, (bh - 6 - 2.5 * (rows - 1)) / rows, (bw - 6 - 3 * (cols - 1)) / cols);
        s += rect(x, y, bw, bh, 5, c.soft, c.main, .5);
        for (var j = 0; j < k; j++) {
          var ln = Math.floor(j / cols), inl = ln ? k - cols : Math.min(k, cols), col = j - ln * cols;
          s += ic(row[0], x + bw / 2 + (col - (inl - 1) / 2) * (sz + 3), y + bh / 2 + (rows > 1 ? (ln - .5) * (sz + 2.5) : 0), sz, { fit: 1 });
        }
        s += rect(x + bw / 2 - 3.5, y + bh + 2.5, 7, 7, 1.5, '#fff', c.main, .7);
      });
    });
    return s;
  };

  /* ---------- Đăng ký một bộ phiếu ---------- */
  V.add = function(th){
    th.color.wall = th.color.wall || th.color.main;
    th.color.trace = th.color.trace || th.color.main;
    var tpls = th.sheets.map(function(w){
      var r = rng(th.id + '/' + w.id), body = T[w.type](th, w, r);
      return { id: th.id + '-' + w.id, name: w.name, tag: w.tag, steps: w.steps || [], pages: [page(th, w, body)] };
    });
    PSK.add({ id: th.id, name: th.name, date: th.date || th.name, group: th.group }, tpls);
  };
  V.types = T; V.ic = ic; V.rng = rng;
  PSK.ve = V;
})();
