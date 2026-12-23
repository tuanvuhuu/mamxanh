/* Tạo hình theo sự kiện: khuôn in A4 cho bé tô, cắt, dán.
   Toàn bộ hình là SVG tự vẽ, đơn vị mm. Vùng hình mỗi trang: 190 x 235 mm. */
(function(){
  var UID = 0;
  /* ---------- công cụ vẽ ---------- */
  function n(v){ return Math.round(v * 100) / 100; }
  function E(cx, cy, rx, ry){ ry = ry == null ? rx : ry; return 'M' + n(cx - rx) + ' ' + n(cy) + 'a' + rx + ' ' + ry + ' 0 1 0 ' + n(2 * rx) + ' 0a' + rx + ' ' + ry + ' 0 1 0 ' + n(-2 * rx) + ' 0z'; }
  function R(x, y, w, h, r){ r = r || 0; return 'M' + n(x + r) + ' ' + y + 'H' + n(x + w - r) + (r ? 'Q' + n(x + w) + ' ' + y + ' ' + n(x + w) + ' ' + n(y + r) : '') + 'V' + n(y + h - r) + (r ? 'Q' + n(x + w) + ' ' + n(y + h) + ' ' + n(x + w - r) + ' ' + n(y + h) : '') + 'H' + n(x + r) + (r ? 'Q' + x + ' ' + n(y + h) + ' ' + x + ' ' + n(y + h - r) : '') + 'V' + n(y + r) + (r ? 'Q' + x + ' ' + y + ' ' + n(x + r) + ' ' + y : '') + 'Z'; }
  /* viên thuốc nối 2 điểm, bề rộng w */
  function CAP(x1, y1, x2, y2, w){
    var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = -dy / L * w / 2, uy = dx / L * w / 2, r = w / 2;
    return 'M' + n(x1 + ux) + ' ' + n(y1 + uy) + 'L' + n(x2 + ux) + ' ' + n(y2 + uy) + 'A' + r + ' ' + r + ' 0 0 0 ' + n(x2 - ux) + ' ' + n(y2 - uy) + 'L' + n(x1 - ux) + ' ' + n(y1 - uy) + 'A' + r + ' ' + r + ' 0 0 0 ' + n(x1 + ux) + ' ' + n(y1 + uy) + 'Z';
  }
  function STAR(cx, cy, r, rot, k){
    k = k || 0.5; rot = rot || 0; var p = [];
    for (var i = 0; i < 10; i++) { var a = (rot - 90 + i * 36) * Math.PI / 180, rr = i % 2 ? r * k : r; p.push(n(cx + rr * Math.cos(a)) + ' ' + n(cy + rr * Math.sin(a))); }
    return 'M' + p.join('L') + 'Z';
  }
  function MOON(cx, cy, r, rot){
    return '<path transform="rotate(' + (rot || 0) + ' ' + cx + ' ' + cy + ')" d="M' + cx + ' ' + n(cy - r) + 'A' + r + ' ' + r + ' 0 1 0 ' + cx + ' ' + n(cy + r) + 'A' + n(r * 1.3) + ' ' + n(r * 1.3) + ' 0 0 1 ' + cx + ' ' + n(cy - r) + 'Z" ';
  }
  function MIR(x){ return 'matrix(-1 0 0 1 ' + (2 * x) + ' 0)'; }
  function T(x, y, s, t, o){
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" font-family="Be Vietnam Pro, Arial, sans-serif" font-weight="' + (o.w || 700) + '" fill="' + (o.f || '#555') + '" text-anchor="' + (o.a || 'middle') + '"' + (o.t ? ' transform="' + o.t + '"' : '') + (o.ls ? ' letter-spacing="' + o.ls + '"' : '') + '>' + t + '</text>';
  }
  function esc(t){ return String(t == null ? '' : t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  /* bút: màu hay tô */
  function pen(mode, school){
    var c = mode !== 'line';
    var k = {
      c: c, school: school || '',
      k: c ? '#3a2417' : '#1d1d1d',
      w: c ? 1.05 : 1.35,
      f: function(col, keep){ return c || keep ? col : '#fff'; },
      /* nét chi tiết (đường gân, râu…) */
      s: function(d, w, col, o){ return '<path d="' + d + '" fill="none" stroke="' + (c ? (col || k.k) : '#1d1d1d') + '" stroke-width="' + (w || 0.9) + '" stroke-linecap="round" stroke-linejoin="round"' + (o || '') + '/>'; },
      /* hình chi tiết có tô */
      p: function(d, col, o){ o = o || {}; return '<path d="' + d + '" fill="' + k.f(col, o.keep) + '" stroke="' + (o.ns ? 'none' : (c ? (o.sc || k.k) : '#1d1d1d')) + '" stroke-width="' + (o.w || 0.8) + '" stroke-linejoin="round"' + (o.t ? ' transform="' + o.t + '"' : '') + '/>'; }
    };
    return k;
  }

  /* Hình dán: viền cắt nét đứt chạy cách mép hình 3,5 mm.
     parts: [{d, fill, t, u:[d…] (nhóm hợp nhất, không lộ nét bên trong)}] */
  function sticker(parts, k){
    var a = '', b = '', c = '';
    parts.forEach(function(p){
      var ds = p.u || [p.d], t = p.t ? ' transform="' + p.t + '"' : '';
      ds.forEach(function(d){
        a += '<path d="' + d + '"' + t + ' fill="none" stroke="#3a3a3a" stroke-width="7.3" stroke-dasharray="2.2 1.5" stroke-linejoin="round"/>';
        b += '<path d="' + d + '"' + t + ' fill="#fff" stroke="#fff" stroke-width="6.5" stroke-linejoin="round"/>';
      });
      var sc = k.c ? (p.sc || k.k) : '#1d1d1d', sw = p.sw || k.w;
      if (p.u) {
        ds.forEach(function(d){ c += '<path d="' + d + '"' + t + ' fill="none" stroke="' + sc + '" stroke-width="' + (2 * sw) + '" stroke-linejoin="round"/>'; });
        ds.forEach(function(d){ c += '<path d="' + d + '"' + t + ' fill="' + k.f(p.fill) + '"/>'; });
      } else c += '<path d="' + p.d + '"' + t + ' fill="' + k.f(p.fill) + '" stroke="' + sc + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    });
    return a + b + c;
  }
  /* mảnh khai triển: mép là nét cắt đứt */
  function piece(d, fill, k, t){ return '<path d="' + d + '"' + (t ? ' transform="' + t + '"' : '') + ' fill="' + k.f(fill) + '" stroke="#2d2d2d" stroke-width="0.75" stroke-dasharray="2.4 1.5" stroke-linejoin="round"/>'; }
  function cutLine(d){ return '<path d="' + d + '" fill="none" stroke="#2d2d2d" stroke-width="0.75" stroke-dasharray="2.4 1.5"/>'; }
  function fold(d){ return '<path d="' + d + '" fill="none" stroke="#2d2d2d" stroke-width="0.8" stroke-dasharray="0.01 1.7" stroke-linecap="round"/>'; }
  function glue(d, tx, ty, rot){ return '<path d="' + d + '" fill="#e4e4e4" stroke="#2d2d2d" stroke-width="0.75" stroke-dasharray="2.4 1.5" stroke-linejoin="round"/>' + (tx != null ? T(tx, ty + 1.3, 3.6, 'dán', { f: '#7a7a7a', t: rot ? 'rotate(' + rot + ' ' + tx + ' ' + ty + ')' : '' }) : ''); }
  function glueIn(d, tx, ty, rot){ return '<path d="' + d + '" fill="#e4e4e4" stroke="none"/>' + (tx != null ? T(tx, ty + 1.3, 3.6, 'dán', { f: '#7a7a7a', t: rot ? 'rotate(' + rot + ' ' + tx + ' ' + ty + ')' : '' }) : ''); }
  function hole(d, id){ return '<path d="' + d + '" fill="url(#hh' + id + ')" stroke="#2d2d2d" stroke-width="0.7" stroke-dasharray="2 1.3"/>'; }
  function punch(x, y, lbl, up){
    return '<circle cx="' + x + '" cy="' + y + '" r="2.7" fill="#fff" stroke="#2d2d2d" stroke-width="0.6" stroke-dasharray="1.1 .8"/><path d="M' + (x - 1.3) + ' ' + y + 'h2.6M' + x + ' ' + (y - 1.3) + 'v2.6" stroke="#2d2d2d" stroke-width=".45"/>' +
      (lbl ? T(x, up ? y - 4.6 : y + 7.2, 2.9, lbl, { f: '#666', w: 600 }) : '');
  }
  function SC(x, y, rot){
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ')"><circle r="4.4" fill="#fff"/>' +
      '<path d="M-1.4 -0.9L3.8 1.5M-1.4 0.9L3.8 -1.5" stroke="#2d2d2d" stroke-width=".75" stroke-linecap="round"/>' +
      '<circle cx="-2.6" cy="-1.5" r="1.25" fill="#fff" stroke="#2d2d2d" stroke-width=".65"/><circle cx="-2.6" cy="1.5" r="1.25" fill="#fff" stroke="#2d2d2d" stroke-width=".65"/></g>';
  }
  function legend(){
    var y = 230, s = '<g>';
    s += '<path d="M22 ' + y + 'h14" stroke="#2d2d2d" stroke-width=".75" stroke-dasharray="2.4 1.5"/>' + SC(18, y, 0) + T(38, y + 1.3, 3.3, 'cắt', { a: 'start', w: 600 });
    s += '<path d="M58 ' + y + 'h14" stroke="#2d2d2d" stroke-width=".8" stroke-dasharray="0.01 1.7" stroke-linecap="round"/>' + T(74, y + 1.3, 3.3, 'gấp', { a: 'start', w: 600 });
    s += '<rect x="94" y="' + (y - 3) + '" width="13" height="6" rx="1" fill="#e4e4e4"/>' + T(100.5, y + 1.1, 3, 'dán', { f: '#777' }) + T(109, y + 1.3, 3.3, 'bôi hồ', { a: 'start', w: 600 });
    s += punch(136, y) + T(141, y + 1.3, 3.3, 'đục lỗ xỏ dây', { a: 'start', w: 600 });
    return s + '</g>';
  }
  function frame(inner, id){
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 235" width="100%" height="100%"><defs><pattern id="hh' + id + '" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2.6" height="2.6" fill="#fff"/><path d="M0 0v2.6" stroke="#cfcfcf" stroke-width=".55"/></pattern></defs>' + inner + '</svg>';
  }

  /* ---------- bảng màu ---------- */
  var C = {
    pk: '#f6923a', pk2: '#fbab55', pkd: '#e07a25', st: '#8a5a2b', lf: '#74b04f', lf2: '#5c9a3b',
    br: '#5a2d14', ck: '#f7a9a1', pink: '#f49ab4', cat: '#34303f', catk: '#17151d', eye: '#e3e85a',
    pur: '#7d5cc6', pur2: '#9a7ddb', yel: '#ffd35c', gh: '#f6f3ff', ghk: '#4b3f6b',
    red: '#d9362f', red2: '#ef5a4c', gold: '#f6c443', golk: '#b97f12', mai: '#ffd23f', grn: '#3f9b5a', grn2: '#62b874',
    tan: '#c99a62', rd: '#a86b3c', mz: '#efcfa5', snow: '#ffffff', blue: '#7fc4ec', mint: '#4ab1bb', cream: '#fff6e8', rose: '#f6b8c6', rose2: '#ee8aa5'
  };

  /* ---------- HALLOWEEN ---------- */
  function pumpkinMask(k, id){
    var g = '<g transform="translate(0 22)">';
    g += sticker([
      { d: 'M89 46C88 35 90 26 94.5 20Q98 17 102 20L103.5 22Q100.5 32 101.5 46Z', fill: C.st },
      { d: E(44, 106, 37, 54), fill: C.pkd }, { d: E(146, 106, 37, 54), fill: C.pkd },
      { d: E(68, 104, 40, 60), fill: C.pk }, { d: E(122, 104, 40, 60), fill: C.pk },
      { d: E(95, 102, 40, 64), fill: C.pk2 },
      { d: 'M101 41C108 27 124 23 135 29C127 41 113 45 101 41Z', fill: C.lf },
      { d: 'M89 43C83 33 70 31 61 36C67 45 79 47 89 43Z', fill: C.lf2 }
    ], k);
    g += k.s('M103 40Q118 33 131 30', 0.8) + k.s('M87 42Q76 38 65 37', 0.8);
    g += k.s('M101 22Q105 13 113 13Q119 14 117 19Q115 22 112 20', 1.0, C.lf2);
    /* gân bí phụ */
    g += k.s('M30 72Q22 106 32 140', 0.8, C.pkd === '#e07a25' ? '#c4641a' : null) + k.s('M160 72Q168 106 158 140', 0.8, '#c4641a');
    /* mắt khoét */
    [70, 120].forEach(function(x){
      g += k.p(E(x, 95, 16.5, 14.5), C.br) + hole(E(x, 95, 12.5, 10.5), id);
      g += '<circle cx="' + (x + 9) + '" cy="' + 85 + '" r="1.9" fill="#fff"/>';
    });
    g += k.s('M57 74Q66 69 76 73', 1.3, C.br) + k.s('M114 73Q124 69 133 74', 1.3, C.br);
    g += k.p('M90.5 113Q95 106.5 99.5 113Q95 116 90.5 113Z', C.br, { keep: true });
    g += k.p('M72 121Q95 149 118 121Q95 132 72 121Z', C.br);
    g += k.p('M90 127.6L90.3 132.4Q92.6 134.4 95 132.6L95 128.4Q92.4 128.3 90 127.6Z', '#fff', { keep: true, w: 0.6 });
    g += k.p('M88 138Q95 134 102 138Q95 142.5 88 138Z', C.pink, { w: 0.6 });
    g += k.p(E(50, 119, 8.5, 5.2), C.ck, { ns: k.c, w: 0.7 }) + k.p(E(140, 119, 8.5, 5.2), C.ck, { ns: k.c, w: 0.7 });
    g += punch(15, 102, 'xỏ dây') + punch(175, 102, 'xỏ dây');
    g += SC(95, 169.5, 180) + SC(70, 84.5, 0);
    g += '</g>';
    g += T(95, 214, 3.6, 'Mặt nạ rộng khoảng 18 cm, vừa mặt bé 3 đến 6 tuổi. Khoét 2 lỗ mắt, xỏ dây chun qua 2 lỗ hai bên.', { f: '#666', w: 500 });
    return g;
  }

  function catMask(k, id){
    var g = '<g transform="translate(0 20)">';
    var ear = 'M20 92Q22 56 29 33Q32 24 41 29Q63 42 84 60Z', earIn = 'M33 72Q34 54 37 42Q39 37 44 41Q57 50 68 61Z';
    g += sticker([
      { d: ear, fill: C.cat }, { d: ear, fill: C.cat, t: MIR(95) },
      { d: E(95, 110, 84, 58), fill: C.cat }
    ], k);
    g += k.p(earIn, C.pink, { ns: k.c }) + k.p(earIn, C.pink, { ns: k.c, t: MIR(95) });
    g += k.p('M146 66Q134 52 130.5 61Q129 74 146 66Z', C.pk, { w: 0.9 }) + k.p('M146 66Q158 52 161.5 61Q163 74 146 66Z', C.pk, { w: 0.9 });
    g += k.p(E(146, 66, 4.2, 4.2), C.pkd, { sc: C.catk });
    g += k.s('M135 60Q138 64 137 68M157 60Q154 64 155 68', 0.7, '#c4641a');
    /* lông trán */
    g += k.s('M88 62Q90 70 88 76M95 60V76M102 62Q100 70 102 76', 1.1, '#4a4558');
    [[68, -8], [122, 8]].forEach(function(e){
      var x = e[0], al = 'M' + (x - 15) + ' 104Q' + x + ' 87 ' + (x + 15) + ' 104Q' + x + ' 121 ' + (x - 15) + ' 104Z',
          rim = 'M' + (x - 20) + ' 104Q' + x + ' 82 ' + (x + 20) + ' 104Q' + x + ' 126 ' + (x - 20) + ' 104Z';
      var t = 'rotate(' + e[1] + ' ' + x + ' 104)';
      g += '<g transform="' + t + '">' + k.p(rim, C.eye, { sc: C.catk }) + hole(al, id) + '</g>';
    });
    g += k.p('M88.5 124Q95 120.5 101.5 124Q98.5 130.5 95 131.5Q91.5 130.5 88.5 124Z', C.pink, { sc: C.catk });
    var wh = k.c ? '#efeaf8' : '#1d1d1d';
    g += k.s('M95 131.5V135.5M83 134Q89 142 95 135.5Q101 142 107 134', 1.1, wh);
    g += k.s('M36 121L68 127M34 131.5H68M37 142L68 136', 1.0, wh);
    g += k.s('M154 121L122 127M156 131.5H122M153 142L122 136', 1.0, wh);
    g += k.p(E(60, 146, 7, 4), C.rose2, { ns: k.c, w: 0.7 }) + k.p(E(130, 146, 7, 4), C.rose2, { ns: k.c, w: 0.7 });
    g += punch(19, 110, 'xỏ dây') + punch(171, 110, 'xỏ dây');
    g += SC(95, 171.5, 180) + SC(68, 93.5, 0);
    g += '</g>';
    g += T(95, 214, 3.6, 'Mặt nạ rộng khoảng 18 cm. Khoét 2 lỗ mắt, xỏ dây chun qua 2 lỗ hai bên.', { f: '#666', w: 500 });
    return g;
  }

  /* hình quạt cho nón */
  function coneGeo(Rr, sw, maxW, maxH){
    var best = null;
    for (var a0 = 0; a0 < 360; a0++) {
      var b = bboxCone(Rr, sw, a0);
      if (b.w <= maxW && b.h <= maxH && (!best || b.h + b.w < best.h + best.w)) { best = b; best.a0 = a0; }
    }
    return best;
  }
  function conePts(Rr, sw, a0){
    var pts = [[0, 0]], i, a;
    for (i = 0; i <= 60; i++) { a = (a0 + sw * i / 60) * Math.PI / 180; pts.push([Rr * Math.cos(a), Rr * Math.sin(a)]); }
    a = a0 * Math.PI / 180; var nx = Math.cos(a - Math.PI / 2), ny = Math.sin(a - Math.PI / 2);
    pts.push([Rr * 0.06 * Math.cos(a) + 13 * nx, Rr * 0.06 * Math.sin(a) + 13 * ny], [Rr * 0.97 * Math.cos(a) + 13 * nx, Rr * 0.97 * Math.sin(a) + 13 * ny]);
    return pts;
  }
  function bboxCone(Rr, sw, a0){
    var p = conePts(Rr, sw, a0), xs = p.map(function(q){ return q[0]; }), ys = p.map(function(q){ return q[1]; });
    var x0 = Math.min.apply(0, xs), y0 = Math.min.apply(0, ys);
    return { x0: x0, y0: y0, w: Math.max.apply(0, xs) - x0, h: Math.max.apply(0, ys) - y0 };
  }
  var HAT = { R: 150, sw: 116 };
  function hatCone(k, id){
    var Rr = HAT.R, sw = HAT.sw, g = coneGeo(Rr, sw, 184, 212), a0 = g.a0;
    var ox = 95 - (g.x0 + g.w / 2), oy = 6 - g.y0;
    function P(r, deg){ var a = deg * Math.PI / 180; return [n(r * Math.cos(a)), n(r * Math.sin(a))]; }
    function arc(r, d0, d1, sweep){ var p = P(r, d1); return 'A' + r + ' ' + r + ' 0 0 ' + sweep + ' ' + p[0] + ' ' + p[1]; }
    var s = '<g transform="translate(' + n(ox) + ' ' + n(oy) + ')">';
    var a1 = a0 + sw, pa = P(Rr, a0), pb = P(Rr, a1);
    /* mép dán */
    var a = a0 * Math.PI / 180, nx = Math.cos(a - Math.PI / 2), ny = Math.sin(a - Math.PI / 2);
    var t1 = [Rr * 0.06 * Math.cos(a) + 13 * nx, Rr * 0.06 * Math.sin(a) + 13 * ny], t2 = [Rr * 0.97 * Math.cos(a) + 13 * nx, Rr * 0.97 * Math.sin(a) + 13 * ny];
    var mid = [(t1[0] + t2[0]) / 2 - 6.5 * nx, (t1[1] + t2[1]) / 2 - 6.5 * ny];
    s += glue('M0 0L' + n(t1[0]) + ' ' + n(t1[1]) + 'L' + n(t2[0]) + ' ' + n(t2[1]) + 'L' + pa[0] + ' ' + pa[1] + 'Z', n(mid[0]), n(mid[1]), a0 + (Math.cos(a) < 0 ? 180 : 0));
    var cone = 'M0 0L' + pa[0] + ' ' + pa[1] + arc(Rr, a0, a1, 1) + 'Z';
    s += piece(cone, C.pur, k);
    s += fold('M0 0L' + pa[0] + ' ' + pa[1]);
    /* dải băng mũ */
    var r1 = Rr - 30, r2 = Rr - 14, q1 = P(r1, a0 + 1.5), q2 = P(r2, a0 + 1.5), q3 = P(r2, a1 - 1.5), q4 = P(r1, a1 - 1.5);
    s += k.p('M' + q1[0] + ' ' + q1[1] + 'L' + q2[0] + ' ' + q2[1] + 'A' + r2 + ' ' + r2 + ' 0 0 1 ' + q3[0] + ' ' + q3[1] + 'L' + q4[0] + ' ' + q4[1] + 'A' + r1 + ' ' + r1 + ' 0 0 0 ' + q1[0] + ' ' + q1[1] + 'Z', C.pk);
    var am = a0 + sw / 2, bc = P((r1 + r2) / 2, am);
    s += '<g transform="translate(' + bc[0] + ' ' + bc[1] + ') rotate(' + n(am + 90) + ')">' + k.p(R(-11, -11, 22, 22, 3.5), C.yel) + k.p(R(-5.5, -5.5, 11, 11, 1.5), C.pk) + '</g>';
    /* sao trăng */
    var deco = [[0.42, 0.22, 's', 9], [0.62, 0.55, 's', 7], [0.5, 0.8, 'm', 8], [0.75, 0.3, 'm', 9], [0.78, 0.72, 's', 10], [0.28, 0.5, 's', 6], [0.6, 0.12, 's', 5.5], [0.62, 0.92, 's', 6]];
    deco.forEach(function(d, i){
      var p = P(Rr * d[0], a0 + sw * d[1]);
      if (d[2] === 's') s += k.p(STAR(p[0], p[1], d[3], i * 13, 0.48), C.yel);
      else s += MOON(p[0], p[1], d[3], i * 30 - 20) + 'fill="' + k.f(C.yel) + '" stroke="' + (k.c ? k.k : '#1d1d1d') + '" stroke-width=".8" stroke-linejoin="round"/>';
    });
    [[0.35, 0.68], [0.52, 0.38], [0.88, 0.5], [0.7, 0.84], [0.85, 0.16]].forEach(function(d){
      var p = P(Rr * d[0], a0 + sw * d[1]); s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.6" fill="' + (k.c ? '#fff3c4' : '#fff') + '" stroke="' + (k.c ? 'none' : '#1d1d1d') + '" stroke-width=".6"/>';
    });
    var sp = P(Rr + 0.2, a0 + sw * 0.35);
    s += SC(sp[0], sp[1], a0 + sw * 0.35 + 90);
    s += '</g>';
    s += T(95, 222, 3.6, 'Cuộn hình quạt thành nón, dán mép xám vào bên trong.', { f: '#666', w: 500 });
    return s;
  }
  function hatBrim(k, id){
    var ri = n(HAT.R * HAT.sw / 360), ro = 91, cx = 95, cy = 106, s = '';
    var ring = 'M' + (cx - ro) + ' ' + cy + 'a' + ro + ' ' + ro + ' 0 1 0 ' + 2 * ro + ' 0a' + ro + ' ' + ro + ' 0 1 0 ' + -2 * ro + ' 0Z';
    s += piece(ring, C.pur, k);
    /* chấm, sao nhỏ trên vành */
    for (var i = 0; i < 12; i++) {
      var a = (i * 30 + 15) * Math.PI / 180, r = (ri + ro) / 2, x = n(cx + r * Math.cos(a)), y = n(cy + r * Math.sin(a));
      if (i === 0 || i === 6) continue;
      s += i % 2 ? k.p(STAR(x, y, 6.5, i * 11, 0.48), C.yel) : '<circle cx="' + x + '" cy="' + y + '" r="3" fill="' + k.f(C.pk) + '" stroke="' + (k.c ? k.k : '#1d1d1d') + '" stroke-width=".8"/>';
    }
    s += k.s(E(cx, cy, ro - 5, ro - 5), 0.7, '#5d43a3', ' stroke-dasharray="0.01 2.2"');
    /* lõi: các tam giác dán */
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + ri + '" fill="#e4e4e4"/>';
    var N = 10;
    for (var j = 0; j < N; j++) {
      var b = j * 360 / N * Math.PI / 180;
      s += cutLine('M' + cx + ' ' + cy + 'L' + n(cx + ri * Math.cos(b)) + ' ' + n(cy + ri * Math.sin(b)));
      var bm = (j + 0.5) * 360 / N, rm = ri * 0.7, tx = n(cx + rm * Math.cos(bm * Math.PI / 180)), ty = n(cy + rm * Math.sin(bm * Math.PI / 180));
      s += T(tx, n(ty + 1.2), 3.3, 'dán', { f: '#7a7a7a', t: 'rotate(' + n(bm + 90) + ' ' + tx + ' ' + n(ty) + ')' });
    }
    s += fold(E(cx, cy, ri, ri));
    s += SC(cx, cy, -90);
    s += punch(n(cx - ri - 9), cy, 'xỏ dây', true) + punch(n(cx + ri + 9), cy, 'xỏ dây', true);
    s += SC(cx, cy + ro, 180);
    s += T(95, 214, 3.6, 'Cắt các nét đứt từ tâm, gập các tam giác lên.', { f: '#666', w: 500 });
    s += T(95, 220, 3.6, 'Lồng vành vào nón, dán các tam giác vào mặt trong nón. Xỏ dây chun qua 2 lỗ.', { f: '#666', w: 500 });
    return s;
  }

  function miniPumpkin(cx, cy, v, k){
    var s = sticker([
      { d: 'M' + (cx - 3.5) + ' ' + (cy - 20) + 'C' + (cx - 4) + ' ' + (cy - 27) + ' ' + (cx - 2) + ' ' + (cy - 32) + ' ' + (cx + 1) + ' ' + (cy - 35) + 'Q' + (cx + 3.5) + ' ' + (cy - 36.5) + ' ' + (cx + 5) + ' ' + (cy - 34) + 'Q' + (cx + 3) + ' ' + (cy - 28) + ' ' + (cx + 3.8) + ' ' + (cy - 20) + 'Z', fill: C.st },
      { d: E(cx - 17, cy + 4, 17, 24), fill: C.pkd }, { d: E(cx + 17, cy + 4, 17, 24), fill: C.pkd },
      { d: E(cx, cy + 2, 19.5, 27), fill: C.pk2 },
      { d: 'M' + (cx + 3) + ' ' + (cy - 23) + 'C' + (cx + 8) + ' ' + (cy - 32) + ' ' + (cx + 18) + ' ' + (cy - 34) + ' ' + (cx + 25) + ' ' + (cy - 30) + 'C' + (cx + 20) + ' ' + (cy - 23) + ' ' + (cx + 11) + ' ' + (cy - 20) + ' ' + (cx + 3) + ' ' + (cy - 23) + 'Z', fill: C.lf }
    ], k);
    s += k.s('M' + (cx + 5) + ' ' + (cy - 24) + 'Q' + (cx + 14) + ' ' + (cy - 28) + ' ' + (cx + 22) + ' ' + (cy - 29.5), 0.7);
    var ey = cy + 1, br = C.br;
    if (v === 1) s += k.s('M' + (cx - 12) + ' ' + ey + 'Q' + (cx - 8) + ' ' + (ey - 4.5) + ' ' + (cx - 4) + ' ' + ey, 1.4, br) + k.p(E(cx + 8, ey, 3.2, 4), br, { keep: true });
    else s += k.p(E(cx - 8, ey, 3.2, 4), br, { keep: true }) + k.p(E(cx + 8, ey, 3.2, 4), br, { keep: true });
    s += '<circle cx="' + (cx + 9) + '" cy="' + (ey - 1.6) + '" r="1.1" fill="#fff"/>' + (v !== 1 ? '<circle cx="' + (cx - 7) + '" cy="' + (ey - 1.6) + '" r="1.1" fill="#fff"/>' : '');
    var my = cy + 11;
    if (v === 2) s += k.p('M' + (cx - 6) + ' ' + my + 'Q' + cx + ' ' + (my + 10) + ' ' + (cx + 6) + ' ' + my + 'Z', br) + k.p(E(cx, my + 4.6, 2.6, 1.8), C.pink, { w: 0.5 });
    else s += k.s('M' + (cx - 6) + ' ' + my + 'Q' + cx + ' ' + (my + 6) + ' ' + (cx + 6) + ' ' + my, 1.4, br);
    s += k.p(E(cx - 13, cy + 8, 4, 2.4), C.ck, { ns: k.c, w: 0.6 }) + k.p(E(cx + 13, cy + 8, 4, 2.4), C.ck, { ns: k.c, w: 0.6 });
    s += punch(cx - 15, cy - 12) + punch(cx + 15, cy - 12);
    return s;
  }
  function miniGhost(cx, cy, v, k){
    function q(x, y){ return n(cx + x) + ' ' + n(cy + y); }
    var body = 'M' + q(-24, 26) + 'L' + q(-24, -4) + 'C' + q(-24, -22) + ' ' + q(-13, -31) + ' ' + q(0, -31) + 'C' + q(13, -31) + ' ' + q(24, -22) + ' ' + q(24, -4) + 'L' + q(24, 26) +
      'Q' + q(18, 34) + ' ' + q(12, 26) + 'Q' + q(6, 34) + ' ' + q(0, 26) + 'Q' + q(-6, 34) + ' ' + q(-12, 26) + 'Q' + q(-18, 34) + ' ' + q(-24, 26) + 'Z';
    var parts = [
      { d: E(cx - 26, cy + 6, 5.5, 8.5), t: 'rotate(28 ' + (cx - 26) + ' ' + (cy + 6) + ')', fill: C.gh, sc: C.ghk },
      { d: E(cx + 26, cy + 6, 5.5, 8.5), t: 'rotate(-28 ' + (cx + 26) + ' ' + (cy + 6) + ')', fill: C.gh, sc: C.ghk },
      { d: body, fill: C.gh, sc: C.ghk }
    ];
    if (v === 2) parts.push({ d: 'M' + q(14, -24) + 'Q' + q(6, -34) + ' ' + q(5, -28) + 'Q' + q(5, -20) + ' ' + q(14, -24) + 'Z', fill: C.pk, sw: 0.8 }, { d: 'M' + q(14, -24) + 'Q' + q(22, -34) + ' ' + q(23, -28) + 'Q' + q(23, -20) + ' ' + q(14, -24) + 'Z', fill: C.pk, sw: 0.8 });
    var s = sticker(parts, k);
    if (v === 2) s += k.p(E(cx + 14, cy - 24, 2.4, 2.4), C.pkd, { w: 0.7 });
    var dk = '#2f2745';
    if (v === 1) s += k.p(E(cx - 8, cy - 6, 3.6, 5), dk, { keep: true }) + k.p(E(cx + 8, cy - 6, 3.6, 5), dk, { keep: true }) + k.p(E(cx, cy + 7, 3.4, 4.4), dk, { keep: true });
    else {
      s += k.p(E(cx - 8, cy - 5, 3.2, 4.2), dk, { keep: true }) + k.p(E(cx + 8, cy - 5, 3.2, 4.2), dk, { keep: true });
      s += k.s('M' + q(-4, 5) + 'Q' + q(0, 9.5) + ' ' + q(4, 5), 1.3, dk);
    }
    s += '<circle cx="' + n(cx - 7) + '" cy="' + n(cy - 7) + '" r="1.1" fill="#fff"/><circle cx="' + n(cx + 9) + '" cy="' + n(cy - 7) + '" r="1.1" fill="#fff"/>';
    s += k.p(E(cx - 14, cy + 3, 4, 2.4), C.rose, { ns: k.c, w: 0.6 }) + k.p(E(cx + 14, cy + 3, 4, 2.4), C.rose, { ns: k.c, w: 0.6 });
    s += punch(cx - 12, cy - 19) + punch(cx + 12, cy - 19);
    return s;
  }
  function garland(k){
    var s = '', cells = [[47.5, 42], [142.5, 42], [47.5, 116], [142.5, 116], [47.5, 190], [142.5, 190]];
    cells.forEach(function(c, i){ s += i % 2 === (Math.floor(i / 2) % 2) ? miniPumpkin(c[0], c[1], Math.floor(i / 2), k) : miniGhost(c[0], c[1], Math.floor(i / 2), k); });
    s += SC(47.5, 72.5, 180) + SC(142.5, 149.5, 180);
    return s;
  }

  /* lồng đèn giấy: thân + quai + các mảnh trang trí */
  function lantern(k, th){
    var x0 = 6, y0 = 6, W = 166, H = 116, gw = 12, s = '';
    s += glue(R(x0 + W, y0, gw, H, 0), x0 + W + gw / 2, y0 + H / 2, 90);
    s += piece(R(x0, y0, W, H, 0), th.body, k);
    s += k.p(R(x0, y0, W, 15, 0), th.band, { ns: true }) + k.p(R(x0, y0 + H - 15, W, 15, 0), th.band, { ns: true });
    if (!k.c) s += k.s('M' + x0 + ' ' + (y0 + 15) + 'H' + (x0 + W) + 'M' + x0 + ' ' + (y0 + H - 15) + 'H' + (x0 + W), 0.9);
    for (var i = 0; i < 14; i++) {
      var dx = x0 + 6 + i * 11.8;
      s += th.dot(dx + 0.4, y0 + 7.5, k) + th.dot(dx + 0.4, y0 + H - 7.5, k);
    }
    for (var j = 0; j < 13; j++) { var x = n(x0 + 12.5 + j * 11.8); s += cutLine('M' + x + ' ' + (y0 + 15) + 'V' + (y0 + H - 15)); }
    s += fold('M' + x0 + ' ' + (y0 + H / 2) + 'H' + (x0 + W));
    s += SC(x0 + 12.5, y0 + H / 2, 90);
    s += T(95, y0 + H + 6.5, 3.4, 'Gấp đôi theo nét chấm, cắt các nét đứt từ nếp gấp. Mở ra, cuộn tròn, dán mép xám.', { f: '#666', w: 500 });
    /* quai */
    var hy = 136; s += piece(R(6, hy, 178, 15, 0), th.handle, k);
    for (var m = 0; m < 10; m++) s += th.dot(16 + m * 17.5, hy + 7.5, k, true);
    s += T(95, hy + 21, 3.4, 'Quai xách: dán 2 đầu vào miệng lồng đèn.', { f: '#666', w: 500 });
    s += th.extra(k);
    return s;
  }
  var PK_L = {
    body: C.pk, band: C.lf, handle: C.lf,
    dot: function(x, y, k, h){ return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + (h ? 2.6 : 2.2) + '" fill="' + k.f(h ? C.yel : C.pk2) + '" stroke="' + (k.c ? 'none' : '#1d1d1d') + '" stroke-width=".6"/>'; },
    extra: function(k){
      var s = '', y = 192, br = C.br;
      s += sticker([{ d: 'M24 ' + (y + 8) + 'Q30 ' + (y - 12) + ' 36 ' + (y + 8) + 'Q30 ' + (y + 12) + ' 24 ' + (y + 8) + 'Z', fill: br }], k);
      s += sticker([{ d: 'M50 ' + (y + 8) + 'Q56 ' + (y - 12) + ' 62 ' + (y + 8) + 'Q56 ' + (y + 12) + ' 50 ' + (y + 8) + 'Z', fill: br }], k);
      s += sticker([{ d: 'M78 ' + (y - 2) + 'Q103 ' + (y + 30) + ' 128 ' + (y - 2) + 'Q103 ' + (y + 10) + ' 78 ' + (y - 2) + 'Z', fill: br }], k);
      s += k.p('M97 ' + (y + 7.6) + 'L97.4 ' + (y + 12.5) + 'Q100 ' + (y + 14.5) + ' 102.5 ' + (y + 12.6) + 'L102.5 ' + (y + 8.1) + 'Q99.6 ' + (y + 8.2) + ' 97 ' + (y + 7.6) + 'Z', '#fff', { keep: true, w: 0.5 });
      s += sticker([
        { d: CAP(160, y + 14, 158, y - 10, 9), fill: C.st },
        { d: 'M161 ' + (y - 2) + 'C166 ' + (y - 14) + ' 176 ' + (y - 16) + ' 183 ' + (y - 12) + 'C178 ' + (y - 3) + ' 169 ' + (y + 1) + ' 161 ' + (y - 2) + 'Z', fill: C.lf },
        { d: 'M157 ' + (y + 2) + 'C152 ' + (y - 8) + ' 143 ' + (y - 10) + ' 137 ' + (y - 7) + 'C141 ' + (y + 1) + ' 149 ' + (y + 5) + ' 157 ' + (y + 2) + 'Z', fill: C.lf2 }
      ], k);
      s += T(95, 222, 3.4, 'Cắt mắt, miệng, cuống lá rồi dán lên lồng đèn cho thành quả bí ngô.', { f: '#666', w: 500 });
      return s;
    }
  };
  var RED_L = {
    body: C.red, band: C.gold, handle: C.gold,
    dot: function(x, y, k, h){ return '<path d="' + STAR(x, y, h ? 3.4 : 3, 0, 0.45) + '" fill="' + k.f(h ? C.red : C.red2) + '" stroke="' + (k.c ? 'none' : '#1d1d1d') + '" stroke-width=".55" stroke-linejoin="round"/>'; },
    extra: function(k){
      var s = '', y = 184;
      function tassel(cx){
        return sticker([{ u: [CAP(cx, y - 14, cx, y - 2, 6), 'M' + (cx - 10) + ' ' + (y + 2) + 'Q' + cx + ' ' + (y - 6) + ' ' + (cx + 10) + ' ' + (y + 2) + 'L' + (cx + 12) + ' ' + (y + 26) + 'H' + (cx - 12) + 'Z'], fill: C.gold }], k) +
          k.p(R(cx - 7, y - 3, 14, 5, 2), C.red, { w: 0.7 }) + k.s('M' + (cx - 7) + ' ' + (y + 8) + 'L' + (cx - 8) + ' ' + (y + 24) + 'M' + (cx - 3.5) + ' ' + (y + 7) + 'V' + (y + 24) + 'M' + cx + ' ' + (y + 6) + 'V' + (y + 24) + 'M' + (cx + 3.5) + ' ' + (y + 7) + 'V' + (y + 24) + 'M' + (cx + 7) + ' ' + (y + 8) + 'L' + (cx + 8) + ' ' + (y + 24), 0.7, C.golk);
      }
      s += tassel(26) + tassel(56);
      function mai(cx, cy){
        var p = [];
        for (var i = 0; i < 5; i++) { var a = (i * 72 - 90) * Math.PI / 180; p.push({ d: E(n(cx + 7 * Math.cos(a)), n(cy + 7 * Math.sin(a)), 6.5, 6.5), fill: C.mai }); }
        return sticker(p, k) + k.p(E(cx, cy, 3.4, 3.4), C.pk, { w: 0.7 }) + k.s('M' + cx + ' ' + (cy - 3.4) + 'V' + (cy - 7) + 'M' + (cx + 3) + ' ' + (cy - 2) + 'L' + (cx + 6) + ' ' + (cy - 4.5) + 'M' + (cx - 3) + ' ' + (cy - 2) + 'L' + (cx - 6) + ' ' + (cy - 4.5), 0.6, C.golk);
      }
      s += mai(92, y + 6) + mai(124, y + 6);
      s += sticker([{ d: E(160, y + 6, 16, 16), fill: C.gold }], k) + k.p(E(160, y + 6, 12.5, 12.5), C.red, { w: 0.7 }) + T(160, y + 9.5, 9, 'Phúc', { f: k.c ? C.gold : '#1d1d1d', w: 800 });
      s += T(95, 222, 3.4, 'Dán tua rua ở đáy lồng đèn, dán hoa mai và chữ Phúc lên thân.', { f: '#666', w: 500 });
      return s;
    }
  };

  /* thiệp gấp đôi: nửa trên là mặt sau (in ngược), nửa dưới là mặt trước */
  function foldCard(k, back, front, bg){
    var s = piece(R(5, 2, 180, 212, 4), bg, k);
    s += '<g transform="rotate(180 95 54)">' + back + '</g><g transform="translate(0 -4)">' + front + '</g>';
    s += fold('M5 108H185') + T(184, 106, 3, 'gấp', { a: 'end', f: '#777', w: 600 });
    s += SC(40, 214, 180);
    return s;
  }
  function flower5(cx, cy, r, col, k, cc){
    var s = '';
    for (var i = 0; i < 5; i++) { var a = (i * 72 - 90) * Math.PI / 180; s += k.p(E(n(cx + r * Math.cos(a)), n(cy + r * Math.sin(a)), r * 0.95, r * 0.95), col, { w: 0.7 }); }
    return s + k.p(E(cx, cy, r * 0.7, r * 0.7), cc || C.yel, { w: 0.7 });
  }
  function leaf(x, y, L, rot, k, col){ return k.p('M' + x + ' ' + y + 'Q' + (x + L / 2) + ' ' + (y - L / 3) + ' ' + (x + L) + ' ' + y + 'Q' + (x + L / 2) + ' ' + (y + L / 3) + ' ' + x + ' ' + y + 'Z', col || C.grn2, { w: 0.7, t: 'rotate(' + rot + ' ' + x + ' ' + y + ')' }); }
  function card2011(k){
    var b = '';
    b += T(95, 40, 22, '20/11', { f: k.c ? C.rose2 : '#1d1d1d', w: 800 });
    b += T(95, 56, 6, 'Mừng ngày Nhà giáo Việt Nam', { f: k.c ? '#7a3b4d' : '#1d1d1d', w: 800 });
    b += T(95, 70, 4.4, esc(k.school), { f: k.c ? '#2a7f88' : '#333', w: 700 });
    b += T(95, 88, 4, 'Lớp: …………………', { f: '#444', w: 600 });
    b += flower5(30, 30, 6, C.rose, k) + flower5(160, 30, 6, C.rose, k) + leaf(36, 40, 12, 30, k) + leaf(154, 40, 12, 150, k);
    var f = '';
    f += flower5(22, 128, 7, C.rose2, k) + flower5(168, 128, 7, C.rose2, k) + flower5(26, 206, 6, C.rose, k) + flower5(164, 206, 6, C.rose, k);
    f += leaf(30, 138, 12, 40, k) + leaf(160, 138, 12, 140, k);
    f += T(95, 131, 10, 'Con yêu cô!', { f: k.c ? '#c4486c' : '#1d1d1d', w: 800 });
    f += '<rect x="40" y="138" width="110" height="62" rx="6" fill="#fff" stroke="' + (k.c ? '#ee8aa5' : '#1d1d1d') + '" stroke-width=".9"/>';
    f += T(95, 172, 3.6, 'Bé vẽ cô ở đây', { f: '#bbb', w: 600 });
    f += T(95, 213, 4.4, 'Bé: …………………………', { f: '#333', w: 700 });
    return foldCard(k, b, f, '#fff3f5') + T(95, 222, 3.4, 'Cắt theo nét đứt, gấp đôi theo nét chấm. Bé vẽ cô và ghi tên.', { f: '#666', w: 500 });
  }
  function flower2011(k){
    var s = '', cx = 95, cy = 84, parts = [];
    for (var i = 0; i < 8; i++) parts.push({ d: E(cx, cy - 44, 19, 30), t: 'rotate(' + (i * 45 + 22.5) + ' ' + cx + ' ' + cy + ')', fill: i % 2 ? C.rose : C.rose2 });
    parts.push({ d: E(cx, cy, 33, 33), fill: C.yel });
    s += sticker(parts, k);
    s += k.s(E(cx, cy, 28, 28), 0.8, '#e0a72a', ' stroke-dasharray="0.01 2"');
    s += T(cx, cy - 6, 7.4, 'Tặng cô', { f: k.c ? '#a3324f' : '#1d1d1d', w: 800 });
    s += T(cx, cy + 6, 4, '20 tháng 11', { f: k.c ? '#a3324f' : '#1d1d1d', w: 700 });
    s += T(cx, cy + 17, 3.6, 'Bé: …………', { f: '#444', w: 600 });
    s += SC(cx, cy + 77, 180);
    /* cành */
    var y = 186;
    s += sticker([{ d: CAP(16, y, 150, y, 8), fill: C.grn }, { d: 'M70 ' + (y - 3) + 'Q86 ' + (y - 24) + ' 106 ' + (y - 20) + 'Q94 ' + (y - 4) + ' 70 ' + (y - 3) + 'Z', fill: C.grn2 }, { d: 'M112 ' + (y + 3) + 'Q128 ' + (y + 24) + ' 148 ' + (y + 20) + 'Q136 ' + (y + 4) + ' 112 ' + (y + 3) + 'Z', fill: C.grn2 }], k);
    s += k.s('M74 ' + (y - 4) + 'Q90 ' + (y - 15) + ' 102 ' + (y - 18) + 'M116 ' + (y + 4) + 'Q132 ' + (y + 15) + ' 144 ' + (y + 18), 0.7);
    s += glueIn(R(14, y - 3.2, 16, 6.4, 3), 22, y);
    s += T(95, 222, 3.4, 'Cắt bông hoa và cành lá, dán cành vào sau bông hoa.', { f: '#666', w: 500 });
    return s;
  }

  /* ---------- GIÁNG SINH ---------- */
  function reindeer(k){
    var s = '<g transform="translate(0 7)">', cx = 95, cy = 62;
    function antler(m){
      var t = m ? MIR(cx) : '';
      return { u: [CAP(84, 44, 72, 10, 8), CAP(77, 26, 58, 20, 6.5), CAP(73.5, 15, 62, 4, 6)], fill: C.tan, t: t };
    }
    var ear = E(62, 56, 13, 6.5);
    s += sticker([antler(0), antler(1),
      { d: ear, t: 'rotate(-28 62 56)', fill: C.rd }, { d: ear, t: MIR(cx) + ' rotate(-28 62 56)', fill: C.rd },
      { d: E(cx, cy + 10, 30, 31), fill: C.rd }], k);
    s += k.p(E(62, 56, 8, 3), C.mz, { ns: k.c, t: 'rotate(-28 62 56)' }) + k.p(E(62, 56, 8, 3), C.mz, { ns: k.c, t: MIR(cx) + ' rotate(-28 62 56)' });
    s += k.p(E(cx, cy + 25, 18, 13), C.mz, { ns: k.c });
    s += k.p(E(cx - 11, cy + 4, 3.2, 4), '#2b1a10', { keep: true }) + k.p(E(cx + 11, cy + 4, 3.2, 4), '#2b1a10', { keep: true });
    s += '<circle cx="' + (cx - 10) + '" cy="' + (cy + 2.5) + '" r="1.1" fill="#fff"/><circle cx="' + (cx + 12) + '" cy="' + (cy + 2.5) + '" r="1.1" fill="#fff"/>';
    s += k.p(E(cx, cy + 18, 7.5, 6), C.red, { keep: k.c }) + '<ellipse cx="' + (cx - 2.4) + '" cy="' + (cy + 16) + '" rx="2" ry="1.3" fill="#fff" opacity=".8"/>';
    s += k.s('M' + (cx - 5) + ' ' + (cy + 29) + 'Q' + cx + ' ' + (cy + 33) + ' ' + (cx + 5) + ' ' + (cy + 29), 1.2, '#4a2a14');
    s += k.p(E(cx - 21, cy + 17, 4.4, 2.6), C.ck, { ns: k.c, w: 0.6 }) + k.p(E(cx + 21, cy + 17, 4.4, 2.6), C.ck, { ns: k.c, w: 0.6 });
    s += SC(cx, cy + 44.5, 180) + '</g>';
    /* dải băng */
    for (var i = 0; i < 3; i++) {
      var y = 118 + i * 34;
      s += glue(R(171, y, 14, 26, 0), 178, y + 13);
      s += piece(R(5, y, 166, 26, 0), C.grn, k);
      s += fold('M171 ' + y + 'V' + (y + 26));
      for (var j = 0; j < 7; j++) {
        var x = 18 + j * 22.5;
        if (j % 2) s += k.p(STAR(x, y + 13, 6, 0, 0.45), C.snow, { w: 0.6 });
        else s += leaf(x - 7, y + 13, 9, -20, k, C.grn2) + leaf(x + 7, y + 13, 9, 200, k, C.grn2) + '<circle cx="' + x + '" cy="' + (y + 13) + '" r="2.4" fill="' + k.f(C.red) + '" stroke="' + (k.c ? 'none' : '#1d1d1d') + '" stroke-width=".6"/>';
      }
    }
    s += T(95, 222, 3.4, 'Nối 3 dải thành vòng vừa đầu bé, dán mặt tuần lộc ở giữa phía trước.', { f: '#666', w: 500 });
    return s;
  }
  function cardXmas(k){
    var b = '';
    b += T(95, 42, 9, 'Giáng sinh an lành', { f: k.c ? C.red : '#1d1d1d', w: 800 });
    b += T(95, 56, 4.4, esc(k.school), { f: k.c ? '#2a7f88' : '#333', w: 700 });
    b += T(95, 80, 4, 'Lớp: …………………', { f: '#444', w: 600 });
    for (var i = 0; i < 6; i++) b += k.p(STAR(32 + i * 25, 22, 3.4, 0, 0.45), C.yel, { w: 0.6 });
    var f = '', tx = 95, ty = 120;
    f += k.p('M' + tx + ' ' + ty + 'L' + (tx + 22) + ' ' + (ty + 30) + 'H' + (tx + 12) + 'L' + (tx + 32) + ' ' + (ty + 58) + 'H' + (tx + 18) + 'L' + (tx + 40) + ' ' + (ty + 86) + 'H' + (tx - 40) + 'L' + (tx - 18) + ' ' + (ty + 58) + 'H' + (tx - 32) + 'L' + (tx - 12) + ' ' + (ty + 30) + 'H' + (tx - 22) + 'Z', C.grn, { w: 1.1 });
    f += k.p(R(tx - 7, ty + 86, 14, 10, 1.5), C.st, { w: 0.9 });
    f += k.p(STAR(tx, ty - 1, 8, 0, 0.46), C.yel, { w: 0.9 });
    [[-6, 22, C.red], [8, 34, C.yel], [-14, 48, C.blue], [12, 56, C.red], [-22, 72, C.yel], [0, 70, C.blue], [24, 78, C.pk]].forEach(function(o){ f += k.p(E(tx + o[0], ty + o[1], 3.2, 3.2), o[2], { w: 0.7 }); });
    f += k.s('M' + (tx - 14) + ' ' + (ty + 28) + 'Q' + tx + ' ' + (ty + 38) + ' ' + (tx + 16) + ' ' + (ty + 28) + 'M' + (tx - 24) + ' ' + (ty + 56) + 'Q' + tx + ' ' + (ty + 68) + ' ' + (tx + 26) + ' ' + (ty + 56), 0.9, C.gold);
    [[22, 124], [168, 130], [30, 168], [160, 176], [20, 204], [170, 208], [52, 136], [140, 150]].forEach(function(p){ f += k.p(STAR(p[0], p[1], 3.2, 10, 0.45), C.blue, { w: 0.6 }); });
    f += T(150, 212, 4, 'Bé: ……………', { f: '#333', w: 700 });
    return foldCard(k, b, f, '#f1f9ff') + T(95, 222, 3.4, 'Bé tô cây thông, vẽ thêm quà. Cắt, gấp đôi theo nét chấm.', { f: '#666', w: 500 });
  }
  function ornaments(k){
    var s = '', cells = [[47.5, 40], [142.5, 40], [47.5, 113], [142.5, 113], [47.5, 184], [142.5, 184]];
    var c;
    /* quả châu */
    c = cells[0];
    s += sticker([{ d: R(c[0] - 6, c[1] - 30, 12, 9, 2), fill: C.gold }, { d: E(c[0], c[1] + 2, 26, 26), fill: C.red }], k);
    s += k.s('M' + (c[0] - 25) + ' ' + (c[1] - 4) + 'Q' + c[0] + ' ' + (c[1] + 4) + ' ' + (c[0] + 25) + ' ' + (c[1] - 4) + 'M' + (c[0] - 24) + ' ' + (c[1] + 10) + 'Q' + c[0] + ' ' + (c[1] + 18) + ' ' + (c[0] + 24) + ' ' + (c[1] + 10), 1, C.gold);
    s += k.p(STAR(c[0], c[1] + 3, 4, 0, 0.45), C.yel, { w: 0.6 }) + k.p(STAR(c[0] - 12, c[1] + 22, 3, 0, 0.45), C.yel, { w: 0.6 }) + k.p(STAR(c[0] + 12, c[1] + 22, 3, 0, 0.45), C.yel, { w: 0.6 });
    s += punch(c[0], c[1] - 26);
    /* ngôi sao */
    c = cells[1];
    s += sticker([{ d: STAR(c[0], c[1] + 2, 32, 0, 0.5), fill: C.yel, sw: k.w + 0.4 }], k);
    s += k.p(E(c[0] - 6, c[1] + 2, 2.4, 3.2), '#3a2417', { keep: true }) + k.p(E(c[0] + 6, c[1] + 2, 2.4, 3.2), '#3a2417', { keep: true }) + k.s('M' + (c[0] - 3) + ' ' + (c[1] + 9) + 'Q' + c[0] + ' ' + (c[1] + 12) + ' ' + (c[0] + 3) + ' ' + (c[1] + 9), 1.1, '#3a2417');
    s += k.p(E(c[0] - 12, c[1] + 9, 3, 2), C.ck, { ns: k.c, w: 0.5 }) + k.p(E(c[0] + 12, c[1] + 9, 3, 2), C.ck, { ns: k.c, w: 0.5 });
    s += punch(c[0], c[1] - 20);
    /* chuông */
    c = cells[2];
    s += sticker([{ d: 'M' + (c[0] - 26) + ' ' + (c[1] + 20) + 'Q' + (c[0] - 22) + ' ' + (c[1] + 12) + ' ' + (c[0] - 20) + ' ' + (c[1] - 4) + 'Q' + (c[0] - 18) + ' ' + (c[1] - 26) + ' ' + c[0] + ' ' + (c[1] - 27) + 'Q' + (c[0] + 18) + ' ' + (c[1] - 26) + ' ' + (c[0] + 20) + ' ' + (c[1] - 4) + 'Q' + (c[0] + 22) + ' ' + (c[1] + 12) + ' ' + (c[0] + 26) + ' ' + (c[1] + 20) + 'Z', fill: C.gold }, { d: E(c[0], c[1] + 24, 6, 6), fill: C.pk }, { d: R(c[0] - 28, c[1] + 17, 56, 7, 3.5), fill: C.gold }], k);
    s += leaf(c[0] - 2, c[1] - 26, 14, 200, k) + leaf(c[0] + 2, c[1] - 26, 14, -20, k) + '<circle cx="' + c[0] + '" cy="' + (c[1] - 27) + '" r="3" fill="' + k.f(C.red) + '" stroke="' + (k.c ? k.k : '#1d1d1d') + '" stroke-width=".7"/>';
    s += punch(c[0], c[1] - 14);
    /* người tuyết */
    c = cells[3];
    s += sticker([{ d: E(c[0], c[1] + 14, 20, 18), fill: C.snow }, { d: E(c[0], c[1] - 12, 14, 13), fill: C.snow }, { d: R(c[0] - 10, c[1] - 36, 20, 13, 2), fill: C.ghk }, { d: R(c[0] - 15, c[1] - 25, 30, 4, 2), fill: C.ghk }], k);
    s += k.p(R(c[0] - 15, c[1] - 2, 30, 5, 2.5), C.red, { w: 0.7 }) + k.p(R(c[0] + 5, c[1], 6, 13, 2), C.red, { w: 0.7 });
    s += k.p(E(c[0] - 5, c[1] - 14, 1.6, 2), '#222', { keep: true }) + k.p(E(c[0] + 5, c[1] - 14, 1.6, 2), '#222', { keep: true }) + k.p('M' + c[0] + ' ' + (c[1] - 11) + 'L' + (c[0] + 9) + ' ' + (c[1] - 9) + 'L' + c[0] + ' ' + (c[1] - 8) + 'Z', C.pk, { w: 0.6 });
    s += k.p(E(c[0], c[1] + 10, 1.6, 1.6), '#222', { keep: true }) + k.p(E(c[0], c[1] + 18, 1.6, 1.6), '#222', { keep: true });
    s += punch(c[0], c[1] - 30);
    /* tất */
    c = cells[4];
    s += sticker([{ d: 'M' + (c[0] - 14) + ' ' + (c[1] - 20) + 'H' + (c[0] + 8) + 'V' + (c[1] + 6) + 'Q' + (c[0] + 8) + ' ' + (c[1] + 28) + ' ' + (c[0] - 12) + ' ' + (c[1] + 28) + 'H' + (c[0] - 20) + 'Q' + (c[0] - 30) + ' ' + (c[1] + 28) + ' ' + (c[0] - 30) + ' ' + (c[1] + 20) + 'Q' + (c[0] - 30) + ' ' + (c[1] + 10) + ' ' + (c[0] - 18) + ' ' + (c[1] + 8) + 'L' + (c[0] - 14) + ' ' + (c[1] + 6) + 'Z', fill: C.red }, { d: R(c[0] - 18, c[1] - 32, 30, 13, 5), fill: C.snow }], k);
    s += k.p(STAR(c[0] - 3, c[1] + 4, 5, 0, 0.45), C.snow, { w: 0.6 }) + k.p('M' + (c[0] - 30) + ' ' + (c[1] + 20) + 'Q' + (c[0] - 30) + ' ' + (c[1] + 28) + ' ' + (c[0] - 20) + ' ' + (c[1] + 28) + 'H' + (c[0] - 14) + 'Q' + (c[0] - 20) + ' ' + (c[1] + 22) + ' ' + (c[0] - 22) + ' ' + (c[1] + 12) + 'Q' + (c[0] - 30) + ' ' + (c[1] + 14) + ' ' + (c[0] - 30) + ' ' + (c[1] + 20) + 'Z', C.snow, { w: 0.6 });
    s += punch(c[0] - 3, c[1] - 25.5);
    /* cây thông */
    c = cells[5];
    s += sticker([{ d: 'M' + c[0] + ' ' + (c[1] - 32) + 'L' + (c[0] + 16) + ' ' + (c[1] - 10) + 'H' + (c[0] + 9) + 'L' + (c[0] + 24) + ' ' + (c[1] + 12) + 'H' + (c[0] - 24) + 'L' + (c[0] - 9) + ' ' + (c[1] - 10) + 'H' + (c[0] - 16) + 'Z', fill: C.grn }, { d: R(c[0] - 5, c[1] + 11, 10, 9, 1.5), fill: C.st }], k);
    [[-6, -6, C.red], [5, 2, C.yel], [-10, 8, C.blue], [10, 8, C.red], [0, -16, C.yel]].forEach(function(o){ s += k.p(E(c[0] + o[0], c[1] + o[1], 2.4, 2.4), o[2], { w: 0.6 }); });
    s += punch(c[0], c[1] - 22);
    s += T(95, 222, 3.4, 'Cắt từng hình, xỏ dây qua lỗ để treo lên cây thông của lớp.', { f: '#666', w: 500 });
    return s;
  }

  /* ---------- TẾT ---------- */
  function lixi(k){
    var s = '', x0 = 53, x1 = 137, y0 = 46, y1 = 174, fw = 46;
    /* nắp trên */
    s += piece('M' + x0 + ' ' + y0 + 'V' + (y0 - 14) + 'Q' + x0 + ' 12 95 12Q' + x1 + ' 12 ' + x1 + ' ' + (y0 - 14) + 'V' + y0 + 'Z', C.red, k);
    s += k.p(E(95, 30, 7, 7), C.gold, { w: 0.7 }) + k.p(STAR(95, 30, 4.6, 0, 0.45), C.red, { w: 0.5 });
    /* hai cánh */
    s += piece('M' + x0 + ' ' + (y0 + 2) + 'L' + (x0 - fw) + ' ' + (y0 + 8) + 'V' + (y1 - 8) + 'L' + x0 + ' ' + (y1 - 2) + 'Z', C.red2, k);
    s += piece('M' + x1 + ' ' + (y0 + 2) + 'L' + (x1 + fw) + ' ' + (y0 + 8) + 'V' + (y1 - 8) + 'L' + x1 + ' ' + (y1 - 2) + 'Z', C.red2, k);
    s += glueIn('M' + (x0 - fw) + ' ' + (y0 + 8) + 'L' + (x0 - fw + 10) + ' ' + (y0 + 7) + 'V' + (y1 - 7) + 'L' + (x0 - fw) + ' ' + (y1 - 8) + 'Z', x0 - fw + 5, (y0 + y1) / 2, 90);
    s += glueIn('M' + (x0 - fw + 10) + ' ' + (y1 - 19) + 'H' + x0 + 'V' + (y1 - 2) + 'L' + (x0 - fw + 10) + ' ' + (y1 - 7) + 'Z', x0 - fw / 2 + 5, y1 - 12) + glueIn('M' + x1 + ' ' + (y1 - 19) + 'H' + (x1 + fw) + 'V' + (y1 - 8) + 'L' + x1 + ' ' + (y1 - 2) + 'Z', x1 + fw / 2, y1 - 12);
    for (var i = 0; i < 4; i++) { s += k.p(STAR(x0 - fw / 2 + 4, y0 + 26 + i * 25, 3.4, 0, 0.45), C.gold, { w: 0.5 }) + k.p(STAR(x1 + fw / 2, y0 + 26 + i * 25, 3.4, 0, 0.45), C.gold, { w: 0.5 }); }
    /* đáy */
    s += piece('M' + x0 + ' ' + y1 + 'L' + (x0 + 4) + ' ' + (y1 + 40) + 'H' + (x1 - 4) + 'L' + x1 + ' ' + y1 + 'Z', C.red2, k);
    s += T(95, y1 + 22, 3.4, 'gập lên, dán', { f: k.c ? '#ffe3a0' : '#777', w: 700 });
    /* mặt trước */
    s += piece(R(x0, y0, x1 - x0, y1 - y0, 0), C.red, k);
    s += '<rect x="' + (x0 + 5) + '" y="' + (y0 + 5) + '" width="' + (x1 - x0 - 10) + '" height="' + (y1 - y0 - 10) + '" rx="3" fill="none" stroke="' + (k.c ? C.gold : '#1d1d1d') + '" stroke-width="1"/>';
    s += k.s('M' + (x0 + 8) + ' ' + (y0 + 30) + 'Q' + (x0 + 30) + ' ' + (y0 + 24) + ' ' + (x0 + 46) + ' ' + (y0 + 10) + 'M' + (x0 + 26) + ' ' + (y0 + 23) + 'Q' + (x0 + 30) + ' ' + (y0 + 14) + ' ' + (x0 + 28) + ' ' + (y0 + 8), 1.4, '#6b3b1f');
    [[x0 + 18, y0 + 24], [x0 + 36, y0 + 15], [x0 + 28, y0 + 9]].forEach(function(p){
      for (var j = 0; j < 5; j++) { var a = (j * 72 - 90) * Math.PI / 180; s += k.p(E(n(p[0] + 3.2 * Math.cos(a)), n(p[1] + 3.2 * Math.sin(a)), 3, 3), C.mai, { w: 0.5 }); }
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.5" fill="' + k.f(C.pk) + '" stroke="' + (k.c ? 'none' : '#1d1d1d') + '" stroke-width=".4"/>';
    });
    s += k.p(E(95, 112, 22, 22), C.gold, { w: 0.9 }) + '<circle cx="95" cy="112" r="18" fill="none" stroke="' + (k.c ? C.red : '#1d1d1d') + '" stroke-width=".8"/>';
    s += T(95, 119, 17, 'Lộc', { f: k.c ? C.red : '#1d1d1d', w: 800 });
    s += T(95, 150, 5, 'An khang', { f: k.c ? C.gold : '#1d1d1d', w: 800 }) + T(95, 158, 5, 'Thịnh vượng', { f: k.c ? C.gold : '#1d1d1d', w: 800 });
    s += fold('M' + x0 + ' ' + y0 + 'V' + y1 + 'M' + x1 + ' ' + y0 + 'V' + y1 + 'M' + x0 + ' ' + y0 + 'H' + x1 + 'M' + x0 + ' ' + y1 + 'H' + x1);
    s += SC(x0 - fw, 100, 90);
    s += T(95, 222, 3.4, 'Gấp 2 cánh ra sau, dán chồng lên nhau. Gập đáy lên dán. Nắp trên để mở.', { f: '#666', w: 500 });
    return s;
  }

  /* ---------- danh mục ---------- */
  var EV = [
    { id: 'halloween', name: 'Halloween', date: '31/10', tpls: [
      { id: 'mat-na-bi-ngo', name: 'Mặt nạ bí ngô', tag: 'Mặt nạ', steps: ['Tô màu bí ngô', 'Cắt viền, khoét 2 lỗ mắt', 'Xỏ dây chun, đội lên'], pages: [pumpkinMask] },
      { id: 'mat-na-meo-den', name: 'Mặt nạ mèo đen', tag: 'Mặt nạ', steps: ['Tô màu mèo, nơ', 'Cắt viền, khoét 2 lỗ mắt', 'Xỏ dây chun, đội lên'], pages: [catMask] },
      { id: 'mu-phu-thuy', name: 'Mũ phù thủy', tag: '2 trang', steps: ['Tô nón và vành mũ', 'Cắt theo nét đứt', 'Cuộn nón, dán vào vành'], pages: [hatCone, hatBrim], sub: ['Thân nón', 'Vành mũ'] },
      { id: 'day-treo-bi-ngo-ma', name: 'Dây treo bí ngô và ma', tag: 'Trang trí lớp', steps: ['Tô màu 6 hình', 'Cắt rời từng hình', 'Xỏ dây qua 2 lỗ, treo lên'], pages: [garland] },
      { id: 'long-den-bi-ngo', name: 'Lồng đèn bí ngô', tag: 'Lồng đèn', steps: ['Tô màu các mảnh', 'Gấp đôi, cắt nét đứt', 'Cuộn tròn, dán quai, mặt'], pages: [function(k){ return lantern(k, PK_L); }] }
    ] },
    { id: '20-11', name: 'Ngày Nhà giáo', date: '20/11', tpls: [
      { id: 'thiep-tang-co', name: 'Thiệp gấp đôi tặng cô', tag: 'Thiệp', steps: ['Tô màu, vẽ cô', 'Cắt, gấp đôi', 'Ghi tên, tặng cô'], pages: [card2011] },
      { id: 'bong-hoa-tang-co', name: 'Bông hoa tặng cô', tag: 'Hoa giấy', steps: ['Tô màu cánh hoa', 'Cắt hoa và cành lá', 'Dán cành, tặng cô'], pages: [flower2011] }
    ] },
    { id: 'giang-sinh', name: 'Giáng sinh', date: '25/12', tpls: [
      { id: 'bang-dau-tuan-loc', name: 'Băng đội đầu tuần lộc', tag: 'Đội đầu', steps: ['Tô tuần lộc và dải', 'Cắt theo nét đứt', 'Nối dải, dán mặt, đội'], pages: [reindeer] },
      { id: 'thiep-giang-sinh', name: 'Thiệp Giáng sinh', tag: 'Thiệp', steps: ['Tô cây thông', 'Cắt, gấp đôi', 'Ghi tên, tặng bố mẹ'], pages: [cardXmas] },
      { id: 'do-treo-cay-thong', name: 'Đồ treo cây thông', tag: 'Trang trí lớp', steps: ['Tô màu 6 hình', 'Cắt rời từng hình', 'Xỏ dây, treo lên cây'], pages: [ornaments] }
    ] },
    { id: 'tet', name: 'Tết', date: 'Tết', tpls: [
      { id: 'bao-li-xi', name: 'Bao lì xì gấp', tag: 'Gấp giấy', steps: ['Tô màu bao', 'Cắt theo nét đứt', 'Gấp, dán thành bao'], pages: [lixi] },
      { id: 'long-den-do', name: 'Lồng đèn đỏ', tag: 'Lồng đèn', steps: ['Tô màu các mảnh', 'Gấp đôi, cắt nét đứt', 'Cuộn tròn, dán quai, tua'], pages: [function(k){ return lantern(k, RED_L); }] }
    ] }
  ];

  function svg(tpl, page, mode, school){
    var id = ++UID, k = pen(mode, school);
    return frame(tpl.pages[page || 0](k, id) + (tpl.noLegend ? '' : legend()), id);
  }
  function thumb(tpl){ var id = ++UID, k = pen('color'); return frame(tpl.pages[0](k, id), id); }
  /* Thêm mẫu từ file khác: THD.add('halloween', [ {id, name, tag, steps, pages, sub?, noLegend?} ]) */
  function add(evId, tpls){ var e = EV.filter(function(x){ return x.id === evId; })[0]; if (e) e.tpls = e.tpls.concat(tpls); }
  window.THD = { events: EV, svg: svg, thumb: thumb, add: add,
    lib: { n: n, E: E, R: R, CAP: CAP, STAR: STAR, MOON: MOON, MIR: MIR, T: T, esc: esc, pen: pen, sticker: sticker, piece: piece, cutLine: cutLine, fold: fold, glue: glue, glueIn: glueIn, hole: hole, punch: punch, SC: SC, flower5: flower5, leaf: leaf, miniPumpkin: miniPumpkin, miniGhost: miniGhost, foldCard: foldCard, C: C } };
})();
