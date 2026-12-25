/* 2011 — Tạo hình Ngày Nhà giáo Việt Nam 20/11: thêm 9 mẫu cho sự kiện '20-11'. */
(function(){
  var L = THD.lib, n = L.n, E = L.E, R = L.R, CAP = L.CAP, STAR = L.STAR, MIR = L.MIR, T = L.T, esc = L.esc,
      sticker = L.sticker, piece = L.piece, cutLine = L.cutLine, fold = L.fold, glue = L.glue, glueIn = L.glueIn,
      punch = L.punch, SC = L.SC, C = L.C;

  /* bảng màu riêng cho 20/11 */
  var P = {
    rose: '#f27a9b', rose2: '#e2557c', rosek: '#b8325a', pink: '#fbb6c9', blush: '#ffe3ec',
    coral: '#ff8a5c', red: '#ec5466', lav: '#b9a2e6', lav2: '#9a7ddb', sky: '#8fd3f4', sky2: '#e3f5fd',
    mint: '#bfead8', grn: '#5cb85c', grn2: '#7ccf6a', lf: '#58b45a', yel: '#ffd54f', sun: '#ffc93c', sunk: '#f2a516',
    brn: '#8d5a3b', kraft: '#e9b97f', kraft2: '#c98f52', cream: '#fff8ec', skin: '#ffe0c7', skin2: '#f9c9a6',
    hair: '#4a3020', teal: '#2a9d8f', blue: '#6fbfe6', blue2: '#4a9fd0', gold: '#f6c443', golk: '#c58b10', ink: '#3a2417'
  };
  function tc(k, c){ return k.c ? c : '#1d1d1d'; }
  function note(t, y){ return T(95, y || 222, 3.4, t, { f: '#666', w: 500 }); }
  function dot(x, y, r, col, k){ return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + r + '" fill="' + k.f(col) + '" stroke="' + (k.c ? 'none' : '#1d1d1d') + '" stroke-width=".55"/>'; }
  function g(t, s){ return '<g transform="' + t + '">' + s + '</g>'; }
  function rot(a, x, y){ return 'rotate(' + n(a) + ' ' + n(x) + ' ' + n(y) + ')'; }

  /* trái tim: đỉnh khuyết ở (cx, y), rộng w */
  function HEART(cx, y, w){
    var h = w * 0.9, a = w / 2;
    function p(dx, dy){ return n(cx + dx * a) + ' ' + n(y + dy * h); }
    return 'M' + p(0, 0.25) + 'C' + p(-0.15, -0.1) + ' ' + p(-1.02, -0.12) + ' ' + p(-1, 0.32) + 'C' + p(-0.98, 0.6) + ' ' + p(-0.42, 0.8) + ' ' + p(0, 1) +
      'C' + p(0.42, 0.8) + ' ' + p(0.98, 0.6) + ' ' + p(1, 0.32) + 'C' + p(1.02, -0.12) + ' ' + p(0.15, -0.1) + ' ' + p(0, 0.25) + 'Z';
  }
  /* hình tròn viền sóng (cánh hoa, huy chương) */
  function SCAL(cx, cy, rc, nb, r0, f){
    f = f || 0.56; r0 = r0 || 0;
    var pts = [], c = 2 * rc * Math.sin(Math.PI / nb), rb = n(c * f), i, s;
    for (i = 0; i < nb; i++) { var a = (r0 - 90 + i * 360 / nb) * Math.PI / 180; pts.push([n(cx + rc * Math.cos(a)), n(cy + rc * Math.sin(a))]); }
    s = 'M' + pts[0][0] + ' ' + pts[0][1];
    for (i = 1; i <= nb; i++) { var q = pts[i % nb]; s += 'A' + rb + ' ' + rb + ' 0 ' + (f > 0.5 ? 1 : 0) + ' 1 ' + q[0] + ' ' + q[1]; }
    return s + 'Z';
  }
  function LEAF(x, y, Ln){ return 'M' + n(x) + ' ' + n(y) + 'Q' + n(x + Ln / 2) + ' ' + n(y - Ln / 2.6) + ' ' + n(x + Ln) + ' ' + n(y) + 'Q' + n(x + Ln / 2) + ' ' + n(y + Ln / 2.6) + ' ' + n(x) + ' ' + n(y) + 'Z'; }
  /* lá có gân: dùng làm phần hình dán (part) + nét gân */
  function leafPart(x, y, Ln, a, col){ return { d: LEAF(x, y, Ln), t: rot(a, x, y), fill: col || P.lf }; }
  function leafVein(x, y, Ln, a, k){ return g(rot(a, x, y), k.s('M' + n(x + Ln * 0.12) + ' ' + n(y) + 'Q' + n(x + Ln * 0.5) + ' ' + n(y - Ln * 0.04) + ' ' + n(x + Ln * 0.82) + ' ' + n(y), 0.6, '#3d8a3f')); }

  /* ---------- các loại hoa: trả về {parts, det} ---------- */
  function rose(x, y, r, k, c1, c2){
    c1 = c1 || P.rose; c2 = c2 || P.rose2;
    var parts = [{ d: SCAL(x, y + r * 0.04, r * 0.6, 6, 0, 0.58), fill: c1 }];
    var d = '';
    d += k.p('M' + n(x - r * 0.62) + ' ' + n(y - r * 0.02) + 'Q' + n(x - r * 0.58) + ' ' + n(y + r * 0.62) + ' ' + n(x) + ' ' + n(y + r * 0.64) + 'Q' + n(x + r * 0.58) + ' ' + n(y + r * 0.62) + ' ' + n(x + r * 0.62) + ' ' + n(y - r * 0.02) +
      'Q' + n(x + r * 0.3) + ' ' + n(y + r * 0.3) + ' ' + n(x) + ' ' + n(y + r * 0.3) + 'Q' + n(x - r * 0.3) + ' ' + n(y + r * 0.3) + ' ' + n(x - r * 0.62) + ' ' + n(y - r * 0.02) + 'Z', c2, { w: 0.8 });
    d += k.p(E(x, y - r * 0.08, r * 0.46, r * 0.4), c1, { w: 0.8 });
    var sp = '';
    for (var t = 0; t <= 30; t++) { var th = t / 30 * 2.25 * Math.PI, rr = r * (0.03 + 0.125 * th / Math.PI); sp += (t ? 'L' : 'M') + n(x + rr * Math.cos(th + 2)) + ' ' + n(y - r * 0.1 + rr * 0.85 * Math.sin(th + 2)); }
    d += k.s(sp, 0.85, P.rosek);
    return { parts: parts, det: d };
  }
  function tulip(x, y, r, k, c1){
    c1 = c1 || P.coral;
    function p(dx, dy){ return n(x + dx * r) + ' ' + n(y + dy * r); }
    var head = 'M' + p(-0.62, -0.62) + 'Q' + p(-0.44, -0.44) + ' ' + p(-0.24, -0.26) + 'Q' + p(-0.16, -0.8) + ' ' + p(0, -0.9) + 'Q' + p(0.16, -0.8) + ' ' + p(0.24, -0.26) +
      'Q' + p(0.44, -0.44) + ' ' + p(0.62, -0.62) + 'C' + p(0.82, 0.1) + ' ' + p(0.56, 0.72) + ' ' + p(0, 0.72) + 'C' + p(-0.56, 0.72) + ' ' + p(-0.82, 0.1) + ' ' + p(-0.62, -0.62) + 'Z';
    var d = k.s('M' + p(-0.24, -0.26) + 'Q' + p(-0.28, 0.3) + ' ' + p(0, 0.7) + 'M' + p(0.24, -0.26) + 'Q' + p(0.28, 0.3) + ' ' + p(0, 0.7), 0.8);
    d += k.p(E(x - r * 0.38, y - r * 0.05, r * 0.08, r * 0.2), '#fff', { ns: true, keep: k.c });
    return { parts: [{ d: head, fill: c1 }], det: d };
  }
  function daisy(x, y, r, k, c1, cc){
    c1 = c1 || '#ffffff'; cc = cc || P.yel;
    var parts = [];
    for (var i = 0; i < 12; i++) parts.push({ d: E(x, y - r * 0.6, r * 0.19, r * 0.42), t: rot(i * 30, x, y), fill: c1 });
    var d = k.p(E(x, y, r * 0.36, r * 0.36), cc, { w: 0.8 });
    d += k.s(E(x, y, r * 0.22, r * 0.22), 0.6, '#e0a72a', ' stroke-dasharray="0.01 1.6"');
    return { parts: parts, det: d };
  }
  function sunflower(x, y, r, k){
    var parts = [];
    for (var i = 0; i < 16; i++) parts.push({ d: 'M' + n(x - r * 0.17) + ' ' + n(y - r * 0.4) + 'Q' + n(x - r * 0.16) + ' ' + n(y - r * 0.82) + ' ' + n(x) + ' ' + n(y - r) + 'Q' + n(x + r * 0.16) + ' ' + n(y - r * 0.82) + ' ' + n(x + r * 0.17) + ' ' + n(y - r * 0.4) + 'Z', t: rot(i * 22.5, x, y), fill: P.sun });
    var d = k.p(E(x, y, r * 0.47, r * 0.47), '#9a5b2e', { w: 0.8 });
    for (var j = 0; j < 7; j++) {
      var a = j * 360 / 7 * Math.PI / 180;
      d += '<circle cx="' + n(x + r * 0.26 * Math.cos(a)) + '" cy="' + n(y + r * 0.26 * Math.sin(a)) + '" r="' + n(r * 0.055) + '" fill="' + (k.c ? '#5e3215' : '#1d1d1d') + '"/>';
    }
    d += '<circle cx="' + x + '" cy="' + y + '" r="' + n(r * 0.055) + '" fill="' + (k.c ? '#5e3215' : '#1d1d1d') + '"/>';
    return { parts: parts, det: d };
  }
  function carnation(x, y, r, k, c1){
    c1 = c1 || P.red;
    var s = 'M' + n(x - r * 0.78) + ' ' + n(y - r * 0.05), N = 9;
    for (var i = 1; i <= N; i++) {
      var a0 = Math.PI + (i - 0.5) / N * Math.PI, a1 = Math.PI + i / N * Math.PI;
      s += 'Q' + n(x + r * 0.98 * Math.cos(a0)) + ' ' + n(y - r * 0.05 + r * 0.98 * Math.sin(a0)) + ' ' + n(x + r * 0.78 * Math.cos(a1)) + ' ' + n(y - r * 0.05 + r * 0.78 * Math.sin(a1));
    }
    s += 'Q' + n(x + r * 0.5) + ' ' + n(y + r * 0.42) + ' ' + n(x) + ' ' + n(y + r * 0.36) + 'Q' + n(x - r * 0.5) + ' ' + n(y + r * 0.42) + ' ' + n(x - r * 0.78) + ' ' + n(y - r * 0.05) + 'Z';
    var cal = 'M' + n(x - r * 0.3) + ' ' + n(y + r * 0.22) + 'L' + n(x - r * 0.16) + ' ' + n(y + r * 0.86) + 'H' + n(x + r * 0.16) + 'L' + n(x + r * 0.3) + ' ' + n(y + r * 0.22) + 'L' + n(x + r * 0.15) + ' ' + n(y + r * 0.38) + 'L' + n(x) + ' ' + n(y + r * 0.2) + 'L' + n(x - r * 0.15) + ' ' + n(y + r * 0.38) + 'Z';
    var z = '', z2 = '';
    for (var q = 0; q <= 10; q++) {
      var aa = Math.PI * (1.1 + q / 10 * 0.8), r1 = r * (q % 2 ? 0.4 : 0.54), r2 = r * (q % 2 ? 0.16 : 0.26);
      z += (q ? 'L' : 'M') + n(x + r1 * Math.cos(aa)) + ' ' + n(y + r * 0.12 + r1 * Math.sin(aa));
      if (q > 1 && q < 9) z2 += (q > 2 ? 'L' : 'M') + n(x + r2 * 1.6 * Math.cos(aa)) + ' ' + n(y + r * 0.2 + r2 * Math.sin(aa));
    }
    var d = k.s(z, 0.8, '#a92b3c');
    return { parts: [{ d: cal, fill: P.grn }, { d: s, fill: c1 }], det: d };
  }
  function blossom(x, y, r, k, c1, cc){
    c1 = c1 || P.lav; cc = cc || P.yel;
    var parts = [];
    for (var i = 0; i < 5; i++) { var a = (i * 72 - 90) * Math.PI / 180; parts.push({ d: E(n(x + r * 0.5 * Math.cos(a)), n(y + r * 0.5 * Math.sin(a)), r * 0.5, r * 0.5), fill: c1 }); }
    var d = '';
    for (var j = 0; j < 5; j++) { var b = (j * 72 - 90) * Math.PI / 180; d += k.s('M' + n(x + r * 0.32 * Math.cos(b)) + ' ' + n(y + r * 0.32 * Math.sin(b)) + 'L' + n(x + r * 0.62 * Math.cos(b)) + ' ' + n(y + r * 0.62 * Math.sin(b)), 0.6, '#7a5bb5'); }
    d += k.p(E(x, y, r * 0.28, r * 0.28), cc, { w: 0.8 });
    return { parts: parts, det: d };
  }
  var FL = { rose: rose, tulip: tulip, daisy: daisy, sun: sunflower, carn: carnation, blos: blossom };
  /* bông hoa có cành để cắt: o = {x, y, r, kind, c1, c2, len, lean, leaves:[{t, side, Ln}]} */
  function stemFlower(o, k){
    var f = FL[o.kind](o.x, o.y, o.r, k, o.c1, o.c2), x2 = o.x + (o.lean || 0), y2 = o.y + o.len, parts = [], vv = '';
    if (o.len) parts.push({ d: CAP(o.x, o.y + o.r * 0.4, x2, y2, o.sw || 4), fill: P.grn });
    (o.leaves || []).forEach(function(l){
      var lx = o.x + (x2 - o.x) * l.t, ly = o.y + o.len * l.t, a = l.side < 0 ? 200 : -20;
      parts.push(leafPart(lx, ly, l.Ln, a, P.grn2)); vv += leafVein(lx, ly, l.Ln, a, k);
    });
    return sticker(parts.concat(f.parts), k) + vv + f.det;
  }
  function flowerHead(kind, x, y, r, k, c1, c2){ var f = FL[kind](x, y, r, k, c1, c2); return sticker(f.parts, k) + f.det; }
  /* hoa nhỏ trang trí (không cắt) */
  function deco(kind, x, y, r, k, c1, c2){
    var f = FL[kind](x, y, r, k, c1, c2), s = '';
    f.parts.forEach(function(p){ s += '<path d="' + p.d + '"' + (p.t ? ' transform="' + p.t + '"' : '') + ' fill="' + k.f(p.fill) + '" stroke="' + (k.c ? k.k : '#1d1d1d') + '" stroke-width=".8" stroke-linejoin="round"/>'; });
    return s + f.det;
  }
  function decoLeaf(x, y, Ln, a, k){ return k.p(LEAF(x, y, Ln), P.grn2, { w: 0.7, t: rot(a, x, y) }) + leafVein(x, y, Ln, a, k); }
  function heartP(cx, y, w, col, k, o){ return k.p(HEART(cx, y, w), col, o || { w: 0.8 }); }
  /* mặt cười dễ thương */
  function face(cx, cy, s, k){
    var d = k.p(E(cx - 5.5 * s, cy, 1.5 * s, 1.9 * s), P.ink, { keep: true }) + k.p(E(cx + 5.5 * s, cy, 1.5 * s, 1.9 * s), P.ink, { keep: true });
    d += '<circle cx="' + n(cx - 5 * s) + '" cy="' + n(cy - 0.8 * s) + '" r="' + n(0.55 * s) + '" fill="#fff"/><circle cx="' + n(cx + 6 * s) + '" cy="' + n(cy - 0.8 * s) + '" r="' + n(0.55 * s) + '" fill="#fff"/>';
    d += k.s('M' + n(cx - 2.6 * s) + ' ' + n(cy + 3.6 * s) + 'Q' + n(cx) + ' ' + n(cy + 6 * s) + ' ' + n(cx + 2.6 * s) + ' ' + n(cy + 3.6 * s), 0.9 * Math.min(s, 1.4), P.ink);
    d += k.p(E(cx - 9 * s, cy + 3.2 * s, 2.4 * s, 1.5 * s), C.ck, { ns: k.c, w: 0.5 }) + k.p(E(cx + 9 * s, cy + 3.2 * s, 2.4 * s, 1.5 * s), C.ck, { ns: k.c, w: 0.5 });
    return d;
  }
  /* dải ruy băng tiêu đề */
  function ribbon(cx, cy, w, h, txt, k, col, col2, ts){
    var x0 = cx - w / 2, x1 = cx + w / 2, tw = h * 0.95, s = '';
    s += k.p('M' + n(x0 + 4) + ' ' + n(cy - h / 2 + 4) + 'H' + n(x0 - tw) + 'L' + n(x0 - tw + h * 0.42) + ' ' + n(cy + 2) + 'L' + n(x0 - tw) + ' ' + n(cy + h / 2 + 4) + 'H' + n(x0 + 4) + 'Z', col2, { w: 0.9 });
    s += k.p('M' + n(x1 - 4) + ' ' + n(cy - h / 2 + 4) + 'H' + n(x1 + tw) + 'L' + n(x1 + tw - h * 0.42) + ' ' + n(cy + 2) + 'L' + n(x1 + tw) + ' ' + n(cy + h / 2 + 4) + 'H' + n(x1 - 4) + 'Z', col2, { w: 0.9 });
    s += k.p('M' + n(x0) + ' ' + n(cy + h / 2) + 'L' + n(x0 + 4) + ' ' + n(cy + h / 2 + 4) + 'V' + n(cy + h / 2) + 'Z', P.rosek, { w: 0.6 }) + k.p('M' + n(x1) + ' ' + n(cy + h / 2) + 'L' + n(x1 - 4) + ' ' + n(cy + h / 2 + 4) + 'V' + n(cy + h / 2) + 'Z', P.rosek, { w: 0.6 });
    s += k.p(R(x0, cy - h / 2, w, h, 1.5), col, { w: 0.9 });
    s += T(cx, n(cy + (ts || h * 0.42) * 0.36), ts || h * 0.42, txt, { f: k.c ? '#fff' : '#1d1d1d', w: 800 });
    return s;
  }

  /* ====== 1. THƯ TẶNG CÔ ====== */
  function letter(k){
    var s = '';
    s += '<path d="' + R(4, 3, 182, 229, 7) + '" fill="' + k.f('#fff6f8') + '" stroke="' + tc(k, '#f08fae') + '" stroke-width="1.3"/>';
    s += '<path d="' + R(8.5, 7.5, 173, 220, 5) + '" fill="none" stroke="' + tc(k, '#f6b3c7') + '" stroke-width=".7" stroke-dasharray="2 1.6"/>';
    s += ribbon(95, 23, 92, 15, 'Thư gửi cô', k, P.rose2, P.rose);
    s += deco('rose', 22, 22, 10, k) + decoLeaf(28, 30, 9, 30, k) + deco('rose', 168, 22, 10, k) + decoLeaf(162, 30, 9, 150, k);
    s += T(95, 49, 7, 'Cô ơi, con yêu cô vì…', { f: tc(k, P.rosek), w: 800 });
    for (var i = 0; i < 5; i++) {
      var y = 68 + i * 17;
      s += '<path d="M20 ' + y + 'H170" stroke="' + (k.c ? '#e8a9bb' : '#8a8a8a') + '" stroke-width=".6"/>';
      s += '<path d="M20 ' + (y - 7) + 'H170" stroke="' + (k.c ? '#f3cdd8' : '#bdbdbd') + '" stroke-width=".45" stroke-dasharray="1.6 1.6"/>';
      s += heartP(14, y - 4.5, 4.4, i % 2 ? P.rose : P.sun, k, { w: 0.5 });
    }
    /* ô vẽ */
    s += T(20, 155, 4.4, 'Con vẽ tặng cô:', { a: 'start', f: tc(k, P.rosek), w: 800 });
    s += '<path d="' + R(18, 159, 98, 50, 5) + '" fill="#fff" stroke="' + tc(k, '#f08fae') + '" stroke-width=".8" stroke-dasharray="3 1.6"/>';
    /* phong bì */
    var ex = 124, ey = 154, ew = 50, eh = 36;
    s += k.p(R(ex, ey, ew, eh, 2.5), P.cream, { w: 0.9 });
    s += k.s('M' + (ex + 1) + ' ' + (ey + eh - 1) + 'L' + (ex + ew / 2) + ' ' + (ey + eh * 0.5) + 'L' + (ex + ew - 1) + ' ' + (ey + eh - 1), 0.8);
    s += k.p('M' + (ex + 1.5) + ' ' + (ey + 1) + 'L' + (ex + ew / 2) + ' ' + (ey + eh * 0.58) + 'L' + (ex + ew - 1.5) + ' ' + (ey + 1) + 'Z', P.blush, { w: 0.8 });
    s += heartP(ex + ew / 2, ey + eh * 0.42, 11, P.red, k, { w: 0.8 });
    s += k.p(R(ex + ew - 13, ey - 6, 11, 13, 1), P.sky2, { w: 0.7 }) + k.p(STAR(ex + ew - 7.5, ey + 0.5, 3.6, 0, 0.45), P.yel, { w: 0.5 });
    s += deco('blos', ex + 4, ey + eh + 4, 6, k, P.pink) + deco('daisy', ex + 18, ey + eh + 9, 6, k) + decoLeaf(ex + 26, ey + eh + 8, 8, -10, k);
    s += T(ex + ew / 2 + 6, ey + eh + 15, 3.6, '20 / 11', { f: tc(k, P.rosek), w: 800 });
    /* ký tên */
    s += T(20, 220, 4.6, 'Con của cô: ……………………………', { a: 'start', f: '#333', w: 700 });
    s += heartP(160, 213, 9, P.rose, k) + heartP(172, 216, 6, P.sun, k, { w: 0.6 });
    return s;
  }

  /* ====== 2. CON VẼ CÔ GIÁO CỦA CON ====== */
  function portrait(k){
    var s = '', x0 = 12, y0 = 22, w = 166, h = 168;
    s += k.p(R(x0, y0, w, h, 12), '#ffc6d6', { w: 1.1 });
    s += '<path d="' + R(x0 + 10, y0 + 10, w - 20, h - 20, 7) + '" fill="#fff" stroke="' + tc(k, P.rose2) + '" stroke-width="1"/>';
    /* chấm và tim trên khung */
    for (var i = 0; i < 9; i++) {
      var xx = x0 + 22 + i * 15.3;
      s += (i % 2 ? dot(xx, y0 + h - 5, 1.7, P.rose2, k) : heartP(xx, y0 + h - 7.6, 5, '#fff', k, { w: 0.5 }));
    }
    for (var j = 0; j < 8; j++) {
      var yy = y0 + 34 + j * 15.5;
      s += (j % 2 ? dot(x0 + 5, yy, 1.7, P.rose2, k) + dot(x0 + w - 5, yy, 1.7, P.rose2, k) : heartP(x0 + 5, yy - 2.6, 5, '#fff', k, { w: 0.5 }) + heartP(x0 + w - 5, yy - 2.6, 5, '#fff', k, { w: 0.5 }));
    }
    /* gợi ý khuôn mặt mờ */
    var gc = k.c ? '#ead7dd' : '#d6d6d6';
    s += '<path d="' + E(95, 92, 27, 32) + '" fill="none" stroke="' + gc + '" stroke-width=".7" stroke-dasharray="1.6 2"/>';
    s += '<path d="M48 172Q50 132 95 128Q140 132 142 172" fill="none" stroke="' + gc + '" stroke-width=".7" stroke-dasharray="1.6 2"/>';
    s += T(95, 166, 3.6, 'Bé vẽ cô giáo ở đây nhé!', { f: k.c ? '#d9a5b4' : '#b5b5b5', w: 600 });
    /* góc hoa */
    s += decoLeaf(28, 42, 13, 55, k) + decoLeaf(14, 50, 11, 100, k) + deco('rose', 20, 34, 14, k) + deco('blos', 34, 52, 6.5, k, P.lav);
    s += decoLeaf(162, 42, 13, 125, k) + decoLeaf(176, 50, 11, 80, k) + deco('rose', 170, 34, 14, k, P.sun, P.sunk) + deco('blos', 156, 52, 6.5, k, P.pink);
    s += decoLeaf(32, 172, 14, -40, k) + decoLeaf(36, 186, 12, 10, k) + deco('daisy', 22, 180, 13, k);
    s += decoLeaf(158, 172, 14, 220, k) + decoLeaf(154, 186, 12, 170, k) + deco('sun', 168, 180, 13, k);
    s += ribbon(95, 18, 96, 16, 'Cô giáo của con', k, P.rose2, P.rose, 7);
    s += T(16, 206, 4.8, 'Cô của con tên là: ………………………………', { a: 'start', f: '#333', w: 700 });
    s += T(16, 220, 4.8, 'Con thích nhất khi cô: ……………………………', { a: 'start', f: '#333', w: 700 });
    s += heartP(176, 208, 9, P.rose, k) + heartP(168, 218, 6, P.sun, k, { w: 0.6 });
    return s;
  }

  /* ====== 3. BÓ HOA GIẤY ====== */
  function bouquetFlowers(k){
    var s = '', cols = [32, 95, 158];
    var L1 = [
      { kind: 'rose', c1: P.rose, c2: P.rose2 }, { kind: 'tulip', c1: P.coral }, { kind: 'daisy' },
      { kind: 'sun' }, { kind: 'carn', c1: P.red }, { kind: 'blos', c1: P.lav }
    ];
    L1.forEach(function(f, i){
      var x = cols[i % 3], y = i < 3 ? 30 : 127, r = f.kind === 'blos' ? 22 : 21;
      s += stemFlower({ x: x, y: y, r: r, kind: f.kind, c1: f.c1, c2: f.c2, len: i < 3 ? 64 : 74, lean: i % 2 ? 3 : -3,
        leaves: [{ t: 0.48, side: i % 2 ? -1 : 1, Ln: 16 }, { t: 0.76, side: i % 2 ? 1 : -1, Ln: 13 }] }, k);
    });
    s += SC(29, 97.5, 180) + SC(161, 204.5, 180);
    s += note('Tô màu, cắt rời 6 bông hoa. Cắm hoa vào túi giấy gói ở trang 2.', 222);
    return s;
  }
  function bouquetWrap(k, id){
    var s = '', top = 22, bot = 158, xl = 16, xr = 174, bl = 74, br = 116, N = 9, sw = (xr - xl) / N;
    var d = 'M' + xl + ' ' + top;
    for (var i = 0; i < N; i++) d += 'A' + n(sw / 2) + ' ' + n(sw / 2) + ' 0 0 1 ' + n(xl + (i + 1) * sw) + ' ' + top;
    d += 'L' + br + ' ' + bot + 'Q95 ' + (bot + 5) + ' ' + bl + ' ' + bot + 'Z';
    /* mép dán hai bên và đáy */
    function tab(x1, y1, x2, y2, side){
      var dx = x2 - x1, dy = y2 - y1, Lg = Math.hypot(dx, dy), nx = -dy / Lg * 9 * side, ny = dx / Lg * 9 * side, ux = dx / Lg * 6, uy = dy / Lg * 6;
      var p = 'M' + x1 + ' ' + y1 + 'L' + n(x1 + nx + ux) + ' ' + n(y1 + ny + uy) + 'L' + n(x2 + nx - ux) + ' ' + n(y2 + ny - uy) + 'L' + x2 + ' ' + y2 + 'Z';
      var mx = (x1 + x2) / 2 + nx / 2, my = (y1 + y2) / 2 + ny / 2;
      return glue(p, n(mx), n(my), n(Math.atan2(dy, dx) * 180 / Math.PI + (side > 0 ? 0 : 180)));
    }
    var sl = [n(xl + (bl - xl) * 0.06), n(top + (bot - top) * 0.06)], sr = [n(xr + (br - xr) * 0.06), n(top + (bot - top) * 0.06)];
    s += tab(sl[0], sl[1], bl, bot, 1) + tab(sr[0], sr[1], br, bot, -1);
    s += glue('M' + bl + ' ' + bot + 'L' + (bl + 6) + ' ' + (bot + 11) + 'H' + (br - 6) + 'L' + br + ' ' + bot + 'Q95 ' + (bot + 5) + ' ' + bl + ' ' + bot + 'Z', 95, bot + 6.5);
    s += piece(d, '#e7dcff', k);
    /* hoạ tiết tim chấm trong giấy gói */
    var pat = '';
    for (var r = 0; r < 8; r++) for (var c = 0; c < 10; c++) {
      var px = 14 + c * 18 + (r % 2 ? 9 : 0), py = 34 + r * 17;
      pat += (r + c) % 2 ? heartP(px, py - 2.6, 6, P.pink, k, { w: 0.55 }) : dot(px, py, 1.8, '#fff', k);
    }
    s += '<clipPath id="wr' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#wr' + id + ')">' + pat + '</g>';
    s += k.s('M58 34Q70 100 86 152M132 34Q120 100 104 152', 0.7, '#a58be0');
    s += fold('M' + sl[0] + ' ' + sl[1] + 'L' + bl + ' ' + bot + 'M' + sr[0] + ' ' + sr[1] + 'L' + br + ' ' + bot + 'M' + bl + ' ' + bot + 'Q95 ' + (bot + 5) + ' ' + br + ' ' + bot);
    s += SC(xl - 3, top - 4, 0);
    /* nơ */
    var bx = 46, by = 190;
    s += sticker([
      { d: 'M' + bx + ' ' + by + 'L' + (bx - 15) + ' ' + (by + 20) + 'L' + (bx - 9) + ' ' + (by + 19) + 'L' + (bx - 6) + ' ' + (by + 24) + 'L' + (bx + 2) + ' ' + (by + 3) + 'Z', fill: P.rose2 },
      { d: 'M' + bx + ' ' + by + 'L' + (bx + 15) + ' ' + (by + 20) + 'L' + (bx + 9) + ' ' + (by + 19) + 'L' + (bx + 6) + ' ' + (by + 24) + 'L' + (bx - 2) + ' ' + (by + 3) + 'Z', fill: P.rose2 },
      { d: 'M' + bx + ' ' + by + 'C' + (bx - 10) + ' ' + (by - 16) + ' ' + (bx - 30) + ' ' + (by - 14) + ' ' + (bx - 28) + ' ' + by + 'C' + (bx - 27) + ' ' + (by + 12) + ' ' + (bx - 10) + ' ' + (by + 8) + ' ' + bx + ' ' + by + 'Z', fill: P.rose },
      { d: 'M' + bx + ' ' + by + 'C' + (bx + 10) + ' ' + (by - 16) + ' ' + (bx + 30) + ' ' + (by - 14) + ' ' + (bx + 28) + ' ' + by + 'C' + (bx + 27) + ' ' + (by + 12) + ' ' + (bx + 10) + ' ' + (by + 8) + ' ' + bx + ' ' + by + 'Z', fill: P.rose },
      { d: E(bx, by, 6, 6.5), fill: P.rose2 }
    ], k);
    s += k.s('M' + (bx - 7) + ' ' + (by - 2) + 'Q' + (bx - 16) + ' ' + (by - 6) + ' ' + (bx - 22) + ' ' + (by - 2) + 'M' + (bx + 7) + ' ' + (by - 2) + 'Q' + (bx + 16) + ' ' + (by - 6) + ' ' + (bx + 22) + ' ' + (by - 2), 0.8, P.rosek);
    /* thẻ tim */
    var hx = 146, hy = 166, hw = 54;
    s += sticker([{ d: HEART(hx, hy, hw), fill: P.red }], k);
    s += '<path d="' + HEART(hx, hy + 5.5, hw - 13) + '" fill="none" stroke="' + (k.c ? '#fff' : '#1d1d1d') + '" stroke-width=".7" stroke-dasharray="1.4 1.2"/>';
    s += T(hx, hy + 24, 6.6, 'Tặng cô', { f: k.c ? '#fff' : '#1d1d1d', w: 800 }) + T(hx, hy + 33, 5, '20/11', { f: k.c ? '#fff3c4' : '#1d1d1d', w: 800 });
    s += note('Gập mép xám ra sau, dán lên tờ bìa thành túi. Cắm hoa vào, dán nơ và thẻ tim.', 222);
    return s;
  }

  /* ====== 4. LẴNG HOA GẤP CÓ QUAI ====== */
  function basket(k, id){
    var s = '', cx = 95, cy = 66, a = 25, h = 32, bump = 5;
    var x0 = cx - a, x1 = cx + a, y0 = cy - a, y1 = cy + a, tw = 9;
    function sc(n0, dir){ /* n0 bướu, mỗi bướu 2*bump; dir: 'r','d','l','u' */
      var t = '';
      for (var i = 0; i < n0; i++) {
        var dx = dir === 'r' ? 2 * bump : dir === 'l' ? -2 * bump : 0, dy = dir === 'd' ? 2 * bump : dir === 'u' ? -2 * bump : 0;
        t += 'a' + bump + ' ' + bump + ' 0 0 1 ' + dx + ' ' + dy;
      }
      return t;
    }
    var ty = y0 - h, by = y1 + h, lx = x0 - h, rx = x1 + h;
    var d = 'M' + x0 + ' ' + y0 + 'L' + (x0 - tw) + ' ' + (y0 - 4) + 'L' + (x0 - tw) + ' ' + (ty + 4) + 'L' + x0 + ' ' + ty + sc(5, 'r') +
      'L' + (x1 + tw) + ' ' + (ty + 4) + 'L' + (x1 + tw) + ' ' + (y0 - 4) + 'L' + x1 + ' ' + y0 + 'L' + rx + ' ' + y0 + sc(5, 'd') + 'L' + x1 + ' ' + y1 +
      'L' + (x1 + tw) + ' ' + (y1 + 4) + 'L' + (x1 + tw) + ' ' + (by - 4) + 'L' + x1 + ' ' + by + sc(5, 'l') +
      'L' + (x0 - tw) + ' ' + (by - 4) + 'L' + (x0 - tw) + ' ' + (y1 + 4) + 'L' + x0 + ' ' + y1 + 'L' + lx + ' ' + y1 + sc(5, 'u') + 'Z';
    s += piece(d, P.kraft, k);
    /* đan mây trên 4 thành */
    var wv = '';
    for (var r = 0; r < 3; r++) {
      var yy = ty + 10 + r * 9;
      wv += k.s('M' + (x0 + 1) + ' ' + (yy + 4.5) + 'H' + (x1 - 1), 0.6, P.kraft2);
      for (var c = 0; c < 5; c++) { var xx = x0 + 5 + c * 10 + (r % 2 ? 5 : 0); if (xx < x1 - 1) wv += k.s('M' + xx + ' ' + (yy - 3.6) + 'V' + (yy + 3.6), 0.6, P.kraft2) + k.s('M' + (xx - 3.5) + ' ' + yy + 'Q' + xx + ' ' + (yy - 2.6) + ' ' + (xx + 3.5) + ' ' + yy, 0.6, P.kraft2); }
    }
    var band = k.p(R(x0, ty, 2 * a, 5, 0), P.rose, { w: 0.6 });
    [0, 90, 180, 270].forEach(function(an){ s += g(rot(an, cx, cy), wv + band); });
    /* đáy giỏ */
    s += k.p(R(x0 + 4, y0 + 4, 2 * a - 8, 2 * a - 8, 5), '#f4d3a8', { w: 0.6 });
    s += deco('blos', cx, cy, 12, k, P.pink) + T(cx, cy + 18, 3.2, 'đáy giỏ', { f: k.c ? '#a8743c' : '#999', w: 600 });
    /* thẻ "Tặng cô" ở mặt trước */
    s += k.p(R(cx - 15, ty + 12, 30, 12, 3), '#fff', { w: 0.7 }) + T(cx, ty + 20, 4.6, 'Tặng cô', { f: tc(k, P.rosek), w: 800 });
    /* mép dán */
    function tabG(xa, xb, ya, yb, xt){ return glueIn('M' + xa + ' ' + (ya) + 'L' + xb + ' ' + (ya + (ya < yb ? 4 : -4)) + 'L' + xb + ' ' + (yb + (ya < yb ? -4 : 4)) + 'L' + xa + ' ' + yb + 'Z', xt, (ya + yb) / 2, 90); }
    s += tabG(x0, x0 - tw, ty, y0, x0 - tw / 2) + tabG(x1, x1 + tw, ty, y0, x1 + tw / 2) + tabG(x0, x0 - tw, y1, by, x0 - tw / 2) + tabG(x1, x1 + tw, y1, by, x1 + tw / 2);
    s += cutLine(d);
    s += fold('M' + x0 + ' ' + y0 + 'H' + x1 + 'V' + y1 + 'H' + x0 + 'Z' + 'M' + x0 + ' ' + ty + 'V' + y0 + 'M' + x1 + ' ' + ty + 'V' + y0 + 'M' + x0 + ' ' + y1 + 'V' + by + 'M' + x1 + ' ' + y1 + 'V' + by);
    s += SC(lx - 1, cy, 90);
    /* hai bông tulip cao hai bên */
    s += stemFlower({ x: 17, y: 26, r: 11, kind: 'tulip', c1: P.rose, len: 92, sw: 3.6, leaves: [{ t: 0.55, side: -1, Ln: 12 }, { t: 0.78, side: 1, Ln: 10 }] }, k);
    s += stemFlower({ x: 173, y: 26, r: 11, kind: 'tulip', c1: P.coral, len: 92, sw: 3.6, leaves: [{ t: 0.55, side: 1, Ln: 12 }, { t: 0.78, side: -1, Ln: 10 }] }, k);
    /* quai */
    var qy = 140;
    s += piece(R(8, qy, 174, 13, 6.5), P.rose, k);
    s += glueIn(R(9, qy + 1, 14, 11, 5.5), 16, qy + 6.5) + glueIn(R(167, qy + 1, 14, 11, 5.5), 174, qy + 6.5);
    for (var m = 0; m < 9; m++) s += m % 2 ? dot(36 + m * 15, qy + 6.5, 1.8, '#fff', k) : heartP(36 + m * 15, qy + 3.5, 6, '#fff', k, { w: 0.5 });
    s += T(95, qy - 3, 3.2, 'quai giỏ', { f: '#888', w: 600 });
    /* hoa cắm giỏ */
    var row = [['rose', P.rose, P.rose2], ['daisy'], ['sun'], ['carn', P.red], ['blos', P.lav]];
    row.forEach(function(f, i){
      var x = 23 + i * 36;
      s += stemFlower({ x: x, y: 172, r: 13, kind: f[0], c1: f[1], c2: f[2], len: 32, sw: 3.4, leaves: [{ t: 0.62, side: i % 2 ? -1 : 1, Ln: 9 }] }, k);
    });
    s += note('Gấp 4 thành giỏ theo nét chấm, dán mép xám vào trong. Dán quai, cắm hoa vào giỏ.', 221);
    return s;
  }

  /* ====== 5. HUY CHƯƠNG ====== */
  function medals(k){
    var s = '', cx = 95, cy = 70;
    function tail(m){
      var t = m ? MIR(cx) : '';
      return { d: 'M' + (cx - 14) + ' ' + (cy + 16) + 'L' + (cx - 38) + ' ' + (cy + 58) + 'L' + (cx - 29) + ' ' + (cy + 53) + 'L' + (cx - 23) + ' ' + (cy + 63) + 'L' + (cx + 2) + ' ' + (cy + 24) + 'Z', fill: m ? P.blue2 : P.blue, t: t };
    }
    s += sticker([tail(0), tail(1), { d: SCAL(cx, cy, 41, 22, 0, 0.56), fill: P.gold }], k);
    s += k.p(E(cx, cy, 36, 36), P.cream, { w: 0.9 }) + '<path d="' + E(cx, cy, 32, 32) + '" fill="none" stroke="' + tc(k, P.golk) + '" stroke-width=".7" stroke-dasharray="0.01 1.8" stroke-linecap="round"/>';
    /* nhành nguyệt quế */
    for (var i = 0; i < 6; i++) {
      var a1 = (118 + i * 13) * Math.PI / 180, a2 = (62 - i * 13) * Math.PI / 180;
      s += k.p(E(n(cx + 28 * Math.cos(a1)), n(cy + 28 * Math.sin(a1)), 2, 3.8), P.grn2, { w: 0.55, t: rot(118 + i * 13, cx + 28 * Math.cos(a1), cy + 28 * Math.sin(a1)) });
      s += k.p(E(n(cx + 28 * Math.cos(a2)), n(cy + 28 * Math.sin(a2)), 2, 3.8), P.grn2, { w: 0.55, t: rot(62 - i * 13, cx + 28 * Math.cos(a2), cy + 28 * Math.sin(a2)) });
    }
    s += k.p(STAR(cx, cy - 22, 7.5, 0, 0.47), P.sun, { w: 0.8 });
    s += T(cx, cy - 6, 6.2, 'CÔ GIÁO', { f: tc(k, P.rosek), w: 800 });
    s += T(cx, cy + 5, 7.6, 'TUYỆT VỜI', { f: tc(k, '#d4415f'), w: 900 });
    s += T(cx, cy + 15.5, 7, 'NHẤT', { f: tc(k, P.rosek), w: 900 });
    s += heartP(cx, cy + 20, 7, P.red, k, { w: 0.6 });
    s += punch(cx - 21, cy - 31) + punch(cx + 21, cy - 31);
    s += SC(cx - 54.5, cy, 90);
    /* huy chương nhỏ: tim */
    var hx = 50, hy = 146;
    s += sticker([{ d: HEART(hx, hy, 62), fill: P.rose }], k);
    s += k.p(HEART(hx, hy + 7, 46), P.blush, { w: 0.7 });
    s += T(hx, hy + 24, 6.4, 'Con yêu', { f: tc(k, P.rosek), w: 900 }) + T(hx, hy + 33, 6.4, 'cô!', { f: tc(k, P.rosek), w: 900 });
    s += punch(hx, hy + 9);
    /* huy chương nhỏ: hoa */
    var fx = 140, fy = 176, pr = [];
    for (var j = 0; j < 8; j++) pr.push({ d: E(fx, fy - 21, 9.5, 13), t: rot(j * 45, fx, fy), fill: j % 2 ? P.sun : P.yel });
    s += sticker(pr, k);
    s += k.p(E(fx, fy, 19, 19), '#fff', { w: 0.9 });
    s += T(fx, fy - 5, 5.6, 'Cô hiền', { f: tc(k, '#c46a00'), w: 900 }) + T(fx, fy + 3.5, 5.6, 'nhất', { f: tc(k, '#c46a00'), w: 900 });
    s += face(fx, fy + 9.5, 0.55, k);
    s += punch(fx, fy - 26);
    s += note('Cắt huy chương, đục lỗ, xỏ dây ruy băng để bé đeo tặng cô.', 222);
    return s;
  }

  /* ====== 6. THIỆP POP-UP ====== */
  function popup(k){
    var s = '', X0 = 5, Y0 = 4, W = 180, H = 124, fy = Y0 + H / 2;
    s += piece(R(X0, Y0, W, H, 4), '#fff0f5', k);
    s += '<path d="M' + X0 + ' ' + fy + 'H' + (X0 + W) + 'V' + (Y0 + H - 4) + 'Q' + (X0 + W) + ' ' + (Y0 + H) + ' ' + (X0 + W - 4) + ' ' + (Y0 + H) + 'H' + (X0 + 4) + 'Q' + X0 + ' ' + (Y0 + H) + ' ' + X0 + ' ' + (Y0 + H - 4) + 'Z" fill="' + k.f('#e9f7e1') + '"/>';
    /* dây cờ */
    s += k.s('M10 10Q95 24 180 10', 0.8);
    for (var i = 0; i < 11; i++) {
      var t = (i + 0.5) / 11, bx = 10 + 170 * t, by = 10 + 2 * t * (1 - t) * 14 * 2 / 2 * 2;
      by = (1 - t) * (1 - t) * 10 + 2 * t * (1 - t) * 24 + t * t * 10;
      s += k.p('M' + n(bx - 5) + ' ' + n(by - 0.5) + 'L' + n(bx + 5) + ' ' + n(by - 0.5) + 'L' + n(bx) + ' ' + n(by + 8) + 'Z', [P.rose, P.sun, P.blue, P.grn2][i % 4], { w: 0.6 });
    }
    s += T(95, 37, 9, 'Con yêu cô!', { f: tc(k, P.rosek), w: 900 });
    /* ô bật */
    var tabs = [[70, 120, 24], [22, 48, 14], [142, 168, 14]];
    tabs.forEach(function(tb){
      var a = tb[0], b = tb[1], dd = tb[2];
      s += '<path d="' + R(a, fy - dd, b - a, 2 * dd, 0) + '" fill="#fff"/>';
      s += glueIn(R(a + 3, fy + 3, b - a - 6, dd - 6, 1.5), (a + b) / 2, fy + dd / 2);
      s += cutLine('M' + a + ' ' + (fy - dd) + 'V' + (fy + dd) + 'M' + b + ' ' + (fy - dd) + 'V' + (fy + dd));
      s += fold('M' + a + ' ' + (fy - dd) + 'H' + b + 'M' + a + ' ' + (fy + dd) + 'H' + b);
    });
    s += fold('M' + X0 + ' ' + fy + 'H' + (X0 + W));
    /* trang trí tường và sàn */
    s += heartP(59, 48, 8, P.rose, k, { w: 0.6 }) + heartP(131, 48, 8, P.rose, k, { w: 0.6 }) + k.p(STAR(60, 61, 2.8, 0, 0.45), P.sun, { w: 0.5 }) + k.p(STAR(130, 61, 2.8, 0, 0.45), P.sun, { w: 0.5 });
    s += k.p('M16 38q0-4 4-4q1-4 6-3q3-3 7 0q4 0 4 4q2 3-1 4h-18q-3-1-2-1Z', '#fff', { w: 0.6 });
    s += k.p('M152 38q0-4 4-4q1-4 6-3q3-3 7 0q4 0 4 4q2 3-1 4h-18q-3-1-2-1Z', '#fff', { w: 0.6 });
    var gy = Y0 + H - 12;
    s += k.p('M' + X0 + ' ' + (gy + 3) + 'Q30 ' + (gy - 4) + ' 60 ' + (gy + 1) + 'T120 ' + (gy + 1) + 'T185 ' + (gy - 1) + 'V' + (Y0 + H - 4) + 'Q185 ' + (Y0 + H) + ' 181 ' + (Y0 + H) + 'H9Q5 ' + (Y0 + H) + ' 5 ' + (Y0 + H - 4) + 'Z', P.grn2, { ns: k.c, w: 0.7 });
    [16, 58, 98, 136, 176].forEach(function(x, i){ s += deco(['blos', 'daisy', 'blos', 'daisy', 'blos'][i], x, gy + 4, 4.5, k, [P.pink, null, P.lav, null, P.sun][i]); });
    s += T(95, fy + 38, 5.4, 'Chúc cô luôn vui, khỏe!', { f: tc(k, '#2a8a4a'), w: 800 });
    s += SC(150, Y0 + H, 180);
    /* hình dán lên ô bật */
    var hx = 95, hy = 138, hw = 62;
    s += sticker([{ d: HEART(hx, hy, hw), fill: P.red }], k);
    s += deco('rose', hx - 14, hy + 12, 7, k, P.pink, P.rose) + deco('daisy', hx + 14, hy + 12, 6.5, k);
    s += T(hx, hy + 29, 8, 'Tặng cô', { f: k.c ? '#fff' : '#1d1d1d', w: 900 }) + T(hx, hy + 38.5, 5.4, '20 - 11', { f: k.c ? '#fff3c4' : '#1d1d1d', w: 800 });
    s += stemFlower({ x: 32, y: 158, r: 17, kind: 'rose', c1: P.sun, c2: P.sunk, len: 28, sw: 4, leaves: [{ t: 0.92, side: -1, Ln: 11 }, { t: 0.92, side: 1, Ln: 11 }] }, k);
    s += stemFlower({ x: 158, y: 158, r: 17, kind: 'tulip', c1: P.lav, len: 28, sw: 4, leaves: [{ t: 0.8, side: -1, Ln: 12 }, { t: 0.8, side: 1, Ln: 12 }] }, k);
    s += note('Gấp đôi thiệp, cắt các nét đứt ngắn, mở ra và ấn 3 ô bật vào trong.', 214);
    s += note('Dán tim vào ô giữa, 2 bông hoa vào 2 ô bên. Dán thiệp vào tờ bìa gấp đôi.', 221);
    return s;
  }

  /* ====== 7. KẸP SÁCH ====== */
  function bookmarks(k, id){
    var s = '', W = 40, y0 = 5, y1 = 202;
    function shape(x){ return 'M' + x + ' ' + (y0 + 9) + 'Q' + x + ' ' + y0 + ' ' + (x + 9) + ' ' + y0 + 'H' + (x + W - 9) + 'Q' + (x + W) + ' ' + y0 + ' ' + (x + W) + ' ' + (y0 + 9) + 'V' + y1 + 'L' + (x + W / 2) + ' ' + (y1 - 9) + 'L' + x + ' ' + y1 + 'Z'; }
    var bgs = ['#ffe3ec', '#e3f5fd', '#e3f7ec', '#efe8ff'];
    for (var i = 0; i < 4; i++) {
      var x = 7.5 + i * 45, cx = x + W / 2, d = shape(x), c = '';
      s += piece(d, bgs[i], k);
      if (i === 0) {
        c += T(cx, 32, 7, 'Cảm ơn', { f: tc(k, P.rosek), w: 900 }) + T(cx, 42, 7, 'cô!', { f: tc(k, P.rosek), w: 900 });
        c += heartP(cx - 8, 56, 9, P.rose, k) + heartP(cx + 9, 66, 7, P.red, k) + heartP(cx - 5, 80, 6, P.pink, k, { w: 0.6 });
        c += k.s('M' + (cx - 10) + ' 196Q' + (cx - 12) + ' 160 ' + (cx - 8) + ' 132M' + cx + ' 194V112M' + (cx + 10) + ' 196Q' + (cx + 12) + ' 166 ' + (cx + 8) + ' 142', 1.4, '#3d8a3f');
        c += decoLeaf(cx, 170, 12, -50, k) + decoLeaf(cx, 176, 12, 230, k);
        c += deco('tulip', cx - 8, 128, 8, k, P.rose) + deco('tulip', cx, 108, 9, k, P.sun) + deco('tulip', cx + 8, 138, 8, k, P.lav);
        c += deco('blos', cx + 11, 92, 5, k, P.sky);
      } else if (i === 1) {
        for (var rr = 0; rr < 12; rr++) c += k.p(E(cx, 34, 2.2, 3.8), P.sun, { w: 0.55, t: rot(rr * 30, cx, 48.5) });
        c += k.p(E(cx, 48.5, 10.5, 10.5), P.yel, { w: 0.9 }) + face(cx, 47.5, 0.55, k);
        var rc = [P.red, P.sun, P.grn2, P.blue];
        rc.forEach(function(col, j){ var r0 = 14 - j * 3; c += '<path d="M' + n(cx - r0) + ' 104A' + r0 + ' ' + r0 + ' 0 0 1 ' + n(cx + r0) + ' 104" fill="none" stroke="' + (k.c ? col : '#1d1d1d') + '" stroke-width="' + (k.c ? 3.2 : 0.7) + '"/>'; });
        if (!k.c) c += '<path d="M' + (cx - 15.6) + ' 104A15.6 15.6 0 0 1 ' + (cx + 15.6) + ' 104M' + (cx - 3.4) + ' 104A3.4 3.4 0 0 1 ' + (cx + 3.4) + ' 104" fill="none" stroke="#1d1d1d" stroke-width=".7"/>';
        c += k.p('M' + (cx - 17) + ' 106q-2-5 2-6q2-4 6-2q3 3 0 5q1 3-3 3Z', '#fff', { w: 0.6 }) + k.p('M' + (cx + 17) + ' 106q2-5-2-6q-2-4-6-2q-3 3 0 5q-1 3 3 3Z', '#fff', { w: 0.6 });
        c += T(cx, 132, 6.6, 'Cô là', { f: tc(k, '#1b6f99'), w: 900 }) + T(cx, 142, 6.6, 'mặt trời', { f: tc(k, '#1b6f99'), w: 900 }) + T(cx, 152, 6.6, 'của con', { f: tc(k, '#1b6f99'), w: 900 });
        c += k.p(STAR(cx - 11, 170, 3.6, 0, 0.45), P.sun, { w: 0.5 }) + k.p(STAR(cx + 10, 176, 3, 0, 0.45), P.sun, { w: 0.5 }) + k.p(STAR(cx - 3, 184, 2.6, 0, 0.45), P.sun, { w: 0.5 });
      } else if (i === 2) {
        c += T(cx, 32, 7, 'Con yêu', { f: tc(k, '#23845a'), w: 900 }) + T(cx, 42, 7, 'cô!', { f: tc(k, '#23845a'), w: 900 });
        var bl = [[cx - 8, 60, P.red], [cx + 9, 72, P.sun], [cx - 4, 92, P.rose]];
        bl.forEach(function(b){ c += k.s('M' + b[0] + ' ' + (b[1] + 6) + 'Q' + (b[0] + 3) + ' ' + (b[1] + 18) + ' ' + cx + ' 126', 0.6); });
        bl.forEach(function(b){ c += heartP(b[0], b[1] - 4, 12, b[2], k) + '<ellipse cx="' + (b[0] - 3) + '" cy="' + (b[1] - 1) + '" rx="1.3" ry="2" fill="#fff" opacity="' + (k.c ? .8 : 0) + '"/>'; });
        /* chồng sách + táo */
        c += k.p(R(cx - 15, 174, 30, 9, 1.5), P.blue, { w: 0.8 }) + k.p(R(cx - 13, 165, 27, 9, 1.5), P.rose, { w: 0.8 }) + k.p(R(cx - 16, 156, 29, 9, 1.5), P.sun, { w: 0.8 });
        c += k.s('M' + (cx + 11) + ' 176v5M' + (cx + 10) + ' 167v5M' + (cx - 13) + ' 158v5', 0.6, '#fff');
        c += k.p('M' + cx + ' 142c-4-3-11-2-11 5c0 6 5 9 7 9c2 0 2-1 4-1s2 1 4 1c2 0 7-3 7-9c0-7-7-8-11-5Z', P.red, { w: 0.8 }) + k.s('M' + cx + ' 142q0-4 2-6', 0.8) + decoLeaf(cx + 1, 139, 8, -30, k);
      } else {
        c += T(cx, 30, 5.6, 'Mừng ngày', { f: tc(k, '#6b4bb3'), w: 800 }) + T(cx, 39, 5.6, 'Nhà giáo', { f: tc(k, '#6b4bb3'), w: 800 });
        c += decoLeaf(cx - 2, 86, 14, 200, k) + decoLeaf(cx + 2, 86, 14, -20, k) + decoLeaf(cx, 100, 13, 120, k) + decoLeaf(cx, 100, 13, 60, k);
        c += deco('rose', cx, 72, 13, k) + deco('daisy', cx - 9, 98, 9, k) + deco('blos', cx + 10, 98, 8, k, P.sun);
        c += k.p('M' + (cx - 12) + ' 108L' + (cx - 4) + ' 140H' + (cx + 4) + 'L' + (cx + 12) + ' 108Z', P.lav, { w: 0.8 });
        c += heartP(cx, 116, 9, P.rose2, k, { w: 0.6 });
        c += T(cx, 166, 11, '20/11', { f: tc(k, P.rose2), w: 900 });
        c += heartP(cx - 10, 176, 5, P.rose, k, { w: 0.5 }) + heartP(cx, 179, 5, P.sun, k, { w: 0.5 }) + heartP(cx + 10, 176, 5, P.lav, k, { w: 0.5 });
      }
      s += '<clipPath id="bm' + id + '_' + i + '"><path d="' + d + '"/></clipPath><g clip-path="url(#bm' + id + '_' + i + ')">' + c + '</g>';
      s += punch(cx, 14);
    }
    s += SC(7.5, 120, 90);
    s += note('Cắt 4 kẹp sách, đục lỗ ở đầu, buộc một sợi len màu làm tua.', 215);
    s += note('Tặng cô kẹp vào trang sách cô yêu thích.', 221);
    return s;
  }

  /* ====== 8. VƯƠNG MIỆN HOA ====== */
  function crown(k){
    var s = '';
    var band = 'M8 84Q95 104 182 84V98Q95 120 8 98Z';
    var parts = [{ d: band, fill: P.rose }];
    var lv = [[70, 78, 22, 200], [120, 78, 22, -20], [40, 86, 16, 210], [150, 86, 16, -30], [86, 52, 18, 240], [104, 52, 18, -60]];
    var vv = '';
    lv.forEach(function(l){ parts.push(leafPart(l[0], l[1], l[2], l[3], P.grn2)); vv += leafVein(l[0], l[1], l[2], l[3], k); });
    var fls = [
      FL.blos(24, 80, 13, k, P.lav), FL.blos(166, 80, 13, k, P.sky),
      FL.sun(56, 70, 19, k), FL.daisy(134, 70, 19, k),
      FL.rose(95, 56, 30, k)
    ];
    fls.forEach(function(f){ parts = parts.concat(f.parts); });
    s += sticker(parts, k) + vv;
    fls.forEach(function(f){ s += f.det; });
    s += T(95, 105, 5.4, 'Cô giáo xinh nhất', { f: k.c ? '#fff' : '#1d1d1d', w: 900 });
    [[26, 94], [164, 94]].forEach(function(p){ s += heartP(p[0], p[1] - 3, 6, '#fff', k, { w: 0.5 }); });
    s += glueIn('M8 85.4Q12 86.4 18 87.6V101.6Q12 100.3 8 99.2Z', 13, 93, 90) + glueIn('M182 85.4Q178 86.4 172 87.6V101.6Q178 100.3 182 99.2Z', 177, 93, 90);
    s += SC(95, 117.5, 180);
    /* 3 dải */
    for (var i = 0; i < 3; i++) {
      var y = 126 + i * 28, hgt = 21;
      s += glue(R(171, y, 14, hgt, 0), 178, y + hgt / 2, 90);
      s += piece(R(5, y, 166, hgt, 0), [P.pink, P.mint, P.sky2][i], k);
      s += fold('M171 ' + y + 'V' + (y + hgt));
      for (var j = 0; j < 8; j++) {
        var x = 16 + j * 20.5, cy = y + hgt / 2;
        if (j % 2) s += heartP(x, cy - 4.5, 9, [P.rose, P.sun, P.lav][i], k, { w: 0.6 });
        else s += deco(['blos', 'daisy', 'blos'][i], x, cy, 6, k, [P.sun, null, P.rose][i]);
      }
    }
    s += note('Cắt vương miện và 3 dải. Nối các dải thành vòng vừa đầu, dán vương miện ở giữa.', 220);
    return s;
  }

  /* ====== 9. TRANG TÔ MÀU: BÉ TẶNG HOA CÔ ====== */
  function scene(k){
    var s = '';
    s += '<path d="' + R(4, 4, 182, 226, 8) + '" fill="' + k.f('#fffaf3') + '" stroke="' + tc(k, '#e9a3b8') + '" stroke-width="1.2"/>';
    /* sàn */
    s += k.p('M4.6 190H185.4V222Q185.4 229.4 178 229.4H12Q4.6 229.4 4.6 222Z', '#f6e2c4', { w: 0.9 });
    for (var f = 0; f < 6; f++) s += k.s('M' + (20 + f * 30) + ' 190L' + (14 + f * 32) + ' 229', 0.6, '#d9b98d');
    /* bảng */
    s += k.p(R(12, 12, 98, 62, 4), '#b07a4a', { w: 1 }) + k.p(R(17, 17, 88, 52, 2), '#2f6b4f', { w: 0.9 });
    var ch = k.c ? '#ffffff' : '#1d1d1d';
    s += T(61, 44, 17, '20/11', { f: ch, w: 900 });
    s += T(61, 56, 4.3, 'Mừng ngày Nhà giáo Việt Nam', { f: k.c ? '#fff3c4' : '#1d1d1d', w: 700 });
    s += k.p(STAR(26, 26, 3.6, 0, 0.45), P.sun, { w: 0.5 }) + k.p(STAR(96, 27, 3, 10, 0.45), P.sun, { w: 0.5 }) + heartP(95, 58, 6, P.pink, k, { w: 0.5 });
    s += k.p(R(30, 74, 14, 3, 1), '#fff', { w: 0.6 });
    /* cửa sổ */
    s += k.p(R(124, 12, 54, 40, 4), '#ffffff', { w: 1 }) + k.p(R(128, 16, 46, 32, 2), P.sky2, { w: 0.8 });
    s += k.p(E(163, 27, 6, 6), P.sun, { w: 0.7 });
    s += k.p('M134 40q0-4 4-4q1-4 6-3q3-3 7 0q4 0 4 4q2 3-1 4h-18q-3-1-2-1Z', '#fff', { w: 0.6 });
    s += k.s('M151 16V48M128 32H174', 1);
    /* dây cờ trên tường giữa */
    /* trái tim bay */
    s += heartP(92, 84, 9, P.rose, k) + heartP(104, 96, 6, P.red, k, { w: 0.6 }) + heartP(82, 98, 5, P.pink, k, { w: 0.6 });
    /* chậu cây */
    s += decoLeaf(170, 166, 16, -100, k) + decoLeaf(170, 170, 15, -60, k) + decoLeaf(170, 170, 15, -130, k);
    s += k.p('M160 174H180L177 194H163Z', P.coral, { w: 0.9 }) + k.p(R(158, 171, 24, 5, 1.5), '#e46d43', { w: 0.8 });

    /* ---- cô giáo (áo dài) ---- */
    var tx = 132;
    s += k.p('M' + (tx - 18) + ' 76Q' + (tx - 20) + ' 50 ' + tx + ' 50Q' + (tx + 20) + ' 50 ' + (tx + 18) + ' 76L' + (tx + 20) + ' 118Q' + tx + ' 124 ' + (tx - 20) + ' 118Z', P.hair, { w: 1 });
    s += k.p('M' + (tx - 9) + ' 196L' + (tx - 13) + ' 203H' + (tx - 2) + 'L' + (tx - 1) + ' 196Z', '#e46d8b', { w: 0.8 }) + k.p('M' + (tx + 9) + ' 196L' + (tx + 13) + ' 203H' + (tx + 2) + 'L' + (tx + 1) + ' 196Z', '#e46d8b', { w: 0.8 });
    s += k.p('M' + (tx - 14) + ' 128L' + (tx - 17) + ' 198H' + (tx + 17) + 'L' + (tx + 14) + ' 128Z', '#ffffff', { w: 0.9 });
    s += k.s('M' + tx + ' 150V198', 0.7);
    s += k.p(R(tx - 4, 88, 8, 10, 2), P.skin, { w: 0.8 });
    /* tay phải (ở xa) */
    s += k.p(CAP(tx + 15, 104, tx + 18, 140, 8.5), P.blue, { w: 0.9 }) + k.p(E(tx + 18.5, 143.5, 4, 4), P.skin, { w: 0.8 });
    s += k.p('M' + (tx - 16) + ' 101Q' + tx + ' 94 ' + (tx + 16) + ' 101L' + (tx + 17) + ' 116Q' + (tx + 15) + ' 126 ' + (tx + 13) + ' 134L' + (tx + 16) + ' 193Q' + tx + ' 198 ' + (tx - 16) + ' 193L' + (tx - 13) + ' 134Q' + (tx - 15) + ' 126 ' + (tx - 17) + ' 116Z', P.blue, { w: 1 });
    s += k.s('M' + tx + ' 100Q' + (tx + 5) + ' 104 ' + (tx + 8) + ' 116', 0.8);
    s += k.p(R(tx - 6, 94, 12, 5, 2), P.blue2, { w: 0.8 });
    s += deco('blos', tx - 6, 170, 5, k, P.pink) + deco('blos', tx + 6, 180, 4.4, k, '#fff') + deco('blos', tx - 7, 186, 3.6, k, P.sun) + decoLeaf(tx - 2, 174, 7, 30, k) + decoLeaf(tx + 3, 184, 6, -150, k);
    /* tay trái đưa ra đón hoa */
    s += k.p(CAP(tx - 14, 105, tx - 34, 128, 8.5), P.blue, { w: 0.9 }) + k.p(E(tx - 36, 130, 4.2, 4.2), P.skin, { w: 0.8 });
    /* đầu */
    s += k.p(E(tx - 15.5, 77, 3, 4), P.skin, { w: 0.8 }) + k.p(E(tx + 15.5, 77, 3, 4), P.skin, { w: 0.8 });
    s += k.p(E(tx, 74, 15.5, 16.5), P.skin, { w: 1 });
    s += k.p('M' + (tx - 16) + ' 74Q' + (tx - 17) + ' 54 ' + tx + ' 55Q' + (tx + 17) + ' 54 ' + (tx + 16) + ' 74Q' + (tx + 10) + ' 63 ' + (tx + 1) + ' 62Q' + (tx - 4) + ' 68 ' + (tx - 16) + ' 74Z', P.hair, { w: 1 });
    s += deco('blos', tx + 12, 58, 4.6, k, P.rose);
    s += face(tx, 76, 0.85, k);
    /* ---- bé gái ---- */
    var bx = 58;
    s += k.p(E(bx - 15, 124, 5, 8), P.hair, { w: 0.9, t: rot(-20, bx - 15, 124) }) + k.p(E(bx + 15, 124, 5, 8), P.hair, { w: 0.9, t: rot(20, bx + 15, 124) });
    s += k.p(CAP(bx - 6, 180, bx - 6, 193, 6), P.skin, { w: 0.8 }) + k.p(CAP(bx + 6, 180, bx + 6, 193, 6), P.skin, { w: 0.8 });
    s += k.p(E(bx - 7, 196, 6, 3.4), P.rose2, { w: 0.8 }) + k.p(E(bx + 7, 196, 6, 3.4), P.rose2, { w: 0.8 });
    s += k.p('M' + (bx - 10) + ' 144Q' + bx + ' 140 ' + (bx + 10) + ' 144L' + (bx + 20) + ' 182Q' + bx + ' 188 ' + (bx - 20) + ' 182Z', P.sun, { w: 1 });
    s += k.s('M' + (bx - 16) + ' 176Q' + bx + ' 181 ' + (bx + 16) + ' 176', 0.8, P.sunk);
    s += dot(bx - 6, 164, 1.6, '#fff', k) + dot(bx + 5, 170, 1.6, '#fff', k) + dot(bx + 1, 158, 1.6, '#fff', k);
    s += k.p(R(bx - 4, 140, 8, 6, 2), P.skin, { w: 0.7 });
    /* bó hoa */
    var fx = 84, fyy = 120;
    s += decoLeaf(fx - 4, fyy + 6, 11, 200, k) + decoLeaf(fx + 8, fyy, 11, -60, k);
    s += deco('tulip', fx - 2, fyy - 3, 7, k, P.coral) + deco('daisy', fx + 12, fyy + 2, 7.5, k) + deco('rose', fx + 3, fyy + 6, 8.5, k);
    s += k.p('M' + (fx - 9) + ' ' + (fyy + 8) + 'L' + (fx + 18) + ' ' + (fyy + 12) + 'L' + (fx - 2) + ' ' + (fyy + 34) + 'Z', P.lav, { w: 0.9 });
    s += k.s('M' + (fx - 4) + ' ' + (fyy + 12) + 'L' + (fx - 1) + ' ' + (fyy + 30) + 'M' + (fx + 8) + ' ' + (fyy + 13) + 'L' + fx + ' ' + (fyy + 30), 0.6, '#7a5bb5');
    s += k.p('M' + (fx - 4) + ' ' + (fyy + 25) + 'q-6-4-4-7q4-1 7 4q3-5 7-4q2 3-4 7q-3 1-6 0Z', P.rose2, { w: 0.6 });
    /* tay bé cầm hoa */
    s += k.p(CAP(bx + 8, 148, fx - 6, fyy + 26, 6.5), P.sun, { w: 0.9 }) + k.p(E(fx - 4, fyy + 26, 3.8, 3.8), P.skin, { w: 0.8 });
    s += k.p(CAP(bx - 9, 147, bx - 17, 165, 6.5), P.sun, { w: 0.9 }) + k.p(E(bx - 18, 168, 3.6, 3.6), P.skin, { w: 0.8 });
    /* đầu bé */
    s += k.p(E(bx, 126, 15, 14.5), P.skin, { w: 1 });
    s += k.p('M' + (bx - 15.5) + ' 128Q' + (bx - 18) + ' 108 ' + bx + ' 109Q' + (bx + 18) + ' 108 ' + (bx + 15.5) + ' 128Q' + (bx + 12) + ' 118 ' + (bx + 4) + ' 117Q' + bx + ' 122 ' + (bx - 5) + ' 118Q' + (bx - 12) + ' 119 ' + (bx - 15.5) + ' 128Z', P.hair, { w: 1 });
    s += k.p('M' + (bx + 9) + ' 110q-7-6-8 0q1 6 8 0q7-6 8 0q-1 6-8 0Z', P.red, { w: 0.7 }) + dot(bx + 9, 110, 1.3, P.rose2, k);
    s += face(bx, 128, 0.78, k);
    /* băng rôn cuối trang */
    s += ribbon(95, 214, 80, 12, 'Con yêu cô!', k, P.rose2, P.rose, 6.6);
    return s;
  }

  /* ====== 10. DÂY CỜ ĐUÔI NHEO CÓ HÌNH ====== */
  function pic(kind, cx, cy, k){
    var s = '';
    if (kind === 'rose') { s += decoLeaf(cx - 2, cy + 8, 14, 150, k) + decoLeaf(cx + 2, cy + 8, 14, 30, k) + deco('rose', cx, cy - 2, 17, k); }
    else if (kind === 'book') {
      return g('translate(' + n(cx * 0.16) + ' ' + n(cy * 0.16 + 1) + ') scale(.84)', pic('book0', cx, cy, k));
    }
    else if (kind === 'book0') {
      s += k.p('M' + (cx - 22) + ' ' + (cy - 9) + 'V' + (cy + 12) + 'Q' + (cx - 10) + ' ' + (cy + 9) + ' ' + cx + ' ' + (cy + 14) + 'Q' + (cx + 10) + ' ' + (cy + 9) + ' ' + (cx + 22) + ' ' + (cy + 12) + 'V' + (cy - 9) + 'Z', P.blue2, { w: 0.9 });
      s += k.p('M' + cx + ' ' + (cy - 10) + 'Q' + (cx - 9) + ' ' + (cy - 15) + ' ' + (cx - 20) + ' ' + (cy - 12) + 'V' + (cy + 8) + 'Q' + (cx - 9) + ' ' + (cy + 5) + ' ' + cx + ' ' + (cy + 10) + 'Z', '#fff', { w: 0.9 });
      s += k.p('M' + cx + ' ' + (cy - 10) + 'Q' + (cx + 9) + ' ' + (cy - 15) + ' ' + (cx + 20) + ' ' + (cy - 12) + 'V' + (cy + 8) + 'Q' + (cx + 9) + ' ' + (cy + 5) + ' ' + cx + ' ' + (cy + 10) + 'Z', '#fff', { w: 0.9 });
      for (var i = 0; i < 4; i++) { var yy = cy - 6 + i * 4; s += k.s('M' + (cx - 16) + ' ' + (yy - 1) + 'Q' + (cx - 9) + ' ' + (yy - 2.5) + ' ' + (cx - 4) + ' ' + yy + 'M' + (cx + 4) + ' ' + yy + 'Q' + (cx + 9) + ' ' + (yy - 2.5) + ' ' + (cx + 16) + ' ' + (yy - 1), 0.6, '#9ab'); }
      s += heartP(cx + 11, cy - 21, 8, P.red, k, { w: 0.6 });
    }
    else if (kind === 'pencil') {
      var b = '';
      b += k.p(R(cx - 5, cy - 16, 10, 26, 0), P.sun, { w: 0.9 }) + k.s('M' + (cx - 1.7) + ' ' + (cy - 16) + 'V' + (cy + 10) + 'M' + (cx + 1.7) + ' ' + (cy - 16) + 'V' + (cy + 10), 0.6, P.sunk);
      b += k.p('M' + (cx - 5) + ' ' + (cy + 10) + 'L' + cx + ' ' + (cy + 22) + 'L' + (cx + 5) + ' ' + (cy + 10) + 'Z', P.kraft, { w: 0.9 }) + k.p('M' + (cx - 1.8) + ' ' + (cy + 17.7) + 'L' + cx + ' ' + (cy + 22) + 'L' + (cx + 1.8) + ' ' + (cy + 17.7) + 'Z', '#444', { w: 0.6 });
      b += k.p(R(cx - 5.4, cy - 21, 10.8, 5, 0.6), '#c9ced6', { w: 0.8 }) + k.p('M' + (cx - 5) + ' ' + (cy - 21) + 'V' + (cy - 25) + 'Q' + (cx - 5) + ' ' + (cy - 28) + ' ' + (cx - 2) + ' ' + (cy - 28) + 'H' + (cx + 2) + 'Q' + (cx + 5) + ' ' + (cy - 28) + ' ' + (cx + 5) + ' ' + (cy - 25) + 'V' + (cy - 21) + 'Z', P.rose, { w: 0.9 });
      s += g(rot(35, cx, cy), b) + k.p(STAR(cx - 15, cy - 14, 4, 0, 0.45), P.sun, { w: 0.5 }) + k.p(STAR(cx + 14, cy + 12, 3, 0, 0.45), P.sun, { w: 0.5 });
    }
    else if (kind === 'heart') { s += heartP(cx, cy - 16, 38, P.red, k, { w: 1 }) + '<ellipse cx="' + (cx - 9) + '" cy="' + (cy - 8) + '" rx="2.6" ry="4" fill="#fff" opacity="' + (k.c ? .75 : 0) + '" transform="' + rot(-25, cx - 9, cy - 8) + '"/>' + face(cx, cy - 1, 0.6, k); }
    else if (kind === 'apple') {
      s += k.p('M' + cx + ' ' + (cy - 10) + 'c-6-5-19-4-19 8c0 11 9 17 13 17c3 0 4-2 6-2s3 2 6 2c4 0 13-6 13-17c0-12-13-13-19-8Z', P.red, { w: 1 });
      s += k.s('M' + cx + ' ' + (cy - 10) + 'q0-6 3-9', 1.1, P.brn) + decoLeaf(cx + 2, cy - 14, 12, -30, k) + face(cx, cy + 3, 0.6, k);
    }
    else if (kind === 'sun') { s += decoLeaf(cx - 2, cy + 14, 12, 160, k) + decoLeaf(cx + 2, cy + 14, 12, 20, k) + deco('sun', cx, cy - 1, 20, k); }
    else if (kind === 'board' || kind === 'letter') {
      return g('translate(' + n(cx * 0.16) + ' ' + n(cy * 0.16) + ') scale(.84)', pic(kind + '0', cx, cy, k));
    }
    else if (kind === 'board0') {
      s += k.p(R(cx - 22, cy - 15, 44, 30, 3), '#b07a4a', { w: 0.9 }) + k.p(R(cx - 19, cy - 12, 38, 24, 1.5), '#2f6b4f', { w: 0.8 });
      s += T(cx, cy + 4, 11, '20/11', { f: k.c ? '#fff' : '#1d1d1d', w: 900 }) + k.p(STAR(cx + 14, cy - 7, 2.6, 0, 0.45), P.sun, { w: 0.4 });
      s += k.s('M' + (cx - 14) + ' ' + (cy + 15) + 'L' + (cx - 18) + ' ' + (cy + 24) + 'M' + (cx + 14) + ' ' + (cy + 15) + 'L' + (cx + 18) + ' ' + (cy + 24), 1.4, '#8a5a30');
    }
    else if (kind === 'star') { s += k.p(STAR(cx, cy, 22, 0, 0.5), P.sun, { w: 1 }) + face(cx, cy + 2, 0.55, k); }
    else if (kind === 'tulip') { s += k.s('M' + cx + ' ' + (cy + 4) + 'V' + (cy + 24), 2, '#3d8a3f') + decoLeaf(cx, cy + 20, 13, -50, k) + decoLeaf(cx, cy + 20, 13, 230, k) + deco('tulip', cx, cy - 4, 17, k, P.rose); }
    else if (kind === 'daisy') { s += deco('daisy', cx, cy, 21, k); }
    else if (kind === 'crayon') {
      [[-10, P.red, -12], [0, P.blue, 0], [10, P.grn2, 12]].forEach(function(c){
        var b = k.p(R(cx - 4, cy - 10, 8, 26, 1), c[1], { w: 0.8 }) + k.p('M' + (cx - 4) + ' ' + (cy - 10) + 'L' + (cx - 2) + ' ' + (cy - 18) + 'H' + (cx + 2) + 'L' + (cx + 4) + ' ' + (cy - 10) + 'Z', c[1], { w: 0.8 }) + k.p(R(cx - 4, cy - 4, 8, 12, 0), '#fff', { w: 0.6 });
        s += g('translate(' + c[0] + ' 0) ' + rot(c[2], cx, cy + 10), b);
      });
    }
    else if (kind === 'letter0') {
      s += k.p(R(cx - 21, cy - 13, 42, 28, 2.5), P.cream, { w: 0.9 }) + k.s('M' + (cx - 20) + ' ' + (cy + 14) + 'L' + cx + ' ' + cy + 'L' + (cx + 20) + ' ' + (cy + 14), 0.8);
      s += k.p('M' + (cx - 20) + ' ' + (cy - 12) + 'L' + cx + ' ' + (cy + 4) + 'L' + (cx + 20) + ' ' + (cy - 12) + 'Z', P.blush, { w: 0.8 }) + heartP(cx, cy - 4, 11, P.red, k, { w: 0.8 });
    }
    return s;
  }
  var PEN_BG = [P.pink, P.yel, P.mint, P.sky, '#e0d4fb', '#ffd2b8'];
  function pennants(list){
    return function(k, id){
      var s = '', W = 58, gap = 4;
      list.forEach(function(kind, i){
        var col = i % 3, row = Math.floor(i / 3), x = 5 + col * (W + gap), y = 4 + row * 104, cx = x + W / 2, top = y + 12, bot = y + 100;
        var tri = 'M' + x + ' ' + top + 'H' + (x + W) + 'L' + (cx + 2.5) + ' ' + (bot - 3) + 'Q' + cx + ' ' + (bot + 1) + ' ' + (cx - 2.5) + ' ' + (bot - 3) + 'Z';
        s += glue(R(x, y, W, 12, 0), cx, y + 6);
        var bg = PEN_BG[(i + row) % PEN_BG.length];
        s += piece(tri, bg, k);
        /* viền chấm hai cạnh */
        var dts = '';
        for (var j = 1; j < 9; j++) { var t = j / 9.4; dts += dot(x + 4 + (cx - x - 4) * t, top + 4 + (bot - top - 8) * t, 1.2, '#fff', k) + dot(x + W - 4 - (x + W - 4 - cx) * t, top + 4 + (bot - top - 8) * t, 1.2, '#fff', k); }
        s += dts;
        s += k.p(E(cx, top + 27, 24, 24), '#fff', { w: 0.8 });
        s += pic(kind, cx, top + 27, k);
        s += fold('M' + x + ' ' + top + 'H' + (x + W));
      });
      s += SC(5, 60, 90);
      s += note('Cắt từng lá cờ. Gấp mép xám ra sau theo nét chấm, luồn dây vào rồi dán.', 220);
      return s;
    };
  }

  /* ====== 11. DÂY CHỮ MỪNG NGÀY NHÀ GIÁO VIỆT NAM 20-11 ====== */
  var WORD = ['✿', 'M', 'Ừ', 'N', 'G', '♥', 'N', 'G', 'À', 'Y', '♥', 'N', 'H', 'À', '♥', 'G', 'I', 'Á', 'O', '♥', 'V', 'I', 'Ệ', 'T', '♥', 'N', 'A', 'M', '♥', '20', '11', '✿'];
  var LBG = [[P.pink, '#d23d6a'], [P.yel, '#e08a00'], [P.mint, '#249a6a'], [P.sky, '#1f7fb8'], ['#e0d4fb', '#7350c8']];
  function letterFlags(pg){
    return function(k, id){
      var s = '', W = 42, gap = 4.67;
      for (var i = 0; i < 8; i++) {
        var idx = pg * 8 + i, ch = WORD[idx], col = i % 4, row = Math.floor(i / 4);
        var x = 5 + col * (W + gap), y = 4 + row * 106, cx = x + W / 2, top = y + 12, bot = y + 102, cc = LBG[idx % LBG.length];
        var d = 'M' + x + ' ' + top + 'H' + (x + W) + 'V' + bot + 'L' + cx + ' ' + (bot - 14) + 'L' + x + ' ' + bot + 'Z';
        s += glue(R(x, y, W, 12, 0), cx, y + 6);
        s += piece(d, cc[0], k);
        s += '<path d="' + R(x + 3.5, top + 3.5, W - 7, 60, 4) + '" fill="none" stroke="' + (k.c ? '#fff' : '#9a9a9a') + '" stroke-width=".7" stroke-dasharray="1.6 1.4"/>';
        if (ch === '♥') s += heartP(cx, top + 18, 32, P.red, k, { w: 1 }) + face(cx, top + 32, 0.5, k);
        else if (ch === '✿') s += decoLeaf(cx - 2, top + 44, 11, 140, k) + decoLeaf(cx + 2, top + 44, 11, 40, k) + deco('blos', cx, top + 31, 19, k, P.rose);
        else s += '<text x="' + cx + '" y="' + (top + 50) + '" font-size="' + (ch.length > 1 ? 27 : 36) + '" font-family="Be Vietnam Pro, Arial, sans-serif" font-weight="900" text-anchor="middle" fill="' + (k.c ? cc[1] : '#fff') + '" stroke="' + (k.c ? '#3a2417' : '#1d1d1d') + '" stroke-width="' + (k.c ? 0.9 : 1) + '" stroke-linejoin="round">' + ch + '</text>';
        s += heartP(cx - 9, top + 67, 4.6, '#fff', k, { w: 0.5 }) + heartP(cx + 9, top + 67, 4.6, '#fff', k, { w: 0.5 }) + T(cx, top + 71.2, 4,  String(idx + 1), { f: k.c ? '#7a5a4a' : '#555', w: 800 });
        s += fold('M' + x + ' ' + top + 'H' + (x + W));
      }
      s += SC(5, 70, 90);
      s += note('Cắt từng lá cờ, gấp mép xám ra sau, luồn dây rồi dán. Treo theo số thứ tự 1 đến 32.', 220);
      return s;
    };
  }

  THD.add('20-11', [
    { id: 'thu-tang-co', name: 'Thư tặng cô', tag: 'Viết, vẽ', steps: ['Nói điều con yêu ở cô', 'Bố mẹ, cô viết giúp', 'Bé vẽ, ký tên, tặng cô'], pages: [letter], noLegend: true },
    { id: 'con-ve-co-giao', name: 'Con vẽ cô giáo của con', tag: 'Vẽ chân dung', steps: ['Bé ngắm cô', 'Vẽ khuôn mặt, mái tóc cô', 'Tô màu khung, tặng cô'], pages: [portrait], noLegend: true },
    { id: 'bo-hoa-giay', name: 'Bó hoa giấy tặng cô', tag: '2 trang', steps: ['Tô 6 bông hoa, giấy gói', 'Cắt, dán giấy gói thành túi', 'Cắm hoa, dán nơ, tặng cô'], pages: [bouquetFlowers, bouquetWrap], sub: ['Hoa và cành', 'Giấy gói, nơ, thẻ'] },
    { id: 'lang-hoa-gap', name: 'Lẵng hoa gấp có quai', tag: 'Gấp giấy', steps: ['Tô giỏ, quai và hoa', 'Cắt, gấp thành giỏ', 'Dán quai, cắm hoa'], pages: [basket] },
    { id: 'huy-chuong-co-giao', name: 'Huy chương tặng cô', tag: 'Đeo cổ', steps: ['Tô màu huy chương', 'Cắt, đục lỗ', 'Xỏ dây, đeo tặng cô'], pages: [medals] },
    { id: 'thiep-pop-up', name: 'Thiệp pop-up trái tim', tag: 'Thiệp bật', steps: ['Tô thiệp, tim và hoa', 'Gấp, cắt, ấn ô bật', 'Dán tim, hoa lên ô bật'], pages: [popup] },
    { id: 'kep-sach-tang-co', name: 'Kẹp sách tặng cô', tag: '4 kẹp sách', steps: ['Tô màu 4 kẹp sách', 'Cắt, đục lỗ', 'Buộc tua len, tặng cô'], pages: [bookmarks] },
    { id: 'vuong-mien-hoa', name: 'Vương miện hoa tặng cô', tag: 'Đội đầu', steps: ['Tô hoa và các dải', 'Cắt theo nét đứt', 'Nối dải, dán, đội cho cô'], pages: [crown] },
    { id: 'to-mau-tang-hoa', name: 'Tô màu: Bé tặng hoa cô', tag: 'Tô màu', steps: ['Tô màu cô và bé', 'Tô bảng, bó hoa', 'Vẽ thêm trái tim'], pages: [scene], noLegend: true },
    { id: 'day-co-hinh', name: 'Dây cờ có hình', tag: 'Treo lớp, 2 trang', steps: ['Tô màu 12 lá cờ', 'Cắt, gấp mép trên', 'Luồn dây, treo lớp'], pages: [pennants(['rose', 'book', 'pencil', 'heart', 'apple', 'sun']), pennants(['board', 'tulip', 'crayon', 'star', 'letter', 'daisy'])], sub: ['Hoa, sách, bút', 'Bảng, sao, thư'] },
    { id: 'day-chu-20-11', name: 'Dây chữ 20/11', tag: 'Treo lớp, 4 trang', steps: ['Tô màu chữ, lá cờ', 'Cắt, gấp mép trên', 'Luồn dây theo số'], pages: [letterFlags(0), letterFlags(1), letterFlags(2), letterFlags(3)], sub: ['Cờ 1–8', 'Cờ 9–16', 'Cờ 17–24', 'Cờ 25–32'] }
  ]);
})();
