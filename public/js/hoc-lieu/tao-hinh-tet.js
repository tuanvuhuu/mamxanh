/* tet */
(function(){
  var L = THD.lib, n = L.n, E = L.E, R = L.R, CAP = L.CAP, STAR = L.STAR, MIR = L.MIR, T = L.T, esc = L.esc,
      sticker = L.sticker, piece = L.piece, cutLine = L.cutLine, fold = L.fold, glue = L.glue, glueIn = L.glueIn,
      hole = L.hole, punch = L.punch, SC = L.SC, foldCard = L.foldCard, C = L.C;

  /* ---------- bảng màu Tết ---------- */
  var P = {
    red: '#e2382f', red2: '#f0584a', redd: '#b8241e', gold: '#ffc93c', gold2: '#ffdf7e', golk: '#c48a10',
    pk: '#f7a7c3', pk2: '#fcd3e1', pkd: '#e4508a', pkc: '#c9306b', mai: '#ffd23f', mai2: '#ffe680', maic: '#f0891c',
    br: '#7a4a2a', br2: '#9a6338', grn: '#3f9b4f', grn2: '#6cbf5e', grn3: '#2f7a3d', lat: '#f1dca0',
    cream: '#fff6e3', skin: '#ffe0c4', ck: '#ff9aa8', ink: '#3a2417', org: '#f98c2c', org2: '#ffb04d', blue: '#5fb6e8', teal: '#2fa6a0'
  };
  function lw(k){ return k.c ? k.k : '#1d1d1d'; }
  function txt(k, col){ return k.c ? col : '#1d1d1d'; }
  function note(y, t){ return T(95, y, 3.4, t, { f: '#666', w: 500 }); }
  /* vẽ nhiều hình thành một khối (không lộ nét bên trong) */
  function uni(ds, fill, k, sw, t){
    sw = sw || 0.9; var a = '', b = '', tt = t ? ' transform="' + t + '"' : '';
    ds.forEach(function(d){ a += '<path d="' + d + '"' + tt + ' fill="none" stroke="' + lw(k) + '" stroke-width="' + 2 * sw + '" stroke-linejoin="round"/>'; });
    ds.forEach(function(d){ b += '<path d="' + d + '"' + tt + ' fill="' + k.f(fill) + '"/>'; });
    return a + b;
  }
  function dot(x, y, r, col, k, ns){ return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + r + '" fill="' + k.f(col) + '" stroke="' + (ns && k.c ? 'none' : lw(k)) + '" stroke-width=".55"/>'; }
  function hi(x, y, r){ return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + r + '" fill="#fff"/>'; }
  /* chữ rỗng cho bé tô */
  function TH(x, y, s, t, k, col, o){
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" font-family="Be Vietnam Pro, Arial, sans-serif" font-weight="800" text-anchor="' + (o.a || 'middle') + '" fill="' + k.f(col) + '" stroke="' + (k.c ? (o.sc || P.redd) : '#1d1d1d') + '" stroke-width="' + (o.sw || 0.55) + '" stroke-linejoin="round" paint-order="stroke"' + (o.t ? ' transform="' + o.t + '"' : '') + '>' + t + '</text>';
  }
  /* chữ chấm cho bé viết theo */
  function TD(x, y, s, t, o){
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" font-family="Be Vietnam Pro, Arial, sans-serif" font-weight="' + (o.w || 600) + '" text-anchor="' + (o.a || 'middle') + '" fill="#d6d6d6" stroke="#bdbdbd" stroke-width="0.25" stroke-dasharray="0.8 0.6">' + t + '</text>';
  }

  /* ---------- hoa ---------- */
  function petalD(r, notch){
    var a = n(r);
    if (notch) return 'M0 0C' + n(-0.66 * r) + ' ' + n(-0.22 * r) + ' ' + n(-0.74 * r) + ' ' + n(-0.96 * r) + ' ' + n(-0.24 * r) + ' ' + n(-1.0 * r) + 'Q' + n(-0.08 * r) + ' ' + n(-0.98 * r) + ' 0 ' + n(-0.85 * r) + 'Q' + n(0.08 * r) + ' ' + n(-0.98 * r) + ' ' + n(0.24 * r) + ' ' + n(-1.0 * r) + 'C' + n(0.74 * r) + ' ' + n(-0.96 * r) + ' ' + n(0.66 * r) + ' ' + n(-0.22 * r) + ' 0 0Z';
    return 'M0 0C' + n(-0.62 * r) + ' ' + n(-0.18 * r) + ' ' + n(-0.66 * r) + ' ' + n(-1.0 * r) + ' 0 -' + a + 'C' + n(0.66 * r) + ' ' + n(-1.0 * r) + ' ' + n(0.62 * r) + ' ' + n(-0.18 * r) + ' 0 0Z';
  }
  /* hoa đào (notch) hoặc hoa mai */
  function bloom(cx, cy, r, k, type, rot, o){
    o = o || {}; rot = rot || 0;
    var dao = type !== 'mai', s = '', pc = o.col || (dao ? P.pk : P.mai), cc = dao ? P.pkd : P.maic, d = petalD(r, dao);
    for (var i = 0; i < 5; i++) {
      var t = 'translate(' + n(cx) + ' ' + n(cy) + ') rotate(' + n(rot + i * 72) + ')';
      s += k.p(d, pc, { t: t, w: o.w || 0.7 });
      if (k.c) s += '<path d="' + petalD(r * 0.5, false) + '" transform="' + t + '" fill="' + (dao ? P.pkd : P.maic) + '" opacity=".28"/>';
    }
    var sl = '';
    for (var j = 0; j < 7; j++) {
      var a = (rot + j * 51.4 + 20) * Math.PI / 180, rr = r * 0.52;
      sl += 'M' + n(cx + r * 0.2 * Math.cos(a)) + ' ' + n(cy + r * 0.2 * Math.sin(a)) + 'L' + n(cx + rr * Math.cos(a)) + ' ' + n(cy + rr * Math.sin(a));
    }
    if (r >= 6.5) s += k.s(sl, Math.max(0.35, r * 0.045), dao ? P.pkc : '#c46a0c');
    for (var m = 0; m < (r >= 6.5 ? 7 : 0); m++) {
      var b = (rot + m * 51.4 + 20) * Math.PI / 180;
      s += '<circle cx="' + n(cx + r * 0.55 * Math.cos(b)) + '" cy="' + n(cy + r * 0.55 * Math.sin(b)) + '" r="' + n(Math.max(0.45, r * 0.07)) + '" fill="' + (k.c ? (dao ? '#ffe36b' : '#c4580c') : '#1d1d1d') + '"/>';
    }
    s += dot(cx, cy, n(r * 0.24), cc, k);
    return s;
  }
  function budD(x, y, r, rot){ return 'M' + n(x) + ' ' + n(y + r) + 'C' + n(x - r * 1.1) + ' ' + n(y + r * 0.2) + ' ' + n(x - r * 0.6) + ' ' + n(y - r * 1.1) + ' ' + n(x) + ' ' + n(y - r * 1.25) + 'C' + n(x + r * 0.6) + ' ' + n(y - r * 1.1) + ' ' + n(x + r * 1.1) + ' ' + n(y + r * 0.2) + ' ' + n(x) + ' ' + n(y + r) + 'Z'; }
  function bud(x, y, r, rot, k, type){
    var t = 'rotate(' + rot + ' ' + x + ' ' + y + ')';
    return '<g transform="' + t + '">' + k.p(budD(x, y, r), type === 'mai' ? P.mai : P.pk, { w: 0.65 }) +
      k.p('M' + n(x - r * 0.75) + ' ' + n(y + r * 0.35) + 'Q' + x + ' ' + n(y + r * 0.1) + ' ' + n(x + r * 0.75) + ' ' + n(y + r * 0.35) + 'Q' + n(x + r * 0.4) + ' ' + n(y + r * 1.3) + ' ' + x + ' ' + n(y + r * 1.35) + 'Q' + n(x - r * 0.4) + ' ' + n(y + r * 1.3) + ' ' + n(x - r * 0.75) + ' ' + n(y + r * 0.35) + 'Z', P.grn2, { w: 0.6 }) + '</g>';
  }
  function lf(x, y, Lh, rot, k, col){ return k.p('M0 0Q' + n(Lh / 2) + ' ' + n(-Lh / 2.3) + ' ' + Lh + ' 0Q' + n(Lh / 2) + ' ' + n(Lh / 2.3) + ' 0 0Z', col || P.grn2, { w: 0.6, t: 'translate(' + n(x) + ' ' + n(y) + ') rotate(' + rot + ')' }) + k.s('M' + n(x) + ' ' + n(y) + 'L' + n(x + Lh * 0.8 * Math.cos(rot * Math.PI / 180)) + ' ' + n(y + Lh * 0.8 * Math.sin(rot * Math.PI / 180)), 0.4, P.grn3); }
  /* cành: danh sách đoạn [x1,y1,x2,y2,w] */
  function branch(segs, k, col){ return uni(segs.map(function(q){ return CAP(q[0], q[1], q[2], q[3], q[4]); }), col || P.br, k, 0.8); }
  function coinD(cx, cy, r){ return E(cx, cy, r, r); }
  function coin(cx, cy, r, k, lbl){
    var s = k.p(E(cx, cy, r, r), P.gold, { w: 0.8 }) + k.s(E(cx, cy, r * 0.8, r * 0.8), 0.5, P.golk);
    var h = r * 0.26;
    s += k.p(R(cx - h, cy - h, 2 * h, 2 * h, 0.4), '#fff7d6', { w: 0.6, sc: P.golk });
    if (lbl) { var f = r * 0.36; s += T(cx, n(cy - r * 0.38), f, lbl[0], { f: txt(k, P.golk), w: 800 }) + T(cx, n(cy + r * 0.66), f, lbl[1], { f: txt(k, P.golk), w: 800 }) + T(n(cx - r * 0.52), n(cy + f * 0.36), f, lbl[2], { f: txt(k, P.golk), w: 800 }) + T(n(cx + r * 0.52), n(cy + f * 0.36), f, lbl[3], { f: txt(k, P.golk), w: 800 }); }
    return s;
  }

  /* ---------- bao lì xì gấp (khung chung) ---------- */
  function envelope(k, o){
    var cx = o.cx, W = o.W, H = o.H, x0 = cx - W / 2, x1 = cx + W / 2, y0 = o.y0, y1 = y0 + H, fw = o.fw, th = o.topH, bh = o.botH, g = o.g || 9, s = '';
    var top;
    if (o.top === 'v') top = 'M' + x0 + ' ' + y0 + 'V' + n(y0 - th * 0.3) + 'L' + n(cx - 6) + ' ' + n(y0 - th + 3) + 'Q' + cx + ' ' + n(y0 - th - 1) + ' ' + n(cx + 6) + ' ' + n(y0 - th + 3) + 'L' + x1 + ' ' + n(y0 - th * 0.3) + 'V' + y0 + 'Z';
    else if (o.top === 'scallop') { var sr = W / 6; top = 'M' + x0 + ' ' + y0 + 'V' + n(y0 - th + sr); for (var i = 0; i < 3; i++) top += 'A' + n(sr) + ' ' + n(sr) + ' 0 0 1 ' + n(x0 + (i + 1) * 2 * sr) + ' ' + n(y0 - th + sr); top += 'V' + y0 + 'Z'; }
    else top = 'M' + x0 + ' ' + y0 + 'V' + n(y0 - th * 0.45) + 'Q' + x0 + ' ' + n(y0 - th) + ' ' + cx + ' ' + n(y0 - th) + 'Q' + x1 + ' ' + n(y0 - th) + ' ' + x1 + ' ' + n(y0 - th * 0.45) + 'V' + y0 + 'Z';
    s += piece(top, o.cTop, k);
    if (o.topDeco) s += o.topDeco(k, x0, x1, y0, th);
    /* hai cánh */
    var lfp = 'M' + x0 + ' ' + (y0 + 2) + 'L' + (x0 - fw) + ' ' + (y0 + 6) + 'V' + (y1 - 6) + 'L' + x0 + ' ' + (y1 - 2) + 'Z';
    s += piece(lfp, o.cFlap, k) + piece(lfp, o.cFlap, k, MIR(cx));
    var gh = Math.min(bh - 10, 17);
    if (o.flapDeco) s += o.flapDeco(k, x0 - fw + g, x0, y0 + 6, y1 - gh - 2) + o.flapDeco(k, x1, x1 + fw, y0 + 6, y1 - gh - 2, true);
    s += glueIn('M' + (x0 - fw) + ' ' + (y0 + 6) + 'L' + (x0 - fw + g) + ' ' + (y0 + 5.5) + 'V' + (y1 - 5.5) + 'L' + (x0 - fw) + ' ' + (y1 - 6) + 'Z', x0 - fw + g / 2, (y0 + y1) / 2, 90);
    s += glueIn('M' + (x0 - fw + g) + ' ' + (y1 - gh) + 'H' + x0 + 'V' + (y1 - 2) + 'L' + (x0 - fw + g) + ' ' + (y1 - 5.5) + 'Z', x0 - (fw - g) / 2, y1 - gh / 2 - 2);
    s += glueIn('M' + x1 + ' ' + (y1 - gh) + 'H' + (x1 + fw) + 'V' + (y1 - 6) + 'L' + x1 + ' ' + (y1 - 2) + 'Z', x1 + fw / 2, y1 - gh / 2 - 2);
    /* đáy */
    s += piece('M' + x0 + ' ' + y1 + 'L' + (x0 + 3) + ' ' + n(y1 + bh - 6) + 'Q' + (x0 + 4) + ' ' + (y1 + bh) + ' ' + (x0 + 11) + ' ' + (y1 + bh) + 'H' + (x1 - 11) + 'Q' + (x1 - 4) + ' ' + (y1 + bh) + ' ' + (x1 - 3) + ' ' + n(y1 + bh - 6) + 'L' + x1 + ' ' + y1 + 'Z', o.cBot || o.cFlap, k);
    if (o.botDeco) s += o.botDeco(k, x0, x1, y1, bh);
    /* mặt trước */
    s += piece(R(x0, y0, W, H, 0), o.cFront, k);
    s += o.front(k, x0, y0, x1, y1);
    s += fold('M' + x0 + ' ' + y0 + 'V' + y1 + 'M' + x1 + ' ' + y0 + 'V' + y1 + 'M' + x0 + ' ' + y0 + 'H' + x1 + 'M' + x0 + ' ' + y1 + 'H' + x1);
    s += SC(x0 - fw, n((y0 + y1) / 2 - 22), 90);
    return s;
  }

  /* 1. Bao lì xì hoa đào */
  function lixiDao(k){
    var s = envelope(k, { cx: 95, W: 84, H: 126, y0: 46, fw: 46, topH: 32, botH: 40, top: 'scallop',
      cFront: '#ee6d9b', cFlap: '#f8b6cc', cTop: '#ee6d9b', cBot: '#f8b6cc',
      topDeco: function(k, x0, x1, y0, th){ var r = (x1 - x0) / 6, z = ''; for (var i = 0; i < 3; i++) z += bloom(x0 + r + i * 2 * r, y0 - th + r + 1, 6.2, k, 'dao', i * 20, { col: '#fff0f5' }); return z; },
      flapDeco: function(k, a, b, ya, yb, m){ var z = '', cx = (a + b) / 2; for (var i = 0; i < 4; i++) { var y = ya + 16 + i * 26; z += bloom(cx + (i % 2 ? 7 : -7) * (m ? -1 : 1), y, 6.5, k, 'dao', i * 17, { col: '#fff0f5' }); } return z; },
      botDeco: function(k, x0, x1, y1, bh){ return T(95, y1 + bh / 2 + 1.5, 3.4, 'gập lên, dán', { f: k.c ? '#b23a66' : '#777', w: 700 }); },
      front: function(k, x0, y0, x1, y1){
        var z = '<rect x="' + (x0 + 4.5) + '" y="' + (y0 + 4.5) + '" width="' + (x1 - x0 - 9) + '" height="' + (y1 - y0 - 9) + '" rx="4" fill="none" stroke="' + (k.c ? '#fff' : '#1d1d1d') + '" stroke-width=".9" stroke-dasharray="' + (k.c ? '0' : '0') + '"/>';
        /* cành đào */
        z += branch([[x1 - 5, y0 + 13, 112, y0 + 22, 3.4], [112, y0 + 22, 92, y0 + 21, 2.8], [92, y0 + 21, 74, y0 + 33, 2.3], [74, y0 + 33, 63, y0 + 34, 1.6], [108, y0 + 22, 102, y0 + 10, 1.8], [90, y0 + 22, 86, y0 + 34, 1.6]], k);
        z += lf(114, y0 + 22, 8, 60, k) + lf(100, y0 + 21, 7, -130, k) + lf(78, y0 + 31, 7, 110, k);
        z += bloom(121, y0 + 18, 9.5, k, 'dao', 10) + bloom(96, y0 + 18, 10, k, 'dao', -8) + bloom(73, y0 + 32, 8.5, k, 'dao', 25) + bloom(102, y0 + 8.5, 5.6, k, 'dao', 0);
        z += bud(86, y0 + 37, 3.2, 180, k) + bud(64, y0 + 31, 2.8, -70, k);
        /* nhãn */
        z += k.p(R(x0 + 11, y0 + 50, x1 - x0 - 22, 40, 8), '#fff4f7', { w: 0.9 });
        z += '<rect x="' + (x0 + 14) + '" y="' + (y0 + 53) + '" width="' + (x1 - x0 - 28) + '" height="34" rx="6" fill="none" stroke="' + (k.c ? '#ee6d9b' : '#1d1d1d') + '" stroke-width=".6" stroke-dasharray="1.6 1.2"/>';
        z += T(95, y0 + 67.5, 9.5, 'Vạn sự', { f: txt(k, '#c9306b'), w: 800 }) + T(95, y0 + 81, 9.5, 'như ý', { f: txt(k, '#c9306b'), w: 800 });
        z += bloom(x0 + 12, y0 + 51, 5.5, k, 'dao', 15, { col: '#fde0ea' }) + bloom(x1 - 12, y0 + 89, 5.5, k, 'dao', 40, { col: '#fde0ea' });
        /* chân */
        z += T(95, y0 + 105, 5.4, 'Xuân an khang', { f: k.c ? '#fff' : '#1d1d1d', w: 800 });
        z += bloom(x0 + 15, y1 - 11, 5, k, 'dao', 5, { col: '#fff0f5' }) + bloom(x1 - 15, y1 - 11, 5, k, 'dao', 30, { col: '#fff0f5' }) + bloom(95, y1 - 10, 3.6, k, 'dao', 30, { col: '#fff0f5' });
        return z;
      } });
    s += note(220, 'Gấp 2 cánh ra sau, dán chồng lên nhau. Gập đáy lên dán. Nắp hoa để mở.');
    return s;
  }

  /* bé dê (Đinh Mùi) */
  function goat(cx, cy, k, o){
    o = o || {}; var s = '', wool = '#ffffff', face = '#fdeedd', horn = '#e9b25f';
    /* thân */
    if (o.body) {
      var by = cy + 31;
      s += uni([E(cx - 13, by + 2, 11, 10), E(cx + 13, by + 2, 11, 10), E(cx, by - 1, 15, 12), E(cx - 8, by + 11, 11, 8), E(cx + 8, by + 11, 11, 8)], wool, k, 0.85);
      s += k.p(R(cx - 13, by + 14, 8, 9, 3), '#6b4a3a', { w: 0.7 }) + k.p(R(cx + 5, by + 14, 8, 9, 3), '#6b4a3a', { w: 0.7 });
      /* tay ôm đồng xu */
      s += k.p(E(cx, by + 4, 9, 9), P.gold, { w: 0.8 }) + k.s(E(cx, by + 4, 7.2, 7.2), 0.5, P.golk);
      s += T(cx, by + 6.2, 5.6, 'Lộc', { f: txt(k, P.redd), w: 800 });
      s += k.p(E(cx - 11.5, by + 4, 3.6, 3.2), face, { w: 0.7 }) + k.p(E(cx + 11.5, by + 4, 3.6, 3.2), face, { w: 0.7 });
    }
    /* sừng xoắn */
    [-1, 1].forEach(function(m){
      var hx = cx + m * 17, hy = cy - 13;
      s += k.p(E(hx, hy, 9, 8.5), horn, { w: 0.85 });
      s += k.s('M' + n(hx + m * 1) + ' ' + n(hy + 0.5) + 'A2.2 2.2 0 1 ' + (m > 0 ? 1 : 0) + ' ' + n(hx + m * 3.5) + ' ' + n(hy - 1.5) + 'A4.5 4.5 0 1 ' + (m > 0 ? 0 : 1) + ' ' + n(hx - m * 4) + ' ' + n(hy + 3) + 'A7 7 0 0 ' + (m > 0 ? 0 : 1) + ' ' + n(hx + m * 6) + ' ' + n(hy - 5), 0.7, '#b07a2c');
    });
    /* tai */
    s += k.p(E(0, 0, 9, 4.2), face, { w: 0.85, t: 'translate(' + (cx - 22) + ' ' + (cy - 1) + ') rotate(22)' }) + k.p(E(0, 0, 9, 4.2), face, { w: 0.85, t: 'translate(' + (cx + 22) + ' ' + (cy - 1) + ') rotate(-22)' });
    s += k.p(E(0, 0, 5.8, 2.2), '#f8b4c0', { ns: k.c, w: 0.5, t: 'translate(' + (cx - 23) + ' ' + (cy - 0.4) + ') rotate(22)' }) + k.p(E(0, 0, 5.8, 2.2), '#f8b4c0', { ns: k.c, w: 0.5, t: 'translate(' + (cx + 23) + ' ' + (cy - 0.4) + ') rotate(-22)' });
    /* mặt */
    s += k.p('M' + (cx - 15) + ' ' + (cy - 6) + 'C' + (cx - 16) + ' ' + (cy - 20) + ' ' + (cx + 16) + ' ' + (cy - 20) + ' ' + (cx + 15) + ' ' + (cy - 6) + 'C' + (cx + 14) + ' ' + (cy + 8) + ' ' + (cx + 10) + ' ' + (cy + 17) + ' ' + cx + ' ' + (cy + 17) + 'C' + (cx - 10) + ' ' + (cy + 17) + ' ' + (cx - 14) + ' ' + (cy + 8) + ' ' + (cx - 15) + ' ' + (cy - 6) + 'Z', face, { w: 0.9 });
    /* lông trán */
    s += uni([E(cx - 7, cy - 14, 5.2, 4.6), E(cx, cy - 16.5, 5.8, 5), E(cx + 7, cy - 14, 5.2, 4.6), E(cx - 3, cy - 11, 4.6, 3.6), E(cx + 4, cy - 11, 4.6, 3.6)], wool, k, 0.8);
    /* mắt */
    s += k.p(E(cx - 6.5, cy - 1.5, 2.6, 3.3), '#2b1a10', { keep: true }) + k.p(E(cx + 6.5, cy - 1.5, 2.6, 3.3), '#2b1a10', { keep: true });
    s += hi(cx - 5.6, cy - 2.8, 1) + hi(cx + 7.4, cy - 2.8, 1);
    s += k.p(E(cx - 11, cy + 4.5, 3.2, 2), P.ck, { ns: k.c, w: 0.5 }) + k.p(E(cx + 11, cy + 4.5, 3.2, 2), P.ck, { ns: k.c, w: 0.5 });
    /* mũi, miệng */
    s += k.p(E(cx, cy + 6.5, 3.4, 2.3), '#f39aa9', { w: 0.6 });
    s += k.s('M' + (cx - 3.6) + ' ' + (cy + 10.5) + 'Q' + (cx - 1.8) + ' ' + (cy + 12.8) + ' ' + cx + ' ' + (cy + 10.6) + 'Q' + (cx + 1.8) + ' ' + (cy + 12.8) + ' ' + (cx + 3.6) + ' ' + (cy + 10.5), 0.8, '#6b3b2a');
    /* râu */
    s += k.p('M' + (cx - 3) + ' ' + (cy + 16.6) + 'Q' + cx + ' ' + (cy + 24) + ' ' + (cx + 3) + ' ' + (cy + 16.6) + 'Z', wool, { w: 0.7 });
    return s;
  }
  function cloud(x, y, s, k, col){
    return uni([E(x, y, 6 * s, 3.4 * s), E(x - 5 * s, y + 1.2 * s, 4 * s, 2.6 * s), E(x + 5.5 * s, y + 1.2 * s, 4.2 * s, 2.6 * s)], col || '#fff3c4', k, 0.6) + k.s('M' + n(x - 3 * s) + ' ' + n(y + 0.6 * s) + 'q' + n(2 * s) + ' ' + n(-2 * s) + ' ' + n(4 * s) + ' 0', 0.45, P.golk);
  }

  /* 2. Bao lì xì bé dê 2027 */
  function lixiDe(k){
    var s = envelope(k, { cx: 95, W: 84, H: 126, y0: 50, fw: 46, topH: 36, botH: 38, top: 'v',
      cFront: '#ffd35a', cFlap: '#e8463c', cTop: '#e8463c', cBot: '#e8463c',
      topDeco: function(k, x0, x1, y0, th){ return coin(95, y0 - 14, 8.5, k) + k.s('M' + (x0 + 6) + ' ' + (y0 - 4) + 'H' + (x1 - 6), 0.8, P.gold) ; },
      flapDeco: function(k, a, b, ya, yb){ var z = '', cx = (a + b) / 2; for (var i = 0; i < 4; i++) { var y = ya + 15 + i * 26; z += i % 2 ? k.p(STAR(cx, y, 5, 0, 0.45), P.gold, { w: 0.5 }) : coin(cx, y, 6, k); } return z; },
      botDeco: function(k, x0, x1, y1, bh){ return T(95, y1 + bh / 2 + 1.5, 3.4, 'gập lên, dán', { f: k.c ? '#ffe3a0' : '#777', w: 700 }); },
      front: function(k, x0, y0, x1, y1){
        var z = '<rect x="' + (x0 + 4) + '" y="' + (y0 + 4) + '" width="' + (x1 - x0 - 8) + '" height="' + (y1 - y0 - 8) + '" rx="3" fill="none" stroke="' + (k.c ? P.red : '#1d1d1d') + '" stroke-width="1"/>';
        z += T(95, y0 + 16, 7, 'Xuân Đinh Mùi', { f: txt(k, P.redd), w: 800 });
        z += bloom(x0 + 11, y0 + 64, 5, k, 'mai', 10) + bloom(x1 - 11, y0 + 58, 5, k, 'mai', 40) + bloom(x0 + 13, y0 + 76, 3.4, k, 'mai', 0) + bloom(x1 - 12, y0 + 70, 3.4, k, 'mai', 20);
        z += k.p(STAR(x0 + 11, y0 + 26, 3, 0, 0.45), '#fff', { w: 0.5 }) + k.p(STAR(x1 - 11, y0 + 28, 2.6, 0, 0.45), '#fff', { w: 0.5 });
        z += goat(95, y0 + 46, k, { body: true });
        /* băng 2027 */
        var by = y1 - 18;
        z += k.p('M' + (x0 + 6) + ' ' + (by - 1) + 'L' + (x0 + 14) + ' ' + (by + 5) + 'L' + (x0 + 6) + ' ' + (by + 11) + 'H' + (x0 + 18) + 'V' + (by - 1) + 'Z', P.redd, { w: 0.7 });
        z += k.p('M' + (x1 - 6) + ' ' + (by - 1) + 'L' + (x1 - 14) + ' ' + (by + 5) + 'L' + (x1 - 6) + ' ' + (by + 11) + 'H' + (x1 - 18) + 'V' + (by - 1) + 'Z', P.redd, { w: 0.7 });
        z += k.p(R(x0 + 14, by - 4, x1 - x0 - 28, 13, 2), P.red, { w: 0.8 });
        z += T(95, by + 6, 9, '2027', { f: k.c ? '#fff' : '#1d1d1d', w: 800 });
        return z;
      } });
    s += note(220, 'Gấp 2 cánh ra sau, dán chồng lên nhau. Gập đáy lên dán. Nắp nhọn để mở.');
    return s;
  }

  /* bánh chưng mặt cười (hình phẳng) */
  function banhChung(cx, cy, a, k, face){
    var h = a / 2, s = '';
    s += k.p(R(cx - h, cy - h, a, a, a * 0.12), P.grn, { w: 0.9 });
    s += k.p(R(cx - h + a * 0.09, cy - h + a * 0.09, a * 0.82, a * 0.82, a * 0.08), P.grn2, { w: 0.5, ns: k.c });
    var bw = Math.max(1.6, a * 0.07);
    [0.3, 0.7].forEach(function(f){
      s += k.p(R(cx - h + a * f - bw / 2, cy - h - 0.6, bw, a + 1.2, 0.5), P.lat, { w: 0.5 });
    });
    [0.3].forEach(function(f){ s += k.p(R(cx - h - 0.6, cy - h + a * f - bw / 2, a + 1.2, bw, 0.5), P.lat, { w: 0.5 }); });
    if (face) {
      var fy = cy + a * 0.14, e = a * 0.15;
      s += k.p(E(cx - e, fy - a * 0.04, a * 0.05, a * 0.065), '#1f2a14', { keep: true }) + k.p(E(cx + e, fy - a * 0.04, a * 0.05, a * 0.065), '#1f2a14', { keep: true });
      s += hi(cx - e + a * 0.02, fy - a * 0.07, a * 0.02) + hi(cx + e + a * 0.02, fy - a * 0.07, a * 0.02);
      s += k.p(E(cx - a * 0.3, fy + a * 0.06, a * 0.07, a * 0.045), P.ck, { ns: k.c, w: 0.4 }) + k.p(E(cx + a * 0.3, fy + a * 0.06, a * 0.07, a * 0.045), P.ck, { ns: k.c, w: 0.4 });
      s += k.p('M' + n(cx - a * 0.08) + ' ' + n(fy + a * 0.06) + 'Q' + cx + ' ' + n(fy + a * 0.18) + ' ' + n(cx + a * 0.08) + ' ' + n(fy + a * 0.06) + 'Z', '#c0392b', { w: 0.5 });
    }
    return s;
  }
  /* quả pháo */
  function phao(x, y, w, h, rot, k, col){
    var t = 'rotate(' + rot + ' ' + x + ' ' + y + ')', s = '<g transform="' + t + '">';
    s += k.s('M' + x + ' ' + n(y - h / 2) + 'q1.6 -2.6 0 -4.6', 0.6, '#6b4a3a');
    s += k.p(R(x - w / 2, y - h / 2, w, h, w * 0.18), col || P.red, { w: 0.7 });
    s += k.p(R(x - w / 2, n(y - h / 2 + h * 0.18), w, n(h * 0.14), 0), P.gold, { w: 0.5 }) + k.p(R(x - w / 2, n(y + h / 2 - h * 0.32), w, n(h * 0.14), 0), P.gold, { w: 0.5 });
    return s + '</g>';
  }

  /* 3. Hai bao lì xì mini */
  function lixiMini(k){
    var s = '', base = { W: 40, H: 92, y0: 38, fw: 24, topH: 24, botH: 30, g: 7, top: 'round' };
    function ext(a, b){ var o = {}, q; for (q in a) o[q] = a[q]; for (q in b) o[q] = b[q]; return o; }
    s += envelope(k, ext(base, { cx: 47.5, cFront: P.red, cFlap: P.gold, cTop: P.red, cBot: P.gold,
      topDeco: function(k, x0, x1, y0, th){ return bloom(47.5, y0 - 11, 5.6, k, 'mai', 0); },
      flapDeco: function(k, a, b, ya, yb){ var z = '', cx = (a + b) / 2; for (var i = 0; i < 3; i++) z += k.p(STAR(cx, ya + 16 + i * 24, 3.4, 0, 0.45), P.red, { w: 0.5 }); return z; },
      front: function(k, x0, y0, x1, y1){
        var z = '<rect x="' + (x0 + 3) + '" y="' + (y0 + 3) + '" width="' + (x1 - x0 - 6) + '" height="' + (y1 - y0 - 6) + '" rx="2.5" fill="none" stroke="' + (k.c ? P.gold : '#1d1d1d') + '" stroke-width=".8"/>';
        z += T(47.5, y0 + 14, 7.5, 'Tết', { f: txt(k, P.gold), w: 800 });
        z += k.s('M' + (x0 + 8) + ' ' + (y0 + 19) + 'H' + (x1 - 8), 0.6, P.gold);
        z += banhChung(47.5, y0 + 42, 28, k, true);
        z += T(47.5, y0 + 69, 5, 'Đủ đầy', { f: txt(k, P.gold), w: 800 });
        z += bloom(x0 + 9, y1 - 11, 4, k, 'mai', 0) + bloom(x1 - 9, y1 - 11, 4, k, 'mai', 30) + bloom(47.5, y1 - 9, 2.8, k, 'mai', 10);
        return z;
      } }));
    s += envelope(k, ext(base, { cx: 142.5, cFront: P.org, cFlap: P.red, cTop: P.org, cBot: P.red,
      topDeco: function(k, x0, x1, y0, th){ return coin(142.5, y0 - 11, 6, k); },
      flapDeco: function(k, a, b, ya, yb){ var z = '', cx = (a + b) / 2; for (var i = 0; i < 3; i++) z += bloom(cx, ya + 16 + i * 24, 3.8, k, 'mai', i * 20); return z; },
      front: function(k, x0, y0, x1, y1){
        var z = '<rect x="' + (x0 + 3) + '" y="' + (y0 + 3) + '" width="' + (x1 - x0 - 6) + '" height="' + (y1 - y0 - 6) + '" rx="2.5" fill="none" stroke="' + (k.c ? '#fff3c4' : '#1d1d1d') + '" stroke-width=".8"/>';
        z += T(142.5, y0 + 14, 7.5, 'Xuân', { f: txt(k, '#fff'), w: 800 });
        /* dây pháo */
        z += k.s('M142.5 ' + (y0 + 19) + 'V' + (y0 + 66), 0.9, P.redd);
        z += k.p('M142.5 ' + (y0 + 22) + 'l-4.5 -3.2v6.4zM142.5 ' + (y0 + 22) + 'l4.5 -3.2v6.4z', P.red, { w: 0.6 }) + dot(142.5, y0 + 22, 1.8, P.gold, k);
        for (var i = 0; i < 4; i++) {
          var py = y0 + 31 + i * 10;
          z += phao(137, py, 5.2, 9, -18, k, P.red) + phao(148, py + 4, 5.2, 9, 18, k, P.red);
        }
        z += bloom(x0 + 8, y0 + 34, 4.3, k, 'mai', 10) + bloom(x1 - 8, y0 + 56, 4.3, k, 'mai', 40);
        z += T(142.5, y0 + 79, 5, 'Phát tài', { f: txt(k, '#fff'), w: 800 });
        return z;
      } }));
    /* tem dán miệng bao */
    var seals = [['Lộc', P.red, 26], ['An', P.gold, 69], ['Phúc', P.red, 121], ['Tài', P.gold, 164]];
    s += T(95, 172, 3.6, 'Tem dán miệng bao', { f: '#666', w: 700 });
    seals.forEach(function(q){
      var x = q[2], y = 192;
      s += sticker([{ d: E(x, y, 12, 12), fill: q[1] }], k);
      s += k.s(E(x, y, 9.6, 9.6), 0.5, q[1] === P.red ? P.gold : P.red, ' stroke-dasharray="0.01 1.6"');
      s += T(x, y + 2.2, q[0].length > 2 ? 6 : 7, q[0], { f: txt(k, q[1] === P.red ? '#fff3c4' : P.redd), w: 800 });
    });
    s += SC(26, 176.5, 0);
    s += note(218, 'Gấp, dán từng bao như bao lớn. Cắt tem tròn, dán giữ nắp bao.');
    return s;
  }


  /* 4. Cây hoa ngày Tết: thân cành + hoa rời */
  var TREE = [[95, 172, 92, 140, 12], [92, 141, 98, 114, 10], [93, 136, 62, 106, 7.5], [62, 106, 36, 95, 5], [36, 95, 17, 80, 3], [61, 106, 52, 78, 4.2], [52, 78, 45, 54, 2.8],
    [97, 121, 130, 101, 7.5], [130, 101, 157, 92, 5], [157, 92, 175, 73, 3], [130, 101, 141, 73, 4.2], [141, 73, 151, 50, 2.8],
    [98, 116, 92, 81, 7], [92, 81, 100, 51, 5], [100, 51, 96, 23, 3.2], [92, 82, 72, 58, 3.6], [72, 58, 66, 35, 2.4], [100, 52, 122, 37, 3.2], [122, 37, 130, 19, 2.2],
    [36, 95, 28, 112, 2.2], [157, 92, 168, 108, 2.2], [45, 54, 31, 46, 1.9], [151, 50, 166, 42, 1.9], [110, 109, 116, 124, 2.2]];
  var SPOTS = [[17, 79], [32, 46], [45, 53], [52, 77], [27, 112], [66, 34], [72, 58], [96, 22], [100, 50], [130, 18], [122, 37], [151, 49], [166, 41], [141, 72], [175, 72], [168, 108], [116, 125], [62, 106]];
  function treePage(k){
    var s = '';
    s += branch(TREE, k);
    s += k.s('M90 160q3 -4 1 -9M96 132q-2 -5 1 -9', 0.6, '#5e3820');
    /* lá non, nụ in sẵn */
    function at(i, t){ var q = TREE[i]; return [q[0] + (q[2] - q[0]) * t, q[1] + (q[3] - q[1]) * t]; }
    [[2, 0.45, -115, 9], [7, 0.4, -65, 9], [3, 0.5, 100, 7.5], [8, 0.45, 75, 7.5], [12, 0.6, -170, 8], [13, 0.5, -10, 7.5], [5, 0.5, -160, 7], [10, 0.45, -10, 7], [15, 0.5, 180, 6.5], [17, 0.5, -80, 6.5], [4, 0.5, 120, 6.5], [9, 0.5, 40, 6.5]].forEach(function(q){ var p = at(q[0], q[1]); s += lf(p[0], p[1], q[3], q[2], k); });
    [[3, 0.75, -20], [8, 0.7, 20], [14, 0.45, 30], [16, 0.55, -50], [6, 0.5, -60], [11, 0.5, 60]].forEach(function(q){ var p = at(q[0], q[1]), r = 2.8, a = q[2] * Math.PI / 180; s += bud(n(p[0] + Math.sin(a) * 1.25 * r), n(p[1] - Math.cos(a) * 1.25 * r), r, q[2], k); });
    /* vòng chấm chỗ dán hoa */
    SPOTS.forEach(function(p){ s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7.5" fill="none" stroke="' + (k.c ? P.pkd : '#9a9a9a') + '" stroke-width=".7" stroke-dasharray="1.4 1.1"/>'; });
    /* chậu */
    s += k.p('M60 177H130Q128 202 117 210H73Q62 202 60 177Z', P.red, { w: 1 });
    s += k.p(R(56, 170, 78, 9, 3.5), P.gold, { w: 0.9 });
    s += k.p(R(71, 209, 48, 6, 2.5), P.redd, { w: 0.9 });
    s += k.s('M64 186Q70 182 76 186T88 186M102 186Q108 182 114 186T126 186M68 201Q74 197 80 201M110 201Q116 197 122 201', 0.8, P.gold);
    s += k.p(E(95, 192, 11, 11), P.gold, { w: 0.8 }) + k.s(E(95, 192, 8.8, 8.8), 0.5, P.redd);
    s += T(95, 194.6, 6.4, 'Xuân', { f: txt(k, P.redd), w: 800 });
    s += bloom(64, 172, 4.4, k, 'mai', 0) + bloom(126, 172, 4.4, k, 'mai', 30);
    /* bao lì xì, câu chúc hai bên chậu */
    s += k.p(R(20, 168, 24, 34, 2), P.red, { w: 0.8 }) + k.p('M20 170Q20 168 22 168H42Q44 168 44 170V178L32 185L20 178Z', P.redd, { w: 0.7 }) + dot(32, 185, 3.4, P.gold, k) + T(32, 197, 4.2, 'Lộc', { f: txt(k, P.gold), w: 800 });
    s += k.p(R(146, 168, 24, 34, 2), P.red, { w: 0.8 }) + k.p('M146 170Q146 168 148 168H168Q170 168 170 170V178L158 185L146 178Z', P.redd, { w: 0.7 }) + dot(158, 185, 3.4, P.gold, k) + T(158, 197, 4.2, 'Phúc', { f: txt(k, P.gold), w: 800 });
    s += note(222, 'Bé tô màu cây, chậu. Cắt hoa ở trang sau, dán vào các vòng chấm.');
    return s;
  }
  function flowerSheet(k){
    var s = '', xs = [24, 71, 119, 166], ys = [21, 62, 103, 144, 185];
    ys.forEach(function(y, r){
      xs.forEach(function(x, c){
        var mai = (r + c) % 2 === 1, rr = 12, rot = (r * 4 + c) * 13, parts = [];
        for (var i = 0; i < 5; i++) parts.push({ d: petalD(rr, !mai), t: 'translate(' + x + ' ' + y + ') rotate(' + (rot + i * 72) + ')', fill: mai ? P.mai : P.pk });
        s += sticker(parts, k) + bloom(x, y, rr, k, mai ? 'mai' : 'dao', rot);
      });
    });
    s += SC(24, 5, 0) + SC(119, 87, 0);
    s += note(212, 'Hoa hồng là hoa đào, hoa vàng là hoa mai. Bé tô màu, cắt rời từng bông,');
    s += note(218, 'rồi dán lên cành cây ở trang trước.');
    return s;
  }

  /* 5. Đồ treo cây đào, cây mai */
  function koi(cx, cy, k){
    var s = '';
    var body = 'M' + (cx - 24) + ' ' + cy + 'C' + (cx - 22) + ' ' + (cy - 13) + ' ' + (cx - 4) + ' ' + (cy - 16) + ' ' + (cx + 8) + ' ' + (cy - 9) + 'C' + (cx + 14) + ' ' + (cy - 5) + ' ' + (cx + 16) + ' ' + (cy - 2) + ' ' + (cx + 17) + ' ' + cy + 'C' + (cx + 16) + ' ' + (cy + 2) + ' ' + (cx + 14) + ' ' + (cy + 5) + ' ' + (cx + 8) + ' ' + (cy + 9) + 'C' + (cx - 4) + ' ' + (cy + 16) + ' ' + (cx - 22) + ' ' + (cy + 13) + ' ' + (cx - 24) + ' ' + cy + 'Z';
    var tail = 'M' + (cx + 14) + ' ' + cy + 'C' + (cx + 22) + ' ' + (cy - 6) + ' ' + (cx + 26) + ' ' + (cy - 16) + ' ' + (cx + 31) + ' ' + (cy - 18) + 'Q' + (cx + 28) + ' ' + (cy - 6) + ' ' + (cx + 26) + ' ' + cy + 'Q' + (cx + 28) + ' ' + (cy + 6) + ' ' + (cx + 31) + ' ' + (cy + 18) + 'C' + (cx + 26) + ' ' + (cy + 16) + ' ' + (cx + 22) + ' ' + (cy + 6) + ' ' + (cx + 14) + ' ' + cy + 'Z';
    var fin = 'M' + (cx - 8) + ' ' + (cy - 12) + 'Q' + (cx - 2) + ' ' + (cy - 24) + ' ' + (cx + 10) + ' ' + (cy - 22) + 'Q' + (cx + 6) + ' ' + (cy - 14) + ' ' + (cx + 7) + ' ' + (cy - 9.5) + 'Z';
    var fin2 = 'M' + (cx - 6) + ' ' + (cy + 11) + 'Q' + (cx - 4) + ' ' + (cy + 21) + ' ' + (cx + 5) + ' ' + (cy + 20) + 'Q' + (cx + 2) + ' ' + (cy + 14) + ' ' + (cx + 4) + ' ' + (cy + 10) + 'Z';
    s += sticker([{ d: tail, fill: P.org2 }, { d: fin, fill: P.org2 }, { d: fin2, fill: P.org2 }, { d: body, fill: P.org }], k);
    s += k.s('M' + (cx + 18) + ' ' + cy + 'L' + (cx + 27) + ' ' + (cy - 12) + 'M' + (cx + 18) + ' ' + cy + 'L' + (cx + 27) + ' ' + (cy + 12) + 'M' + (cx + 19) + ' ' + cy + 'H' + (cx + 25) + 'M' + (cx - 2) + ' ' + (cy - 17) + 'L' + (cx + 4) + ' ' + (cy - 12) + 'M' + (cx + 3) + ' ' + (cy - 20) + 'L' + (cx + 6) + ' ' + (cy - 12), 0.55, '#c4581a');
    /* vảy */
    var sc = '';
    [[-2, -5], [6, -5], [-2, 4], [6, 4], [2, -0.5], [10, -0.5]].forEach(function(q){ sc += 'M' + (cx + q[0] - 3.4) + ' ' + (cy + q[1] - 2) + 'Q' + (cx + q[0]) + ' ' + (cy + q[1] + 2.6) + ' ' + (cx + q[0] + 3.4) + ' ' + (cy + q[1] - 2); });
    s += k.s(sc, 0.6, '#c4581a');
    if (k.c) s += '<path d="M' + (cx - 10) + ' ' + (cy - 12) + 'Q' + (cx - 2) + ' ' + (cy - 15) + ' ' + (cx + 4) + ' ' + (cy - 10) + 'Q' + (cx - 4) + ' ' + (cy - 7) + ' ' + (cx - 10) + ' ' + (cy - 12) + 'Z" fill="#fff" opacity=".7"/>';
    s += k.s('M' + (cx - 11) + ' ' + (cy - 10) + 'Q' + (cx - 7) + ' ' + cy + ' ' + (cx - 11) + ' ' + (cy + 10), 0.7, '#c4581a');
    s += k.p(E(cx - 16, cy - 3, 3.2, 3.4), '#2b1a10', { keep: true }) + hi(cx - 15.2, cy - 4.3, 1.1);
    s += k.p(E(cx - 15, cy + 4.5, 2.6, 1.6), P.ck, { ns: k.c, w: 0.4 });
    s += k.s('M' + (cx - 23) + ' ' + (cy + 2) + 'q2 1.6 4 0.2', 0.7, '#8a2a10');
    return s;
  }
  function ornamentsTet(k){
    var s = '', c;
    /* bao lì xì mini */
    c = [47.5, 42];
    s += '<g transform="translate(' + c[0] + ' ' + c[1] + ') scale(1.08) translate(' + (-c[0]) + ' ' + (-c[1]) + ')">';
    s += sticker([{ d: R(c[0] - 20, c[1] - 26, 40, 56, 3), fill: P.red }], k);
    s += k.p('M' + (c[0] - 20) + ' ' + (c[1] - 23) + 'Q' + (c[0] - 20) + ' ' + (c[1] - 26) + ' ' + (c[0] - 17) + ' ' + (c[1] - 26) + 'H' + (c[0] + 17) + 'Q' + (c[0] + 20) + ' ' + (c[1] - 26) + ' ' + (c[0] + 20) + ' ' + (c[1] - 23) + 'V' + (c[1] - 10) + 'L' + c[0] + ' ' + (c[1] + 1) + 'L' + (c[0] - 20) + ' ' + (c[1] - 10) + 'Z', P.redd, { w: 0.7 });
    s += k.p(E(c[0], c[1] + 3, 7, 7), P.gold, { w: 0.7 }) + k.p(STAR(c[0], c[1] + 3, 4, 0, 0.45), P.red, { w: 0.5 });
    s += T(c[0], c[1] + 21, 7, 'Lộc', { f: txt(k, P.gold), w: 800 });
    s += k.s('M' + (c[0] - 16) + ' ' + (c[1] + 27) + 'H' + (c[0] + 16), 0.6, P.gold);
    s += punch(c[0], c[1] - 18) + '</g>';
    /* câu đối hình thoi */
    c = [142.5, 38];
    var dm = 'M' + c[0] + ' ' + (c[1] - 26) + 'L' + (c[0] + 24) + ' ' + (c[1] - 2) + 'L' + c[0] + ' ' + (c[1] + 22) + 'L' + (c[0] - 24) + ' ' + (c[1] - 2) + 'Z';
    s += sticker([{ u: [CAP(c[0], c[1] + 20, c[0], c[1] + 26, 4), 'M' + (c[0] - 6) + ' ' + (c[1] + 28) + 'Q' + c[0] + ' ' + (c[1] + 23) + ' ' + (c[0] + 6) + ' ' + (c[1] + 28) + 'L' + (c[0] + 7) + ' ' + (c[1] + 38) + 'H' + (c[0] - 7) + 'Z'], fill: P.gold }, { d: dm, fill: P.red }], k);
    s += k.s('M' + (c[0] - 4) + ' ' + (c[1] + 30) + 'V' + (c[1] + 37) + 'M' + c[0] + ' ' + (c[1] + 29) + 'V' + (c[1] + 37) + 'M' + (c[0] + 4) + ' ' + (c[1] + 30) + 'V' + (c[1] + 37), 0.55, P.golk);
    s += k.s('M' + c[0] + ' ' + (c[1] - 21) + 'L' + (c[0] + 19) + ' ' + (c[1] - 2) + 'L' + c[0] + ' ' + (c[1] + 17) + 'L' + (c[0] - 19) + ' ' + (c[1] - 2) + 'Z', 0.7, P.gold);
    s += T(c[0], c[1] + 2, 10, 'Phúc', { f: txt(k, P.gold), w: 800 });
    s += punch(c[0], c[1] - 17);
    /* dây pháo */
    c = [47.5, 116];
    s += '<g transform="translate(' + c[0] + ' ' + c[1] + ') scale(1.1) translate(' + (-c[0]) + ' ' + (-c[1]) + ')">';
    var parts = [{ u: [CAP(c[0], c[1] - 26, c[0], c[1] + 18, 2.4), 'M' + c[0] + ' ' + (c[1] - 20) + 'l-8 -6v12zM' + c[0] + ' ' + (c[1] - 20) + 'l8 -6v12z', E(c[0], c[1] - 20, 3.4, 3.4)], fill: P.gold }];
    var ph = [];
    for (var i = 0; i < 4; i++) { var py = c[1] - 8 + i * 9; ph.push([c[0] - 7, py, -24], [c[0] + 7, py + 3, 24]); }
    ph.forEach(function(q){ parts.push({ d: R(q[0] - 3.2, q[1] - 6, 6.4, 12, 1.3), t: 'rotate(' + q[2] + ' ' + q[0] + ' ' + q[1] + ')', fill: P.red }); });
    s += sticker(parts, k);
    ph.forEach(function(q){ s += '<g transform="rotate(' + q[2] + ' ' + q[0] + ' ' + q[1] + ')">' + k.p(R(q[0] - 3.2, q[1] - 3.8, 6.4, 1.8, 0), P.gold, { w: 0.45 }) + k.p(R(q[0] - 3.2, q[1] + 2, 6.4, 1.8, 0), P.gold, { w: 0.45 }) + '</g>'; });
    s += dot(c[0], c[1] - 20, 2, P.red, k);
    s += punch(c[0], c[1] - 29.5, null) + '</g>';
    /* đồng xu */
    c = [142.5, 110];
    s += sticker([{ d: E(c[0], c[1] + 2, 25, 25), fill: P.gold }], k);
    s += k.s(E(c[0], c[1] + 2, 21, 21), 0.7, P.golk);
    s += k.p(R(c[0] - 6, c[1] - 4, 12, 12, 1), '#fff3c4', { w: 0.7, sc: P.golk });
    s += T(c[0], c[1] - 6.6, 5.4, 'Tết', { f: txt(k, P.redd), w: 800 }) + T(c[0], c[1] + 17, 5.4, '2027', { f: txt(k, P.redd), w: 800 });
    s += bloom(c[0] - 13, c[1] + 2, 3.6, k, 'mai', 0) + bloom(c[0] + 13, c[1] + 2, 3.6, k, 'mai', 30);
    s += punch(c[0], c[1] - 18.5);
    /* cá chép */
    c = [44, 185];
    s += koi(c[0], c[1], k);
    s += punch(c[0] - 1, c[1] - 7);
    /* lồng đèn */
    c = [142.5, 180];
    s += sticker([{ u: [CAP(c[0], c[1] - 30, c[0], c[1] - 22, 3), R(c[0] - 10, c[1] - 23, 20, 6, 2), E(c[0], c[1], 21, 18), R(c[0] - 10, c[1] + 15, 20, 6, 2), CAP(c[0], c[1] + 20, c[0], c[1] + 24, 3), 'M' + (c[0] - 5) + ' ' + (c[1] + 24) + 'H' + (c[0] + 5) + 'L' + (c[0] + 7) + ' ' + (c[1] + 34) + 'H' + (c[0] - 7) + 'Z'], fill: P.red }], k);
    s += k.p(E(c[0], c[1], 21, 18), P.red, { w: 0.8 });
    s += k.s('M' + (c[0] - 11) + ' ' + (c[1] - 15.5) + 'Q' + (c[0] - 19) + ' ' + c[1] + ' ' + (c[0] - 11) + ' ' + (c[1] + 15.5) + 'M' + (c[0] + 11) + ' ' + (c[1] - 15.5) + 'Q' + (c[0] + 19) + ' ' + c[1] + ' ' + (c[0] + 11) + ' ' + (c[1] + 15.5) + 'M' + c[0] + ' ' + (c[1] - 18) + 'V' + (c[1] - 12) + 'M' + c[0] + ' ' + (c[1] + 12) + 'V' + (c[1] + 18), 0.7, P.redd);
    s += k.p(R(c[0] - 10, c[1] - 23, 20, 6, 2), P.gold, { w: 0.7 }) + k.p(R(c[0] - 10, c[1] + 15, 20, 6, 2), P.gold, { w: 0.7 });
    s += k.p('M' + (c[0] - 5) + ' ' + (c[1] + 24) + 'H' + (c[0] + 5) + 'L' + (c[0] + 7) + ' ' + (c[1] + 34) + 'H' + (c[0] - 7) + 'Z', P.gold, { w: 0.7 }) + k.s('M' + (c[0] - 3) + ' ' + (c[1] + 26) + 'V' + (c[1] + 33) + 'M' + c[0] + ' ' + (c[1] + 26) + 'V' + (c[1] + 33) + 'M' + (c[0] + 3) + ' ' + (c[1] + 26) + 'V' + (c[1] + 33), 0.5, P.golk);
    s += k.p(E(c[0], c[1], 8.5, 8.5), P.gold, { w: 0.7 }) + T(c[0], c[1] + 2.6, 7, 'An', { f: txt(k, P.redd), w: 800 });
    s += punch(c[0], c[1] - 27.5);
    s += SC(27.5, 16, 0) + SC(114, 112, 90);
    s += note(222, 'Cắt từng hình, xỏ dây qua lỗ để treo lên cây đào, cây mai của lớp.');
    return s;
  }


  /* ---------- đầu lân ---------- */
  function lanFur(){ var d = []; for (var i = 0; i < 24; i++) { var a = i * 15 * Math.PI / 180; d.push(E(n(70 * Math.cos(a)), n(57 * Math.sin(a)), 11.5, 11.5)); } return d; }
  var LAN_EAR = 'M-38 -46Q-58 -84 -74 -70Q-76 -52 -56 -32Z', LAN_HORN = 'M-7 -48Q-8 -70 0 -84Q8 -70 7 -48Z';
  function lanHead(k, mask, id){
    var s = '', fur = '#fff6dc', red = P.red;
    if (!mask) {
      s += k.p(LAN_EAR, red, { w: 0.9 }) + k.p(LAN_EAR, red, { w: 0.9, t: MIR(0) });
      s += uni(lanFur(), fur, k, 0.9);
      s += k.p(LAN_HORN, P.gold, { w: 0.9 });
    }
    var ein = 'M-51 -55Q-59 -75 -67 -70Q-69 -61 -60 -51Z';
    s += k.p(ein, P.pk, { w: 0.6, ns: k.c }) + k.p(ein, P.pk, { w: 0.6, ns: k.c, t: MIR(0) });
    /* tua lông viền */
    var fl = ''; for (var i = 0; i < 24; i++) { var a = (i * 15 + 7.5) * Math.PI / 180; var dg = i * 15 + 7.5; if (Math.abs(dg - 240) < 18 || Math.abs(dg - 300) < 18 || Math.abs(dg - 270) < 8) continue; fl += 'M' + n(65 * Math.cos(a)) + ' ' + n(52 * Math.sin(a)) + 'L' + n(74 * Math.cos(a)) + ' ' + n(60 * Math.sin(a)); }
    s += k.s(fl, 0.55, '#d9b46a');
    s += k.s('M-5 -64H5M-4 -57H4', 0.7, P.golk);
    s += k.p(E(0, 0, 64, 51), red, { w: 1.1 });
    s += k.s(E(0, 0, 58, 45.5), 1.1, P.gold);
    /* hoa văn trán */
    s += k.p('M-30 -40Q0 -56 30 -40Q0 -47 -30 -40Z', P.gold, { w: 0.6 });
    s += k.p(E(0, -36, 8, 7), '#dff1fb', { w: 0.8, sc: P.golk }) + k.s(E(0, -36, 10, 9), 0.9, P.gold);
    if (k.c) s += '<path d="M-3.4 -38.6l3 -2.2M-2 -35.4l4.4 -3.4" stroke="#fff" stroke-width=".9" stroke-linecap="round"/>';
    /* lông mày */
    [-1, 1].forEach(function(m){ s += uni([E(m * 16, -31, 6.2, 5.2), E(m * 26, -34, 6.6, 5.6), E(m * 36, -31, 6.2, 5.2), E(m * 43, -26, 4.8, 4.2)], fur, k, 0.75); });
    /* mắt */
    [-1, 1].forEach(function(m){
      var x = m * 26;
      s += k.p(E(x, -13, 14.5, 12.5), '#fff', { w: 0.9 });
      if (mask) s += k.p(E(x, -12.5, 11.5, 10), '#1f1a17', { keep: true }) + hole(E(x, -12.5, 9, 7.6), id);
      else s += k.p(E(x, -11.5, 8, 8.5), '#1f1a17', { keep: true }) + hi(x + 3, -15, 2.6) + hi(x - 3, -7.5, 1.2);
    });
    /* mũi, má, miệng */
    s += k.p(E(-43, 13, 8.5, 5.4), P.ck, { ns: k.c, w: 0.6 }) + k.p(E(43, 13, 8.5, 5.4), P.ck, { ns: k.c, w: 0.6 });
    s += k.s('M-56 -4q-6 6 0 12q5 4 8 -1q2 -5 -3 -6M56 -4q6 6 0 12q-5 4 -8 -1q-2 -5 3 -6', 0.9, P.gold);
    s += k.p('M-38 20Q0 58 38 20Q0 31 -38 20Z', '#8c1c1c', { w: 0.9 });
    s += k.p('M-15 35Q0 27 15 35Q0 44 -15 35Z', P.pk, { w: 0.6 });
    s += k.p('M-13 25.6L-12.4 30.2Q-9.6 31.6 -7 30L-6.8 26.8Q-10 26.4 -13 25.6Z', '#fff', { keep: true, w: 0.5 }) + k.p('M13 25.6L12.4 30.2Q9.6 31.6 7 30L6.8 26.8Q10 26.4 13 25.6Z', '#fff', { keep: true, w: 0.5 });
    s += k.p(E(0, 8, 15, 10), P.gold, { w: 0.9 }) + k.p(E(-5.5, 10, 2.8, 2), P.golk, { w: 0.5 }) + k.p(E(5.5, 10, 2.8, 2), P.golk, { w: 0.5 });
    if (k.c) s += '<ellipse cx="-5" cy="3.6" rx="4" ry="2" fill="#fff" opacity=".7"/>';
    return s;
  }

  /* 7. Mặt nạ lân */
  function lanMask(k, id){
    var s = '<g transform="translate(95 108) scale(1.05)">';
    s += sticker([{ d: LAN_EAR, fill: P.red }, { d: LAN_EAR, t: MIR(0), fill: P.red }, { d: LAN_HORN, fill: P.gold }, { u: lanFur(), fill: '#fff6dc' }], k);
    s += lanHead(k, true, id);
    s += punch(-75, 0, 'xỏ dây') + punch(75, 0, 'xỏ dây');
    s += SC(0, 71.5, 180) + SC(-26, -3.5, 0);
    s += '</g>';
    s += note(200, 'Mặt nạ rộng khoảng 18 cm, vừa mặt bé 3 đến 6 tuổi.');
    s += note(206, 'Khoét 2 lỗ mắt, xỏ dây chun qua 2 lỗ hai bên rồi đội lên múa lân.');
    return s;
  }


  /* ---------- tranh tô màu ---------- */
  function ribbon(k, x0, x1, y, h, text, fs){
    var s = '', m = (x0 + x1) / 2;
    s += k.p('M' + (x0 - 10) + ' ' + (y + 4) + 'H' + (x0 + 6) + 'V' + (y + h + 4) + 'H' + (x0 - 10) + 'L' + (x0 - 4) + ' ' + (y + 4 + h / 2) + 'Z', P.redd, { w: 0.8 });
    s += k.p('M' + (x1 + 10) + ' ' + (y + 4) + 'H' + (x1 - 6) + 'V' + (y + h + 4) + 'H' + (x1 + 10) + 'L' + (x1 + 4) + ' ' + (y + 4 + h / 2) + 'Z', P.redd, { w: 0.8 });
    s += k.p('M' + x0 + ' ' + y + 'Q' + m + ' ' + (y - 5) + ' ' + x1 + ' ' + y + 'V' + (y + h) + 'Q' + m + ' ' + (y + h - 5) + ' ' + x0 + ' ' + (y + h) + 'Z', P.red, { w: 0.9 });
    s += TH(m, y + h / 2 + fs * 0.33 - 1.2, fs, text, k, P.gold, { sw: 0.5 });
    return s;
  }
  function burst(x, y, r, k, col){
    var d = ''; for (var i = 0; i < 12; i++) { var a = i * 30 * Math.PI / 180; d += 'M' + n(x + r * 0.35 * Math.cos(a)) + ' ' + n(y + r * 0.35 * Math.sin(a)) + 'L' + n(x + r * Math.cos(a)) + ' ' + n(y + r * Math.sin(a)); }
    var s = k.s(d, 0.9, col);
    for (var j = 0; j < 12; j += 2) { var b = j * 30 * Math.PI / 180; s += dot(x + r * 1.15 * Math.cos(b), y + r * 1.15 * Math.sin(b), 0.9, col, k, true); }
    return s;
  }
  function lantern(cx, cy, w, k){
    var h = w * 0.85, s = k.s('M' + cx + ' 0V' + n(cy - h / 2 - 3), 0.6, '#6b4a3a');
    s += k.p(R(cx - w * 0.25, cy - h / 2 - 3, w * 0.5, 4, 1.2), P.gold, { w: 0.6 }) + k.p(R(cx - w * 0.25, cy + h / 2 - 1, w * 0.5, 4, 1.2), P.gold, { w: 0.6 });
    s += k.p(E(cx, cy, w / 2, h / 2), P.red, { w: 0.8 });
    s += k.s('M' + n(cx - w * 0.22) + ' ' + n(cy - h * 0.44) + 'Q' + n(cx - w * 0.42) + ' ' + cy + ' ' + n(cx - w * 0.22) + ' ' + n(cy + h * 0.44) + 'M' + n(cx + w * 0.22) + ' ' + n(cy - h * 0.44) + 'Q' + n(cx + w * 0.42) + ' ' + cy + ' ' + n(cx + w * 0.22) + ' ' + n(cy + h * 0.44) + 'M' + cx + ' ' + n(cy - h / 2) + 'V' + n(cy + h / 2), 0.6, P.redd);
    s += k.p('M' + n(cx - 3) + ' ' + n(cy + h / 2 + 3) + 'H' + n(cx + 3) + 'L' + n(cx + 4.5) + ' ' + n(cy + h / 2 + 12) + 'H' + n(cx - 4.5) + 'Z', P.gold, { w: 0.6 });
    return s;
  }
  function vaseMai(k){
    var s = '';
    s += branch([[162, 152, 158, 112, 4.2], [158, 112, 150, 78, 3.4], [150, 78, 156, 46, 2.6], [158, 114, 176, 86, 2.8], [176, 86, 180, 62, 2], [151, 82, 136, 64, 2.2], [156, 48, 166, 36, 1.6], [160, 130, 146, 112, 2.2]], k);
    [[156, 44, 7], [166, 34, 5], [137, 62, 6.5], [150, 78, 5.5], [180, 60, 6], [176, 86, 6.5], [146, 110, 6], [160, 100, 5], [168, 126, 5.5], [142, 90, 4.4]].forEach(function(q, i){ s += bloom(q[0], q[1], q[2], k, 'mai', i * 23); });
    s += lf(158, 120, 8, 20, k) + lf(150, 70, 7, 200, k) + lf(170, 98, 7, -40, k);
    s += k.p('M152 152Q150 158 154 162Q144 172 146 186Q148 200 162 200Q176 200 178 186Q180 172 170 162Q174 158 172 152Z', '#3f86c8', { w: 0.9 });
    s += k.p(R(150, 149, 24, 5, 2), '#2d6aa6', { w: 0.7 });
    s += k.s('M150 176Q156 171 162 176T174 176M152 190Q157 186 162 190T172 190', 0.8, '#fff');
    s += bloom(162, 183, 4.4, k, 'mai', 0, { col: '#fff' });
    return s;
  }
  function trayFruits(k){
    var s = '';
    /* nải chuối */
    var bn = 'M-5 0C-15 -20 -17 -46 -9 -66Q-6 -71 -2 -68C-7 -48 -3 -22 7 0Z';
    s += k.p(R(89, 140, 12, 12, 3), '#8fb83a', { w: 0.8 });
    [-50, -29, -8, 13, 34, 55].forEach(function(a){ s += k.p(bn, '#f7d84a', { w: 0.85, t: 'translate(95 148) rotate(' + a + ')' }) + k.s('M-7.6 -68l1.6 -3.4', 1.6, '#5d4a1e', ' transform="translate(95 148) rotate(' + a + ')"'); });
    /* đu đủ */
    s += '<g transform="rotate(-28 62 126)">' + k.p(E(62, 126, 25, 14), '#ffa83c', { w: 0.9 }) + k.s('M42 124Q62 118 82 124M44 131Q62 128 80 131', 0.7, '#7aa83a') + k.p(E(86, 126, 3, 3.6), '#7aa83a', { w: 0.6 }) + '</g>';
    /* xoài */
    s += k.p('M114 128C116 116 134 112 144 120C152 128 148 142 136 143C124 144 112 138 114 128Z', '#ffd24a', { w: 0.9 }) + k.s('M141 118q4 -5 8 -5', 0.9, P.br) + lf(146, 114, 8, -30, k);
    if (k.c) s += '<ellipse cx="124" cy="124" rx="5" ry="2.6" fill="#fff" opacity=".55" transform="rotate(-25 124 124)"/>';
    /* bưởi mặt cười */
    s += k.p(E(95, 120, 27, 25), '#a9d65a', { w: 1 });
    s += k.s('M95 95q2 -5 6 -6', 1, P.br) + lf(101, 90, 10, -20, k) + lf(93, 92, 8, 200, k);
    s += k.p(E(86, 118, 3, 3.8), '#2b1a10', { keep: true }) + k.p(E(104, 118, 3, 3.8), '#2b1a10', { keep: true }) + hi(87, 116.6, 1.1) + hi(105, 116.6, 1.1);
    s += k.s('M90 126Q95 131 100 126', 1.1, '#5d3a1a');
    s += k.p(E(79, 125, 4.2, 2.6), P.ck, { ns: k.c, w: 0.5 }) + k.p(E(111, 125, 4.2, 2.6), P.ck, { ns: k.c, w: 0.5 });
    if (k.c) s += '<ellipse cx="82" cy="106" rx="6" ry="3" fill="#fff" opacity=".5" transform="rotate(-30 82 106)"/>';
    /* mãng cầu */
    s += k.p(E(66, 150, 14, 13), '#8cc06a', { w: 0.9 });
    var bm = ''; for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) { var x = 58 + c * 8 + (r % 2) * 4 - 2, y = 142 + r * 7; bm += 'M' + (x - 3.4) + ' ' + y + 'Q' + x + ' ' + (y + 3.6) + ' ' + (x + 3.4) + ' ' + y; }
    s += k.s(bm, 0.7, '#4f8a3a') + k.s('M66 137q-1 -4 2 -6', 1, P.br);
    /* quýt */
    [[112, 152], [124, 150], [118, 145]].forEach(function(q){ s += k.p(E(q[0], q[1], 7.5, 7), P.org, { w: 0.8 }) + dot(q[0], q[1] - 6.4, 0.9, P.grn3, k); });
    s += lf(124, 143, 8, -50, k);
    return s;
  }
  function coloringFruit(k){
    var s = '';
    s += ribbon(k, 36, 154, 8, 17, 'Chúc Mừng Năm Mới', 9.6);
    s += burst(14, 16, 9, k, P.gold) + burst(176, 16, 9, k, P.pkd);
    s += lantern(20, 60, 22, k) + lantern(46, 44, 15, k);
    s += vaseMai(k);
    s += trayFruits(k);
    /* mâm bồng */
    s += k.p('M44 160Q48 182 95 183Q142 182 146 160Z', P.red, { w: 1 });
    s += k.p(E(95, 160, 51, 5.5), P.gold, { w: 0.9 });
    s += k.s('M54 169Q60 165 66 169T78 169M112 169Q118 165 124 169T136 169', 0.8, P.gold);
    s += dot(95, 172, 3.4, P.gold, k);
    s += k.p(R(88, 183, 14, 9, 1), P.redd, { w: 0.9 });
    s += k.p('M70 202Q72 192 95 191Q118 192 120 202Z', P.gold, { w: 0.9 });
    /* bánh chưng */
    s += banhChung(32, 186, 30, k, false) + banhChung(32, 160, 24, k, true);
    /* bàn */
    s += k.p(R(4, 201, 182, 8, 2.5), '#b9773e', { w: 1 });
    s += k.p(R(12, 209, 166, 20, 1), P.red, { w: 1 });
    s += k.s('M20 219H170', 0.8, P.gold) + bloom(95, 219, 5, k, 'mai', 0, { col: P.gold });
    [40, 150].forEach(function(x){ s += k.p(STAR(x, 219, 4, 0, 0.45), P.gold, { w: 0.5 }); });
    return s;
  }
  function coloringLan(k){
    var s = '';
    s += burst(40, 16, 10, k, P.gold) + burst(150, 16, 10, k, P.pkd) + burst(160, 120, 7, k, P.blue) + burst(28, 118, 7, k, P.teal);
    s += lantern(14, 40, 16, k) + lantern(178, 40, 16, k);
    /* thân lân */
    var hem = '';
    for (var i = 0; i < 7; i++) hem += 'Q' + n(54.4 + i * 14.6) + ' 186 ' + n(61.7 + i * 14.6) + ' 179';
    s += k.p('M54 132Q44 156 47 179' + hem + 'Q160 156 148 132Z', P.red, { w: 1 });
    var sc = ''; for (var r = 0; r < 3; r++) for (var c = 0; c < 7; c++) { var x = 62 + c * 12 + (r % 2) * 6, y = 150 + r * 9; if (x > 140) continue; sc += 'M' + (x - 4.6) + ' ' + y + 'Q' + x + ' ' + (y + 5.6) + ' ' + (x + 4.6) + ' ' + y; }
    s += k.s(sc, 0.8, P.gold);
    s += uni([E(166, 150, 8, 8), E(172, 160, 7, 7), E(164, 164, 6, 6)], '#fff6dc', k, 0.8);
    /* chân người múa */
    [76, 114].forEach(function(x){
      s += k.p('M' + (x - 9) + ' 211Q' + (x - 9) + ' 204 ' + x + ' 204Q' + (x + 11) + ' 204 ' + (x + 12) + ' 211Z', '#3a3a3a', { w: 0.8 });
      s += k.p(R(x - 7, 183, 14, 16, 3), P.gold, { w: 0.9 });
      s += uni([E(x - 6, 200, 4.5, 3.6), E(x, 201, 5, 3.6), E(x + 6, 200, 4.5, 3.6)], '#fff6dc', k, 0.7);
    });
    /* đầu lân */
    s += '<g transform="translate(95 96) scale(.84)">' + lanHead(k, false) + '</g>';
    /* trống */
    s += k.s('M8 164L26 178M38 162L22 178', 1.6, P.br);
    s += dot(8, 164, 2.2, P.red, k) + dot(38, 162, 2.2, P.red, k);
    s += k.p('M6 186V206Q23 213 40 206V186Z', P.red, { w: 0.9 });
    s += k.p(E(23, 186, 17, 5.4), '#ffe6b0', { w: 0.9 });
    s += k.s('M6 191Q23 197 40 191M6 202Q23 208 40 202', 0.8, P.gold);
    [11, 17, 23, 29, 35].forEach(function(x){ s += dot(x, 197 + (x === 23 ? 2.6 : (x === 17 || x === 29 ? 2 : 0)), 0.8, P.gold, k); });
    /* chũm chọe */
    [[160, 196, -20], [174, 206, 20]].forEach(function(q){ s += '<g transform="rotate(' + q[2] + ' ' + q[0] + ' ' + q[1] + ')">' + k.p(E(q[0], q[1], 12, 12), P.gold, { w: 0.8 }) + k.s(E(q[0], q[1], 8, 8), 0.6, P.golk) + k.p(E(q[0], q[1], 3.5, 3.5), '#ffe08a', { w: 0.6 }) + '</g>'; });
    s += k.p('M164 184q4 -8 10 -6q-2 6 -10 6zM164 184q-6 -7 -12 -4q3 6 12 4z', P.red, { w: 0.6 });
    s += ribbon(k, 50, 140, 216, 12, 'Múa lân đón Tết', 7.6);
    return s;
  }


  /* 8. Câu đối đỏ */
  function cauDoi(k){
    var s = '';
    /* hoành phi */
    s += piece(R(8, 6, 174, 28, 2), P.red, k);
    s += k.s(R(12, 10, 166, 20, 1.5), 0.8, P.gold);
    s += TH(95, 25.6, 14, 'Mừng Xuân', k, P.gold);
    s += bloom(40, 20, 5.5, k, 'mai', 0) + bloom(150, 20, 5.5, k, 'mai', 30);
    s += punch(19, 20) + punch(171, 20);
    /* 2 vế */
    [[8, 'An', 'khang'], [144, 'Thịnh', 'vượng']].forEach(function(q){
      var x = q[0], cx = x + 19;
      s += piece(R(x, 42, 38, 170, 2), P.red, k);
      s += k.s(R(x + 3.5, 45.5, 31, 163, 1.5), 0.8, P.gold);
      s += punch(cx, 52);
      s += bloom(cx, 66, 6, k, 'mai', 10);
      s += TH(cx, q[1].length > 2 ? 100 : 104, q[1].length > 2 ? 9.4 : 17, q[1], k, P.gold);
      s += k.p(STAR(cx, 120, 3, 0, 0.45), P.gold, { w: 0.5 });
      s += TH(cx, 146, 9.4, q[2], k, P.gold);
      s += bloom(cx, 172, 6, k, 'mai', 40);
      s += k.p('M' + (cx - 7) + ' 186H' + (cx + 7) + 'L' + (cx + 9) + ' 202H' + (cx - 9) + 'Z', P.gold, { w: 0.6 }) + k.p(R(cx - 8, 183, 16, 4, 1.5), P.redd, { w: 0.6 }) + k.s('M' + (cx - 5) + ' 189V200M' + cx + ' 189V200M' + (cx + 5) + ' 189V200', 0.5, P.golk);
    });
    /* chữ Phúc hình thoi */
    var c = 'M95 42L137 84L95 126L53 84Z';
    s += piece(c, P.red, k);
    s += k.s('M95 49L130 84L95 119L60 84Z', 0.9, P.gold);
    s += TH(95, 90.5, 17, 'Phúc', k, P.gold);
    s += bloom(95, 58, 4.6, k, 'mai', 0) + bloom(95, 110, 4.6, k, 'mai', 30);
    s += punch(95, 64.5);
    /* bé tập viết */
    s += '<rect x="52" y="134" width="86" height="76" rx="5" fill="' + (k.c ? '#fff6e3' : '#fff') + '" stroke="' + (k.c ? '#e9b44c' : '#9a9a9a') + '" stroke-width=".7"/>';
    s += T(95, 142.5, 4, 'Bé tập viết chữ', { f: txt(k, P.redd), w: 800 });
    [[163, 'Phúc'], [186, 'Tết'], [207, 'An']].forEach(function(q, i){
      var y = q[0];
      s += '<path d="M57 ' + y + 'H133M57 ' + (y - 9.4) + 'H133" stroke="' + (k.c ? '#f0c9a0' : '#c8c8c8') + '" stroke-width=".45"/>';
      s += T(i === 0 ? 70 : 68, y, 10.5, q[1], { f: k.c ? '#d9362f' : '#555', w: 700 });
      s += i === 0 ? TD(114, y, 10.5, q[1], { c: '#666', sw: 0.7 }) : TD(96, y, 10.5, q[1], { c: '#666', sw: 0.7 }) + TD(121, y, 10.5, q[1], { c: '#666', sw: 0.7 });
    });
    s += SC(8, 70, 90) + SC(76.5, 60.5, 45);
    s += note(220, 'Bé tô chữ trên câu đối và tập viết. Cắt rời từng tấm, đục lỗ, xỏ dây treo.');
    return s;
  }

  /* 9. Quạt giấy xòe tròn */
  function fanStrip(k, y0, h, cA, cB, type, last){
    var x0 = 5, N = 18, w = 10, s = '', top = 'M' + x0 + ' ' + (y0 + h) + 'V' + (y0 + 4);
    for (var i = 0; i < N; i++) top += 'Q' + (x0 + i * w + w / 2) + ' ' + (y0 - 3) + ' ' + (x0 + (i + 1) * w) + ' ' + (y0 + 4);
    top += 'V' + (y0 + h) + 'Z';
    s += piece(top, cA, k);
    for (var j = 0; j < N; j++) if (j % 2) s += k.p('M' + (x0 + j * w) + ' ' + (y0 + 4) + 'Q' + (x0 + j * w + w / 2) + ' ' + (y0 - 3) + ' ' + (x0 + (j + 1) * w) + ' ' + (y0 + 4) + 'V' + (y0 + h) + 'H' + (x0 + j * w) + 'Z', cB, { ns: true });
    /* dải sóng */
    var wy = y0 + h * 0.62, wave = 'M' + x0 + ' ' + wy;
    for (var m = 0; m < N; m++) wave += 'Q' + (x0 + m * w + 5) + ' ' + (wy + (m % 2 ? 3 : -3)) + ' ' + (x0 + (m + 1) * w) + ' ' + wy;
    s += k.p(wave + 'V' + (wy + 9) + 'H' + x0 + 'Z', '#fff6dc', { ns: k.c, w: 0.6 });
    if (!k.c) s += k.s('M' + x0 + ' ' + (wy + 9) + 'H' + (x0 + N * w), 0.6);
    for (var q = 0; q < (last ? 8 : 9); q++) s += bloom(x0 + 10 + q * 20, y0 + 17 + (q % 2) * 12, 7, k, type, q * 25);
    for (var r = 0; r < 9; r++) s += dot(x0 + 15 + r * 20, wy + 4.5, 1.6, P.red, k, true);
    s += k.p(R(x0, y0 + h - 12, N * w, 12, 0), '#ffe6a8', { ns: k.c, w: 0.5 });
    if (last) { var gx = x0 + (N - 1) * w; s += glueIn('M' + gx + ' ' + (y0 + 4) + 'Q' + (gx + w / 2) + ' ' + (y0 - 3) + ' ' + (gx + w) + ' ' + (y0 + 4) + 'V' + (y0 + h) + 'H' + gx + 'Z', gx + w / 2, y0 + h / 2 - 6, 90); }
    for (var t = 1; t < N; t++) s += fold('M' + (x0 + t * w) + ' ' + (y0 + 4) + 'V' + (y0 + h));
    s += T(90, y0 + h - 4, 3.2, 'phần này gấp chụm lại làm cán quạt', { f: '#8a6a2a', w: 600 });
    return s;
  }
  function fanPage(k){
    var s = '';
    s += fanStrip(k, 8, 90, P.red, '#ff6f5a', 'mai', true);
    s += fanStrip(k, 108, 90, P.pkd, P.pk, 'dao', false);
    s += SC(5, 60, 90) + SC(5, 160, 90);
    s += note(208, 'Gấp xếp từng dải theo nét chấm như gấp quạt, kẹp chặt đáy bằng que kem.');
    s += note(214, 'Dán ô xám của dải đỏ vào mép dải hồng rồi xòe ra thành quạt tròn.');
    return s;
  }

  /* 10. Thiệp chúc Tết: hai bé áo dài */
  function kid(cx, cy, k, girl){
    var s = '', ao = girl ? '#f05a7e' : '#3f86c8', ao2 = girl ? '#ffd23f' : '#ffd23f', skin = P.skin, hair = '#3a2417';
    s += k.p(E(cx - 5, cy + 45, 4.6, 2.6), '#3a3a3a', { w: 0.6 }) + k.p(E(cx + 5, cy + 45, 4.6, 2.6), '#3a3a3a', { w: 0.6 });
    s += k.p(R(cx - 8, cy + 30, 16, 14, 2), '#fff', { w: 0.7 });
    s += k.p('M' + (cx - 9) + ' ' + (cy + 11) + 'L' + (cx - 15) + ' ' + (cy + 42) + 'H' + (cx + 15) + 'L' + (cx + 9) + ' ' + (cy + 11) + 'Q' + cx + ' ' + (cy + 15) + ' ' + (cx - 9) + ' ' + (cy + 11) + 'Z', ao, { w: 0.9 });
    s += k.s('M' + cx + ' ' + (cy + 15) + 'V' + (cy + 42), 0.6, '#00000033'.slice(0, 7));
    s += k.p('M' + (cx - 4) + ' ' + (cy + 12) + 'L' + cx + ' ' + (cy + 16) + 'L' + (cx + 4) + ' ' + (cy + 12) + 'Z', ao2, { w: 0.5 });
    /* tay chắp */
    s += k.p('M' + (cx - 11) + ' ' + (cy + 14) + 'Q' + (cx - 14) + ' ' + (cy + 24) + ' ' + (cx - 3) + ' ' + (cy + 25) + 'L' + (cx - 3) + ' ' + (cy + 20) + 'Q' + (cx - 8) + ' ' + (cy + 20) + ' ' + (cx - 8) + ' ' + (cy + 15) + 'Z', ao, { w: 0.7 });
    s += k.p('M' + (cx + 11) + ' ' + (cy + 14) + 'Q' + (cx + 14) + ' ' + (cy + 24) + ' ' + (cx + 3) + ' ' + (cy + 25) + 'L' + (cx + 3) + ' ' + (cy + 20) + 'Q' + (cx + 8) + ' ' + (cy + 20) + ' ' + (cx + 8) + ' ' + (cy + 15) + 'Z', ao, { w: 0.7 });
    s += k.p(E(cx, cy + 22, 4, 4.4), skin, { w: 0.7 });
    if (girl) s += uni([E(cx - 11, cy - 1, 5, 9), E(cx + 11, cy - 1, 5, 9)], hair, k, 0.7);
    s += k.p(E(cx, cy, 13, 12.5), skin, { w: 0.9 });
    if (girl) {
      s += k.p('M' + (cx - 13) + ' ' + (cy + 1) + 'Q' + (cx - 14) + ' ' + (cy - 14) + ' ' + cx + ' ' + (cy - 13.5) + 'Q' + (cx + 14) + ' ' + (cy - 14) + ' ' + (cx + 13) + ' ' + (cy + 1) + 'Q' + (cx + 9) + ' ' + (cy - 7) + ' ' + (cx + 2) + ' ' + (cy - 6) + 'Q' + (cx - 6) + ' ' + (cy - 5) + ' ' + (cx - 13) + ' ' + (cy + 1) + 'Z', hair, { w: 0.7 });
      s += k.p('M' + (cx - 13) + ' ' + (cy - 7) + 'Q' + (cx - 12) + ' ' + (cy - 19) + ' ' + cx + ' ' + (cy - 19) + 'Q' + (cx + 12) + ' ' + (cy - 19) + ' ' + (cx + 13) + ' ' + (cy - 7) + 'Q' + cx + ' ' + (cy - 13) + ' ' + (cx - 13) + ' ' + (cy - 7) + 'Z', P.red, { w: 0.8 });
      s += k.s('M' + (cx - 10) + ' ' + (cy - 13) + 'Q' + cx + ' ' + (cy - 17) + ' ' + (cx + 10) + ' ' + (cy - 13), 0.6, P.gold);
    } else {
      s += k.p('M' + (cx - 13) + ' ' + (cy - 2) + 'Q' + (cx - 8) + ' ' + (cy - 8) + ' ' + cx + ' ' + (cy - 7) + 'Q' + (cx + 8) + ' ' + (cy - 8) + ' ' + (cx + 13) + ' ' + (cy - 2) + 'Q' + (cx + 14) + ' ' + (cy - 10) + ' ' + (cx + 10) + ' ' + (cy - 12) + 'H' + (cx - 10) + 'Q' + (cx - 14) + ' ' + (cy - 10) + ' ' + (cx - 13) + ' ' + (cy - 2) + 'Z', hair, { w: 0.7 });
      s += k.p('M' + (cx - 13) + ' ' + (cy - 9) + 'Q' + (cx - 13) + ' ' + (cy - 21) + ' ' + cx + ' ' + (cy - 21) + 'Q' + (cx + 13) + ' ' + (cy - 21) + ' ' + (cx + 13) + ' ' + (cy - 9) + 'Q' + cx + ' ' + (cy - 13) + ' ' + (cx - 13) + ' ' + (cy - 9) + 'Z', '#ffc93c', { w: 0.8 });
      s += k.s('M' + (cx - 12) + ' ' + (cy - 13) + 'Q' + cx + ' ' + (cy - 18) + ' ' + (cx + 12) + ' ' + (cy - 13) + 'M' + (cx - 10) + ' ' + (cy - 17) + 'Q' + cx + ' ' + (cy - 21) + ' ' + (cx + 10) + ' ' + (cy - 17), 0.6, P.golk);
    }
    s += k.p(E(cx - 4.6, cy + 1, 1.8, 2.3), '#2b1a10', { keep: true }) + k.p(E(cx + 4.6, cy + 1, 1.8, 2.3), '#2b1a10', { keep: true }) + hi(cx - 4, cy, 0.7) + hi(cx + 5.2, cy, 0.7);
    s += k.p(E(cx - 8.4, cy + 5, 2.6, 1.6), P.ck, { ns: k.c, w: 0.4 }) + k.p(E(cx + 8.4, cy + 5, 2.6, 1.6), P.ck, { ns: k.c, w: 0.4 });
    s += k.p('M' + (cx - 2.6) + ' ' + (cy + 6) + 'Q' + cx + ' ' + (cy + 9.4) + ' ' + (cx + 2.6) + ' ' + (cy + 6) + 'Z', '#d9534f', { w: 0.5 });
    return s;
  }
  function cardTet(k){
    var b = '';
    b += TH(95, 30, 11, 'Chúc Mừng Năm Mới', k, P.red, { sc: P.redd });
    b += T(95, 41, 5, 'Xuân Đinh Mùi 2027', { f: txt(k, P.golk), w: 800 });
    b += T(95, 55, 4.2, 'Con chúc ông bà, bố mẹ năm mới', { f: '#444', w: 600 }) + T(95, 62, 4.2, 'mạnh khỏe, vui vẻ, hạnh phúc!', { f: '#444', w: 600 });
    b += T(95, 76, 4.2, esc(k.school), { f: txt(k, '#2a7f88'), w: 700 });
    b += T(95, 90, 4.2, 'Con: ……………………………', { f: '#444', w: 600 });
    b += bloom(22, 22, 6, k, 'mai', 0) + bloom(168, 22, 6, k, 'dao', 20) + bloom(22, 90, 5, k, 'dao', 10) + bloom(168, 90, 5, k, 'mai', 30);
    var f = '';
    f += branch([[6, 118, 26, 124, 2.6], [26, 124, 44, 120, 2], [20, 122, 22, 134, 1.6]], k) + branch([[184, 118, 164, 124, 2.6], [164, 124, 146, 120, 2], [170, 122, 168, 134, 1.6]], k);
    f += bloom(16, 120, 6, k, 'mai', 0) + bloom(36, 123, 5.4, k, 'mai', 30) + bloom(46, 119, 4, k, 'mai', 10) + bloom(22, 135, 4.4, k, 'mai', 20);
    f += bloom(174, 120, 6, k, 'dao', 0) + bloom(154, 123, 5.4, k, 'dao', 30) + bloom(144, 119, 4, k, 'dao', 10) + bloom(168, 135, 4.4, k, 'dao', 20);
    f += TH(95, 129, 8.4, 'Chúc Mừng Năm Mới', k, P.red, { sc: P.redd });
    f += kid(72, 160, k, false) + kid(118, 160, k, true);
    f += k.s('M95 140V160', 0.6, '#6b4a3a') + lantern2(95, 166, k);
    f += k.s('M35 150V204M155 150V204', 0.8, P.redd) + dot(35, 150, 2.4, P.gold, k) + dot(155, 150, 2.4, P.gold, k);
    [160, 172, 184, 196].forEach(function(y, i){ var d = i % 2 ? 3.4 : -3.4; f += phao(35 + d, y, 6, 11, d * 4, k) + phao(155 - d, y, 6, 11, -d * 4, k); });
    return foldCard(k, b, f, '#fff5e0') + note(222, 'Bé tô màu, viết tên. Cắt theo nét đứt, gấp đôi theo nét chấm, tặng ông bà, bố mẹ.');
  }
  function lantern2(cx, cy, k){
    return k.p(R(cx - 3.5, cy - 9, 7, 3, 1), P.gold, { w: 0.5 }) + k.p(E(cx, cy, 7.5, 6.5), P.red, { w: 0.7 }) + k.p(R(cx - 3.5, cy + 6, 7, 3, 1), P.gold, { w: 0.5 }) + k.p('M' + (cx - 2) + ' ' + (cy + 9) + 'H' + (cx + 2) + 'L' + (cx + 3) + ' ' + (cy + 15) + 'H' + (cx - 3) + 'Z', P.gold, { w: 0.5 });
  }

  /* 11. Hộp bánh chưng 3D */
  function bcFace(x, y, a, k, kind){
    var s = k.p(R(x, y, a, a, 0), P.grn, { ns: true });
    s += k.p(R(x + 4, y + 4, a - 8, a - 8, 2), P.grn2, { ns: k.c, w: 0.5 });
    var vein = ''; for (var i = 1; i < 4; i++) vein += 'M' + (x + 7) + ' ' + (y + i * a / 4) + 'q' + (a / 4) + ' -3 ' + (a / 2 - 7) + ' 0';
    if (kind !== 'front') s += k.s(vein, 0.4, P.grn3);
    var bw = 3.6;
    if (kind === 'front') {
      s += k.p(R(x, y + 7, a, bw, 0), P.lat, { w: 0.5 }) + k.p(R(x + a * 0.3 - bw / 2, y, bw, a, 0), P.lat, { w: 0.5 }) + k.p(R(x + a * 0.7 - bw / 2, y, bw, a, 0), P.lat, { w: 0.5 });
      var cx = x + a / 2, fy = y + a * 0.62;
      s += k.p(E(cx - 7.5, fy - 2, 2.6, 3.2), '#1f2a14', { keep: true }) + k.p(E(cx + 7.5, fy - 2, 2.6, 3.2), '#1f2a14', { keep: true }) + hi(cx - 6.6, fy - 3.4, 1) + hi(cx + 8.4, fy - 3.4, 1);
      s += k.p(E(cx - 14, fy + 3, 3.4, 2.2), P.ck, { ns: k.c, w: 0.4 }) + k.p(E(cx + 14, fy + 3, 3.4, 2.2), P.ck, { ns: k.c, w: 0.4 });
      s += k.p('M' + (cx - 4) + ' ' + (fy + 3) + 'Q' + cx + ' ' + (fy + 10) + ' ' + (cx + 4) + ' ' + (fy + 3) + 'Z', '#c0392b', { w: 0.5 });
    } else {
      [0.3, 0.7].forEach(function(f){ s += k.p(R(x + a * f - bw / 2, y, bw, a, 0), P.lat, { w: 0.5 }) + k.p(R(x, y + a * f - bw / 2, a, bw, 0), P.lat, { w: 0.5 }); });
    }
    if (kind === 'top') s += '<g transform="rotate(45 ' + (x + a / 2) + ' ' + (y + a / 2) + ')">' + k.p(R(x + a / 2 - 9, y + a / 2 - 9, 18, 18, 1), P.red, { w: 0.7 }) + '</g>' + T(x + a / 2, y + a / 2 + 2.6, 7, 'Tết', { f: txt(k, P.gold), w: 800 });
    return s;
  }
  function boxBC(k){
    var a = 46, X = 72, s = '', y = [16, 62, 108, 154];
    var tab = function(x, yy, side){ var d = side < 0 ? 'M' + x + ' ' + yy + 'L' + (x - 9) + ' ' + (yy + 6) + 'V' + (yy + a - 6) + 'L' + x + ' ' + (yy + a) + 'Z' : 'M' + x + ' ' + yy + 'L' + (x + 9) + ' ' + (yy + 6) + 'V' + (yy + a - 6) + 'L' + x + ' ' + (yy + a) + 'Z'; return glue(d, x + side * 4.5, yy + a / 2, 90); };
    s += tab(X, y[2], -1) + tab(X + a, y[2], 1) + tab(X, y[3], -1) + tab(X + a, y[3], 1);
    s += piece('M' + X + ' ' + y[0] + 'L' + (X + 4) + ' 6Q' + (X + 5) + ' 4 ' + (X + 8) + ' 4H' + (X + a - 8) + 'Q' + (X + a - 5) + ' 4 ' + (X + a - 4) + ' 6L' + (X + a) + ' ' + y[0] + 'Z', P.grn2, k);
    s += T(X + a / 2, 11.6, 3.2, 'cài vào trong', { f: txt(k, '#2f5a2a'), w: 700 });
    var out = 'M' + X + ' ' + y[0] + 'H' + (X + a) + 'V' + y[1] + 'H' + (X + 2 * a) + 'V' + y[2] + 'H' + (X + a) + 'V' + (y[3] + a) + 'H' + X + 'V' + y[2] + 'H' + (X - a) + 'V' + y[1] + 'H' + X + 'Z';
    s += piece(out, P.grn, k);
    s += bcFace(X, y[0], a, k, 'top') + bcFace(X, y[1], a, k, 'front') + bcFace(X, y[2], a, k, 'side') + bcFace(X, y[3], a, k, 'side') + bcFace(X - a, y[1], a, k, 'side') + bcFace(X + a, y[1], a, k, 'side');
    s += '<path d="' + out + '" fill="none" stroke="#2d2d2d" stroke-width="0.75" stroke-dasharray="2.4 1.5" stroke-linejoin="round"/>';
    s += fold('M' + X + ' ' + y[0] + 'H' + (X + a) + 'M' + X + ' ' + y[1] + 'H' + (X + a) + 'M' + X + ' ' + y[2] + 'H' + (X + a) + 'M' + X + ' ' + y[3] + 'H' + (X + a) + 'M' + X + ' ' + y[1] + 'V' + y[2] + 'M' + (X + a) + ' ' + y[1] + 'V' + y[2] + 'M' + X + ' ' + y[2] + 'V' + (y[3] + a) + 'M' + (X + a) + ' ' + y[2] + 'V' + (y[3] + a));
    s += SC(X - a, y[1] + 30, 90);
    /* hướng dẫn nhỏ hai bên */
    s += bloom(30, 128, 7, k, 'mai', 0) + bloom(46, 142, 5, k, 'mai', 30) + bloom(160, 128, 7, k, 'dao', 0) + bloom(146, 142, 5, k, 'dao', 30);
    s += T(30, 30, 4, 'Hộp bánh chưng', { f: txt(k, P.grn3), w: 800 }) + T(30, 36, 3.4, 'đựng quà Tết', { f: '#666', w: 600 });
    s += T(160, 30, 3.4, 'Cạnh 4,6 cm', { f: '#666', w: 600 });
    /* hộp thành phẩm */
    var ix = 30, iy = 182, q = 13;
    s += k.p('M' + ix + ' ' + (iy - q) + 'L' + (ix + q * 1.4) + ' ' + (iy - q * 1.6) + 'L' + (ix + q * 0.4) + ' ' + (iy - q * 2.2) + 'L' + (ix - q) + ' ' + (iy - q * 1.6) + 'Z', P.grn2, { w: 0.8 });
    s += k.p('M' + (ix - q) + ' ' + (iy - q * 1.6) + 'L' + ix + ' ' + (iy - q) + 'V' + (iy + q * 0.6) + 'L' + (ix - q) + ' ' + iy + 'Z', P.grn3, { w: 0.8 });
    s += k.p('M' + ix + ' ' + (iy - q) + 'L' + (ix + q * 1.4) + ' ' + (iy - q * 1.6) + 'V' + iy + 'L' + ix + ' ' + (iy + q * 0.6) + 'Z', P.grn, { w: 0.8 });
    s += k.s('M' + (ix + q * 0.7) + ' ' + (iy - q * 1.3) + 'V' + (iy + q * 0.3) + 'M' + ix + ' ' + (iy - q * 0.2) + 'L' + (ix + q * 1.4) + ' ' + (iy - q * 0.8) + 'M' + (ix - q * 0.5) + ' ' + (iy - q * 1.3) + 'V' + (iy + q * 0.3) + 'M' + (ix - q * 0.5) + ' ' + (iy - q * 1.3) + 'L' + (ix + q * 0.9) + ' ' + (iy - q * 1.9), 1.6, P.lat);
    s += T(ix + 3, iy + 16, 3.4, 'Hộp gấp xong', { f: '#666', w: 600 });
    s += banhChung(160, 184, 24, k, true) + T(160, 204, 3.4, 'Bé bánh chưng', { f: '#666', w: 600 });
    s += note(212, 'Cắt theo nét đứt, gấp các nét chấm. Dán 4 mép xám vào trong 2 mặt bên.');
    s += note(218, 'Bỏ kẹo, quà vào rồi đóng nắp, cài mép nắp vào trong hộp.');
    return s;
  }

  /* 12. Dây cờ đuôi nheo hình Tết */
  function flagArt(i, cx, cy, k){
    if (i === 0) return bloom(cx, cy, 13, k, 'mai', 0);
    if (i === 1) return bloom(cx, cy, 13, k, 'dao', 10);
    if (i === 2) return banhChung(cx, cy, 25, k, true);
    if (i === 3) return '<g transform="translate(' + cx + ' ' + (cy + 1) + ') scale(.56)">' + goat(0, 0, k) + '</g>';
    if (i === 4) return k.p(R(cx - 10, cy - 13, 20, 27, 2), P.red, { w: 0.8 }) + k.p('M' + (cx - 10) + ' ' + (cy - 11) + 'Q' + (cx - 10) + ' ' + (cy - 13) + ' ' + (cx - 8) + ' ' + (cy - 13) + 'H' + (cx + 8) + 'Q' + (cx + 10) + ' ' + (cy - 13) + ' ' + (cx + 10) + ' ' + (cy - 11) + 'V' + (cy - 5) + 'L' + cx + ' ' + (cy + 1) + 'L' + (cx - 10) + ' ' + (cy - 5) + 'Z', P.redd, { w: 0.6 }) + dot(cx, cy + 1, 3, P.gold, k) + T(cx, cy + 11, 4.6, 'Lộc', { f: txt(k, P.gold), w: 800 });
    var z = k.s('M' + cx + ' ' + (cy - 14) + 'V' + (cy + 12), 0.9, P.redd) + k.p('M' + cx + ' ' + (cy - 12) + 'l-5 -3.4v6.8zM' + cx + ' ' + (cy - 12) + 'l5 -3.4v6.8z', P.red, { w: 0.6 }) + dot(cx, cy - 12, 2, P.gold, k);
    [-4, 4, 12].forEach(function(y, j){ z += phao(cx - 5.5, cy + y - 2, 6, 10, -20, k) + phao(cx + 5.5, cy + y + 1, 6, 10, 20, k); });
    return z;
  }
  function flagSheet(k){
    var s = '', W = 55, cols = [34, 95, 156], rows = [6, 110], bg = [P.red, P.pkd, P.grn, P.org, P.teal, '#7d5cc6'], H = 96;
    var ix = 0;
    rows.forEach(function(y0){
      cols.forEach(function(cx){
        var i = ix++, x0 = cx - W / 2, x1 = cx + W / 2, yt = y0 + 11;
        s += glue(R(x0, y0, W, 11, 0), cx, y0 + 5.5);
        s += piece('M' + x0 + ' ' + yt + 'H' + x1 + 'L' + (cx + 2.5) + ' ' + (y0 + H - 2) + 'Q' + cx + ' ' + (y0 + H + 1) + ' ' + (cx - 2.5) + ' ' + (y0 + H - 2) + 'Z', bg[i], k);
        s += fold('M' + x0 + ' ' + yt + 'H' + x1);
        s += k.s('M' + (x0 + 6) + ' ' + (yt + 4) + 'H' + (x1 - 6) + 'L' + cx + ' ' + (y0 + H - 10) + 'Z', 0.6, '#fff', ' stroke-dasharray="1.4 1.2"');
        s += k.p(E(cx, yt + 24, 19, 19), '#fff', { w: 0.8 });
        s += flagArt(i, cx, yt + 24, k);
        s += k.p(STAR(cx, yt + 52, 3.4, 0, 0.45), P.gold, { w: 0.5 });
      });
    });
    s += SC(5, 60, 90) + SC(5, 164, 90);
    s += note(214, 'Cắt từng lá cờ. Gấp mép xám ra sau, kẹp dây vào nếp gấp rồi dán lại.');
    s += note(220, 'In nhiều tờ để có dây cờ thật dài treo lớp.');
    return s;
  }

  /* 13. Dây chữ đèn lồng CHÚC MỪNG NĂM MỚI */
  var WORD = ['C', 'H', 'Ú', 'C', '*', 'M', 'Ừ', 'N', 'G', '*', 'N', 'Ă', 'M', '*', 'M', 'Ớ', 'I', 'de'];
  function letterLantern(cx, y0, ch, i, k){
    var s = '', body = [P.red, P.org, P.red2][i % 3];
    s += glue(R(cx - 16, y0, 32, 11, 0), cx, y0 + 5.5);
    var cy = y0 + 54;
    var shape = 'M' + (cx - 16) + ' ' + (y0 + 11) + 'H' + (cx + 16) + 'V' + (y0 + 17) + 'Q' + (cx + 28) + ' ' + (y0 + 22) + ' ' + (cx + 28) + ' ' + cy + 'Q' + (cx + 28) + ' ' + (y0 + 86) + ' ' + (cx + 16) + ' ' + (y0 + 91) + 'V' + (y0 + 95) + 'H' + (cx + 6) + 'L' + (cx + 8) + ' ' + (y0 + 104) + 'H' + (cx - 8) + 'L' + (cx - 6) + ' ' + (y0 + 95) + 'H' + (cx - 16) + 'V' + (y0 + 91) + 'Q' + (cx - 28) + ' ' + (y0 + 86) + ' ' + (cx - 28) + ' ' + cy + 'Q' + (cx - 28) + ' ' + (y0 + 22) + ' ' + (cx - 16) + ' ' + (y0 + 17) + 'Z';
    s += piece(shape, body, k);
    s += k.p(R(cx - 16, y0 + 11, 32, 6, 0), P.gold, { w: 0.6 }) + k.p(R(cx - 16, y0 + 89, 32, 6, 0), P.gold, { w: 0.6 });
    s += k.p('M' + (cx - 6) + ' ' + (y0 + 95) + 'H' + (cx + 6) + 'L' + (cx + 8) + ' ' + (y0 + 104) + 'H' + (cx - 8) + 'Z', P.gold, { w: 0.6 });
    s += k.s('M' + (cx - 3) + ' ' + (y0 + 97) + 'V' + (y0 + 103) + 'M' + cx + ' ' + (y0 + 97) + 'V' + (y0 + 103) + 'M' + (cx + 3) + ' ' + (y0 + 97) + 'V' + (y0 + 103), 0.5, P.golk);
    s += fold('M' + (cx - 16) + ' ' + (y0 + 11) + 'H' + (cx + 16));
    s += k.s('M' + (cx - 16) + ' ' + (y0 + 20) + 'Q' + (cx - 27) + ' ' + cy + ' ' + (cx - 16) + ' ' + (y0 + 88) + 'M' + (cx + 16) + ' ' + (y0 + 20) + 'Q' + (cx + 27) + ' ' + cy + ' ' + (cx + 16) + ' ' + (y0 + 88), 0.7, P.redd);
    s += k.p(E(cx, cy, 20, 22), '#fff6dc', { w: 0.8 });
    if (ch === '*') s += bloom(cx, cy, 13, k, i % 2 ? 'dao' : 'mai', 10);
    else if (ch === 'de') s += '<g transform="translate(' + cx + ' ' + (cy + 1) + ') scale(.6)">' + goat(0, 0, k) + '</g>';
    else s += TH(cx, cy + (/[ÚỪĂỚ]/.test(ch) ? 12 : 10), 30, ch, k, P.red, { sc: P.redd, sw: 0.7 });
    return s;
  }
  function letterPage(p){
    return function(k){
      var s = '', cols = [34, 95, 156];
      for (var j = 0; j < 6; j++) { var i = p * 6 + j; s += letterLantern(cols[j % 3], j < 3 ? 4 : 110, WORD[i], i, k); }
      s += SC(3, 58, 90) + SC(3, 164, 90);
      s += note(222, 'Cắt từng đèn lồng, gấp mép xám ra sau, luồn dây vào nếp gấp rồi dán. Treo theo thứ tự trang 1, 2, 3.');
      return s;
    };
  }

  THD.add('tet', [
    { id: 'li-xi-hoa-dao', name: 'Bao lì xì hoa đào', tag: 'Gấp giấy', steps: ['Tô màu bao hoa đào', 'Cắt theo nét đứt', 'Gấp, dán thành bao'], pages: [lixiDao] },
    { id: 'li-xi-be-de', name: 'Bao lì xì bé dê 2027', tag: 'Gấp giấy', steps: ['Tô màu bé dê', 'Cắt theo nét đứt', 'Gấp, dán thành bao'], pages: [lixiDe] },
    { id: 'li-xi-mini', name: 'Hai bao lì xì mini', tag: 'Gấp giấy', steps: ['Tô 2 bao và tem', 'Cắt theo nét đứt', 'Gấp, dán, dán tem'], pages: [lixiMini] },
    { id: 'cay-hoa-ngay-tet', name: 'Cây đào, cây mai dán hoa', tag: '2 trang', steps: ['Tô cây và hoa', 'Cắt rời từng bông hoa', 'Dán hoa lên cành'], pages: [treePage, flowerSheet], sub: ['Cây hoa', 'Hoa đào, hoa mai'] },
    { id: 'do-treo-cay-dao', name: 'Đồ treo cây đào', tag: 'Trang trí lớp', steps: ['Tô màu 6 hình', 'Cắt rời từng hình', 'Xỏ dây, treo lên cây'], pages: [ornamentsTet] },
    { id: 'mat-na-lan', name: 'Mặt nạ đầu lân', tag: 'Mặt nạ', steps: ['Tô màu đầu lân', 'Cắt viền, khoét 2 lỗ mắt', 'Xỏ dây chun, múa lân'], pages: [lanMask] },
    { id: 'tranh-to-mau-tet', name: 'Tranh tô màu Tết', tag: 'Tô màu', noLegend: true, steps: ['Kể chuyện ngày Tết', 'Bé tô màu thật đẹp', 'Treo tranh ở góc lớp'], pages: [coloringFruit, coloringLan], sub: ['Mâm ngũ quả, bánh chưng', 'Múa lân đón Tết'] },
    { id: 'cau-doi-phuc', name: 'Câu đối đỏ chữ Phúc', tag: 'Tô chữ', steps: ['Tô chữ, tập viết', 'Cắt rời từng tấm', 'Đục lỗ, treo lên tường'], pages: [cauDoi] },
    { id: 'quat-giay-xoe', name: 'Quạt giấy xòe tròn', tag: 'Gấp giấy', steps: ['Tô màu 2 dải quạt', 'Cắt, gấp xếp quạt', 'Dán 2 dải, xòe tròn'], pages: [fanPage] },
    { id: 'thiep-chuc-tet', name: 'Thiệp chúc Tết', tag: 'Thiệp', steps: ['Tô màu, viết tên', 'Cắt, gấp đôi', 'Tặng ông bà, bố mẹ'], pages: [cardTet] },
    { id: 'hop-banh-chung', name: 'Hộp bánh chưng 3D', tag: 'Hộp gấp', steps: ['Tô màu hộp', 'Cắt, gấp nét chấm', 'Dán mép, bỏ quà vào'], pages: [boxBC] },
    { id: 'day-co-tet', name: 'Dây cờ đuôi nheo Tết', tag: 'Trang trí lớp', steps: ['Tô màu 6 lá cờ', 'Cắt từng lá cờ', 'Gấp mép, luồn dây treo'], pages: [flagSheet] },
    { id: 'day-chu-chuc-mung', name: 'Dây chữ Chúc Mừng Năm Mới', tag: '3 trang', steps: ['Tô chữ trên đèn lồng', 'Cắt từng đèn lồng', 'Luồn dây, treo đúng thứ tự'], pages: [letterPage(0), letterPage(1), letterPage(2)], sub: ['CHÚC', 'MỪNG NĂM', 'MỚI'] }
  ]);
})();
