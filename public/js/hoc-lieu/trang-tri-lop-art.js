/* Minh hoạ SVG cho công cụ Bộ trang trí lớp (trang-tri-lop.html)
   TTART.THEMES                 : danh sách chủ đề [{k, t, icons:[{t, f}]}]
   TTART.PALS                   : 5 bảng màu
   TTART.icon(themeK, i, size)  : thẻ <svg> biểu tượng thứ i của chủ đề (lặp vòng)
   TTART.bg(themeK, W, H, p, o) : nền trang (giấy + minh hoạ viền, góc), o = {mode, band, k}
   TTART.rule(i, p) / TTART.day(i, p) : tranh nội quy, tranh thời gian biểu (svg)
   Phong cách: vẽ tay mềm, gradient nhẹ, má hồng, đặt quanh viền và các góc. */
(function(){
  var uid = 0;
  function id(p){ return (p || 'tt') + (++uid); }
  function n(v){ return Math.round(v * 10) / 10; }
  function hx(c){ c = c.replace('#', ''); if (c.length === 3) c = c.replace(/./g, '$&$&'); return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function mix(a, b, t){ var x = hx(a), y = hx(b); return '#' + [0, 1, 2].map(function(i){ var v = Math.round(x[i] + (y[i] - x[i]) * t); return ('0' + v.toString(16)).slice(-2); }).join(''); }
  function lt(c, t){ return mix(c, '#ffffff', t); }
  function dk(c, t){ return mix(c, '#2a1a14', t); }
  var DF = [];
  function rg(c, k){ var i = id('g'); DF.push('<radialGradient id="' + i + '" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="' + lt(c, .42) + '"/><stop offset=".55" stop-color="' + c + '"/><stop offset="1" stop-color="' + dk(c, k == null ? .14 : k) + '"/></radialGradient>'); return 'url(#' + i + ')'; }
  function lg(c1, c2, hor){ var i = id('l'); DF.push('<linearGradient id="' + i + '" x1="0" y1="0" x2="' + (hor ? 1 : 0) + '" y2="' + (hor ? 0 : 1) + '"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>'); return 'url(#' + i + ')'; }
  function clip(d){ var i = id('c'); DF.push('<clipPath id="' + i + '"><path d="' + d + '"/></clipPath>'); return 'url(#' + i + ')'; }
  function flush(){ var d = DF.join(''); DF = []; return d ? '<defs>' + d + '</defs>' : ''; }
  function C(x, y, r, f, a){ return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="' + f + '"' + (a ? ' ' + a : '') + '/>'; }
  function E(x, y, rx, ry, f, a){ return '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="' + n(rx) + '" ry="' + n(ry) + '" fill="' + f + '"' + (a ? ' ' + a : '') + '/>'; }
  function P(d, f, a){ return '<path d="' + d + '" fill="' + f + '"' + (a ? ' ' + a : '') + '/>'; }
  function L(d, c, w, a){ return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (a ? ' ' + a : '') + '/>'; }
  function R(x, y, w, h, r, f, a){ return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" rx="' + n(r) + '" fill="' + f + '"' + (a ? ' ' + a : '') + '/>'; }
  function G(s, x, y, k, r, a){ return '<g transform="translate(' + n(x) + ' ' + n(y) + ')' + (r ? ' rotate(' + n(r) + ')' : '') + (k && k !== 1 ? ' scale(' + (typeof k === 'number' ? n(k * 1000) / 1000 : k) + ')' : '') + '"' + (a ? ' ' + a : '') + '>' + s + '</g>'; }
  function both(f){ return f(-1) + f(1); }
  function rnd(seed){ var s = seed || 7; return function(){ s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  var INK = '#3d2c28', PINK = '#ff8a9a', OL = 'stroke="rgba(80,55,40,.22)" stroke-width="1.2"';

  /* ---- mặt dễ thương ---- */
  function eyes(dx, y, r){ return both(function(k){ return E(k * dx, y, r, r * 1.18, INK) + C(k * dx + r * .36, y - r * .5, r * .4, '#fff'); }); }
  function cheeks(dx, y, r){ return both(function(k){ return E(k * dx, y, r, r * .62, PINK, 'opacity=".55"'); }); }
  function mw(y, w){ return L('M' + n(-w) + ' ' + n(y) + 'q' + n(w / 2) + ' ' + n(w * .7) + ' ' + n(w) + ' 0q' + n(w / 2) + ' ' + n(w * .7) + ' ' + n(w) + ' 0', INK, n(Math.max(1.3, w * .32))); }
  function sm(y, w, x){ x = x || 0; return L('M' + n(x - w) + ' ' + n(y) + 'q' + n(w) + ' ' + n(w * .9) + ' ' + n(2 * w) + ' 0', INK, n(Math.max(1.3, w * .3))); }
  function hl(x, y, r){ return C(x, y, r, '#fff'); }
  function eye1(x, y, r){ return E(x, y, r, r * 1.18, INK) + hl(x + r * .36, y - r * .5, r * .4); }
  function rstar(ro, ri, f, sw, sc){ var p = []; for (var i = 0; i < 10; i++) { var a = (i * 36 - 90) * Math.PI / 180, r = i % 2 ? ri : ro; p.push(n(Math.cos(a) * r) + ',' + n(Math.sin(a) * r)); } return '<polygon points="' + p.join(' ') + '" fill="' + f + '" stroke="' + (sc || f) + '" stroke-width="' + sw + '" stroke-linejoin="round"/>'; }

  /* ================= BIỂU TƯỢNG (khung -50..50) ================= */
  function rabbit(c){ return both(function(k){ return G(E(0, 0, 8.5, 23, rg(c), OL) + E(0, 3, 4, 15, '#f7b8c4'), k * 12, -24, 1, k * 10); }) + E(0, 12, 30, 27, rg(c), OL) + P('M-3.5 13h7l-3.5 4z', '#f08a9a') + mw(19, 3) + eyes(12, 7, 3.3) + cheeks(20, 17, 4.6); }
  var FOREST = [
    ['Sư tử', function(){ var s = '', m = rg('#e88d3a'); for (var i = 0; i < 14; i++) { var a = i / 14 * 2 * Math.PI; s += C(Math.cos(a) * 30, Math.sin(a) * 30 + 2, 12, m); } return s + both(function(k){ return C(k * 22, -20, 8, rg('#f2b04a')) + C(k * 22, -20, 4, '#f8d58f'); }) + C(0, 4, 28, rg('#f7c763')) + E(0, 14, 13, 9.5, '#fdebc4') + P('M-4.5 8h9q0 5-4.5 6q-4.5-1-4.5-6z', INK) + eyes(11, -2, 3.4) + cheeks(18, 8, 5) + mw(15.5, 3.6); }],
    ['Gấu nâu', function(){ var c = '#b9845a'; return both(function(k){ return C(k * 23, -21, 11, rg(c)) + C(k * 23, -21, 6, '#ebbd96'); }) + E(0, 4, 32, 29, rg(c)) + E(0, 14, 14, 10, '#f3d6b5') + E(0, 9, 5, 3.6, INK) + eyes(13, -1, 3.4) + cheeks(20, 9, 5) + mw(15.5, 3.4); }],
    ['Cáo nhỏ', function(){ var c = '#f08a3e'; return both(function(k){ return P('M' + (k * 32) + ' -8L' + (k * 26) + ' -42L' + (k * 6) + ' -24Z', rg(c)) + P('M' + (k * 28.5) + ' -30L' + (k * 26) + ' -42L' + (k * 18) + ' -34Z', '#6a4232'); }) + P('M-38 -4Q-36 -30 0 -30Q36 -30 38 -4Q32 22 0 34Q-32 22 -38 -4Z', rg(c)) + P('M-37 0Q-16 2 0 14Q16 2 37 0Q30 22 0 34Q-30 22 -37 0Z', '#fff6ec') + E(0, 29, 4.5, 3.4, INK) + eyes(13, -8, 3.3) + cheeks(22, 6, 4.5); }],
    ['Thỏ trắng', function(){ return rabbit('#eee6f0'); }],
    ['Gấu trúc', function(){ var b = '#3d3638'; return C(-23, -20, 10, b) + C(23, -20, 10, b) + E(0, 4, 33, 30, rg('#fbfaf6', .08), OL) + both(function(k){ return G(E(0, 0, 8, 10.5, b), k * 12, 0, 1, k * -30) + C(k * 12, -1, 3.4, '#fff') + C(k * 12.4, -.6, 2, INK); }) + cheeks(21, 11, 4.5) + E(0, 9, 4.5, 3, INK) + mw(13.5, 3.4); }],
    ['Hổ con', function(){ var c = '#f3a24b', d = '#7a4426'; return both(function(k){ return C(k * 23, -21, 10, rg(c)) + C(k * 23, -21, 5, '#fde3c3') + L('M' + (k * 33) + ' 2h' + (k * -8) + 'M' + (k * 32) + ' 9h' + (k * -7), d, 2.6); }) + E(0, 4, 33, 29, rg(c)) + E(0, 15, 15, 10.5, '#fff6ea') + L('M0 -24v8M-8 -23l2 6M8 -23l-2 6', d, 2.8) + P('M-4 9h8q0 4-4 5q-4-1-4-5z', INK) + eyes(13, -3, 3.3) + cheeks(21, 8, 4.5) + mw(16.5, 3.4); }],
    ['Khỉ con', function(){ var c = '#a8724e', f = '#f5d6b2'; return both(function(k){ return C(k * 31, 2, 10, rg(c)) + C(k * 31, 2, 5.5, '#f3d1ae'); }) + C(0, 0, 29, rg(c)) + C(-9, -3, 11, f) + C(9, -3, 11, f) + E(0, 10, 17, 13, f) + L('M-3 -28q3-7 9-4', dk(c, .2), 2.6) + eyes(9, -3, 3.3) + C(-2.2, 7, 1.2, INK) + C(2.2, 7, 1.2, INK) + sm(12, 6) + cheeks(17, 7, 4); }],
    ['Voi xanh', function(){ var c = '#a5b9d0'; return both(function(k){ return E(k * 28, -2, 19, 23, rg(c)) + E(k * 29, -1, 12, 16, '#f2c9d4'); }) + L('M0 6Q0 24 -4 32Q-6 40 3 39', dk(c, .06), 11) + E(0, -4, 25, 25, rg(c)) + eyes(10, -8, 3.2) + cheeks(17, 2, 4.2); }],
    ['Hươu cao cổ', function(){ var c = '#f6c457'; return both(function(k){ return L('M' + (k * 9) + ' -26L' + (k * 12) + ' -40', dk(c, .3), 3.5) + C(k * 12, -41, 4, '#a8683c') + G(E(0, 0, 10, 5, rg(c)), k * 25, -18, 1, k * 25); }) + E(0, -2, 23, 27, rg(c)) + E(0, 17, 17, 12, '#fbe3ad') + C(-5, 15, 1.4, INK) + C(5, 15, 1.4, INK) + E(-11, -16, 4, 3, '#d58a3e') + E(13, -14, 3, 2.4, '#d58a3e') + E(-17, 4, 3, 2.6, '#d58a3e') + E(17, 3, 3.4, 2.6, '#d58a3e') + eyes(10, -4, 3.2) + cheeks(16, 6, 4) + sm(21, 4); }],
    ['Cú mèo', function(){ var c = '#b48058', f = '#f6e6cf'; return both(function(k){ return P('M' + (k * 28) + ' -24L' + (k * 22) + ' -42L' + (k * 10) + ' -30Z', rg(c)) + E(k * 28, 10, 7, 16, dk(c, .12)); }) + E(0, 4, 30, 38, rg(c)) + E(0, 23, 18, 15, '#f3e0c4') + L('M-8 18l3 3l3-3M2 18l3 3l3-3M-3 26l3 3l3-3', dk(c, .1), 1.6) + C(-12, -8, 12, f) + C(12, -8, 12, f) + C(-12, -8, 6, INK) + C(12, -8, 6, INK) + hl(-10, -10.5, 2.2) + hl(14, -10.5, 2.2) + P('M-4 0L4 0L0 7Z', '#f19a3e'); }],
    ['Nai con', function(){ var c = '#d69c68', a = '#8a5a36'; return both(function(k){ return L('M' + (k * 10) + ' -24L' + (k * 16) + ' -42M' + (k * 15) + ' -36L' + (k * 24) + ' -40M' + (k * 13) + ' -30L' + (k * 6) + ' -38', a, 3.4) + G(E(0, 0, 11, 5.5, rg(c)) + E(1, 0, 6, 2.6, '#f6c8b8'), k * 27, -12, 1, k * 25); }) + E(0, 2, 24, 28, rg(c)) + E(0, 20, 13, 10, '#f6e2c8') + E(0, 16, 4.5, 3.2, INK) + C(-8, -14, 2, '#fbf0e0') + C(8, -16, 2, '#fbf0e0') + C(0, -20, 1.6, '#fbf0e0') + eyes(11, -2, 3.3) + cheeks(17, 8, 4); }],
    ['Gấu mèo', function(){ var c = '#aaa6ae', w = '#f6f3f6'; return both(function(k){ return P('M' + (k * 30) + ' -8L' + (k * 26) + ' -36L' + (k * 8) + ' -24Z', rg(c)) + P('M' + (k * 26) + ' -14L' + (k * 25) + ' -29L' + (k * 15) + ' -22Z', '#5a5458'); }) + E(0, 4, 34, 28, rg(c)) + E(0, -9, 22, 8, w) + P('M-31 2Q-26 -10 -12 -8Q0 -6 12 -8Q26 -10 31 2Q22 10 12 6Q0 3 -12 6Q-22 10 -31 2Z', '#4b4549') + E(0, 16, 13, 9, w) + E(0, 11, 4.5, 3.2, INK) + C(-13, -1, 3.6, '#fff') + C(13, -1, 3.6, '#fff') + C(-13, -.6, 2, INK) + C(13, -.6, 2, INK) + mw(17.5, 3) + cheeks(22, 12, 3.6); }]
  ];
  var FARM = [
    ['Bò sữa', function(){ var c = '#faf7f2', s = '#8a5a42'; return both(function(k){ return P('M' + (k * 16) + ' -26Q' + (k * 22) + ' -38 ' + (k * 12) + ' -40Q' + (k * 14) + ' -32 ' + (k * 10) + ' -27Z', '#efdcb2') + G(E(0, 0, 12, 6, rg('#f3e9e0'), OL) + E(1, 0, 6, 2.6, '#f6c0c0'), k * 32, -12, 1, k * 20); }) + E(0, 0, 28, 31, rg(c, .08), OL) + P('M-24 -16Q-16 -26 -6 -20Q-4 -10 -14 -8Q-24 -6 -24 -16Z', s) + E(18, -4, 5, 6, s) + E(0, 18, 22, 13, rg('#f7b5b0')) + E(-7, 16, 2.4, 3, '#c76f72') + E(7, 16, 2.4, 3, '#c76f72') + eyes(11, -5, 3.3) + L('M-5 24q5 3 10 0', '#b85f62', 1.6); }],
    ['Heo hồng', function(){ var c = '#f6a9b2'; return both(function(k){ return P('M' + (k * 28) + ' -18L' + (k * 30) + ' -38L' + (k * 13) + ' -27Z', rg(c)); }) + C(0, 4, 31, rg(c)) + E(0, 12, 12, 8.5, rg('#f8c4ca'), 'stroke="#e28a96" stroke-width="1.2"') + E(-4, 12, 1.8, 2.6, '#c9606f') + E(4, 12, 1.8, 2.6, '#c9606f') + eyes(13, -5, 3.3) + cheeks(22, 7, 4.5) + sm(24, 3); }],
    ['Cừu bông', function(){ var s = '', w = rg('#fbf6ec', .1); for (var i = 0; i < 12; i++) { var a = i / 12 * 2 * Math.PI; s += C(Math.cos(a) * 29, Math.sin(a) * 28 + 2, 12, w, OL); } s += C(0, 2, 30, '#fbf6ec'); return s + both(function(k){ return G(E(0, 0, 9, 4.6, '#e9c6aa'), k * 24, -2, 1, k * 20); }) + E(0, 8, 19, 22, rg('#f4dcc4')) + C(-8, -12, 9, '#fbf6ec', OL) + C(3, -15, 9, '#fbf6ec', OL) + C(12, -10, 7.5, '#fbf6ec', OL) + eyes(8, 5, 3) + cheeks(13, 13, 3.6) + mw(18, 2.6); }],
    ['Gà con', function(){ var c = '#ffd65a'; return L('M-2 -29q-5-8 1-11M2 -29q4-8 9-6', dk(c, .25), 2.6) + both(function(k){ return G(E(0, 0, 7, 12, dk(c, .08)), k * 31, 12, 1, k * -20); }) + C(0, 4, 33, rg(c)) + P('M-6 6L6 6L0 13Z', '#f38c3a') + eyes(12, -3, 3.4) + cheeks(20, 8, 4.5); }],
    ['Vịt con', function(){ var c = '#f8f6f0'; return L('M0 -29q-1-9 6-9', '#d9d2c4', 3) + C(0, 2, 32, rg(c, .1), OL) + E(0, 12, 15, 7, rg('#f6a243')) + L('M-11 12h22', '#d07a2a', 1.2) + eyes(13, -4, 3.3) + cheeks(22, 4, 4.2); }],
    ['Ngựa nâu', function(){ var c = '#c98d5c'; return both(function(k){ return P('M' + (k * 18) + ' -22L' + (k * 16) + ' -42L' + (k * 6) + ' -28Z', rg(c)); }) + E(0, -2, 23, 31, rg(c)) + P('M-12 -30Q0 -44 13 -31Q9 -21 0 -19Q-7 -22 -12 -30Z', '#6b4330') + P('M-3 -18h6l-1 16h-4z', '#fbf3e6') + E(0, 18, 18, 13, '#efc9a2') + E(-6, 18, 2, 2.8, '#8a5a3c') + E(6, 18, 2, 2.8, '#8a5a3c') + eyes(11, -4, 3.3) + cheeks(17, 6, 4); }],
    ['Mèo mướp', function(){ var c = '#c8c2d2'; return both(function(k){ return P('M' + (k * 30) + ' -6L' + (k * 26) + ' -38L' + (k * 8) + ' -24Z', rg(c)) + P('M' + (k * 26) + ' -12L' + (k * 25) + ' -30L' + (k * 14) + ' -22Z', '#f6bfca'); }) + E(0, 4, 33, 28, rg(c)) + L('M0 -24v6M-7 -22l1 5M7 -22l-1 5', dk(c, .3), 2.4) + P('M-3.5 9h7l-3.5 4z', '#f39aa8') + mw(14.5, 3.2) + L('M-14 12h-16M-14 16l-15 4M14 12h16M14 16l15 4', dk(c, .35), 1.3) + eyes(13, 0, 3.3) + cheeks(21, 9, 4); }],
    ['Cún con', function(){ var c = '#f0d6b4'; return E(0, 0, 28, 28, rg(c)) + both(function(k){ return G(E(0, 0, 9, 19, rg('#a8724e')), k * 29, 4, 1, k * -18); }) + E(12, -6, 9, 8, '#c99368') + E(0, 14, 14, 10, '#fff8ee') + E(0, 9, 5.5, 4, INK) + P('M-3 19q3 7 6 0z', '#f37e8c') + eyes(11, -4, 3.3) + cheeks(19, 8, 4); }],
    ['Gà mái', function(){ return C(-6, -30, 6, '#ef5b55') + C(1, -33, 7, '#ef5b55') + C(8, -29, 5.5, '#ef5b55') + C(0, 4, 32, rg('#fbf9f4', .1), OL) + P('M-6 4L6 4L0 12Z', '#f6a23c') + E(0, 15, 3.5, 5, '#ef5b55') + eyes(12, -4, 3.3) + cheeks(20, 6, 4.5); }],
    ['Dê con', function(){ var c = '#eee8de'; return both(function(k){ return L('M' + (k * 10) + ' -24Q' + (k * 18) + ' -40 ' + (k * 26) + ' -30', '#b9a283', 5) + G(E(0, 0, 12, 5.5, rg(c), OL), k * 28, -8, 1, k * 18); }) + E(0, 0, 23, 29, rg(c, .1), OL) + P('M-6 26Q0 42 6 26Z', '#d8ccb8') + E(0, 16, 14, 10, '#f8f1e6') + C(-4, 15, 1.4, INK) + C(4, 15, 1.4, INK) + eyes(10, -4, 3.3) + cheeks(16, 5, 4); }],
    ['Chuột nhắt', function(){ var c = '#c3bfcc'; return both(function(k){ return C(k * 24, -22, 15, rg(c)) + C(k * 24, -22, 9, '#f6b8c4'); }) + E(0, 6, 28, 25, rg(c)) + C(0, 14, 3.6, '#f08a9a') + L('M-8 14h-16M-8 17l-15 4M8 14h16M8 17l15 4', dk(c, .35), 1.2) + eyes(11, 2, 3.2) + cheeks(18, 11, 4) + mw(19, 2.6); }],
    ['Thỏ nâu', function(){ return rabbit('#dcb894'); }]
  ];
  function fishBody(){ return 'M-30 0Q-14 -28 16 -20Q38 -12 40 0Q38 12 16 20Q-14 28 -30 0Z'; }
  var SEA = [
    ['Cá xanh', function(){ var c = '#6fb6e8'; return P('M-24 0L-44 -18Q-36 0 -44 18Z', rg(dk(c, .05))) + P('M-6 -22Q4 -36 16 -20Z', dk(c, .1)) + P(fishBody(), rg(c)) + L('M-6 -7q5 7 0 14M3 -9q5 9 0 18', lt(c, .45), 1.8) + eye1(22, -4, 4) + E(25, 6, 4, 2.5, PINK, 'opacity=".55"') + L('M33 6q3 2 5 0', INK, 1.4); }],
    ['Cá hề', function(){ var c = '#f68a45', cp = clip(fishBody()); return P('M-24 0L-44 -18Q-36 0 -44 18Z', rg(c)) + P('M-6 -22Q4 -36 16 -20Z', dk(c, .08)) + P(fishBody(), rg(c)) + '<g clip-path="' + cp + '">' + R(-14, -30, 9, 60, 0, '#fff', 'stroke="' + INK + '" stroke-width="1.6"') + R(9, -30, 7, 60, 0, '#fff', 'stroke="' + INK + '" stroke-width="1.6"') + '</g>' + eye1(25, -4, 3.8) + E(28, 6, 3.6, 2.3, PINK, 'opacity=".6"'); }],
    ['Bạch tuộc', function(){ var c = '#c995da', s = ''; for (var i = 0; i < 5; i++) { var x = -22 + i * 11; s += L('M' + x + ' 4q' + (i % 2 ? 7 : -7) + ' 14 0 24q-4 8 4 10', dk(c, .06), 8.5); } return s + P('M-30 10Q-32 -36 0 -38Q32 -36 30 10Q16 16 0 14Q-16 16 -30 10Z', rg(c)) + C(-15, -22, 3, lt(c, .4)) + C(11, -27, 2.4, lt(c, .4)) + eyes(10, -6, 3.6) + cheeks(18, 3, 4.5) + sm(5, 4); }],
    ['Cua đỏ', function(){ var c = '#f27a6a', d = dk(c, .1); return L('M-24 16l-14 8M-27 9l-16 3M24 16l14 8M27 9l16 3', d, 4) + both(function(k){ return L('M' + (k * 20) + ' 0L' + (k * 31) + ' -12', c, 5.5) + G(E(0, -5, 6.5, 10, rg(c)) + E(6, 4, 5, 7.5, rg(c)), k * 35, -20, 1, k * 30) + L('M' + (k * 8) + ' -8v-10', d, 3) + C(k * 8, -21, 5.5, '#fff', OL) + C(k * 8, -20.4, 2.8, INK); }) + E(0, 8, 30, 20, rg(c)) + cheeks(16, 12, 4) + sm(11, 5); }],
    ['Cá voi', function(){ var c = '#6e9fd9'; return L('M-14 -30q-2-8-8-12M-14 -30q2-8 8-12M-14 -30v-12', '#8fcdf2', 2.6) + G(E(-6, 0, 9, 4.5, rg(c)) + E(6, 0, 9, 4.5, rg(c)), 40, -18, 1, -35) + P('M-42 6Q-40 -26 -2 -26Q28 -26 36 -6Q42 18 8 24Q-32 26 -42 6Z', rg(c)) + P('M-34 14Q0 30 36 6Q34 20 8 24Q-24 25 -34 14Z', lt(c, .55)) + eye1(-18, -6, 3.4) + E(-22, 3, 4.5, 2.8, PINK, 'opacity=".55"') + L('M-36 6q6 4 12 2', INK, 1.8); }],
    ['Rùa biển', function(){ var c = '#7cc17a', sk = '#c2e1a6'; return E(-20, 18, 8, 6, rg(sk)) + E(20, 18, 8, 6, rg(sk)) + P('M-34 10l-10 4l9 2z', sk) + C(34, 2, 11, rg(sk)) + eye1(37, -1, 2.6) + E(39, 6, 2.8, 1.8, PINK, 'opacity=".6"') + P('M-32 12Q-32 -28 0 -28Q32 -28 32 12Z', rg(c)) + R(-34, 8, 68, 8, 4, dk(c, .12)) + P('M-9 -12L0 -18L9 -12L9 -1L0 4L-9 -1Z', lt(c, .3)) + L('M-9 -12L-20 -16M9 -12L20 -16M-9 -1L-24 4M9 -1L24 4M0 4V8', lt(c, .3), 2); }],
    ['Sao biển', function(){ var c = '#f6b357'; return rstar(36, 16, rg(c), 9, c) + C(-16, -12, 1.8, lt(c, .5)) + C(18, -10, 1.8, lt(c, .5)) + C(-10, 20, 1.8, lt(c, .5)) + C(12, 22, 1.8, lt(c, .5)) + C(0, -26, 1.8, lt(c, .5)) + eyes(6.5, -2, 2.8) + cheeks(11, 4, 3) + sm(5, 3); }],
    ['Cá ngựa', function(){ var c = '#f7c95c'; return L('M2 22Q10 36 0 40Q-9 38 -4 31', dk(c, .05), 7) + E(-12, 6, 5, 9, lt(c, .3)) + E(2, 6, 13, 20, rg(c)) + L('M6 -6q4 6 0 12M6 10q4 6 0 12', lt(c, .45), 1.8) + C(3, -20, 12.5, rg(c)) + R(10, -24, 18, 8, 4, c) + P('M-8 -26l-5-4l2 6zM-10 -14l-6-2l4 5zM-12 -2l-6 0l5 4z', dk(c, .12)) + eye1(5, -22, 3) + E(8, -15, 3, 2, PINK, 'opacity=".6"'); }],
    ['Sứa hồng', function(){ var c = '#f3a3c6'; return L('M-18 4q-5 10 0 20t0 18M-6 6q5 10 0 20t0 16M6 6q-5 10 0 20t0 16M18 4q5 10 0 20t0 18', dk(c, .05), 3.2, 'opacity=".8"') + P('M-30 4Q-30 -34 0 -34Q30 -34 30 4Q22 10 15 4Q8 10 0 4Q-8 10 -15 4Q-22 10 -30 4Z', rg(c)) + L('M-20 -18q6-10 16-10', '#fff', 3, 'opacity=".6"') + eyes(10, -10, 3.3) + cheeks(17, -2, 4) + sm(-4, 3.6); }],
    ['Cá heo', function(){ var c = '#7fa9d6'; return G(E(-5, 0, 10, 4.5, rg(c)) + E(5, 0, 10, 4.5, rg(c)), -40, 2, 1, 60) + P('M-38 10Q-30 -24 6 -26Q26 -26 36 -14Q44 -10 46 -6Q40 -3 34 -5Q30 6 16 12Q-10 22 -38 10Z', rg(c)) + P('M-28 12Q0 18 32 -4Q28 8 16 12Q-8 20 -28 12Z', lt(c, .55)) + P('M-6 -24Q-2 -38 8 -40Q4 -30 6 -25Z', dk(c, .08)) + G(E(0, 0, 9, 4, dk(c, .08)), 6, 10, 1, 30) + eye1(22, -14, 2.8) + E(25, -7, 3.6, 2.2, PINK, 'opacity=".6"'); }],
    ['Cá nóc', function(){ var c = '#f5d36a', s = ''; for (var i = 0; i < 14; i++) { var a = i / 14 * 2 * Math.PI; s += G(P('M-4 0L0 -9L4 0Z', dk(c, .15)), Math.cos(a) * 30, Math.sin(a) * 30, 1, i / 14 * 360 + 90); } return s + E(-31, 6, 6, 10, dk(c, .1)) + C(0, 0, 30, rg(c)) + E(0, 14, 20, 12, lt(c, .5)) + eyes(10, -6, 3.4) + cheeks(17, 4, 4) + E(0, 11, 3, 2.6, INK); }],
    ['Vỏ sò', function(){ var c = '#f6b2a4', s = ''; for (var i = 1; i < 7; i++) { var a = Math.PI + i / 7 * Math.PI; s += L('M0 28L' + n(Math.cos(a) * 32) + ' ' + n(Math.sin(a) * 32 - 4), dk(c, .1), 1.6, 'opacity=".55"'); } return P('M-8 28h16l-3 9h-10z', dk(c, .1)) + P('M0 30L-34 -4Q-32 -34 0 -36Q32 -34 34 -4Z', rg(c)) + s + eyes(9, -8, 3) + cheeks(15, -1, 3.6) + sm(-3, 3); }]
  ];
  var GARDEN = [
    ['Bướm xinh', function(){ var a = '#f39ab4', b = '#f7c66a', d = '#5a4038'; return both(function(k){ return G(E(0, 0, 19, 14, rg(a)), k * 17, -10, 1, k * 30) + C(k * 20, -12, 4.5, lt(a, .55)) + G(E(0, 0, 12, 10, rg(b)), k * 13, 14, 1, k * -30); }) + E(0, 4, 4.5, 21, d) + C(0, -19, 7.5, d) + L('M-2 -25q-6-12-12-12M2 -25q6-12 12-12', d, 1.8) + C(-14, -37, 2.4, d) + C(14, -37, 2.4, d) + C(-2.8, -20, 1.5, '#fff') + C(2.8, -20, 1.5, '#fff'); }],
    ['Bọ rùa', function(){ var c = '#ef5d50', b = '#3e3436'; return L('M-26 0l-12-4M-28 14l-12 2M26 0l12-4M28 14l12 2', b, 2.6) + L('M-5 -32q-4-8-10-8M5 -32q4-8 10-8', b, 2) + C(0, -22, 13, b) + C(0, 6, 29, rg(c)) + L('M0 -22V35', b, 2.4) + C(-14, -3, 5, b) + C(14, -3, 5, b) + C(-12, 17, 4.4, b) + C(12, 17, 4.4, b) + C(-5, -25, 3, '#fff') + C(5, -25, 3, '#fff') + C(-5, -24.4, 1.6, INK) + C(5, -24.4, 1.6, INK); }],
    ['Ong mật', function(){ var body = 'M-30 6Q-30 -16 0 -16Q30 -16 30 6Q30 28 0 28Q-30 28 -30 6Z', cp = clip(body); return G(E(0, 0, 10, 15, '#e6f3ff', 'opacity=".9" stroke="#b8d2ec" stroke-width="1.4"'), -2, -22, 1, -20) + G(E(0, 0, 10, 15, '#e6f3ff', 'opacity=".9" stroke="#b8d2ec" stroke-width="1.4"'), 12, -22, 1, 20) + P('M28 4l10 2l-9 5z', INK) + P(body, rg('#ffd456')) + '<g clip-path="' + cp + '">' + R(0, -20, 7, 52, 0, '#4a3a34') + R(15, -20, 7, 52, 0, '#4a3a34') + '</g>' + G(eyes(5.5, 0, 2.8) + cheeks(9, 6, 3.2) + sm(6, 3), -15, 2) + L('M-20 -14q-4-10-9-10M-12 -16q0-10 4-12', '#4a3a34', 1.8); }],
    ['Ốc sên', function(){ var c = '#e9a06a', g = '#bfe3a8'; return L('M38 -6L36 -22M43 -6L47 -20', dk(g, .15), 2.6) + C(36, -23, 2.8, dk(g, .2)) + C(47, -21, 2.8, dk(g, .2)) + P('M-42 30Q-42 18 -24 18L24 18Q34 18 36 4L37 -6Q50 -8 48 6Q46 30 20 30Z', rg(g)) + C(-6, -2, 22, rg(c)) + L('M-6 -2m-3 0a3 3 0 1 1 6 0a8 8 0 1 1 -14 0a12 12 0 1 1 24 0', dk(c, .22), 2.4) + eye1(41, 2, 2.4) + E(44, 9, 3, 1.9, PINK, 'opacity=".6"'); }],
    ['Sâu xanh', function(){ var c = '#8ccf6e', xs = [-36, -22, -8, 6], ys = [18, 13, 16, 11], s = ''; xs.forEach(function(x, i){ s += C(x, ys[i] + 9, 2.4, dk(c, .3)) + C(x, ys[i], 11, rg(i % 2 ? c : lt(c, .15))) + C(x - 3, ys[i] - 4, 2.4, lt(c, .5)); }); return s + L('M20 -16l-4-12M30 -16l4-12', dk(c, .3), 2) + C(16, -29, 2.6, '#f39ab4') + C(34, -29, 2.6, '#f39ab4') + C(25, -4, 16, rg('#a7dc8a')) + G(eyes(5.5, -2, 2.8) + cheeks(10, 4, 3.4) + sm(5, 3), 25, -4); }],
    ['Chuồn chuồn', function(){ var c = '#5fb6c8', w = 'opacity=".85" stroke="#9fcfe0" stroke-width="1.3"'; return G(E(14, 0, 22, 6.5, '#e3f4fb', w), -6, -6, 1, -28) + G(E(14, 0, 22, 6.5, '#e3f4fb', w), -6, 6, 1, 28) + G(E(12, 0, 18, 5.5, '#eef8fc', w), 2, -4, 1, -8) + G(E(12, 0, 18, 5.5, '#eef8fc', w), 2, 4, 1, 8) + R(-8, -3.5, 52, 7, 3.5, rg(c)) + L('M6 -3v7M14 -3v7M22 -3v7M30 -3v7', dk(c, .15), 1.2) + E(-12, 0, 8, 6.5, rg(c)) + C(-26, 0, 9, rg(c)) + C(-29, -5, 4, INK) + C(-29, 5, 4, INK) + hl(-27.6, -6.4, 1.4) + hl(-27.6, 3.6, 1.4); }],
    ['Hoa hướng dương', function(){ var s = '', p = rg('#ffcf4a'); for (var i = 0; i < 16; i++) s += G(E(0, -27, 6.5, 13, p), 0, 0, 1, i * 22.5); s += C(0, 0, 18, rg('#9a5f34')); for (var j = 0; j < 9; j++) { var a = j * 40 * Math.PI / 180; s += C(Math.cos(a) * 10, Math.sin(a) * 10, 1.6, '#e2b073'); } return s + C(0, 0, 2, '#e2b073'); }],
    ['Hoa tulip', function(){ return L('M0 10V46', '#6fb36a', 4) + P('M0 42Q-22 32 -24 14Q-6 20 0 36Z', '#7cc174') + P('M0 42Q20 34 22 18Q6 22 0 36Z', '#8fcb84') + P('M-20 -26Q-22 6 0 12Q22 6 20 -26L10 -14L0 -30L-10 -14Z', rg('#f2788e')) + eyes(6.5, -4, 2.6) + cheeks(11, 2, 3) + sm(4, 2.6); }],
    ['Nấm đỏ', function(){ return P('M-12 4Q-14 32 -10 36H10Q14 32 12 4Z', rg('#f6ead6', .1), OL) + P('M-38 6Q-36 -34 0 -36Q36 -34 38 6Q20 12 0 10Q-20 12 -38 6Z', rg('#ee6a5a')) + C(-18, -14, 5, '#fff') + C(6, -24, 6, '#fff') + C(22, -8, 4.4, '#fff') + C(-4, -6, 3.6, '#fff') + eyes(5, 18, 2.6) + cheeks(9, 24, 2.8) + sm(25, 2.4); }],
    ['Chim sẻ', function(){ var c = '#7fb4e6'; return P('M-26 4L-44 -8L-40 12Z', dk(c, .1)) + L('M-2 28v9M6 28v9', '#e48f3a', 2.2) + E(0, 4, 30, 26, rg(c)) + E(6, 14, 18, 12.5, '#fbe6c8') + P('M-18 0Q-4 -8 6 4Q-4 18 -20 10Z', dk(c, .12)) + P('M28 -3L39 2L28 7Z', '#f4a33e') + eye1(16, -6, 3.4) + E(20, 4, 4, 2.6, PINK, 'opacity=".55"'); }],
    ['Ếch xanh', function(){ var c = '#8acb6a'; return both(function(k){ return C(k * 16, -20, 11, rg(c)) + C(k * 16, -21, 6, '#fff') + C(k * 16, -20, 3.4, INK) + hl(k * 16 + 1.3, -21.6, 1.3); }) + E(0, 6, 36, 26, rg(c)) + L('M-15 9q15 13 30 0', INK, 2.4) + cheeks(25, 9, 5); }],
    ['Hoa cúc', function(){ var s = ''; for (var i = 0; i < 12; i++) s += G(E(0, -25, 7.5, 15, '#fffdf8', OL), 0, 0, 1, i * 30); return s + C(0, 0, 15, rg('#ffc93e')) + eyes(5, -2, 2.4) + cheeks(9, 4, 2.6) + sm(4, 2.2); }]
  ];
  var SPACE = [
    ['Tên lửa', function(){ return G(P('M-8 28Q0 52 8 28Z', '#f7a33c') + P('M-4 28Q0 42 4 28Z', '#ffe17a') + both(function(k){ return P('M' + (k * 14) + ' 6L' + (k * 26) + ' 28L' + (k * 12) + ' 24Z', '#ef6f5e'); }) + P('M0 -40Q18 -26 16 6L14 26H-14L-16 6Q-18 -26 0 -40Z', rg('#f6f2ec', .1), OL) + P('M0 -40Q12 -31 14 -20H-14Q-12 -31 0 -40Z', '#ef6f5e') + C(0, -4, 9, rg('#5aa6d6'), 'stroke="#cfc8bf" stroke-width="3"') + hl(-3, -7, 2.4), 0, 0, 1, 30); }],
    ['Hành tinh', function(){ var c = '#b48be0', r = '#f2c36b'; return G(P('M-46 0A46 12 0 0 1 46 0', 'none', 'stroke="' + r + '" stroke-width="5"'), 0, 0, 1, -16) + C(0, 0, 26, rg(c)) + L('M-24 -8q24 6 48 0', lt(c, .3), 2.4, 'opacity=".7"') + eyes(9, -1, 3) + cheeks(15, 6, 3.6) + sm(6, 3) + G(P('M-46 0A46 12 0 0 0 46 0', 'none', 'stroke="' + r + '" stroke-width="5"'), 0, 0, 1, -16); }],
    ['Mặt trăng', function(){ return P('M8 -33A34 34 0 1 0 8 33A27 27 0 1 1 8 -33Z', rg('#ffd970')) + L('M-22 -4q4 3 8 0', INK, 2) + E(-20, 6, 4, 2.4, PINK, 'opacity=".6"') + sm(14, 3, -16) + G(rstar(7, 3.2, '#ffe39a', 2), 26, -18) + G(rstar(5, 2.4, '#ffe39a', 2), 30, 10); }],
    ['Mặt trời', function(){ var s = ''; for (var i = 0; i < 12; i++) s += G(R(-4, -46, 8, 14, 4, '#ffb84a'), 0, 0, 1, i * 30); return s + C(0, 0, 28, rg('#ffd34f')) + eyes(10, -4, 3.2) + cheeks(17, 6, 4.4) + sm(8, 6); }],
    ['Ngôi sao', function(){ return rstar(38, 18, rg('#ffd34f'), 8, '#ffcf45') + eyes(7, -1, 3) + cheeks(12, 6, 3.2) + sm(7, 3.2); }],
    ['Phi hành gia', function(){ return L('M20 -30l7-10', '#b8b1a8', 2.4) + C(28, -41, 3.4, '#ef6f5e') + R(-20, 24, 40, 12, 6, '#d8d2ca') + C(0, -2, 32, rg('#f7f5f2', .1), OL) + E(0, 0, 23, 19, '#2f4a7a') + E(0, 3, 16, 14, '#f7d2b4') + P('M-16 -2Q-14 -14 0 -14Q14 -14 16 -2Q8 -8 0 -8Q-8 -8 -16 -2Z', '#6b4330') + eyes(6, 2, 2.6) + cheeks(10, 8, 3) + sm(9, 2.4) + E(0, 0, 23, 19, '#bfe0ff', 'opacity=".22"') + L('M-15 -10q6-8 16-9', '#fff', 3, 'opacity=".7"'); }],
    ['Bạn ngoài hành tinh', function(){ var c = '#9bd47a'; return L('M-10 -24L-16 -40M10 -24L16 -40', dk(c, .2), 2.6) + C(-16, -41, 4, '#f7a6c6') + C(16, -41, 4, '#f7a6c6') + E(0, 2, 32, 30, rg(c)) + both(function(k){ return E(k * 11, -2, 7, 9, INK) + hl(k * 11 + 2.4, -6, 2.4); }) + cheeks(20, 12, 4) + sm(14, 4); }],
    ['Đĩa bay', function(){ return P('M-14 10L-24 42H24L14 10Z', '#ffe7a0', 'opacity=".55"') + P('M-17 -6Q-17 -30 0 -30Q17 -30 17 -6Z', '#bfe6f5') + G(eyes(4.5, -14, 2.4) + sm(-9, 2.4), 0, 0) + L('M-9 -22q4-5 9-5', '#fff', 2.4, 'opacity=".8"') + E(0, 0, 40, 12, rg('#c9c3d6')) + E(0, -4, 30, 5, '#ebe6f2') + C(-24, 4, 3, '#ffd34f') + C(-8, 8, 3, '#ffd34f') + C(8, 8, 3, '#ffd34f') + C(24, 4, 3, '#ffd34f'); }],
    ['Sao chổi', function(){ return P('M-44 36Q-12 8 2 -12L14 0Q-6 18 -44 36Z', '#ffd77a', 'opacity=".5"') + P('M-34 22Q-8 0 4 -14L10 -8Q-8 8 -34 22Z', '#ffe9b0', 'opacity=".8"') + G(rstar(20, 9.5, rg('#ffd34f'), 6, '#ffcf45') + eyes(4, 0, 2) + sm(4, 2), 14, -14); }],
    ['Trái đất', function(){ var cp = clip('M-32 0a32 32 0 1 0 64 0a32 32 0 1 0 -64 0'); return C(0, 0, 32, rg('#5fa8e0')) + '<g clip-path="' + cp + '">' + P('M-34 -14Q-20 -24 -10 -16Q-4 -6 -16 0Q-26 6 -34 0Z', '#86c66d') + P('M10 -30Q24 -26 26 -14Q20 -6 10 -10Q4 -20 10 -30Z', '#86c66d') + P('M4 16Q18 10 30 18Q26 32 12 32Q2 26 4 16Z', '#86c66d') + '</g>' + eyes(8, 2, 3) + cheeks(14, 9, 3.6) + sm(10, 3); }],
    ['Vệ tinh', function(){ var pn = R(-48, -9, 26, 18, 2, '#5c86c4') + L('M-39 -9v18M-31 -9v18M-48 0h26', '#9fc0ea', 1.2); return pn + G(pn, 0, 0, '-1 1') + L('M-22 0H22', '#a8a29a', 3) + R(-13, -13, 26, 26, 7, rg('#e2ddd5', .12), OL) + L('M0 -13V-24', '#a8a29a', 2.4) + P('M-8 -24Q0 -34 8 -24Z', '#ef6f5e') + eyes(5, -2, 2.4) + sm(5, 2.4); }],
    ['Kính thiên văn', function(){ return L('M-4 10L-20 42M-4 10L12 42M-4 10V42', '#8a5a3c', 3.2) + G(R(-34, -9, 56, 18, 7, rg('#7f8fd0')) + R(18, -12, 12, 24, 4, dk('#7f8fd0', .15)) + R(-40, -6, 8, 12, 3, dk('#7f8fd0', .2)), 0, -4, 1, -28) + G(rstar(6, 2.6, '#ffd34f', 2), 30, -36) + G(rstar(4, 2, '#ffd34f', 2), 40, -16); }]
  ];
  function wheel(x, y, r){ return C(x, y, r, '#4a3e3c') + C(x, y, r * .45, '#e2ddd5'); }
  var CARS = [
    ['Ô tô đỏ', function(){ var c = '#ef6f5e'; return P('M-42 14V2Q-42 -6 -32 -8L-20 -10L-10 -26Q-6 -30 0 -30H18Q24 -30 28 -24L34 -10Q44 -8 44 2V14Q44 18 40 18H-38Q-42 18 -42 14Z', rg(c)) + P('M-6 -24H6V-10H-14Z', '#d6eef8') + P('M10 -24H18Q20 -24 21 -22L26 -10H10Z', '#d6eef8') + L('M8 -10V14', dk(c, .15), 1.6) + E(41, 0, 3, 4, '#ffe07a') + wheel(-24, 18, 10) + wheel(24, 18, 10); }],
    ['Xe buýt', function(){ var c = '#ffcc4d'; return R(-44, -26, 88, 46, 10, rg(c)) + R(-38, -18, 14, 14, 3, '#d6eef8') + R(-20, -18, 14, 14, 3, '#d6eef8') + R(-2, -18, 14, 14, 3, '#d6eef8') + R(16, -18, 10, 30, 3, '#d6eef8') + R(30, -18, 10, 16, 3, '#d6eef8') + R(-44, 4, 88, 5, 0, dk(c, .12)) + E(42, 12, 2.6, 3.4, '#fff3b0') + wheel(-26, 20, 9) + wheel(26, 20, 9); }],
    ['Tàu hoả', function(){ return C(-30, -36, 6, '#eceff3') + C(-20, -42, 7, '#eceff3') + C(-7, -46, 8, '#eceff3') + R(-32, -28, 10, 18, 2, '#4a3e3c') + R(-42, -12, 50, 28, 11, rg('#ef6f5e')) + R(4, -30, 34, 46, 6, rg('#5aa6d6')) + R(0, -36, 42, 8, 4, dk('#5aa6d6', .2)) + R(12, -22, 18, 14, 3, '#d6eef8') + P('M-42 8L-50 22H-40Z', '#4a3e3c') + wheel(-28, 20, 8) + wheel(-8, 20, 8) + wheel(24, 18, 11); }],
    ['Máy bay', function(){ return P('M-38 -8L-46 -30H-34L-22 -10Z', '#ef6f5e') + P('M-2 -8L-12 -24H-4L10 -8Z', dk('#5aa6d6', .12)) + P('M-40 0Q-40 -10 -30 -10H28Q42 -10 46 0Q42 10 28 10H-30Q-40 10 -40 0Z', rg('#f4f1ec', .1), OL) + P('M32 -8Q40 -6 43 -1H32Z', '#9fd2ee') + C(-22, -1, 2.6, '#9fd2ee') + C(-12, -1, 2.6, '#9fd2ee') + C(-2, -1, 2.6, '#9fd2ee') + C(8, -1, 2.6, '#9fd2ee') + C(18, -1, 2.6, '#9fd2ee') + P('M-6 4L-20 28H-8L12 4Z', '#5aa6d6'); }],
    ['Thuyền buồm', function(){ return P('M-46 30Q-34 24 -23 30T0 30T23 30T46 30V40H-46Z', '#9fd2ee') + L('M0 12V-40', '#8a5a3c', 3) + P('M4 -38Q30 -10 34 8H4Z', rg('#fff7ec', .1), OL) + P('M-4 -30Q-26 -6 -28 8H-4Z', rg('#ffd36a')) + P('M0 -41l11 3l-11 3z', '#5aa6d6') + P('M-38 12H38L28 28H-28Z', rg('#ef6f5e')) + C(-14, 20, 3, '#fff3e6') + C(0, 20, 3, '#fff3e6') + C(14, 20, 3, '#fff3e6'); }],
    ['Xe đạp', function(){ var c = '#5fc0b3'; return C(-24, 14, 15, 'none', 'stroke="' + INK + '" stroke-width="4"') + C(24, 14, 15, 'none', 'stroke="' + INK + '" stroke-width="4"') + C(-24, 14, 3, INK) + C(24, 14, 3, INK) + L('M-24 14L-6 -10H18L24 14M-6 -10L0 14L18 -10M0 14H-24', c, 4.5) + L('M-12 -17h12', INK, 4.5) + L('M-6 -10L-6 -16', c, 3.5) + L('M18 -10L14 -22H22', INK, 3.5) + R(20, -36, 18, 13, 3, '#e8b26e') + C(25, -38, 4, '#f39ab4') + C(32, -38, 3.4, '#ffd34f'); }],
    ['Xe cứu hoả', function(){ var c = '#ef5b4f'; return R(-44, -14, 64, 34, 6, rg(c)) + P('M18 -26H32Q40 -26 42 -16L46 -4V20H18Z', rg(c)) + P('M24 -20H32Q36 -20 38 -12L40 -6H24Z', '#d6eef8') + R(-42, -25, 56, 7, 2, '#e2ddd5') + L('M-34 -25v7M-24 -25v7M-14 -25v7M-4 -25v7M6 -25v7', '#b9b2a8', 1.6) + R(25, -33, 9, 7, 2, '#5aa6d6') + R(-44, 4, 90, 4, 0, '#fff', 'opacity=".75"') + wheel(-28, 20, 9) + wheel(-6, 20, 9) + wheel(30, 20, 9); }],
    ['Trực thăng', function(){ var c = '#ffb84a'; return L('M-10 -2L-42 -8', dk(c, .05), 7) + C(-43, -10, 8, 'none', 'stroke="#4a3e3c" stroke-width="2.4"') + L('M-30 -34H40', '#4a3e3c', 3.4) + L('M4 -26v-8', '#4a3e3c', 4) + L('M-14 26H28M-6 14v12M20 14v12', '#4a3e3c', 3) + P('M-20 -2Q-20 -26 6 -26Q32 -26 34 -4Q34 14 10 14H-8Q-20 14 -20 -2Z', rg(c)) + P('M10 -22Q28 -22 30 -6H10Z', '#d6eef8'); }],
    ['Máy cày', function(){ var c = '#7cc174'; return C(24, -26, 5, '#eceff3') + C(30, -34, 6, '#eceff3') + R(20, -20, 5, 18, 2, '#4a3e3c') + R(-14, -4, 52, 20, 5, rg(c)) + P('M-32 -2V-34H-2L4 -2Z', rg(c)) + P('M-26 -28H-6L-3 -8H-26Z', '#d6eef8') + C(-18, 14, 18, '#4a3e3c') + C(-18, 14, 8, '#ffcc4d') + C(28, 20, 11, '#4a3e3c') + C(28, 20, 5, '#ffcc4d'); }],
    ['Xe máy', function(){ var c = '#5aa6d6'; return wheel(-26, 20, 10) + wheel(28, 20, 10) + P('M-38 14Q-40 -2 -20 -4H2Q8 -4 10 4L14 14Z', rg(c)) + P('M22 -26L32 14H22L15 -20Z', rg(c)) + L('M16 -26h13', INK, 3.5) + R(-32, -12, 28, 7, 3.5, '#4a3e3c') + E(33, -16, 3, 4, '#fff3b0'); }],
    ['Tàu ngầm', function(){ var c = '#ffcc4d'; return C(-46, -14, 3, '#cfe9f7') + C(-40, -24, 4, '#cfe9f7') + C(-48, -32, 2.4, '#cfe9f7') + E(-44, 3, 3, 9, '#4a3e3c') + L('M8 -30V-42H17', dk(c, .25), 3) + R(-10, -30, 24, 18, 6, rg(c)) + R(-40, -14, 80, 34, 17, rg(c)) + C(-20, 3, 6, '#9fd2ee', 'stroke="#d39a2a" stroke-width="3"') + C(0, 3, 6, '#9fd2ee', 'stroke="#d39a2a" stroke-width="3"') + C(20, 3, 6, '#9fd2ee', 'stroke="#d39a2a" stroke-width="3"'); }],
    ['Khinh khí cầu', function(){ return L('M-9 18L-8 31M9 18L8 31', '#8a5a3c', 1.6) + R(-10, 30, 20, 13, 3, '#c58c5a') + P('M0 22Q-34 0 -34 -20Q-34 -46 0 -46Q34 -46 34 -20Q34 0 0 22Z', rg('#ef6f5e')) + P('M0 22Q-14 0 -14 -20Q-14 -46 0 -46Q14 -46 14 -20Q14 0 0 22Z', rg('#ffd36a')) + L('M-24 -36q8-8 16-8', '#fff', 2.6, 'opacity=".6"'); }]
  ];
  var THEMES = [
    { k: 'rung', t: 'Rừng xanh muông thú', icons: FOREST },
    { k: 'bien', t: 'Biển xanh', icons: SEA },
    { k: 'vuon', t: 'Vườn hoa, côn trùng', icons: GARDEN },
    { k: 'vutru', t: 'Vũ trụ', icons: SPACE },
    { k: 'nongtrai', t: 'Nông trại', icons: FARM },
    { k: 'xeco', t: 'Xe cộ', icons: CARS }
  ];
  function th(k){ for (var i = 0; i < THEMES.length; i++) if (THEMES[i].k === k) return THEMES[i]; return THEMES[0]; }
  function iconBody(k, i){ var T = th(k).icons, x = T[((i % T.length) + T.length) % T.length]; return x[1](); }
  function icon(k, i, size){ var b = iconBody(k, i); return '<svg viewBox="-50 -50 100 100" width="' + (size || 100) + '" height="' + (size || 100) + '" aria-hidden="true">' + flush() + b + '</svg>'; }
  function iconName(k, i){ var T = th(k).icons; return T[((i % T.length) + T.length) % T.length][0]; }

  /* ================= 5 BẢNG MÀU ================= */
  var PALS = [
    { k: 'ngoc', t: 'Xanh ngọc', bg: '#f5fbf8', a: '#3fa59b', b: '#f2a65a', c: '#f4c95d', ink: '#1f4b47', sub: '#4d6b67', leaf: '#6dbb8a' },
    { k: 'dao', t: 'Hồng đào', bg: '#fff7f4', a: '#e48a9c', b: '#f6c06b', c: '#9fd1c4', ink: '#6b3543', sub: '#8a5a66', leaf: '#8cc59a' },
    { k: 'nang', t: 'Vàng nắng', bg: '#fffaf0', a: '#f0a53a', b: '#5fb3a6', c: '#ef7f6a', ink: '#6a4120', sub: '#7d5a3c', leaf: '#86c070' },
    { k: 'nau', t: 'Kem nâu', bg: '#fbf6ee', a: '#b98a62', b: '#d9a05b', c: '#8fb08a', ink: '#5a3e2b', sub: '#7a5f4b', leaf: '#93b07f' },
    { k: 'navy', t: 'Xanh navy', bg: '#f4f7fc', a: '#3f6db3', b: '#f2bf4f', c: '#e98a8a', ink: '#1f3561', sub: '#4b5f83', leaf: '#6fb08f' }
  ];
  PALS.forEach(function(p){ p.a2 = lt(p.a, .78); p.b2 = lt(p.b, .75); p.soft = lt(p.a, .9); p.leaf2 = mix(p.leaf, p.a, .18); p.leaf3 = lt(p.leaf, .35); });

  /* ================= HOẠ TIẾT TRANG TRÍ ================= */
  function leaf(Ln, c){ return P('M0 0Q' + n(Ln * .3) + ' ' + n(-Ln * .34) + ' ' + n(Ln) + ' 0Q' + n(Ln * .3) + ' ' + n(Ln * .34) + ' 0 0Z', rg(c)) + L('M' + n(Ln * .06) + ' 0Q' + n(Ln * .5) + ' ' + n(-Ln * .02) + ' ' + n(Ln * .84) + ' 0', lt(c, .4), n(Ln * .022), 'opacity=".8"'); }
  function sprig(len, c, cnt, seed, curve){ var r = rnd(seed), s = L('M0 0Q' + n(len * .5) + ' ' + n(-(curve || len * .12)) + ' ' + n(len) + ' 0', dk(c, .15), n(len * .016 + 1)); for (var i = 1; i <= cnt; i++) { var t = i / (cnt + 1), x = len * t, y = -(curve || len * .12) * 2 * t * (1 - t), side = i % 2 ? -1 : 1; s += G(leaf(len * (.2 + r() * .08) * (1 - t * .35), i % 3 ? c : lt(c, .15)), x, y, 1, side * (38 + r() * 18)); } return s + G(leaf(len * .2, c), len, 0, 1, -6); }
  function flower(r, c, cc){ var s = '', g = rg(c, .1); for (var i = 0; i < 5; i++) { var a = (i * 72 - 90) * Math.PI / 180; s += C(Math.cos(a) * r * .55, Math.sin(a) * r * .55, r * .5, g); } return s + C(0, 0, r * .34, cc || '#ffd56a') + C(-r * .08, -r * .1, r * .12, '#fff', 'opacity=".6"'); }
  function daisy(r, c, cc){ var s = ''; for (var i = 0; i < 10; i++) s += G(E(0, -r * .62, r * .2, r * .42, c, OL), 0, 0, 1, i * 36); return s + C(0, 0, r * .3, rg(cc || '#ffc93e')); }
  function bud(r, c){ return P('M0 ' + n(r) + 'Q' + n(-r * .9) + ' 0 ' + n(-r * .55) + ' ' + n(-r * .7) + 'L' + n(-r * .2) + ' ' + n(-r * .35) + 'L0 ' + n(-r) + 'L' + n(r * .2) + ' ' + n(-r * .35) + 'L' + n(r * .55) + ' ' + n(-r * .7) + 'Q' + n(r * .9) + ' 0 0 ' + n(r) + 'Z', rg(c)); }
  function cloud(w, c){ var g = rg(c || '#ffffff', .06); return '<g opacity=".95">' + C(-w * .26, -w * .12, w * .2, g) + C(0, -w * .22, w * .26, g) + C(w * .26, -w * .1, w * .18, g) + R(-w * .46, -w * .16, w * .92, w * .16, w * .08, g) + '</g>'; }
  function bubble(r, c){ return C(0, 0, r, lt(c, .7), 'opacity=".55" stroke="' + lt(c, .3) + '" stroke-width="' + n(r * .1 + .6) + '"') + P('M' + n(-r * .55) + ' ' + n(-r * .1) + 'A' + n(r * .58) + ' ' + n(r * .58) + ' 0 0 1 ' + n(-r * .1) + ' ' + n(-r * .55), 'none', 'stroke="#fff" stroke-width="' + n(r * .16) + '" stroke-linecap="round"'); }
  function spark(r, c){ return P('M0 ' + n(-r) + 'Q' + n(r * .16) + ' ' + n(-r * .16) + ' ' + n(r) + ' 0Q' + n(r * .16) + ' ' + n(r * .16) + ' 0 ' + n(r) + 'Q' + n(-r * .16) + ' ' + n(r * .16) + ' ' + n(-r) + ' 0Q' + n(-r * .16) + ' ' + n(-r * .16) + ' 0 ' + n(-r) + 'Z', c); }
  function heart(r, c){ return P('M0 ' + n(r * .9) + 'C' + n(-r * 1.3) + ' ' + n(-r * .1) + ' ' + n(-r * .7) + ' ' + n(-r * 1.1) + ' 0 ' + n(-r * .45) + 'C' + n(r * .7) + ' ' + n(-r * 1.1) + ' ' + n(r * 1.3) + ' ' + n(-r * .1) + ' 0 ' + n(r * .9) + 'Z', c); }
  function bush(w, c){ var g = rg(c); return C(-w * .28, -w * .16, w * .24, g) + C(w * .02, -w * .26, w * .3, g) + C(w * .3, -w * .14, w * .22, g) + R(-w * .5, -w * .16, w, w * .16, w * .08, g); }
  function tree(h, c, tc){ var g = rg(c); return R(-h * .05, -h * .42, h * .1, h * .42, h * .03, tc || '#a8754e') + C(-h * .2, -h * .55, h * .22, g) + C(h * .16, -h * .6, h * .22, g) + C(0, -h * .8, h * .26, g) + C(-h * .1, -h * .78, h * .06, '#fff', 'opacity=".22"'); }
  function pine(h, c){ var g = rg(c); return R(-h * .04, -h * .18, h * .08, h * .18, 2, '#a8754e') + P('M0 ' + n(-h) + 'L' + n(h * .22) + ' ' + n(-h * .62) + 'H' + n(h * .12) + 'L' + n(h * .3) + ' ' + n(-h * .32) + 'H' + n(h * .16) + 'L' + n(h * .36) + ' ' + n(-h * .16) + 'H' + n(-h * .36) + 'L' + n(-h * .16) + ' ' + n(-h * .32) + 'H' + n(-h * .3) + 'L' + n(-h * .12) + ' ' + n(-h * .62) + 'H' + n(-h * .22) + 'Z', g, 'stroke="' + c + '" stroke-width="' + n(h * .05) + '" stroke-linejoin="round"'); }
  function band(W, h, c1, c2, seed, bumps){ var r = rnd(seed), m = bumps || Math.max(3, Math.round(W / 260)), d = 'M0 0V' + n(-h * .55); for (var j = 0; j < m; j++) { var x0 = W * j / m, x1 = W * (j + 1) / m, hh = h * (.7 + r() * .3); d += 'C' + n(x0 + (x1 - x0) * .2) + ' ' + n(-hh * 1.05) + ' ' + n(x0 + (x1 - x0) * .8) + ' ' + n(-hh * 1.05) + ' ' + n(x1) + ' ' + n(-h * (.5 + r() * .12)); } return P(d + 'V0Z', lg(c1, c2)); }
  function grass(W, y, c, seed){ var r = rnd(seed), s = ''; for (var x = 20; x < W; x += 34 + r() * 40) { var hh = 10 + r() * 14; s += L('M' + n(x) + ' ' + n(y) + 'q-2 ' + n(-hh * .6) + ' -6 ' + n(-hh) + 'M' + n(x) + ' ' + n(y) + 'q2 ' + n(-hh * .7) + ' 7 ' + n(-hh * .9), c, 2.4, 'opacity=".75"'); } return s; }
  function seaweed(h, c){ return L('M0 0q' + n(-h * .12) + ' ' + n(-h * .2) + ' 0 ' + n(-h * .4) + 't0 ' + n(-h * .4) + 't0 ' + n(-h * .2), c, n(h * .1)) + L('M' + n(h * .12) + ' 0q' + n(h * .14) + ' ' + n(-h * .16) + ' 0 ' + n(-h * .32) + 't0 ' + n(-h * .32), lt(c, .2), n(h * .08)); }
  function coral(h, c){ var w = n(h * .11); return L('M0 0V' + n(-h * .55) + 'M0 ' + n(-h * .3) + 'Q' + n(-h * .32) + ' ' + n(-h * .4) + ' ' + n(-h * .3) + ' ' + n(-h * .82) + 'M0 ' + n(-h * .45) + 'Q' + n(h * .3) + ' ' + n(-h * .5) + ' ' + n(h * .28) + ' ' + n(-h) + 'M' + n(-h * .3) + ' ' + n(-h * .62) + 'L' + n(-h * .48) + ' ' + n(-h * .74) + 'M' + n(h * .26) + ' ' + n(-h * .74) + 'L' + n(h * .42) + ' ' + n(-h * .82) + 'M0 ' + n(-h * .55) + 'L' + n(h * .02) + ' ' + n(-h * .72), c, w); }
  function planet(r, c, rc){ return G(P('M' + n(-r * 1.7) + ' 0A' + n(r * 1.7) + ' ' + n(r * .42) + ' 0 0 1 ' + n(r * 1.7) + ' 0', 'none', 'stroke="' + rc + '" stroke-width="' + n(r * .16) + '"'), 0, 0, 1, -18) + C(0, 0, r, rg(c)) + L('M' + n(-r * .9) + ' ' + n(-r * .3) + 'q' + n(r * .9) + ' ' + n(r * .25) + ' ' + n(r * 1.8) + ' 0', lt(c, .3), n(r * .09), 'opacity=".7"') + G(P('M' + n(-r * 1.7) + ' 0A' + n(r * 1.7) + ' ' + n(r * .42) + ' 0 0 0 ' + n(r * 1.7) + ' 0', 'none', 'stroke="' + rc + '" stroke-width="' + n(r * .16) + '"'), 0, 0, 1, -18); }
  function fence(w, h, c){ var s = R(0, -h * .7, w, h * .12, 3, c) + R(0, -h * .35, w, h * .12, 3, c); for (var x = 6; x < w; x += h * .45) s += P('M' + n(x) + ' 0V' + n(-h * .86) + 'L' + n(x + h * .1) + ' ' + n(-h) + 'L' + n(x + h * .2) + ' ' + n(-h * .86) + 'V0Z', c, 'stroke="' + dk(c, .12) + '" stroke-width="1.2"'); return s; }
  function barn(w, c){ var h = w * .8; return P('M0 ' + n(-h * .62) + 'L' + n(w * .5) + ' ' + n(-h) + 'L' + n(w) + ' ' + n(-h * .62) + 'V0H0Z', rg(c)) + P('M' + n(-w * .06) + ' ' + n(-h * .58) + 'L' + n(w * .5) + ' ' + n(-h * 1.04) + 'L' + n(w * 1.06) + ' ' + n(-h * .58), 'none', 'stroke="#fff6ec" stroke-width="' + n(w * .06) + '" stroke-linejoin="round" stroke-linecap="round"') + R(w * .3, -h * .42, w * .4, h * .42, 3, '#fff6ec') + L('M' + n(w * .3) + ' ' + n(-h * .42) + 'L' + n(w * .7) + ' 0M' + n(w * .7) + ' ' + n(-h * .42) + 'L' + n(w * .3) + ' 0', dk(c, .1), n(w * .03)) + C(w * .5, -h * .66, w * .07, '#fff6ec'); }
  function house(w, c, rc){ var h = w * .9; return R(w * .08, -h * .58, w * .84, h * .58, 4, rg(c, .08)) + P('M0 ' + n(-h * .55) + 'L' + n(w * .5) + ' ' + n(-h) + 'L' + n(w) + ' ' + n(-h * .55) + 'Z', rc, 'stroke="' + rc + '" stroke-width="' + n(w * .05) + '" stroke-linejoin="round"') + R(w * .4, -h * .3, w * .2, h * .3, w * .04, dk(rc, .1)) + R(w * .16, -h * .45, w * .16, w * .16, 3, '#d6eef8') + R(w * .68, -h * .45, w * .16, w * .16, 3, '#d6eef8'); }
  function sun(r){ var s = ''; for (var i = 0; i < 12; i++) s += G(R(-r * .1, -r * 1.55, r * .2, r * .38, r * .1, '#ffc65a', 'opacity=".85"'), 0, 0, 1, i * 30); return s + C(0, 0, r, rg('#ffd85f')) + eyes(r * .34, -r * .1, r * .1) + cheeks(r * .56, r * .22, r * .14) + sm(r * .3, r * .2); }
  function bird(s, c){ return L('M' + n(-s) + ' 0q' + n(s * .5) + ' ' + n(-s * .6) + ' ' + n(s) + ' 0q' + n(s * .5) + ' ' + n(-s * .6) + ' ' + n(s) + ' 0', c, n(s * .16 + 1)); }
  function bunting(W, y0, sag, cols, sz){ var s = L('M0 ' + y0 + 'Q' + n(W / 2) + ' ' + n(y0 + sag * 2) + ' ' + W + ' ' + y0, '#b9a58f', 2.4), m = Math.round(W / (sz * 1.5)); for (var i = 1; i < m; i++) { var t = i / m, x = W * t, y = y0 + sag * 2 * 2 * t * (1 - t) * 1, c = cols[i % cols.length]; s += P('M' + n(x - sz * .5) + ' ' + n(y) + 'H' + n(x + sz * .5) + 'L' + n(x) + ' ' + n(y + sz * 1.05) + 'Z', c, 'stroke="' + c + '" stroke-width="3" stroke-linejoin="round"'); s += C(x, y + sz * .35, sz * .1, '#fff', 'opacity=".6"'); } return s; }

  /* ---------- cụm góc theo chủ đề (góc trái trên ở 0,0, lan +x +y) ---------- */
  function cornerBits(k, p, side){
    var s = '';
    if (k === 'rung') {
      s += G(sprig(300, p.leaf2, 7, 3, 30), -10, 40, 1, 32) + G(sprig(250, p.leaf, 6, 5, 24), 30, -10, 1, 8) + G(sprig(200, p.leaf3, 5, 9, 18), -6, 70, 1, 64);
      s += G(leaf(150, p.leaf), -20, -10, 1, 40) + G(leaf(120, p.leaf2), 10, -20, 1, 18) + G(leaf(110, lt(p.leaf, .1)), -26, 20, 1, 70);
      s += G(flower(28, p.b), 92, 54) + G(flower(20, p.a2, p.b), 150, 26) + G(flower(17, '#fff7ef', p.c), 46, 120) + C(196, 52, 6, p.c) + C(208, 64, 5, p.c) + C(188, 66, 4.5, p.c);
      s += G(iconBody('rung', side > 0 ? 9 : 3), 118, 118, .62);
    } else if (k === 'bien') {
      s += G(sprig(260, p.leaf2, 7, 4, 24), -10, 40, 1, 36) + G(sprig(200, p.leaf, 5, 8, 18), 30, -10, 1, 10);
      s += G(seaweed(220, p.leaf2), 26, -30, 1, 150) + G(seaweed(170, p.leaf), 90, -30, 1, 170);
      s += G(coral(150, lt(p.b, .1)), 0, 30, 1, 120) + G(coral(110, p.a2), 40, 0, 1, 150);
      s += G(bubble(16, p.a), 170, 60) + G(bubble(10, p.a), 196, 96) + G(bubble(7, p.a), 150, 110) + G(bubble(12, p.a), 220, 40);
      s += G(iconBody('bien', side > 0 ? 6 : 11), 88, 120, .62) + G(iconBody('bien', side > 0 ? 0 : 9), 196, 150, .5, 0, side > 0 ? '' : '');
    } else if (k === 'vuon') {
      s += G(sprig(280, p.leaf, 7, 4, 26), -10, 30, 1, 28) + G(sprig(220, p.leaf2, 6, 8, 20), 30, -8, 1, 6) + G(leaf(130, p.leaf2), -14, -6, 1, 46);
      s += G(flower(34, p.a), 70, 46) + G(daisy(48, '#fffdf8', p.b), 134, 20) + G(flower(24, p.b, '#fff3d6'), 40, 120) + G(flower(18, p.c), 196, 40) + G(bud(16, p.a), 230, 18, 1, 40) + G(daisy(32, '#fffdf8', p.c), 100, 110);
      s += G(iconBody('vuon', 0), 210, 120, .55, -12);
    } else if (k === 'vutru') {
      s += G(planet(70, p.a, p.b), 70, 64) + G(spark(16, p.b), 200, 40) + G(spark(10, p.c), 166, 132) + G(rstar(12, 5.5, p.b, 4), 240, 92) + C(130, 168, 4, p.a2) + C(240, 150, 3, p.c) + C(28, 170, 5, p.b2) + G(rstar(8, 3.6, p.c, 3), 60, 196);
      s += L('M0 240Q160 230 300 40', p.a2, 2.6, 'stroke-dasharray="2 12" opacity=".9"') + (side < 0 ? G(iconBody('vutru', 2), 190, 190, .7) : G(iconBody('vutru', 4), 190, 190, .55, 12));
    } else if (k === 'nongtrai') {
      s += G(sprig(260, p.leaf2, 7, 3, 26), -10, 30, 1, 30) + G(sprig(200, p.leaf, 6, 7, 20), 20, -10, 1, 6) + G(leaf(120, p.leaf), -16, -8, 1, 44);
      s += G(flower(22, p.b), 70, 40) + G(flower(16, '#fff7ef', p.c), 30, 110);
      if (side < 0) s += G(sun(50), 200, 110); else s += G(bird(18, p.ink), 210, 150, 1) + G(bird(12, p.ink), 250, 128) + G(cloud(170, lt(p.a, .72)), 200, 90);
    } else if (k === 'xeco') {
      s += G(cloud(200, lt(p.a, .7)), 110, 100) + G(cloud(130, lt(p.b, .7)), 230, 180);
      if (side < 0) s += G(iconBody('xeco', 11), 230, 84, 1.25); else s += G(iconBody('xeco', 3), 240, 76, 1.2, -8);
      s += G(bird(12, p.ink), 50, 170) + G(bird(9, p.ink), 80, 156);
    }
    return s;
  }
  /* ---------- dải cảnh đáy (đáy y=0) ---------- */
  function bottomBits(k, W, h, p, rich){
    var s = '', ic = function(i, x, y, sc, r){ return G(iconBody(k, i), x, y, sc, r); };
    var tk = rich ? 1 : .72;
    if (k === 'rung') {
      s += band(W, h * .95, lt(p.leaf, .45), lt(p.leaf, .25), 4) + G(tree(h * 2.1 * tk, p.leaf2), 60, -h * .3) + G(tree(h * 1.6 * tk, p.leaf), 150, -h * .2) + G(tree(h * 2 * tk, p.leaf2), W - 70, -h * .3) + G(pine(h * 1.5 * tk, p.leaf), W - 160, -h * .2);
      s += band(W, h * .55, lt(p.leaf, .2), p.leaf, 9) + G(bush(h * 1.1, p.leaf2), 250, -h * .3) + G(bush(h * .9, p.leaf), W - 260, -h * .3);
      if (rich) s += ic(0, 330, -h * .55, h / 120) + ic(7, W - 340, -h * .55, h / 120) + ic(8, W / 2 - 300, -h * .38, h / 160) + ic(2, W / 2 + 300, -h * .38, h / 160);
      s += G(flower(14, p.b), W * .28, -h * .18) + G(flower(12, '#fff7ef', p.c), W * .68, -h * .2) + grass(W, -2, dk(p.leaf, .1), 3);
    } else if (k === 'bien') {
      s += band(W, h * .9, lt(p.a, .75), lt(p.a, .6), 5, Math.round(W / 180));
      s += G(seaweed(h * 1.8 * tk, p.leaf2), 50, -h * .3) + G(seaweed(h * 1.4 * tk, p.leaf), 80, -h * .3) + G(coral(h * 1.3 * tk, lt(p.b, .1)), 150, -h * .3) + G(seaweed(h * 1.7 * tk, p.leaf2), W - 60, -h * .3) + G(coral(h * 1.2 * tk, p.c), W - 140, -h * .3) + G(seaweed(h * 1.2 * tk, p.leaf), W - 100, -h * .3);
      s += band(W, h * .45, '#f8e6c4', '#f1d6a6', 7);
      if (rich) s += ic(6, 280, -h * .32, h / 150) + ic(5, W - 300, -h * .38, h / 130) + ic(1, W / 2 - 330, -h * 1.1, h / 140) + ic(9, W / 2 + 330, -h * 1.05, h / 140, 0);
      s += G(iconBody('bien', 11), W * .38, -h * .2, h / 260) + G(bubble(10, p.a), 230, -h * 1.4) + G(bubble(7, p.a), 250, -h * 1.7) + G(bubble(9, p.a), W - 220, -h * 1.5);
    } else if (k === 'vuon') {
      s += band(W, h * .8, lt(p.leaf, .4), lt(p.leaf, .2), 6);
      var r = rnd(11);
      for (var x = 40; x < W; x += 70 + r() * 70) { var hh = h * (.5 + r() * .7), fx = x; s += L('M' + n(fx) + ' 0V' + n(-hh), dk(p.leaf, .1), 3) + G(leaf(hh * .4, p.leaf), fx, -hh * .4, 1, -40 - r() * 30); var cc = [p.a, p.b, '#fffdf8', p.c][Math.floor(r() * 4)]; s += cc === '#fffdf8' ? G(daisy(hh * .42, cc, p.b), fx, -hh) : r() > .5 ? G(flower(hh * .2, cc), fx, -hh) : G(bud(hh * .2, cc), fx, -hh); }
      s += band(W, h * .4, lt(p.leaf, .15), p.leaf, 8) + grass(W, -2, dk(p.leaf, .1), 6);
      if (rich) s += ic(1, 300, -h * .3, h / 170) + ic(3, W - 320, -h * .32, h / 150) + G(iconBody('vuon', 0), W / 2 - 360, -h * 1.5, h / 170, -10) + G(iconBody('vuon', 5), W / 2 + 360, -h * 1.5, h / 170, 10);
    } else if (k === 'vutru') {
      s += band(W, h * .9, lt(p.a, .7), lt(p.a, .55), 3) + band(W, h * .5, lt(p.a, .55), lt(p.a, .4), 8);
      s += E(W * .2, -h * .22, 40, 9, lt(p.a, .3), 'opacity=".5"') + E(W * .75, -h * .26, 52, 11, lt(p.a, .3), 'opacity=".5"') + E(W * .47, -h * .12, 28, 6, lt(p.a, .3), 'opacity=".5"');
      if (rich) s += ic(0, 170, -h * 1.15, h / 75) + ic(6, W - 200, -h * .6, h / 100) + ic(5, W / 2 - 340, -h * .5, h / 110) + ic(9, W / 2 + 340, -h * .5, h / 110);
      else s += ic(0, 110, -h * 1.0, h / 110);
      s += G(rstar(9, 4, p.b, 3), W * .33, -h * 1.2) + G(rstar(7, 3, p.c, 3), W * .63, -h * 1.4);
    } else if (k === 'nongtrai') {
      s += band(W, h * 1.1, lt(p.leaf, .45), lt(p.leaf, .3), 2) + G(tree(h * 2 * tk, p.leaf2), 80, -h * .5) + G(barn(h * 1.4 * tk, p.c), W - h * 2.1 * tk, -h * .45);
      s += G(fence(W, h * .55, '#f7ecd8'), 0, -h * .2) + band(W, h * .45, lt(p.leaf, .2), p.leaf, 9) + grass(W, -2, dk(p.leaf, .1), 9);
      if (rich) s += ic(1, 300, -h * .3, h / 130) + ic(3, W - 360, -h * .25, h / 160) + ic(0, W / 2 - 360, -h * .3, h / 140) + ic(2, W / 2 + 340, -h * .3, h / 140);
      s += G(flower(12, p.b), W * .3, -h * .1) + G(flower(10, '#fff7ef', p.c), W * .62, -h * .08);
    } else if (k === 'xeco') {
      s += band(W, h * 1.3, lt(p.leaf, .45), lt(p.leaf, .3), 3) + G(house(h * 1.1 * tk, '#fff6ec', p.c), 30, -h * .55) + G(tree(h * 1.6 * tk, p.leaf2), h * 1.5 * tk + 30, -h * .55) + G(house(h * .9 * tk, '#fff6ec', p.a), W - h * 1.1 * tk - 20, -h * .55) + G(tree(h * 1.4 * tk, p.leaf), W - h * 1.6 * tk - 20, -h * .55);
      s += R(0, -h * .62, W, h * .5, 0, '#cfc9c2') + R(0, -h * .62, W, h * .06, 0, '#e8e3dc') + L('M20 ' + n(-h * .37) + 'H' + W, '#fff', 4, 'stroke-dasharray="26 22"') + R(0, -h * .12, W, h * .12, 0, lt(p.leaf, .2));
      if (rich) s += ic(0, W / 2 - 330, -h * .58, h / 110) + ic(1, W / 2 + 330, -h * .6, h / 100) + ic(6, 300, -h * .58, h / 120) + ic(5, W - 300, -h * .55, h / 140);
      else s += ic(1, W * .5, -h * .58, h / 130);
    }
    return s;
  }
  /* nền trang: o.mode 'rich' (bảng cửa lớp) | 'frame' (trang tranh) | 'top' (bảng biểu, nhãn) */
  function bg(k, W, H, p, o){
    o = o || {};
    var ck = o.k || (o.mode === 'rich' ? 1 : o.mode === 'frame' ? .8 : .58), bh = o.band || (o.mode === 'rich' ? 150 : o.mode === 'frame' ? 110 : 0);
    var pt = id('pt'), body = '';
    DF.push('<pattern id="' + pt + '" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="4" cy="5" r="1.1" fill="' + dk(p.bg, .2) + '" opacity=".22"/><circle cx="15" cy="16" r=".9" fill="' + dk(p.bg, .2) + '" opacity=".18"/></pattern>');
    body += R(0, 0, W, H, 0, p.bg) + R(0, 0, W, H, 0, 'url(#' + pt + ')');
    body += C(W * .1, H * .12, W * .22, p.soft, 'opacity=".55"') + C(W * .92, H * .9, W * .2, lt(p.b, .88), 'opacity=".6"');
    if (k === 'vutru') { var r = rnd(21); for (var i = 0; i < 26; i++) { var x = r() * W, y = r() * H; body += r() > .55 ? G(spark(4 + r() * 6, i % 3 ? p.b2 : p.a2), x, y) : C(x, y, 1.6 + r() * 2, i % 2 ? p.b2 : p.a2); } }
    if (k === 'bien') { var r2 = rnd(31); for (var j = 0; j < 12; j++) body += G(bubble(4 + r2() * 8, p.a), r2() * W, H * .25 + r2() * H * .55, 1, 0, 'opacity=".7"'); }
    if (o.bunting) { var bw = W * .36, bc = [p.a, p.b, p.c, lt(p.a, .4), p.leaf]; body += G(bunting(bw, -4, 22, bc, o.bunting), W * .02, 0) + G(bunting(bw, -4, 22, bc.slice().reverse(), o.bunting), W * .98, 0, '-1 1'); }
    body += G(cornerBits(k, p, -1), 0, 0, ck) + G(G(cornerBits(k, p, 1), 0, 0, ck), W, 0, '-1 1');
    if (o.mode === 'rich') { var FL = { rung: [['vuon', 0], ['rung', 9], ['vuon', 9], ['vuon', 0]], bien: [['bien', 0], ['bien', 8], ['bien', 1], ['bien', 7]], vuon: [['vuon', 0], ['vuon', 2], ['vuon', 5], ['vuon', 0]], vutru: [['vutru', 4], ['vutru', 8], ['vutru', 7], ['vutru', 9]], nongtrai: [['vuon', 9], ['vuon', 0], ['vuon', 0], ['vuon', 9]], xeco: [['xeco', 7], ['vutru', 4], ['xeco', 11], ['xeco', 3]] }[k] || [];
      FL.forEach(function(f, i){ var lf = i % 2 === 0, x = lf ? 165 : W - 165, y = i < 2 ? H * .42 : H * .64, sc = i < 2 ? 1.15 : .9; if (i >= 2) x += lf ? 26 : -26; body += G(iconBody(f[0], f[1]), x, y, sc, (lf ? -1 : 1) * 8); }); }
    if (bh) body += G(bottomBits(k, W, bh, p, o.mode === 'rich'), 0, H);
    else if (!o.nob) body += G(G(cornerBits(k, p, 1), 0, 0, ck * .7), 0, H, '1 -1') + G(G(cornerBits(k, p, -1), 0, 0, ck * .7), W, H, '-1 -1');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" aria-hidden="true">' + flush() + body + '</svg>';
  }

  /* ================= BÉ (cho nội quy, thời gian biểu) ================= */
  var SKIN = '#f8d3b4', HAIR = '#5a3a2c';
  /* bé đứng, chân ở y=0, cao ~110. o: {shirt, girl, la, ra (góc tay, 0 = buông, 90 = ngang, 180 = giơ), lx, rx (thay bằng điểm tay)} */
  function kid(o){
    var sh = o.shirt || '#5fb3a6', s = '', hc = o.hair || HAIR, sk = o.skin || SKIN;
    function arm(side, ang, pt){ var sx = side * 15, sy = -66, ex, ey; if (pt) { ex = pt[0]; ey = pt[1]; } else { var a = (ang || 10) * Math.PI / 180; ex = sx + side * Math.sin(a) * 30; ey = sy + Math.cos(a) * 30; } return L('M' + n(sx) + ' ' + n(sy) + 'L' + n(ex) + ' ' + n(ey), sh, 9) + C(ex, ey, 5.4, sk); }
    s += R(-11, -26, 9, 26, 4.5, '#5b6f9a') + R(2, -26, 9, 26, 4.5, '#5b6f9a') + E(-7, -1, 7, 4, '#4a3e3c') + E(7, -1, 7, 4, '#4a3e3c');
    s += arm(-1, o.la, o.lp) + arm(1, o.ra, o.rp);
    s += o.girl ? P('M-15 -70Q0 -76 15 -70L22 -24H-22Z', rg(sh, .1)) : P('M-15 -70Q0 -76 15 -70L17 -24H-17Z', rg(sh, .1));
    if (o.girl) s += C(-20, -102, 8, hc) + C(20, -102, 8, hc) + L('M-24 -96l-4 6M24 -96l4 6', o.bow || '#f39ab4', 4);
    s += C(0, -94, 22, rg(sk, .06));
    s += o.girl ? P('M-23 -92Q-24 -118 0 -118Q24 -118 23 -92Q18 -104 6 -106Q-6 -98 -23 -92Z', hc) : P('M-22 -92Q-24 -118 0 -118Q22 -118 23 -96Q16 -106 4 -104Q-2 -110 -10 -102Q-14 -98 -22 -92Z', hc);
    if (o.shut) s += L('M-12 -92q4 3 8 0M4 -92q4 3 8 0', INK, 2); else s += eyes(8, -92, 2.6);
    s += cheeks(13, -85, 3.6) + (o.oh ? E(0, -82, 3, 3.4, '#c9605f') : sm(-83, 4));
    return s;
  }
  function frame(body, vw, vh){ return '<svg viewBox="0 0 ' + vw + ' ' + vh + '" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + flush() + body + '</svg>'; }
  function ground(p, w, y){ return E(w / 2, y, w * .44, 12, lt(p.leaf, .45)); }
  var RULES = [
    ['Chào cô, chào bạn', 'Con chào cô ạ!', function(p){ return ground(p, 240, 172) + G(kid({ shirt: p.a, girl: true, la: 8, rp: [26, -96], hair: '#3d2a22' }), 86, 170, 1.15) + G(kid({ shirt: p.c, ra: 10, lp: [-28, -94], hair: '#6b4330' }), 168, 172, .92) + G(heart(10, p.b), 126, 40) + G(heart(7, p.c), 150, 22) + G(spark(8, p.b), 40, 30); }],
    ['Xếp hàng ngay ngắn', 'Đi nhẹ, chờ đến lượt', function(p){ return ground(p, 240, 172) + G(kid({ shirt: p.c, la: 4, ra: 4, girl: true }), 186, 170, .82) + G(kid({ shirt: p.b, la: 4, ra: 4 }), 122, 171, .9) + G(kid({ shirt: p.a, la: 4, ra: 4, girl: true, hair: '#3d2a22' }), 54, 172, .98) + L('M196 50l14-6M200 62l16 0', p.a2, 4); }],
    ['Rửa tay sạch sẽ', 'Trước khi ăn, sau khi chơi', function(p){ return ground(p, 240, 172) + R(130, 92, 90, 16, 8, '#e8e3dc') + P('M140 108h70l-8 22h-54z', '#d8d2ca') + L('M196 92V60h-26v12', '#b9b2a8', 7) + L('M170 78v6M166 92v6M172 100v5', '#7cc3e6', 3) + G(kid({ shirt: p.a, lp: [52, -72], rp: [56, -70], girl: true }), 96, 172, 1) + G(bubble(9, p.a), 166, 64) + G(bubble(6, p.a), 186, 46) + G(bubble(5, p.a), 150, 44); }],
    ['Cất đồ chơi đúng chỗ', 'Chơi xong, cất gọn gàng', function(p){ return ground(p, 240, 172) + R(130, 110, 86, 60, 10, rg(p.b, .1)) + R(126, 104, 94, 14, 7, dk(p.b, .1)) + R(140, 88, 20, 20, 4, p.c) + C(184, 94, 12, p.a) + P('M196 70l10 18h-20z', p.leaf) + G(kid({ shirt: p.a, la: 10, rp: [44, -84], hair: '#3d2a22' }), 74, 172, 1.05) + R(108, 72, 18, 18, 4, p.leaf, 'transform="rotate(-12 117 81)"'); }],
    ['Nói nhỏ nhẹ', 'Giọng nói dịu dàng', function(p){ return ground(p, 240, 172) + G(kid({ shirt: p.c, la: 8, rp: [4, -82], girl: true, oh: true }), 110, 172, 1.08) + L('M164 52q10 10 0 20M176 44q16 18 0 36', p.a, 4, 'opacity=".75"') + G(heart(8, p.b), 52, 46) + G(spark(7, p.a2), 190, 120); }],
    ['Chia sẻ cùng bạn', 'Cùng chơi, cùng vui', function(p){ return ground(p, 240, 172) + G(kid({ shirt: p.a, la: 8, rp: [34, -64] }), 78, 172, 1) + G(kid({ shirt: p.b, girl: true, ra: 8, lp: [-34, -64], hair: '#3d2a22' }), 164, 172, 1) + C(121, 104, 15, rg(p.c)) + L('M108 98q13 8 26 0M121 89v30', '#fff', 2.4, 'opacity=".8"') + G(heart(9, p.c), 121, 40); }]
  ];
  function rule(i, p){ return frame(RULES[i][2](p), 240, 190); }
  var DAY = [
    ['Đón trẻ', function(p){ return R(18, 46, 84, 60, 6, rg('#fff6ec', .08), OL) + P('M10 50L60 14L110 50Z', p.a, 'stroke="' + p.a + '" stroke-width="6" stroke-linejoin="round"') + R(48, 72, 24, 34, 6, dk(p.b, .1)) + R(28, 62, 14, 12, 3, '#d6eef8') + R(78, 62, 14, 12, 3, '#d6eef8') + G(heart(6, p.c), 60, 38); }],
    ['Thể dục sáng', function(p){ return G(kid({ shirt: p.a, la: 160, ra: 160 }), 60, 116, .82) + L('M20 36l-8-6M100 36l8-6M22 60h-10M98 60h10', p.b, 4); }],
    ['Hoạt động học', function(p){ return P('M60 40Q40 30 14 34V96Q40 92 60 102Z', '#fff', OL) + P('M60 40Q80 30 106 34V96Q80 92 60 102Z', '#fffaf2', OL) + L('M60 40V102', dk(p.a, .1), 2) + L('M24 50h26M24 62h22M24 74h26M70 50h26M70 62h20', p.a2, 3) + R(74, 70, 18, 18, 4, p.b) + R(92, 78, 16, 16, 4, p.c); }],
    ['Chơi ngoài trời', function(p){ return G(tree(80, p.leaf), 30, 106) + L('M66 104V48h12', '#b9b2a8', 4) + P('M78 46Q98 70 110 104H98Q88 76 70 54Z', p.b) + L('M66 54h12M66 68h12M66 82h12M66 96h12', '#b9b2a8', 3) + C(60, 98, 7, p.c); }],
    ['Ăn trưa', function(p){ return L('M44 30q-6 8 0 16M60 26q-6 8 0 16M76 30q-6 8 0 16', '#c9c3bb', 3) + P('M18 60h84Q100 98 60 100Q20 98 18 60Z', rg(p.a, .1)) + E(60, 60, 42, 10, '#fffaf2') + C(46, 56, 8, '#fff') + C(60, 54, 9, '#fff') + C(74, 57, 7.5, '#fff') + C(64, 60, 4, p.c) + L('M84 30L104 58M92 28L108 54', '#b98a62', 3) + R(46, 98, 28, 6, 3, dk(p.a, .15)); }],
    ['Ngủ trưa', function(p){ return P('M18 76Q60 60 102 76V100H18Z', rg(p.a2, .05)) + E(36, 70, 16, 9, '#fff', OL) + C(40, 62, 10, rg(SKIN, .06)) + L('M35 62q2 2 4 0M42 62q2 2 4 0', INK, 1.4) + P('M28 70Q60 62 102 74V100H28Z', rg(p.a, .1)) + G(P('M8 -24A24 24 0 1 0 8 24A19 19 0 1 1 8 -24Z', rg('#ffd970')), 86, 36, .8) + '<text x="56" y="44" font-family="Lora,serif" font-weight="700" font-size="16" fill="' + p.a + '">z</text><text x="66" y="32" font-family="Lora,serif" font-weight="700" font-size="12" fill="' + p.a + '">z</text>'; }],
    ['Chơi chiều', function(p){ return R(18, 76, 26, 26, 5, p.b) + R(46, 76, 26, 26, 5, p.c) + R(32, 50, 26, 26, 5, p.leaf) + C(90, 86, 16, rg(p.a)) + L('M76 80q14 10 28 0M90 70v32', '#fff', 2.4, 'opacity=".8"') + G(spark(7, p.b), 92, 46); }],
    ['Trả trẻ', function(p){ return G(kid({ shirt: p.c, la: 8, ra: 170, girl: true }), 44, 112, .7) + G(house(50, '#fff6ec', p.a), 64, 104) + G(heart(7, p.b), 98, 40) + G(spark(6, p.a2), 16, 34); }]
  ];
  function day(i, p){ return frame(DAY[i % DAY.length][1](p), 120, 120); }
  function balloon(c){ return '<svg viewBox="0 0 40 60" width="100%" height="100%" aria-hidden="true">' + (function(){ var b = L('M20 40q-4 8 2 18', '#b9a58f', 1.4) + P('M20 42Q4 30 4 18Q4 2 20 2Q36 2 36 18Q36 30 20 42Z', rg(c)) + P('M17 42h6l-3 4z', dk(c, .1)) + L('M11 12q3-5 8-6', '#fff', 2.4, 'opacity=".6"'); return flush() + b; })() + '</svg>'; }
  function deco(k, i, p, size){ var b = i === 'flower' ? flower(30, p.a) : i === 'leaf' ? G(sprig(80, p.leaf, 4, 3, 10), -40, 10) : iconBody(k, i); return '<svg viewBox="-50 -50 100 100" width="' + (size || 60) + '" height="' + (size || 60) + '" aria-hidden="true">' + flush() + b + '</svg>'; }

  window.TTART = { THEMES: THEMES, PALS: PALS, icon: icon, iconName: iconName, bg: bg, rule: rule, RULES: RULES, day: day, DAY: DAY, balloon: balloon, deco: deco, mix: mix, lt: lt, dk: dk };
})();
