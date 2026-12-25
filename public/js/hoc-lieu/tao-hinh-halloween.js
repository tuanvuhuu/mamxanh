/* halloween: các mẫu tạo hình bổ sung cho sự kiện Halloween (đăng ký qua THD.add) */
(function(){
  var L = THD.lib, n = L.n, E = L.E, R = L.R, CAP = L.CAP, STAR = L.STAR, T = L.T, esc = L.esc,
      sticker = L.sticker, piece = L.piece, fold = L.fold, glue = L.glue, glueIn = L.glueIn,
      punch = L.punch, SC = L.SC, foldCard = L.foldCard, C = L.C;

  /* ---------- màu riêng ---------- */
  var H = {
    skin: '#ffdcc2', hair: '#a4552a', hat: '#6f4fc0', hat2: '#8d70dc', bat: '#7a62c4', wing: '#5b44a3', batIn: '#f4a7c0',
    dk: '#2f2745', boot: '#4b3f6b', candy1: '#ff7aa8', candy2: '#5cc6c0', candy3: '#ffd35c', sky: '#efe9ff', grass: '#8cc866',
    owl: '#9a7ddb', owl2: '#7d5cc6', owlF: '#fff1d6', mouth: '#e8576a', card: '#fff4e6', txt: '#5a2d8c'
  };

  /* ---------- công cụ: co giãn hình vẽ trong hệ toạ độ riêng ---------- */
  function tp(d, cx, cy, sx, sy){
    var tk = d.match(/[A-Za-z]|-?(?:\d+\.?\d*|\.\d+)/g), o = [], c = '', i = 0;
    tk.forEach(function(t){
      if (/[A-Za-z]/.test(t)) { c = t; i = 0; o.push(t); return; }
      var v = +t, r, j;
      if (c === 'H') r = cx + v * sx;
      else if (c === 'V') r = cy + v * sy;
      else if (c === 'A') { j = i % 7; r = j === 0 ? v * Math.abs(sx) : j === 1 ? v * sy : j === 2 ? (sx < 0 ? -v : v) : j === 3 ? v : j === 4 ? (sx < 0 ? 1 - v : v) : j === 5 ? cx + v * sx : cy + v * sy; }
      else r = i % 2 ? cy + v * sy : cx + v * sx;
      i++; o.push(n(r));
    });
    return o.join(' ');
  }
  function V(cx, cy, s, m){
    var sx = m ? -s : s;
    return {
      s: s,
      x: function(v){ return n(cx + v * sx); }, y: function(v){ return n(cy + v * s); },
      d: function(str){ return tp(str, cx, cy, sx, s); },
      e: function(x, y, rx, ry){ return E(n(cx + x * sx), n(cy + y * s), n(rx * s), n((ry == null ? rx : ry) * s)); },
      cap: function(x1, y1, x2, y2, w){ return CAP(cx + x1 * sx, cy + y1 * s, cx + x2 * sx, cy + y2 * s, w * s); },
      star: function(x, y, r, rot, kk){ return STAR(n(cx + x * sx), n(cy + y * s), r * s, rot || 0, kk || 0.48); },
      dot: function(x, y, r, col){ return '<circle cx="' + n(cx + x * sx) + '" cy="' + n(cy + y * s) + '" r="' + n(r * s) + '" fill="' + (col || '#fff') + '"/>'; }
    };
  }
  function lw(s, b){ return n(Math.max(0.6, Math.min(b || 1.3, (b || 1.3) * (0.35 + 0.65 * s)))); }
  /* vẽ phần thân không viền cắt (cho trang tô màu, phiếu) */
  function solid(parts, k, sw0){
    var s = '';
    parts.forEach(function(p){
      var ds = p.u || [p.d], t = p.t ? ' transform="' + p.t + '"' : '', sc = k.c ? (p.sc || k.k) : '#1d1d1d', sw = p.sw || sw0 || k.w;
      if (p.u) {
        ds.forEach(function(d){ s += '<path d="' + d + '"' + t + ' fill="none" stroke="' + sc + '" stroke-width="' + (2 * sw) + '" stroke-linejoin="round"/>'; });
        ds.forEach(function(d){ s += '<path d="' + d + '"' + t + ' fill="' + k.f(p.fill) + '"/>'; });
      } else s += '<path d="' + p.d + '"' + t + ' fill="' + k.f(p.fill) + '" stroke="' + sc + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    });
    return s;
  }
  function draw(ch, k, cut, sw){ return (cut ? sticker(ch.parts, k) : solid(ch.parts, k, sw)) + ch.top; }
  function cheek(v, k, x, y, rx, ry){ return k.p(v.e(x, y, rx, ry), C.ck, { ns: k.c, w: 0.5 }); }
  function hl(v, x, y, r){ return v.dot(x, y, r); }
  function note(y, t){ return T(95, y, 3.5, t, { f: '#666', w: 500 }); }
  /* chữ to có viền (bé tô được) */
  function OT(x, y, sz, t, col, k, o){
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + sz + '" font-family="Be Vietnam Pro, Arial, sans-serif" font-weight="800" text-anchor="' + (o.a || 'middle') + '" fill="' + k.f(col) + '" stroke="' + (k.c ? (o.sc || '#3a2417') : '#1d1d1d') + '" stroke-width="' + (k.c ? (o.sw || 1.1) : 1.5) + '" stroke-linejoin="round" paint-order="stroke"' + (o.ls ? ' letter-spacing="' + o.ls + '"' : '') + (o.t ? ' transform="' + o.t + '"' : '') + '>' + t + '</text>';
  }

  /* ---------- nhân vật (toạ độ riêng, s = tỉ lệ) ---------- */
  /* nét mặt dùng chung: mắt ở y=ey, miệng ở y=my */
  function face(v, k, f, ey, my, ex, col, w, cw, er){
    er = er || 1;
    var t = '', dk = col;
    function eye(x){ return k.p(v.e(x, ey, 3.4 * er, 4.3 * er), dk, { keep: true }) + hl(v, x + er, ey - 1.6 * er, 1.25 * er); }
    if (f === 'sleep') t += k.s(v.d('M' + (-ex - 4) + ' ' + ey + 'Q' + (-ex) + ' ' + (ey + 3.6) + ' ' + (-ex + 4) + ' ' + ey + 'M' + (ex - 4) + ' ' + ey + 'Q' + ex + ' ' + (ey + 3.6) + ' ' + (ex + 4) + ' ' + ey), w * 1.1, dk);
    else if (f === 'heart') [-ex, ex].forEach(function(x){ t += k.p(v.d('M' + x + ' ' + (ey + 3.6) + 'C' + (x - 6.5) + ' ' + (ey - 0.5) + ' ' + (x - 4) + ' ' + (ey - 6) + ' ' + x + ' ' + (ey - 2.6) + 'C' + (x + 4) + ' ' + (ey - 6) + ' ' + (x + 6.5) + ' ' + (ey - 0.5) + ' ' + x + ' ' + (ey + 3.6) + 'Z'), C.red2, { w: 0.6 }); });
    else {
      t += f === 'wink' ? k.s(v.d('M' + (-ex - 4) + ' ' + ey + 'Q' + (-ex) + ' ' + (ey - 4.5) + ' ' + (-ex + 4) + ' ' + ey), w * 1.1, dk) : eye(-ex);
      t += eye(ex);
    }
    if (f === 'open' || f === 'heart') t += k.p(v.d('M-7 ' + (my - 1) + 'Q0 ' + (my + 9) + ' 7 ' + (my - 1) + 'Q0 ' + (my + 1.5) + ' -7 ' + (my - 1) + 'Z'), dk, { keep: true, w: 0.5 }) + k.p(v.e(0, my + 3.4, 2.6, 1.4), C.pink, { ns: true });
    else if (f === 'o') t += k.p(v.e(0, my + 1.5, 2.8, 3.4), dk, { keep: true });
    else if (f === 'grin') t += k.p(v.d('M-11 ' + (my - 2) + 'Q0 ' + (my + 12) + ' 11 ' + (my - 2) + 'Q0 ' + (my + 1) + ' -11 ' + (my - 2) + 'Z'), dk, { keep: true, w: 0.5 }) + k.p(v.d('M-5 ' + (my - 0.6) + 'L-4.6 ' + (my + 2.6) + 'H-1.4L-1.2 ' + my + 'Z'), '#fff', { keep: true, ns: true }) + k.p(v.d('M5 ' + (my - 0.6) + 'L4.6 ' + (my + 2.6) + 'H1.4L1.2 ' + my + 'Z'), '#fff', { keep: true, ns: true });
    else if (f === 'tongue') t += k.p(v.d('M-2.8 ' + (my + 2) + 'Q-2.6 ' + (my + 7.5) + ' 0 ' + (my + 7.5) + 'Q2.6 ' + (my + 7.5) + ' 2.8 ' + (my + 2) + 'Z'), C.pink, { w: 0.5 }) + k.s(v.d('M-6 ' + my + 'Q0 ' + (my + 5) + ' 6 ' + my), w * 1.05, dk);
    else if (f === 'kiss') t += k.s(v.d('M-1 ' + (my - 1) + 'Q3 ' + my + ' 0 ' + (my + 1.6) + 'Q3 ' + (my + 3) + ' -1 ' + (my + 4)), w, dk);
    else t += k.s(v.d('M-6 ' + my + 'Q0 ' + (my + 6) + ' 6 ' + my), w * 1.05, dk);
    t += cheek(v, k, -cw, my - 2, 4, 2.4) + cheek(v, k, cw, my - 2, 4, 2.4);
    return t;
  }
  function bowParts(v, x, y, col){
    return [{ d: v.d('M' + x + ' ' + y + 'Q' + (x - 11) + ' ' + (y - 11) + ' ' + (x - 12) + ' ' + (y - 2) + 'Q' + (x - 12) + ' ' + (y + 7) + ' ' + x + ' ' + y + 'Z'), fill: col, sw: 0.8 },
            { d: v.d('M' + x + ' ' + y + 'Q' + (x + 11) + ' ' + (y - 11) + ' ' + (x + 12) + ' ' + (y - 2) + 'Q' + (x + 12) + ' ' + (y + 7) + ' ' + x + ' ' + y + 'Z'), fill: col, sw: 0.8 }];
  }
  /* ma nhỏ: cao ~100, rộng ~100. o: m, bow (màu), tie (màu nơ cổ), noArms, face */
  function ghost(cx, cy, s, k, o){
    o = o || {};
    var v = V(cx, cy, s, o.m), sc = C.ghk, dk = H.dk, w = lw(s);
    var parts = o.noArms ? [] : [
      { d: v.d('M-31 4Q-46 0 -47 10Q-47 19 -31 17Z'), fill: C.gh, sc: sc },
      { d: v.d('M31 0Q41 -15 48 -12Q55 -8 32 14Z'), fill: C.gh, sc: sc }
    ];
    parts.push({ d: v.d('M-34 38L-34 -12C-34 -38 -18 -52 0 -52C18 -52 34 -38 34 -12L34 38Q22.7 52 11.3 38Q0 52 -11.3 38Q-22.7 52 -34 38Z'), fill: C.gh, sc: sc });
    if (o.bow) parts = parts.concat(bowParts(v, 16, -44, o.bow));
    var t = '';
    if (o.bow) t += k.p(v.e(16, -44, 3), C.pkd, { w: 0.6 });
    if (o.face && o.face !== 'smile0') t += face(v, k, o.face, -14, 2, 12, dk, w, 20, 1.4);
    else {
      t += k.p(v.e(-12, -15, 5, 6.5), dk, { keep: true }) + hl(v, -10.4, -17.6, 1.9) + k.p(v.e(12, -15, 5, 6.5), dk, { keep: true }) + hl(v, 13.6, -17.6, 1.9);
      t += k.p(v.d('M-7 0Q0 12 7 0Q0 3 -7 0Z'), dk, { keep: true, w: 0.5 }) + k.p(v.e(0, 5.6, 2.8, 1.5), C.pink, { ns: true });
      t += cheek(v, k, -21, -3, 5.5, 3.2) + cheek(v, k, 21, -3, 5.5, 3.2);
    }
    if (o.tie) t += k.p(v.d('M0 17L-10 11Q-12 17 -10 23Z'), o.tie, { w: 0.6 }) + k.p(v.d('M0 17L10 11Q12 17 10 23Z'), o.tie, { w: 0.6 }) + k.p(v.e(0, 17, 2.8), o.tie, { w: 0.6 });
    return { parts: parts, top: t };
  }
  /* dơi con: rộng ~114, cao ~62 */
  function bat(cx, cy, s, k, o){
    o = o || {};
    var v = V(cx, cy, s), vm = V(cx, cy, s, true), w = lw(s), dk = H.dk;
    var wing = 'M-15 -8C-25 -24 -44 -30 -57 -21Q-51 -12 -55 -1Q-46 -5 -42 6Q-35 -2 -29 11Q-24 3 -14 8Z',
        ear = 'M-15 -14L-17 -35Q-16.5 -38.5 -13 -37L-3 -20Z', foot = 'M-9 20Q-9 26 -5 26Q-1 26 -2 20Z';
    var parts = [
      { d: v.d(wing), fill: H.wing }, { d: vm.d(wing), fill: H.wing },
      { d: v.d(ear), fill: H.bat }, { d: vm.d(ear), fill: H.bat },
      { d: v.d(foot), fill: H.bat }, { d: vm.d(foot), fill: H.bat },
      { d: v.e(0, 0, 21, 22), fill: H.bat }
    ];
    var bone = k.c ? '#8f7ad8' : null, t = '';
    t += k.s(v.d('M-19 -4L-50 -6M-20 1L-40 3M-19 5L-29 8'), w * 0.8, bone) + k.s(vm.d('M-19 -4L-50 -6M-20 1L-40 3M-19 5L-29 8'), w * 0.8, bone);
    t += k.p(v.d('M-13 -19L-14.6 -31.5L-6.5 -20Z'), H.batIn, { ns: k.c, w: 0.5 }) + k.p(vm.d('M-13 -19L-14.6 -31.5L-6.5 -20Z'), H.batIn, { ns: k.c, w: 0.5 });
    if (k.c) t += k.p(v.e(0, 12, 11, 7.5), '#a693e6', { ns: true });
    [-8, 8].forEach(function(x){ t += k.p(v.e(x, -4, 6.4, 6.8), '#fff', { w: 0.6 }) + k.p(v.e(x + 0.8, -3, 3.6, 4.2), dk, { keep: true }) + hl(v, x + 2, -4.6, 1.4); });
    t += k.s(v.d('M-4.5 6Q0 10.5 4.5 6'), w, dk);
    t += cheek(v, k, -14, 4.5, 3.6, 2.2) + cheek(v, k, 14, 4.5, 3.6, 2.2);
    return { parts: parts, top: t };
  }
  /* phù thủy bé: cao ~125, rộng ~90 */
  function witch(cx, cy, s, k, o){
    o = o || {};
    var v = V(cx, cy, s), w = lw(s), dk = H.dk;
    var parts = [
      { d: v.e(-23, 7, 8.5, 12), fill: H.hair }, { d: v.e(23, 7, 8.5, 12), fill: H.hair },
      { d: v.e(-9, 50, 6.5, 4), fill: H.boot }, { d: v.e(9, 50, 6.5, 4), fill: H.boot },
      { d: v.d('M-12 14L12 14L27 46Q0 53 -27 46Z'), fill: H.hat2 },
      { d: v.cap(-12, 21, -26, 33, 7), fill: H.hat2 }, { d: v.cap(12, 21, 27, 13, 7), fill: H.hat2 },
      { d: v.e(-27, 34.5, 4.6), fill: H.skin },
      { d: v.cap(31, 15, 42, -12, 2.8), fill: C.st },
      { d: v.star(43, -15, 9.5, 8), fill: C.yel },
      { d: v.e(29, 12, 4.6), fill: H.skin },
      { d: v.e(0, 0, 20, 19.5), fill: H.skin },
      { d: v.d('M-20 -6Q-19 -21 0 -21Q19 -21 20 -6Q15 -11 10 -7.5Q5 -13 0 -8.5Q-5 -13 -10 -7.5Q-15 -11 -20 -6Z'), fill: H.hair },
      { d: v.d('M-22 -26C-14 -40 -6 -54 0 -62Q5 -69 12 -67Q18 -65 19 -59Q14 -62 10 -58Q8 -56 8 -50L22 -26Z'), fill: H.hat },
      { d: v.e(0, -24, 38, 7), fill: H.hat }
    ];
    var t = '';
    t += k.p(v.d('M-16.5 -37L16.5 -37L19.8 -30Q0 -32 -19.8 -30Z'), C.lf, { w: 0.7 });
    t += k.p(v.star(0, -33.5, 4, 0, 0.5), C.yel, { w: 0.5 });
    t += k.p(v.d('M-12 17Q-6 26 0 18Q6 26 12 17Q6 14 0 15Q-6 14 -12 17Z'), C.pk, { w: 0.6 });
    t += k.p(v.star(-12, 37, 3.6, 10), C.yel, { w: 0.5 }) + k.p(v.star(10, 32, 3, -8), C.yel, { w: 0.5 }) + k.p(v.star(2, 44, 3, 4), C.yel, { w: 0.5 });
    [-7.5, 7.5].forEach(function(x){ t += k.p(v.e(x, 0, 2.8, 3.6), dk, { keep: true }) + hl(v, x + 1, -1.4, 1.1); });
    t += k.s(v.d('M-4.5 7.5Q0 11.5 4.5 7.5'), w, '#8a3b2a');
    t += cheek(v, k, -12.5, 5.5, 3.6, 2.2) + cheek(v, k, 12.5, 5.5, 3.6, 2.2);
    return { parts: parts, top: t };
  }
  /* mèo đen ngồi: cao ~108 */
  function cat(cx, cy, s, k, o){
    o = o || {};
    var v = V(cx, cy, s), vm = V(cx, cy, s, true), w = lw(s), lt = k.c ? '#efeaf8' : '#1d1d1d';
    var ear = 'M-27 -27L-25 -52Q-23 -57 -18 -54L-5 -41Z';
    var parts = [
      { d: v.d('M18 40Q44 46 43 22Q42 8 33 10Q30 11 32 15Q37 18 36 25Q35 36 17 32Z'), fill: C.cat },
      { d: v.d('M-20 0Q-32 36 -22 46H22Q32 36 20 0Z'), fill: C.cat },
      { d: v.e(-10, 46, 9, 5.5), fill: C.cat }, { d: v.e(10, 46, 9, 5.5), fill: C.cat },
      { d: v.d(ear), fill: C.cat }, { d: vm.d(ear), fill: C.cat },
      { d: v.e(0, -20, 30, 25), fill: C.cat }
    ];
    var t = '';
    t += k.p(v.d('M-23 -33L-22 -47L-12 -40Z'), C.pink, { ns: k.c, w: 0.5 }) + k.p(vm.d('M-23 -33L-22 -47L-12 -40Z'), C.pink, { ns: k.c, w: 0.5 });
    [-12, 12].forEach(function(x){ t += k.p(v.e(x, -21, 7.5, 8.5), C.eye, { w: 0.6, sc: C.catk }) + k.p(v.e(x + 0.8, -20, 3.2, 5.6), C.catk, { keep: true }) + hl(v, x + 2.4, -23, 1.6); });
    t += k.p(v.d('M-3.2 -9.5H3.2L0 -5.8Z'), C.pink, { w: 0.5, sc: C.catk });
    t += k.s(v.d('M0 -5.8Q-2.5 -2 -6 -3.6M0 -5.8Q2.5 -2 6 -3.6'), w * 0.85, lt);
    t += k.s(v.d('M-15 -9L-31 -11.5M-15 -5.5L-31 -3.5') + '', w * 0.75, lt) + k.s(vm.d('M-15 -9L-31 -11.5M-15 -5.5L-31 -3.5'), w * 0.75, lt);
    t += k.p(v.e(-19, -8, 4.4, 2.6), C.rose2, { ns: k.c, w: 0.5 }) + k.p(v.e(19, -8, 4.4, 2.6), C.rose2, { ns: k.c, w: 0.5 });
    t += k.p(v.d('M0 3Q-12 -5 -13 3Q-12 11 0 3Z'), C.pk, { w: 0.6 }) + k.p(v.d('M0 3Q12 -5 13 3Q12 11 0 3Z'), C.pk, { w: 0.6 }) + k.p(v.e(0, 3, 3.2), C.pkd, { w: 0.6 });
    t += k.s(v.d('M-12 45V49M-8 45V49M8 45V49M12 45V49'), w * 0.7, lt);
    return { parts: parts, top: t };
  }
  /* bí ngô: rộng ~80, cao ~78. o: m, face, c1 (múi bên), c2 (múi giữa), bow, hat, rib */
  function pumpkin(cx, cy, s, k, o){
    o = o || {};
    var v = V(cx, cy, s, o.m), vm = V(cx, cy, s, !o.m), w = lw(s), br = C.br;
    var parts = [];
    if (!o.hat) parts.push({ d: v.d('M-4 -26C-5 -35 -3 -41 1 -44Q4 -45.5 6 -42.5Q3 -36 4 -26Z'), fill: C.st });
    parts.push({ d: v.e(-19, 3, 20, 25), fill: o.c1 || C.pkd }, { d: v.e(19, 3, 20, 25), fill: o.c1 || C.pkd }, { d: v.e(0, 1, 22, 28), fill: o.c2 || C.pk2 });
    if (!o.hat) parts.push({ d: v.d('M3 -24C8 -34 19 -36 27 -31C21 -23 12 -20 3 -24Z'), fill: C.lf });
    if (o.hat) parts.push({ d: v.d('M-13 -26L-1 -52Q2 -57 7 -55Q11 -53 10 -48Q7 -50 5 -47L13 -26Z'), fill: o.hat }, { d: v.e(0, -25, 23, 4.6), fill: o.hat });
    if (o.bow) parts = parts.concat(bowParts(v, -17, -22, o.bow));
    var t = '';
    if (!o.hat) t += k.s(v.d('M5 -25Q15 -29 24 -31'), w * 0.6, C.lf2);
    else t += k.p(v.d('M-11.2 -32H11.2L12.4 -28.6Q0 -30.6 -12.4 -28.6Z'), C.pk, { w: 0.6 }) + k.p(v.star(0, -30.4, 2.4, 0, 0.5), C.yel, { w: 0.4 });
    if (o.bow) t += k.p(v.e(-17, -22, 2.8), o.bow, { w: 0.6 });
    var rib = k.c ? (o.rib || '#c4641a') : null;
    t += k.s(v.d('M-28 -14Q-33 4 -27 21'), w * 0.7, rib) + k.s(vm.d('M-28 -14Q-33 4 -27 21'), w * 0.7, rib);
    if (o.face !== 'none') t += face(v, k, o.face || 'smile', 0, 10, 8, br, w, 13);
    return { parts: parts, top: t };
  }
  /* kẹo gói: rộng ~38 */
  function candy(cx, cy, s, rot, col, k){
    var v = V(cx, cy, s), w = lw(s, 1);
    var g = '<g transform="rotate(' + (rot || 0) + ' ' + cx + ' ' + cy + ')">';
    g += k.p(v.d('M-8 0L-18 -8Q-21 0 -18 8Z'), col, { w: w }) + k.p(v.d('M8 0L18 -8Q21 0 18 8Z'), col, { w: w });
    g += k.p(v.e(0, 0, 10, 7.5), col, { w: w });
    g += k.s(v.d('M-4 -6.5Q-1 0 -4 6.5M3 -7Q6 0 3 7'), w * 0.8, k.c ? '#ffffff' : null);
    return g + '</g>';
  }
  function moon(cx, cy, r, k){
    var v = V(cx, cy, r / 20), w = lw(r / 20);
    var s = k.p(v.e(0, 0, 20), C.yel, { w: w });
    s += k.p(v.e(-8, -9, 3.4), '#f7d270', { ns: true }) + k.p(v.e(9, 7, 2.4), '#f7d270', { ns: true });
    s += k.s(v.d('M-9 -1Q-6 2 -3 -1M3 -1Q6 2 9 -1'), w * 0.9, C.br) + k.s(v.d('M-3.5 5Q0 8 3.5 5'), w * 0.9, C.br);
    s += cheek(v, k, -10, 4, 3, 1.8) + cheek(v, k, 10, 4, 3, 1.8);
    return s;
  }
  function sparkle(x, y, r, k, col){ return k.p(STAR(x, y, r, 0, 0.45), col || C.yel, { w: 0.5 }); }

  /* ================= 1. RỐI QUE ================= */
  function stickPuppets(k){
    var s = '';
    var cells = [
      { f: witch, x: 47.5, y: 59, sc: 0.7, nm: 'Phù thủy bé', sy: 107 },
      { f: ghost, x: 142.5, y: 61, sc: 0.78, nm: 'Ma nhỏ', sy: 107, o: { bow: C.pk } },
      { f: cat, x: 47.5, y: 163, sc: 0.78, nm: 'Mèo đen', sy: 211 },
      { f: bat, x: 142.5, y: 166, sc: 0.8, nm: 'Dơi con', sy: 211 }
    ];
    cells.forEach(function(c){
      s += draw(c.f(c.x, c.y, c.sc, k, c.o), k, true);
      s += T(c.x, c.sy, 4.2, c.nm, { f: k.c ? H.txt : '#333', w: 800 });
    });
    s += SC(21.8, 64, 90) + SC(102.2, 69, 90) + SC(22, 186, 90) + SC(93.3, 149, 90);
    s += note(219, 'Cắt rời từng nhân vật, dán que kem vào mặt sau. Cầm que kể chuyện, diễn rối.');
    return s;
  }

  /* ================= 2. RỐI TÚI GIẤY: CÚ MÈO ================= */
  function bagOwl(k){
    var s = '', cx = 95;
    /* đầu (dán lên đáy túi) */
    var hv = V(cx, 62, 1), hm = V(cx, 62, 1, true), tuft = 'M-50 -12Q-56 -30 -51 -44Q-36 -36 -24 -28Z';
    var hat = V(cx, 31, 0.9);
    var head = [
      { d: hv.d(tuft), fill: H.owl2 }, { d: hm.d(tuft), fill: H.owl2 },
      { d: hv.e(0, 0, 57, 36), fill: H.owl },
      { d: hat.d('M-14 -1L-1 -25Q2 -30 7 -28Q11 -26 10 -21Q7 -23 5 -20L14 -1Z'), fill: H.hat, t: 'rotate(-10 95 31)' },
      { d: hat.e(0, 0, 21, 4.6), fill: H.hat, t: 'rotate(-10 95 31)' }
    ];
    s += sticker(head, k);
    s += '<g transform="rotate(-10 95 31)">' + k.p(hat.d('M-11.6 -5.5H11.6L13.4 -2Q0 -3.5 -13.4 -2Z'), C.pk, { w: 0.6 }) + k.p(hat.star(0, -3.8, 2.4, 0, 0.5), C.yel, { w: 0.4 }) + '</g>';
    s += k.s(hv.d('M-12 -22Q-6 -18 0 -22Q6 -18 12 -22M-8 -15Q-4 -12 0 -15Q4 -12 8 -15'), 0.8, k.c ? '#6a4fb8' : null);
    [-23, 23].forEach(function(x){
      s += k.p(hv.e(x, 3, 22.5, 22), H.owlF, { w: 0.8 });
      s += k.p(hv.e(x, 3, 15.5), '#fff', { w: 0.9 }) + k.p(hv.e(x + (x < 0 ? 2 : -2), 4.5, 8.5), H.dk, { keep: true }) + hl(hv, x + (x < 0 ? 4.5 : 0.5), 1, 2.8) + hl(hv, x + (x < 0 ? -1 : -5), 8, 1.2);
    });
    s += k.p(hv.d('M-7 14Q0 11 7 14L0 26Z'), C.pk, { w: 0.8 });
    s += cheek(hv, k, -42, 20, 6, 3.4) + cheek(hv, k, 42, 20, 6, 3.4);
    s += SC(cx - 60.6, 66, 90);
    s += T(cx, 109.5, 3.4, '▲ ĐẦU: dán lên đáy túi giấy (nắp gập)      ▼ THÂN: dán lên mặt túi', { f: '#666', w: 600 });
    /* thân (dán lên mặt túi) */
    var bv = V(cx, 163, 1), bm = V(cx, 163, 1, true), wing = 'M-46 -30Q-70 -10 -64 22Q-58 34 -42 22Q-48 -4 -46 -30Z';
    var body = [
      { d: bv.e(-14, 46, 4, 5), fill: C.pk }, { d: bv.e(-20, 45, 3.5, 4.6), fill: C.pk }, { d: bv.e(-8, 45, 3.5, 4.6), fill: C.pk },
      { d: bm.e(-14, 46, 4, 5), fill: C.pk }, { d: bm.e(-20, 45, 3.5, 4.6), fill: C.pk }, { d: bm.e(-8, 45, 3.5, 4.6), fill: C.pk },
      { d: bv.d('M-48 -46H48Q58 -16 54 10Q48 46 0 46Q-48 46 -54 10Q-58 -16 -48 -46Z'), fill: H.owl },
      { d: bv.d(wing), fill: H.owl2 }, { d: bm.d(wing), fill: H.owl2 }
    ];
    s += sticker(body, k);
    s += k.p(bv.d('M-22 -46H22Q20 -32 0 -31Q-20 -32 -22 -46Z'), H.mouth, { w: 0.8 }) + k.p(bv.e(0, -34.6, 8, 3), C.pink, { w: 0.6 });
    s += k.p(bv.d('M-7 -46H7L0 -40Z'), C.pk, { w: 0.6 });
    s += k.p(bv.e(0, 12, 33, 30), H.owlF, { w: 0.8 });
    for (var r = 0; r < 3; r++) {
      var yy = -2 + r * 12, xs = r === 1 ? [-18, -6, 6, 18] : [-12, 0, 12];
      xs.forEach(function(x){ s += k.s(bv.d('M' + (x - 5) + ' ' + yy + 'Q' + x + ' ' + (yy + 6) + ' ' + (x + 5) + ' ' + yy), 0.9, k.c ? '#d9a35b' : null); });
    }
    s += k.s(bv.d('M-50 -6Q-56 6 -54 16M-46 -16Q-52 0 -50 12'), 0.8, k.c ? '#5d43a3' : null) + k.s(bm.d('M-50 -6Q-56 6 -54 16M-46 -16Q-52 0 -50 12'), 0.8, k.c ? '#5d43a3' : null);
    s += k.p(bv.star(-34, 30, 4, 10), C.yel, { w: 0.5 }) + k.p(bv.star(34, 30, 4, -10), C.yel, { w: 0.5 });
    s += SC(cx + 61.4, 160, 90);
    s += T(cx + 56, 120.5, 2.9, '◄ miệng cú', { f: '#777', w: 600, a: 'start' });
    s += note(222, 'Dán đầu lên đáy túi, dán thân lên mặt túi ngay dưới nắp. Luồn tay vào túi, gập nắp cho cú nói chuyện.');
    return s;
  }

  /* ================= 3. GIỎ XIN KẸO BÍ NGÔ ================= */
  function basket(k){
    var s = '', cx = 95, cy = 86, a = 60, h = 50, x0 = cx - a / 2, x1 = cx + a / 2, y0 = cy - a / 2, y1 = cy + a / 2;
    var out = 'M' + x0 + ' ' + (y0 - h) + 'H' + x1 + 'V' + y0 + 'H' + (x1 + 1) + 'L' + (x1 + 7) + ' ' + (y0 - 9) + 'H' + (x1 + h - 6) + 'L' + (x1 + h) + ' ' + y0 + 'V' + y1 +
      'L' + (x1 + h - 6) + ' ' + (y1 + 9) + 'H' + (x1 + 7) + 'L' + (x1 + 1) + ' ' + y1 + 'H' + x1 + 'V' + (y1 + h) + 'H' + x0 + 'V' + y1 + 'H' + (x0 - 1) + 'L' + (x0 - 7) + ' ' + (y1 + 9) + 'H' + (x0 - h + 6) +
      'L' + (x0 - h) + ' ' + y1 + 'V' + y0 + 'L' + (x0 - h + 6) + ' ' + (y0 - 9) + 'H' + (x0 - 7) + 'L' + (x0 - 1) + ' ' + y0 + 'H' + x0 + 'Z';
    s += piece(out, C.pk2, k);
    /* mép dán */
    [[x0 - h, y0, -1], [x0 - h, y1, 1], [x1, y0, -1], [x1, y1, 1]].forEach(function(g){
      var X = g[0], Y = g[1], d = g[2];
      s += glueIn('M' + (X + 0.4) + ' ' + Y + 'L' + (X + 6) + ' ' + (Y + 9 * d) + 'H' + (X + h - 6) + 'L' + (X + h - 0.4) + ' ' + Y + 'Z', X + h / 2, Y + 4.6 * d);
    });
    /* đáy */
    s += k.p(R(x0, y0, a, a, 0), C.pkd, { ns: true });
    s += k.p(STAR(cx, cy, 15, 0, 0.5), C.yel, { w: 0.8 }) + sparkle(cx - 18, cy - 18, 4, k) + sparkle(cx + 18, cy + 18, 4, k) + sparkle(cx + 18, cy - 18, 3, k) + sparkle(cx - 18, cy + 18, 3, k);
    /* 4 vách */
    function wall(rot, kind){
      var wx = rot === 0 ? cx : rot === 180 ? cx : rot === -90 ? x0 - h / 2 : x1 + h / 2,
          wy = rot === 0 ? y0 - h / 2 : rot === 180 ? y1 + h / 2 : cy;
      var g = '<g transform="translate(' + wx + ' ' + wy + ') rotate(' + rot + ') scale(' + n(a / 56) + ' ' + n(h / 46) + ')">';
      var v = V(0, 0, 1);
      g += k.p(R(-28, -23, 56, 9, 0), H.hat, { ns: true });
      if (!k.c) g += k.s('M-28 -14H28', 0.8);
      for (var i = 0; i < 5; i++) g += i % 2 ? '<circle cx="' + (-22 + i * 11) + '" cy="-18.5" r="1.6" fill="' + k.f(C.pk2) + '" stroke="' + (k.c ? 'none' : '#1d1d1d') + '" stroke-width=".5"/>' : k.p(STAR(-22 + i * 11, -18.5, 3, 0, 0.45), C.yel, { w: 0.45 });
      if (kind === 'face') {
        g += k.s('M-20 -12Q-25 4 -20 21M20 -12Q25 4 20 21', 0.8, k.c ? '#d0681c' : null);
        g += k.p(E(-9, 0, 3.6, 4.6), C.br, { keep: true }) + k.p(E(9, 0, 3.6, 4.6), C.br, { keep: true }) + v.dot(-8, -1.8, 1.3) + v.dot(10, -1.8, 1.3);
        g += k.p('M-9 9Q0 20 9 9Q0 12 -9 9Z', C.br, { keep: true, w: 0.5 }) + k.p(E(0, 13.6, 3, 1.6), C.pink, { ns: true });
        g += k.p(E(-15, 8, 4, 2.4), C.ck, { ns: k.c, w: 0.5 }) + k.p(E(15, 8, 4, 2.4), C.ck, { ns: k.c, w: 0.5 });
      } else if (kind === 'name') {
        g += T(0, -2, 6.2, 'Giỏ kẹo', { f: k.c ? H.txt : '#1d1d1d', w: 800 }) + T(0, 6, 4.2, 'của bé', { f: k.c ? H.txt : '#333', w: 700 });
        g += T(0, 16.5, 4, '……………………', { f: '#555', w: 600 });
      } else if (kind === 'ghost') g += draw(ghost(0, 4, 0.33, k, { face: 'o' }), k, false, 0.8) + sparkle(-20, 13, 3, k) + sparkle(20, -6, 2.6, k);
      else g += draw(bat(0, 4, 0.4, k), k, false, 0.8) + sparkle(-19, 15, 2.6, k) + sparkle(19, 15, 2.6, k);
      return g + '</g>';
    }
    s += wall(180, 'face') + wall(0, 'name') + wall(-90, 'ghost') + wall(90, 'bat');
    s += fold('M' + x0 + ' ' + y0 + 'H' + x1 + 'V' + y1 + 'H' + x0 + 'Z');
    s += fold('M' + (x0 - h) + ' ' + y0 + 'H' + x0 + 'M' + (x0 - h) + ' ' + y1 + 'H' + x0 + 'M' + x1 + ' ' + y0 + 'H' + (x1 + h) + 'M' + x1 + ' ' + y1 + 'H' + (x1 + h));
    s += SC(x0 - h, cy + 14, 90);
    /* quai xách */
    var hy = 175, hw = 18;
    s += piece(R(10, hy, 170, hw, 0), H.hat, k);
    s += glueIn(R(10.4, hy + 0.4, 13, hw - 0.8, 0), 16.9, hy + hw / 2, 90) + glueIn(R(166.6, hy + 0.4, 13, hw - 0.8, 0), 173.1, hy + hw / 2, 90);
    for (var j = 0; j < 12; j++) {
      var px = 30 + j * 11.8;
      s += j % 2 ? k.p(STAR(px, hy + hw / 2, 3.8, 0, 0.45), C.yel, { w: 0.5 }) : k.p(E(px, hy + hw / 2, 2.4, 2.4), C.pk2, { w: 0.5 });
    }
    s += SC(40, hy + hw, 180);
    s += note(203, 'Gấp 4 vách lên theo nét chấm, dán các mép xám vào mặt trong vách bên cạnh.');
    s += note(209.5, 'Dán 2 đầu quai vào trong hai vách bên (ma nhỏ, dơi con).');
    s += note(216, 'Mặt có hình bí ngô cười hướng ra phía trước.');
    return s;
  }

  /* ================= 4. BĂNG ĐỘI ĐẦU DƠI ================= */
  function batBand(k){
    var s = '';
    s += draw(bat(95, 54, 1.32, k), k, true);
    s += SC(95, 91.5, 180);
    for (var i = 0; i < 3; i++) {
      var y = 108 + i * 34;
      s += glue(R(171, y, 14, 26, 0), 178, y + 13);
      s += piece(R(5, y, 166, 26, 0), H.hat, k);
      s += fold('M171 ' + y + 'V' + (y + 26));
      for (var j = 0; j < 7; j++) {
        var x = 18 + j * 22.5;
        if (j % 2) s += k.p(STAR(x, y + 13, 6.4, 0, 0.45), C.yel, { w: 0.6 });
        else s += L.MOON(x, y + 13, 6.5, -30) + 'fill="' + k.f(C.pk2) + '" stroke="' + (k.c ? k.k : '#1d1d1d') + '" stroke-width=".7" stroke-linejoin="round"/>';
        s += '<circle cx="' + (x + 11) + '" cy="' + (y + 6) + '" r="1.3" fill="' + (k.c ? '#fff3c4' : '#fff') + '" stroke="' + (k.c ? 'none' : '#1d1d1d') + '" stroke-width=".5"/>';
      }
    }
    s += SC(5, 121, 90);
    s += note(214, 'Nối 3 dải thành vòng vừa đầu bé (dán mép xám).');
    s += note(220.5, 'Dán chú dơi ở giữa phía trước băng.');
    return s;
  }

  /* ================= 6. TRANG TÔ MÀU ================= */
  function pumpkinHouse(cx, cy, k, sc){
    var v = V(cx, cy, sc || 1), s = '';
    var parts = [
      { d: v.d('M-6 -36Q-8 -50 -2 -56Q3 -60 7 -56Q4 -48 6 -36Z'), fill: C.st },
      { d: v.e(-27, 4, 26, 36), fill: C.pkd }, { d: v.e(27, 4, 26, 36), fill: C.pkd },
      { d: v.e(0, 2, 30, 40), fill: C.pk2 },
      { d: v.d('M5 -42C12 -56 28 -60 40 -52C32 -42 18 -38 5 -42Z'), fill: C.lf },
      { d: v.d('M-5 -40C-12 -52 -26 -54 -34 -48C-27 -38 -14 -36 -5 -40Z'), fill: C.lf2 }
    ];
    s += solid(parts, k);
    s += k.s(v.d('M8 -43Q22 -50 36 -52M-8 -41Q-20 -46 -31 -47'), 0.7);
    s += k.s(v.d('M-38 -22Q-46 4 -38 30M38 -22Q46 4 38 30'), 0.8, k.c ? '#c4641a' : null);
    /* cửa sổ */
    [-18, 18].forEach(function(x){
      s += k.p(v.e(x, -12, 9.5, 9.5), '#ffe58a', { w: 1 }) + k.s(v.d('M' + x + ' -21.5V-2.5M' + (x - 9.5) + ' -12H' + (x + 9.5)), 0.9, C.br);
    });
    s += k.p(v.d('M-12 42V20Q-12 6 0 6Q12 6 12 20V42Z'), C.st, { w: 1 });
    s += k.s(v.d('M0 7V42'), 0.8, '#5a3516') + k.p(v.e(5, 26, 1.6), C.yel, { w: 0.5 }) + k.p(v.e(-5, 26, 1.6), C.yel, { w: 0.5 });
    s += k.p(v.d('M-14 42H14L18 47H-18Z'), '#c9b79a', { w: 0.8 });
    return s;
  }
  function coloringScene(k){
    var s = '';
    s += '<rect x="5" y="3" width="180" height="226" rx="8" fill="' + (k.c ? H.sky : '#fff') + '" stroke="' + (k.c ? '#b9a5ec' : '#1d1d1d') + '" stroke-width="1.2"/>';
    s += OT(95, 24, 15, 'Halloween vui vẻ', C.pk, k, { ls: 0.4 });
    s += moon(156, 52, 17, k);
    [[178, 30, 3.4], [74, 38, 3.4], [118, 46, 3], [176, 82, 3.4], [16, 92, 3], [125, 82, 4], [96, 72, 2.6]].forEach(function(p){ s += sparkle(p[0], p[1], p[2], k); });
    s += draw(bat(36, 50, 0.36, k), k, false, 0.9) + draw(bat(104, 54, 0.3, k), k, false, 0.8);
    /* đồi */
    s += k.p('M5.6 166Q50 150 96 160Q140 170 184.4 154V222Q184.4 228.4 178 228.4H12Q5.6 228.4 5.6 222Z', H.grass, { w: 1.1 });
    s += pumpkinHouse(64, 120, k);
    s += draw(ghost(146, 128, 0.52, k, { m: false, bow: C.pink }), k, false, 1.1);
    s += draw(witch(110, 190, 0.42, k), k, false, 0.9);
    s += draw(cat(162, 196, 0.42, k), k, false, 0.9);
    s += draw(pumpkin(28, 196, 0.42, k, { face: 'open' }), k, false, 0.9) + draw(pumpkin(64, 206, 0.3, k, { face: 'wink', m: true }), k, false, 0.8);
    s += candy(88, 218, 0.5, -15, H.candy1, k) + candy(140, 222, 0.48, 12, H.candy2, k) + candy(15, 220, 0.4, 20, H.candy3, k);
    [[44, 172], [130, 166], [182, 214], [86, 196]].forEach(function(p){ s += k.s('M' + (p[0] - 4) + ' ' + p[1] + 'Q' + (p[0] - 3) + ' ' + (p[1] - 5) + ' ' + (p[0] - 2) + ' ' + (p[1] - 7) + 'M' + p[0] + ' ' + p[1] + 'V' + (p[1] - 8) + 'M' + (p[0] + 4) + ' ' + p[1] + 'Q' + (p[0] + 3) + ' ' + (p[1] - 5) + ' ' + (p[0] + 2) + ' ' + (p[1] - 7), 0.8, k.c ? '#4f9a3a' : null); });
    return s;
  }

  /* ================= 7. PHIẾU TRÒ CHƠI ================= */
  function countSheet(k){
    var s = '';
    s += T(95, 7, 4.4, 'Bé tìm và đếm các bạn Halloween, ghi số vào ô trống nhé!', { f: k.c ? H.txt : '#333', w: 700 });
    s += '<rect x="6" y="11" width="178" height="160" rx="8" fill="' + (k.c ? H.sky : '#fff') + '" stroke="' + (k.c ? '#b9a5ec' : '#1d1d1d') + '" stroke-width="1"/>';
    var xs = [28, 61.5, 95, 128.5, 162], ys = [36, 74, 111, 148];
    var grid = [['P', 'G', 'K', 'B', 'M'], ['K', 'B', 'P', 'K', 'G'], ['B', 'K', 'G', 'P', 'B'], ['P', 'K', 'B', 'K', 'S']];
    var jit = [[2, -3], [-3, 2], [3, 3], [-2, -2], [0, 0], [-3, 1], [2, 3], [-2, -2], [3, -1], [-1, 2], [1, -2], [-3, 2], [2, -3], [-2, 1], [3, 2], [-1, 2], [2, -2], [-2, 1], [3, 2], [0, 0]];
    var kc = 0, cols = [H.candy1, H.candy2, H.candy3], pf = ['smile', 'wink', 'open', 'smile'], pi = 0, gi = 0;
    grid.forEach(function(row, r){ row.forEach(function(t, c){
      var j = jit[r * 5 + c], x = xs[c] + j[0], y = ys[r] + j[1];
      if (t === 'P') s += draw(pumpkin(x, y + 2, 0.38, k, { face: pf[pi++], m: pi % 2 }), k, false, 0.9);
      else if (t === 'G') s += draw(ghost(x, y, 0.32, k, { m: gi % 2, face: gi++ === 1 ? 'o' : null }), k, false, 0.9);
      else if (t === 'B') s += draw(bat(x, y, 0.3, k), k, false, 0.8);
      else if (t === 'K') { s += candy(x, y, 0.64, (kc % 2 ? 1 : -1) * (12 + kc * 4), cols[kc % 3], k); kc++; }
      else if (t === 'M') s += moon(x, y, 13, k);
      else s += sparkle(x - 6, y - 4, 5, k) + sparkle(x + 7, y + 6, 3.6, k) + sparkle(x + 8, y - 8, 2.6, k);
    }); });
    /* bảng đếm */
    var items = [['P', 'Bí ngô'], ['G', 'Ma nhỏ'], ['B', 'Dơi con'], ['K', 'Kẹo']];
    items.forEach(function(it, i){
      var bx = 6 + i * 45, by = 178;
      s += '<rect x="' + bx + '" y="' + by + '" width="43" height="50" rx="6" fill="' + (k.c ? '#fff8ee' : '#fff') + '" stroke="' + (k.c ? '#e2a25c' : '#1d1d1d') + '" stroke-width="1"/>';
      var ix = bx + 21.5, iy = by + 15;
      if (it[0] === 'P') s += draw(pumpkin(ix, iy + 1, 0.3, k), k, false, 0.8);
      else if (it[0] === 'G') s += draw(ghost(ix, iy, 0.26, k), k, false, 0.8);
      else if (it[0] === 'B') s += draw(bat(ix, iy, 0.3, k), k, false, 0.8);
      else s += candy(ix, iy, 0.75, -12, H.candy1, k);
      s += T(ix, by + 33, 3.8, it[1], { f: k.c ? H.txt : '#333', w: 700 });
      s += '<rect x="' + (ix - 9) + '" y="' + (by + 36) + '" width="18" height="12" rx="2.5" fill="#fff" stroke="' + (k.c ? '#7d5cc6' : '#1d1d1d') + '" stroke-width="1"/>';
    });
    return s;
  }
  function mazeSheet(k){
    var s = '', N = 7, cs = 20, x0 = 25, y0 = 38, i, j;
    var seed = 20261031;
    function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var vis = [], rw = [], bw = [];
    for (i = 0; i < N; i++) { vis.push([]); rw.push([]); bw.push([]); for (j = 0; j < N; j++) { vis[i].push(false); rw[i].push(true); bw[i].push(true); } }
    var st = [[0, 0]]; vis[0][0] = true;
    while (st.length) {
      var cur = st[st.length - 1], r = cur[0], c = cur[1], nb = [];
      if (r > 0 && !vis[r - 1][c]) nb.push([r - 1, c]);
      if (r < N - 1 && !vis[r + 1][c]) nb.push([r + 1, c]);
      if (c > 0 && !vis[r][c - 1]) nb.push([r, c - 1]);
      if (c < N - 1 && !vis[r][c + 1]) nb.push([r, c + 1]);
      if (!nb.length) { st.pop(); continue; }
      var nx = nb[Math.floor(rnd() * nb.length)];
      if (nx[0] > r) bw[r][c] = false; else if (nx[0] < r) bw[nx[0]][c] = false; else if (nx[1] > c) rw[r][c] = false; else rw[r][nx[1]] = false;
      vis[nx[0]][nx[1]] = true; st.push(nx);
    }
    /* đường đúng */
    var prev = {}, q = [[0, 0]], seen = { '0,0': 1 };
    while (q.length) {
      var p = q.shift(), pr = p[0], pc = p[1];
      [[pr - 1, pc, pr > 0 && !bw[pr - 1][pc]], [pr + 1, pc, pr < N - 1 && !bw[pr][pc]], [pr, pc - 1, pc > 0 && !rw[pr][pc - 1]], [pr, pc + 1, pc < N - 1 && !rw[pr][pc]]].forEach(function(m){
        var key = m[0] + ',' + m[1];
        if (m[2] && !seen[key]) { seen[key] = 1; prev[key] = p; q.push([m[0], m[1]]); }
      });
    }
    var path = [[N - 1, N - 1]];
    while (path[0][0] || path[0][1]) path.unshift(prev[path[0][0] + ',' + path[0][1]]);
    s += T(95, 6, 4.4, 'Bé tìm đường giúp ma nhỏ về ngôi nhà bí ngô nhé!', { f: k.c ? H.txt : '#333', w: 700 });
    var W = N * cs;
    s += '<rect x="' + (x0 - 3) + '" y="' + (y0 - 3) + '" width="' + (W + 6) + '" height="' + (W + 6) + '" rx="6" fill="' + (k.c ? H.sky : '#fff') + '"/>';
    /* kẹo trên đường */
    [0.3, 0.55, 0.8].forEach(function(f, ii){
      var pp = path[Math.round(f * (path.length - 1))];
      s += candy(x0 + pp[1] * cs + cs / 2, y0 + pp[0] * cs + cs / 2, 0.42, ii % 2 ? 15 : -15, [H.candy1, H.candy2, H.candy3][ii], k);
    });
    var wc = k.c ? '#6f4fc0' : '#1d1d1d', d = '';
    d += 'M' + (x0 + cs) + ' ' + y0 + 'H' + (x0 + W) + 'V' + (y0 + W) + 'M' + (x0 + W - cs) + ' ' + (y0 + W) + 'H' + x0 + 'V' + y0;
    for (i = 0; i < N; i++) for (j = 0; j < N; j++) {
      var X = x0 + j * cs, Y = y0 + i * cs;
      if (j < N - 1 && rw[i][j]) d += 'M' + (X + cs) + ' ' + Y + 'V' + (Y + cs);
      if (i < N - 1 && bw[i][j]) d += 'M' + X + ' ' + (Y + cs) + 'H' + (X + cs);
    }
    s += '<path d="' + d + '" fill="none" stroke="' + wc + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
    /* ma ở cửa vào, nhà ở cửa ra */
    s += draw(ghost(x0 + cs / 2, y0 - 15, 0.24, k, { bow: C.pink }), k, false, 0.8);
    s += T(x0 + cs / 2 + 16, y0 - 12, 3.8, '◄ Xuất phát', { f: k.c ? C.pkd : '#333', w: 800, a: 'start' });
    var hx = x0 + W - cs / 2, hy = y0 + W + 28.5;
    var hv = V(hx, hy, 0.45);
    s += solid([
      { d: hv.d('M-6 -36Q-8 -50 -2 -56Q3 -60 7 -56Q4 -48 6 -36Z'), fill: C.st },
      { d: hv.e(-27, 4, 26, 36), fill: C.pkd }, { d: hv.e(27, 4, 26, 36), fill: C.pkd }, { d: hv.e(0, 2, 30, 40), fill: C.pk2 },
      { d: hv.d('M5 -42C12 -56 28 -60 40 -52C32 -42 18 -38 5 -42Z'), fill: C.lf }
    ], k, 0.9);
    [-18, 18].forEach(function(x){ s += k.p(hv.e(x, -12, 9.5, 9.5), '#ffe58a', { w: 0.8 }) + k.s(hv.d('M' + x + ' -21.5V-2.5M' + (x - 9.5) + ' -12H' + (x + 9.5)), 0.7, C.br); });
    s += k.p(hv.d('M-12 42V20Q-12 6 0 6Q12 6 12 20V42Z'), C.st, { w: 0.8 });
    s += T(hx - 30, hy + 4, 3.8, 'Nhà bí ngô ►', { f: k.c ? C.pkd : '#333', w: 800, a: 'end' });
    s += draw(cat(38, 208, 0.3, k), k, false, 0.8) + draw(pumpkin(64, 213, 0.26, k, { face: 'wink' }), k, false, 0.8);
    s += sparkle(86, 204, 3.6, k) + sparkle(14, 196, 2.8, k) + sparkle(80, 222, 2.6, k);
    return s;
  }

  /* ================= DÂY TREO: CỜ ĐUÔI NHEO ================= */
  function flag(k, x0, y0, col, inner){
    var W = 88, B = 12, D = 94, xm = x0 + W / 2, yb = y0 + B, s = '';
    s += piece('M' + x0 + ' ' + y0 + 'H' + (x0 + W) + 'V' + yb + 'L' + xm + ' ' + (yb + D) + 'L' + x0 + ' ' + yb + 'Z', col, k);
    s += glueIn(R(x0 + 0.4, y0 + 0.4, W - 0.8, B - 0.8, 0)) + T(xm, y0 + B / 2 + 1.2, 3.2, 'gấp ra sau · luồn dây · dán', { f: '#777', w: 600 });
    s += fold('M' + x0 + ' ' + yb + 'H' + (x0 + W));
    if (k.c) s += '<path d="M' + (x0 + 7) + ' ' + (yb + 4.5) + 'H' + (x0 + W - 7) + 'L' + xm + ' ' + (yb + D - 11) + 'Z" fill="none" stroke="#fff" stroke-width="1.1" stroke-dasharray="0.01 2.6" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>';
    s += sparkle(x0 + 14, yb + 11, 3.2, k) + sparkle(x0 + W - 14, yb + 11, 3.2, k) + sparkle(xm, yb + 70, 3.6, k);
    return s + inner(xm, yb);
  }
  function pennants(set){
    return function(k){
      var s = '', pos = [[5, 3], [97, 3], [5, 112], [97, 112]];
      set.forEach(function(f, i){ s += flag(k, pos[i][0], pos[i][1], f[0], function(x, y){ return f[1](x, y, k); }); });
      pos.forEach(function(p){ s += SC(p[0] + 31, p[1] + 12 + 66, 65); });
      s += note(223, 'Gấp mép trên ra sau theo nét chấm, luồn dây vào nếp gấp rồi dán lại. Treo xen kẽ các lá cờ.');
      return s;
    };
  }
  var FLAGS1 = [
    [H.hat2, function(x, y, k){ return draw(pumpkin(x, y + 32, 0.62, k, { face: 'open' }), k, false, 1); }],
    [C.pk2, function(x, y, k){ return draw(ghost(x, y + 33, 0.5, k, { bow: C.pink }), k, false, 1); }],
    [C.yel, function(x, y, k){ return draw(cat(x, y + 33, 0.48, k), k, false, 1); }],
    [H.grass, function(x, y, k){ return draw(bat(x, y + 30, 0.62, k), k, false, 1); }]
  ];
  var FLAGS2 = [
    ['#7fd1c7', function(x, y, k){ return draw(witch(x, y + 36, 0.42, k), k, false, 0.9); }],
    [H.hat, function(x, y, k){ return moon(x, y + 30, 17, k) + sparkle(x - 22, y + 30, 3, k) + sparkle(x + 22, y + 34, 2.6, k); }],
    ['#f9b3c8', function(x, y, k){ return candy(x - 12, y + 22, 0.62, -20, H.candy2, k) + candy(x + 13, y + 27, 0.62, 25, H.candy3, k) + candy(x, y + 46, 0.62, -8, C.pur2, k); }],
    [C.blue, function(x, y, k){ return pumpkinHouse(x, y + 33, k, 0.42); }]
  ];

  /* ================= DÂY MA TRẮNG NẮM TAY ================= */
  function ghostChain(k){
    var s = '', sc = 0.5, xs = [33, 95, 157], ys = [40, 112, 184];
    var acc = [
      [{ bow: C.pink }, { face: 'wink', tie: C.pk }, { face: 'o' }],
      [{ face: 'sleep', tie: C.pur2 }, { bow: C.pk, face: 'tongue' }, { face: 'heart' }],
      [{ face: 'grin' }, { bow: '#7fd1c7', face: 'kiss' }, { face: 'open', tie: C.lf }]
    ];
    ys.forEach(function(y, r){
      xs.forEach(function(x, i){
        var v = V(x, y, sc), parts = [], o = { noArms: true }, a = acc[r][i];
        parts.push({ d: v.cap(-28, 4, -44, 4, 13), fill: C.gh, sc: C.ghk }, { d: v.cap(28, 4, 44, 4, 13), fill: C.gh, sc: C.ghk });
        parts.push({ d: v.e(-46, 4, 9), fill: C.gh, sc: C.ghk }, { d: v.e(46, 4, 9), fill: C.gh, sc: C.ghk });
        for (var key in a) o[key] = a[key];
        var g = ghost(x, y, sc, k, o);
        s += sticker(parts.concat(g.parts), k) + g.top;
        s += punch(n(x - 46 * sc), n(y + 4 * sc)) + punch(n(x + 46 * sc), n(y + 4 * sc));
        if (i === 0) s += SC(n(x), n(y - 52 * sc - 3.6), 0);
      });
    });
    s += note(222, 'Cắt rời từng bạn ma. Xỏ dây qua lỗ ở hai bàn tay để các bạn ma nắm tay nhau thành dây.');
    return s;
  }

  /* ================= DÂY BÍ NGÔ NHIỀU NÉT MẶT ================= */
  var YP = { c1: '#f0b43a', c2: '#ffd35c', rib: '#d39a1f' }, WP = { c1: '#efdcbc', c2: '#fff6e8', rib: '#cdb08a' }, PP = { c1: '#6f4fc0', c2: '#8d70dc', rib: '#5b44a3' };
  function mix(a, b){ var o = {}, key; for (key in a) o[key] = a[key]; for (key in b) o[key] = b[key]; return o; }
  function grid9(k, items){
    var s = '', xs = [32, 95, 158], ys = [46, 118, 190];
    items.forEach(function(it, i){ s += it(xs[i % 3], ys[Math.floor(i / 3)], k); });
    return s;
  }
  function pkItem(o, sc){
    return function(x, y, k){
      sc = sc || 0.68;
      return draw(pumpkin(x, y, sc, k, o), k, true) + punch(n(x - 12 * sc), n(y - 13 * sc)) + punch(n(x + 12 * sc), n(y - 13 * sc));
    };
  }
  function pumpkinChain(k){
    var s = grid9(k, [
      pkItem({ face: 'smile', bow: C.pink }), pkItem({ face: 'wink' }), pkItem(mix(YP, { face: 'open' })),
      pkItem({ face: 'heart' }), pkItem({ face: 'grin', hat: H.hat }), pkItem(mix(WP, { face: 'sleep', bow: '#7fd1c7' })),
      pkItem(mix(YP, { face: 'tongue' })), pkItem({ face: 'o', m: true }), pkItem(mix(PP, { face: 'kiss', hat: C.grn }))
    ]);
    s += SC(4.5, 50, 90) + SC(4.5, 122, 90) + SC(4.5, 194, 90);
    s += note(223, 'Cắt rời 9 quả bí ngô. Xỏ dây vào lỗ trái, luồn ra lỗ phải, treo thành dây bí ngô.');
    return s;
  }

  /* ================= DÂY CHỮ HAPPY HALLOWEEN ================= */
  function letterItem(ch, purple){
    return function(x, y, k){
      var sc = 0.68, o = purple ? mix(PP, { face: 'none' }) : { face: 'none' };
      var t = draw(pumpkin(x, y, sc, k, o), k, true);
      t += OT(x, n(y + 10), 23, ch, purple ? C.yel : '#fff', k, { sc: purple ? '#2f2156' : '#7a3a10', sw: 1.4 });
      return t + punch(n(x - 12 * sc), n(y - 15 * sc)) + punch(n(x + 12 * sc), n(y - 15 * sc));
    };
  }
  function decoItem(kind){
    return function(x, y, k){
      if (kind === 'bat') return draw(bat(x, y + 4, 0.52, k), k, true) + punch(n(x - 34 * 0.52), n(y + 4 - 14 * 0.52)) + punch(n(x + 34 * 0.52), n(y + 4 - 14 * 0.52));
      if (kind === 'ghost') return draw(ghost(x, y, 0.47, k, { bow: C.pink }), k, true) + punch(n(x - 12 * 0.47), n(y - 34 * 0.47)) + punch(n(x + 12 * 0.47), n(y - 34 * 0.47));
      if (kind === 'cat') return draw(cat(x, y - 2, 0.46, k), k, true) + punch(n(x - 12 * 0.46), n(y - 2 - 37 * 0.46)) + punch(n(x + 12 * 0.46), n(y - 2 - 37 * 0.46));
      var v = V(x, y, 1);
      return sticker([{ d: v.e(0, 0, 22), fill: C.yel }], k) + moon(x, y, 22, k).replace(/^<path[^>]*>/, '') + punch(x - 9, y - 13) + punch(x + 9, y - 13);
    };
  }
  function lettersHappy(k){
    var s = grid9(k, [letterItem('H'), letterItem('A', 1), letterItem('P'), letterItem('P', 1), letterItem('Y'), decoItem('bat'), decoItem('ghost'), decoItem('cat'), decoItem('moon')]);
    s += SC(4.5, 50, 90) + SC(4.5, 122, 90) + SC(4.5, 194, 90);
    s += note(223, 'Cắt rời từng hình, xỏ dây theo thứ tự chữ HAPPY. Treo các bạn dơi, ma, mèo, trăng xen giữa hai chữ.');
    return s;
  }
  function lettersHalloween(k){
    var s = grid9(k, 'HALLOWEEN'.split('').map(function(c, i){ return letterItem(c, i % 2); }));
    s += SC(4.5, 50, 90) + SC(4.5, 122, 90) + SC(4.5, 194, 90);
    s += note(223, 'Cắt rời từng chữ, xỏ dây theo thứ tự HALLOWEEN, nối sau dây HAPPY.');
    return s;
  }

  THD.add('halloween', [
    { id: 'day-co-duoi-nheo', name: 'Dây cờ đuôi nheo', tag: 'Treo lớp · 2 trang', steps: ['Tô màu 8 lá cờ', 'Cắt, gấp mép trên', 'Luồn dây, dán, treo'], pages: [pennants(FLAGS1), pennants(FLAGS2)], sub: ['Bộ 1', 'Bộ 2'] },
    { id: 'day-ma-trang', name: 'Dây ma trắng nắm tay', tag: 'Treo lớp', steps: ['Tô màu 9 bạn ma', 'Cắt rời từng bạn ma', 'Xỏ dây qua 2 tay, treo'], pages: [ghostChain] },
    { id: 'day-bi-ngo-mat-cuoi', name: 'Dây bí ngô 9 nét mặt', tag: 'Treo lớp', steps: ['Tô màu 9 quả bí', 'Cắt rời từng quả', 'Xỏ dây qua 2 lỗ, treo'], pages: [pumpkinChain] },
    { id: 'day-chu-happy-halloween', name: 'Dây chữ Halloween', tag: 'Treo lớp · 2 trang', steps: ['Tô màu chữ, hình', 'Cắt rời từng hình', 'Xỏ dây đúng thứ tự'], pages: [lettersHappy, lettersHalloween], sub: ['HAPPY', 'HALLOWEEN'] },
    { id: 'roi-que-halloween', name: 'Rối que bạn Halloween', tag: 'Rối que', steps: ['Tô màu 4 nhân vật', 'Cắt rời, dán que kem', 'Cầm que diễn rối'], pages: [stickPuppets] },
    { id: 'roi-tui-giay-cu-meo', name: 'Rối túi giấy cú mèo', tag: 'Rối túi giấy', steps: ['Tô màu đầu và thân', 'Cắt theo nét đứt', 'Dán lên túi giấy'], pages: [bagOwl] },
    { id: 'gio-keo-bi-ngo', name: 'Giỏ xin kẹo bí ngô', tag: 'Gấp giấy', steps: ['Tô màu giỏ và quai', 'Cắt, gấp 4 vách lên', 'Dán mép, dán quai'], pages: [basket] },
    { id: 'bang-dau-doi', name: 'Băng đội đầu dơi con', tag: 'Đội đầu', steps: ['Tô dơi và 3 dải', 'Cắt theo nét đứt', 'Nối dải, dán dơi, đội'], pages: [batBand] },
    { id: 'to-mau-dem-halloween', name: 'Tô màu đêm Halloween', tag: 'Tô màu', steps: ['Ngắm tranh, kể tên', 'Tô màu thật đẹp', 'Kể chuyện về tranh'], pages: [coloringScene], noLegend: true },
    { id: 'phieu-dem-me-cung', name: 'Phiếu đếm và mê cung', tag: '2 trang', steps: ['Đếm, ghi số vào ô', 'Vẽ đường về nhà', 'Tô màu các hình'], pages: [countSheet, mazeSheet], sub: ['Tìm và đếm', 'Mê cung'], noLegend: true },
  ]);
})();
