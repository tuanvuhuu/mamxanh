/* giang-sinh-2: 10 mẫu tạo hình Giáng sinh mới (nón chân lò xo, búp bê dán ảnh, cây thông quạt, lắc lư,
   thiệp bất ngờ, băng đô tuần lộc, rối miệng, kẹt ống khói, rối ngón tay chú lùn, bộ ghép hình) */
(function(){
  var L = THD.lib, G = THD.gs; if (!G) return;
  var n = L.n, R = L.R, CAP = L.CAP, STAR = L.STAR, T = L.T, punch = L.punch, SC = L.SC;
  var TF = G.TF, EA = G.EA, hl = G.hl, tx = G.tx, snowflake = G.snowflake, holly = G.holly, hollow = G.hollow;
  /* bảng màu riêng (không sửa G.X dùng chung) */
  var X = Object.assign({}, G.X, {
    red: '#e63946', redd: '#b8242f', grn: '#2a9d5c', grn2: '#52b788', grn3: '#a7dcbc', gold: '#f4c430', golk: '#c9921a',
    rd: '#b07850', rd2: '#8c5a3c', tan: '#c99665', mz: '#f6e3c8', cream: '#fff4e6', skin: '#fdd8bf', ck: '#ff8fa3',
    dark: '#2b1a14', fur: '#ffffff', snow: '#f7fbff', navy: '#33415c', blue: '#4a9fe0', sky: '#cfe8f7', pink: '#f7a8b8',
    pur: '#9a7fe0', org: '#f6893a', yel: '#ffd84d', rose: '#ffd6e0', ice: '#e4f3fc', teal: '#2fa9a6'
  });
  var BOOT = '#3b3340', BRICK = '#d8664f', BRICK2 = '#c2533f', PINKM = '#f9b3c0', TONG = '#ef6b6b', PAL = '#a83240',
      LINE = '#3a2620', NOSE = '#f59a85', FUR2 = '#eef3f9', FURL = '#c8d3e0';
  /* tuần lộc dễ thương thống nhất: đầu nâu ấm, gạc nâu sẫm đơn giản, tai hồng, mõm kem */
  var DH = X.tan, DA = X.rd2, DMZ = X.mz;
  /* gạc: thân + 1 nhánh ngoài + 1 nhánh ngọn, gốc (bx, by), m = -1 trái / 1 phải, s tỉ lệ (cao khoảng 36s) */
  function deerAnt(bx, by, m, s){
    function c(x1, y1, x2, y2, w){ return CAP(n(bx + x1 * m * s), n(by + y1 * s), n(bx + x2 * m * s), n(by + y2 * s), n(w * s)); }
    return [c(0, 0, 4, -31, 7), c(2.4, -14, 13.5, -22, 5.6), c(3.6, -26, 11, -35, 5.2)];
  }

  /* ---------- bút riêng: nét nâu sẫm mảnh (bản màu), nét đen rõ (bản tô) ---------- */
  var UID = 0;
  function PEN(k0){
    var c = k0.c, k = { c: c, school: k0.school, k: c ? LINE : '#1d1d1d', w: c ? 0.62 : 1.0, id: 'g2' + (++UID) };
    function swp(w){ w = w == null ? 0.8 : +w; return c ? n(Math.min(0.66, Math.max(0.28, w * 0.72))) : n(Math.min(1.0, Math.max(0.5, w * 0.85))); }
    function sws(w){ w = w == null ? 0.9 : +w; return c ? n(Math.max(0.3, w * 0.78)) : n(Math.max(0.5, w * 0.85)); }
    k.f = function(col, keep){ return c || keep ? col : '#fff'; };
    k.s = function(d, w, col, o){ return '<path d="' + d + '" fill="none" stroke="' + (c ? (col || k.k) : '#1d1d1d') + '" stroke-width="' + sws(w) + '" stroke-linecap="round" stroke-linejoin="round"' + (o || '') + '/>'; };
    k.p = function(d, col, o){
      o = o || {}; var t = o.t ? ' transform="' + o.t + '"' : '', sh = c && (o.sh || (o.sh !== 0 && !o.keep)) ? '<path d="' + d + '"' + t + ' fill="url(#' + k.id + 'v)"/>' : '';
      if (o.ns) return '<path d="' + d + '"' + t + ' fill="' + k.f(col, o.keep) + '"/>' + (o.sh ? sh : '');
      return '<path d="' + d + '"' + t + ' fill="' + k.f(col, o.keep) + '"/>' + sh + '<path d="' + d + '"' + t + ' fill="none" stroke="' + (c ? (o.sc || k.k) : '#1d1d1d') + '" stroke-width="' + swp(o.w) + '" stroke-linejoin="round"/>';
    };
    k.defs = c ? '<defs><linearGradient id="' + k.id + 'v" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#3a2620" stop-opacity="0"/><stop offset="1" stop-color="#3a2620" stop-opacity=".17"/></linearGradient>' +
      '<linearGradient id="' + k.id + 'w" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3a2620" stop-opacity=".08"/></linearGradient>' +
      '<radialGradient id="' + k.id + 'c"><stop offset="0" stop-color="#ff7d95" stop-opacity=".8"/><stop offset=".6" stop-color="#ff95a8" stop-opacity=".45"/><stop offset="1" stop-color="#ffb3c0" stop-opacity="0"/></radialGradient></defs>' : '';
    return k;
  }
  function W(fn){ return function(k0){ var k = PEN(k0); return k.defs + fn(k); }; }
  /* hình dán: viền cắt nét đứt mảnh, nền trắng, mảng có khối nhẹ */
  function sticker(parts, k){
    var a = '', b = '', c = '';
    parts.forEach(function(p){
      var ds = p.u || [p.d], t = p.t ? ' transform="' + p.t + '"' : '', sc = k.c ? (p.sc || k.k) : '#1d1d1d', sw = p.sw || k.w;
      ds.forEach(function(d){
        a += '<path d="' + d + '"' + t + ' fill="none" stroke="#6f6f6f" stroke-width="7" stroke-dasharray="1.9 1.3" stroke-linejoin="round"/>';
        b += '<path d="' + d + '"' + t + ' fill="#fff" stroke="#fff" stroke-width="6.4" stroke-linejoin="round"/>';
      });
      var sh = k.c && !p.flat;
      if (p.u) {
        ds.forEach(function(d){ c += '<path d="' + d + '"' + t + ' fill="none" stroke="' + sc + '" stroke-width="' + n(2 * sw) + '" stroke-linejoin="round"/>'; });
        ds.forEach(function(d){ c += '<path d="' + d + '"' + t + ' fill="' + k.f(p.fill) + '"/>'; });
        if (sh) ds.forEach(function(d){ c += '<path d="' + d + '"' + t + ' fill="url(#' + k.id + 'v)"/>'; });
      } else c += '<path d="' + p.d + '"' + t + ' fill="' + k.f(p.fill) + '"/>' + (sh ? '<path d="' + p.d + '"' + t + ' fill="url(#' + k.id + 'v)"/>' : '') + '<path d="' + p.d + '"' + t + ' fill="none" stroke="' + sc + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    });
    return a + b + c;
  }
  var CUT = '#5c5c5c';
  function piece(d, fill, k, t){ t = t ? ' transform="' + t + '"' : ''; return '<path d="' + d + '"' + t + ' fill="' + k.f(fill) + '"/>' + (k.c ? '<path d="' + d + '"' + t + ' fill="url(#' + k.id + 'w)"/>' : '') + '<path d="' + d + '"' + t + ' fill="none" stroke="' + CUT + '" stroke-width="0.5" stroke-dasharray="1.9 1.3" stroke-linejoin="round"/>'; }
  function cutLine(d){ return '<path d="' + d + '" fill="none" stroke="' + CUT + '" stroke-width="0.5" stroke-dasharray="1.9 1.3"/>'; }
  function fold(d){ return '<path d="' + d + '" fill="none" stroke="#8c8c8c" stroke-width="0.6" stroke-dasharray="0.01 1.5" stroke-linecap="round"/>'; }
  function dan(tx_, ty, rot){ return tx_ != null ? T(tx_, ty + 0.9, 2.6, 'dán', { f: '#a3a3a3', w: 600, t: rot ? 'rotate(' + rot + ' ' + tx_ + ' ' + ty + ')' : '' }) : ''; }
  function glue(d, tx_, ty, rot){ return '<path d="' + d + '" fill="#efefef" stroke="' + CUT + '" stroke-width="0.5" stroke-dasharray="1.9 1.3" stroke-linejoin="round"/>' + dan(tx_, ty, rot); }
  function glueIn(d, tx_, ty, rot){ return '<path d="' + d + '" fill="#ededed" stroke="none"/>' + dan(tx_, ty, rot); }
  function lb(x, y, t, o){ return T(x, y, 2.5, t, Object.assign({ f: '#a6a6a6', w: 600 }, o || {})); }
  function note(y, t){ return T(95, y, 3, t, { f: '#8f8f8f', w: 500 }); }
  function dot(x, y, r, col, k, o){ return k.p(EA(x, y, r), col, Object.assign({ w: 0.6 }, o || {})); }
  function gloss(x, y, rx, ry, rot, op){ return '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="' + n(rx) + '" ry="' + n(ry) + '" transform="rotate(' + (rot || -30) + ' ' + n(x) + ' ' + n(y) + ')" fill="#fff" opacity="' + (op || 0.75) + '"/>'; }
  function sparkle(x, y, r, k, col){ return k.p('M' + x + ' ' + (y - r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + 'Z', col || X.gold, { w: 0.5 }); }
  /* đường mây bồng: nối các điểm bằng cung tròn lồi ra ngoài (đa giác theo chiều kim đồng hồ: sw = 1) */
  function bumps(pts, sw, f){
    var s = ''; f = f || 1.04;
    for (var i = 1; i < pts.length; i++) { var a = pts[i - 1], b = pts[i], r = n(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2 * f); s += 'A' + r + ' ' + r + ' 0 0 ' + sw + ' ' + n(b[0]) + ' ' + n(b[1]); }
    return s;
  }
  function cloudE(cx, cy, rx, ry, nb, f){
    var p = []; for (var i = 0; i <= nb; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / nb; p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); }
    return 'M' + n(p[0][0]) + ' ' + n(p[0][1]) + bumps(p, 1, f) + 'Z';
  }
  /* dải mây (viền lông mũ): hình chữ nhật bo, mép lượn sóng */
  function cloudBar(x, y, w, h, nb){
    var p = [], st = w / nb, r = h / 2;
    for (var i = 0; i <= nb; i++) p.push([x + i * st, y]);
    var q = [[x + w, y + h]]; for (var j = nb - 1; j >= 0; j--) q.push([x + j * st, y + h]);
    return 'M' + n(x) + ' ' + n(y) + bumps(p, 1, 1.15) + 'A' + n(r * 1.05) + ' ' + n(r * 1.05) + ' 0 0 1 ' + n(x + w) + ' ' + n(y + h) + bumps(q, 1, 1.15) + 'A' + n(r * 1.05) + ' ' + n(r * 1.05) + ' 0 0 1 ' + n(x) + ' ' + n(y) + 'Z';
  }
  /* râu mây ông Noel quanh tâm (0,0): từ má trái vòng xuống má phải, mép trong cong dưới mũi */
  function beardD(w, h, top, nb, inner){
    var p = [];
    for (var i = 0; i <= nb; i++) { var a = Math.PI - i * Math.PI / nb; p.push([w * Math.cos(a), top + (h - top) * Math.sin(a)]); }
    var d = 'M' + n(p[0][0]) + ' ' + n(p[0][1]) + bumps(p, 0, 1.08);
    return d + 'Q' + n(w * 0.55) + ' ' + n(inner) + ' 0 ' + n(inner) + 'Q' + n(-w * 0.55) + ' ' + n(inner) + ' ' + n(p[0][0]) + ' ' + n(p[0][1]) + 'Z';
  }
  function KS(k){ return k.c ? k.k : '#1d1d1d'; }

  /* ---------- nhân vật kiểu sticker (đầu ở 0,0; cao khoảng -47…40) ----------
     b: mảng có viền, u: nhóm hợp nhất, p: chi tiết (sh: có khối), s: nét, h: chấm sáng, ck: má, nz: mũi bóng, g: vệt bóng */
  var MUST2 = 'M0 3Q-3 -0.5 -8 0.5Q-13 1.5 -15 5.5Q-16.5 8.5 -14 9Q-12.5 6.8 -10 7.8Q-6 9.8 -2.6 7.6Q-1 6.6 0 5.6Q1 6.6 2.6 7.6Q6 9.8 10 7.8Q12.5 6.8 14 9Q16.5 8.5 15 5.5Q13 1.5 8 0.5Q3 -0.5 0 3Z';
  var CH2 = {};
  CH2.santa = function(){
    var o = [
      { b: 'M-24 40Q-26 21 -13 17H13Q26 21 24 40Z', f: X.red },
      { b: 'M-21 -16C-20 -36 -6 -48 10 -47C22 -46 29 -39 31 -30L22 -31C22 -26 21 -21 20 -16Z', f: X.red },
      { b: cloudE(31, -30, 6.6, 6.6, 9), f: X.fur },
      { b: EA(-17.5, 0, 3.8, 4.8), f: X.skin }, { b: EA(17.5, 0, 3.8, 4.8), f: X.skin },
      { b: EA(0, -2, 17, 16.5), f: X.skin },
      { b: beardD(23, 31, -4, 9, 8), f: X.fur },
      { b: cloudBar(-24, -26, 48, 10, 8), f: X.fur },
      { p: R(-3.2, 17.5, 6.4, 22.5, 0), f: X.fur, w: 0.5 },
      { p: R(-24.6, 29, 49.2, 5, 0), f: X.dark, w: 0.5, sh: 0 },
      { p: R(-5.5, 27.6, 11, 7.8, 1.6), f: X.gold, w: 0.5, sh: 1 }, { p: R(-2.6, 29.6, 5.2, 3.8, 0.6), f: X.dark, keep: 1, w: 0.4 },
      { p: beardD(14, 27, 8, 6, 12), f: FUR2, ns: 1 },
      { s: 'M-9 22Q-6 25 -2.5 23.5M2.5 23.5Q6 25 9 22M-15 13Q-13 16.5 -10 15.5M10 15.5Q13 16.5 15 13', w: 0.7, c: FURL },
      { p: EA(-12, -31, 1.3), f: '#fff', ns: 1 }, { p: EA(-2, -38.5, 1.3), f: '#fff', ns: 1 }, { p: EA(9, -42, 1.2), f: '#fff', ns: 1 },
      { p: EA(5, -31, 1.3), f: '#fff', ns: 1 }, { p: EA(16, -37, 1.2), f: '#fff', ns: 1 }, { p: EA(-6, -29, 1), f: '#fff', ns: 1 }
    ];
    return o.concat(eyes2(7, -7, 2.4, 3), [
      { p: cloudE(-7.5, -13.2, 3.8, 1.6, 6, 1.2), f: X.fur, w: 0.45 }, { p: cloudE(7.5, -13.2, 3.8, 1.6, 6, 1.2), f: X.fur, w: 0.45 },
      { ck: [-12.5, -0.5, 3.8, 2.6] }, { ck: [12.5, -0.5, 3.8, 2.6] },
      { p: 'M-3.4 11.5Q0 16.5 3.4 11.5Q0 12.6 -3.4 11.5Z', f: '#d63b3b', w: 0.5 },
      { p: TF(MUST2, 0, 2.6, 1.05), f: X.fur, w: 0.55, sh: 1 },
      { nz: [0, 1.8, 3.9, 3.3] }
    ]);
  };
  /* ông Noel cả người: tay trái ôm quà, tay phải vẫy */
  function santaFull(cx, cy, sc, k, st){
    function t(d){ return TF(d, cx, cy, sc); }
    var bootL = 'M-16 47L-3 47L-3 55Q-3 59 -7 59L-21 59Q-26 59 -26 55.5Q-26 51 -19 50.5L-16 50.5Z';
    var pre = [
      { d: t(CAP(22, 23, 33, 9, 9)), fill: X.red }, { d: t(EA(35, 6, 5.4, 5.8)), fill: X.grn }, { d: t(EA(30, 7.5, 2.2, 3.4, -30)), fill: X.grn },
      { d: t(R(-15, 36, 12.5, 14, 2)), fill: X.red }, { d: t(R(2.5, 36, 12.5, 14, 2)), fill: X.red },
      { d: t(bootL), fill: BOOT }, { d: t(MXd(bootL)), fill: BOOT }
    ];
    var o = ch('santa', cx, cy, sc, k, st, pre);
    o += k.p(t(cloudBar(-17, 46, 15, 4.4, 3)), X.fur, { w: 0.45 }) + k.p(t(cloudBar(2, 46, 15, 4.4, 3)), X.fur, { w: 0.45 });
    o += k.p(t(cloudBar(26, 9.5, 11, 5, 3)), X.fur, { w: 0.45, t: 'rotate(-50 ' + n(cx + 31 * sc) + ' ' + n(cy + 12 * sc) + ')' });
    o += k.p(t(CAP(-22, 23, -26, 33, 9)), X.red, { w: 0.55 });
    o += giftSt(cx - 22 * sc, cy + 33 * sc, 18 * sc, 15 * sc, X.blue, X.gold, k, true);
    o += k.p(t(EA(-31.5, 34, 4.2, 4.8)), X.grn, { w: 0.55 }) + k.p(t(EA(-13, 34, 4.2, 4.8)), X.grn, { w: 0.55 });
    return o;
  }
  function eyes2(x, y, rx, ry){ return [{ e: [-x, y, rx, ry] }, { e: [x, y, rx, ry] }]; }
  /* vẽ nhân vật tại cx, cy, tỉ lệ s; st = có viền cắt; pre = mảng thêm (toạ độ tuyệt đối) vẽ trước */
  function ch(name, cx, cy, s, k, st, pre){
    var ops = CH2[name](), out = '', parts = (pre || []).slice();
    function sw(w){ return n(w * (0.55 + 0.45 * s)); }
    function tf(d){ return TF(d, cx, cy, s); }
    ops.forEach(function(o){ if (o.b || o.u) parts.push(o); });
    var conv = parts.map(function(o){ return o.d ? o : o.u ? { u: o.u.map(tf), fill: o.f } : { d: tf(o.b), fill: o.f }; });
    if (st) out += sticker(conv, k);
    else conv.forEach(function(o){
      if (o.u) {
        o.u.forEach(function(d){ out += '<path d="' + d + '" fill="none" stroke="' + KS(k) + '" stroke-width="' + n(2 * k.w) + '" stroke-linejoin="round"/>'; });
        o.u.forEach(function(d){ out += k.p(d, o.fill, { ns: true, sh: 1 }); });
      } else out += k.p(o.d, o.fill, { w: k.w * 1.39, sh: 1 });
    });
    ops.forEach(function(o){
      if (o.p) out += k.p(tf(o.p), o.f, { w: sw(o.w || 0.8), ns: o.ns && k.c, keep: o.keep, sh: o.sh });
      else if (o.s) out += k.s(tf(o.s), sw(o.w || 0.8), o.c);
      else if (o.h) out += hl(cx + o.h[0] * s, cy + o.h[1] * s, o.h[2] * s);
      else if (o.e) out += eye2(cx + o.e[0] * s, cy + o.e[1] * s, o.e[2] * s, o.e[3] * s, k);
      else if (o.ck) out += cheek(cx + o.ck[0] * s, cy + o.ck[1] * s, o.ck[2] * s, o.ck[3] * s, k);
      else if (o.nz) out += nose(cx + o.nz[0] * s, cy + o.nz[1] * s, o.nz[2] * s, o.nz[3] * s, k);
      else if (o.g) out += gloss(cx + o.g[0] * s, cy + o.g[1] * s, o.g[2] * s, o.g[3] * s, o.g[4], o.g[5]);
    });
    return out;
  }
  function PT(cx, cy, r, deg){ var a = deg * Math.PI / 180; return [n(cx + r * Math.cos(a)), n(cy + r * Math.sin(a))]; }
  function J(p){ return p[0] + ' ' + p[1]; }
  /* hình quạt vành khăn, góc tăng a1 -> a2 (độ) */
  function sector(cx, cy, r1, r2, a1, a2){
    var lg = (a2 - a1) > 180 ? 1 : 0, p1 = PT(cx, cy, r2, a1), p2 = PT(cx, cy, r2, a2);
    if (r1 <= 0) return 'M' + cx + ' ' + cy + 'L' + J(p1) + 'A' + r2 + ' ' + r2 + ' 0 ' + lg + ' 1 ' + J(p2) + 'Z';
    var q2 = PT(cx, cy, r1, a2), q1 = PT(cx, cy, r1, a1);
    return 'M' + J(p1) + 'A' + r2 + ' ' + r2 + ' 0 ' + lg + ' 1 ' + J(p2) + 'L' + J(q2) + 'A' + r1 + ' ' + r1 + ' 0 ' + lg + ' 0 ' + J(q1) + 'Z';
  }
  function arcLine(cx, cy, r, a1, a2){ return 'M' + J(PT(cx, cy, r, a1)) + 'A' + r + ' ' + r + ' 0 0 ' + (a2 > a1 ? 1 : 0) + ' ' + J(PT(cx, cy, r, a2)); }
  /* cung gợn sóng (lông, râu): đi từ a1 tới a2 */
  function scArc(cx, cy, r, a1, a2, nb, amp){
    var s = '', st = (a2 - a1) / nb;
    for (var i = 0; i < nb; i++) { var c = PT(cx, cy, r + amp * 2, a1 + st * (i + 0.5)), e = PT(cx, cy, r, a1 + st * (i + 1)); s += 'Q' + J(c) + ' ' + J(e); }
    return s;
  }
  /* xoay + dời đường (chỉ M L Q C Z) */
  function RT(d, ang, ox, oy){
    var a = ang * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), tk = d.match(/[A-Za-z]|-?\d*\.?\d+/g), out = [], i = 0;
    while (i < tk.length) {
      if (/[A-Za-z]/.test(tk[i])) { out.push(tk[i]); i++; continue; }
      var x = +tk[i], y = +tk[i + 1]; out.push(n(ox + x * c - y * s), n(oy + x * s + y * c)); i += 2;
    }
    return out.join(' ');
  }
  /* lật ngang quanh trục x = 0 (chỉ M L Q C Z) */
  function MXd(d){ var tk = d.match(/[A-Za-z]|-?\d*\.?\d+/g), out = [], i = 0; while (i < tk.length) { if (/[A-Za-z]/.test(tk[i])) { out.push(tk[i]); i++; continue; } out.push(n(-tk[i]), +tk[i + 1]); i += 2; } return out.join(' '); }
  function gLbl(x, y, t, rot){ return T(x, y, 2.4, t || 'gấp', { f: '#a0a0a0', w: 600, t: rot ? 'rotate(' + rot + ' ' + x + ' ' + y + ')' : '' }); }
  function eye2(x, y, rx, ry, k){ return k.p(EA(x, y, rx, ry), X.dark, { keep: true, w: 0.4 }) + hl(x + rx * 0.3, y - ry * 0.38, rx * 0.42) + hl(x - rx * 0.35, y + ry * 0.42, rx * 0.17); }
  function cheek(x, y, rx, ry, k){ return k.c ? '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="' + n(rx * 1.3) + '" ry="' + n(ry * 1.3) + '" fill="url(#' + k.id + 'c)"/>' : ''; }
  function smile(x, y, w, k, col){ return k.s('M' + (x - w) + ' ' + y + 'Q' + x + ' ' + (y + w * 0.8) + ' ' + (x + w) + ' ' + y, 1.1, col || X.dark); }
  function nose(x, y, rx, ry, k, col){ return k.p(EA(x, y, rx, ry), col || NOSE, { w: 0.6, sh: 1 }) + gloss(x - rx * 0.32, y - ry * 0.35, rx * 0.36, ry * 0.24, -25, 0.85); }
  function googly(x, y, r, k, dx){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + KS(k) + '" stroke-width="' + (k.c ? 0.45 : 0.7) + '"/>' + '<circle cx="' + n(x + (dx || 0.6)) + '" cy="' + n(y + 0.5) + '" r="' + n(r * 0.52) + '" fill="' + X.dark + '"/>' + hl(x + (dx || 0.6) + r * 0.18, y - r * 0.05, r * 0.17); }
  var MUST = 'M0 4Q-5 0.5 -11 3Q-13.5 7 -9 8.5Q-4 9 0 6Q4 9 9 8.5Q13.5 7 11 3Q5 0.5 0 4Z';
  var LEAF = 'M0 0Q2.5 -3.5 4.5 -2.6Q5.5 -5.6 8.5 -4.4Q10 -6.6 12.5 -4Q15 -2.5 16 0Q15 2.5 12.5 4Q10 6.6 8.5 4.4Q5.5 5.6 4.5 2.6Q2.5 3.5 0 0Z';
  function giftSt(x, y, w, h, col, rib, k, flat){
    var ty = y - h / 2, parts = [{ d: 'M' + n(x) + ' ' + n(ty + 1) + 'Q' + n(x - w * 0.42) + ' ' + n(ty - 9) + ' ' + n(x - w * 0.36) + ' ' + n(ty - 1) + 'Q' + n(x - w * 0.2) + ' ' + n(ty + 2) + ' ' + n(x) + ' ' + n(ty + 1) + 'Z', fill: rib },
      { d: 'M' + n(x) + ' ' + n(ty + 1) + 'Q' + n(x + w * 0.42) + ' ' + n(ty - 9) + ' ' + n(x + w * 0.36) + ' ' + n(ty - 1) + 'Q' + n(x + w * 0.2) + ' ' + n(ty + 2) + ' ' + n(x) + ' ' + n(ty + 1) + 'Z', fill: rib },
      { d: R(x - w / 2, ty + 5, w, h - 5, 1.5), fill: col }, { d: R(x - w / 2 - 2, ty, w + 4, 7, 1.5), fill: col }];
    var s = flat ? parts.map(function(p){ return k.p(p.d, p.fill, { w: k.w * 1.3 }); }).join('') : sticker(parts, k);
    var dots = '';
    for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) { var dx = x - w / 2 + w * (0.17 + 0.33 * i) + (j % 2 ? w * 0.08 : 0), dy = ty + 9 + (h - 11) * (0.15 + 0.35 * j); if (Math.abs(dx - x) > w * 0.14) dots += k.p(EA(dx, dy, w * 0.045), '#fff', { ns: true }); }
    s += (k.c ? dots : '') + k.p(R(x - w * 0.09, ty, w * 0.18, h, 0), rib, { w: 0.55 }) + k.p(EA(x, ty + 0.6, w * 0.09, 2.4), rib, { w: 0.55 });
    s += k.s('M' + n(x - w * 0.12) + ' ' + n(ty - 1) + 'Q' + n(x - w * 0.24) + ' ' + n(ty - 4) + ' ' + n(x - w * 0.3) + ' ' + n(ty - 2) + 'M' + n(x + w * 0.12) + ' ' + n(ty - 1) + 'Q' + n(x + w * 0.24) + ' ' + n(ty - 4) + ' ' + n(x + w * 0.3) + ' ' + n(ty - 2), 0.5, 'rgba(58,38,32,.55)');
    return s;
  }

  /* =========== 1. ÔNG NOEL NÓN CHÂN LÒ XO =========== */
  function santaCone(k){
    var s = '', ax = 95, ay = 3, Rr = 100, g = '', A1 = 30.4, A2 = 149.6;
    g += glue(sector(ax, ay, 0, Rr, 150, 161), PT(ax, ay, 64, 155.5)[0], PT(ax, ay, 64, 155.5)[1], -24);
    g += piece(sector(ax, ay, 0, Rr, 30, 150), X.red, k);
    /* mặt, thân, thắt lưng, viền lông */
    g += k.p(sector(ax, ay, 40, 69, A1, A2), X.skin, { ns: true });
    g += k.s(arcLine(ax, ay, 69, A1 + 0.2, A2 - 0.2), k.w);
    g += k.p(sector(ax, ay, 82, 89, A1, A2), X.dark, { w: 0.5, sh: 0 });
    g += k.p(sector(ax, ay, 91, Rr - 0.4, A1, A2), X.fur, { w: 0.5 });
    var hp0 = PT(ax, ay, 91, A1), hp1 = PT(ax, ay, 91, A2);
    g += k.p('M' + J(hp0) + scArc(ax, ay, 91, A1, A2, 22, -0.9) + 'L' + J(PT(ax, ay, Rr - 0.4, A2)) + 'A' + (Rr - 0.4) + ' ' + (Rr - 0.4) + ' 0 0 0 ' + J(PT(ax, ay, Rr - 0.4, A1)) + 'Z', X.fur, { w: 0.5 });
    /* chấm bi trên mũ và áo */
    [[18, 90], [26, 70], [26, 110], [32, 52], [32, 128], [34, 88]].forEach(function(q){ var p = PT(ax, ay, q[0], q[1]); g += k.p(EA(p[0], p[1], 1.6), '#fff', { ns: !k.c ? false : true, w: 0.45 }); });
    [[76, 42], [76, 138], [73, 52], [74, 128]].forEach(function(q){ var p = PT(ax, ay, q[0], q[1]); g += k.p(STAR(p[0], p[1], 2.2, 0, 0.45), '#fff', { w: 0.4 }); });
    /* lông viền mũ dạng mây */
    var p0 = PT(ax, ay, 47, A1), p1 = PT(ax, ay, 36, A2);
    g += k.p('M' + J(p0) + scArc(ax, ay, 47, A1, A2, 12, 1.7) + 'L' + J(p1) + scArc(ax, ay, 36, A2, A1, 10, -1.6) + 'Z', X.fur, { w: k.w * 1.1 });
    /* mặt */
    var fx = ax, fy = 61;
    g += k.p(TF(beardD(25, 27, -3, 10, 9), fx, fy, 1), X.fur, { w: k.w * 1.1 });
    g += k.p(TF(beardD(16, 22, 7, 7, 13), fx, fy, 1), FUR2, { ns: true });
    g += k.s(TF('M-10 18Q-7 21 -3 19.5M3 19.5Q7 21 10 18M-17 9Q-15 12.5 -12 11.5M12 11.5Q15 12.5 17 9', fx, fy, 1), 0.7, FURL);
    g += eye2(fx - 9, fy - 9, 2.8, 3.5, k) + eye2(fx + 9, fy - 9, 2.8, 3.5, k);
    g += k.p(cloudE(fx - 9.5, fy - 16.2, 4.2, 1.7, 6, 1.2), X.fur, { w: 0.45 }) + k.p(cloudE(fx + 9.5, fy - 16.2, 4.2, 1.7, 6, 1.2), X.fur, { w: 0.45 });
    g += cheek(fx - 16, fy - 2.5, 4.2, 2.8, k) + cheek(fx + 16, fy - 2.5, 4.2, 2.8, k);
    g += k.p(TF('M-3.6 10.5Q0 16 3.6 10.5Q0 11.8 -3.6 10.5Z', fx, fy, 1), '#d63b3b', { w: 0.5 });
    g += k.p(TF(MUST2, fx, fy + 1.4, 1.2), X.fur, { w: 0.55 });
    g += nose(fx, fy + 0.4, 4.4, 3.7, k);
    /* khoá thắt lưng */
    var bp = PT(ax, ay, 85.5, 90);
    g += k.p(R(bp[0] - 8, bp[1] - 5.5, 16, 11, 2), X.gold, { w: 0.55 }) + k.p(R(bp[0] - 4, bp[1] - 2.6, 8, 5.2, 0.8), X.dark, { keep: true, w: 0.4 });
    g += cutLine(sector(ax, ay, 0, Rr, 30, 150)) + fold('M' + ax + ' ' + ay + 'L' + J(PT(ax, ay, Rr, 150)));
    s += '<g transform="rotate(-6 ' + ax + ' ' + ay + ')">' + g + '</g>';
    var sp = PT(ax, ay, Rr + 0.3, 66); s += SC(sp[0], sp[1], 66 - 90 - 6 + 180);
    /* chân lò xo */
    function leg(x, y0, dir){
      var w = 15, yb = y0 + 74, toe = dir < 0 ? x - 13 : x + w + 13;
      var boot = 'M' + x + ' ' + yb + 'H' + (x + w) + 'V' + (yb + 7) + (dir > 0 ? 'Q' + (x + w + 3) + ' ' + (yb + 5) + ' ' + (toe - 5) + ' ' + (yb + 6) + 'Q' + toe + ' ' + (yb + 7) + ' ' + toe + ' ' + (yb + 11) + 'Q' + toe + ' ' + (yb + 15) + ' ' + (toe - 6) + ' ' + (yb + 15) + 'H' + (x + 3) + 'Q' + x + ' ' + (yb + 15) + ' ' + x + ' ' + (yb + 11) + 'Z'
        : 'V' + (yb + 11) + 'Q' + (x + w) + ' ' + (yb + 15) + ' ' + (x + w - 3) + ' ' + (yb + 15) + 'H' + (toe + 6) + 'Q' + toe + ' ' + (yb + 15) + ' ' + toe + ' ' + (yb + 11) + 'Q' + toe + ' ' + (yb + 7) + ' ' + (toe + 5) + ' ' + (yb + 6) + 'Q' + (x - 3) + ' ' + (yb + 5) + ' ' + x + ' ' + (yb + 7) + 'Z');
      var o = sticker([{ d: boot, fill: BOOT }, { d: R(x, y0, w, yb - y0 + 1, 0), fill: X.red }], k);
      for (var i = 0; i < 7; i++) {
        var yy = y0 + 8 + i * 9.4;
        if (i % 2) o += k.p(R(x + 0.3, yy, w - 0.6, 9.4, 0), PINKM, { ns: true });
        else if (k.c) o += k.p(R(x + 0.3, yy + 2.6, w - 0.6, 4.2, 0), '#fff', { ns: true });
      }
      o += k.p(R(x, y0, w, yb - y0 + 1, 0), 'none', { sh: 0, w: k.w * 1.39 }).replace(/fill="[^"]*"/, 'fill="none"');
      o += k.p(cloudBar(x - 2, yb - 3, w + 4, 6, 4), X.fur, { w: 0.6 });
      o += k.p(EA(toe + (dir < 0 ? 6 : -6), yb + 9.5, 3, 1.4, dir * -15), '#fff', { ns: true, sh: 0 }).replace(/fill="#fff"/, 'fill="#fff" opacity="' + (k.c ? 0.35 : 0) + '"');
      o += glueIn(R(x + 0.3, y0 + 0.3, w - 0.6, 7.4, 0), x + w / 2, y0 + 4);
      for (var j = 0; j <= 7; j++) o += fold('M' + x + ' ' + (y0 + 8 + j * 9.4) + 'H' + (x + w));
      return o;
    }
    s += leg(26, 118, -1) + leg(50, 118, 1);
    s += lb(48, 113, 'chân lò xo');
    /* tay */
    function arm(x, m){
      return sticker([{ d: CAP(x, 124, x, 160, 12), fill: X.red }, { d: EA(x, 171, 8.2, 8.6), fill: X.grn }, { d: EA(x + 7 * m, 166.5, 3.3, 5, 28 * m), fill: X.grn }], k) +
        k.p(cloudBar(x - 8.5, 155.5, 17, 7, 4), X.fur, { w: 0.6 }) + glueIn(R(x - 5, 120, 10, 9, 2), x, 124.5);
    }
    s += arm(106, -1) + arm(130, 1) + lb(118, 191, 'tay');
    s += sticker([{ d: cloudE(166, 132, 10.5, 10.5, 11, 1.1), fill: X.fur }], k) + lb(166, 151, 'quả bông');
    s += giftSt(166, 183, 26, 22, X.grn, X.red, k) + lb(166, 204, 'hộp quà');
    s += note(219, 'Cuộn hình quạt thành nón, dán mép xám. Gấp chân kiểu lò xo, dán vào trong nón. Dán tay, quả bông.');
    return s;
  }

  /* =========== 2. BÚP BÊ CỬ ĐỘNG DÁN ẢNH BÉ =========== */
  var DOLL = {
    elf: { body: X.grn, arm: X.grn, cuff: X.red, hand: X.skin, leg: X.red, stripe: '#fff', shoe: X.grn, name: 'Chú lùn' },
    santa: { body: X.red, arm: X.red, cuff: X.fur, hand: X.grn, leg: X.red, shoe: BOOT, name: 'Ông già Noel' },
    reindeer: { body: DH, arm: DH, cuff: X.red, hand: '#5a3a22', leg: DH, shoe: '#5a3a22', name: 'Tuần lộc' },
    angel: { body: X.rose, arm: X.rose, cuff: X.fur, hand: X.skin, leg: X.skin, shoe: X.gold, name: 'Thiên thần' }
  };
  function doll(type, y0, k){
    var D = DOLL[type], cx = 44, fy = y0 + 40, s = '', pre = [], top = [];
    var body = 'M' + (cx - 17) + ' ' + (y0 + 56) + 'H' + (cx + 17) + 'L' + (cx + 25) + ' ' + (y0 + 100) + 'H' + (cx - 25) + 'Z';
    if (type === 'angel') pre.push({ d: EA(cx - 25, y0 + 74, 12, 20, 25), fill: X.ice }, { d: EA(cx + 25, y0 + 74, 12, 20, -25), fill: X.ice }, { d: EA(cx, y0 + 13, 15, 4.6), fill: X.gold });
    if (type === 'reindeer') {
      pre.push({ u: deerAnt(cx - 11, y0 + 26, -1, 0.72), fill: DA, flat: 1 }, { u: deerAnt(cx + 11, y0 + 26, 1, 0.72), fill: DA, flat: 1 },
        { d: EA(cx - 24, y0 + 30, 8, 4, -25), fill: DH }, { d: EA(cx + 24, y0 + 30, 8, 4, 25), fill: DH }, { d: EA(cx, fy, 22.5), fill: DH });
    }
    pre.push({ d: body, fill: D.body }, { d: EA(cx, fy, 18), fill: '#fff' });
    if (type === 'elf') top.push({ d: 'M' + (cx - 18) + ' ' + (y0 + 54) + 'L' + (cx - 12) + ' ' + (y0 + 63) + 'L' + (cx - 6) + ' ' + (y0 + 56) + 'L' + cx + ' ' + (y0 + 64) + 'L' + (cx + 6) + ' ' + (y0 + 56) + 'L' + (cx + 12) + ' ' + (y0 + 63) + 'L' + (cx + 18) + ' ' + (y0 + 54) + 'Z', fill: X.red },
      { d: 'M' + (cx - 19) + ' ' + (y0 + 20) + 'Q' + (cx - 8) + ' ' + (y0 + 3) + ' ' + (cx + 12) + ' ' + (y0 + 3) + 'Q' + (cx + 26) + ' ' + (y0 + 3) + ' ' + (cx + 31) + ' ' + (y0 + 13) + 'L' + (cx + 19) + ' ' + (y0 + 20) + 'Z', fill: X.red },
      { d: cloudE(cx + 31, y0 + 14, 4.6, 4.6, 7), fill: X.gold }, { d: R(cx - 23, y0 + 17, 46, 9, 3), fill: X.grn2 });
    if (type === 'santa') top.push({ d: TF(beardD(21, 30, -2, 9, 9), cx, fy + 2, 1), fill: X.fur },
      { d: 'M' + (cx - 20) + ' ' + (y0 + 21) + 'Q' + (cx - 17) + ' ' + (y0 + 3) + ' ' + (cx + 4) + ' ' + (y0 + 3) + 'Q' + (cx + 22) + ' ' + (y0 + 3) + ' ' + (cx + 30) + ' ' + (y0 + 17) + 'L' + (cx + 21) + ' ' + (y0 + 21) + 'Z', fill: X.red },
      { d: cloudE(cx + 30, y0 + 17, 5.6, 5.6, 8), fill: X.fur }, { d: cloudBar(cx - 24, y0 + 17, 48, 9, 8), fill: X.fur });
    if (type === 'reindeer') top.push({ d: R(cx + 5, y0 + 58, 8, 17, 2), fill: X.red }, { d: R(cx - 20, y0 + 54, 40, 8, 4), fill: X.red });
    if (type === 'angel') top.push({ d: 'M' + (cx - 13) + ' ' + (y0 + 55) + 'Q' + cx + ' ' + (y0 + 64) + ' ' + (cx + 13) + ' ' + (y0 + 55) + 'Q' + cx + ' ' + (y0 + 59) + ' ' + (cx - 13) + ' ' + (y0 + 55) + 'Z', fill: X.fur });
    s += sticker(pre.concat(top), k);
    /* chi tiết thân */
    if (type === 'elf') {
      s += k.p(R(cx - 22, y0 + 81, 44, 6, 0), X.red, { w: 0.8 }) + k.p(R(cx - 5, y0 + 79.5, 10, 9, 1.5), X.gold, { w: 0.7 }) + k.p(R(cx - 2.3, y0 + 82, 4.6, 4, 0.6), X.red, { w: 0.5 });
      [y0 + 68, y0 + 75, y0 + 93].forEach(function(yy){ s += dot(cx, yy, 1.8, X.gold, k); });
      for (var i = 0; i < 5; i++) s += dot(cx - 14 + i * 7, y0 + 21.5, 1.6, X.gold, k);
    }
    if (type === 'santa') {
      s += k.p(R(cx - 3, y0 + 70, 6, 30, 0), X.fur, { w: 0.7 }) + k.p(R(cx - 23, y0 + 83, 46, 6, 0), X.dark, { w: 0.7, sh: 0 }) + k.p(R(cx - 5, y0 + 81.5, 10, 9, 1.5), X.gold, { w: 0.7 }) + k.p(R(cx - 2.3, y0 + 84, 4.6, 4, 0.6), X.dark, { keep: true, w: 0.5 });
      s += k.p(TF(MUST2, cx, y0 + 52.5, 1), X.fur, { w: 0.6 }) + k.p(cloudBar(cx - 25, y0 + 94, 50, 6, 9), X.fur, { w: 0.55 });
      [[cx - 13, y0 + 4.5], [cx - 4, y0 + 7], [cx + 8, y0 + 6], [cx + 18, y0 + 10], [cx - 13, y0 + 12]].forEach(function(p){ s += k.p(EA(p[0], p[1], 1.3), '#fff', { ns: k.c, w: 0.4 }); });
    }
    if (type === 'reindeer') {
      s += k.p(EA(cx - 24, y0 + 30, 4.5, 1.8, -25), PINKM, { w: 0.4 }) + k.p(EA(cx + 24, y0 + 30, 4.5, 1.8, 25), PINKM, { w: 0.4 });
      s += k.p(EA(cx, y0 + 84, 11, 12), DMZ, { w: 0.5 });
      [cx - 12, cx - 4, cx + 4, cx + 12].forEach(function(x){ s += k.p(R(x - 1.6, y0 + 54.4, 3.2, 7.2, 0), X.grn, { ns: true }); });
      [y0 + 63, y0 + 69].forEach(function(y){ s += k.p(R(cx + 5.4, y, 7.2, 2.6, 0), X.grn, { ns: true }); });
    }
    if (type === 'angel') {
      s += k.p(EA(cx, y0 + 13, 10, 2), '#fff', { keep: true, w: 0.6 });
      s += k.p(STAR(cx, y0 + 74, 6, 0, 0.46), X.gold, { w: 0.7 }) + k.p(R(cx - 25, y0 + 94, 50, 6, 0), X.fur, { w: 0.7 });
      s += k.s('M' + (cx - 30) + ' ' + (y0 + 66) + 'Q' + (cx - 33) + ' ' + (y0 + 74) + ' ' + (cx - 30) + ' ' + (y0 + 82) + 'M' + (cx + 30) + ' ' + (y0 + 66) + 'Q' + (cx + 33) + ' ' + (y0 + 74) + ' ' + (cx + 30) + ' ' + (y0 + 82), 0.8, '#9cc7e6');
      [[cx - 12, y0 + 90], [cx + 12, y0 + 90], [cx, y0 + 86]].forEach(function(p){ s += k.p(STAR(p[0], p[1], 2.2, 0, 0.45), X.fur, { w: 0.4 }); });
    }
    /* ô ảnh */
    s += '<circle cx="' + cx + '" cy="' + fy + '" r="14.5" fill="none" stroke="#c9c9c9" stroke-width=".5" stroke-dasharray="1.2 1.2"/>';
    s += T(cx, fy - 1, 3.1, 'dán ảnh', { f: '#a0a0a0', w: 700 }) + T(cx, fy + 3.6, 3.1, 'mặt bé', { f: '#a0a0a0', w: 700 });
    /* khớp trên thân */
    s += punch(cx - 12, y0 + 65) + punch(cx + 12, y0 + 65) + punch(cx - 14, y0 + 94) + punch(cx + 14, y0 + 94);
    /* tay chân rời */
    function limb(y, len, wd, leg){
      var x = 98, xe = x + len, o = '', parts = [{ d: CAP(x, y, xe, y, wd), fill: leg ? D.leg : D.arm }];
      if (!leg) parts.push({ d: R(xe - 2, y - wd / 2 - 1, 6, wd + 2, 2), fill: D.cuff }, { d: EA(xe + 9, y, 6.5, 6), fill: D.hand }, { d: EA(xe + 8, y - 5.5, 2.6, 3.6, 30), fill: D.hand });
      else if (type === 'elf') parts.push({ d: 'M' + (xe - 2) + ' ' + (y - 7) + 'H' + (xe + 8) + 'Q' + (xe + 18) + ' ' + (y - 7) + ' ' + (xe + 24) + ' ' + (y - 13) + 'Q' + (xe + 25) + ' ' + (y + 7) + ' ' + (xe + 8) + ' ' + (y + 7) + 'H' + (xe - 2) + 'Z', fill: D.shoe }, { d: EA(xe + 24, y - 13, 2.6), fill: X.gold });
      else parts.push({ d: R(xe - 3, y - wd / 2 - 1.5, 6, wd + 3, 2), fill: type === 'angel' ? X.rose : D.cuff === X.red ? X.fur : X.fur }, { d: 'M' + (xe + 2) + ' ' + (y - 7) + 'H' + (xe + 10) + 'Q' + (xe + 20) + ' ' + (y - 6) + ' ' + (xe + 20) + ' ' + y + 'Q' + (xe + 20) + ' ' + (y + 7) + ' ' + (xe + 10) + ' ' + (y + 7) + 'H' + (xe + 2) + 'Z', fill: D.shoe });
      o += sticker(parts, k);
      if (leg && type === 'elf') for (var i = 0; i < 4; i++) o += k.p(R(x + 6 + i * 8.5, y - wd / 2 + 0.3, 4.2, wd - 0.6, 0), '#fff', { w: 0.5 });
      if (!leg && type === 'angel') o += k.p(EA(xe + 9, y, 6.5, 6), X.skin, { ns: true });
      o += punch(x + 2, y);
      return o;
    }
    s += limb(y0 + 14, 40, 11) + limb(y0 + 38, 40, 11) + limb(y0 + 62, 46, 12, true) + limb(y0 + 86, 46, 12, true);
    s += T(186, y0 + 4, 3.6, D.name, { a: 'end', f: tx(k, X.redd), w: 800 });
    return s;
  }
  function dollPage(a, b){
    return function(k){
      return doll(a, 3, k) + doll(b, 108, k) + '<path d="M8 105.5H182" stroke="#ddd" stroke-width=".4" stroke-dasharray="1 1.4"/>' +
        note(219, 'Dán ảnh mặt bé vào ô tròn. Đục lỗ ở dấu +, gắn tay chân vào thân bằng ghim xoè để bé cử động.');
    };
  }

  /* =========== 3. CÂY THÔNG GẤP QUẠT =========== */
  function fanTree(k){
    var s = '', ax = 95, ay = 10, Rr = 90, out = 'M95 10H185A90 90 0 0 1 112 98.38L113 128H77L78 98.38A90 90 0 0 1 5 10Z';
    s += piece(out, X.grn, k);
    s += k.p(sector(ax, ay, 0, Rr - 0.4, 66, 114), '#eaf7ee', { ns: true });
    s += k.p(sector(ax, ay, 0, Rr - 0.4, 0.3, 22), X.grn2, { ns: true }) + k.p(sector(ax, ay, 0, Rr - 0.4, 44, 66), X.grn2, { ns: true }) + k.p(sector(ax, ay, 0, Rr - 0.4, 136, 158), X.grn2, { ns: true });
    s += k.p('M78 98.6L77 128H113L112 98.6Q95 101.5 78 98.6Z', X.tan, { ns: true });
    s += k.p(R(80, 101, 30, 24, 2), '#fff7ea', { w: 0.6 });
    s += T(95, 110.5, 5, 'Merry', { f: tx(k, X.red), w: 800 }) + T(95, 117.5, 4.6, 'Christmas', { f: tx(k, X.grn), w: 800 });
    s += k.p(STAR(84, 122, 1.6, 0, 0.45), X.gold, { w: 0.4 }) + k.p(STAR(106, 122, 1.6, 0, 0.45), X.gold, { w: 0.4 });
    /* dây trang trí, quả châu */
    var cols = [X.red, X.blue, X.gold, X.pink, X.pur, X.org];
    [[0, 22], [22, 44], [44, 66], [114, 136], [136, 158], [158, 180]].forEach(function(pn, i){
      [52, 80].forEach(function(r, j){
        var a = PT(ax, ay, r - 6, pn[0] + 1), b = PT(ax, ay, r - 6, pn[1] - 1), m = PT(ax, ay, r + 2, (pn[0] + pn[1]) / 2);
        s += k.s('M' + J(a) + 'Q' + J(m) + ' ' + J(b), 0.8, X.golk);
        var o = PT(ax, ay, r + 3.5, (pn[0] + pn[1]) / 2);
        if ((i + j) % 2) s += k.p(STAR(o[0], o[1], 4.6, 0, 0.46), j ? X.yel : '#fff', { w: 0.6 });
        else { s += k.p(R(o[0] - 1.6, o[1] - 5.6, 3.2, 2.6, 0.6), X.gold, { w: 0.5 }) + dot(o[0], o[1], 3.6, cols[(i + j) % 6], k, { w: 0.7 }) + k.s('M' + (o[0] - 3.4) + ' ' + o[1] + 'Q' + o[0] + ' ' + (o[1] + 1.6) + ' ' + (o[0] + 3.4) + ' ' + o[1], 0.6, '#fff') + hl(o[0] - 1.2, o[1] - 1.3, 0.8); }
      });
      var t = PT(ax, ay, 28, (pn[0] + pn[1]) / 2); s += dot(t[0], t[1], 1.8, cols[(i + 3) % 6], k, { w: 0.5 });
    });
    s += santaFull(95, 61, 0.56, k);
    s += sparkle(84, 24, 2, k) + sparkle(106, 21, 1.8, k);
    /* nếp gấp */
    [22, 44, 66, 114, 136, 158].forEach(function(a){
      s += fold('M' + ax + ' ' + ay + 'L' + J(PT(ax, ay, Rr, a)));
      var lp = PT(ax, ay, Rr + 3.4, a); s += gLbl(lp[0], lp[1] + 1, 'gấp', a - 90);
    });
    s += cutLine(out) + SC(185, 13.5, 90);
    /* đồ gắn thêm */
    s += sticker([{ d: STAR(36, 168, 17, 0, 0.5), fill: X.yel }], k) + k.p(EA(31, 168, 1.6, 2.1), X.dark, { keep: true }) + k.p(EA(41, 168, 1.6, 2.1), X.dark, { keep: true }) + smile(36, 172, 2.6, k) + cheek(28, 172, 2.2, 1.4, k) + cheek(44, 172, 2.2, 1.4, k);
    s += lb(36, 194, 'ngôi sao đỉnh cây');
    s += giftSt(84, 172, 24, 22, X.red, X.gold, k) + giftSt(118, 176, 20, 18, X.blue, X.yel, k) + giftSt(152, 170, 26, 26, X.pur, X.pink, k);
    s += lb(118, 196, 'hộp quà dán dưới gốc cây');
    s += note(219, 'Cắt theo nét đứt. Gấp xếp quạt các nét chấm (vào, ra xen kẽ) cho cây đứng phồng. Dán sao và hộp quà.');
    return s;
  }

  /* =========== 4. LẮC LƯ =========== */
  var UIDC = 1;
  function rockBase(k, col, frontFn, backFn){
    var cx = 62, cy = 70, r = 56, s = '';
    s += piece(EA(cx, cy, r), col, k);
    s += '<clipPath id="rk' + UIDC + '"><path d="' + EA(cx, cy, r) + '"/></clipPath><g clip-path="url(#rk' + UIDC + ')"><g transform="rotate(180 ' + cx + ' ' + cy + ')">' + backFn(cx, cy, r) + '</g>' + frontFn(cx, cy, r) + '</g>'; UIDC++;
    s += cutLine(EA(cx, cy, r)) + fold('M' + (cx - r) + ' ' + cy + 'H' + (cx + r)) + gLbl(cx - r + 8, cy - 1.6, 'gấp');
    s += lb(cx, cy + r - 4.5, 'mặt trước') + lb(cx, cy - r + 14, 'mặt sau', { t: 'rotate(180 ' + cx + ' ' + (cy - r + 13) + ')' });
    s += SC(cx, cy + r, 180);
    return s;
  }
  function rockSnow(k){
    var s = '';
    function scarf(cx, cy){ return k.p('M4 73Q62 87 120 73L120 84Q62 100 4 84Z', X.red, { w: k.w }) + [20, 34, 48, 62, 76, 90, 104].map(function(x){ return dot(x, 81 + (x - 62) * (x - 62) * -0.002 + 4, 1.1, '#fff', k, { w: 0.35 }); }).join(''); }
    s += rockBase(k, X.snow, function(cx, cy){
      var o = scarf(cx, cy);
      o += k.p('M72 90L80 116L89 112L82 88Z', X.red, { w: k.w }) + k.s('M80.5 116L80 120M83.5 114.6L83.4 118.6M86.5 113.3L87 117', 1, X.redd);
      o += dot(56, 102, 2.4, X.dark, k, { keep: true }) + dot(56, 112, 2.4, X.dark, k, { keep: true });
      o += snowflake(26, 102, 5, k) + snowflake(100, 104, 4, k) + sparkle(36, 116, 2.2, k, X.sky);
      return o;
    }, function(cx, cy){
      return scarf(cx, cy) + snowflake(40, 104, 4.5, k) + snowflake(86, 108, 4.5, k) + T(62, 107, 4.2, 'Bé: ………', { f: '#555', w: 700 });
    });
    /* đầu */
    var hx = 154, hy = 102;
    s += sticker([{ d: EA(hx, hy, 27), fill: X.snow }, { d: 'M131 79Q138 48 160 38Q170 34 176 42L168 47Q178 60 178 79Z', fill: X.red }, { d: cloudE(174, 40, 7, 7, 9), fill: X.fur }, { d: cloudBar(126, 74, 56, 10, 9), fill: X.fur }], k);
    for (var i = 0; i < 7; i++) s += dot(142 + (i % 4) * 9 + (i > 3 ? 4 : 0), 60 + (i > 3 ? 7 : 0) - (i % 4) * 2.5, 1.2, '#fff', k, { w: 0.35 });
    s += eye2(145, 97, 2.4, 3, k) + eye2(163, 97, 2.4, 3, k) + cheek(140, 106, 3.6, 2.3, k) + cheek(168, 106, 3.6, 2.3, k);
    s += k.p('M154 102L168 105.5L154 108Z', X.org, { w: 0.8 }) + smile(154, 112, 5, k);
    s += fold('M136 119H172') + lb(154, 124.6, 'dán vào sau nếp gấp');
    /* tay que */
    function twig(y, m){
      var x0 = 14, u = [CAP(x0, y, x0 + 46, y - 9 * m, 4.6), CAP(x0 + 34, y - 6.6 * m, x0 + 44, y - 17 * m, 3.6), CAP(x0 + 38, y - 7.4 * m, x0 + 50, y - 2 * m, 3.6)];
      return sticker([{ u: u, fill: X.rd }], k) + glueIn(R(x0 - 1.5, y - 2.2, 8, 4.4, 1.5));
    }
    s += twig(156, 1) + twig(184, -1) + lb(38, 202, 'tay que (dán sau thân)');
    s += giftSt(104, 170, 22, 22, X.grn2, X.red, k);
    s += sticker([{ d: R(130, 150, 52, 44, 5), fill: X.sky }], k) + k.p(R(133, 153, 46, 38, 3), '#fff', { w: 0.6 });
    s += hollow(156, 167, 7, 'Bé:', k, X.blue) + '<path d="M138 182H174" stroke="#999" stroke-width=".5"/>';
    s += lb(104, 194, 'quà cầm tay') + lb(156, 202, 'biển tên');
    s += note(219, 'Gấp đôi hình tròn theo nét chấm. Dán đầu vào sau nửa trước, dán tay. Đặt xuống, chạm nhẹ để lắc lư.');
    return s;
  }
  /* =========== 5. THIỆP BẤT NGỜ ÔNG NOEL TRONG HỘP QUÀ =========== */
  function surprise(k){
    var s = '', y1 = 58, ym = 104, y2 = 150;
    s += piece(R(12, 3, 166, 209, 3), '#eef7ff', k);
    s += k.p(R(12.4, y1, 165.2, y2 - y1, 0), '#fff8e6', { ns: true });
    /* trang trí nền */
    [[24, 18], [166, 22], [22, 196], [168, 196], [30, 80], [160, 84]].forEach(function(p, i){ s += i % 2 ? snowflake(p[0], p[1], 4.4, k) : snowflake(p[0], p[1], 3.6, k); });
    s += T(95, 14, 4.6, 'Gấp lại là hộp quà. Mở ra thì…', { f: tx(k, X.grn), w: 800 });
    /* nắp + nơ */
    var BX = X.blue, BX2 = '#d6ecfb';
    s += k.p('M95 40Q76 22 66 28Q60 33 67 39Q75 43 95 40Z', X.gold, { w: k.w * 1.2 }) + k.p('M95 40Q114 22 124 28Q130 33 123 39Q115 43 95 40Z', X.gold, { w: k.w * 1.2 });
    s += k.s('M90 37Q80 29 70 31M100 37Q110 29 120 31', 0.6, X.golk);
    s += k.p('M91 41L82 54L87 53L90 57L94 43Z', X.gold, { w: 0.6 }) + k.p('M99 41L108 54L103 53L100 57L96 43Z', X.gold, { w: 0.6 });
    s += k.p(R(44, 41, 102, 17, 2.5), BX, { w: k.w * 1.2 });
    if (k.c) for (var di = 0; di < 9; di++) s += k.p(EA(50 + di * 11.5, di % 2 ? 46 : 52.5, 1.5), '#fff', { ns: true });
    s += k.p(R(89, 41, 12, 17, 0), X.gold, { w: 0.6 }) + k.p(EA(95, 40, 6, 5), X.gold, { w: 0.6 }) + gloss(93, 38.5, 2, 1.2);
    /* ông Noel bật lên */
    function arm(m){
      return k.p(CAP(95 + 17 * m, 132, 95 + 41 * m, 84, 13), X.red, { w: k.w * 1.2 }) + k.p(TF(cloudBar(-8.5, -3.8, 17, 7.6, 4), 95 + 42 * m, 82.5, 1), X.fur, { w: 0.6, t: 'rotate(' + (-25 * m) + ' ' + (95 + 42 * m) + ' 82.5)' }) +
        k.p(EA(95 + 46 * m, 71.5, 8.4, 8.8), X.grn, { w: k.w * 1.2 }) + k.p(EA(95 + 38.5 * m, 69, 3.4, 5.4, -28 * m), X.grn, { w: 0.6 });
    }
    s += arm(-1) + arm(1);
    s += ch('santa', 95, 110, 1, k);
    s += k.s('M52 100Q47 104 48 110M138 100Q143 104 142 110M60 92Q55 94 54 99M130 92Q135 94 136 99', 0.9, X.golk);
    [[24, 136], [166, 136], [64, 126], [128, 126], [36, 116], [154, 116]].forEach(function(p, i){ s += i % 2 ? sparkle(p[0], p[1], 3, k) : k.p(STAR(p[0], p[1], 3.2, 0, 0.45), X.yel, { w: 0.5 }); });
    /* thân hộp */
    s += k.p(R(50, y2, 90, 52, 2.5), BX, { w: k.w * 1.2 });
    if (k.c) for (var r_ = 0; r_ < 4; r_++) for (var c_ = 0; c_ < 7; c_++) { var px = 56 + c_ * 13 + (r_ % 2 ? 6.5 : 0), py = y2 + 7 + r_ * 12.5; if (px < 136 && Math.abs(px - 95) > 9 && (py < 165 || py > 184)) s += k.p(EA(px, py, 1.7), '#fff', { ns: true }); }
    s += k.p(R(89, y2, 12, 52, 0), X.gold, { w: 0.6 });
    s += k.p(R(63, 166, 64, 17, 4), X.cream, { w: 0.7 }) + T(95, 177.6, 7.4, 'HO HO HO!', { f: tx(k, X.red), w: 800, ls: 0.3 });
    s += k.p(EA(63, 174.5, 2.2), X.gold, { w: 0.4 }) + k.p(EA(127, 174.5, 2.2), X.gold, { w: 0.4 });
    void BX2;
    s += T(95, 208, 4, 'Bé: ………………………', { f: '#555', w: 700 });
    /* nếp gấp */
    s += fold('M12 ' + y1 + 'H178') + fold('M12 ' + ym + 'H178') + fold('M12 ' + y2 + 'H178');
    s += gLbl(166, y1 - 1.6, '① gấp ra sau') + gLbl(166, ym - 1.6, '② gấp vào') + gLbl(166, y2 - 1.6, '③ gấp ra sau');
    s += gLbl(24, y1 - 1.6, '①') + gLbl(24, ym - 1.6, '②') + gLbl(24, y2 - 1.6, '③');
    s += SC(12, 30, 90);
    s += note(219, 'Gấp nét ① và ③ ra sau, nét ② vào trong để nắp úp lên hộp quà. Kéo mở ra: ông Noel bật lên!');
    return s;
  }

  /* =========== 6. BĂNG ĐÔ TUẦN LỘC MẶT CƯỜI =========== */
  function deerBand(k){
    var s = '', cx = 64;
    var face = 'M' + (cx - 40) + ' 64Q' + (cx - 40) + ' 40 ' + (cx - 20) + ' 37H' + (cx + 20) + 'Q' + (cx + 40) + ' 40 ' + (cx + 40) + ' 64V92Q' + (cx + 40) + ' 110 ' + (cx + 20) + ' 110H' + (cx - 20) + 'Q' + (cx - 40) + ' 110 ' + (cx - 40) + ' 92Z';
    s += sticker([{ d: EA(cx - 40, 38, 15, 7.5, -38), fill: X.tan }, { d: EA(cx + 40, 38, 15, 7.5, 38), fill: X.tan }, { d: face, fill: X.tan }], k);
    s += k.p(EA(cx - 40, 38, 9.5, 3.6, -38), X.cream, { ns: k.c, w: 0.7 }) + k.p(EA(cx + 40, 38, 9.5, 3.6, 38), X.cream, { ns: k.c, w: 0.7 });
    s += k.s('M' + (cx - 25) + ' 68Q' + (cx - 17) + ' 56 ' + (cx - 9) + ' 68M' + (cx + 9) + ' 68Q' + (cx + 17) + ' 56 ' + (cx + 25) + ' 68', 3, X.dark);
    s += cheek(cx - 28, 82, 7, 4.4, k) + cheek(cx + 28, 82, 7, 4.4, k);
    s += k.p(EA(cx, 88, 16, 12), X.cream, { w: 0.9 }) + k.p(EA(cx, 85, 9, 7), X.red, { w: 0.9 }) + '<ellipse cx="' + (cx - 3) + '" cy="' + 82.5 + '" rx="2.6" ry="1.6" fill="#fff" opacity=".85"/>';
    s += k.s('M' + (cx - 5) + ' 96Q' + cx + ' 100 ' + (cx + 5) + ' 96', 1.2, '#7a4b25');
    s += holly(cx + 30, 46, 0.6, -60, k);
    s += SC(cx, 113.5, 180) + lb(cx, 122, 'mặt tuần lộc');
    /* gạc rời */
    function antler(x, m){
      var u = [CAP(x, 102, x - 3 * m, 24, 9), CAP(x - 2 * m, 62, x - 13 * m, 47, 7), CAP(x - 2.6 * m, 40, x + 9 * m, 26, 7), CAP(x - 1 * m, 82, x + 10 * m, 72, 6.5)];
      return sticker([{ u: u, fill: X.rd2 }], k) + glueIn(R(x - 4, 92, 8, 10, 1.5)) + lb(x, 98.5, 'dán');
    }
    s += antler(138, 1) + antler(170, -1) + lb(156, 116, 'gạc (dán sau đầu)');
    /* dải đội đầu */
    [134, 170].forEach(function(y, i){
      s += glue(R(170, y, 14, 26, 0), 177, y + 13, 90);
      s += piece(R(6, y, 164, 26, 0), X.tan, k);
      s += fold('M170 ' + y + 'V' + (y + 26));
      for (var j = 0; j < 7; j++) {
        var x = 18 + j * 23;
        if (j % 2) s += snowflake(x, y + 13, 5.6, k, k.c ? '#fff' : null, 0.9);
        else s += k.p(EA(x - 2.3, y + 10, 2, 3, -15), '#8a5a32', { w: 0.5 }) + k.p(EA(x + 2.3, y + 10, 2, 3, 15), '#8a5a32', { w: 0.5 }) + k.p(EA(x, y + 16.5, 3.6, 3), '#8a5a32', { w: 0.5 });
      }
      s += lb(88, y - 2.2, 'dải đội đầu ' + (i + 1));
    });
    s += SC(6, 147, 90);
    s += note(219, 'Dán 2 gạc sau đầu. Dán 2 dải vào 2 bên mặt, đo vừa vòng đầu bé rồi dán nối phía sau.');
    return s;
  }

  /* =========== 7. RỐI MIỆNG MỞ =========== */
  function puppet(type, cx, yt, yb, k){
    var w = 52, r = 26, s = '', f1 = yt + 56, f3 = yb - 34, f2 = (f1 + f3) / 2;
    var body = 'M' + (cx - r) + ' ' + (yt + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + (yt + r) + 'V' + (yb - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (cx - r) + ' ' + (yb - r) + 'Z';
    var col = { reindeer: DH, snowman: X.snow, santa: X.skin, penguin: X.navy }[type], pre = [], post = [];
    if (type === 'reindeer') pre.push({ u: deerAnt(cx - 11, yt + 6, -1, 0.95), fill: DA, flat: 1 }, { u: deerAnt(cx + 11, yt + 6, 1, 0.95), fill: DA, flat: 1 },
      { d: EA(cx - 27, yt + 18, 7.5, 3.8, -25), fill: DH }, { d: EA(cx + 27, yt + 18, 7.5, 3.8, 25), fill: DH });
    if (type === 'penguin') pre.push({ d: EA(cx - 13, yb - 1, 10, 4.5), fill: X.org }, { d: EA(cx + 13, yb - 1, 10, 4.5), fill: X.org });
    if (type === 'snowman') post.push({ d: R(cx - 20, yt - 26, 40, 33, 3), fill: X.navy }, { d: R(cx - 30, yt + 5, 60, 8, 4), fill: X.navy });
    if (type === 'santa') post.push({ d: 'M' + (cx - 24) + ' ' + (yt + 14) + 'Q' + (cx - 22) + ' ' + (yt - 20) + ' ' + (cx + 4) + ' ' + (yt - 22) + 'Q' + (cx + 22) + ' ' + (yt - 22) + ' ' + (cx + 27) + ' ' + (yt - 12) + 'L' + (cx + 20) + ' ' + (yt - 6) + 'Q' + (cx + 24) + ' ' + (yt + 4) + ' ' + (cx + 24) + ' ' + (yt + 14) + 'Z', fill: X.red },
      { d: cloudE(cx + 25, yt - 14, 7, 7, 9), fill: X.fur }, { d: cloudBar(cx - 30, yt + 8, 60, 11, 9), fill: X.fur });
    if (type === 'penguin') post.push({ d: 'M' + (cx - 25) + ' ' + (yt + 14) + 'Q' + (cx - 24) + ' ' + (yt - 18) + ' ' + cx + ' ' + (yt - 18) + 'Q' + (cx + 24) + ' ' + (yt - 18) + ' ' + (cx + 25) + ' ' + (yt + 14) + 'Z', fill: X.teal },
      { d: EA(cx, yt - 19, 6), fill: X.fur }, { d: R(cx - 29, yt + 8, 58, 9, 4.5), fill: X.fur });
    s += sticker(pre.concat([{ d: body, fill: col }], post), k);
    /* vùng mặt riêng */
    if (type === 'santa') {
      s += k.p('M' + (cx - 25.6) + ' ' + (f1 - 16) + 'Q' + (cx - 14) + ' ' + (f1 - 4) + ' ' + cx + ' ' + (f1 - 6) + 'Q' + (cx + 14) + ' ' + (f1 - 4) + ' ' + (cx + 25.6) + ' ' + (f1 - 16) + 'V' + (yb - r) + 'A' + (r - 0.4) + ' ' + (r - 0.4) + ' 0 0 1 ' + (cx - 25.6) + ' ' + (yb - r) + 'Z', X.fur, { w: k.w });
      s += k.s('M' + (cx - 18) + ' ' + (yb - 22) + 'Q' + (cx - 14) + ' ' + (yb - 18) + ' ' + (cx - 10) + ' ' + (yb - 21) + 'M' + (cx + 10) + ' ' + (yb - 21) + 'Q' + (cx + 14) + ' ' + (yb - 18) + ' ' + (cx + 18) + ' ' + (yb - 22) + 'M' + (cx - 4) + ' ' + (yb - 13) + 'Q' + cx + ' ' + (yb - 10) + ' ' + (cx + 4) + ' ' + (yb - 13), 0.8, '#b9c3d6');
      if (k.c) [[cx - 13, yb - 30, 7], [cx + 11, yb - 28, 8], [cx - 2, yb - 14, 9], [cx - 16, yb - 16, 5], [cx + 16, yb - 15, 5]].forEach(function(q){ s += k.p(cloudE(q[0], q[1], q[2], q[2] * 0.8, 7, 1.1), FUR2, { ns: true }); });
      s += k.s('M' + (cx - 14) + ' ' + (yb - 26) + 'Q' + (cx - 10) + ' ' + (yb - 22) + ' ' + (cx - 6) + ' ' + (yb - 25) + 'M' + (cx + 6) + ' ' + (yb - 25) + 'Q' + (cx + 10) + ' ' + (yb - 22) + ' ' + (cx + 14) + ' ' + (yb - 26), 0.7, FURL);
      s += k.p(TF(MUST2, cx, f1 - 13, 1.55), X.fur, { w: 0.7 });
      [[cx - 15, yt - 1], [cx - 5, yt - 9], [cx + 6, yt - 15], [cx + 3, yt - 2], [cx + 13, yt - 7], [cx - 14, yt - 10]].forEach(function(p){ s += k.p(EA(p[0], p[1], 1.6), '#fff', { ns: k.c, w: 0.4 }); });
    }
    if (type === 'penguin') {
      s += k.p(EA(cx, yt + 30, 22, 18), X.fur, { w: k.w * 0.8 }) + k.p(EA(cx, yb - 22, 18, 14), X.fur, { w: k.w * 0.8 });
      s += k.p(R(cx - 26, f3 - 4, 52, 7, 3.5), X.red, { w: 0.8 });
      s += k.s('M' + (cx - 14) + ' ' + (yt + 11.5) + 'V' + (yt + 15) + 'M' + (cx - 4) + ' ' + (yt + 11.5) + 'V' + (yt + 15) + 'M' + (cx + 6) + ' ' + (yt + 11.5) + 'V' + (yt + 15) + 'M' + (cx + 16) + ' ' + (yt + 11.5) + 'V' + (yt + 15), 0.9, k.c ? '#d6e6f2' : null);
    }
    if (type === 'reindeer') {
      s += k.p(EA(cx - 27.5, yt + 18, 4.4, 1.7, -25), PINKM, { w: 0.4 }) + k.p(EA(cx + 27.5, yt + 18, 4.4, 1.7, 25), PINKM, { w: 0.4 });
      s += k.p(EA(cx, yb - 22, 18, 13), DMZ, { w: k.w * 0.8 });
      s += k.p(R(cx - 26, f3 - 4, 52, 7, 0), X.grn, { w: 0.8 }) + dot(cx, f3 + 4, 3.4, X.gold, k);
    }
    if (type === 'snowman') {
      s += k.p(R(cx - 20, yt - 2, 40, 6, 0), X.red, { w: 0.8 }) + holly(cx + 12, yt + 1, 0.5, -90, k);
      [-14, -7, 0, 7, 14].forEach(function(dx){ s += dot(cx + dx, yb - 18 + Math.abs(dx) * -0.35 + (dx === 0 ? 1.4 : 0), 2, X.dark, k, { keep: true }); });
      s += k.p(R(cx - 26, f3 - 4, 52, 7, 0), X.red, { w: 0.8 }) + k.s('M' + (cx - 18) + ' ' + (f3 - 3.6) + 'V' + (f3 + 2.6) + 'M' + (cx + 18) + ' ' + (f3 - 3.6) + 'V' + (f3 + 2.6), 0.9, '#fff');
    }
    /* miệng */
    var mo = type === 'penguin' ? X.org : PINKM, mi = type === 'penguin' ? '#e0731f' : PAL, tg = type === 'penguin' ? '#f6a65a' : TONG;
    s += k.p(R(cx - 21, f1 + 3, 42, f3 - f1 - 6 - (type === 'santa' || type === 'reindeer' || type === 'snowman' || type === 'penguin' ? 4 : 0), 4), mo, { w: k.w * 0.9 });
    s += k.p('M' + (cx - 13) + ' ' + f2 + 'V' + (f1 + 16) + 'Q' + (cx - 13) + ' ' + (f1 + 7) + ' ' + cx + ' ' + (f1 + 7) + 'Q' + (cx + 13) + ' ' + (f1 + 7) + ' ' + (cx + 13) + ' ' + (f1 + 16) + 'V' + f2 + 'Z', mi, { w: 0.8 });
    s += k.p('M' + (cx - 2.4) + ' ' + (f1 + 7) + 'V' + (f1 + 13) + 'Q' + cx + ' ' + (f1 + 17) + ' ' + (cx + 2.4) + ' ' + (f1 + 13) + 'V' + (f1 + 7) + 'Z', mo, { w: 0.6 });
    s += k.p('M' + (cx - 13) + ' ' + (f2 + 3) + 'V' + (f3 - 18) + 'Q' + (cx - 13) + ' ' + (f3 - 8) + ' ' + cx + ' ' + (f3 - 8) + 'Q' + (cx + 13) + ' ' + (f3 - 8) + ' ' + (cx + 13) + ' ' + (f3 - 18) + 'V' + (f2 + 3) + 'Q' + (cx + 6) + ' ' + (f2 - 1) + ' ' + cx + ' ' + (f2 + 4) + 'Q' + (cx - 6) + ' ' + (f2 - 1) + ' ' + (cx - 13) + ' ' + (f2 + 3) + 'Z', tg, { w: 0.8 });
    s += k.s('M' + cx + ' ' + (f2 + 6) + 'V' + (f2 + 16), 0.8, k.c ? '#c94545' : null);
    /* mắt mũi */
    var ey = yt + 24;
    if (type === 'reindeer') {
      s += eye2(cx - 9.5, ey + 1, 3.6, 4.6, k) + eye2(cx + 9.5, ey + 1, 3.6, 4.6, k) + cheek(cx - 17, f1 - 11, 4.2, 2.8, k) + cheek(cx + 17, f1 - 11, 4.2, 2.8, k);
      s += nose(cx, f1 - 9, 8.5, 6.5, k, X.red);
    } else if (type === 'snowman') {
      s += eye2(cx - 9, ey, 2.8, 3.4, k) + eye2(cx + 9, ey, 2.8, 3.4, k) + cheek(cx - 17, f1 - 9, 4, 2.6, k) + cheek(cx + 17, f1 - 9, 4, 2.6, k);
      s += k.p('M' + (cx - 1) + ' ' + (f1 - 15) + 'Q' + (cx + 12) + ' ' + (f1 - 13) + ' ' + (cx + 17) + ' ' + (f1 - 10) + 'Q' + (cx + 10) + ' ' + (f1 - 7) + ' ' + (cx - 1) + ' ' + (f1 - 7) + 'Q' + (cx - 5) + ' ' + (f1 - 11) + ' ' + (cx - 1) + ' ' + (f1 - 15) + 'Z', X.org, { w: 0.8 });
    } else if (type === 'santa') {
      s += eye2(cx - 9, ey + 4, 2.6, 3.2, k) + eye2(cx + 9, ey + 4, 2.6, 3.2, k) + k.p(cloudE(cx - 9, ey - 2.5, 4.6, 1.9, 6, 1.2), X.fur, { w: 0.45 }) + k.p(cloudE(cx + 9, ey - 2.5, 4.6, 1.9, 6, 1.2), X.fur, { w: 0.45 });
      s += cheek(cx - 17, ey + 9, 4, 2.6, k) + cheek(cx + 17, ey + 9, 4, 2.6, k) + nose(cx, f1 - 13, 5, 4.2, k);
    } else {
      s += googly(cx - 8, ey + 4, 5, k, 0.8) + googly(cx + 8, ey + 4, 5, k, -0.8) + cheek(cx - 16, ey + 12, 3.4, 2.2, k) + cheek(cx + 16, ey + 12, 3.4, 2.2, k);
      s += k.p('M' + (cx - 6) + ' ' + (f1 - 6) + 'Q' + cx + ' ' + (f1 - 11) + ' ' + (cx + 6) + ' ' + (f1 - 6) + 'Z', X.org, { w: 0.8 });
    }
    /* nếp gấp */
    [f1, f2, f3].forEach(function(y, i){ s += fold('M' + (cx - r) + ' ' + y + 'H' + (cx + r)); s += lb(cx + r - 1.5, y - 1.3, i === 1 ? 'gấp ra' : 'gấp vào', { a: 'end' }); });
    return s;
  }
  function straps(k){
    var s = '';
    [[154, 8], [171, 8], [154, 106], [171, 106]].forEach(function(p){
      var x = p[0], y = p[1];
      s += piece(R(x, y, 12, 86, 0), X.cream, k);
      s += glueIn(R(x + 0.4, y + 0.4, 11.2, 9, 0), x + 6, y + 5) + glueIn(R(x + 0.4, y + 76.6, 11.2, 9, 0), x + 6, y + 81);
      s += lb(x + 6, y + 43, 'dải đeo', { t: 'rotate(90 ' + (x + 6) + ' ' + (y + 43) + ')' });
    });
    return s + SC(160, 196, 180);
  }
  function puppetPage(a, b){
    return function(k){
      return puppet(a, 40, a === 'reindeer' ? 36 : 30, 202, k) + puppet(b, 111, 32, 202, k) + straps(k) +
        note(219, 'Cắt rời. Gấp theo nét chấm như chiếc quạt. Dán 1 dải đeo sau phần đầu, 1 dải sau phần cằm; luồn tay vào để mở miệng.');
    };
  }

  /* =========== 8. ÔNG NOEL KẸT ỐNG KHÓI =========== */
  function stuckSanta(k){
    var s = '';
    /* ông Noel đứng */
    var cx = 50, pre = [
      { d: CAP(cx - 12, 60, cx - 30, 30, 11), fill: X.red }, { d: CAP(cx + 12, 60, cx + 30, 30, 11), fill: X.red },
      { d: EA(cx - 32, 22, 7, 7.5), fill: X.grn }, { d: EA(cx + 32, 22, 7, 7.5), fill: X.grn },
      { d: R(cx - 15, 60, 30, 62, 3), fill: X.red }
    ];
    s += ch('santa', cx, 44, 0.66, k, true, pre);
    s += k.p(TF(cloudBar(-6.5, -3.6, 13, 7.2, 3), cx - 28, 32, 1), X.fur, { w: 0.5, t: 'rotate(58 ' + (cx - 28) + ' 32)' }) + k.p(TF(cloudBar(-6.5, -3.6, 13, 7.2, 3), cx + 28, 32, 1), X.fur, { w: 0.5, t: 'rotate(-58 ' + (cx + 28) + ' 32)' });
    s += k.p(R(cx - 2.1, 70, 4.2, 36, 0), X.fur, { w: 0.5 }) + dot(cx - 7, 76, 1.4, X.dark, k, { keep: true, w: 0.3 }) + dot(cx - 7, 86, 1.4, X.dark, k, { keep: true, w: 0.3 }) + dot(cx - 7, 96, 1.4, X.dark, k, { keep: true, w: 0.3 });
    s += glueIn(R(cx - 14.6, 106, 29.2, 15.6, 2.6), cx, 112) + lb(cx, 118, 'que kem');
    s += lb(cx, 132, 'ông Noel vẫy tay');
    /* ông Noel chổng ngược */
    var c2 = 140, u = [];
    var bootL = 'M' + (c2 - 6) + ' 30H' + (c2 - 18) + 'V16Q' + (c2 - 18) + ' 8 ' + (c2 - 26) + ' 8Q' + (c2 - 33) + ' 8 ' + (c2 - 33) + ' 14Q' + (c2 - 33) + ' 18 ' + (c2 - 27) + ' 18H' + (c2 - 18) + 'Z';
    s += sticker([
      { d: 'M' + (c2 - 8) + ' 18H' + (c2 - 22) + 'Q' + (c2 - 22) + ' 9 ' + (c2 - 30) + ' 8Q' + (c2 - 38) + ' 8 ' + (c2 - 37) + ' 15Q' + (c2 - 36) + ' 20 ' + (c2 - 28) + ' 20H' + (c2 - 22) + 'V30H' + (c2 - 8) + 'Z', fill: BOOT },
      { d: 'M' + (c2 + 8) + ' 18H' + (c2 + 22) + 'Q' + (c2 + 22) + ' 9 ' + (c2 + 30) + ' 8Q' + (c2 + 38) + ' 8 ' + (c2 + 37) + ' 15Q' + (c2 + 36) + ' 20 ' + (c2 + 28) + ' 20H' + (c2 + 22) + 'V30H' + (c2 + 8) + 'Z', fill: BOOT },
      { d: CAP(c2 - 14, 34, c2 - 11, 62, 14), fill: X.red }, { d: CAP(c2 + 14, 34, c2 + 11, 62, 14), fill: X.red },
      { d: 'M' + (c2 - 19) + ' 76Q' + (c2 - 19) + ' 56 ' + c2 + ' 57Q' + (c2 + 19) + ' 56 ' + (c2 + 19) + ' 76V122H' + (c2 - 19) + 'Z', fill: X.red }
    ], k);
    void bootL; void u;
    s += k.p(cloudBar(c2 - 22, 27.5, 15, 6.5, 4), X.fur, { w: 0.5 }) + k.p(cloudBar(c2 + 7, 27.5, 15, 6.5, 4), X.fur, { w: 0.5 });
    s += k.s('M' + c2 + ' 58V70', 1, X.redd) + k.p(R(c2 - 19, 80, 38, 7, 0), X.dark, { w: 0.6, sh: 0 }) + k.p(R(c2 - 5.5, 78.5, 11, 10, 1.5), X.gold, { w: 0.6 }) + k.p(R(c2 - 2.6, 81.2, 5.2, 4.6, 0.6), X.dark, { keep: true, w: 0.4 });
    s += k.p(R(c2 - 19, 88, 38, 5, 0), X.fur, { w: 0.5 }) + [[c2 - 10, 100], [c2 + 9, 98], [c2, 70], [c2 - 11, 66], [c2 + 11, 66]].map(function(p){ return k.p(EA(p[0], p[1], 1.5), '#fff', { ns: k.c, w: 0.4 }); }).join('');
    s += glueIn(R(c2 - 18.6, 106, 37.2, 15.6, 2.6), c2, 112) + lb(c2, 118, 'que kem');
    s += lb(c2, 132, 'ông Noel chổng ngược');
    s += sparkle(96, 20, 3, k) + sparkle(104, 60, 2.4, k) + snowflake(96, 98, 4, k);
    /* ống khói khai triển */
    var y0 = 142, h = 66, pw = 43, x0 = 6;
    s += glue(R(x0 + 4 * pw, y0, 9, h, 0), x0 + 4 * pw + 4.5, y0 + h / 2, 90);
    s += piece(R(x0, y0, 4 * pw, h, 0), BRICK, k);
    for (var row = 0; row < 7; row++) {
      var yy = y0 + 14 + row * 7.4, off = row % 2 ? 0 : 6;
      s += k.s('M' + x0 + ' ' + n(yy) + 'H' + (x0 + 4 * pw), 0.7, k.c ? '#f4d2c4' : null);
      for (var q = 0; q < 16; q++) { var bx = x0 + off + q * 12; if (bx > x0 + 1 && bx < x0 + 4 * pw - 1) s += k.s('M' + bx + ' ' + n(yy) + 'V' + n(Math.min(yy + 7.4, y0 + h)), 0.7, k.c ? '#f4d2c4' : null); }
      if (k.c) for (var q2 = 0; q2 < 15; q2++) { var bx2 = x0 + off + q2 * 12 + 2; if (bx2 > x0 && bx2 + 8 < x0 + 4 * pw && (row + q2) % 3 === 0) s += '<rect x="' + bx2 + '" y="' + n(yy + 1.4) + '" width="8" height="4.4" rx="1" fill="' + BRICK2 + '"/>'; }
    }
    var snow = 'M' + (x0 + 0.4) + ' ' + (y0 + 0.4) + 'H' + (x0 + 4 * pw - 0.4) + 'V' + (y0 + 9);
    for (var d = 0; d < 16; d++) { var xa = x0 + 4 * pw - d * (4 * pw / 16), xb = xa - 4 * pw / 16; snow += 'Q' + n((xa + xb) / 2) + ' ' + (y0 + (d % 3 === 1 ? 19 : 13)) + ' ' + n(xb) + ' ' + (y0 + 9); }
    s += k.p(snow + 'Z', X.fur, { w: 0.8 });
    for (var p = 1; p < 4; p++) s += fold('M' + (x0 + p * pw) + ' ' + y0 + 'V' + (y0 + h));
    s += fold('M' + (x0 + 4 * pw) + ' ' + y0 + 'V' + (y0 + h));
    s += T(x0 + 1.5 * pw, y0 + h - 3, 3.2, 'ỐNG KHÓI', { f: k.c ? '#fff' : '#555', w: 800, ls: 0.4 });
    s += SC(x0, y0 + 40, 90);
    s += note(219, 'Gấp ống khói theo nét chấm, dán mép thành ống. Dán que vào sau ông Noel, luồn que qua ống, đẩy lên kéo xuống.');
    return s;
  }

  /* =========== 9. RỐI NGÓN TAY CHÚ LÙN RÂU BÔNG =========== */
  function gnome(cx, cy, hc, skin, lean, k, deco){
    var beard = TF(beardD(22, 27, -6, 9, 4), cx, cy + 2, 1);
    var hat = 'M' + (cx - 21) + ' ' + (cy - 18) + 'Q' + (cx - 12) + ' ' + (cy - 34) + ' ' + (cx + lean) + ' ' + (cy - 50) + 'Q' + (cx + 12) + ' ' + (cy - 34) + ' ' + (cx + 21) + ' ' + (cy - 18) + 'Z';
    var s = sticker([{ d: R(cx - 26, cy + 24, 52, 11, 2), fill: hc }, { d: hat, fill: hc }, { d: cloudE(cx + lean, cy - 50, 6, 6, 8), fill: X.fur }, { d: EA(cx, cy - 7, 14, 12), fill: skin }, { d: beard, fill: X.fur }, { d: cloudBar(cx - 23, cy - 22.5, 46, 8.5, 8), fill: X.fur }], k);
    if (deco === 0) for (var i = 0; i < 3; i++) s += k.p(STAR(cx + lean * (0.2 + i * 0.25) + (i - 1) * 4, cy - 28 - i * 7, 2.4, 0, 0.45), '#fff', { w: 0.4 });
    if (deco === 1) s += k.s('M' + (cx - 15) + ' ' + (cy - 26) + 'Q' + cx + ' ' + (cy - 30) + ' ' + (cx + 15) + ' ' + (cy - 26) + 'M' + (cx - 9 + lean * 0.3) + ' ' + (cy - 36) + 'Q' + (cx + lean * 0.3) + ' ' + (cy - 39) + ' ' + (cx + 9 + lean * 0.3) + ' ' + (cy - 36), 1.6, '#fff');
    if (deco === 2) [[-8, -27], [6, -30], [-1, -37], [lean * 0.5 + 2, -43]].forEach(function(p){ s += dot(cx + p[0], cy + p[1], 1.5, '#fff', k, { w: 0.4 }); });
    s += googly(cx - 5.2, cy - 9.5, 3.3, k, 0.6) + googly(cx + 5.2, cy - 9.5, 3.3, k, -0.6);
    s += k.p(TF(MUST2, cx, cy - 1.5, 0.75), X.fur, { w: 0.5 }) + nose(cx, cy - 3.5, 4, 3.4, k, '#f7a1b2') + cheek(cx - 10, cy - 3, 2.8, 1.8, k) + cheek(cx + 10, cy - 3, 2.8, 1.8, k);
    s += k.s('M' + (cx - 10) + ' ' + (cy + 12) + 'Q' + (cx - 8) + ' ' + (cy + 15) + ' ' + (cx - 5) + ' ' + (cy + 14) + 'M' + (cx + 5) + ' ' + (cy + 14) + 'Q' + (cx + 8) + ' ' + (cy + 15) + ' ' + (cx + 10) + ' ' + (cy + 12) + 'M' + (cx - 2) + ' ' + (cy + 21) + 'Q' + cx + ' ' + (cy + 23) + ' ' + (cx + 2) + ' ' + (cy + 21), 0.7, '#b9c3d6');
    s += k.p('M' + (cx - 2.6) + ' ' + (cy + 6.5) + 'Q' + cx + ' ' + (cy + 9.5) + ' ' + (cx + 2.6) + ' ' + (cy + 6.5) + 'Z', '#c0392b', { w: 0.5 });
    s += glueIn(R(cx + 15.4, cy + 24.6, 10, 9.8, 1), cx + 20.4, cy + 29.5);
    for (var j = 0; j < 3; j++) s += k.p(STAR(cx - 19 + j * 9, cy + 29.5, 2.2, 0, 0.45), '#fff', { w: 0.4 });
    return s;
  }
  function gnomes(k){
    var s = '', hats = [X.red, X.grn, X.blue, X.yel, X.pink, X.pur], skins = [X.skin, '#e8b48a', '#c98f62', '#f3c7a5', '#b97a50', X.skin], lean = [6, -5, 4, -6, 5, -4];
    for (var i = 0; i < 6; i++) {
      var cx = 33 + (i % 3) * 62, cy = 59 + Math.floor(i / 3) * 99;
      s += gnome(cx, cy, hats[i], skins[i], lean[i], k, i % 3);
    }
    s += SC(4, 88, 90) + SC(4, 187, 90);
    s += note(219, 'Cắt rời. Cuộn dải dưới râu vừa ngón tay bé, dán phần xám. Có thể dán thêm bông gòn lên râu cho xù.');
    return s;
  }

  /* =========== 10. BỘ GHÉP HÌNH ĐỒ TRANG TRÍ =========== */
  /* mỗi mảnh: parts [{d|u, f}], c: tâm trong hệ ghép, det(k, ox, oy, s), name */
  function P_(d, f){ return { d: d, f: f }; }
  var KIT = {};
  /* khung bao gần đúng của đường (bỏ bán kính cung) */
  function bb(d){
    var tk = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g), i = 0, cmd = '', xs = [], ys = [];
    while (i < tk.length) {
      if (/[A-Za-z]/.test(tk[i])) { cmd = tk[i]; i++; continue; }
      if (cmd === 'A') { var rr = Math.max(+tk[i], +tk[i + 1]); xs.push(+tk[i + 5] - rr * 0, +tk[i + 5]); ys.push(+tk[i + 6] - rr, +tk[i + 6] + rr); i += 7; }
      else if (cmd === 'H') { xs.push(+tk[i]); i++; } else if (cmd === 'V') { ys.push(+tk[i]); i++; }
      else { xs.push(+tk[i]); ys.push(+tk[i + 1]); i += 2; }
    }
    return [Math.min.apply(0, xs), Math.min.apply(0, ys), Math.max.apply(0, xs), Math.max.apply(0, ys)];
  }
  function pbb(pc){
    var b = [1e9, 1e9, -1e9, -1e9];
    pc.parts.forEach(function(p){ (p.u || [p.d]).forEach(function(d){ var q = bb(d); b = [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.max(b[3], q[3])]; }); });
    return b;
  }
  var DEER_HEAD = 'M0 -22C14 -22 21 -12 20 2C19 14 14 26 0 27C-14 26 -19 14 -20 2C-21 -12 -14 -22 0 -22Z';
  KIT.santa = [
    { name: 'mũ', parts: [P_('M-24 -9C-24 -29 -10 -40 5 -40C20 -40 31 -31 36 -12L27 -13Q26 -11 24 -9Z', X.red)], det: function(k, ox, oy, s){ return [[-12, -24], [4, -32], [16, -22]].map(function(p){ return k.p(STAR(n(ox + p[0] * s), n(oy + p[1] * s), 2.6 * s, 0, 0.45), '#fff', { w: 0.4 }); }).join(''); }, at: [40, 86] },
    { name: 'quả bông', parts: [P_(cloudE(37, -12, 6.8, 6.8, 9), X.fur)], at: [80, 96] },
    { name: 'mặt', parts: [P_(EA(0, 0, 18, 17), X.skin)], det: function(k, ox, oy, s){ return eye2(ox - 6 * s, oy - 3 * s, 2 * s, 2.5 * s, k) + eye2(ox + 6 * s, oy - 3 * s, 2 * s, 2.5 * s, k) + cheek(ox - 11 * s, oy + 3 * s, 3 * s, 2 * s, k) + cheek(ox + 11 * s, oy + 3 * s, 3 * s, 2 * s, k); }, at: [24, 159] },
    { name: 'râu', parts: [P_(beardD(23, 32, -2, 9, 9), X.fur)], det: function(k, ox, oy, s){ return k.p(TF(beardD(14, 27, 9, 6, 15), ox, oy, s), FUR2, { ns: true }) + k.s(TF('M-14 16Q-11 19 -8 18M8 18Q11 19 14 16M-3 26Q0 28 3 26', ox, oy, s), 0.7, FURL); }, at: [66, 158] },
    { name: 'viền mũ', parts: [P_(cloudBar(-26, -14, 52, 9, 9), X.fur)], at: [40, 121] },
    { name: 'ria mép', parts: [P_(TF(MUST2, 0, 2.6, 1.1), X.fur)], at: [24, 196] },
    { name: 'mũi', parts: [P_(EA(0, 5, 3.8, 3.2), NOSE)], det: function(k, ox, oy, s){ return gloss(ox - 1.2 * s, oy + 3.9 * s, 1.4 * s, 0.9 * s, -25, 0.85); }, at: [52, 196] }
  ];
  KIT.santa.order = [0, 1, 2, 3, 4, 5, 6];
  KIT.deer = [
    { name: 'gạc', parts: [{ u: deerAnt(-9, -18, -1, 0.8), f: DA, flat: 1 }], at: [160, 87] },
    { name: 'gạc', parts: [{ u: deerAnt(9, -18, 1, 0.8), f: DA, flat: 1 }], at: [162, 132] },
    { name: 'tai', lbx: 122, parts: [P_(EA(-23, -12, 10, 5, 25), DH)], det: function(k, ox, oy, s){ return k.p(EA(n(ox - 23 * s), n(oy - 12 * s), 6 * s, 2.4 * s, 25), PINKM, { ns: k.c, w: 0.5 }); }, at: [110, 160] },
    { name: '', parts: [P_(EA(23, -12, 10, 5, -25), DH)], det: function(k, ox, oy, s){ return k.p(EA(n(ox + 23 * s), n(oy - 12 * s), 6 * s, 2.4 * s, -25), PINKM, { ns: k.c, w: 0.5 }); }, at: [134, 160] },
    { name: 'đầu', parts: [P_(DEER_HEAD, DH)], det: function(k, ox, oy, s){ return eye2(ox - 7.5 * s, oy - 4 * s, 2.7 * s, 3.4 * s, k) + eye2(ox + 7.5 * s, oy - 4 * s, 2.7 * s, 3.4 * s, k) + cheek(ox - 13 * s, oy + 4 * s, 3 * s, 2 * s, k) + cheek(ox + 13 * s, oy + 4 * s, 3 * s, 2 * s, k); }, at: [121, 100] },
    { name: 'nơ', parts: [{ u: ['M0 29L-12 22V36Z', 'M0 29L12 22V36Z', EA(0, 29, 3.4)], f: X.red }], det: function(k, ox, oy, s){ return k.p(EA(n(ox), n(oy + 29 * s), 3.4 * s), X.redd, { w: 0.6 }); }, at: [166, 186] },
    { name: 'mõm', parts: [P_(EA(0, 12, 12, 9), DMZ)], det: function(k, ox, oy, s){ return k.s(TF('M-4 16Q0 19.5 4 16', ox, oy, s), 1, '#4a2a14'); }, at: [114, 190] },
    { name: 'mũi', parts: [P_(EA(0, 8, 6, 4.6), X.red)], det: function(k, ox, oy, s){ return gloss(ox - 2 * s, oy + 6.4 * s, 2 * s, 1.2 * s, -25, 0.85); }, at: [140, 190] }
  ];
  KIT.deer.order = [0, 1, 2, 3, 4, 5, 6, 7];
  KIT.tree = [
    { name: 'thân cây', parts: [P_(R(-6, 21, 12, 12, 1.5), '#9a5a2e')], at: [22, 196] },
    { name: 'tán lá dưới', parts: [P_('M0 -30L14 -13Q11 -11 8 -12L22 3Q18 5 14 3.6L30 19' + bumps([[30, 19], [20, 22.6], [10, 23], [0, 23], [-10, 23], [-20, 22.6], [-30, 19]], 1, 1.02) + 'L-14 3.6Q-18 5 -22 3L-8 -12Q-11 -11 -14 -13Z', X.grn)], det: function(k, ox, oy, s){ return k.s(TF('M-13 -2Q0 3 13 -2M-21 12Q0 18 21 12', ox, oy, s), 0.8, X.gold); }, at: [44, 102] },
    { name: 'tán lá trên', parts: [P_('M0 -30L13 -14H8L18 -2Q12 4 6 0Q0 4 -6 0Q-12 4 -18 -2L-8 -14H-13Z', X.grn2)], det: function(k, ox, oy, s){ return k.s(TF('M-7 -12Q0 -9 7 -13', ox, oy, s), 0.9, X.gold); }, at: [30, 160] },
    { name: 'ngôi sao', parts: [P_(STAR(0, -33, 9, 0, 0.48), X.gold)], at: [74, 154] },
    { name: 'quả châu', lbx: 68, parts: [P_(EA(-12, 13, 3.6), X.red)], at: [50, 196] },
    { name: '', parts: [P_(EA(11, 10, 3.6), X.blue)], at: [62, 196] },
    { name: '', parts: [P_(EA(-2, -3, 3.6), X.yel)], at: [74, 196] },
    { name: '', parts: [P_(EA(17, 16, 3.6), X.pink)], at: [86, 196] }
  ];
  KIT.tree.order = [0, 1, 2, 3, 4, 5, 6, 7];
  KIT.sock = [
    { name: 'thân tất', parts: [P_('M-13 -20H11V8Q11 25 -6 26H-18Q-29 26 -29 17Q-29 8 -18 7L-13 6Z', X.red)], det: function(k, ox, oy, s){ return k.p(STAR(n(ox - 2 * s), n(oy + 4 * s), 3.6 * s, 0, 0.45), '#fff', { w: 0.5 }); }, at: [124, 102] },
    { name: 'mũi tất', parts: [P_('M-29 17Q-29 8 -18 7L-17 7Q-22 15 -15 26H-18Q-29 26 -29 17Z', X.grn)], at: [114, 156] },
    { name: 'gót', parts: [P_('M11 2V8Q11 20 3 24Q1 13 5 3Z', X.grn)], at: [138, 156] },
    { name: 'cổ tất', parts: [P_(cloudBar(-16, -30, 30, 12, 6), X.fur)], at: [168, 90] },
    { name: '', parts: [P_(RT(LEAF, 200, 2, -25), X.grn2)], at: [168, 138] },
    { name: 'lá', parts: [P_(RT(LEAF, -20, 5, -25), X.grn2)], at: [168, 160] },
    { name: 'quả', parts: [{ u: [EA(1, -23, 2.6), EA(6, -23, 2.6), EA(3.5, -27.5, 2.6)], f: X.red }], at: [168, 188] }
  ];
  KIT.sock.order = [0, 1, 2, 3, 4, 5, 6];
  [KIT.santa, KIT.deer, KIT.tree, KIT.sock].forEach(function(l){ l.forEach(function(pc){ var b = pbb(pc); pc.c = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; pc.lb = [pc.lbx || pc.at[0], n(pc.at[1] + (b[3] - b[1]) / 2 + 7.4)]; }); });
  function tfp(p, ox, oy, s){ return p.u ? { u: p.u.map(function(d){ return TF(d, ox, oy, s); }), fill: p.f, flat: p.flat } : { d: TF(p.d, ox, oy, s), fill: p.f }; }
  function kitAsm(list, cx, cy, s, k){
    var o = '';
    list.order.forEach(function(i){
      var pc = list[i];
      pc.parts.forEach(function(p){
        var q = tfp(p, cx, cy, s);
        if (q.u) { q.u.forEach(function(d){ o += '<path d="' + d + '" fill="none" stroke="' + KS(k) + '" stroke-width="' + n(1.6 * s + 0.4) + '" stroke-linejoin="round"/>'; }); q.u.forEach(function(d){ o += '<path d="' + d + '" fill="' + k.f(q.fill) + '"/>'; }); }
        else o += k.p(q.d, q.fill, { w: n(0.9 * s + 0.2) });
      });
      if (pc.det) o += pc.det(k, cx, cy, s);
    });
    return o;
  }
  function kitPieces(list, k){
    var o = '';
    list.forEach(function(pc){
      var ox = pc.at[0] - pc.c[0], oy = pc.at[1] - pc.c[1];
      o += sticker(pc.parts.map(function(p){ return tfp(p, ox, oy, 1); }), k);
      if (pc.det) o += pc.det(k, ox, oy, 1);
    });
    return o;
  }
  function kitLabels(list){ return list.map(function(pc){ return pc.name && pc.lb ? lb(pc.lb[0], pc.lb[1], pc.name) : ''; }).join(''); }
  function kitBox(x, cx, title, list, asmY, k, col){
    var o = '<path d="' + R(x, 3, 88, 62, 5) + '" fill="' + (k.c ? '#fbf6ee' : '#fff') + '" stroke="#cfcfcf" stroke-width=".5" stroke-dasharray="1.4 1.2"/>';
    o += T(x + 4, 10, 3.6, title, { a: 'start', f: tx(k, col), w: 800 }) + lb(x + 84, 10, 'hình ghép xong', { a: 'end' });
    o += kitAsm(list, cx, asmY, 0.62, k);
    return o;
  }
  function kitPage(a, b, ta, tb, ca, cb, ya, yb){
    return function(k){
      var s = kitBox(4, 48, ta, KIT[a], ya, k, ca) + kitBox(98, 142, tb, KIT[b], yb, k, cb);
      s += '<path d="M95 70V205" stroke="#ddd" stroke-width=".4" stroke-dasharray="1 1.4"/>';
      s += kitPieces(KIT[a], k) + kitPieces(KIT[b], k) + kitLabels(KIT[a]) + kitLabels(KIT[b]);
      s += punch(48, ya - 22) + punch(142, yb - 22);
      s += note(219, 'Tô màu, cắt rời từng mảnh, ghép và dán như hình mẫu. Đục lỗ ở đỉnh, xỏ dây treo lên cây thông.');
      return s;
    };
  }

  /* dùng chung cho các mẫu thư Noel (tao-hinh-thu-noel.js) */
  THD.gs2 = { X: X, PEN: PEN, W: W, ch: ch, sticker: sticker, giftSt: giftSt, cloudE: cloudE, cloudBar: cloudBar, beardD: beardD, bumps: bumps,
    eye2: eye2, cheek: cheek, nose: nose, gloss: gloss, googly: googly, smile: smile, sparkle: sparkle, dot: dot, santaFull: santaFull,
    KIT: KIT, kitAsm: kitAsm, MUST2: MUST2, LEAF: LEAF, RT: RT, FUR2: FUR2, FURL: FURL, NOSE: NOSE, BOOT: BOOT, LINE: LINE, BRICK: BRICK, BRICK2: BRICK2 };

  /* nhóm hợp nhất có tô (không lộ nét bên trong): viền mọi mảnh trước, tô sau */
  function uni(ds, fill, k, w){
    var o = '', sw = n(2 * (w || k.w * 1.2));
    ds.forEach(function(d){ o += '<path d="' + d + '" fill="none" stroke="' + KS(k) + '" stroke-width="' + sw + '" stroke-linejoin="round"/>'; });
    ds.forEach(function(d){ o += '<path d="' + d + '" fill="' + k.f(fill) + '"/>'; });
    if (k.c) ds.forEach(function(d){ o += '<path d="' + d + '" fill="url(#' + k.id + 'v)"/>'; });
    return o;
  }
  /* dải cong (tay áo): nét viền sẫm, lòng tô màu */
  function armBand(d, w, fill, k){
    var lw = k.c ? 0.62 * 1.4 : 1.0;
    return '<path d="' + d + '" fill="none" stroke="' + KS(k) + '" stroke-width="' + n(w + 2 * lw) + '" stroke-linecap="round"/>' + '<path d="' + d + '" fill="none" stroke="' + k.f(fill) + '" stroke-width="' + w + '" stroke-linecap="round"/>' +
      (k.c ? '<path d="' + d + '" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="' + n(w * 0.3) + '" stroke-linecap="round" transform="translate(-1.2 -1.2)"/>' : '');
  }
  /* =========== 11. BẠN NOEL LẮC LƯ (đầu rời + thân tròn gấp đôi + 2 tay) =========== */
  var GB = '#c98a4b', GB2 = '#a96d35';
  var RKID = 1;
  /* thân: hình tròn, nửa dưới là mặt trước (mép cong ở dưới, nếp gấp thẳng ở trên), nửa trên là mặt sau (vẽ xoay ngược) */
  function rockBody(cx, cy, r, col, front, back, k){
    var s = '', id = 'bn' + (RKID++);
    s += piece(EA(cx, cy, r), col, k);
    s += '<clipPath id="' + id + '"><path d="' + EA(cx, cy, r) + '"/></clipPath><g clip-path="url(#' + id + ')"><g transform="rotate(180 ' + cx + ' ' + cy + ')">' + back(cx, cy, r) + '</g>' + front(cx, cy, r) + '</g>';
    s += cutLine(EA(cx, cy, r)) + fold('M' + (cx - r) + ' ' + cy + 'H' + (cx + r)) + gLbl(cx - r + 9, cy - 1.6, 'gấp');
    s += lb(cx + r - 14, cy + 4.6, 'mặt trước') + lb(cx + r - 14, cy - 2.6, 'mặt sau', { t: 'rotate(180 ' + (cx + r - 14) + ' ' + (cy - 3.4) + ')' });
    return s + SC(cx, cy + r, 180);
  }
  function beName(cx, cy, r, k, col){ return T(cx, cy + r * 0.5, 4.2, 'Bé: ………', { f: k.c ? (col || '#fff') : '#555', w: 700 }); }
  var BAN = {
    santa: {
      name: 'Ông già Noel', col: X.red,
      front: function(cx, cy, r, k){
        var o = k.p(R(cx - 4.5, cy - 1, 9, r * 0.86, 0), X.fur, { w: 0.6 });
        o += k.p(sector(cx, cy, r * 0.56, r * 0.68, 0.3, 179.7), X.dark, { w: 0.6, sh: 0 });
        o += k.p(R(cx - 7, cy + r * 0.62 - 5, 14, 10, 2), X.gold, { w: 0.6 }) + k.p(R(cx - 3.4, cy + r * 0.62 - 2.4, 6.8, 4.8, 0.8), X.dark, { keep: true, w: 0.4 });
        o += k.p('M' + J(PT(cx, cy, r * 0.84, 0.3)) + scArc(cx, cy, r * 0.84, 0.3, 179.7, 18, -0.9) + 'L' + J(PT(cx, cy, r + 2, 179.7)) + 'A' + (r + 2) + ' ' + (r + 2) + ' 0 0 0 ' + J(PT(cx, cy, r + 2, 0.3)) + 'Z', X.fur, { w: 0.55 });
        [[-26, 10], [24, 12], [-14, 22], [16, 24]].forEach(function(p){ o += k.p(EA(cx + p[0], cy + p[1], 1.7), '#fff', { ns: k.c, w: 0.4 }); });
        return o;
      },
      back: function(cx, cy, r, k){ return beName(cx, cy, r, k); },
      head: function(k){
        var o = sticker([{ d: R(-6, 22, 12, 12, 1.5), fill: '#ececec' }, { d: 'M-20 -12C-19 -32 -6 -42 8 -41C19 -40 25 -34 28 -26L20 -26C20 -21 19 -16 18 -12Z', fill: X.red }, { d: cloudE(28, -26, 6, 6, 9), fill: X.fur },
          { d: EA(0, 0, 16, 15), fill: X.skin }, { d: beardD(21, 28, -2, 9, 8), fill: X.fur }, { d: cloudBar(-22, -17, 44, 9, 8), fill: X.fur }], k);
        o += k.p(beardD(13, 24, 8, 6, 12), FUR2, { ns: true }) + k.s('M-9 18Q-6 21 -2.5 19.5M2.5 19.5Q6 21 9 18', 0.7, FURL);
        [[-11, -28], [-1, -35], [10, -36], [4, -27], [15, -31]].forEach(function(p){ o += k.p(EA(p[0], p[1], 1.2), '#fff', { ns: k.c, w: 0.35 }); });
        o += eye2(-6, -4, 2.2, 2.8, k) + eye2(6, -4, 2.2, 2.8, k) + k.p(cloudE(-6.4, -9.6, 3.4, 1.4, 6, 1.2), X.fur, { w: 0.4 }) + k.p(cloudE(6.4, -9.6, 3.4, 1.4, 6, 1.2), X.fur, { w: 0.4 });
        o += cheek(-11, 2, 3.4, 2.2, k) + cheek(11, 2, 3.4, 2.2, k) + k.p('M-3 10.4Q0 14.6 3 10.4Q0 11.4 -3 10.4Z', '#d63b3b', { w: 0.45 });
        o += k.p(TF(MUST2, 0, 3.4, 0.95), X.fur, { w: 0.5 }) + nose(0, 3, 3.4, 2.9, k);
        return o + dan(0, 29);
      },
      arm: { sl: X.red, cuff: X.fur, hand: X.grn, mitt: 1 }
    },
    deer: {
      name: 'Tuần lộc', col: DH,
      front: function(cx, cy, r, k){
        var o = k.p(cloudE(cx, cy + r * 0.44, r * 0.32, r * 0.4, 10, 1.08), DMZ, { w: 0.6 });
        o += k.p(R(cx - r, cy - 1, 2 * r, 6, 0), X.red, { w: 0.6 });
        o += k.p(EA(cx, cy + 8, 4.4), X.gold, { w: 0.5 }) + k.s('M' + (cx - 3.4) + ' ' + (cy + 8.6) + 'H' + (cx + 3.4), 0.5, X.golk) + hl(cx - 1.4, cy + 6.6, 1);
        return o;
      },
      back: function(cx, cy, r, k){ return beName(cx, cy, r, k); },
      head: function(k){
        var o = sticker([{ d: R(-6, 22, 12, 12, 1.5), fill: '#ececec' }, { u: deerAnt(-9, -16, -1, 0.72), fill: DA, flat: 1 }, { u: deerAnt(9, -16, 1, 0.72), fill: DA, flat: 1 },
          { d: EA(-21, -8, 9, 4.5, -25), fill: DH }, { d: EA(21, -8, 9, 4.5, 25), fill: DH }, { d: DEER_HEAD, fill: DH }], k);
        o += k.p(EA(-21.5, -8.3, 5.2, 2.2, -25), PINKM, { w: 0.4 }) + k.p(EA(21.5, -8.3, 5.2, 2.2, 25), PINKM, { w: 0.4 });
        o += k.p(EA(0, 12, 12, 9), DMZ, { w: 0.6 }) + eye2(-7.5, -4, 2.7, 3.4, k) + eye2(7.5, -4, 2.7, 3.4, k) + cheek(-13, 4, 3, 2, k) + cheek(13, 4, 3, 2, k);
        o += nose(0, 8, 6, 4.6, k, X.red) + k.s('M-4 15.6Q0 19 4 15.6', 0.9, '#4a2a14');
        return o + dan(0, 30);
      },
      arm: { sl: DH, hand: '#5a3a22', hoof: 1 }
    },
    elf: {
      name: 'Chú lùn', col: X.grn,
      front: function(cx, cy, r, k){
        var o = k.p(sector(cx, cy, r * 0.58, r * 0.7, 0.3, 179.7), '#7a4b25', { w: 0.6, sh: 0 });
        o += k.p(R(cx - 7, cy + r * 0.64 - 5, 14, 10, 2), X.gold, { w: 0.6 }) + k.p(R(cx - 3.4, cy + r * 0.64 - 2.4, 6.8, 4.8, 0.8), X.grn, { w: 0.4 });
        var z = 'M' + (cx - r) + ' ' + (cy - 1) + 'H' + (cx + r) + 'V' + (cy + 5);
        for (var i = 0; i < 12; i++) { var x = cx + r - i * (2 * r / 12); z += 'L' + n(x - r / 12) + ' ' + (cy + 11) + 'L' + n(x - 2 * r / 12) + ' ' + (cy + 5); }
        o += k.p(z + 'Z', X.red, { w: 0.6 });
        o += dot(cx, cy + 16, 2, X.gold, k, { w: 0.4 }) + dot(cx, cy + 22.5, 2, X.gold, k, { w: 0.4 });
        return o;
      },
      back: function(cx, cy, r, k){ return beName(cx, cy, r, k); },
      head: function(k){
        var o = sticker([{ d: R(-6, 22, 12, 12, 1.5), fill: '#ececec' }, { d: 'M-13 13L-9 22L-4 16L0 23L4 16L9 22L13 13Z', fill: X.red },
          { d: 'M-14 -1L-27 -9L-18 9Z', fill: X.skin }, { d: 'M14 -1L27 -9L18 9Z', fill: X.skin }, { d: EA(0, 2, 15.5, 14.5), fill: X.skin },
          { d: 'M-19 -9C-18 -30 -4 -39 10 -38C16 -38 21 -38 25 -41C27 -34 24 -28 19 -25C20 -19 20 -14 19 -9Z', fill: X.grn }, { d: EA(25.5, -41.5, 4.2), fill: X.gold },
          { d: 'M-20 -15H20V-8L16 -3.6L12 -8L8 -3.6L4 -8L0 -3.6L-4 -8L-8 -3.6L-12 -8L-16 -3.6L-20 -8Z', fill: X.red }], k);
        o += k.p(EA(-20.5, -1, 2.6, 1.2, -32), PINKM, { ns: k.c, w: 0.35 }) + k.p(EA(20.5, -1, 2.6, 1.2, 32), PINKM, { ns: k.c, w: 0.35 });
        o += k.s('M-9 2Q-6 -1.4 -3 2M3 2Q6 -1.4 9 2', 1.2, X.dark) + cheek(-10, 7, 3.4, 2.2, k) + cheek(10, 7, 3.4, 2.2, k);
        o += k.p(EA(0, 6, 2.6, 2.1), '#f7a1b2', { w: 0.45 }) + k.s('M-4 10.5Q0 14 4 10.5', 0.9, X.dark);
        [[-8, -24], [3, -31], [12, -28]].forEach(function(p){ o += k.p(STAR(p[0], p[1], 2, 0, 0.45), '#fff', { w: 0.35 }); });
        return o + dan(0, 29);
      },
      arm: { sl: X.grn, cuff: X.red, hand: X.red, mitt: 1 }
    },
    ginger: {
      name: 'Bánh gừng', col: GB,
      front: function(cx, cy, r, k){
        var o = k.s('M' + J(PT(cx, cy, r * 0.84, 1)) + scArc(cx, cy, r * 0.84, 1, 179, 16, 1.1), 1.6, '#fff');
        [[cy + 12, X.red], [cy + 21, X.grn], [cy + 30, X.red]].forEach(function(b){ o += dot(cx, b[0], 3, b[1], k, { w: 0.5 }) + hl(cx - 1, b[0] - 1, 0.8); });
        o += k.s('M' + (cx - 30) + ' ' + (cy + 8) + 'l3 3l3 -3M' + (cx + 24) + ' ' + (cy + 8) + 'l3 3l3 -3', 1.1, '#fff');
        return o;
      },
      back: function(cx, cy, r, k){ return beName(cx, cy, r, k); },
      head: function(k){
        var o = sticker([{ d: R(-6, 20, 12, 13, 1.5), fill: '#ececec' }, { d: EA(0, 0, 19, 18), fill: GB }, { u: ['M0 19L-11 13V25Z', 'M0 19L11 13V25Z'], fill: X.grn }], k);
        o += k.s('M-13 -9Q-10 -12 -7 -9Q-4 -6 -1 -9Q2 -12 5 -9Q8 -6 11 -9Q13 -11 14 -9', 1.2, '#fff');
        o += eye2(-6.5, -1, 2.4, 2.9, k) + eye2(6.5, -1, 2.4, 2.9, k) + cheek(-12, 6, 3.6, 2.4, k) + cheek(12, 6, 3.6, 2.4, k);
        o += k.p('M-5.5 7.5Q0 14.5 5.5 7.5Q0 9.2 -5.5 7.5Z', '#d63b3b', { w: 0.45 });
        o += k.p(EA(0, 19, 2.8), X.grn, { w: 0.45 });
        return o + dan(0, 29);
      },
      arm: { sl: GB, gb: 1 }
    }
  };
  /* tay rời: tab dán ở đầu trong (sát thân), bàn tay ở đầu ngoài; m = -1 tay trái (bàn tay bên trái) */
  function banArm(x, y, m, A, k){
    var len = 18, xi = x, xo = x + m * len, tab = R(m < 0 ? xi + 1 : xi - 10, y - 4.5, 9, 9, 1.2), parts = [{ d: CAP(xi, y, xo, y, 10), fill: A.sl }];
    if (A.mitt) parts.push({ d: EA(xo + m * 5, y, 6.4, 6), fill: A.hand }, { d: EA(xo + m * 3, y - 5.4, 2.6, 3.6, -30 * m), fill: A.hand });
    if (A.hoof) parts.push({ d: 'M' + (xo + m * 1) + ' ' + (y - 5) + 'Q' + (xo + m * 8) + ' ' + (y - 6) + ' ' + (xo + m * 9) + ' ' + y + 'Q' + (xo + m * 8) + ' ' + (y + 6) + ' ' + (xo + m * 1) + ' ' + (y + 5) + 'Z', fill: A.hand });
    parts.push({ d: tab, fill: '#ececec' });
    var o = sticker(parts, k);
    if (A.hoof) o += k.s('M' + (xo + m * 5) + ' ' + (y - 5) + 'L' + (xo + m * 4) + ' ' + y, 0.6, '#2b1a14');
    if (A.cuff) o += k.p(R(xo - 2.5 + m * -1, y - 6, 5, 12, 2), A.cuff, { w: 0.5 });
    if (A.gb) o += k.s('M' + (xo - m * 4) + ' ' + (y - 4) + 'Q' + (xo - m * 2) + ' ' + y + ' ' + (xo - m * 4) + ' ' + (y + 4) + 'M' + (xi + m * 10) + ' ' + (y - 4) + 'Q' + (xi + m * 12) + ' ' + y + ' ' + (xi + m * 10) + ' ' + (y + 4), 1.1, '#fff');
    return o + dan(xi - m * 5.5, y);
  }
  function banRow(type, y0, k){
    var B = BAN[type], cx = 50, cy = y0 + 48, r = 44, s = '';
    s += rockBody(cx, cy, r, B.col, function(a, b, c){ return B.front(a, b, c, k); }, function(a, b, c){ return B.back(a, b, c, k); }, k);
    s += '<g transform="translate(140 ' + (y0 + 47) + ')">' + B.head(k) + '</g>';
    s += banArm(130, y0 + 91, -1, B.arm, k) + banArm(154, y0 + 91, 1, B.arm, k) + lb(142, y0 + 102, 'tay (dán hai bên thân)');
    s += T(6, y0 + 101, 3.6, B.name, { a: 'start', f: tx(k, B.col), w: 800 });
    return s;
  }
  function banPage(a, b){
    return function(k){
      return banRow(a, 3, k) + banRow(b, 108, k) + '<path d="M8 106H182" stroke="#ddd" stroke-width=".4" stroke-dasharray="1 1.4"/>' +
        note(219, 'Cắt thân, gấp đôi theo nét chấm; dán đầu lên mép thẳng, dán tay hai bên; đặt xuống, đẩy nhẹ cho lắc lư.');
    };
  }

  /* =========== 13. MŨ ĐỘI ĐẦU GIÁNG SINH (mặt trước + 2 dải vòng đầu, nối dài khoảng 53 cm) =========== */
  var BY = 88, BH = 30;
  function dotEye(x, y, r, k){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + X.dark + '"/>' + hl(x + r * 0.35, y - r * 0.35, r * 0.3); }
  /* mặt trước: dải và mặt nhân vật cùng màu hợp nhất (không lộ đường nối); pre vẽ dưới, post vẽ trên */
  function capFront(faces, col, pre, post, k){
    var band = R(4, BY, 182, BH, 0);
    var o = sticker(pre.concat([{ u: [band].concat(faces), fill: col, flat: 1 }], post), k);
    o += glueIn(R(4.4, BY + 0.4, 9, BH - 0.8, 0), 8.9, BY + BH / 2, 90) + glueIn(R(176.6, BY + 0.4, 9, BH - 0.8, 0), 181.1, BY + BH / 2, 90);
    return o;
  }
  function capStrips(col, deco, k){
    var o = '';
    [132, 172].forEach(function(y, i){
      o += piece(R(3, y, 184, BH, 0), col, k) + (deco ? deco(y, k) : '');
      o += glueIn(R(3.4, y + 0.4, 9, BH - 0.8, 0), 7.9, y + BH / 2, 90);
      o += lb(95, y - 2.2, 'dải vòng đầu ' + (i + 1) + ' (dán vào mép ' + (i ? 'phải' : 'trái') + ' mặt trước)') + lb(183, y + BH + 3.4, 'đầu này: dán nối sau đầu bé', { a: 'end' });
    });
    return o + SC(187, 140, 90);
  }
  function capDots(cols){ return function(y, k){ if (!k.c) return ''; var o = ''; for (var i = 0; i < 24; i++) o += '<circle cx="' + (20 + i * 7) + '" cy="' + (y + (i % 2 ? 9 : 21)) + '" r="1.5" fill="' + cols[i % cols.length] + '"/>'; return o; }; }
  function capNote(){ return note(219, 'Cắt rời. Dán dải 1, dải 2 vào hai mép mặt trước (ô xám). Đo quanh đầu bé (khoảng 53 cm), dán nối hai dải phía sau.'); }
  function hatSnow(k){
    var face = 'M46 ' + (BY + 1) + 'V64Q46 50 62 50H128Q144 50 144 64V' + (BY + 1) + 'Z';
    var s = capFront([face], X.snow, [], [{ d: R(58, 10, 74, 38, 3), fill: '#2b2b33' }, { d: R(40, 44, 110, 10, 4), fill: '#2b2b33' }], k);
    s += k.p(R(58.4, 34, 73.2, 7, 0), X.red, { w: 0.6 }) + holly(122, 37, 0.55, -80, k);
    s += dotEye(76, 68, 4.4, k) + dotEye(114, 68, 4.4, k) + cheek(66, 84, 6, 4, k) + cheek(124, 84, 6, 4, k);
    s += k.p(EA(95, 80, 7.5), X.red, { w: 0.6 }) + gloss(92.6, 77.6, 2.2, 1.4, -25, 0.85) + smile(95, 92, 9, k);
    [[24, 103], [52, 103], [138, 103], [166, 103]].forEach(function(p){ s += snowflake(p[0], p[1], 5.4, k, k.c ? '#9cc7e6' : null); });
    s += capStrips(X.snow, function(y, k){ var o = ''; for (var i = 0; i < 6; i++) o += snowflake(26 + i * 28, y + 15, 5, k, k.c ? '#9cc7e6' : null); return o; }, k) + capNote();
    return s;
  }
  function hatDeer(k){
    var face = 'M48 ' + (BY + 1) + 'V64Q48 34 95 34Q142 34 142 64V' + (BY + 1) + 'Z';
    var s = capFront([face], DH, [{ u: deerAnt(72, 42, -1, 0.95), fill: DA, flat: 1 }, { u: deerAnt(118, 42, 1, 0.95), fill: DA, flat: 1 }, { d: EA(44, 52, 16, 8, -30), fill: DH }, { d: EA(146, 52, 16, 8, 30), fill: DH }], [], k);
    s += k.p(EA(42, 51, 9.5, 3.6, -30), PINKM, { w: 0.5 }) + k.p(EA(148, 51, 9.5, 3.6, 30), PINKM, { w: 0.5 });
    s += k.p(EA(95, 92, 30, 20), DMZ, { w: 0.7 });
    s += dotEye(77, 64, 4.4, k) + dotEye(113, 64, 4.4, k) + cheek(66, 80, 6, 4, k) + cheek(124, 80, 6, 4, k);
    s += nose(95, 85, 10, 7.4, k, X.red) + k.s('M89 98Q95 103 101 98', 1, '#4a2a14');
    s += capStrips(DH, capDots([DMZ]), k) + capNote();
    return s;
  }
  function hatGinger(k){
    var face = 'M42 ' + (BY + 1) + 'V72Q42 26 95 26Q148 26 148 72V' + (BY + 1) + 'Z';
    var s = capFront([face], GB, [], [], k);
    function zz(x, y0, h){ var d = 'M' + x + ' ' + y0; for (var i = 1; i <= 6; i++) d += 'L' + (x + (i % 2 ? 3 : 0)) + ' ' + n(y0 + i * h / 6); return d; }
    s += k.s(zz(17, BY + 4, 22) + zz(30, BY + 4, 22) + zz(158, BY + 4, 22) + zz(171, BY + 4, 22), 1.3, '#fff');
    s += k.s('M58 44Q66 38 74 44Q82 50 90 44Q95 40 100 44Q108 50 116 44Q124 38 132 44', 1.4, '#fff');
    s += dotEye(80, 60, 4.4, k) + dotEye(110, 60, 4.4, k) + cheek(68, 72, 6, 4, k) + cheek(122, 72, 6, 4, k) + smile(95, 70, 8, k);
    s += sticker([{ u: ['M95 86L80 78V94Z', 'M95 86L110 78V94Z'], fill: X.red }], k) + k.p(EA(95, 86, 3.4), X.redd, { w: 0.5 });
    s += k.p(EA(95, 101, 2.6), '#fff', { w: 0.5 }) + k.p(EA(95, 110, 2.6), '#fff', { w: 0.5 });
    s += capStrips(GB, function(y, k){ return k.s(zz(20, y + 4, 22) + zz(60, y + 4, 22) + zz(100, y + 4, 22) + zz(140, y + 4, 22) + zz(176, y + 4, 22), 1.2, '#fff'); }, k) + capNote();
    return s;
  }
  function hatTree(k){
    var tr = 'M95 18L118 46H108L132 72H120L150 ' + (BY + 1) + 'H40L70 72H58L82 46H72Z';
    var s = capFront([tr], X.grn, [], [{ d: STAR(95, 15, 10, 0, 0.5), fill: X.yel }], k);
    var cols = [X.red, X.yel, X.blue, X.pink, '#fff'];
    [[86, 40], [104, 52], [80, 58], [112, 66], [70, 80], [124, 82], [60, 96], [132, 96], [96, 34]].forEach(function(p, i){ s += dot(p[0], p[1], 2, cols[i % 5], k, { w: 0.4 }); });
    s += dotEye(84, 76, 4, k) + dotEye(106, 76, 4, k) + cheek(76, 86, 5, 3.4, k) + cheek(114, 86, 5, 3.4, k) + smile(95, 86, 6, k);
    s += capStrips(X.grn, capDots([X.red, X.yel, '#fff', X.pink]), k) + capNote();
    return s;
  }

  /* =========== 12. ÔNG NOEL CUỘN NÓN (hình quạt, ông Noel giang tay ôm) =========== */
  function santaFan(k){
    var Rr = 110, A1 = 30, A2 = 150, ax = 10, ay = 110, g = '', s = '';
    /* toạ độ cục bộ: đỉnh quạt (0,0), mở xuống; cả nhóm xoay -90 độ cho đỉnh nằm bên trái */
    var e0 = PT(0, 0, 16, A1), e1 = PT(0, 0, Rr, A1), nx = Math.cos((A1 - 90) * Math.PI / 180) * 10, ny = Math.sin((A1 - 90) * Math.PI / 180) * 10, ux = Math.cos(A1 * Math.PI / 180) * 4, uy = Math.sin(A1 * Math.PI / 180) * 4;
    var tab = 'M' + J(e0) + 'L' + J(e1) + 'L' + n(+e1[0] + nx - ux) + ' ' + n(+e1[1] + ny - uy) + 'L' + n(+e0[0] + nx + ux) + ' ' + n(+e0[1] + ny + uy) + 'Z';
    var tm = PT(0, 0, 62, A1);
    g += glue(tab, n(+tm[0] + nx / 2), n(+tm[1] + ny / 2), A1);
    g += piece(sector(0, 0, 0, Rr, A1, A2), X.red, k);
    /* chấm bi mũ và áo */
    [[11, 90], [19, 68], [19, 112], [27, 52], [27, 128], [26, 90], [30, 72], [30, 108]].forEach(function(q){ var p = PT(0, 0, q[0], q[1]); g += k.p(EA(p[0], p[1], 1.5), '#fff', { ns: k.c, w: 0.4 }); });
    [[52, 38], [57, 50], [50, 62], [52, 142], [57, 130], [50, 118], [88, 37], [88, 143]].forEach(function(q){ var p = PT(0, 0, q[0], q[1]); g += k.p(EA(p[0], p[1], 1.8), '#fff', { ns: k.c, w: 0.4 }); });
    /* mặt */
    var fy = 60;
    g += k.p(EA(0, fy, 16, 15), X.skin, { w: k.w * 1.2 });
    /* viền lông mũ */
    var p0 = PT(0, 0, 45, A1), p1 = PT(0, 0, 35, A2);
    g += k.p('M' + J(p0) + scArc(0, 0, 45, A1, A2, 13, 1.7) + 'L' + J(p1) + scArc(0, 0, 35, A2, A1, 11, -1.6) + 'Z', X.fur, { w: k.w * 1.2 });
    /* râu */
    g += k.p(TF(beardD(25, 33, -3, 10, 9), 0, fy + 1, 1), X.fur, { w: k.w * 1.2 });
    g += k.p(TF(beardD(16, 28, 8, 7, 14), 0, fy + 1, 1), FUR2, { ns: true });
    g += k.s(TF('M-11 19Q-8 22 -4 20.5M4 20.5Q8 22 11 19M-18 9Q-16 12.5 -13 11.5M13 11.5Q16 12.5 18 9', 0, fy + 1, 1), 0.7, FURL);
    g += eye2(-6.5, fy - 4, 2.6, 3.3, k) + eye2(6.5, fy - 4, 2.6, 3.3, k);
    g += k.p(cloudE(-6.8, fy - 10.5, 3.9, 1.6, 6, 1.2), X.fur, { w: 0.45 }) + k.p(cloudE(6.8, fy - 10.5, 3.9, 1.6, 6, 1.2), X.fur, { w: 0.45 });
    g += cheek(-12, fy + 2.5, 3.6, 2.4, k) + cheek(12, fy + 2.5, 3.6, 2.4, k);
    g += k.p(TF('M-3.4 11.5Q0 16.5 3.4 11.5Q0 12.6 -3.4 11.5Z', 0, fy + 1, 1), '#d63b3b', { w: 0.5 });
    g += k.p(TF(MUST2, 0, fy + 3.2, 1.05), X.fur, { w: 0.55 }) + nose(0, fy + 2.6, 3.9, 3.3, k);
    /* thắt lưng, viền lông chân áo */
    g += k.p(sector(0, 0, 93, 100, A1, A2), X.dark, { w: 0.55, sh: 0 });
    g += k.p('M' + J(PT(0, 0, 103, A1)) + scArc(0, 0, 103, A1, A2, 24, -0.9) + 'L' + J(PT(0, 0, Rr - 0.4, A2)) + 'A' + (Rr - 0.4) + ' ' + (Rr - 0.4) + ' 0 0 0 ' + J(PT(0, 0, Rr - 0.4, A1)) + 'Z', X.fur, { w: 0.55 });
    g += k.p(R(-8, 91, 16, 11, 2), X.gold, { w: 0.6 }) + k.p(R(-4, 93.8, 8, 5.4, 0.8), X.dark, { keep: true, w: 0.4 });
    /* hai tay giang ra ôm vòng trước bụng */
    g += '<clipPath id="' + k.id + 'f"><path d="' + sector(0, 0, 0, Rr, A1, A2) + '"/></clipPath>';
    [-1, 1].forEach(function(m){
      g += '<g clip-path="url(#' + k.id + 'f)">' + armBand('M' + (62 * m) + ' 36Q' + (50 * m) + ' 86 ' + (25 * m) + ' 88', 12.5, X.red, k) + '</g>';
      g += k.p(cloudBar(-6, -4.2, 12, 8.4, 3), X.fur, { w: 0.5, t: 'translate(' + (28 * m) + ' 87.5) rotate(' + (-78 * m) + ')' });
      g += k.p(EA(19 * m, 87, 7.4, 7.8), X.grn, { w: 0.6 }) + k.p(EA(15 * m, 80.6, 3, 4.6, 25 * m), X.grn, { w: 0.5 });
    });
    g += cutLine(sector(0, 0, 0, Rr, A1, A2)) + fold('M' + J(e0) + 'L' + J(e1));
    s += '<g transform="translate(' + ax + ' ' + ay + ') rotate(-90)">' + g + '</g>';
    s += SC(ax + 55, ay + 98, 0);
    /* phụ kiện dán thêm */
    s += sticker([{ d: cloudE(157, 24, 11, 11, 11, 1.1), fill: X.fur }], k) + lb(157, 44, 'quả bông (dán đỉnh nón)');
    s += '<g transform="translate(32 -98)">' + sticker([{ d: 'M112 196Q104 196 105 186Q106 168 120 160L116 152Q124 146 134 152L130 160Q144 168 145 186Q146 196 138 196Z', fill: '#c4874c' }], k) +
      k.s('M117 160Q125 164 133 160', 1.2, '#7a4b25') + k.p(STAR(125, 182, 6, 0, 0.46), X.gold, { w: 0.6 }) + k.p(R(119, 147, 12, 7, 2), X.red, { w: 0.6 }) +
      (k.c ? [[113, 176], [137, 176], [118, 190], [132, 190]].map(function(p){ return k.p(EA(p[0], p[1], 1.4), '#e7b98a', { ns: true }); }).join('') : '') + '</g>';
    s += lb(157, 106, 'túi quà');
    s += giftSt(145, 130, 22, 20, X.grn, X.red, k) + giftSt(171, 133, 17, 15, X.blue, X.yel, k) + lb(157, 151, 'hộp quà');
    s += sticker([{ d: STAR(145, 176, 12, 0, 0.5), fill: X.yel }], k) + k.p(EA(141.5, 176, 1.2, 1.6), X.dark, { keep: true }) + k.p(EA(148.5, 176, 1.2, 1.6), X.dark, { keep: true }) + smile(145, 179, 2, k) + cheek(139.5, 179, 1.8, 1.2, k) + cheek(150.5, 179, 1.8, 1.2, k);
    s += sticker([{ d: 'M171 168Q179 168 180 180L182 186H160L162 180Q163 168 171 168Z', fill: X.gold }, { d: EA(171, 188, 3), fill: X.golk }], k) + k.p(R(161, 183.5, 20, 3, 1.2), X.org, { w: 0.4 }) + gloss(167, 174, 1.6, 3, 15, 0.7) + k.p(EA(171, 166.6, 2.6, 1.6), X.red, { w: 0.4 });
    s += lb(145, 196, 'ngôi sao') + lb(171, 199, 'chuông');
    s += note(219, 'Cắt hình quạt, cuộn thành nón cho 2 tay ôm ra trước, dán mép xám. Dán quả bông lên đỉnh, dán túi quà, hộp quà vào tay.');
    return s;
  }

  THD.add('giang-sinh', [
    { id: 'noel-non-chan-lo-xo', name: 'Ông Noel nón chân lò xo', tag: 'Cuộn nón · 3D', steps: ['Tô màu nón, chân, tay', 'Cắt, cuộn nón, dán mép', 'Gấp chân lò xo, dán vào'], pages: [W(santaCone)] },
    { id: 'bup-be-dan-anh', name: 'Búp bê cử động dán ảnh bé', tag: 'Ghim xoè · 2 trang', steps: ['Dán ảnh mặt bé, tô màu', 'Cắt thân, tay, chân', 'Gắn ghim xoè, cử động'], pages: [W(dollPage('elf', 'santa')), W(dollPage('reindeer', 'angel'))], sub: ['Chú lùn, ông Noel', 'Tuần lộc, thiên thần'] },
    { id: 'cay-thong-gap-quat', name: 'Cây thông gấp quạt', tag: 'Gấp quạt', steps: ['Tô màu cây, ông Noel', 'Cắt, gấp xếp quạt', 'Dán sao, hộp quà'], pages: [W(fanTree)] },
    { id: 'lac-lu-giang-sinh', name: 'Người tuyết lắc lư', tag: 'Lắc lư', steps: ['Tô màu thân, đầu, tay', 'Cắt, gấp đôi hình tròn', 'Dán đầu, tay, cho lắc lư'], pages: [W(rockSnow)] },
    { id: 'thiep-bat-ngo-noel', name: 'Thiệp bất ngờ hộp quà', tag: 'Thiệp gấp 3', steps: ['Tô màu hộp quà, ông Noel', 'Cắt, gấp 3 nếp', 'Gập lại, mở ra bất ngờ'], pages: [W(surprise)] },
    { id: 'bang-do-tuan-loc-cuoi', name: 'Băng đô tuần lộc mặt cười', tag: 'Đội đầu', steps: ['Tô mặt, gạc, dải', 'Cắt rời các mảnh', 'Dán gạc, nối dải, đội'], pages: [W(deerBand)] },
    { id: 'roi-mieng-mo', name: 'Rối miệng mở Giáng sinh', tag: 'Rối tay · 2 trang', steps: ['Tô màu rối, dải đeo', 'Cắt, gấp nếp miệng', 'Dán dải, luồn tay diễn'], pages: [W(puppetPage('reindeer', 'snowman')), W(puppetPage('santa', 'penguin'))], sub: ['Tuần lộc, người tuyết', 'Ông Noel, chim cánh cụt'] },
    { id: 'noel-ket-ong-khoi', name: 'Ông Noel kẹt ống khói', tag: 'Rối que trượt', steps: ['Tô màu ông Noel, ống khói', 'Cắt, gấp ống khói', 'Dán que, đẩy lên kéo xuống'], pages: [W(stuckSanta)] },
    { id: 'roi-ngon-tay-chu-lun', name: 'Rối ngón tay chú lùn râu bông', tag: 'Rối ngón tay', steps: ['Tô màu 6 chú lùn', 'Cắt rời từng rối', 'Cuộn dải, dán, đeo ngón'], pages: [W(gnomes)] },
    { id: 'ghep-hinh-do-trang-tri', name: 'Ghép hình đồ treo Noel', tag: 'Ghép mảnh · 2 trang', steps: ['Tô màu từng mảnh', 'Cắt rời các mảnh', 'Ghép, dán, treo lên cây'], pages: [W(kitPage('santa', 'deer', 'Ông già Noel', 'Tuần lộc', X.red, X.rd, 38, 40)), W(kitPage('tree', 'sock', 'Cây thông', 'Chiếc tất', X.grn, X.red, 38, 40))], sub: ['Ông Noel, tuần lộc', 'Cây thông, chiếc tất'] },
    { id: 'ban-noel-lac-lu', name: 'Bạn Noel lắc lư', tag: 'Lắc lư · 2 trang', steps: ['Tô màu đầu, thân, tay', 'Cắt thân, gấp đôi theo nét chấm', 'Dán đầu, tay; đẩy nhẹ cho lắc lư'], pages: [W(banPage('santa', 'deer')), W(banPage('elf', 'ginger'))], sub: ['Ông già Noel, tuần lộc', 'Chú lùn, bánh gừng'] },
    { id: 'noel-quat-cuon-non', name: 'Ông Noel cuộn nón', tag: 'Cuộn nón', steps: ['Tô màu ông Noel, phụ kiện', 'Cắt hình quạt, cuộn nón', 'Dán quả bông, túi quà'], pages: [W(santaFan)] },
    { id: 'mu-doi-dau-noel', name: 'Mũ đội đầu Giáng sinh', tag: 'Đội đầu · 4 trang', steps: ['Tô màu mặt mũ, dải', 'Cắt rời mặt trước, 2 dải', 'Dán dải, đo vừa đầu bé'], pages: [W(hatSnow), W(hatDeer), W(hatGinger), W(hatTree)], sub: ['Người tuyết', 'Tuần lộc', 'Bánh gừng', 'Cây thông'] }
  ]);
})();
