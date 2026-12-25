/* Minh hoạ SVG cho công cụ Banner fanpage (banner.html)
   BNART.scene(k, lay, W, H, p)  : nền + minh hoạ cả banner (SVG chuỗi), p là bảng màu
   BNART.box(lay, W, H)          : vùng chữ {x,y,w,h,al} và thẻ {card:[x,y,w,h]} cho từng bố cục
   Phong cách: vẽ tay mềm, gradient nhẹ, giấy có vân, hoạ tiết dồn hai bên và các góc. */
(function(){
  var uid = 0;
  function id(p){ return (p || 'b') + (++uid); }
  function n(v){ return Math.round(v * 10) / 10; }
  function G(s, x, y, k, r, op, fl){ return '<g transform="translate(' + n(x) + ' ' + n(y) + ')' + (r ? ' rotate(' + n(r) + ')' : '') + (k && k !== 1 ? ' scale(' + (typeof k === 'number' ? n(k * 1000) / 1000 : k) + ')' : '') + '"' + (op != null ? ' opacity="' + op + '"' : '') + (fl ? ' filter="url(#' + fl + ')"' : '') + '>' + s + '</g>'; }
  function FX(s){ return '<g transform="scale(-1 1)">' + s + '</g>'; }
  /* ---- màu ---- */
  function hx(c){ c = c.replace('#', ''); if (c.length === 3) c = c.replace(/./g, '$&$&'); return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function mix(a, b, t){ var x = hx(a), y = hx(b); return '#' + [0, 1, 2].map(function(i){ var v = Math.round(x[i] + (y[i] - x[i]) * t); return ('0' + v.toString(16)).slice(-2); }).join(''); }
  function lt(c, t){ return mix(c, '#ffffff', t); }
  function dk(c, t){ return mix(c, '#2a1a14', t); }
  /* gradient dọc dùng toạ độ thật (để nhiều mảnh chung một màu liền) */
  function lgU(i, c1, c2, y1, y2, x1, x2){ return '<linearGradient id="' + i + '" gradientUnits="userSpaceOnUse" x1="' + (x1 || 0) + '" y1="' + y1 + '" x2="' + (x2 || 0) + '" y2="' + y2 + '"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>'; }
  function lgB(i, c1, c2, vert){ return '<linearGradient id="' + i + '" x1="0" y1="0" x2="' + (vert === false ? 1 : 0) + '" y2="' + (vert === false ? 0 : 1) + '"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>'; }
  function rgB(i, c1, c2, fx, fy){ return '<radialGradient id="' + i + '" cx=".5" cy=".5" r=".6"' + (fx != null ? ' fx="' + fx + '" fy="' + fy + '"' : '') + '><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></radialGradient>'; }
  function D(s){ return '<defs>' + s + '</defs>'; }
  /* số ngẫu nhiên có hạt giống: cùng banner luôn vẽ giống nhau */
  function rnd(seed){ var s = seed || 7; return function(){ s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  function star(r, c, r2){ var p = []; for (var i = 0; i < 10; i++) { var a = (i * 36 - 90) * Math.PI / 180, rr = i % 2 ? r * (r2 || .45) : r; p.push(n(Math.cos(a) * rr) + ',' + n(Math.sin(a) * rr)); } return '<polygon points="' + p.join(' ') + '" fill="' + c + '" stroke="' + c + '" stroke-width="' + n(r * .18) + '" stroke-linejoin="round"/>'; }
  function sparkle(r, c){ return '<path d="M0 ' + -r + 'Q' + n(r * .16) + ' ' + n(-r * .16) + ' ' + r + ' 0Q' + n(r * .16) + ' ' + n(r * .16) + ' 0 ' + r + 'Q' + n(-r * .16) + ' ' + n(r * .16) + ' ' + -r + ' 0Q' + n(-r * .16) + ' ' + n(-r * .16) + ' 0 ' + -r + 'Z" fill="' + c + '"/>'; }
  function heart(r, c){ return '<path d="M0 ' + n(r * .9) + 'C' + n(-r * 1.3) + ' ' + n(-r * .1) + ' ' + n(-r * .7) + ' ' + n(-r * 1.1) + ' 0 ' + n(-r * .45) + 'C' + n(r * .7) + ' ' + n(-r * 1.1) + ' ' + n(r * 1.3) + ' ' + n(-r * .1) + ' 0 ' + n(r * .9) + 'Z" fill="' + c + '"/>'; }
  function dot(x, y, r, c, op){ return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="' + c + '"' + (op != null ? ' opacity="' + op + '"' : '') + '/>'; }

  /* ================= THIÊN NHIÊN ================= */
  /* Đám mây bồng: rộng w, đáy y=0 */
  function cloud(w, c, sh, lineC){
    var i = id('cl'), h = w * .42, s = D(lgU(i, c, sh || dk(c, .06), -h, 0));
    var b = [[-.32, -.18, .2], [-.1, -.3, .27], [.16, -.26, .23], [.34, -.14, .17]];
    var body = b.map(function(q){ return '<circle cx="' + n(q[0] * w) + '" cy="' + n(q[1] * w) + '" r="' + n(q[2] * w) + '"/>'; }).join('') + '<rect x="' + n(-w * .48) + '" y="' + n(-w * .16) + '" width="' + n(w * .96) + '" height="' + n(w * .16) + '" rx="' + n(w * .08) + '"/>';
    s += '<g fill="url(#' + i + ')">' + body + '</g>';
    s += '<path d="M' + n(-w * .3) + ' ' + n(-w * .08) + 'q' + n(w * .1) + ' ' + n(-w * .04) + ' ' + n(w * .18) + ' 0" stroke="' + (lineC || lt(sh || c, .2)) + '" stroke-width="' + n(w * .012) + '" fill="none" stroke-linecap="round" opacity=".7"/>';
    return s;
  }
  /* Mây kiểu Á Đông (cuộn) mảnh, dùng trên trời */
  function cloudLine(w, c){
    var k = w / 120;
    return '<g fill="none" stroke="' + c + '" stroke-width="' + n(3 * k) + '" stroke-linecap="round"><path d="M' + n(-60 * k) + ' 0H' + n(60 * k) + '"/><path d="M' + n(-40 * k) + ' 0c0-14 22-14 22 0" transform="scale(' + n(k) + ')" /><path d="M' + n(-14 * k) + ' 0c0-22 34-22 34 0" transform="scale(1)"/><path d="M' + n(26 * k) + ' 0c0-10 16-10 16 0"/><path d="M' + n(-30 * k) + ' ' + n(-8 * k) + 'H' + n(-56 * k) + '"/></g>';
  }
  /* Dải mây/tuyết/cỏ phía dưới: rộng W, cao h, đáy tại y=0 */
  function bank(W, h, c1, c2, seed, bumps){
    var r = rnd(seed), i = id('bk'), m = bumps || Math.max(5, Math.round(W / 170)), d = 'M0 0V' + n(-h * .55);
    for (var j = 0; j < m; j++) {
      var x0 = W * j / m, x1 = W * (j + 1) / m, hh = h * (.62 + r() * .38);
      d += 'C' + n(x0 + (x1 - x0) * .1) + ' ' + n(-hh * 1.05) + ' ' + n(x0 + (x1 - x0) * .9) + ' ' + n(-hh * 1.05) + ' ' + n(x1) + ' ' + n(-h * (.5 + r() * .15));
    }
    d += 'V0Z';
    return D(lgU(i, c1, c2, -h, 0)) + '<path d="' + d + '" fill="url(#' + i + ')"/>';
  }
  function hills(W, h, c1, c2, seed){
    var r = rnd(seed), i = id('hl'), m = Math.max(2, Math.round(W / 520)), d = 'M0 0V' + n(-h * .5);
    for (var j = 0; j < m; j++) { var x0 = W * j / m, x1 = W * (j + 1) / m; d += 'C' + n(x0 + (x1 - x0) * .3) + ' ' + n(-h * (1 + r() * .2)) + ' ' + n(x0 + (x1 - x0) * .7) + ' ' + n(-h * (1 + r() * .15)) + ' ' + n(x1) + ' ' + n(-h * (.45 + r() * .2)); }
    return D(lgU(i, c1, c2, -h, 0)) + '<path d="' + d + 'V0Z" fill="url(#' + i + ')"/>';
  }
  function waves(W, h, c1, c2){
    var i = id('wv'), d = 'M0 0V' + n(-h * .6), m = Math.round(W / 90);
    for (var j = 0; j < m; j++) { var x = W * j / m, w = W / m; d += 'q' + n(w / 4) + ' ' + n(-h * .35) + ' ' + n(w / 2) + ' 0t' + n(w / 2) + ' 0'; }
    return D(lgU(i, c1, c2, -h, 0)) + '<path d="' + d + 'V0Z" fill="url(#' + i + ')"/>';
  }
  /* Lá có gân, gốc (0,0), mọc lên trên */
  function leaf(l, c, w){
    w = w || .32; var i = id('lf');
    return D(lgU(i, lt(c, .25), dk(c, .12), -l, 0, l * .2, -l * .2)) + '<path d="M0 0C' + n(l * w) + ' ' + n(-l * .25) + ' ' + n(l * w * .9) + ' ' + n(-l * .75) + ' 0 ' + n(-l) + 'C' + n(-l * w * .9) + ' ' + n(-l * .75) + ' ' + n(-l * w) + ' ' + n(-l * .25) + ' 0 0Z" fill="url(#' + i + ')"/><path d="M0 ' + n(-l * .04) + 'Q' + n(l * .03) + ' ' + n(-l * .5) + ' 0 ' + n(-l * .9) + '" stroke="' + lt(c, .45) + '" stroke-width="' + n(Math.max(1, l * .025)) + '" fill="none" opacity=".75"/>';
  }
  /* Hoa 5 cánh mềm (đào, hoa dại) */
  function flower(r, c, c2, ctr, petals){
    var i = id('fl'), k = petals || 5, s = D('<radialGradient id="' + i + '" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="' + n(r) + '"><stop offset=".15" stop-color="' + (c2 || lt(c, .55)) + '"/><stop offset="1" stop-color="' + c + '"/></radialGradient>');
    s += '<g fill="url(#' + i + ')">';
    for (var j = 0; j < k; j++) s += '<path transform="rotate(' + (j * 360 / k) + ')" d="M0 0C' + n(-r * .55) + ' ' + n(-r * .2) + ' ' + n(-r * .62) + ' ' + n(-r * .95) + ' ' + n(-r * .16) + ' ' + n(-r) + 'Q0 ' + n(-r * .86) + ' ' + n(r * .16) + ' ' + n(-r) + 'C' + n(r * .62) + ' ' + n(-r * .95) + ' ' + n(r * .55) + ' ' + n(-r * .2) + ' 0 0Z"/>';
    s += '</g>';
    for (j = 0; j < 7; j++) { var a = j * 51 * Math.PI / 180; s += dot(Math.cos(a) * r * .3, Math.sin(a) * r * .3, r * .055, ctr || dk(c, .35)); }
    return s + dot(0, 0, r * .16, ctr ? lt(ctr, .3) : '#ffe08a');
  }
  /* Hoa cúc nhiều cánh (Trung thu, hè) */
  function daisy(r, c, ctr){
    var i = id('ds'), s = D(lgU(i, lt(c, .35), c, -r, 0)) + '<g fill="url(#' + i + ')">';
    for (var j = 0; j < 14; j++) s += '<ellipse transform="rotate(' + n(j * 360 / 14) + ')" cx="0" cy="' + n(-r * .58) + '" rx="' + n(r * .17) + '" ry="' + n(r * .44) + '"/>';
    return s + '</g>' + dot(0, 0, r * .3, ctr || dk(c, .3)) + dot(-r * .08, -r * .08, r * .12, lt(ctr || dk(c, .3), .3));
  }
  function tulip(h, c){
    var i = id('tl'); return D(lgU(i, lt(c, .3), dk(c, .1), -h, -h * .62)) + '<path d="M0 0Q' + n(-h * .04) + ' ' + n(-h * .4) + ' 0 ' + n(-h * .62) + '" stroke="#5f9e58" stroke-width="' + n(h * .04) + '" fill="none"/>' + G(leaf(h * .45, '#6aa95f', .3), 0, -h * .08, 1, -28) +
      '<path d="M' + n(-h * .14) + ' ' + n(-h * .9) + 'L' + n(-h * .07) + ' ' + n(-h * .8) + 'L0 ' + n(-h * .94) + 'L' + n(h * .07) + ' ' + n(-h * .8) + 'L' + n(h * .14) + ' ' + n(-h * .9) + 'Q' + n(h * .17) + ' ' + n(-h * .62) + ' 0 ' + n(-h * .6) + 'Q' + n(-h * .17) + ' ' + n(-h * .62) + ' ' + n(-h * .14) + ' ' + n(-h * .9) + 'Z" fill="url(#' + i + ')"/>';
  }
  function rose(r, c){
    var i = id('ro'); return D(rgB(i, lt(c, .35), dk(c, .08))) + '<circle r="' + r + '" fill="url(#' + i + ')"/><path d="M' + n(-r * .55) + ' ' + n(-r * .1) + 'Q0 ' + n(-r * .85) + ' ' + n(r * .55) + ' ' + n(-r * .1) + 'M' + n(-r * .35) + ' ' + n(r * .15) + 'Q0 ' + n(-r * .45) + ' ' + n(r * .35) + ' ' + n(r * .15) + 'M' + n(-r * .7) + ' ' + n(r * .3) + 'Q0 ' + n(r * .9) + ' ' + n(r * .7) + ' ' + n(r * .3) + '" stroke="' + dk(c, .2) + '" stroke-width="' + n(r * .07) + '" fill="none" stroke-linecap="round" opacity=".6"/>';
  }
  function berry(r, c){ return dot(0, 0, r, c) + dot(-r * .3, -r * .3, r * .3, lt(c, .5), .8); }
  /* Cành lá cong có lá hai bên, gốc (0,0) đi lên */
  function sprig(l, c, nl, curve){
    var cv = curve || .2, s = '<path d="M0 0Q' + n(l * cv) + ' ' + n(-l * .5) + ' 0 ' + n(-l) + '" stroke="' + dk(c, .15) + '" stroke-width="' + n(l * .02 + 1) + '" fill="none" stroke-linecap="round"/>';
    nl = nl || 6;
    for (var j = 1; j <= nl; j++) { var t = j / (nl + 1), x = 2 * (1 - t) * t * l * cv, y = -l * t; s += G(leaf(l * .26 * (1 - t * .4), c, .36), x, y, 1, (j % 2 ? 1 : -1) * 52); }
    return s + G(leaf(l * .2, c, .36), 0, -l, 1, 0);
  }
  /* Cành hoa: thân nâu cong + hoa + nụ */
  function blossom(l, ang, fc, fc2, seed, kind){
    var r = rnd(seed || 3), s = '', fl = '', bc = '#6b4430';
    var a = (ang - 90) * Math.PI / 180, ex = Math.cos(a) * l, ey = Math.sin(a) * l, px = -Math.sin(a), py = Math.cos(a), cx = ex / 2 + px * l * .15, cy = ey / 2 + py * l * .15;
    function pt(t, x1, y1, x2, y2, x0, y0){ x0 = x0 || 0; y0 = y0 || 0; var u = 1 - t; return [u * u * x0 + 2 * u * t * x1 + t * t * x2, u * u * y0 + 2 * u * t * y1 + t * t * y2]; }
    s += '<path d="M0 0Q' + n(cx) + ' ' + n(cy) + ' ' + n(ex) + ' ' + n(ey) + '" stroke="' + bc + '" stroke-width="' + n(l * .035 + 2) + '" fill="none" stroke-linecap="round"/>';
    [.35, .62, .82].forEach(function(t, j){
      var p = pt(t, cx, cy, ex, ey), b = a + (j % 2 ? 1 : -1) * .7, L = l * (.38 - j * .07), qx = p[0] + Math.cos(b) * L, qy = p[1] + Math.sin(b) * L;
      s += '<path d="M' + n(p[0]) + ' ' + n(p[1]) + 'Q' + n((p[0] + qx) / 2 + px * L * .1) + ' ' + n((p[1] + qy) / 2 + py * L * .1) + ' ' + n(qx) + ' ' + n(qy) + '" stroke="' + bc + '" stroke-width="' + n(l * .02 + 1.5) + '" fill="none" stroke-linecap="round"/>';
      fl += G(kind === 'mai' ? flower(l * .085, fc, fc2, '#c96a10') : flower(l * .1, fc, fc2), qx, qy, 1, r() * 70);
      var m = pt(.5, (p[0] + qx) / 2, (p[1] + qy) / 2, qx, qy, p[0], p[1]);
      fl += G(flower(l * .06, fc, fc2), m[0] + px * 8, m[1] + py * 8, 1, r() * 70);
    });
    [.15, .5, .72, .95].forEach(function(t, j){ var p = pt(t, cx, cy, ex, ey), o = (j % 2 ? 1 : -1) * l * .05; fl += j === 3 ? G(dot(0, 0, l * .03, dk(fc, .1)) + dot(0, -l * .02, l * .022, fc), p[0], p[1]) : G(flower(l * (.07 + r() * .03), fc, fc2, kind === 'mai' ? '#c96a10' : 0), p[0] + px * o, p[1] + py * o, 1, r() * 70); });
    [.28, .58].forEach(function(t, j){ var p = pt(t, cx, cy, ex, ey); fl += G(leaf(l * .1, '#7aa652', .3), p[0], p[1], 1, ang + (j % 2 ? 60 : -60)); });
    return s + fl;
  }
  function bird(c, wing){
    var i = id('bd'); return D(rgB(i, lt(c, .3), c, .4, .35)) + '<path d="M-22 4Q-10 -22 12 -14Q26 -10 30 -2L22 2Q16 16 -6 14Q-18 14 -30 8Z" fill="url(#' + i + ')"/><path d="M28 -6L40 -4L29 2Z" fill="#f2a33a"/>' + dot(16, -8, 2.4, '#2b1d18') + '<path d="M-6 -2Q4 -26 ' + (wing ? '14 -30' : '-14 -22') + 'Q6 -8 -6 -2Z" fill="' + dk(c, .15) + '"/><path d="M-24 6L-38 0L-34 10Z" fill="' + dk(c, .15) + '"/>' + dot(6, 6, 4, '#ff9aa2', .5);
  }
  function butterfly(c){ return '<g><ellipse cx="-11" cy="-7" rx="11" ry="9" fill="' + c + '" transform="rotate(-25 -11 -7)"/><ellipse cx="11" cy="-7" rx="11" ry="9" fill="' + c + '" transform="rotate(25 11 -7)"/><ellipse cx="-8" cy="7" rx="7" ry="6" fill="' + lt(c, .3) + '"/><ellipse cx="8" cy="7" rx="7" ry="6" fill="' + lt(c, .3) + '"/><rect x="-2" y="-12" width="4" height="24" rx="2" fill="#4a3329"/></g>'; }

  /* ================= ĐỒ VẬT ================= */
  function balloon(r, c){
    var i = id('bl'); return D(rgB(i, lt(c, .55), c, .35, .3)) + '<path d="M0 ' + n(r * 1.2) + 'C' + n(-r * .3) + ' ' + n(r * 2) + ' ' + n(r * .3) + ' ' + n(r * 2.6) + ' ' + n(-r * .1) + ' ' + n(r * 3.4) + '" stroke="#9b8a80" stroke-width="1.6" fill="none"/><ellipse rx="' + n(r) + '" ry="' + n(r * 1.18) + '" fill="url(#' + i + ')"/><path d="M' + n(-r * .14) + ' ' + n(r * 1.15) + 'L' + n(r * .14) + ' ' + n(r * 1.15) + 'L0 ' + n(r * 1.3) + 'Z" fill="' + dk(c, .1) + '"/><ellipse cx="' + n(-r * .38) + '" cy="' + n(-r * .45) + '" rx="' + n(r * .16) + '" ry="' + n(r * .28) + '" fill="#fff" opacity=".55" transform="rotate(25 ' + n(-r * .38) + ' ' + n(-r * .45) + ')"/>';
  }
  function balloons(r, cs){ return G(balloon(r * .9, cs[2] || cs[0]), -r * 1.3, r * .3, 1, -14) + G(balloon(r * .95, cs[1]), r * 1.25, r * .2, 1, 12) + G(balloon(r, cs[0]), 0, -r * .5); }
  function bunting(W, sag, cs, fh){
    fh = fh || 34; var s = '<path d="M0 0Q' + n(W / 2) + ' ' + n(sag * 2) + ' ' + n(W) + ' 0" stroke="#8d6e5c" stroke-width="2" fill="none"/>', m = Math.round(W / (fh * 1.25));
    for (var j = 1; j < m; j++) { var t = j / m, x = W * t, y = 2 * (1 - t) * t * sag * 2, c = cs[j % cs.length]; s += '<path d="M' + n(x - fh * .45) + ' ' + n(y - 1) + 'L' + n(x + fh * .45) + ' ' + n(y - 1) + 'L' + n(x) + ' ' + n(y + fh) + 'Z" fill="' + c + '"/><path d="M' + n(x - fh * .45) + ' ' + n(y - 1) + 'L' + n(x) + ' ' + n(y + fh) + 'L' + n(x - fh * .12) + ' ' + n(y - 1) + 'Z" fill="#fff" opacity=".18"/>'; }
    return s;
  }
  function gift(w, c, rib){
    var i = id('gf'), h = w * .8; return D(lgB(i, lt(c, .15), dk(c, .12))) + '<rect x="' + n(-w / 2) + '" y="' + n(-h) + '" width="' + n(w) + '" height="' + n(h) + '" rx="' + n(w * .06) + '" fill="url(#' + i + ')"/><rect x="' + n(-w * .56) + '" y="' + n(-h - w * .18) + '" width="' + n(w * 1.12) + '" height="' + n(w * .22) + '" rx="' + n(w * .06) + '" fill="' + lt(c, .1) + '"/><rect x="' + n(-w * .09) + '" y="' + n(-h - w * .18) + '" width="' + n(w * .18) + '" height="' + n(h + w * .18) + '" fill="' + rib + '"/><path d="M0 ' + n(-h - w * .18) + 'C' + n(-w * .45) + ' ' + n(-h - w * .55) + ' ' + n(-w * .5) + ' ' + n(-h - w * .1) + ' 0 ' + n(-h - w * .18) + 'C' + n(w * .5) + ' ' + n(-h - w * .1) + ' ' + n(w * .45) + ' ' + n(-h - w * .55) + ' 0 ' + n(-h - w * .18) + 'Z" fill="' + rib + '" stroke="' + dk(rib, .15) + '" stroke-width="1.5"/>';
  }
  /* Đèn lồng đỏ Tết treo, đỉnh (0,0) */
  function lantern(w, c, gold){
    gold = gold || '#f2c14e'; var i = id('ln'), h = w * 1.05; return D(rgB(i, lt(c, .35), dk(c, .1), .4, .4)) + '<line x1="0" y1="0" x2="0" y2="' + n(w * .25) + '" stroke="' + dk(gold, .2) + '" stroke-width="2"/><rect x="' + n(-w * .22) + '" y="' + n(w * .22) + '" width="' + n(w * .44) + '" height="' + n(w * .1) + '" rx="3" fill="' + gold + '"/><ellipse cx="0" cy="' + n(w * .32 + h / 2) + '" rx="' + n(w / 2) + '" ry="' + n(h / 2) + '" fill="url(#' + i + ')"/>' +
      '<path d="M0 ' + n(w * .32) + 'Q' + n(-w * .3) + ' ' + n(w * .32 + h / 2) + ' 0 ' + n(w * .32 + h) + 'M0 ' + n(w * .32) + 'Q' + n(w * .3) + ' ' + n(w * .32 + h / 2) + ' 0 ' + n(w * .32 + h) + 'M0 ' + n(w * .32) + 'V' + n(w * .32 + h) + '" stroke="' + dk(c, .25) + '" stroke-width="1.5" fill="none" opacity=".5"/><rect x="' + n(-w * .22) + '" y="' + n(w * .27 + h) + '" width="' + n(w * .44) + '" height="' + n(w * .1) + '" rx="3" fill="' + gold + '"/><path d="M' + n(-w * .1) + ' ' + n(w * .37 + h) + 'h' + n(w * .2) + 'l' + n(w * .05) + ' ' + n(w * .45) + 'h' + n(-w * .3) + 'Z" fill="' + c + '"/>';
  }
  /* Đèn ông sao (Trung thu), tâm (0,0) */
  function starLantern(r, c, c2){
    var i = id('sl'), p = []; for (var j = 0; j < 10; j++) { var a = (j * 36 - 90) * Math.PI / 180, rr = j % 2 ? r * .48 : r; p.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
    var s = D(rgB(i, lt(c, .6), c, .5, .45)) + '<polygon points="' + p.map(function(q){ return n(q[0]) + ',' + n(q[1]); }).join(' ') + '" fill="url(#' + i + ')" stroke="' + dk(c, .25) + '" stroke-width="' + n(r * .05) + '" stroke-linejoin="round"/>';
    for (j = 0; j < 10; j += 2) s += '<line x1="0" y1="0" x2="' + n(p[j][0]) + '" y2="' + n(p[j][1]) + '" stroke="' + dk(c, .2) + '" stroke-width="' + n(r * .03) + '" opacity=".5"/>';
    s += dot(0, 0, r * .14, c2 || '#ffe08a');
    [3, 7].forEach(function(j){ s += '<path d="M' + n(p[j][0]) + ' ' + n(p[j][1]) + 'q' + n(r * .05) + ' ' + n(r * .35) + ' ' + n(-r * .04) + ' ' + n(r * .6) + '" stroke="' + (c2 || '#ffe08a') + '" stroke-width="' + n(r * .1) + '" fill="none" stroke-linecap="round"/>'; });
    return s;
  }
  function moon(r, c, glow){
    var i = id('mn'), g = id('mg'); return D(rgB(i, lt(c, .45), c, .4, .38) + '<radialGradient id="' + g + '"><stop offset=".55" stop-color="' + (glow || c) + '" stop-opacity=".45"/><stop offset="1" stop-color="' + (glow || c) + '" stop-opacity="0"/></radialGradient>') + '<circle r="' + n(r * 1.55) + '" fill="url(#' + g + ')"/><circle r="' + r + '" fill="url(#' + i + ')"/>' +
      [[-.35, -.25, .16], [.3, -.38, .1], [.2, .3, .2], [-.3, .38, .09], [.52, .06, .08]].map(function(q){ return dot(q[0] * r, q[1] * r, q[2] * r, dk(c, .08), .35); }).join('');
  }
  function rabbit(c){
    c = c || '#ffffff'; var sh = '#e7e1ea', i = id('rb');
    return D(rgB(i, c, sh, .4, .3)) + '<ellipse cx="0" cy="-26" rx="30" ry="27" fill="url(#' + i + ')"/><ellipse cx="22" cy="-6" rx="10" ry="6" fill="' + sh + '"/><ellipse cx="-12" cy="-4" rx="12" ry="6" fill="' + c + '"/>' +
      '<ellipse cx="-12" cy="-92" rx="8" ry="26" fill="' + c + '" transform="rotate(-12 -12 -92)"/><ellipse cx="-12" cy="-90" rx="4" ry="18" fill="#ffc2cf" transform="rotate(-12 -12 -90)"/><ellipse cx="10" cy="-92" rx="8" ry="26" fill="' + c + '" transform="rotate(14 10 -92)"/><ellipse cx="10" cy="-90" rx="4" ry="18" fill="#ffc2cf" transform="rotate(14 10 -90)"/>' +
      '<circle cx="0" cy="-58" r="24" fill="url(#' + i + ')"/>' + dot(-8, -60, 3, '#3b2a2a') + dot(9, -60, 3, '#3b2a2a') + '<path d="M-2 -52l2 2 2-2" stroke="#d9707f" stroke-width="2" fill="none"/>' + dot(-15, -51, 4.5, '#ffb3c1', .6) + dot(15, -51, 4.5, '#ffb3c1', .6);
  }
  function mooncake(r, c){
    c = c || '#d9893a'; var i = id('mc'), s = D(rgB(i, lt(c, .3), dk(c, .1), .45, .4));
    var d = ''; for (var j = 0; j < 16; j++) { var a = j * 22.5 * Math.PI / 180; d += '<circle cx="' + n(Math.cos(a) * r * .92) + '" cy="' + n(Math.sin(a) * r * .92) + '" r="' + n(r * .16) + '"/>'; }
    return s + '<g fill="' + dk(c, .1) + '">' + d + '</g><circle r="' + n(r * .92) + '" fill="url(#' + i + ')"/><circle r="' + n(r * .62) + '" fill="none" stroke="' + dk(c, .22) + '" stroke-width="' + n(r * .05) + '"/>' + G(flower(r * .4, dk(c, .05), lt(c, .2), dk(c, .3)), 0, 0) ;
  }
  function teapot(w, c){
    var i = id('tp'); return D(rgB(i, lt(c, .3), dk(c, .15), .35, .35)) + '<path d="M' + n(w * .42) + ' ' + n(-w * .35) + 'Q' + n(w * .75) + ' ' + n(-w * .55) + ' ' + n(w * .78) + ' ' + n(-w * .7) + '" stroke="' + c + '" stroke-width="' + n(w * .1) + '" fill="none" stroke-linecap="round"/><path d="M' + n(-w * .45) + ' ' + n(-w * .45) + 'Q' + n(-w * .78) + ' ' + n(-w * .4) + ' ' + n(-w * .45) + ' ' + n(-w * .15) + '" stroke="' + dk(c, .1) + '" stroke-width="' + n(w * .07) + '" fill="none"/><ellipse cx="0" cy="' + n(-w * .3) + '" rx="' + n(w * .5) + '" ry="' + n(w * .32) + '" fill="url(#' + i + ')"/><ellipse cx="0" cy="' + n(-w * .6) + '" rx="' + n(w * .22) + '" ry="' + n(w * .07) + '" fill="' + dk(c, .1) + '"/>' + dot(0, -w * .7, w * .06, dk(c, .15));
  }
  function xtree(h, c, cs){
    var i = id('xt'), w = h * .62, s = D(lgU(i, lt(c, .15), dk(c, .15), -h, 0)) + '<rect x="' + n(-h * .05) + '" y="' + n(-h * .12) + '" width="' + n(h * .1) + '" height="' + n(h * .12) + '" fill="#7a4b2e"/>';
    [[0, .12, .58], [1, .38, .47], [2, .6, .34]].forEach(function(q){ var y = -h * q[1], hw = w * q[2] / .58 * .5, th = h * .38; s += '<path d="M' + n(-hw) + ' ' + n(y) + 'Q0 ' + n(y + th * .12) + ' ' + n(hw) + ' ' + n(y) + 'L' + n(hw * .18) + ' ' + n(y - th) + 'Q0 ' + n(y - th * 1.05) + ' ' + n(-hw * .18) + ' ' + n(y - th) + 'Z" fill="url(#' + i + ')"/><path d="M' + n(-hw * .9) + ' ' + n(y - 2) + 'Q0 ' + n(y + th * .1) + ' ' + n(hw * .9) + ' ' + n(y - 2) + '" stroke="#fff" stroke-width="' + n(h * .02) + '" fill="none" opacity=".65"/>'; });
    var o = [[-.16, -.2], [.18, -.26], [-.08, -.42], [.12, -.5], [-.18, -.55], [.02, -.66], [.08, -.33]];
    o.forEach(function(q, j){ s += dot(q[0] * h, q[1] * h, h * .032, cs[j % cs.length]) + dot(q[0] * h - h * .01, q[1] * h - h * .01, h * .01, '#fff', .7); });
    return s + G(star(h * .07, '#f6c445'), 0, -h * .99);
  }
  function snowman(h, scarf, hat){
    var i = id('sm'); return D(rgB(i, '#ffffff', '#d9e6f2', .4, .35)) + '<circle cx="0" cy="' + n(-h * .27) + '" r="' + n(h * .28) + '" fill="url(#' + i + ')"/><circle cx="0" cy="' + n(-h * .7) + '" r="' + n(h * .2) + '" fill="url(#' + i + ')"/>' +
      '<path d="M' + n(-h * .2) + ' ' + n(-h * .55) + 'Q0 ' + n(-h * .48) + ' ' + n(h * .2) + ' ' + n(-h * .55) + 'L' + n(h * .18) + ' ' + n(-h * .5) + 'Q0 ' + n(-h * .43) + ' ' + n(-h * .18) + ' ' + n(-h * .5) + 'Z" fill="' + scarf + '"/><path d="M' + n(h * .08) + ' ' + n(-h * .5) + 'l' + n(h * .02) + ' ' + n(h * .2) + 'l' + n(h * .08) + ' ' + n(-h * .02) + 'l' + n(-h * .04) + ' ' + n(-h * .2) + 'Z" fill="' + dk(scarf, .1) + '"/>' +
      dot(-h * .07, -h * .74, h * .022, '#2b1d18') + dot(h * .07, -h * .74, h * .022, '#2b1d18') + '<path d="M0 ' + n(-h * .69) + 'l' + n(h * .16) + ' ' + n(h * .03) + 'l' + n(-h * .16) + ' ' + n(h * .03) + 'Z" fill="#f08a3c"/>' + dot(-h * .12, -h * .66, h * .03, '#ff9aa2', .5) + dot(h * .12, -h * .66, h * .03, '#ff9aa2', .5) +
      dot(0, -h * .38, h * .022, '#2b1d18') + dot(0, -h * .28, h * .022, '#2b1d18') + '<path d="M' + n(-h * .26) + ' ' + n(-h * .4) + 'l' + n(-h * .2) + ' ' + n(-h * .14) + 'M' + n(-h * .4) + ' ' + n(-h * .5) + 'l' + n(-h * .05) + ' ' + n(-h * .06) + 'M' + n(h * .26) + ' ' + n(-h * .4) + 'l' + n(h * .2) + ' ' + n(-h * .12) + '" stroke="#7a4b2e" stroke-width="' + n(h * .02) + '" stroke-linecap="round"/>' +
      '<rect x="' + n(-h * .17) + '" y="' + n(-h * .92) + '" width="' + n(h * .34) + '" height="' + n(h * .05) + '" rx="3" fill="' + (hat || '#3a3a4a') + '"/><rect x="' + n(-h * .11) + '" y="' + n(-h * 1.08) + '" width="' + n(h * .22) + '" height="' + n(h * .17) + '" rx="3" fill="' + (hat || '#3a3a4a') + '"/><rect x="' + n(-h * .11) + '" y="' + n(-h * .97) + '" width="' + n(h * .22) + '" height="' + n(h * .035) + '" fill="' + scarf + '"/>';
  }
  function snowflake(r, c){ var s = '<g stroke="' + c + '" stroke-width="' + n(r * .14) + '" stroke-linecap="round">'; for (var j = 0; j < 6; j++) s += '<g transform="rotate(' + j * 60 + ')"><path d="M0 0V' + -r + 'M0 ' + n(-r * .55) + 'l' + n(-r * .25) + ' ' + n(-r * .2) + 'M0 ' + n(-r * .55) + 'l' + n(r * .25) + ' ' + n(-r * .2) + '"/></g>'; return s + '</g>'; }
  function firework(r, c, c2){
    var s = '', k = 16; for (var j = 0; j < k; j++) { var a = j * 2 * Math.PI / k, x1 = Math.cos(a) * r * .3, y1 = Math.sin(a) * r * .3, x2 = Math.cos(a) * r, y2 = Math.sin(a) * r; s += '<path d="M' + n(x1) + ' ' + n(y1) + 'L' + n(x2) + ' ' + n(y2) + '" stroke="' + (j % 2 ? c : c2) + '" stroke-width="' + n(r * .045) + '" stroke-linecap="round"/>' + dot(x2 * 1.1, y2 * 1.1, r * .04, j % 2 ? c2 : c); }
    for (j = 0; j < 8; j++) { var b = (j + .5) * 2 * Math.PI / 8; s += dot(Math.cos(b) * r * .62, Math.sin(b) * r * .62, r * .035, c2); }
    return s + dot(0, 0, r * .07, '#fff');
  }
  function clockF(r, c){ return '<circle r="' + n(r * 1.08) + '" fill="' + c + '"/><circle r="' + r + '" fill="#fffaf0"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function(j){ var a = j * 30 * Math.PI / 180; return dot(Math.sin(a) * r * .8, -Math.cos(a) * r * .8, r * (j % 3 ? .03 : .06), dk(c, .2)); }).join('') + '<path d="M0 0V' + n(-r * .62) + 'M0 0L' + n(-r * .1) + ' ' + n(-r * .45) + '" stroke="#3b2a2a" stroke-width="' + n(r * .07) + '" stroke-linecap="round"/>' + dot(0, 0, r * .07, c) + G(dot(-r * .7, -r * 1.02, r * .25, c) + dot(r * .7, -r * 1.02, r * .25, c), 0, 0); }
  function lixi(w, c, gold){ var h = w * 1.45; return '<rect x="' + n(-w / 2) + '" y="' + n(-h) + '" width="' + n(w) + '" height="' + n(h) + '" rx="' + n(w * .08) + '" fill="' + c + '"/><path d="M' + n(-w / 2) + ' ' + n(-h + w * .08) + 'L0 ' + n(-h + w * .5) + 'L' + n(w / 2) + ' ' + n(-h + w * .08) + '" fill="' + dk(c, .1) + '"/><circle cx="0" cy="' + n(-h * .42) + '" r="' + n(w * .2) + '" fill="none" stroke="' + gold + '" stroke-width="' + n(w * .04) + '"/>' + G(flower(w * .14, gold, lt(gold, .4), dk(gold, .3)), 0, -h * .42); }
  function banhchung(w){ var i = id('bc'); return D(lgB(i, '#7fb35a', '#4f8a3a')) + '<rect x="' + n(-w / 2) + '" y="' + n(-w * .7) + '" width="' + n(w) + '" height="' + n(w * .7) + '" rx="' + n(w * .06) + '" fill="url(#' + i + ')"/><path d="M' + n(-w / 2) + ' ' + n(-w * .7) + 'l' + n(w * .1) + ' ' + n(-w * .12) + 'h' + n(w * .8) + 'l' + n(w * .1) + ' ' + n(w * .12) + 'Z" fill="#9cc96f"/><path d="M' + n(-w * .2) + ' ' + n(-w * .82) + 'V0M' + n(w * .2) + ' ' + n(-w * .82) + 'V0M' + n(-w / 2) + ' ' + n(-w * .35) + 'H' + n(w / 2) + '" stroke="#e9d9a8" stroke-width="' + n(w * .035) + '"/>'; }
  /* Dê con (năm Đinh Mùi) */
  function goat(c, sc){
    c = c || '#fffaf2'; sc = sc || '#d6402f'; var i = id('gt');
    return D(rgB(i, c, '#ecdcc8', .4, .3)) + '<ellipse cx="0" cy="-30" rx="40" ry="26" fill="url(#' + i + ')"/><rect x="-28" y="-12" width="9" height="14" rx="4" fill="#cbb49c"/><rect x="18" y="-12" width="9" height="14" rx="4" fill="#cbb49c"/>' +
      '<path d="M-40 -42c-12-4-10-18 2-16" fill="' + c + '"/><g fill="' + c + '">' + [[-30, -50], [-12, -55], [6, -54], [24, -48]].map(function(q){ return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="11"/>'; }).join('') + '</g>' +
      '<path d="M8 -70q-18 -14 -2 -28q10 6 2 10" stroke="#c99a5b" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M36 -70q18 -14 2 -28q-10 6 -2 10" stroke="#c99a5b" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="22" cy="-60" rx="24" ry="22" fill="url(#' + i + ')"/><ellipse cx="-4" cy="-62" rx="11" ry="5" fill="#ecdcc8" transform="rotate(-25 -4 -62)"/><ellipse cx="48" cy="-62" rx="11" ry="5" fill="#ecdcc8" transform="rotate(25 48 -62)"/>' +
      dot(14, -62, 3, '#3b2a2a') + dot(30, -62, 3, '#3b2a2a') + dot(8, -52, 4.5, '#ffb3c1', .6) + dot(36, -52, 4.5, '#ffb3c1', .6) + '<path d="M18 -50q4 3 8 0" stroke="#a0625a" stroke-width="2" fill="none"/>' +
      '<path d="M4 -42q18 10 36 0l-2 6q-16 8 -32 0Z" fill="' + sc + '"/>' + dot(22, -34, 4, '#f2c14e');
  }
  function books(w, cs){ var s = '', y = 0; [[1, 0], [.9, 4], [.95, -3]].forEach(function(q, j){ var bw = w * q[0], h = w * .16; s += '<g transform="translate(' + q[1] + ' 0) rotate(' + (j === 2 ? -3 : 0) + ')"><rect x="' + n(-bw / 2) + '" y="' + n(y - h) + '" width="' + n(bw) + '" height="' + n(h) + '" rx="' + n(h * .2) + '" fill="' + cs[j % cs.length] + '"/><rect x="' + n(-bw / 2 + 4) + '" y="' + n(y - h * .72) + '" width="' + n(bw - 10) + '" height="' + n(h * .45) + '" fill="#fffaf0"/><rect x="' + n(-bw / 2) + '" y="' + n(y - h * .3) + '" width="' + n(bw * .08) + '" height="' + n(h * .3) + '" fill="' + dk(cs[j % cs.length], .15) + '"/></g>'; y -= h; }); return s; }
  function openBook(w, c){ return '<path d="M0 0Q' + n(-w * .25) + ' ' + n(-w * .12) + ' ' + n(-w / 2) + ' ' + n(-w * .04) + 'V' + n(-w * .5) + 'Q' + n(-w * .25) + ' ' + n(-w * .58) + ' 0 ' + n(-w * .46) + 'Q' + n(w * .25) + ' ' + n(-w * .58) + ' ' + n(w / 2) + ' ' + n(-w * .5) + 'V' + n(-w * .04) + 'Q' + n(w * .25) + ' ' + n(-w * .12) + ' 0 0Z" fill="' + c + '"/><path d="M0 ' + n(-w * .05) + 'Q' + n(-w * .23) + ' ' + n(-w * .16) + ' ' + n(-w * .45) + ' ' + n(-w * .1) + 'V' + n(-w * .5) + 'Q' + n(-w * .23) + ' ' + n(-w * .56) + ' 0 ' + n(-w * .46) + 'Q' + n(w * .23) + ' ' + n(-w * .56) + ' ' + n(w * .45) + ' ' + n(-w * .5) + 'V' + n(-w * .1) + 'Q' + n(w * .23) + ' ' + n(-w * .16) + ' 0 ' + n(-w * .05) + 'Z" fill="#fffdf6"/>' + [.18, .26, .34].map(function(t){ return '<path d="M' + n(-w * .38) + ' ' + n(-w * t - w * .05) + 'q' + n(w * .15) + ' ' + n(-w * .04) + ' ' + n(w * .3) + ' 0M' + n(w * .08) + ' ' + n(-w * t - w * .05) + 'q' + n(w * .15) + ' ' + n(-w * .04) + ' ' + n(w * .3) + ' 0" stroke="#d6cbb8" stroke-width="2" fill="none"/>'; }).join('') + '<path d="M0 ' + n(-w * .05) + 'V' + n(-w * .46) + '" stroke="#cbbca4" stroke-width="2"/>'; }
  function pencil(l, c){ var w = l * .14; return '<g><rect x="' + n(-w / 2) + '" y="' + n(-l) + '" width="' + n(w) + '" height="' + n(l * .78) + '" fill="' + c + '"/><rect x="' + n(-w / 6) + '" y="' + n(-l) + '" width="' + n(w / 3) + '" height="' + n(l * .78) + '" fill="#fff" opacity=".22"/><rect x="' + n(-w / 2) + '" y="' + n(-l - w * .5) + '" width="' + n(w) + '" height="' + n(w * .6) + '" rx="2" fill="#f2a1a8"/><rect x="' + n(-w / 2) + '" y="' + n(-l + w * .05) + '" width="' + n(w) + '" height="' + n(w * .25) + '" fill="#c9c9c9"/><path d="M' + n(-w / 2) + ' ' + n(-l * .22) + 'L0 0L' + n(w / 2) + ' ' + n(-l * .22) + 'Z" fill="#f3d2a2"/><path d="M' + n(-w * .16) + ' ' + n(-l * .07) + 'L0 0L' + n(w * .16) + ' ' + n(-l * .07) + 'Z" fill="#3b2a2a"/></g>'; }
  function apple(r, c){ var i = id('ap'); return D(rgB(i, lt(c, .35), dk(c, .1), .35, .35)) + '<path d="M0 ' + n(-r * .75) + 'C' + n(r * .5) + ' ' + n(-r * 1.1) + ' ' + n(r * 1.15) + ' ' + n(-r * .7) + ' ' + n(r) + ' ' + n(r * .1) + 'C' + n(r * .85) + ' ' + n(r * .8) + ' ' + n(r * .3) + ' ' + n(r * 1.05) + ' 0 ' + n(r * .85) + 'C' + n(-r * .3) + ' ' + n(r * 1.05) + ' ' + n(-r * .85) + ' ' + n(r * .8) + ' ' + n(-r) + ' ' + n(r * .1) + 'C' + n(-r * 1.15) + ' ' + n(-r * .7) + ' ' + n(-r * .5) + ' ' + n(-r * 1.1) + ' 0 ' + n(-r * .75) + 'Z" fill="url(#' + i + ')"/><path d="M0 ' + n(-r * .75) + 'q' + n(r * .05) + ' ' + n(-r * .35) + ' ' + n(r * .2) + ' ' + n(-r * .45) + '" stroke="#6b4430" stroke-width="' + n(r * .1) + '" fill="none" stroke-linecap="round"/>' + G(leaf(r * .55, '#6aa95f', .4), r * .12, -r * .95, 1, 60); }
  function backpack(w, c, c2){ var i = id('bp'); return D(lgB(i, lt(c, .12), dk(c, .12))) + '<path d="M' + n(-w * .28) + ' ' + n(-w * 1.08) + 'q' + n(w * .28) + ' ' + n(-w * .3) + ' ' + n(w * .56) + ' 0" stroke="' + dk(c, .2) + '" stroke-width="' + n(w * .07) + '" fill="none"/><rect x="' + n(-w / 2) + '" y="' + n(-w * 1.1) + '" width="' + n(w) + '" height="' + n(w * 1.1) + '" rx="' + n(w * .25) + '" fill="url(#' + i + ')"/><rect x="' + n(-w * .36) + '" y="' + n(-w * .5) + '" width="' + n(w * .72) + '" height="' + n(w * .38) + '" rx="' + n(w * .1) + '" fill="' + c2 + '"/><rect x="' + n(-w * .36) + '" y="' + n(-w * .5) + '" width="' + n(w * .72) + '" height="' + n(w * .1) + '" rx="' + n(w * .05) + '" fill="' + dk(c2, .1) + '"/>' + dot(0, -w * .3, w * .05, '#fff', .8); }
  function abc(w, c, t){ var i = id('ab'); var glyph = { A: 'M-.22 .28L0 -.28L.22 .28M-.12 .06H.12', B: 'M-.16 -.28V.28H.06Q.24 .28 .24 .12Q.24 0 .04 0Q.2 0 .2 -.14Q.2 -.28 .04 -.28Z', C: 'M.2 -.2Q.1 -.3 0 -.3Q-.24 -.3 -.24 0Q-.24 .3 0 .3Q.12 .3 .2 .2' }[t || 'A'];
    return D(lgB(i, lt(c, .2), dk(c, .08))) + '<rect x="' + n(-w / 2) + '" y="' + n(-w) + '" width="' + n(w) + '" height="' + n(w) + '" rx="' + n(w * .12) + '" fill="url(#' + i + ')"/><rect x="' + n(-w * .38) + '" y="' + n(-w * .88) + '" width="' + n(w * .76) + '" height="' + n(w * .76) + '" rx="' + n(w * .08) + '" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="' + n(w * .03) + '"/><path transform="translate(0 ' + n(-w / 2) + ') scale(' + n(w) + ')" d="' + glyph + '" fill="none" stroke="#fff" stroke-width=".08" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /* Tháp hồng Montessori */
  function pinkTower(w, c){ var s = '', y = 0; for (var j = 0; j < 6; j++) { var cw = w * (1 - j * .14); s += '<rect x="' + n(-cw / 2) + '" y="' + n(y - cw * .5) + '" width="' + n(cw) + '" height="' + n(cw * .5) + '" rx="' + n(cw * .05) + '" fill="' + mix(lt(c, .1), dk(c, .08), j / 6) + '"/><rect x="' + n(-cw / 2) + '" y="' + n(y - cw * .5) + '" width="' + n(cw) + '" height="' + n(cw * .1) + '" fill="#fff" opacity=".25"/>'; y -= cw * .5; } return s; }
  function bouquet(w, cs, wrap){
    var s = '', fl = [[-.24, -1.02, .22, 0], [.24, -1.04, .22, 1], [0, -1.2, .24, 2], [-.08, -.9, .2, 1], [.14, -.88, .18, 0]];
    s += [-.5, -.15, .2, .5].map(function(a, j){ return G(leaf(w * .55, '#6aa95f', .3), 0, -w * .55, 1, a * 60); }).join('');
    fl.forEach(function(q){ s += G(q[3] === 2 ? rose(w * q[2] * .75, cs[q[3] % cs.length]) : flower(w * q[2], cs[q[3] % cs.length]), q[0] * w, q[1] * w); });
    var i = id('bq'); s += D(lgB(i, lt(wrap, .2), dk(wrap, .1))) + '<path d="M' + n(-w * .45) + ' ' + n(-w * .82) + 'L' + n(-w * .06) + ' 0H' + n(w * .06) + 'L' + n(w * .45) + ' ' + n(-w * .82) + 'Q0 ' + n(-w * .66) + ' ' + n(-w * .45) + ' ' + n(-w * .82) + 'Z" fill="url(#' + i + ')"/><path d="M' + n(-w * .16) + ' ' + n(-w * .3) + 'q' + n(w * .16) + ' ' + n(w * .08) + ' ' + n(w * .32) + ' 0" stroke="' + cs[0] + '" stroke-width="' + n(w * .06) + '" fill="none"/>' + G(heart(w * .07, cs[0]), 0, -w * .26);
    return s;
  }
  function gradCap(w, c, gold){ return '<path d="M' + n(-w * .32) + ' ' + n(-w * .05) + 'V' + n(w * .16) + 'Q0 ' + n(w * .3) + ' ' + n(w * .32) + ' ' + n(w * .16) + 'V' + n(-w * .05) + 'Z" fill="' + dk(c, .15) + '"/><path d="M0 ' + n(-w * .32) + 'L' + n(w * .55) + ' ' + n(-w * .08) + 'L0 ' + n(w * .16) + 'L' + n(-w * .55) + ' ' + n(-w * .08) + 'Z" fill="' + c + '"/><path d="M0 ' + n(-w * .08) + 'L' + n(w * .4) + ' 0V' + n(w * .3) + '" stroke="' + (gold || '#f2c14e') + '" stroke-width="' + n(w * .03) + '" fill="none"/>' + dot(w * .4, w * .32, w * .05, gold || '#f2c14e') + dot(0, -w * .08, w * .04, gold || '#f2c14e'); }
  function diploma(w, c){ return '<rect x="' + n(-w / 2) + '" y="' + n(-w * .12) + '" width="' + n(w) + '" height="' + n(w * .24) + '" rx="' + n(w * .12) + '" fill="#fffaf0" stroke="#e5d6b8" stroke-width="2"/><ellipse cx="' + n(-w / 2) + '" cy="0" rx="' + n(w * .06) + '" ry="' + n(w * .12) + '" fill="#efe2c8"/><rect x="' + n(-w * .07) + '" y="' + n(-w * .13) + '" width="' + n(w * .14) + '" height="' + n(w * .26) + '" fill="' + c + '"/><path d="M0 ' + n(w * .1) + 'l' + n(-w * .1) + ' ' + n(w * .22) + 'M0 ' + n(w * .1) + 'l' + n(w * .1) + ' ' + n(w * .22) + '" stroke="' + c + '" stroke-width="' + n(w * .05) + '"/>'; }
  function sun(r, c, face){
    var i = id('sn'), s = D(rgB(i, lt(c, .4), c, .45, .4)) + '<g fill="' + lt(c, .15) + '">';
    for (var j = 0; j < 12; j++) s += '<path transform="rotate(' + j * 30 + ')" d="M' + n(-r * .16) + ' ' + n(-r * 1.08) + 'Q0 ' + n(-r * 1.55) + ' ' + n(r * .16) + ' ' + n(-r * 1.08) + 'Z"/>';
    s += '</g><circle r="' + r + '" fill="url(#' + i + ')"/>';
    if (face) s += dot(-r * .3, -r * .1, r * .08, '#6b3a1e') + dot(r * .3, -r * .1, r * .08, '#6b3a1e') + '<path d="M' + n(-r * .25) + ' ' + n(r * .2) + 'Q0 ' + n(r * .45) + ' ' + n(r * .25) + ' ' + n(r * .2) + '" stroke="#6b3a1e" stroke-width="' + n(r * .07) + '" fill="none" stroke-linecap="round"/>' + dot(-r * .5, r * .18, r * .12, '#ff8a7a', .45) + dot(r * .5, r * .18, r * .12, '#ff8a7a', .45);
    return s;
  }
  function beachBall(r, cs){ return '<circle r="' + r + '" fill="#fff"/><path d="M0 ' + -r + 'Q' + n(-r * .9) + ' 0 0 ' + r + 'Q' + n(-r * .4) + ' 0 0 ' + -r + 'Z" fill="' + cs[0] + '"/><path d="M0 ' + -r + 'Q' + n(r * .9) + ' 0 0 ' + r + 'Q' + n(r * .4) + ' 0 0 ' + -r + 'Z" fill="' + cs[1] + '"/><path d="M' + -r + ' 0Q0 ' + n(r * .5) + ' ' + r + ' 0" stroke="' + cs[2] + '" stroke-width="' + n(r * .2) + '" fill="none"/><circle r="' + r + '" fill="none" stroke="#000" stroke-opacity=".06" stroke-width="2"/>' + dot(-r * .4, -r * .45, r * .14, '#fff', .6); }
  function iceCream(h, c){ return '<path d="M' + n(-h * .2) + ' ' + n(-h * .55) + 'L0 0L' + n(h * .2) + ' ' + n(-h * .55) + 'Z" fill="#e9b26a"/><path d="M' + n(-h * .13) + ' ' + n(-h * .45) + 'l' + n(h * .22) + ' ' + n(h * .12) + 'M' + n(-h * .08) + ' ' + n(-h * .3) + 'l' + n(h * .15) + ' ' + n(h * .08) + 'M' + n(h * .13) + ' ' + n(-h * .45) + 'l' + n(-h * .22) + ' ' + n(h * .12) + '" stroke="#c98d47" stroke-width="2"/>' + dot(0, -h * .62, h * .2, c) + dot(-h * .12, -h * .55, h * .1, c) + dot(h * .12, -h * .55, h * .1, c) + dot(0, -h * .86, h * .05, '#d6402f') + dot(-h * .06, -h * .68, h * .06, '#fff', .35); }
  function palm(l, c){ var s = ''; [-70, -35, 0, 35, 70, 105, -105].forEach(function(a, j){ s += G(leaf(l * (j > 4 ? .7 : 1), c, .22), 0, 0, 1, a); }); return s + dot(0, 0, l * .06, dk(c, .3)); }
  function floatRing(r, c){ return '<circle r="' + r + '" fill="none" stroke="' + c + '" stroke-width="' + n(r * .55) + '"/>' + [0, 90, 180, 270].map(function(a){ return '<path transform="rotate(' + a + ')" d="M' + n(r * .73) + ' -' + n(r * .2) + 'A' + n(r) + ' ' + n(r) + ' 0 0 1 ' + n(r * .73) + ' ' + n(r * .2) + '" stroke="#fff" stroke-width="' + n(r * .55) + '" fill="none"/>'; }).join('') + '<circle r="' + n(r * .98) + '" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="' + n(r * .1) + '" stroke-dasharray="' + n(r * .8) + ' ' + n(r * 2) + '"/>'; }
  function house(w, roof, wall){
    var i = id('hs'), h = w * .6; return D(lgB(i, lt(wall, .1), dk(wall, .06))) + '<rect x="' + n(-w * .42) + '" y="' + n(-h) + '" width="' + n(w * .84) + '" height="' + n(h) + '" rx="' + n(w * .03) + '" fill="url(#' + i + ')"/><path d="M' + n(-w * .52) + ' ' + n(-h + 4) + 'L0 ' + n(-h - w * .36) + 'L' + n(w * .52) + ' ' + n(-h + 4) + 'Z" fill="' + roof + '" stroke="' + dk(roof, .12) + '" stroke-width="' + n(w * .02) + '" stroke-linejoin="round"/>' +
      '<circle cx="0" cy="' + n(-h - w * .12) + '" r="' + n(w * .07) + '" fill="#fffaf0" stroke="' + dk(roof, .15) + '" stroke-width="3"/><rect x="' + n(-w * .08) + '" y="' + n(-h * .48) + '" width="' + n(w * .16) + '" height="' + n(h * .48) + '" rx="' + n(w * .08) + '" fill="' + dk(roof, .1) + '"/>' +
      [-.28, .28].map(function(x){ return '<rect x="' + n(x * w - w * .08) + '" y="' + n(-h * .7) + '" width="' + n(w * .16) + '" height="' + n(w * .14) + '" rx="' + n(w * .02) + '" fill="#bfe3f0" stroke="#fff" stroke-width="3"/>'; }).join('') +
      '<path d="M' + n(w * .3) + ' ' + n(-h - w * .16) + 'V' + n(-h - w * .44) + '" stroke="#7a5a48" stroke-width="3"/><path d="M' + n(w * .3) + ' ' + n(-h - w * .44) + 'l' + n(w * .14) + ' ' + n(w * .05) + 'l' + n(-w * .14) + ' ' + n(w * .05) + 'Z" fill="' + roof + '"/>';
  }
  function tag(w, c, txtC){ var h = w * .6; return '<path d="M' + n(-w / 2) + ' ' + n(-h / 2) + 'H' + n(w * .25) + 'L' + n(w / 2) + ' 0L' + n(w * .25) + ' ' + n(h / 2) + 'H' + n(-w / 2) + 'Z" fill="' + c + '"/>' + dot(w * .27, 0, w * .05, '#fff') + '<path d="M' + n(-w * .3) + ' ' + n(h * .22) + 'L' + n(w * .02) + ' ' + n(-h * .22) + '" stroke="' + (txtC || '#fff') + '" stroke-width="' + n(w * .05) + '" stroke-linecap="round"/>' + dot(-w * .27, -h * .14, w * .055, txtC || '#fff') + dot(-w * .01, h * .14, w * .055, txtC || '#fff'); }
  function board(w, c){ var h = w * .62; return '<rect x="' + n(-w / 2) + '" y="' + n(-h) + '" width="' + n(w) + '" height="' + n(h) + '" rx="' + n(w * .04) + '" fill="#c99a6b"/><rect x="' + n(-w * .45) + '" y="' + n(-h + w * .05) + '" width="' + n(w * .9) + '" height="' + n(h - w * .1) + '" rx="' + n(w * .02) + '" fill="' + c + '"/><path d="M' + n(-w * .34) + ' ' + n(-h * .7) + 'q' + n(w * .06) + ' ' + n(-w * .08) + ' ' + n(w * .1) + ' 0t' + n(w * .1) + ' 0M' + n(-w * .34) + ' ' + n(-h * .48) + 'h' + n(w * .4) + 'M' + n(-w * .34) + ' ' + n(-h * .32) + 'h' + n(w * .28) + '" stroke="#fff" stroke-opacity=".85" stroke-width="' + n(w * .02) + '" fill="none" stroke-linecap="round"/>' + G(star(w * .06, '#ffe08a'), w * .25, -h * .6) + G(heart(w * .05, '#ffb3c1'), w * .27, -h * .32) + '<path d="M' + n(-w * .35) + ' 0l' + n(-w * .05) + ' ' + n(w * .4) + 'M' + n(w * .35) + ' 0l' + n(w * .05) + ' ' + n(w * .4) + '" stroke="#a87a50" stroke-width="' + n(w * .03) + '"/>'; }
  function kite(w, c, c2){ return '<path d="M0 ' + n(-w * .7) + 'L' + n(w * .4) + ' 0L0 ' + n(w * .5) + 'L' + n(-w * .4) + ' 0Z" fill="' + c + '"/><path d="M0 ' + n(-w * .7) + 'L' + n(w * .4) + ' 0L0 0Z" fill="' + c2 + '"/><path d="M0 ' + n(w * .5) + 'L' + n(-w * .4) + ' 0L0 0Z" fill="' + c2 + '"/><path d="M0 ' + n(w * .5) + 'q' + n(-w * .3) + ' ' + n(w * .4) + ' 0 ' + n(w * .7) + 't0 ' + n(w * .6) + '" stroke="#8d6e5c" stroke-width="2" fill="none"/>' + [.75, 1.05, 1.4].map(function(t, j){ return G('<path d="M-8 -5L0 0L-8 5ZM8 -5L0 0L8 5Z" fill="' + (j % 2 ? c : c2) + '"/>', j % 2 ? -w * .1 : w * .08, w * t); }).join(''); }
  function rainbow(r, cs){ var s = '', bw = r * .13; cs.forEach(function(c, j){ s += '<path d="M' + n(-(r - j * bw)) + ' 0A' + n(r - j * bw) + ' ' + n(r - j * bw) + ' 0 0 1 ' + n(r - j * bw) + ' 0" stroke="' + c + '" stroke-width="' + n(bw) + '" fill="none"/>'; }); return s; }
  function paint(w){ return '<path d="M' + n(-w / 2) + ' 0C' + n(-w / 2) + ' ' + n(-w * .6) + ' ' + n(w * .4) + ' ' + n(-w * .7) + ' ' + n(w / 2) + ' ' + n(-w * .25) + 'C' + n(w * .55) + ' ' + n(-w * .05) + ' ' + n(w * .2) + ' ' + n(-w * .1) + ' ' + n(w * .2) + ' ' + n(w * .05) + 'C' + n(w * .2) + ' ' + n(w * .2) + ' ' + n(-w * .5) + ' ' + n(w * .25) + ' ' + n(-w / 2) + ' 0Z" fill="#f3dcb4"/>' + [['#e8483b', -.28, -.2], ['#ffc93c', -.05, -.36], ['#46b7d9', .22, -.32], ['#7bd389', -.3, .02]].map(function(q){ return dot(q[1] * w, q[2] * w, w * .085, q[0]); }).join('') + '<rect x="' + n(w * .1) + '" y="' + n(-w * .9) + '" width="' + n(w * .05) + '" height="' + n(w * .7) + '" rx="2" fill="#c98d47" transform="rotate(30)"/>'; }
  function wateringCan(w, c){ return '<path d="M' + n(w * .3) + ' ' + n(-w * .4) + 'L' + n(w * .62) + ' ' + n(-w * .72) + '" stroke="' + c + '" stroke-width="' + n(w * .1) + '" stroke-linecap="round"/><rect x="' + n(-w * .35) + '" y="' + n(-w * .6) + '" width="' + n(w * .7) + '" height="' + n(w * .6) + '" rx="' + n(w * .12) + '" fill="' + c + '"/><path d="M' + n(-w * .35) + ' ' + n(-w * .45) + 'q' + n(-w * .25) + ' ' + n(w * .15) + ' 0 ' + n(w * .35) + '" stroke="' + dk(c, .12) + '" stroke-width="' + n(w * .07) + '" fill="none"/>' + [0, 1, 2].map(function(j){ return dot(w * (.72 + j * .06), -w * (.58 - j * .12), w * .03, '#7cc7e8'); }).join(''); }
  function confetti(W, H, cs, cnt, seed, avoid){
    var r = rnd(seed), s = '';
    for (var j = 0; j < cnt; j++) {
      var x = r() * W, y = r() * H, c = cs[j % cs.length], t = r();
      if (avoid && x > avoid[0] && x < avoid[0] + avoid[2] && y > avoid[1] && y < avoid[1] + avoid[3]) continue;
      s += t < .4 ? '<rect x="' + n(x) + '" y="' + n(y) + '" width="10" height="5" rx="2" fill="' + c + '" transform="rotate(' + n(r() * 180) + ' ' + n(x) + ' ' + n(y) + ')"/>' : t < .7 ? dot(x, y, 3.5, c) : '<path d="M' + n(x) + ' ' + n(y) + 'q6 -8 12 0t12 0" stroke="' + c + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    }
    return s;
  }

  /* ================= NHÂN VẬT ================= */
  var SKIN = '#ffdcc4', SKIN2 = '#f5c2a2';
  /* Bé (hoặc cô giáo khi o.adult): gốc ở chân, cao ~185 (bé) / ~300 (cô)
     o: {g:'g'|'b', pose:'wave'|'up'|'hold'|'cheer'|'down'|'hug', c, c2, hair, hat, R(item tay phải), L(item tay trái), F (vật trước ngực), ao:'dai'|'gown'} */
  function kid(o){
    o = o || {}; var ad = !!o.adult, L = ad ? 92 : 30, B = ad ? 104 : 58, R = ad ? 33 : 44, c = o.c || '#4ab1bb', c2 = o.c2 || '#3d5a80', hair = o.hair || '#3b2619';
    var hip = -(L + 4), sh = hip - B + 6, hc = sh - R + (ad ? -2 : 4), ig = id('kd'), ib = id('kb'), s = '';
    s += D(rgB(ig, '#fff0e4', SKIN, .45, .4) + lgU(ib, lt(c, .12), dk(c, .12), sh, hip + 8));
    s += '<ellipse cx="0" cy="2" rx="' + (ad ? 40 : 40) + '" ry="7" fill="#3b2a2a" opacity=".12"/>';
    /* tóc sau (dài) */
    if (o.g === 'g' || ad) s += ad ? '<path d="M' + -R * 1.05 + ' ' + n(hc) + 'Q' + n(-R * 1.25) + ' ' + n(sh + 40) + ' ' + n(-R * .7) + ' ' + n(sh + 46) + 'H' + n(R * .7) + 'Q' + n(R * 1.25) + ' ' + n(sh + 40) + ' ' + n(R * 1.05) + ' ' + n(hc) + 'Z" fill="' + hair + '"/>' : '';
    /* chân */
    var legC = o.ao === 'dai' ? '#fffaf0' : SKIN;
    s += '<rect x="' + (ad ? -15 : -16) + '" y="' + n(hip - 4) + '" width="13" height="' + n(L + 2) + '" rx="6" fill="' + legC + '"/><rect x="' + (ad ? 2 : 3) + '" y="' + n(hip - 4) + '" width="13" height="' + n(L + 2) + '" rx="6" fill="' + legC + '"/>';
    s += '<ellipse cx="-10" cy="-3" rx="11" ry="6" fill="' + (o.shoe || '#6b4430') + '"/><ellipse cx="10" cy="-3" rx="11" ry="6" fill="' + (o.shoe || '#6b4430') + '"/>';
    /* tay: vị trí bàn tay theo dáng */
    var P = { wave: [[-26, sh + 34], [58, sh - 50]], up: [[-50, hc - R * 1.15], [50, hc - R * 1.15]], hold: [[-26, sh + 34], [36, sh + 22]], cheer: [[-58, sh - 26], [58, sh - 26]], down: [[-26, sh + 36], [26, sh + 36]], hug: [[-12, sh + 26], [12, sh + 26]], side: [[-26, sh + 34], [46, sh + 6]] }[o.pose || 'down'];
    if (ad) P = { wave: [[-24, sh + 52], [42, sh - 40]], hold: [[-24, sh + 54], [30, sh + 40]], down: [[-22, sh + 56], [22, sh + 56]], hug: [[-12, sh + 40], [12, sh + 40]], side: [[-22, sh + 56], [44, sh + 18]] }[o.pose || 'down'] || [[-22, sh + 56], [22, sh + 56]];
    function arm(sx, h){ var ex = (sx + h[0]) / 2 + (h[0] > 0 ? 8 : -8), ey = (sh + 8 + h[1]) / 2 + 4; return '<path d="M' + sx + ' ' + n(sh + 8) + 'Q' + n(ex) + ' ' + n(ey) + ' ' + n(h[0]) + ' ' + n(h[1]) + '" stroke="' + (o.sleeve || c) + '" stroke-width="' + (ad ? 12 : 13) + '" stroke-linecap="round" fill="none"/><circle cx="' + n(h[0]) + '" cy="' + n(h[1]) + '" r="' + (ad ? 6.5 : 7.5) + '" fill="' + SKIN + '"/>'; }
    var upArms = o.pose === 'up' || o.pose === 'wave' || o.pose === 'cheer';
    var armsBack = upArms ? arm(-18, P[0]) + arm(18, P[1]) : '';
    if (o.pose === 'wave') armsBack = arm(18, P[1]);
    s += armsBack;
    /* thân */
    var hw = ad ? 21 : 22, hem = ad ? (o.ao === 'dai' ? 30 : 36) : (o.g === 'g' ? 38 : 27);
    if (o.ao === 'dai') {
      var bot = ad ? -L * .35 : hip + 22;
      s += '<path d="M' + -hw + ' ' + n(sh + 2) + 'Q' + n(-hw - 6) + ' ' + n(hip) + ' ' + n(-hem) + ' ' + n(bot) + 'H' + hem + 'Q' + n(hw + 6) + ' ' + n(hip) + ' ' + hw + ' ' + n(sh + 2) + 'Q0 ' + n(sh - 6) + ' ' + -hw + ' ' + n(sh + 2) + 'Z" fill="url(#' + ib + ')"/><path d="M0 ' + n(hip + 2) + 'V' + n(bot) + '" stroke="' + dk(c, .2) + '" stroke-width="2" opacity=".5"/>' + '<path d="M-7 ' + n(sh - 1) + 'h14v7h-14z" fill="' + dk(c, .1) + '"/>' + [0, 1, 2].map(function(j){ return G(flower(5, o.c2 || '#f2c14e', '#fff6d0', '#c98d2e'), (j - 1) * 11, sh + 22 + (j % 2) * 10); }).join('');
    } else if (o.g === 'g' && !ad) {
      s += '<path d="M' + -hw + ' ' + n(sh + 2) + 'Q' + n(-hw - 6) + ' ' + n(hip - 14) + ' ' + -hem + ' ' + n(hip + 6) + 'Q0 ' + n(hip + 14) + ' ' + hem + ' ' + n(hip + 6) + 'Q' + n(hw + 6) + ' ' + n(hip - 14) + ' ' + hw + ' ' + n(sh + 2) + 'Q0 ' + n(sh - 6) + ' ' + -hw + ' ' + n(sh + 2) + 'Z" fill="url(#' + ib + ')"/><path d="M' + -hem * .8 + ' ' + n(hip + 2) + 'Q0 ' + n(hip + 9) + ' ' + hem * .8 + ' ' + n(hip + 2) + '" stroke="#fff" stroke-width="2.5" fill="none" opacity=".6" stroke-dasharray="1 6" stroke-linecap="round"/><path d="M-12 ' + n(sh) + 'Q0 ' + n(sh + 12) + ' 12 ' + n(sh) + 'Q0 ' + n(sh + 5) + ' -12 ' + n(sh) + 'Z" fill="#fff"/>';
    } else {
      s += '<rect x="' + -hem + '" y="' + n(hip - 18) + '" width="' + hem * 2 + '" height="' + (ad ? 30 : 22) + '" rx="8" fill="' + c2 + '"/>';
      s += '<path d="M' + -hw + ' ' + n(sh + 2) + 'Q' + n(-hw - 5) + ' ' + n(hip - 18) + ' ' + -hem + ' ' + n(hip - 10) + 'H' + hem + 'Q' + n(hw + 5) + ' ' + n(hip - 18) + ' ' + hw + ' ' + n(sh + 2) + 'Q0 ' + n(sh - 6) + ' ' + -hw + ' ' + n(sh + 2) + 'Z" fill="url(#' + ib + ')"/><path d="M-10 ' + n(sh) + 'L0 ' + n(sh + 10) + 'L10 ' + n(sh) + '" stroke="#fff" stroke-width="4" fill="none" stroke-linejoin="round"/>';
    }
    if (o.ao === 'gown') s += '<path d="M' + (-hw - 2) + ' ' + n(sh + 2) + 'Q' + n(-hw - 8) + ' ' + n(hip) + ' ' + (-hem - 4) + ' ' + n(hip + 12) + 'H' + (hem + 4) + 'Q' + n(hw + 8) + ' ' + n(hip) + ' ' + (hw + 2) + ' ' + n(sh + 2) + 'Q0 ' + n(sh - 6) + ' ' + (-hw - 2) + ' ' + n(sh + 2) + 'Z" fill="' + c + '"/><path d="M-9 ' + n(sh) + 'L0 ' + n(sh + 26) + 'L9 ' + n(sh) + '" fill="' + (o.c2 || '#f2c14e') + '"/>';
    if (o.pack) s += '<path d="M-' + (hw - 4) + ' ' + n(sh + 4) + 'Q-' + (hw - 2) + ' ' + n(sh + 26) + ' -' + (hw - 6) + ' ' + n(hip - 6) + 'M' + (hw - 4) + ' ' + n(sh + 4) + 'Q' + (hw - 2) + ' ' + n(sh + 26) + ' ' + (hw - 6) + ' ' + n(hip - 6) + '" stroke="' + o.pack + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    if (o.F) s += G(o.F, 0, sh + 30);
    if (!upArms) s += arm(-18, P[0]) + arm(18, P[1]);
    else if (o.pose === 'wave') s += arm(-18, P[0]);
    /* đầu */
    s += '<rect x="-6" y="' + n(sh - 8) + '" width="12" height="12" fill="' + SKIN2 + '"/>';
    s += '<circle cx="' + -R + '" cy="' + n(hc + 4) + '" r="' + R * .18 + '" fill="' + SKIN2 + '"/><circle cx="' + R + '" cy="' + n(hc + 4) + '" r="' + R * .18 + '" fill="' + SKIN2 + '"/>';
    if (o.g === 'g' && !ad && o.hairStyle !== 'buns') s += '<ellipse cx="' + n(-R * 1.02) + '" cy="' + n(hc + R * .35) + '" rx="' + n(R * .26) + '" ry="' + n(R * .42) + '" fill="' + hair + '" transform="rotate(14 ' + n(-R * 1.02) + ' ' + n(hc + R * .35) + ')"/><ellipse cx="' + n(R * 1.02) + '" cy="' + n(hc + R * .35) + '" rx="' + n(R * .26) + '" ry="' + n(R * .42) + '" fill="' + hair + '" transform="rotate(-14 ' + n(R * 1.02) + ' ' + n(hc + R * .35) + ')"/>' + dot(-R * .92, hc + R * .02, R * .1, o.c2 || '#ff8fa3') + dot(R * .92, hc + R * .02, R * .1, o.c2 || '#ff8fa3');
    if (o.g === 'g' && !ad && o.hairStyle === 'buns') s += dot(-R * .78, hc - R * .78, R * .32, hair) + dot(R * .78, hc - R * .78, R * .32, hair);
    s += '<ellipse cx="0" cy="' + n(hc) + '" rx="' + R + '" ry="' + n(R * .96) + '" fill="url(#' + ig + ')"/>';
    /* tóc trước */
    if (o.g === 'b' && !ad) s += '<path d="M' + n(-R * 1.02) + ' ' + n(hc + R * .05) + 'C' + n(-R * 1.1) + ' ' + n(hc - R * 1.25) + ' ' + n(R * 1.1) + ' ' + n(hc - R * 1.25) + ' ' + n(R * 1.02) + ' ' + n(hc + R * .05) + 'C' + n(R * .9) + ' ' + n(hc - R * .4) + ' ' + n(R * .5) + ' ' + n(hc - R * .45) + ' ' + n(R * .3) + ' ' + n(hc - R * .5) + 'Q' + n(R * .05) + ' ' + n(hc - R * .25) + ' ' + n(-R * .2) + ' ' + n(hc - R * .48) + 'Q' + n(-R * .55) + ' ' + n(hc - R * .3) + ' ' + n(-R * 1.02) + ' ' + n(hc + R * .05) + 'Z" fill="' + hair + '"/><path d="M' + n(-R * .1) + ' ' + n(hc - R * .98) + 'q' + n(R * .1) + ' ' + n(-R * .3) + ' ' + n(R * .3) + ' ' + n(-R * .2) + '" stroke="' + hair + '" stroke-width="' + n(R * .12) + '" fill="none" stroke-linecap="round"/>';
    else s += '<path d="M' + n(-R * 1.03) + ' ' + n(hc + R * (ad ? .3 : .15)) + 'C' + n(-R * 1.12) + ' ' + n(hc - R * 1.28) + ' ' + n(R * 1.12) + ' ' + n(hc - R * 1.28) + ' ' + n(R * 1.03) + ' ' + n(hc + R * (ad ? .3 : .15)) + 'C' + n(R * .95) + ' ' + n(hc - R * .35) + ' ' + n(R * .55) + ' ' + n(hc - R * .55) + ' ' + n(R * .1) + ' ' + n(hc - R * .55) + 'Q' + n(-R * .3) + ' ' + n(hc - R * .2) + ' ' + n(-R * .7) + ' ' + n(hc - R * .32) + 'Q' + n(-R * .95) + ' ' + n(hc - R * .2) + ' ' + n(-R * 1.03) + ' ' + n(hc + R * (ad ? .3 : .15)) + 'Z" fill="' + hair + '"/>' + (ad ? '' : '<path d="M' + n(-R * .55) + ' ' + n(hc - R * .78) + 'q' + n(R * .3) + ' ' + n(-R * .12) + ' ' + n(R * .5) + ' ' + n(-R * .02) + '" stroke="#fff" stroke-opacity=".25" stroke-width="' + n(R * .08) + '" fill="none" stroke-linecap="round"/>');
    if (ad) s += dot(R * .7, hc - R * .7, R * .3, hair);
    /* mặt */
    var ey = hc + R * .12, ex = R * .36;
    s += '<ellipse cx="' + -ex + '" cy="' + n(ey) + '" rx="' + n(R * .1) + '" ry="' + n(R * .13) + '" fill="#2b1d18"/><ellipse cx="' + ex + '" cy="' + n(ey) + '" rx="' + n(R * .1) + '" ry="' + n(R * .13) + '" fill="#2b1d18"/>' + dot(-ex + R * .035, ey - R * .05, R * .04, '#fff') + dot(ex + R * .035, ey - R * .05, R * .04, '#fff');
    s += '<ellipse cx="' + n(-R * .6) + '" cy="' + n(ey + R * .3) + '" rx="' + n(R * .17) + '" ry="' + n(R * .1) + '" fill="#ff8f9b" opacity=".5"/><ellipse cx="' + n(R * .6) + '" cy="' + n(ey + R * .3) + '" rx="' + n(R * .17) + '" ry="' + n(R * .1) + '" fill="#ff8f9b" opacity=".5"/>';
    s += o.open ? '<path d="M' + n(-R * .16) + ' ' + n(ey + R * .3) + 'Q0 ' + n(ey + R * .6) + ' ' + n(R * .16) + ' ' + n(ey + R * .3) + 'Z" fill="#c4453d"/><path d="M' + n(-R * .08) + ' ' + n(ey + R * .45) + 'q' + n(R * .08) + ' ' + n(-R * .06) + ' ' + n(R * .16) + ' 0" fill="#ff8f8f"/>' : '<path d="M' + n(-R * .14) + ' ' + n(ey + R * .32) + 'Q0 ' + n(ey + R * .48) + ' ' + n(R * .14) + ' ' + n(ey + R * .32) + '" stroke="#9a4436" stroke-width="' + n(R * .06) + '" fill="none" stroke-linecap="round"/>';
    /* mũ */
    var top = hc - R * .95;
    if (o.hat === 'santa') s += '<path d="M' + n(-R * .95) + ' ' + n(top + R * .3) + 'Q' + n(-R * .5) + ' ' + n(top - R * 1.1) + ' ' + n(R * .5) + ' ' + n(top - R * .7) + 'Q' + n(R * 1.1) + ' ' + n(top - R * .4) + ' ' + n(R * 1.15) + ' ' + n(top + R * .1) + 'Q' + n(R) + ' ' + n(top - R * .2) + ' ' + n(R * .95) + ' ' + n(top + R * .3) + 'Z" fill="#d8343f"/><rect x="' + n(-R * 1.05) + '" y="' + n(top + R * .12) + '" width="' + n(R * 2.1) + '" height="' + n(R * .32) + '" rx="' + n(R * .16) + '" fill="#fff"/>' + dot(R * 1.15, top + R * .15, R * .2, '#fff');
    if (o.hat === 'party') s += '<path d="M' + n(-R * .4) + ' ' + n(top + R * .12) + 'L' + n(R * .1) + ' ' + n(top - R * 1.05) + 'L' + n(R * .5) + ' ' + n(top + R * .1) + 'Z" fill="' + (o.hatC || '#ffcf4d') + '"/><path d="M' + n(-R * .2) + ' ' + n(top - R * .35) + 'L' + n(R * .38) + ' ' + n(top - R * .3) + 'M' + n(-R * .05) + ' ' + n(top - R * .7) + 'L' + n(R * .25) + ' ' + n(top - R * .68) + '" stroke="#fff" stroke-width="' + n(R * .1) + '" opacity=".7"/>' + dot(R * .1, top - R * 1.08, R * .14, '#ff6f91');
    if (o.hat === 'grad') s += G(gradCap(R * 1.9, o.hatC || '#2a2f4a', '#f2c14e'), 0, top + R * .05);
    if (o.hat === 'straw') s += '<ellipse cx="0" cy="' + n(top + R * .2) + '" rx="' + n(R * 1.45) + '" ry="' + n(R * .3) + '" fill="#f1cf86"/><path d="M' + n(-R * .7) + ' ' + n(top + R * .2) + 'Q' + n(-R * .7) + ' ' + n(top - R * .55) + ' 0 ' + n(top - R * .55) + 'Q' + n(R * .7) + ' ' + n(top - R * .55) + ' ' + n(R * .7) + ' ' + n(top + R * .2) + 'Z" fill="#f6d896"/><rect x="' + n(-R * .7) + '" y="' + n(top - R * .02) + '" width="' + n(R * 1.4) + '" height="' + n(R * .16) + '" fill="' + (o.hatC || '#ff7a6b') + '"/>';
    if (o.hat === 'khan') s += '<path d="M' + n(-R * 1.0) + ' ' + n(top + R * .32) + 'Q0 ' + n(top - R * .6) + ' ' + n(R * 1.0) + ' ' + n(top + R * .32) + 'Q0 ' + n(top - R * .05) + ' ' + n(-R * 1.0) + ' ' + n(top + R * .32) + 'Z" fill="' + (o.hatC || '#d6402f') + '"/>';
    if (o.hat === 'bow') s += G('<path d="M0 0L-16 -10Q-20 0 -16 10Z M0 0L16 -10Q20 0 16 10Z" fill="' + (o.hatC || '#ff6f91') + '"/>' + dot(0, 0, 5, dk(o.hatC || '#ff6f91', .1)), R * .55, top + R * .15, 1, -15);
    if (o.hat === 'beanie') s += '<path d="M' + n(-R * 1.02) + ' ' + n(top + R * .4) + 'Q' + n(-R) + ' ' + n(top - R * .7) + ' 0 ' + n(top - R * .7) + 'Q' + n(R) + ' ' + n(top - R * .7) + ' ' + n(R * 1.02) + ' ' + n(top + R * .4) + 'Z" fill="' + (o.hatC || '#4ab1bb') + '"/><rect x="' + n(-R * 1.06) + '" y="' + n(top + R * .2) + '" width="' + n(R * 2.12) + '" height="' + n(R * .28) + '" rx="' + n(R * .14) + '" fill="' + lt(o.hatC || '#4ab1bb', .4) + '"/>' + dot(0, top - R * .74, R * .2, '#fff');
    if (upArms) [0, 1].forEach(function(j){ if (o.pose === 'wave' && !j) return; s += '<circle cx="' + n(P[j][0]) + '" cy="' + n(P[j][1]) + '" r="' + (ad ? 6.5 : 7.5) + '" fill="' + SKIN + '"/>'; });
    /* đồ trên tay */
    if (o.R) s += G(o.R, P[1][0], P[1][1]);
    if (o.L) s += G(o.L, P[0][0], P[0][1]);
    var out = s;
    return o.flip ? FX(out) : out;
  }
  function stick(len, item){ return '<path d="M0 0Q' + n(len * .25) + ' ' + n(-len * .5) + ' ' + n(len * .1) + ' ' + n(-len) + '" stroke="#8a5a3c" stroke-width="3.5" fill="none" stroke-linecap="round"/>' + G(item, len * .1, -len); }

  window.BNPRIM = { G: G, FX: FX, mix: mix, lt: lt, dk: dk, id: id, D: D, lgU: lgU, lgB: lgB, rgB: rgB, rnd: rnd, n: n, star: star, sparkle: sparkle, heart: heart, dot: dot,
    cloud: cloud, cloudLine: cloudLine, bank: bank, hills: hills, waves: waves, leaf: leaf, flower: flower, daisy: daisy, tulip: tulip, rose: rose, berry: berry, sprig: sprig, blossom: blossom, bird: bird, butterfly: butterfly,
    balloon: balloon, balloons: balloons, bunting: bunting, gift: gift, lantern: lantern, starLantern: starLantern, moon: moon, rabbit: rabbit, mooncake: mooncake, teapot: teapot, xtree: xtree, snowman: snowman, snowflake: snowflake,
    firework: firework, clockF: clockF, lixi: lixi, banhchung: banhchung, goat: goat, books: books, openBook: openBook, pencil: pencil, apple: apple, backpack: backpack, abc: abc, pinkTower: pinkTower, bouquet: bouquet,
    gradCap: gradCap, diploma: diploma, sun: sun, beachBall: beachBall, iceCream: iceCream, palm: palm, floatRing: floatRing, house: house, tag: tag, board: board, kite: kite, rainbow: rainbow, paint: paint, wateringCan: wateringCan,
    confetti: confetti, kid: kid, stick: stick };
})();

/* ================= CHỦ ĐỀ + BỐ CỤC ================= */
(function(){
  var B = window.BNPRIM, G = B.G, FX = B.FX, lt = B.lt, dk = B.dk, mix = B.mix, dot = B.dot, n = B.n;
  function kid(p, o){ return B.kid(o); }
  /* Mỗi chủ đề: ground (nền đất), fall (rắc), sky()->[trái, phải], L/R (cụm hai bên, gốc giữa đáy, ~400×420), hero (cụm chính ~560×470), top (treo góc trên trái), flora (khung viền), mini (2 vật nhỏ) */
  var T = {};
  T['khai-giang'] = { ground: 'grass', fall: 'dot', flora: 'floral',
    sky: function(p){ return [B.sun(46, p.a2, 1), G(B.cloud(150, '#fff', lt(p.a1, .85)), 0, 30)]; },
    top: function(p){ return G(B.bunting(420, 36, [p.a1, p.a2, p.a3, p.a4]), -10, 0); },
    L: function(p){ return G(B.books(120, [p.a1, p.a3, p.a2]), -120, 0) + G(B.pencil(140, p.a2), -175, -10, 1, -12) + G(B.pencil(120, p.a3), -150, -8, 1, 8) + B.kid({ g: 'b', pose: 'wave', c: p.a1, c2: dk(p.a1, .35), pack: p.a3 }) + G(B.backpack(62, p.a3, p.a2), 70, 0) + G(B.abc(58, p.a2, 'A'), 130, 0) + G(B.abc(48, p.a1, 'B'), 128, -58, 1, 8); },
    R: function(p){ return G(B.house(220, p.a3, '#fffaf0'), 40, -6, .9) + G(B.kid({ g: 'g', pose: 'hold', c: p.a3, c2: p.a2, R: B.apple(18, '#e8483b') }), -100, 4) + G(B.abc(52, p.a1, 'C'), 150, 0); },
    hero: function(p){ return G(B.house(300, p.a3, '#fffaf0'), 0, -30) + G(B.abc(56, p.a1, 'A'), -210, 0) + G(B.abc(50, p.a2, 'B'), -160, 0) + G(B.abc(46, p.a3, 'C'), -186, -50, 1, -6) + G(B.books(110, [p.a1, p.a3, p.a2]), 220, 0) + G(B.kid({ g: 'b', pose: 'wave', c: p.a1, c2: dk(p.a1, .35), pack: p.a2 }), -80, 10) + G(B.kid({ g: 'g', pose: 'hold', c: p.a2, c2: p.a3, R: B.apple(18, '#e8483b') }), 80, 10); },
    mini: function(p){ return [B.books(90, [p.a1, p.a3, p.a2]), B.backpack(60, p.a3, p.a2)]; } };
  T['trung-thu'] = { ground: 'cloud', fall: 'star', flora: 'daisy',
    sky: function(p){ return [B.moon(84, p.moon || '#ffd23f') + G(B.rabbit(), 30, 70, .45) + G(B.cloudLine(120, lt(p.a2, .1)), 70, 70, 1, 0, .8), '<path d="M-110 -120Q0 -60 110 -120" stroke="#8a5a3c" stroke-width="2.5" fill="none"/>' + G(B.lantern(40, p.a3, p.a1), -60, -98) + G(B.lantern(46, p.a4 || p.a3, p.a1), 0, -90) + G(B.lantern(40, p.a3, p.a1), 60, -98)]; },
    L: function(p){ return G(B.daisy(22, p.a1), -150, -40) + G(B.daisy(16, p.a1), -110, -18) + G(B.rabbit(), -120, 0, .9) + B.kid({ g: 'b', pose: 'hold', c: p.a3, c2: dk(p.a3, .4), R: B.stick(80, B.starLantern(36, p.a1)) }) + G(B.mooncake(34, p.cake), 110, -14); },
    R: function(p){ return G(B.teapot(90, p.pot || '#c98d5b'), -70, -10) + G(B.mooncake(60, p.cake), 70, -30) + G(B.mooncake(36, p.cake), 150, -10) + G(B.daisy(22, p.a1), 0, -16) + G(B.rabbit(), 175, -60, .8) + G(B.kid({ g: 'g', pose: 'up', c: p.a4 || p.a3, c2: p.a1, hairStyle: 'buns', R: '' }), -160, 0, .9); },
    hero: function(p){ return G(B.mooncake(54, p.cake), 210, -6) + G(B.teapot(80, p.pot || '#c98d5b'), 120, 0) + G(B.rabbit(), -230, 0, .9) + G(B.kid({ g: 'g', pose: 'hold', c: p.a4 || p.a3, c2: p.a1, hairStyle: 'buns', R: B.stick(70, B.lantern(40, p.a3, p.a1)) }), -110, 8) + G(B.kid({ g: 'b', pose: 'hold', c: p.a3, c2: dk(p.a3, .4), R: B.stick(80, B.starLantern(40, p.a1)) }), 20, 14) + G(B.daisy(20, p.a1), 280, -4) + G(B.daisy(16, p.a1), -280, -2); },
    mini: function(p){ return [B.starLantern(38, p.a1), B.mooncake(36, p.cake)]; } };
  T['20-11'] = { ground: 'hill', fall: 'petal', flora: 'floral',
    sky: function(p){ return [G(B.bird(p.a3), 0, 0, 1.4), G(B.butterfly(p.a1), 0, 0, 1.2)]; },
    top: function(p){ return G(B.blossom(240, 130, p.a1, lt(p.a1, .7), 4), 0, 0); },
    L: function(p){ return G(B.tulip(150, p.a1), -150, 0) + G(B.tulip(120, p.a2), -110, 0) + G(B.tulip(135, p.a3), -185, 0) + B.kid({ g: 'g', pose: 'hug', c: p.a1, c2: p.a2, F: G(B.bouquet(70, [p.a2, p.a1, p.a3], p.a3), 0, 30) }) + G(B.gift(60, p.a3, p.a2), 105, 0); },
    R: function(p){ return G(B.openBook(150, p.a1), -40, -6) + G(B.bouquet(110, [p.a1, p.a2, p.a3], lt(p.a3, .3)), 90, 0, 1, 10) + G(B.kid({ g: 'b', pose: 'wave', c: p.a3, c2: dk(p.a3, .4) }), -150, 4, .95) + G(B.heart(14, p.a1), 40, -170) + G(B.heart(10, p.a2), 70, -200); },
    hero: function(p){ return G(B.kid({ adult: 1, g: 'g', pose: 'hug', c: p.a1, c2: p.a2, ao: 'dai', F: '' }), 0, 0) + G(B.kid({ g: 'g', pose: 'up', c: p.a2, c2: p.a1, R: G(B.bouquet(60, [p.a1, p.a3, p.a2], p.a3), -40, 20, 1, -20) }), -120, 10) + G(B.kid({ g: 'b', pose: 'hold', c: p.a3, c2: dk(p.a3, .4), R: G(B.tulip(90, p.a1), 0, 30) }), 130, 10) + G(B.tulip(130, p.a1), -240, 0) + G(B.tulip(110, p.a2), -210, 0) + G(B.tulip(120, p.a3), 240, 0) + G(B.heart(16, p.a1), -60, -330) + G(B.heart(11, p.a2), 70, -350); },
    mini: function(p){ return [B.bouquet(80, [p.a1, p.a2, p.a3], p.a3), B.openBook(110, p.a1)]; } };
  T['giang-sinh'] = { ground: 'snow', fall: 'snow', flora: 'pine', back: 'pines',
    sky: function(p){ return [G(B.snowflake(30, '#fff'), 0, 0, 1, 0, .8), G(B.star(24, '#ffe08a'), 0, 0)]; },
    top: function(p){ return G('<path d="M0 0Q120 50 260 10" stroke="' + dk(p.xg, .1) + '" stroke-width="10" fill="none" stroke-linecap="round"/>' + [30, 80, 130, 180, 230].map(function(x, j){ return G(B.dot(0, 0, 9, [p.xr, '#f6c445', '#ffffff'][j % 3]), x, 22 + Math.sin(j) * 10); }).join(''), 0, 0); },
    L: function(p){ return G(B.xtree(300, p.xg, [p.xr, '#f6c445', '#ffffff', lt(p.xr, .4)]), -40, 0) + G(B.gift(64, p.xr, '#f6c445'), 80, 0) + G(B.gift(48, '#f6c445', p.xr), 130, 0) + G(B.gift(54, p.xg, '#ffffff'), -150, 0); },
    R: function(p){ return G(B.snowman(240, p.xr), 60, 0) + G(B.kid({ g: 'g', pose: 'wave', c: p.xr, c2: '#fff', hat: 'santa' }), -110, 6) + G(B.gift(46, p.xg, '#ffffff'), -20, 0); },
    hero: function(p){ return G(B.xtree(330, p.xg, [p.xr, '#f6c445', '#ffffff']), -170, -4) + G(B.snowman(250, p.xr), 190, 0) + G(B.kid({ g: 'b', pose: 'cheer', c: p.xr, c2: dk(p.xr, .4), hat: 'santa', open: 1 }), 20, 10) + G(B.gift(60, '#f6c445', p.xr), -60, 4) + G(B.gift(46, p.xr, '#ffffff'), 80, 6); },
    mini: function(p){ return [B.gift(56, p.xr, '#f6c445'), B.xtree(120, p.xg, [p.xr, '#f6c445'])]; } };
  T['tet-duong-lich'] = { ground: 'cloud', fall: 'confetti', flora: 'floral',
    sky: function(p){ return [B.firework(70, p.a1, p.a2), B.firework(56, p.a3, p.a1)]; },
    top: function(p){ return G(B.firework(56, p.a2, p.a1), 120, 90) + G(B.firework(36, p.a3, p.a2), 260, 50); },
    L: function(p){ return G(B.balloons(34, [p.a1, p.a2, p.a3]), -130, -250) + B.kid({ g: 'g', pose: 'cheer', c: p.a2, c2: p.a1, hat: 'party', hatC: p.a1, open: 1 }) + G(B.gift(56, p.a3, p.a1), 110, 0) + G(B.gift(44, p.a1, p.a2), -110, 0); },
    R: function(p){ return G(B.clockF(56, p.a3), -20, -150) + G(B.kid({ g: 'b', pose: 'wave', c: p.a1, c2: dk(p.a1, .4), hat: 'party', hatC: p.a3 }), 110, 6) + G(B.gift(60, p.a2, p.a3), -60, 0) + G(B.balloon(30, p.a2), -140, -180); },
    hero: function(p){ return G(B.clockF(70, p.a3), 0, -330) + G(B.balloons(34, [p.a1, p.a2, p.a3]), -210, -230) + G(B.balloons(30, [p.a3, p.a1, p.a2]), 220, -220) + G(B.kid({ g: 'g', pose: 'cheer', c: p.a2, c2: p.a1, hat: 'party', hatC: p.a1, open: 1 }), -90, 10) + G(B.kid({ g: 'b', pose: 'cheer', c: p.a1, c2: dk(p.a1, .4), hat: 'party', hatC: p.a3, open: 1 }), 90, 10) + G(B.gift(56, p.a3, p.a1), -230, 0) + G(B.gift(46, p.a1, p.a2), 230, 0); },
    mini: function(p){ return [B.clockF(40, p.a3), B.balloons(24, [p.a1, p.a2, p.a3])]; } };
  T['tet-nguyen-dan'] = { ground: 'cloud', fall: 'petal', flora: 'peach',
    sky: function(p){ return [G(B.cloudLine(130, lt(p.a1, .3)), 0, 0), G(B.cloudLine(110, lt(p.a1, .3)), 0, 0)]; },
    top: function(p){ return G(B.blossom(300, 125, p.a1, lt(p.a1, .75), 5), -10, -10) + G('<line x1="0" y1="0" x2="0" y2="70" stroke="#8a5a3c" stroke-width="2"/>' + G(B.lantern(48, p.a3, '#f2c14e'), 0, 70), 220, -20); },
    L: function(p){ return G(B.blossom(260, -18, p.a4, lt(p.a4, .7), 8, 'mai'), -140, -40) + G('<path d="M-46 0h92l-12 -60h-68z" fill="' + dk(p.a3, .1) + '"/><rect x="-52" y="-70" width="104" height="14" rx="6" fill="' + p.a3 + '"/>', -140, 0) + B.kid({ g: 'g', pose: 'hug', c: p.a3, c2: '#f2c14e', ao: 'dai', hat: 'khan', hatC: p.a3, F: G(B.lixi(26, p.a3, '#f2c14e'), 0, 18) }) + G(B.banhchung(70), 110, 0); },
    R: function(p){ return G(B.goat('#fffaf2', p.a3), 30, 0, 1.3) + G(B.kid({ g: 'b', pose: 'hold', c: p.a2, c2: '#f2c14e', ao: 'dai', R: B.lixi(24, p.a3, '#f2c14e') }), -110, 6) + G(B.banhchung(56), 150, 0); },
    hero: function(p){ return G(B.blossom(330, -20, p.a1, lt(p.a1, .75), 6), 250, -20) + G(B.goat('#fffaf2', p.a3), 140, 0, 1.4) + G(B.kid({ g: 'g', pose: 'hug', c: p.a3, c2: '#f2c14e', ao: 'dai', hat: 'khan', hatC: p.a3, F: G(B.lixi(26, p.a3, '#f2c14e'), 0, 18) }), -120, 10) + G(B.kid({ g: 'b', pose: 'wave', c: p.a2, c2: '#f2c14e', ao: 'dai' }), 0, 12) + G(B.banhchung(70), 270, 0) + G(B.banhchung(54), -250, 0); },
    mini: function(p){ return [B.lixi(40, p.a3, '#f2c14e'), B.banhchung(70)]; } };
  T['8-3'] = { ground: 'hill', fall: 'petal', flora: 'floral',
    sky: function(p){ return [G(B.butterfly(p.a1), 0, 0, 1.3), G(B.heart(18, p.a1), 0, 0)]; },
    top: function(p){ return G(B.blossom(260, 130, p.a2, lt(p.a2, .7), 9), 0, 0); },
    L: function(p){ return G(B.rose(30, p.a1), -150, -130) + G(B.sprig(200, p.leaf), -150, 0, 1, -8) + G(B.tulip(160, p.a1), -100, 0) + G(B.tulip(130, p.a2), -70, 0) + B.kid({ g: 'g', pose: 'up', c: p.a2, c2: p.a1, hairStyle: 'buns', R: G(B.heart(26, p.a1), -50, -10) }) + G(B.gift(62, p.a1, p.a2), 110, 0); },
    R: function(p){ return G(B.bouquet(150, [p.a1, p.a2, p.a3], lt(p.a3, .4)), 20, 0, 1, -6) + G(B.tulip(140, p.a3), 130, 0) + G(B.tulip(115, p.a1), 160, 0) + G(B.gift(52, p.a3, p.a1), -120, 0) + G(B.heart(16, p.a1), -60, -200) + G(B.heart(12, p.a2), 110, -220); },
    hero: function(p){ return G(B.kid({ adult: 1, g: 'g', pose: 'hug', c: p.a1, c2: p.a2, ao: 'dai', F: G(B.bouquet(70, [p.a2, p.a3, p.a1], '#fff'), 0, 10) }), 40, 0) + G(B.kid({ g: 'g', pose: 'up', c: p.a2, c2: p.a1, hairStyle: 'buns', R: G(B.heart(24, p.a1), -50, -10) }), -100, 10) + G(B.tulip(150, p.a1), -230, 0) + G(B.tulip(120, p.a2), -200, 0) + G(B.tulip(130, p.a3), 200, 0) + G(B.gift(56, p.a3, p.a1), 170, 4) + G(B.heart(16, p.a1), 40, -350) + G(B.heart(10, p.a2), 100, -330); },
    mini: function(p){ return [B.bouquet(80, [p.a1, p.a2, p.a3], p.a3), B.gift(50, p.a1, p.a2)]; } };
  T['1-6'] = { ground: 'grass', fall: 'confetti', flora: 'floral',
    sky: function(p){ return [B.rainbow(90, [p.a1, p.a2, p.a4 || p.a3, p.a3]) + G(B.cloud(90, '#fff', '#eaf2f7'), -80, 4) + G(B.cloud(80, '#fff', '#eaf2f7'), 80, 4), B.sun(42, p.a2, 1)]; },
    top: function(p){ return G(B.bunting(420, 40, [p.a1, p.a2, p.a3, p.a4 || p.a1]), -10, 0); },
    L: function(p){ return G(B.balloons(36, [p.a1, p.a2, p.a3]), -60, -300) + G(B.kid({ g: 'g', pose: 'cheer', c: p.a1, c2: p.a2, hairStyle: 'buns', open: 1 }), -60, 4) + G(B.kid({ g: 'b', pose: 'wave', c: p.a3, c2: dk(p.a3, .4) }), 80, 6, .92) + G(B.beachBall(26, [p.a1, p.a3, p.a2]), 160, -24); },
    R: function(p){ return G(B.kite(70, p.a1, p.a2), 40, -300, 1, 12) + G(B.kid({ g: 'b', pose: 'hold', c: p.a2, c2: dk(p.a3, .3), R: '<path d="M0 0L60 -200" stroke="#8d6e5c" stroke-width="1.5"/>' }), 0, 6) + G(B.gift(56, p.a3, p.a1), 120, 0) + G(B.gift(44, p.a1, p.a2), -110, 0); },
    hero: function(p){ return G(B.rainbow(250, [p.a1, p.a2, p.a4 || p.a3, p.a3]), 0, -60, 1, 0, .85) + G(B.balloons(34, [p.a1, p.a2, p.a3]), -230, -260) + G(B.kite(60, p.a1, p.a2), 240, -330, 1, 12) + G(B.kid({ g: 'g', pose: 'cheer', c: p.a1, c2: p.a2, hairStyle: 'buns', open: 1 }), -100, 10) + G(B.kid({ g: 'b', pose: 'cheer', c: p.a3, c2: dk(p.a3, .4), open: 1 }), 30, 14) + G(B.kid({ g: 'g', pose: 'wave', c: p.a2, c2: p.a1 }), 160, 10, .95) + G(B.gift(50, p.a3, p.a1), -230, 0); },
    mini: function(p){ return [B.balloons(26, [p.a1, p.a2, p.a3]), B.kite(50, p.a1, p.a2)]; } };
  T['ra-truong'] = { ground: 'hill', fall: 'star', flora: 'floral',
    sky: function(p){ return [G(B.gradCap(80, p.cap, '#f2c14e'), 0, 0, 1, -18), G(B.gradCap(64, p.cap, '#f2c14e'), 0, 0, 1, 16)]; },
    top: function(p){ return G(B.gradCap(70, p.cap, '#f2c14e'), 140, 80, 1, -15) + G(B.star(14, p.a2), 240, 60) + G(B.sparkle(12, p.a2), 70, 150); },
    L: function(p){ return G(B.books(120, [p.a1, p.a3, p.a2]), -140, 0) + G(B.kid({ g: 'b', pose: 'wave', c: p.cap, c2: p.a2, ao: 'gown', hat: 'grad', hatC: p.cap, R: '' }), 0, 6) + G(B.diploma(80, p.a3), 100, -40, 1, -20) + G(B.gradCap(50, p.cap, '#f2c14e'), -140, -180, 1, -10); },
    R: function(p){ return G(B.kid({ g: 'g', pose: 'up', c: p.cap, c2: p.a2, ao: 'gown', hat: 'grad', hatC: p.cap, hairStyle: 'buns', R: G(B.diploma(70, p.a3), -40, -6, 1, -10) }), -30, 6) + G(B.balloons(30, [p.a1, p.a2, p.a3]), 120, -220) + G(B.books(90, [p.a3, p.a2, p.a1]), 130, 0); },
    hero: function(p){ return G(B.gradCap(60, p.cap, '#f2c14e'), -150, -360, 1, -20) + G(B.gradCap(50, p.cap, '#f2c14e'), 120, -380, 1, 20) + G(B.sparkle(14, p.a2), 0, -400) + G(B.kid({ g: 'g', pose: 'cheer', c: p.cap, c2: p.a2, ao: 'gown', hat: 'grad', hatC: p.cap, open: 1 }), -130, 10) + G(B.kid({ g: 'b', pose: 'up', c: p.cap, c2: p.a2, ao: 'gown', hat: 'grad', hatC: p.cap, R: G(B.diploma(60, p.a3), -40, -6, 1, -10) }), 0, 14) + G(B.kid({ g: 'g', pose: 'wave', c: p.cap, c2: p.a2, ao: 'gown', hat: 'grad', hatC: p.cap, hairStyle: 'buns' }), 130, 10) + G(B.books(100, [p.a1, p.a3, p.a2]), -250, 0) + G(B.balloons(28, [p.a1, p.a2, p.a3]), 250, -220); },
    mini: function(p){ return [B.gradCap(70, p.cap, '#f2c14e'), B.diploma(80, p.a3)]; } };
  T['chao-he'] = { ground: 'sand', fall: 'dot', flora: 'palm',
    sky: function(p){ return [B.sun(50, p.a1, 1), G(B.bird(p.a3), 0, 0, 1.3) + G(B.bird(p.a3), 40, 26, 1)]; },
    top: function(p){ return G(B.palm(170, p.leaf), 10, 10, 1, 140); },
    L: function(p){ return G(B.palm(140, p.leaf), -150, -250) + '<path d="M-150 -250Q-170 -120 -140 0" stroke="#a87a50" stroke-width="16" fill="none" stroke-linecap="round"/>' + G(B.kid({ g: 'g', pose: 'hold', c: p.a3, c2: p.a1, hat: 'straw', hatC: p.a3, R: B.iceCream(56, p.a4 || '#ffb3c4') }), 0, 6) + G(B.beachBall(30, [p.a3, p.a2, p.a1]), 110, -30); },
    R: function(p){ return G(B.floatRing(42, p.a3), -100, -40) + G(B.kid({ g: 'b', pose: 'wave', c: p.a2, c2: dk(p.a2, .4), hat: 'straw', hatC: p.a1 }), 40, 6) + G(B.iceCream(90, p.a4 || '#ffb3c4'), 140, 0) + G(B.palm(120, p.leaf), 170, -230); },
    hero: function(p){ return G(B.palm(150, p.leaf), 230, -330) + '<path d="M230 -330Q250 -160 220 0" stroke="#a87a50" stroke-width="18" fill="none" stroke-linecap="round"/>' + G(B.floatRing(44, p.a3), -230, -30) + G(B.kid({ g: 'g', pose: 'hold', c: p.a3, c2: p.a1, hat: 'straw', hatC: p.a3, R: B.iceCream(56, p.a4 || '#ffb3c4') }), -100, 10) + G(B.kid({ g: 'b', pose: 'cheer', c: p.a2, c2: dk(p.a2, .4), open: 1 }), 50, 14) + G(B.beachBall(32, [p.a3, p.a1, p.a2]), 150, -10); },
    mini: function(p){ return [B.iceCream(80, p.a4 || '#ffb3c4'), B.beachBall(30, [p.a3, p.a1, p.a2])]; } };
  T['tuyen-sinh'] = { ground: 'grass', fall: 'dot', flora: 'floral',
    sky: function(p){ return [G(B.cloud(150, '#fff', lt(p.a3, .8)), 0, 30), B.sun(40, p.a2, 1)]; },
    top: function(p){ return G(B.bunting(420, 36, [p.a1, p.a2, p.a3, p.a4]), -10, 0); },
    L: function(p){ return G(B.pinkTower(110, p.tower || '#f4a3b5'), -150, 0) + B.kid({ g: 'g', pose: 'wave', c: p.a1, c2: p.a2, pack: p.a3 }) + G(B.abc(52, p.a2, 'A'), 110, 0) + G(B.abc(44, p.a3, 'B'), 160, 0); },
    R: function(p){ return G(B.house(230, p.a1, '#fffaf0'), 30, -4, .95) + G(B.kid({ g: 'b', pose: 'hold', c: p.a3, c2: dk(p.a3, .35), pack: p.a2, R: B.balloon(20, p.a2) }), -120, 6) + G(B.sprig(110, p.leaf), 160, 0); },
    hero: function(p){ return G(B.house(310, p.a1, '#fffaf0'), 30, -30) + G(B.pinkTower(100, p.tower || '#f4a3b5'), -230, 0) + G(B.kid({ g: 'g', pose: 'wave', c: p.a2, c2: p.a1, pack: p.a3 }), -100, 10) + G(B.kid({ g: 'b', pose: 'hold', c: p.a3, c2: dk(p.a3, .35), pack: p.a2, R: B.balloon(20, p.a1) }), 120, 12) + G(B.abc(50, p.a2, 'A'), 240, 0) + G(B.abc(44, p.a3, 'B'), 230, -46, 1, 6); },
    mini: function(p){ return [B.pinkTower(50, p.tower || '#f4a3b5'), B.abc(50, p.a2, 'A')]; } };
  T['ngay-hoi'] = { ground: 'grass', fall: 'confetti', flora: 'floral',
    sky: function(p){ return [B.balloons(30, [p.a1, p.a2, p.a3]), G(B.cloud(140, '#fff', lt(p.a3, .8)), 0, 30)]; },
    top: function(p){ return G(B.bunting(440, 40, [p.a1, p.a2, p.a3, p.a4 || p.a1]), -10, 0); },
    L: function(p){ return G(B.pinkTower(120, p.tower || '#f4a3b5'), -140, 0) + B.kid({ g: 'b', pose: 'side', c: p.a3, c2: dk(p.a3, .35), R: G(B.abc(30, p.a2, 'A'), 10, 0) }) + G(B.kid({ g: 'g', pose: 'wave', c: p.a1, c2: p.a2, hairStyle: 'buns' }), 120, 6, .92); },
    R: function(p){ return G(B.board(170, '#3d6b55'), 60, 0) + G(B.kid({ adult: 1, g: 'g', pose: 'side', c: p.a2, ao: 'dai', c2: p.a1 }), -90, 0, .82) + G(B.paint(70), 150, -10); },
    hero: function(p){ return G(B.board(180, '#3d6b55'), 170, -10) + G(B.pinkTower(110, p.tower || '#f4a3b5'), -220, 0) + G(B.kid({ adult: 1, g: 'g', pose: 'wave', c: p.a2, ao: 'dai', c2: p.a1 }), 30, 0, .9) + G(B.kid({ g: 'b', pose: 'side', c: p.a3, c2: dk(p.a3, .35), R: G(B.abc(30, p.a1, 'A'), 10, 0) }), -110, 12) + G(B.kid({ g: 'g', pose: 'wave', c: p.a1, c2: p.a2, hairStyle: 'buns' }), 120, 14, .9) + G(B.abc(44, p.a2, 'B'), -280, 0); },
    mini: function(p){ return [B.pinkTower(50, p.tower || '#f4a3b5'), B.paint(66)]; } };
  T['uu-dai'] = { ground: 'cloud', fall: 'confetti', flora: 'floral',
    sky: function(p){ return [G(B.tag(80, p.a1, '#fff'), 0, 0, 1, -18), G(B.sparkle(18, p.a2), 0, 0) + G(B.sparkle(10, p.a2), 30, 30)]; },
    top: function(p){ return G(B.sprig(220, p.leaf, 6, .3), 30, 0, 1, 150) + G(B.bird(p.a3, 1), 150, 100, 1.5); },
    L: function(p){ return G(B.gift(110, p.a1, p.a2), -60, 0) + G(B.gift(80, p.a2, p.a1), -60, -110) + G(B.gift(70, p.a3, p.a2), 70, 0) + G(B.tag(70, p.a3, '#fff'), 90, -120, 1, -20) + G(B.sparkle(14, p.a2), -150, -200); },
    R: function(p){ return '<path d="M-120 -262Q0 -250 200 -300" stroke="#7a5a48" stroke-width="10" fill="none" stroke-linecap="round"/>' + G(B.leaf(50, p.leaf), 120, -280, 1, 40) + G(B.leaf(40, p.leaf), 160, -290, 1, -40) + G(B.leaf(36, p.leaf), -90, -262, 1, -60) + G(B.bird(p.a3, 1), 10, -268, 2.2) + G(B.kid({ g: 'g', pose: 'hug', c: p.a1, c2: p.a2, hairStyle: 'buns', F: G(B.gift(46, p.a2, p.a1), 0, 30) }), 30, 6) + G(B.gift(60, p.a3, p.a2), 140, 0); },
    hero: function(p){ return '<path d="M-180 -332Q60 -310 360 -380" stroke="#7a5a48" stroke-width="10" fill="none" stroke-linecap="round"/>' + G(B.leaf(50, p.leaf), 200, -352, 1, 40) + G(B.leaf(44, p.leaf), 260, -365, 1, -40) + G(B.leaf(36, p.leaf), -140, -332, 1, -60) + G(B.bird(p.a3, 1), -50, -338, 2.2) + G(B.gift(130, p.a1, p.a2), 160, 0) + G(B.gift(90, p.a2, p.a1), 160, -126) + G(B.tag(80, p.a3, '#fff'), 260, -200, 1, -20) + G(B.kid({ g: 'g', pose: 'cheer', c: p.a2, c2: p.a1, hairStyle: 'buns', open: 1 }), -60, 10) + G(B.gift(60, p.a3, p.a2), -210, 0); },
    mini: function(p){ return [B.gift(60, p.a1, p.a2), B.tag(70, p.a3, '#fff')]; } };
  T['lop-he'] = { ground: 'grass', fall: 'dot', flora: 'palm',
    sky: function(p){ return [B.sun(46, p.a1, 1), G(B.butterfly(p.a3), 0, 0, 1.2)]; },
    top: function(p){ return G(B.palm(150, p.leaf), 0, 0, 1, 140); },
    L: function(p){ return G(B.board(160, '#3d6b55'), -110, 0) + G(B.kid({ g: 'b', pose: 'hold', c: p.a2, c2: dk(p.a2, .4), hat: 'straw', hatC: p.a3, R: G(B.paint(60), 10, 10) }), 40, 6) + G(B.sprig(120, p.leaf), 150, 0); },
    R: function(p){ return G(B.floatRing(40, p.a3), 120, -36) + G(B.wateringCan(70, p.a2), -140, 0) + G(B.tulip(110, p.a3), -60, 0) + G(B.tulip(90, p.a1), -40, 0) + G(B.kid({ g: 'g', pose: 'wave', c: p.a1, c2: p.a3, hat: 'straw', hatC: p.a3 }), 40, 6); },
    hero: function(p){ return G(B.board(180, '#3d6b55'), 190, -10) + G(B.floatRing(40, p.a3), -260, -36) + G(B.kid({ g: 'g', pose: 'wave', c: p.a1, c2: p.a3, hat: 'straw', hatC: p.a3 }), -130, 10) + G(B.kid({ g: 'b', pose: 'hold', c: p.a2, c2: dk(p.a2, .4), R: G(B.paint(56), 10, 10) }), 10, 12) + G(B.wateringCan(60, p.a3), -10, -230, 0) + G(B.tulip(110, p.a3), 90, 0) + G(B.tulip(90, p.a1), 110, 0); },
    mini: function(p){ return [B.paint(70), B.floatRing(30, p.a3)]; } };
  T['tuyen-dung'] = { ground: 'hill', fall: 'dot', flora: 'floral',
    sky: function(p){ return [G(B.bird(p.a3, 1), 0, 0, 1.4), G(B.cloud(140, '#fff', lt(p.a1, .85)), 0, 30)]; },
    top: function(p){ return G(B.sprig(240, p.leaf, 7, .3), 30, 0, 1, 150); },
    L: function(p){ return G(B.board(170, p.board || '#3d6b55'), -100, 0) + G(B.kid({ adult: 1, g: 'g', pose: 'wave', c: p.a1, c2: p.a2, ao: 'dai' }), 60, 0, .95); },
    R: function(p){ return G(B.kid({ g: 'g', pose: 'up', c: p.a2, c2: p.a1, hairStyle: 'buns', R: '' }), -80, 6) + G(B.kid({ g: 'b', pose: 'wave', c: p.a3, c2: dk(p.a3, .35) }), 50, 6) + G(B.books(90, [p.a1, p.a3, p.a2]), 150, 0) + G(B.apple(18, '#e8483b'), 150, -70); },
    hero: function(p){ return G(B.board(200, p.board || '#3d6b55'), -170, -10) + G(B.kid({ adult: 1, g: 'g', pose: 'wave', c: p.a1, c2: p.a2, ao: 'dai' }), 20, 0) + G(B.kid({ g: 'g', pose: 'up', c: p.a2, c2: p.a1, hairStyle: 'buns', R: '' }), 130, 10) + G(B.kid({ g: 'b', pose: 'hold', c: p.a3, c2: dk(p.a3, .35), R: B.apple(16, '#e8483b') }), 240, 12, .95) + G(B.books(90, [p.a1, p.a3, p.a2]), -290, 0); },
    mini: function(p){ return [B.books(90, [p.a1, p.a3, p.a2]), B.apple(26, '#e8483b')]; } };

  /* ---------- Nền, đất, rắc ---------- */
  function ground(type, W, h, p, seed){
    var g1 = p.gnd || '#ffffff', g2 = p.gnd2 || '#e7eef5';
    if (type === 'snow') return B.bank(W, h * 1.15, mix('#ffffff', p.bg, .25), mix('#dfe9f3', p.bg, .3), seed + 4, Math.round(W / 300)) + G(B.bank(W, h * .8, '#ffffff', '#dbe7f2', seed, Math.round(W / 380)), 0, 0);
    if (type === 'grass') { var gl = p.grass || p.leaf; return B.hills(W, h * 1.2, lt(gl, .5), lt(gl, .22), seed) + G(B.hills(W, h * .75, lt(gl, .3), gl, seed + 3), 0, 0) + flowersRow(W, h * .35, p, seed); }
    if (type === 'hill') return B.hills(W, h * 1.15, mix(p.a1, '#ffffff', .72), mix(p.a1, '#ffffff', .55), seed) + G(B.hills(W, h * .7, mix(p.leaf, '#ffffff', .45), mix(p.leaf, '#ffffff', .2), seed + 5), 0, 0) + flowersRow(W, h * .3, p, seed);
    if (type === 'sand') return B.waves(W, h * 1.25, lt(p.sea || '#56c6e0', .3), p.sea || '#56c6e0') + G(B.bank(W, h * .7, '#fbe9c2', '#f1d39a', seed, Math.round(W / 260)), 0, 0) + flowersRow(W, h * .25, { a1: '#f6a07a', a2: '#ffffff', a3: '#f6c68b', a4: '#ffffff', leaf: '#e8c58c' }, seed, 'shell');
    return B.bank(W, h * 1.2, mix(g2, p.bg, .35), mix(g2, p.bg2, .45), seed + 4) + G(B.bank(W, h * .8, g1, g2, seed, Math.round(W / 220)), 0, 0);
  }
  function flowersRow(W, y, p, seed, kind){
    var r = B.rnd(seed + 11), s = '', m = Math.round(W / 90);
    for (var j = 0; j < m; j++) { var x = (j + .2 + r() * .6) * W / m, c = [p.a1, p.a2, p.a3, p.a4 || p.a1][j % 4]; s += kind === 'shell' ? dot(x, -y * (.3 + r() * .5), 3, c, .8) : G(B.flower(5 + r() * 4, c, '#fff'), x, -y * (.3 + r() * .7)); }
    return s;
  }
  function fall(type, W, H, p, avoid, seed, k){
    var r = B.rnd(seed), s = '', cnt = Math.round(W * H / (type === 'snow' ? 9000 : 16000));
    var cs = [p.a1, p.a2, p.a3, p.a4 || p.a1];
    if (type === 'confetti') return '<g opacity=".85">' + B.confetti(W, H * .8, cs, cnt, seed, avoid) + '</g>';
    for (var j = 0; j < cnt; j++) {
      var x = r() * W, y = r() * H * .85, z = .5 + r();
      if (avoid && x > avoid[0] - 10 && x < avoid[0] + avoid[2] + 10 && y > avoid[1] - 10 && y < avoid[1] + avoid[3] + 10) continue;
      if (type === 'snow') s += dot(x, y, 2 + z * 3, '#ffffff', .85);
      else if (type === 'star') s += G(j % 3 ? B.sparkle(5 * z * (k || 1), p.dark ? '#fff4c2' : p.a2) : B.star(4 * z * (k || 1), p.dark ? '#ffe08a' : p.a1), x, y, 1, 0, .8);
      else if (type === 'petal') s += G('<ellipse rx="' + n(7 * z) + '" ry="' + n(4 * z) + '" fill="' + cs[j % 2] + '"/>', x, y, 1, r() * 180, .75);
      else s += dot(x, y, 2 + z * 2.5, cs[j % 4], .55);
    }
    return s;
  }
  function backPines(W, H, gy, p){ var s = '', c = mix(p.bg2, '#000000', .12); [[.08, 170], [.15, 120], [.62, 150], [.7, 200], [.8, 130], [.92, 170]].forEach(function(q){ var x = q[0] * W, h = q[1]; s += '<path d="M' + n(x) + ' ' + n(gy - h) + 'l' + n(-h * .2) + ' ' + n(h * .35) + 'h' + n(h * .1) + 'l' + n(-h * .16) + ' ' + n(h * .32) + 'h' + n(h * .1) + 'l' + n(-h * .16) + ' ' + n(h * .33) + 'h' + n(h * .84) + 'l' + n(-h * .16) + ' ' + n(-h * .33) + 'h' + n(h * .1) + 'l' + n(-h * .16) + ' ' + n(-h * .32) + 'h' + n(h * .1) + 'Z" fill="' + c + '" opacity=".55"/>'; }); return s; }

  /* ---------- Khung viền hoa lá (góc trên trái, các góc khác lật) ---------- */
  function flora(kind, p, k){
    var s = '', L = p.leaf, a1 = p.a1, a2 = p.a2, a3 = p.a3, a4 = p.a4 || p.a2;
    if (kind === 'peach') return G(B.blossom(330, 120, a1, lt(a1, .75), 2), 0, 10) + G(B.blossom(250, 160, a4, lt(a4, .7), 6, 'mai'), 10, 0) + G(B.leaf(60, L), 120, 40, 1, 120);
    if (kind === 'pine') {
      var xg = p.xg || '#2f8a5b', pine = function(l, c){ var t = '<path d="M0 0V' + -l + '" stroke="#6b4430" stroke-width="3"/>'; for (var j = 0; j < 22; j++) { var y = -l * (j + 1) / 23, w = 1 - j / 30; t += G(B.leaf(l * .2 * w, j % 2 ? c : lt(c, .18), .14), 0, y, 1, -58) + G(B.leaf(l * .2 * w, j % 2 ? lt(c, .12) : c, .14), 0, y, 1, 58); } return t + G(B.leaf(l * .16, c, .14), 0, -l); };
      return G(pine(270, xg), 0, 0, 1, 118) + G(pine(230, dk(xg, .1)), 0, 0, 1, 152) + G(pine(190, lt(xg, .1)), 0, 0, 1, 88) +
        G(B.leaf(56, '#2f7a4b', .45), 150, 96, 1, 70) + G(B.leaf(56, '#3d8b57', .45), 150, 96, 1, 150) + G(B.berry(9, p.xr || '#d8343f'), 150, 96) + G(B.berry(8, p.xr || '#d8343f'), 163, 86) + G(B.berry(8, p.xr || '#d8343f'), 140, 84) +
        G('<line x1="0" y1="-30" x2="0" y2="0" stroke="#c9a24a" stroke-width="2"/>' + dot(0, 14, 16, '#f6c445') + dot(-5, 8, 5, '#fff', .7), 230, 60) + G('<line x1="0" y1="-24" x2="0" y2="0" stroke="#c9a24a" stroke-width="2"/>' + dot(0, 12, 13, p.xr || '#d8343f') + dot(-4, 7, 4, '#fff', .7), 70, 200) + G(B.snowflake(14, '#ffffff'), 250, 150, 1, 0, .9);
    }
    if (kind === 'palm') return G(B.leaf(230, L, .26), 0, 0, 1, 115) + G(B.leaf(200, lt(L, .15), .26), 0, 0, 1, 150) + G(B.leaf(170, dk(L, .1), .26), 0, 0, 1, 90) + G(B.flower(40, a3, lt(a3, .6), '#fff3c4'), 150, 110) + G(B.flower(26, a1, lt(a1, .6)), 95, 170) + G(B.leaf(90, L, .3), 160, 40, 1, 140);
    var fl = kind === 'daisy' ? function(r, c){ return B.daisy(r * .9, c); } : function(r, c){ return B.flower(r, c); };
    s += G(B.leaf(200, L, .3), 0, 0, 1, 112) + G(B.leaf(170, lt(L, .18), .3), 0, 0, 1, 150) + G(B.leaf(150, dk(L, .08), .3), 0, 0, 1, 80);
    s += G(B.sprig(220, lt(L, .1), 7, .25), 0, 0, 1, 128) + G(B.sprig(180, L, 6, -.25), 0, 0, 1, 168);
    s += G(B.leaf(90, a3, .4), 60, 30, 1, 150, .85) + G(B.leaf(80, mix(a3, L, .5), .4), 40, 60, 1, 175, .85);
    s += G(fl(46, a1), 120, 70) + G(fl(32, a2), 55, 130) + G(fl(26, a4), 190, 40) + G(fl(18, a3), 150, 140);
    s += G(B.berry(6, a1), 230, 92) + G(B.berry(5, a1), 244, 104) + G(B.berry(6, a4), 100, 200) + G(B.berry(4, a4), 112, 214);
    return s;
  }

  /* ---------- Hình học bố cục: vùng chữ + thẻ ---------- */
  function box(lay, W, H){
    var cov = W > H * 1.5, por = H > W * 1.1;
    if (cov) return { giua: { card: [455, 40, 730, 544], x: 495, y: 66, w: 650, h: 492, al: 'c' }, tranh: { x: 222, y: 40, w: 600, h: 460, al: 'l' }, vien: { x: 400, y: 64, w: 840, h: 496, al: 'c' } }[lay];
    if (por) return { giua: { card: [100, 110, 880, 790], x: 145, y: 142, w: 790, h: 726, al: 'c' }, tranh: { x: 80, y: 60, w: 920, h: 630, al: 'c' }, vien: { x: 170, y: 210, w: 740, h: 930, al: 'c' } }[lay];
    return { giua: { card: [100, 100, 880, 590], x: 145, y: 130, w: 790, h: 530, al: 'c' }, tranh: { x: 80, y: 48, w: 920, h: 592, al: 'c' }, vien: { x: 175, y: 190, w: 730, h: 700, al: 'c' } }[lay];
  }

  function scene(k, lay, W, H, p){
    var t = T[k] || T['khai-giang'], cov = W > H * 1.5, por = H > W * 1.1, bx = box(lay, W, H), s = '', seed = k.length * 7 + lay.length;
    var ib = B.id('bg'), ip = B.id('pp'), iv = B.id('vg'), ish = B.id('sh');
    s += B.D('<linearGradient id="' + ib + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + p.bg + '"/><stop offset="1" stop-color="' + p.bg2 + '"/></linearGradient>' +
      '<filter id="' + ip + '" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 ' + (p.dark ? 1 : .35) + ' 0 0 0 0 ' + (p.dark ? 1 : .25) + ' 0 0 0 0 ' + (p.dark ? 1 : .15) + ' 0 0 0 -.9 .62"/></filter>' +
      '<radialGradient id="' + iv + '" cx=".5" cy=".42" r=".75"><stop offset=".55" stop-color="#fff" stop-opacity="' + (p.dark ? 0 : .35) + '"/><stop offset="1" stop-color="' + (p.dark ? '#000' : p.bg2) + '" stop-opacity="' + (p.dark ? .25 : 0) + '"/></radialGradient>' +
      '<filter id="' + ish + '" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="' + dk(p.bg2, .5) + '" flood-opacity=".16"/></filter>');
    /* nền trong, sáng: bỏ lớp hạt giấy và lớp phủ trắng (làm ảnh bị nhờ); nền tối giữ chút chiều sâu */
    s += '<rect width="' + W + '" height="' + H + '" fill="url(#' + ib + ')"/>' + (p.dark ? '<rect width="' + W + '" height="' + H + '" fill="url(#' + iv + ')"/>' : '');
    var u = cov ? 1 : por ? 1.12 : 1, gh = cov ? 120 : por ? 170 : 150, sky = t.sky(p), avoid = [bx.x, bx.y, bx.w, bx.h];
    if (lay === 'vien') {
      s += fall(t.fall === 'snow' ? 'snow' : 'dot', W, H, p, avoid, seed, 1);
      var ins = cov ? 26 : 34;
      s += '<rect x="' + ins + '" y="' + ins + '" width="' + (W - ins * 2) + '" height="' + (H - ins * 2) + '" rx="26" fill="none" stroke="' + p.line + '" stroke-width="3" stroke-dasharray="14 12" stroke-linecap="round" opacity=".8"/>';
      var fk = cov ? 1.45 : por ? 1.7 : 1.6, fo = t.flora === 'pine' ? '' : t.flora;
      if (t.flora === 'peach') fk *= cov ? .78 : .62;
      if (t.flora === 'pine') fk *= cov ? .9 : .7;
      var f = flora(t.flora, p, fk);
      s += G(f, 0, 0, fk) + G(FX(f), W, 0, fk) + G(f, 0, H, fk + ' ' + -fk) + G(FX(f), W, H, fk + ' ' + -fk);
      var mi = t.mini(p), my = H - (cov ? 44 : 70), mk = cov ? 1.3 : 1.5;
      s += G(mi[0], cov ? 330 : 330, my, mk) + G(mi[1], W - (cov ? 330 : 330), my, mk);
      return svg(W, H, s);
    }
    if (t.back === 'pines') s += backPines(W, H, H - gh * .6, p);
    if (lay === 'giua') {
      var c = bx.card, fk2 = cov ? 1.3 : por ? 1.5 : 1.42;
      s += fall(t.fall, W, H, p, c, seed, 1);
      if (cov) s += G(sky[0], 150, 105, .95) + G(sky[1], W - 150, 100, .95);
      else if (!t.top) s += G(sky[0], 110, c[1] + 10, .8) + G(sky[1], W - 110, c[1] + 20, .8);
      if (t.top) s += G(t.top(p), 0, 0) + G(FX(t.top(p)), W, 0);
      s += G(ground(t.ground, W, gh * .8, p, seed), 0, H) ;
      var lx = cov ? 225 : 255, rx = cov ? W - 225 : W - 255;
      s += G(B.bank(W, gh * .45, p.gnd || '#fff', p.gnd2 || '#eef3f7', seed + 9, Math.round(W / 200)), 0, H, 1, 0, t.ground === 'cloud' || t.ground === 'snow' ? 1 : 0);
      s += G(t.L(p), lx, H - (cov ? 18 : 24), fk2) + G(t.R(p), rx, H - (cov ? 18 : 24), fk2);
      s += '<g filter="url(#' + ish + ')"><rect x="' + c[0] + '" y="' + c[1] + '" width="' + c[2] + '" height="' + c[3] + '" rx="22" fill="' + p.card + '"/></g>';
      s += '<rect x="' + (c[0] + 12) + '" y="' + (c[1] + 12) + '" width="' + (c[2] - 24) + '" height="' + (c[3] - 24) + '" rx="14" fill="none" stroke="' + p.line + '" stroke-width="2.5"/><rect x="' + (c[0] + 19) + '" y="' + (c[1] + 19) + '" width="' + (c[2] - 38) + '" height="' + (c[3] - 38) + '" rx="10" fill="none" stroke="' + p.line + '" stroke-width="1" opacity=".7"/>';
      [[c[0] + 19, c[1] + 19], [c[0] + c[2] - 19, c[1] + 19], [c[0] + 19, c[1] + c[3] - 19], [c[0] + c[2] - 19, c[1] + c[3] - 19]].forEach(function(q){ s += G(B.sparkle(9, p.line), q[0], q[1]); });
      return svg(W, H, s);
    }
    /* tranh: chữ một bên, cụm minh hoạ lớn */
    s += fall(t.fall, W, H, p, avoid, seed, 1);
    if (cov) {
      s += G(sky[1], W - 100, 100, .9) + G(sky[0], 100, 96, .8);
      s += G(ground(t.ground, W, gh, p, seed), 0, H);
      s += G(t.hero(p), 1170, H - 22, 1.3);
    } else {
      s += G(sky[0], 120, bx.y + bx.h + 70, .7) + G(sky[1], W - 120, bx.y + bx.h + 80, .7);
      s += G(ground(t.ground, W, gh, p, seed), 0, H);
      s += G(t.hero(p), W / 2, H - 26, por ? 1.5 : 1.02);
    }
    return svg(W, H, s);
  }
  function svg(W, H, s){ return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" style="display:block">' + s + '</svg>'; }
  window.BNART = { scene: scene, box: box, T: T };
})();
