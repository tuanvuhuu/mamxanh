/* Trò chơi vận động: minh hoạ theo chủ đề, sơ đồ đội hình, phiếu A4, bộ lọc, PDF, chép nội dung */
(function(){
  var M = window.MAU, P = M.P, D = window.TROCHOI, e = M.esc, $ = function(i){ return document.getElementById(i); };
  var W = 1240, H = 1754;
  function r1(v){ return Math.round(v * 10) / 10; }

  /* ================= BẢNG MÀU THEO CHỦ ĐỀ ================= */
  var PAL = {
    9:  { a: '#f08a3c', a2: '#ffc879', b: '#5aaed0', b2: '#c4e5f3', lf: '#86bf7f', lf2: '#4f9a5c', ink: '#8f4314', wash: '#fff8ee', h1: '#e6f3de', h2: '#d2e8c8', fl: '#f6a6a0', fl2: '#fbd3cf' },
    10: { a: '#ea8a8f', a2: '#ffd3cc', b: '#5cbcb3', b2: '#cdeee9', lf: '#8cc39a', lf2: '#5c9f73', ink: '#a8484b', wash: '#fff7f3', h1: '#e3f4ed', h2: '#cbe9df', fl: '#f5b0c0', fl2: '#fde0e6' },
    11: { a: '#e27a8f', a2: '#f9c7d1', b: '#f0ae58', b2: '#fde3bd', lf: '#93bf86', lf2: '#5f9a5d', ink: '#9f3f56', wash: '#fff6f4', h1: '#f5ebe1', h2: '#eadccd', fl: '#f3a2b4', fl2: '#fcd9e1' },
    12: { a: '#4f86c6', a2: '#c3daf3', b: '#e0625a', b2: '#f8c8c2', lf: '#86b98a', lf2: '#55935e', ink: '#2c5a8f', wash: '#f6f9fd', h1: '#e3f0e1', h2: '#cde3cb', fl: '#f2c55c', fl2: '#fbe6ad' },
    1:  { a: '#64a84c', a2: '#d3eabf', b: '#f0bd45', b2: '#fbe6a6', lf: '#7fbf6a', lf2: '#4c8f45', ink: '#3b7231', wash: '#fbfcf3', h1: '#e3f1d3', h2: '#cfe5b9', fl: '#f5a05c', fl2: '#fcd9b8' },
    2:  { a: '#d6493c', a2: '#f6b6a8', b: '#e8b23c', b2: '#fbe2a0', lf: '#7aa86a', lf2: '#4e8250', ink: '#a92e25', wash: '#fff6ef', h1: '#fbeadf', h2: '#f3d8c8', fl: '#f4a3b5', fl2: '#fcd8e0' },
    3:  { a: '#e5963a', a2: '#fcdaa8', b: '#68b39d', b2: '#cbeadf', lf: '#8cc176', lf2: '#58974f', ink: '#9b5317', wash: '#fffaf0', h1: '#e6f2d7', h2: '#d0e7bd', fl: '#f7c45c', fl2: '#fde7b0' },
    4:  { a: '#3aa2c6', a2: '#c2e7f4', b: '#f2985f', b2: '#fcd8c0', lf: '#7cc0a0', lf2: '#4d9a7a', ink: '#1d6a86', wash: '#f4fbfd', h1: '#e0f2f2', h2: '#c8e6e8', fl: '#f7c948', fl2: '#fde9a8' },
    5:  { a: '#df6f97', a2: '#f9cadb', b: '#57ad86', b2: '#c9ead9', lf: '#6fb58a', lf2: '#3f8a61', ink: '#963b5e', wash: '#fffaf4', h1: '#e4f2e3', h2: '#cbe6cd', fl: '#f6c64f', fl2: '#fde7a6' }
  };

  /* ================= MINH HOẠ (SVG mềm, có chiều sâu) ================= */
  function A(id){ return 'url(#' + id + ')'; }
  function lin(id, c1, c2, x2, y2){ return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (x2 == null ? 0 : x2) + '" y2="' + (y2 == null ? 1 : y2) + '"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>'; }
  function rad(id, c1, c2, fx, fy){ return '<radialGradient id="' + id + '" cx="' + (fx || .4) + '" cy="' + (fy || .35) + '" r=".75"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></radialGradient>'; }
  function g(x, y, s, rot, inner, flip){ return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ')' + (rot ? ' rotate(' + rot + ')' : '') + (s !== 1 ? ' scale(' + (flip ? -s : s) + ' ' + s + ')' : (flip ? ' scale(-1 1)' : '')) + '">' + inner + '</g>'; }

  function defs(p, c){
    return '<defs>' +
      lin(p + 'lf', c.lf, c.lf2, 1, 1) + lin(p + 'lfb', '#b9dca6', c.lf, 1, 1) +
      rad(p + 'fl', '#fff', c.fl) + rad(p + 'fa', '#fff7ef', c.a) + rad(p + 'fb', '#ffffff', c.b) + rad(p + 'fy', '#fff8d6', '#f6c343') +
      rad(p + 'red', '#ff9a7a', '#d8392c') + rad(p + 'gold', '#fff3c4', '#e9b23a') + rad(p + 'sun', '#fff6c9', '#f8c446', .45, .4) +
      lin(p + 'cl', '#ffffff', '#e4f1f8') + lin(p + 'h1', c.h1, c.h2) + lin(p + 'h2', c.h2, c.lf) +
      rad(p + 'sk', '#ffe9d6', '#f6c9a3', .45, .4) + rad(p + 'wh', '#ffffff', '#e9e3dc') + lin(p + 'wa', '#d6eff9', '#7fc4e2') + lin(p + 'gr', '#9fd28e', '#5c9f55') +
      rad(p + 'pk', '#fff', '#f19bb5') + lin(p + 'bc', '#7dbb63', '#3f7f3c', 1, 1) +
      '</defs>';
  }
  /* Lá, cành */
  function leaf(p, x, y, rot, s, light){
    return g(x, y, s, rot, '<path d="M0 0C14-17 42-21 64 0C42 21 14 17 0 0Z" fill="' + A(p + (light ? 'lfb' : 'lf')) + '"/><path d="M5 0Q32-2 58 0" stroke="#fff" stroke-opacity=".45" stroke-width="2" fill="none" stroke-linecap="round"/>');
  }
  function sprig(p, x, y, rot, s, n, light){
    var o = '<path d="M0 0C40-6 90-4 150 6" stroke="' + '#6f9d5c' + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
    n = n || 5;
    for (var i = 0; i < n; i++) { var t = (i + 1) / (n + 1), lx = 150 * t, ly = -6 * Math.sin(t * 3) + 4 * t; o += leaf(p, lx, ly, i % 2 ? 38 : -38, .62 + .1 * (i % 3), light && i % 2); }
    o += leaf(p, 148, 6, 6, .7);
    return g(x, y, s, rot, o);
  }
  /* Hoa 5 cánh mềm */
  function flower(p, x, y, r, fill, center){
    var o = '';
    for (var i = 0; i < 5; i++) o += '<ellipse cx="0" cy="' + r1(-r * .52) + '" rx="' + r1(r * .42) + '" ry="' + r1(r * .55) + '" transform="rotate(' + (i * 72) + ')" fill="' + A(fill) + '"/>';
    o += '<circle r="' + r1(r * .26) + '" fill="' + (center || '#f7c948') + '"/><circle r="' + r1(r * .12) + '" fill="#e39a2d" opacity=".7"/>';
    return g(x, y, 1, 0, o);
  }
  function blossom(p, x, y, r, rot){ /* hoa đào */
    var o = '';
    for (var i = 0; i < 5; i++) o += '<path d="M0 0C' + r1(-r * .55) + ' ' + r1(-r * .35) + ' ' + r1(-r * .45) + ' ' + r1(-r * 1.05) + ' 0 ' + r1(-r * .92) + 'C' + r1(r * .45) + ' ' + r1(-r * 1.05) + ' ' + r1(r * .55) + ' ' + r1(-r * .35) + ' 0 0Z" transform="rotate(' + (i * 72) + ')" fill="' + A(p + 'pk') + '"/>';
    for (var j = 0; j < 7; j++) { var a = j * 51 * Math.PI / 180; o += '<line x1="0" y1="0" x2="' + r1(Math.cos(a) * r * .42) + '" y2="' + r1(Math.sin(a) * r * .42) + '" stroke="#c4416a" stroke-width="1.4"/><circle cx="' + r1(Math.cos(a) * r * .45) + '" cy="' + r1(Math.sin(a) * r * .45) + '" r="1.8" fill="#f1b437"/>'; }
    return g(x, y, 1, rot || 0, o);
  }
  function bud(x, y, r, col, rot){ return g(x, y, 1, rot || 0, '<ellipse rx="' + r + '" ry="' + r1(r * 1.25) + '" fill="' + col + '"/><path d="M' + (-r) + ' ' + r1(r * .6) + 'Q0 ' + r1(r * 1.8) + ' ' + r + ' ' + r1(r * .6) + '" fill="#7aa86a"/>'); }
  function cloud(p, x, y, s){ return g(x, y, s, 0, '<path d="M-70 20C-92 20-92-12-66-12C-62-40-24-46-10-26C0-50 46-50 52-18C78-20 86 20 58 20Z" fill="' + A(p + 'cl') + '"/><path d="M-62 14C-20 22 30 22 56 14" stroke="#cfe3ee" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>'); }
  function sun(p, x, y, r, face){
    var o = '';
    for (var i = 0; i < 12; i++) o += '<ellipse cx="0" cy="' + r1(-r * 1.38) + '" rx="' + r1(r * .13) + '" ry="' + r1(r * .26) + '" fill="#f9cf5c" transform="rotate(' + (i * 30) + ')"/>';
    o += '<circle r="' + r + '" fill="' + A(p + 'sun') + '"/>';
    if (face) o += '<circle cx="' + r1(-r * .32) + '" cy="' + r1(-r * .08) + '" r="' + r1(r * .08) + '" fill="#8a5a20"/><circle cx="' + r1(r * .32) + '" cy="' + r1(-r * .08) + '" r="' + r1(r * .08) + '" fill="#8a5a20"/><path d="M' + r1(-r * .3) + ' ' + r1(r * .22) + 'Q0 ' + r1(r * .5) + ' ' + r1(r * .3) + ' ' + r1(r * .22) + '" stroke="#8a5a20" stroke-width="' + r1(r * .07) + '" fill="none" stroke-linecap="round"/><circle cx="' + r1(-r * .55) + '" cy="' + r1(r * .2) + '" r="' + r1(r * .13) + '" fill="#f59a7a" opacity=".6"/><circle cx="' + r1(r * .55) + '" cy="' + r1(r * .2) + '" r="' + r1(r * .13) + '" fill="#f59a7a" opacity=".6"/>';
    return g(x, y, 1, 0, o);
  }
  function bird(p, x, y, s, col, flip){
    return g(x, y, s, 0, '<path d="M-30 4C-30-18 0-26 18-12C26-20 36-18 40-14C34-12 30-8 30-2C30 18 6 26-12 20C-20 28-34 30-40 26C-32 20-30 12-30 4Z" fill="' + col + '"/>' +
      '<path d="M-14-2C-4-22 16-20 14 0C8 8-6 8-14-2Z" fill="#fff" opacity=".55"/><circle cx="22" cy="-10" r="3" fill="#3b2a20"/><path d="M38-14l10 3-10 3z" fill="#f2a43a"/>', flip);
  }
  function butterfly(p, x, y, s, c1, c2, rot){
    return g(x, y, s, rot || 0, '<ellipse cx="-14" cy="-10" rx="16" ry="12" fill="' + c1 + '" transform="rotate(-25 -14 -10)"/><ellipse cx="14" cy="-10" rx="16" ry="12" fill="' + c1 + '" transform="rotate(25 14 -10)"/><ellipse cx="-10" cy="10" rx="10" ry="8" fill="' + c2 + '"/><ellipse cx="10" cy="10" rx="10" ry="8" fill="' + c2 + '"/><rect x="-2.5" y="-16" width="5" height="32" rx="2.5" fill="#6b4a36"/><path d="M-1-16Q-6-28-12-30M1-16Q6-28 12-30" stroke="#6b4a36" stroke-width="1.6" fill="none" stroke-linecap="round"/>');
  }
  function starLantern(p, x, y, s, rot){ /* đèn ông sao */
    var pts = [];
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 22 : 52; pts.push(r1(Math.cos(a) * rr) + ',' + r1(Math.sin(a) * rr)); }
    return g(x, y, s, rot || 0, '<line x1="0" y1="0" x2="0" y2="-120" stroke="#9a6a3a" stroke-width="4" stroke-linecap="round"/><polygon points="' + pts.join(' ') + '" fill="' + A(p + 'red') + '" stroke="#f0b44a" stroke-width="5" stroke-linejoin="round"/><circle r="9" fill="#ffe08a"/>' +
      '<path d="M-14 46q-3 18 0 30M0 50v32M14 46q3 18 0 30" stroke="#f0b44a" stroke-width="3" fill="none" stroke-linecap="round"/>');
  }
  function lantern(p, x, y, s){ /* đèn lồng đỏ */
    return g(x, y, s, 0, '<line x1="0" y1="-70" x2="0" y2="-44" stroke="#9a6a3a" stroke-width="3"/><rect x="-18" y="-48" width="36" height="10" rx="3" fill="' + A(p + 'gold') + '"/><ellipse cx="0" cy="0" rx="42" ry="40" fill="' + A(p + 'red') + '"/>' +
      '<path d="M-20-36Q-34 0-20 36M0-40V40M20-36Q34 0 20 36" stroke="#b72a20" stroke-width="2" fill="none" opacity=".5"/><rect x="-18" y="38" width="36" height="10" rx="3" fill="' + A(p + 'gold') + '"/><path d="M-6 48v30M0 48v34M6 48v30" stroke="#e9b23a" stroke-width="2.6" stroke-linecap="round"/>');
  }
  function balloon(p, x, y, s, col, rot){ return g(x, y, s, rot || 0, '<path d="M0 46Q-8 80 6 120" stroke="#b7a89a" stroke-width="2" fill="none"/><ellipse cx="0" cy="0" rx="34" ry="42" fill="' + col + '"/><ellipse cx="-12" cy="-16" rx="8" ry="13" fill="#fff" opacity=".45" transform="rotate(20 -12 -16)"/><path d="M-5 42h10l-5 7z" fill="' + col + '"/>'); }
  function ball(p, x, y, r, c1, c2){
    return g(x, y, 1, 0, '<circle r="' + r + '" fill="#fff"/><path d="M0 ' + (-r) + 'A' + r + ' ' + r + ' 0 0 1 ' + r1(r * .87) + ' ' + r1(r * .5) + 'Q0 ' + r1(r * .1) + ' 0 ' + (-r) + 'Z" fill="' + c1 + '"/><path d="M' + r1(-r * .87) + ' ' + r1(r * .5) + 'A' + r + ' ' + r + ' 0 0 0 ' + r1(r * .87) + ' ' + r1(r * .5) + 'Q0 ' + r1(r * .25) + ' ' + r1(-r * .87) + ' ' + r1(r * .5) + 'Z" fill="' + c2 + '" opacity=".9"/><circle r="' + r + '" fill="none" stroke="#000" stroke-opacity=".06" stroke-width="3"/><ellipse cx="' + r1(-r * .35) + '" cy="' + r1(-r * .4) + '" rx="' + r1(r * .2) + '" ry="' + r1(r * .12) + '" fill="#fff" opacity=".7" transform="rotate(-30 ' + r1(-r * .35) + ' ' + r1(-r * .4) + ')"/>');
  }
  function heart(x, y, s, col, rot){ return g(x, y, s, rot || 0, '<path d="M0 18C-30-2-24-30 0-16C24-30 30-2 0 18Z" fill="' + col + '"/><ellipse cx="-10" cy="-12" rx="5" ry="3" fill="#fff" opacity=".5" transform="rotate(-30 -10 -12)"/>'); }
  function house(p, x, y, s, wall, roof){
    return g(x, y, s, 0, '<rect x="-50" y="-40" width="100" height="80" rx="10" fill="' + wall + '"/><path d="M-66-34L0-86L66-34Q70-28 62-26H-62Q-70-28-66-34Z" fill="' + roof + '"/><rect x="-14" y="2" width="28" height="38" rx="12" fill="#a9724a"/><rect x="18" y="-24" width="22" height="20" rx="5" fill="#cfeaf5"/><rect x="-40" y="-24" width="22" height="20" rx="5" fill="#cfeaf5"/><circle cx="8" cy="22" r="2.4" fill="#f2d39a"/>');
  }
  function kid(p, x, y, s, shirt, hair, girl, flip){
    var o = '<path d="M-6 58v26M8 58v26" stroke="#7a5a48" stroke-width="7" stroke-linecap="round"/>' +
      (girl ? '<path d="M-22 60L-14 14H14L22 60Z" fill="' + shirt + '"/>' : '<rect x="-17" y="14" width="34" height="46" rx="12" fill="' + shirt + '"/>') +
      '<path d="M-15 22Q-32 30-36 6M15 22Q32 30 36 6" stroke="' + A(p + 'sk') + '" stroke-width="8" fill="none" stroke-linecap="round"/>' +
      '<circle cy="-8" r="24" fill="' + A(p + 'sk') + '"/>' +
      (girl ? '<path d="M-25-6C-30-36 26-42 25-8C18-22 0-26-16-18C-20-14-22-10-25-6Z" fill="' + hair + '"/><circle cx="-26" cy="-12" r="8" fill="' + hair + '"/><circle cx="26" cy="-12" r="8" fill="' + hair + '"/>' : '<path d="M-24-8C-28-38 26-40 24-10C14-20-4-24-24-8Z" fill="' + hair + '"/>') +
      '<circle cx="-8" cy="-6" r="2.8" fill="#3b2a20"/><circle cx="8" cy="-6" r="2.8" fill="#3b2a20"/><path d="M-6 4Q0 9 6 4" stroke="#b5533a" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="-14" cy="2" r="4" fill="#f59a7a" opacity=".5"/><circle cx="14" cy="2" r="4" fill="#f59a7a" opacity=".5"/>';
    return g(x, y, s, 0, o, flip);
  }
  function chick(p, x, y, s, flip){ return g(x, y, s, 0, '<ellipse cx="0" cy="8" rx="30" ry="26" fill="' + A(p + 'fy') + '"/><circle cx="16" cy="-18" r="18" fill="' + A(p + 'fy') + '"/><circle cx="22" cy="-22" r="2.8" fill="#3b2a20"/><path d="M33-18l11 4-11 4z" fill="#f08a3c"/><path d="M-12 4q8 12 20 2" stroke="#e6ad2f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-6 32v10M6 32v10" stroke="#f08a3c" stroke-width="3" stroke-linecap="round"/><circle cx="14" cy="-12" r="4" fill="#f59a7a" opacity=".5"/>', flip); }
  function cat(p, x, y, s, col, flip){
    return g(x, y, s, 0, '<path d="M30 40Q60 40 54 10" stroke="' + col + '" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="26" rx="30" ry="24" fill="' + col + '"/><path d="M-26-24L-22-52L-6-34ZM26-24L22-52L6-34Z" fill="' + col + '"/><circle cx="0" cy="-14" r="28" fill="' + col + '"/><ellipse cx="0" cy="-4" rx="14" ry="10" fill="#fff" opacity=".7"/>' +
      '<circle cx="-10" cy="-18" r="3" fill="#3b2a20"/><circle cx="10" cy="-18" r="3" fill="#3b2a20"/><path d="M-3-8h6l-3 3z" fill="#e57b8a"/><path d="M-16-6h-14M-16-2h-14M16-6h14M16-2h14" stroke="#7a5a48" stroke-width="1.4"/>', flip);
  }
  function fish(p, x, y, s, col, flip){ return g(x, y, s, 0, '<path d="M30 0L56-20Q50 0 56 20Z" fill="' + col + '"/><ellipse cx="0" cy="0" rx="36" ry="22" fill="' + col + '"/><ellipse cx="-4" cy="-6" rx="22" ry="9" fill="#fff" opacity=".35"/><circle cx="-20" cy="-4" r="4" fill="#fff"/><circle cx="-21" cy="-4" r="2.2" fill="#3b2a20"/><path d="M0-14q8 14 0 28M10-12q8 12 0 24" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/>', flip); }
  function rabbit(p, x, y, s, flip){ return g(x, y, s, 0, '<ellipse cx="-10" cy="-50" rx="9" ry="26" fill="#fff" stroke="#e8dcd2" stroke-width="2"/><ellipse cx="-10" cy="-48" rx="4" ry="18" fill="#f6b8c6"/><ellipse cx="10" cy="-52" rx="9" ry="26" fill="#fff" stroke="#e8dcd2" stroke-width="2" transform="rotate(12 10 -52)"/><ellipse cx="0" cy="26" rx="28" ry="24" fill="' + A(p + 'wh') + '"/><circle cx="0" cy="-12" r="24" fill="' + A(p + 'wh') + '"/><circle cx="-8" cy="-14" r="2.8" fill="#3b2a20"/><circle cx="8" cy="-14" r="2.8" fill="#3b2a20"/><path d="M-3-6h6l-3 3z" fill="#e57b8a"/><circle cx="-14" cy="-4" r="4" fill="#f59a7a" opacity=".45"/><circle cx="14" cy="-4" r="4" fill="#f59a7a" opacity=".45"/>', flip); }
  function car(p, x, y, s, col, flip){ return g(x, y, s, 0, '<path d="M-56 10V-6Q-56-14-46-16L-30-18L-16-38Q-12-42-4-42H22Q30-42 34-36L46-18Q58-16 58-4V10Z" fill="' + col + '"/><path d="M-12-34H2V-18H-24ZM8-34H24Q28-34 30-30L38-18H8Z" fill="#dff2fa"/><circle cx="-30" cy="12" r="13" fill="#4a3d38"/><circle cx="-30" cy="12" r="5" fill="#ddd"/><circle cx="32" cy="12" r="13" fill="#4a3d38"/><circle cx="32" cy="12" r="5" fill="#ddd"/><rect x="48" y="-12" width="8" height="6" rx="2" fill="#ffe08a"/>', flip); }
  function boat(p, x, y, s, col, sail, flip){ return g(x, y, s, 0, '<path d="M0-78V0" stroke="#9a6a3a" stroke-width="4"/><path d="M4-74Q44-40 40-6H4Z" fill="' + sail + '"/><path d="M-4-60Q-30-34-30-8H-4Z" fill="#fff" opacity=".9"/><path d="M-56 0H56Q46 26 30 26H-30Q-46 26-56 0Z" fill="' + col + '"/><path d="M-50 8H50" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>', flip); }
  function plane(p, x, y, s, col, rot){ return g(x, y, s, rot || 0, '<path d="M-60 0Q-60-12-40-12H40Q62-12 66 0Q62 12 40 12H-40Q-60 12-60 0Z" fill="#fff" stroke="#d9e6ee" stroke-width="2"/><path d="M-6-10L-26-44H-12L18-10ZM-6 10L-26 40H-12L18 10Z" fill="' + col + '"/><path d="M-54-10L-64-30H-52L-40-10Z" fill="' + col + '"/><circle cx="34" cy="-2" r="4" fill="#bfe3f2"/><circle cx="20" cy="-2" r="4" fill="#bfe3f2"/><circle cx="6" cy="-2" r="4" fill="#bfe3f2"/>'); }
  function rainbow(x, y, s){ var cs = ['#f4a3a3', '#f8c98a', '#f7e08a', '#a8d8a0', '#9fd0ec'], o = ''; cs.forEach(function(c, i){ var r = 80 - i * 11; o += '<path d="M' + (-r) + ' 0A' + r + ' ' + r + ' 0 0 1 ' + r + ' 0" stroke="' + c + '" stroke-width="11" fill="none"/>'; }); return g(x, y, s, 0, o); }
  function drop(p, x, y, s){ return g(x, y, s, 0, '<path d="M0-22C8-8 14 0 14 8A14 14 0 0 1-14 8C-14 0-8-8 0-22Z" fill="' + A(p + 'wa') + '"/><ellipse cx="-5" cy="6" rx="3" ry="5" fill="#fff" opacity=".6"/>'); }
  function umbrella(p, x, y, s, col, rot){ return g(x, y, s, rot || 0, '<path d="M0 0V54Q0 64-10 62" stroke="#7a5a48" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-60 0A60 54 0 0 1 60 0Q50-8 40 0Q30-8 20 0Q10-8 0 0Q-10-8-20 0Q-30-8-40 0Q-50-8-60 0Z" fill="' + col + '"/><path d="M0-54Q-24-30-20 0M0-54Q24-30 20 0" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/>'); }
  function lotus(p, x, y, s){
    return g(x, y, s, 0, '<path d="M0 0C-40-6-58-30-56-44C-36-40-16-26 0 0Z" fill="' + A(p + 'pk') + '"/><path d="M0 0C40-6 58-30 56-44C36-40 16-26 0 0Z" fill="' + A(p + 'pk') + '"/><path d="M0 0C-26-14-30-50-18-70C-4-56 4-30 0 0Z" fill="' + A(p + 'pk') + '"/><path d="M0 0C26-14 30-50 18-70C4-56-4-30 0 0Z" fill="' + A(p + 'pk') + '"/><path d="M0 0C-12-24-10-62 0-82C10-62 12-24 0 0Z" fill="#f7b5ca"/><path d="M0-6V-60" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>');
  }
  function lotusLeaf(p, x, y, s){ return g(x, y, s, 0, '<ellipse rx="60" ry="22" fill="' + A(p + 'bc') + '"/><path d="M0 0L-50-6M0 0L-30 16M0 0L30 16M0 0L50-6M0 0L0-20" stroke="#cfe8b9" stroke-opacity=".6" stroke-width="2"/>'); }
  function kite(p, x, y, s, c1, c2, rot){ return g(x, y, s, rot || 0, '<path d="M0-50L34 0L0 60L-34 0Z" fill="' + c1 + '"/><path d="M0-50L34 0L0 0Z" fill="' + c2 + '"/><path d="M0 0L-34 0L0 60Z" fill="' + c2 + '" opacity=".7"/><path d="M0 60Q-14 90 6 112Q22 132 4 156" stroke="#9a8a7a" stroke-width="2" fill="none"/><path d="M-4 92l-10-6v12zM10 128l10-6v12z" fill="' + c1 + '"/>'); }
  function flag(x, y, s){ var pts = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 6 : 15; pts.push(r1(38 + Math.cos(a) * rr) + ',' + r1(-62 + Math.sin(a) * rr)); }
    return g(x, y, s, 0, '<path d="M0 0V-96" stroke="#9a6a3a" stroke-width="4" stroke-linecap="round"/><path d="M2-94Q30-100 76-92V-34Q40-42 2-36Z" fill="#dc3b30"/><polygon points="' + pts.join(' ') + '" fill="#ffd84a"/>'); }
  function banhChung(p, x, y, s){ return g(x, y, s, 0, '<rect x="-40" y="-40" width="80" height="80" rx="10" fill="' + A(p + 'bc') + '"/><path d="M-40-14H40M-40 14H40M-14-40V40M14-40V40" stroke="#e9f3d4" stroke-width="4"/><rect x="-40" y="-40" width="80" height="80" rx="10" fill="none" stroke="#2f6a32" stroke-opacity=".3" stroke-width="2"/>'); }
  function envelope(p, x, y, s, col, rot){ return g(x, y, s, rot || 0, '<rect x="-42" y="-28" width="84" height="56" rx="6" fill="#fffaf0" stroke="#e7d6c2" stroke-width="2"/><path d="M-40-24L0 6L40-24" stroke="#e7d6c2" stroke-width="2.5" fill="none"/>' + heart(0, 6, .45, col)); }
  function helmet(p, x, y, s){ return g(x, y, s, 0, '<path d="M-44 6A44 42 0 0 1 44 6Z" fill="' + A(p + 'fy') + '"/><rect x="-56" y="2" width="112" height="12" rx="6" fill="#e9b23a"/><path d="M0-36V2" stroke="#fff" stroke-opacity=".6" stroke-width="6"/>'); }
  function blocks(x, y, s, c1, c2, c3){ return g(x, y, s, 0, '<rect x="-46" y="-30" width="44" height="44" rx="8" fill="' + c1 + '"/><rect x="2" y="-30" width="44" height="44" rx="8" fill="' + c2 + '"/><rect x="-22" y="-76" width="44" height="44" rx="8" fill="' + c3 + '"/><circle cx="-24" cy="-8" r="8" fill="#fff" opacity=".45"/><path d="M14-16h20M24-26v20" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/><path d="M-10-54l10-12 10 12z" fill="#fff" opacity=".5"/>'); }
  function apple(p, x, y, s, col){ return g(x, y, s, 0, '<path d="M0-26C-10-36-40-34-40-4C-40 22-18 40 0 30C18 40 40 22 40-4C40-34 10-36 0-26Z" fill="' + col + '"/><path d="M0-26Q2-40 8-46" stroke="#7a5a48" stroke-width="4" fill="none" stroke-linecap="round"/>' + leaf(p, 4, -36, -30, .4) + '<ellipse cx="-18" cy="-10" rx="6" ry="10" fill="#fff" opacity=".35" transform="rotate(20 -18 -10)"/>'); }
  function carrot(p, x, y, s, rot){ return g(x, y, s, rot || 0, '<path d="M-16-30Q0-36 16-30L4 50Q0 56-4 50Z" fill="#f2953e"/><path d="M-10-12h8M-6 8h8M-8 28h6" stroke="#d47426" stroke-width="2.5" stroke-linecap="round"/><path d="M0-32Q-14-58-20-60M0-32Q0-60 2-66M0-32Q14-56 22-58" stroke="#5c9f55" stroke-width="6" fill="none" stroke-linecap="round"/>'); }
  function tree(p, x, y, s){ return g(x, y, s, 0, '<path d="M-10 70L-6 0H6L10 70Z" fill="#a9724a"/><circle cx="0" cy="-30" r="52" fill="' + A(p + 'lf') + '"/><circle cx="-38" cy="-4" r="30" fill="' + A(p + 'lf') + '"/><circle cx="38" cy="-4" r="30" fill="' + A(p + 'lf') + '"/><circle cx="-16" cy="-52" r="14" fill="#fff" opacity=".18"/>' + ['-20,-30', '18,-46', '30,0', '-34,-2', '6,-10'].map(function(t){ var a = t.split(','); return '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="7" fill="#f26b5b"/>'; }).join('')); }
  function grass(x, y, s, col){ return g(x, y, s, 0, '<path d="M-14 0Q-16-18-22-26Q-8-16-6 0ZM-4 0Q-2-26 4-36Q4-16 6 0ZM6 0Q14-16 24-22Q14-10 14 0Z" fill="' + (col || '#7fb86a') + '"/>'); }
  function dots(list, col){ return list.map(function(d){ return '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="' + d[2] + '" fill="' + col + '" opacity="' + (d[3] || .5) + '"/>'; }).join(''); }

  /* Cụm góc: cành lá, hoa từ góc trang vào trong, phần dưới để trống */
  function cornerBase(p, c, mirror){
    var o = sprig(p, -10, 84, 8, 1.15, 5) + sprig(p, 60, -14, 52, 1.0, 4, 1) + sprig(p, -16, 190, -14, .8, 4, 1) +
      flower(p, 70, 84, 30, p + 'fl') + flower(p, 156, 40, 22, p + 'fl') + flower(p, 34, 168, 18, p + 'fa') +
      bud(206, 92, 8, c.fl, 30) + bud(118, 140, 7, c.fl, -20) + dots([[250, 60, 5], [230, 132, 4], [178, 170, 3.5], [96, 214, 4]], c.a);
    return mirror ? '<g transform="translate(' + W + ' 0) scale(-1 1)">' + o + '</g>' : o;
  }
  /* Dải cảnh dưới chân trang */
  function hills(p, c){
    return '<path d="M0 1608C160 1570 300 1582 430 1612C560 1640 700 1640 820 1616C960 1586 1100 1572 1240 1600V1754H0Z" fill="' + A(p + 'h1') + '"/>' +
      '<path d="M0 1662C140 1640 260 1652 380 1676C520 1702 720 1700 860 1680C1000 1660 1120 1652 1240 1668V1754H0Z" fill="' + A(p + 'h2') + '" opacity=".75"/>' +
      grass(140, 1630, 1, c.lf) + grass(420, 1636, .8, c.lf) + grass(820, 1634, .9, c.lf) + grass(1110, 1624, 1, c.lf) + grass(60, 1690, .9, c.lf2) + grass(1190, 1694, .9, c.lf2) +
      flower(p, 330, 1648, 12, p + 'fl') + flower(p, 900, 1650, 12, p + 'fa') + flower(p, 1000, 1690, 10, p + 'fl') + flower(p, 240, 1700, 10, p + 'fa');
  }

  var ART = {
    9: function(p, c){ return cornerBase(p, c) + cornerBase(p, c, 1) + starLantern(p, 1056, 176, .9, 12) + cloud(p, 360, 70, .6) + cloud(p, 860, 60, .5) + balloon(p, 200, 230, .8, c.b, -10) +
      hills(p, c) + kid(p, 140, 1560, 1.05, c.b, '#5a3a2a', 1) + kid(p, 232, 1566, .95, c.a, '#3b2a20', 0) + starLantern(p, 290, 1520, .55, 10) + house(p, 1070, 1580, .95, '#fff3df', c.a) + flag(1150, 1540, .6) + ball(p, 970, 1622, 22, c.a, c.b) + bird(p, 1000, 1470, .6, c.b) ; },
    10: function(p, c){ return cornerBase(p, c) + cornerBase(p, c, 1) + balloon(p, 1070, 150, .9, c.a, 8) + balloon(p, 1130, 200, .7, c.b, 14) + sun(p, 170, 175, 26, 1) + cloud(p, 900, 70, .5) +
      hills(p, c) + kid(p, 130, 1564, 1.05, c.a, '#3b2a20', 1) + kid(p, 226, 1570, .95, c.b, '#5a3a2a', 0, 1) + ball(p, 300, 1620, 24, c.a, c.b) + kid(p, 1030, 1566, 1, c.b, '#3b2a20', 0) + kid(p, 1120, 1560, 1.05, c.a, '#5a3a2a', 1, 1) + butterfly(p, 960, 1480, .9, c.fl, c.a2); },
    11: function(p, c){ return cornerBase(p, c) + cornerBase(p, c, 1) + heart(1060, 170, 1.2, c.a, 12) + heart(1130, 230, .8, c.fl, -10) + heart(190, 230, .8, c.a, -14) + cloud(p, 880, 70, .5) +
      hills(p, c) + house(p, 160, 1580, 1, '#fff3e6', c.a) + heart(250, 1500, .6, c.a) + kid(p, 1010, 1566, 1.05, c.a, '#3b2a20', 1) + kid(p, 1104, 1572, .9, c.b, '#5a3a2a', 0, 1) + flower(p, 1170, 1600, 18, p + 'fl') + butterfly(p, 320, 1520, .8, c.fl, c.b2); },
    12: function(p, c){ return cornerBase(p, c) + cornerBase(p, c, 1) + envelope(p, 1070, 180, 1, c.b, 10) + bird(p, 1140, 250, .55, c.a, 1) + sun(p, 170, 180, 24, 1) + cloud(p, 880, 66, .5) +
      hills(p, c) + helmet(p, 150, 1600, .9) + blocks(260, 1622, .9, c.a, c.b, '#f2c55c') + car(p, 1060, 1612, 1, c.b) + flag(1170, 1606, .7) + bird(p, 940, 1500, .6, c.a); },
    1: function(p, c){ return cornerBase(p, c) + cornerBase(p, c, 1) + apple(p, 1070, 180, .9, '#e8604f') + butterfly(p, 1150, 240, .8, c.b, c.a2, 12) + sun(p, 175, 180, 24, 1) + cloud(p, 880, 66, .5) +
      hills(p, c) + tree(p, 150, 1546, .95) + carrot(p, 270, 1610, .8, -18) + apple(p, 330, 1636, .5, '#f2b13e') + tree(p, 1090, 1550, .85) + carrot(p, 960, 1622, .7, 20) + butterfly(p, 900, 1500, .8, c.b, c.a2, -10); },
    2: function(p, c){ return cornerBase(p, c) + cornerBase(p, c, 1) + blossom(p, 90, 60, 26, 10) + blossom(p, 170, 130, 20, 40) + blossom(p, 1150, 60, 26, -10) + blossom(p, 1070, 130, 20, 20) + lantern(p, 1050, 230, .8) + lantern(p, 200, 250, .65) +
      hills(p, c) + banhChung(p, 150, 1600, .95) + banhChung(p, 238, 1626, .6) + kid(p, 1020, 1566, 1.05, c.a, '#3b2a20', 1) + kid(p, 1112, 1572, .95, c.b, '#3b2a20', 0, 1) + blossom(p, 330, 1640, 16, 0) + blossom(p, 900, 1660, 16, 30) + lantern(p, 960, 1480, .5); },
    3: function(p, c){ return cornerBase(p, c) + cornerBase(p, c, 1) + bird(p, 1060, 190, .9, c.b, 1) + butterfly(p, 190, 230, .9, c.a, c.fl2, -12) + cloud(p, 880, 66, .5) +
      hills(p, c) + cat(p, 150, 1584, .95, '#f1b06a') + chick(p, 260, 1622, .8) + chick(p, 320, 1640, .55, 1) + rabbit(p, 1080, 1590, 1) + fish(p, 960, 1654, .7, c.a) + butterfly(p, 900, 1500, .8, c.fl, c.a2); },
    4: function(p, c){ return cornerBase(p, c) + cornerBase(p, c, 1) + rainbow(1080, 220, .9) + cloud(p, 1080, 226, .8) + cloud(p, 180, 210, .7) + drop(p, 150, 260, .8) + drop(p, 200, 286, .6) + drop(p, 230, 252, .7) + plane(p, 860, 80, .6, c.a, -6) +
      hills(p, c) + '<path d="M0 1690C200 1676 340 1700 520 1700V1754H0Z" fill="' + A(p + 'wa') + '" opacity=".7"/>' + boat(p, 150, 1664, .9, c.b, c.a) + car(p, 1060, 1610, 1, c.a) + umbrella(p, 1160, 1560, .7, c.b, 10) + drop(p, 300, 1560, .7); },
    5: function(p, c){ return cornerBase(p, c) + cornerBase(p, c, 1) + kite(p, 1080, 150, .9, c.a, c.fl, 14) + sun(p, 175, 180, 26, 1) + bird(p, 900, 80, .5, c.b) + cloud(p, 360, 64, .5) +
      hills(p, c) + '<path d="M0 1688C180 1672 320 1694 500 1696V1754H0Z" fill="' + A(p + 'wa') + '" opacity=".6"/>' + lotusLeaf(p, 130, 1690, .9) + lotus(p, 150, 1670, .9) + lotusLeaf(p, 300, 1708, .6) + lotus(p, 300, 1696, .55) + kid(p, 1040, 1566, 1.05, c.b, '#3b2a20', 0) + kite(p, 1150, 1470, .6, c.fl, c.a, -10) + flag(1150, 1622, .65); }
  };
  function bgArt(m, p){
    var c = PAL[m];
    return '<svg class="tc-bg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" aria-hidden="true">' + defs(p, c) +
      '<rect width="' + W + '" height="' + H + '" fill="' + c.wash + '"/>' +
      '<circle cx="150" cy="140" r="260" fill="' + c.a2 + '" opacity=".22"/><circle cx="1100" cy="120" r="240" fill="' + c.b2 + '" opacity=".3"/><circle cx="620" cy="1760" r="420" fill="' + c.h1 + '" opacity=".5"/>' +
      '<rect x="30" y="30" width="' + (W - 60) + '" height="' + (H - 60) + '" rx="38" fill="none" stroke="' + c.a + '" stroke-opacity=".35" stroke-width="2.5" stroke-dasharray="2 12" stroke-linecap="round"/>' +
      ART[m](p, c) + '</svg>';
  }
  /* Biểu tượng nhỏ cho thẻ trò chơi */
  function icon(m, p){
    var c = PAL[m], f = {
      9: starLantern(p, 50, 44, .62, 10), 10: sun(p, 50, 50, 22, 1), 11: heart(50, 50, 1.6, c.a), 12: envelope(p, 50, 52, .9, c.b),
      1: apple(p, 50, 56, .9, '#e8604f'), 2: lantern(p, 50, 50, .62), 3: chick(p, 46, 56, .95), 4: boat(p, 50, 70, .62, c.b, c.a), 5: kite(p, 50, 42, .62, c.a, c.fl, 10)
    }[m];
    return '<svg viewBox="0 0 100 100" aria-hidden="true">' + defs(p, c) + '<circle cx="50" cy="50" r="48" fill="' + c.wash + '"/>' + f + '</svg>';
  }

  /* ================= SƠ ĐỒ ĐỘI HÌNH ================= */
  function dg(t, c){
    var o = '', K = [c.a, c.b, c.fl, c.lf];
    function kd(x, y, i, r){ r = r || 13; return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + K[(i || 0) % 4] + '"/><circle cx="' + r1(x - r * .32) + '" cy="' + r1(y - r * .12) + '" r="1.7" fill="#3b2a20"/><circle cx="' + r1(x + r * .32) + '" cy="' + r1(y - r * .12) + '" r="1.7" fill="#3b2a20"/><path d="M' + r1(x - r * .3) + ' ' + r1(y + r * .25) + 'q' + r1(r * .3) + ' ' + r1(r * .3) + ' ' + r1(r * .6) + ' 0" stroke="#3b2a20" stroke-width="1.5" fill="none" stroke-linecap="round"/>'; }
    function co(x, y){ return '<circle cx="' + x + '" cy="' + y + '" r="18" fill="' + c.ink + '"/><text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#fff" font-family="Lora,serif">Cô</text>'; }
    function ar(d, col){ return '<path d="' + d + '" stroke="' + (col || c.ink) + '" stroke-width="2.6" fill="none" stroke-dasharray="7 6" stroke-linecap="round" marker-end="url(#mk' + c.k + ')"/>'; }
    function line(x1, y1, x2, y2, col, w, dash){ return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (col || '#b9a99a') + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>'; }
    function txt(x, y, s, col){ return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="14" font-weight="600" fill="' + (col || '#7a6a5e') + '" font-family="Lora,serif">' + s + '</text>'; }
    function col2(x, n, i0){ var s = ''; for (var i = 0; i < n; i++) s += kd(x, 190 - i * 30, i0); return s; }
    function hoop(x, y, r, col){ return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 14) + '" fill="none" stroke="' + (col || c.b) + '" stroke-width="4"/>'; }
    function flg(x, y){ return line(x, y, x, y - 34, '#9a6a3a', 3) + '<path d="M' + (x + 1) + ' ' + (y - 34) + 'h22l-6 8 6 8h-22z" fill="' + c.a + '"/>'; }
    function start(y){ return line(66, y, 336, y, c.ink, 2.5, '2 8') + txt(34, y + 5, 'vạch', c.ink); }
    switch (t) {
      case 'tudo':
        o += '<rect x="30" y="20" width="300" height="190" rx="26" fill="' + c.b2 + '" opacity=".45"/>';
        [[80, 60], [150, 50], [240, 70], [290, 120], [100, 140], [190, 120], [250, 175], [120, 185], [60, 105]].forEach(function(q, i){ o += kd(q[0], q[1], i); });
        o += ar('M150 70q20 20 0 34') + ar('M262 82q20 14 18 30') + ar('M86 155q-20 10-14 26'); break;
      case 'doc2': o += col2(130, 5, 0) + col2(230, 5, 1) + co(180, 34) + txt(130, 222, 'Đội 1') + txt(230, 222, 'Đội 2') + '<circle cx="130" cy="44" r="10" fill="#fff" stroke="' + c.a + '" stroke-width="4"/><circle cx="230" cy="44" r="10" fill="#fff" stroke="' + c.b + '" stroke-width="4"/>'; break;
      case 'tiepsuc':
        o += start(150) + kd(120, 170, 0) + kd(120, 196, 0) + kd(240, 170, 1) + kd(240, 196, 1) +
          '<rect x="96" y="22" width="48" height="30" rx="10" fill="' + c.a2 + '"/><rect x="216" y="22" width="48" height="30" rx="10" fill="' + c.b2 + '"/>' + ar('M108 138V62') + ar('M132 62V136', c.b) + ar('M228 138V62') + ar('M252 62V136', c.b) + txt(180, 42, 'đích'); break;
      case 'ngang': for (var r = 0; r < 2; r++) for (var i = 0; i < 6; i++) o += kd(70 + i * 46, 120 + r * 50, i + r); o += co(180, 46); break;
      case 'hangngoi': for (var i2 = 0; i2 < 6; i2++) o += kd(70 + i2 * 46, 110, i2) + line(70 + i2 * 46 - 5, 126, 70 + i2 * 46 - 5, 160, '#c9b8a8', 4) + line(70 + i2 * 46 + 5, 126, 70 + i2 * 46 + 5, 160, '#c9b8a8', 4); o += co(180, 196) + ar('M100 186h40'); break;
      case 'hangnam': for (var r2 = 0; r2 < 2; r2++) { for (var i3 = 0; i3 < 4; i3++) o += (i3 ? line(84 + (i3 - 1) * 50, 70 + r2 * 80, 116 + (i3 - 1) * 50, 70 + r2 * 80, c.ink, 2.5) : '') + kd(70 + i3 * 50, 70 + r2 * 80, i3 + r2); } o += ar('M290 110h44'); break;
      case 'tron': for (var i4 = 0; i4 < 12; i4++) { var a = i4 * Math.PI / 6; o += kd(180 + Math.cos(a) * 82, 112 + Math.sin(a) * 82, i4); } o += co(180, 112); break;
      case 'trongiua': o += '<circle cx="180" cy="112" r="82" fill="' + c.b2 + '" opacity=".4"/>'; for (var i5 = 0; i5 < 12; i5++) { var a2 = i5 * Math.PI / 6; o += kd(180 + Math.cos(a2) * 86, 112 + Math.sin(a2) * 86, i5); } o += kd(166, 106, 1, 16) + '<rect x="152" y="98" width="28" height="7" rx="3" fill="' + c.ink + '"/>' + kd(208, 136, 2) + ar('M190 118q14 0 10 10'); break;
      case 'doi': for (var i6 = 0; i6 < 3; i6++) o += kd(80 + i6 * 100, 70, i6) + kd(80 + i6 * 100, 150, i6 + 1) + line(80 + i6 * 100, 86, 80 + i6 * 100, 134, c.ink, 2.5, '3 5') + kd(80 + i6 * 100, 70, i6); break;
      case 'ran': for (var i7 = 0; i7 < 6; i7++) o += kd(60 + i7 * 36, 150 - Math.sin(i7 * .9) * 22, i7) + (i7 ? line(60 + (i7 - 1) * 36 + 12, 150 - Math.sin((i7 - 1) * .9) * 22, 60 + i7 * 36 - 12, 150 - Math.sin(i7 * .9) * 22, c.ink, 2) : ''); o += kd(300, 60, 3, 16) + txt(300, 98, 'thầy thuốc') + txt(60, 196, 'đầu') + txt(240, 196, 'đuôi') + ar('M290 76q-30 40-42 66'); break;
      case 'duong': o += '<path d="M60 190C120 150 140 110 200 100S300 60 320 30" stroke="' + c.a2 + '" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M60 190C120 150 140 110 200 100S300 60 320 30" stroke="#fff" stroke-width="2" stroke-dasharray="6 8" fill="none"/>' + kd(60, 190, 0) + kd(30, 206, 1) + kd(150, 126, 2) + flg(320, 40); break;
      case 'zigzag': o += start(196) + kd(70, 214, 0) + kd(100, 214, 1); for (var i8 = 0; i8 < 4; i8++) o += '<path d="M' + (140 + i8 * 44) + ' ' + (140 - i8 * 20) + 'l-8 18h16z" fill="' + c.b + '"/>'; o += ar('M86 182C140 170 110 140 160 136S200 104 230 96S270 70 300 50') + '<rect x="296" y="14" width="44" height="34" rx="6" fill="' + c.a2 + '"/>'; break;
      case 'chuongngai': o += start(200) + kd(60, 218, 0) + '<rect x="46" y="150" width="90" height="16" rx="6" fill="#c99a6a"/>' + txt(92, 144, 'ghế') + line(170, 120, 250, 120, c.b, 3, '4 4') + line(170, 120, 170, 160, '#9a6a3a', 4) + line(250, 120, 250, 160, '#9a6a3a', 4) + txt(210, 112, 'dây') + hoop(280, 80, 14) + hoop(300, 52, 14) + hoop(320, 24, 14) + ar('M70 186q20-24 40-24M150 158h20M260 140q10-30 18-44'); break;
      case 'keoco': o += line(30, 112, 330, 112, '#c99a6a', 7) + line(180, 60, 180, 166, c.ink, 2.5, '4 6') + '<rect x="174" y="104" width="12" height="16" rx="3" fill="#dc3b30"/>'; for (var i9 = 0; i9 < 4; i9++) o += kd(60 + i9 * 28, 92 + (i9 % 2) * 40, 0) + kd(300 - i9 * 28, 92 + (i9 % 2) * 40, 1); o += txt(90, 196, 'Đội 1') + txt(270, 196, 'Đội 2'); break;
      case 'nieu': o += start(196) + kd(180, 176, 0, 16) + '<rect x="166" y="168" width="28" height="7" rx="3" fill="' + c.ink + '"/>' + kd(80, 214, 1) + kd(120, 214, 2) + kd(240, 214, 3) + kd(280, 214, 1) + '<ellipse cx="180" cy="44" rx="26" ry="20" fill="#c98a5a"/><rect x="164" y="22" width="32" height="8" rx="4" fill="#a8683e"/>' + ar('M180 156V76'); break;
      case 'cay': o += start(196) + kd(120, 214, 0) + kd(160, 214, 1) + '<path d="M240 196V40" stroke="#9a6a3a" stroke-width="5"/><path d="M240 80L190 50M240 110L290 76M240 60L280 34" stroke="#9a6a3a" stroke-width="3"/>' + ['196,60', '286,84', '276,42', '200,90'].map(function(q){ var a = q.split(','); return '<rect x="' + (a[0] - 7) + '" y="' + a[1] + '" width="14" height="18" rx="2" fill="#dc3b30"/>'; }).join('') + ar('M132 196q30-60 70-90'); break;
      case 'chuong': o += '<rect x="250" y="20" width="90" height="60" rx="18" fill="' + c.a2 + '" opacity=".8"/>' + txt(295, 56, 'hang') + kd(296, 30, 3, 14); [[70, 60], [130, 50], [80, 130], [150, 140], [110, 196]].forEach(function(q, i){ o += hoop(q[0], q[1], 20, c.b) + kd(q[0] + (i % 2 ? 30 : 28), q[1] + 12, i); }); o += ar('M280 86q-60 30-90 64'); break;
      case 'vuon': o += '<rect x="150" y="40" width="180" height="150" rx="10" fill="' + c.h1 + '"/>' + '<rect x="150" y="40" width="180" height="150" rx="10" fill="none" stroke="' + c.b + '" stroke-width="3" stroke-dasharray="6 6"/>' + txt(240, 120, 'vườn rau') + '<rect x="20" y="70" width="80" height="80" rx="14" fill="' + c.a2 + '"/>' + txt(60, 168, 'chuồng') + kd(44, 96, 0) + kd(76, 122, 1) + kd(190, 70, 2) + kd(290, 160, 3, 15) + ar('M100 100q30 0 50 0'); break;
      case 'suoi': o += '<rect x="170" y="20" width="60" height="190" rx="12" fill="#cfeaf6"/><path d="M180 50q10-8 20 0t20 0M180 110q10-8 20 0t20 0M180 170q10-8 20 0t20 0" stroke="#fff" stroke-width="3" fill="none"/>' + kd(120, 110, 0) + kd(80, 110, 1) + kd(40, 110, 2) + ar('M130 92C160 40 230 40 262 92') + kd(290, 110, 3); break;
      case 'song': o += '<rect x="20" y="80" width="320" height="70" rx="12" fill="#cfeaf6"/>' + txt(56, 120, 'sông', '#3a86a8') + kd(180, 100, 3, 15); for (var j = 0; j < 4; j++) o += kd(60 + j * 80, 40, j) + kd(60 + j * 80, 190, j + 1); o += ar('M100 54q20 50 40 120'); break;
      case 'nha': [[70, 60, c.a], [290, 60, c.b], [180, 186, c.lf]].forEach(function(h){ o += '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="36" fill="' + h[2] + '" opacity=".28"/><path d="M' + (h[0] - 16) + ' ' + h[1] + 'l16-14 16 14v14h-32z" fill="' + h[2] + '"/>'; }); [[160, 80], [210, 110], [130, 130], [240, 60]].forEach(function(q, i){ o += kd(q[0], q[1], i); }); o += ar('M146 76L106 66') + ar('M222 104L262 82'); break;
      case 'nga4': o += '<rect x="140" y="0" width="80" height="224" fill="#e9e2da"/><rect x="0" y="80" width="360" height="70" fill="#e9e2da"/><path d="M180 0V224M0 115H360" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/>' + '<rect x="236" y="20" width="22" height="54" rx="6" fill="#4a3d38"/><circle cx="247" cy="32" r="6" fill="#e0625a"/><circle cx="247" cy="47" r="6" fill="#f2c55c"/><circle cx="247" cy="62" r="6" fill="#5bb08a"/>' + kd(60, 100, 0) + kd(300, 130, 1) + kd(160, 190, 2) + ar('M76 100h40') + ar('M160 176v-18'); break;
      case 'thuyen': for (var r3 = 0; r3 < 2; r3++) { o += '<path d="M40 ' + (90 + r3 * 90) + 'q140 40 280 0" stroke="#7fc4e2" stroke-width="3" fill="none" opacity=".6"/>'; for (var i10 = 0; i10 < 5; i10++) o += kd(80 + i10 * 50, 74 + r3 * 90, i10 + r3); } o += ar('M310 70h30'); break;
      case 'oquan': o += '<rect x="70" y="70" width="220" height="88" rx="4" fill="#fff8ec" stroke="#b28a62" stroke-width="2.5"/><path d="M114 70V158M158 70V158M202 70V158M246 70V158M70 114H290" stroke="#b28a62" stroke-width="2"/><path d="M70 70A44 44 0 0 0 70 158M290 70A44 44 0 0 1 290 158" fill="#fff8ec" stroke="#b28a62" stroke-width="2.5"/>'; for (var q = 0; q < 10; q++) { var cx = 92 + (q % 5) * 44, cy = q < 5 ? 92 : 136; o += dots([[cx - 7, cy - 5, 4, 1], [cx + 6, cy - 6, 4, 1], [cx, cy + 6, 4, 1]], '#9a8a7a'); } o += '<circle cx="46" cy="114" r="9" fill="' + c.a + '"/><circle cx="314" cy="114" r="9" fill="' + c.a + '"/>' + kd(180, 32, 0) + kd(180, 196, 1); break;
      case 'loco': [[150, 180, '1'], [150, 140, '2'], [150, 100, '3'], [130, 60, '4'], [170, 60, '5'], [150, 20, '6']].forEach(function(b){ o += '<rect x="' + (b[0] - 20) + '" y="' + (b[1] - 20) + '" width="40" height="40" fill="#fff8ec" stroke="#b28a62" stroke-width="2"/>' + txt(b[0], b[1] + 5, b[2], c.ink); }); o += kd(150, 216, 0) + '<rect x="141" y="132" width="16" height="12" rx="3" fill="' + c.a + '"/>' + ar('M184 196C220 150 210 80 190 40'); break;
      case 'cuopco': o += line(40, 40, 320, 40, c.ink, 2.5, '2 8') + line(40, 190, 320, 190, c.ink, 2.5, '2 8'); for (var i11 = 0; i11 < 5; i11++) o += kd(80 + i11 * 50, 22, 0) + kd(80 + i11 * 50, 208, 1); o += hoop(180, 115, 24, c.b) + flg(180, 130) + ar('M180 40V84') + ar('M180 190V150', c.b); break;
      case 'trongnu': o += kd(150, 120, 0) + kd(210, 120, 1) + '<path d="M162 128h36" stroke="#c9b8a8" stroke-width="6"/><rect x="172" y="96" width="16" height="22" rx="6" fill="' + c.fl + '"/><rect x="170" y="84" width="20" height="12" rx="5" fill="' + c.a2 + '"/>' + kd(60, 196, 2) + kd(30, 210, 3) + ar('M70 180C120 40 240 40 300 120') ; break;
    }
    return '<svg class="tc-dg" viewBox="0 0 360 230"><defs><marker id="mk' + c.k + '" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="' + c.ink + '"/></marker></defs>' + o + '</svg>';
  }
  var DGT = { tudo: 'Trẻ di chuyển tự do trong sân', doc2: 'Hai hàng dọc, cô đứng đầu', tiepsuc: 'Các đội tiếp sức: chạy lên đích rồi quay về', ngang: 'Hàng ngang đối diện cô', hangngoi: 'Ngồi hàng ngang, duỗi chân', hangnam: 'Nhóm nắm tay thành hàng ngang', tron: 'Vòng tròn', trongiua: 'Vòng tròn, người chơi ở giữa', doi: 'Từng đôi đối diện', ran: 'Rồng rắn nối đuôi và thầy thuốc', duong: 'Đi theo đường hẹp đến đích', zigzag: 'Chạy zíc zắc qua vật cản', chuongngai: 'Vượt chướng ngại: ghế – dây – vòng', keoco: 'Hai đội hai bên vạch giữa', nieu: 'Bịt mắt đi đến niêu, các bạn chỉ đường', cay: 'Chạy lên bật nhảy hái lộc', chuong: 'Chuồng (vòng) và hang', vuon: 'Chuồng gà – hàng rào – vườn rau', suoi: 'Bật qua suối', song: 'Hai bờ sông, đỉa ở giữa', nha: 'Các ngôi nhà theo màu', nga4: 'Ngã tư có đèn tín hiệu', thuyen: 'Ngồi nối nhau thành thuyền', oquan: 'Bàn ô ăn quan, 2 bạn hai bên', loco: 'Ô lò cò đánh số', cuopco: 'Hai đội hai vạch, cờ ở giữa', trongnu: 'Hai bạn làm "cây", các bạn nhảy qua' };

  /* ================= TRẠNG THÁI, BỘ LỌC ================= */
  var KS = 'rmonos-tro-choi';
  var now = new Date().getMonth() + 1, m0 = PAL[now] ? now : 9;
  var S = Object.assign({ m: m0, tuoi: '', loai: '', noi: '', q: '', id: '' }, M.get(KS) || {});
  if (S.m !== 0 && !PAL[S.m]) S.m = m0;
  function save(){ M.put(KS, S); }
  function byId(id){ for (var i = 0; i < D.G.length; i++) if (D.G[i].id === id) return D.G[i]; return null; }
  function theme(m){ for (var i = 0; i < D.T.length; i++) if (D.T[i].m === m) return D.T[i]; }
  function norm(t){ return String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase(); }
  function list(){
    var q = norm(S.q.trim());
    return D.G.filter(function(x){
      if (!q && S.m && x.m !== S.m) return false;
      if (S.tuoi && x.tuoi.indexOf(S.tuoi) < 0) return false;
      if (S.loai && x.loai !== S.loai) return false;
      if (S.noi && !(x.noi === S.noi || x.noi === 'ca2')) return false;
      if (q && norm([x.ten, x.dd || '', x.cach.join(' '), D.LOAI[x.loai], theme(x.m).cd].join(' ')).indexOf(q) < 0) return false;
      return true;
    });
  }

  M.profileForm($('mau-profile'), ['name', 'logo']);
  var pickM = $('tc-m'), grid = $('tc-grid'), po = $('poster'), work = $('tc-work');
  pickM.innerHTML = '<button type="button" data-m="0">Cả năm</button>' + D.T.map(function(t){ return '<button type="button" data-m="' + t.m + '"><b>T' + t.m + '</b>' + t.ng + '</button>'; }).join('');
  function seg(el, key, opts){
    el.innerHTML = opts.map(function(o){ return '<button type="button" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('');
    el.addEventListener('click', function(ev){ var b = ev.target.closest('button'); if (!b) return; S[key] = b.dataset.v; save(); render(); });
  }
  seg($('tc-tuoi'), 'tuoi', [['', 'Mọi lứa tuổi'], ['nt', 'Nhà trẻ'], ['34', '3 – 4 tuổi'], ['45', '4 – 5 tuổi'], ['56', '5 – 6 tuổi']]);
  seg($('tc-loai'), 'loai', [['', 'Mọi loại'], ['vd', 'Vận động'], ['dg', 'Dân gian'], ['tt', 'Tập thể'], ['tl', 'Trong lớp']]);
  seg($('tc-noi'), 'noi', [['', 'Mọi nơi'], ['ngoai', 'Ngoài trời'], ['trong', 'Trong lớp']]);
  pickM.addEventListener('click', function(ev){ var b = ev.target.closest('button'); if (!b) return; S.m = +b.dataset.m; S.q = ''; $('tc-q').value = ''; save(); render(); });
  $('tc-q').value = S.q;
  $('tc-q').addEventListener('input', function(){ S.q = this.value; save(); render(); });
  $('tc-reset').addEventListener('click', function(){ S.tuoi = S.loai = S.noi = S.q = ''; $('tc-q').value = ''; save(); render(); });
  grid.addEventListener('click', function(ev){ var b = ev.target.closest('button[data-id]'); if (!b) return; S.id = b.dataset.id; save(); render(); if (window.innerWidth < 880) $('tc-wrap').scrollIntoView({ behavior: 'smooth', block: 'start' }); });

  function tuoiNgan(x){ var mg = x.tuoi.filter(function(a){ return a !== 'nt'; }), o = [];
    if (x.tuoi.indexOf('nt') > -1) o.push('Nhà trẻ');
    if (mg.length) o.push(mg[0][0] + ' – ' + mg[mg.length - 1][1] + ' tuổi');
    return o; }
  function tags(x){ return '<span class="tc-tag t-' + x.loai + '">' + D.LOAI[x.loai] + '</span>' + tuoiNgan(x).map(function(a){ return '<span class="tc-tag">' + a + '</span>'; }).join(''); }
  function render(){
    [].forEach.call(pickM.children, function(b){ b.setAttribute('aria-pressed', !S.q.trim() && +b.dataset.m === S.m); });
    [['tc-tuoi', 'tuoi'], ['tc-loai', 'loai'], ['tc-noi', 'noi']].forEach(function(z){ [].forEach.call($(z[0]).children, function(b){ b.setAttribute('aria-pressed', b.dataset.v === S[z[1]]); }); });
    var L = list(), t = theme(S.m);
    $('tc-sk').textContent = S.q.trim() ? 'Tìm trong cả năm: ' + L.length + ' trò chơi' : (S.m ? 'Tháng ' + t.m + ' · ' + t.cd + ' · ' + t.sk + ' · ' + L.length + ' trò chơi' : 'Cả năm học · ' + L.length + ' trò chơi');
    if (!L.length) { grid.innerHTML = '<p class="tc-none">Chưa có trò chơi phù hợp bộ lọc. <button type="button" class="btn ghost small" id="tc-clear">Bỏ bộ lọc</button></p>'; $('tc-clear').onclick = function(){ $('tc-reset').click(); }; }
    else grid.innerHTML = L.map(function(x){ return '<button type="button" data-id="' + x.id + '" aria-pressed="' + (x.id === S.id) + '"><i>' + icon(x.m, 'i' + x.m) + '</i><span><small>Tháng ' + x.m + ' · ' + (x.noi === 'ngoai' ? 'Ngoài trời' : x.noi === 'trong' ? 'Trong lớp' : 'Trong / ngoài') + '</small><b>' + e(x.ten) + '</b><em>' + tags(x) + '</em></span></button>'; }).join('');
    if (!byId(S.id) || (L.length && !L.some(function(x){ return x.id === S.id; }))) { S.id = (L[0] || byId(S.id) || D.G[0]).id; save(); [].forEach.call(grid.querySelectorAll('button[data-id]'), function(b){ b.setAttribute('aria-pressed', b.dataset.id === S.id); }); }
    var x = byId(S.id), n = D.G.filter(function(z){ return z.m === x.m; }).length;
    $('b-all').textContent = 'Tải cả chủ đề tháng ' + x.m + ' (' + n + ' trò, PDF)';
    $('tc-ten').textContent = x.ten;
    draw();
  }

  /* ================= PHIẾU A4 ================= */
  function sch(){ return P.name || 'Mầm Xanh Preschool'; }
  function mt(t){ var i = t.indexOf(': '); return i > 0 ? '<b>' + e(t.slice(0, i)) + ':</b> ' + e(t.slice(i + 2)) : e(t); }
  function sec(title, ic){ return '<h4 class="tc-h"><i>' + ic + '</i>' + title + '</h4>'; }
  var IC = { mt: '✿', cb: '❀', dh: '◎', cc: '➜', lu: '✦', dd: '♪', bt: '❋', at: '♥' };
  function sheet(x, p){
    var c = PAL[x.m]; c.k = p; var t = theme(x.m);
    var meta = [['Độ tuổi', tuoiNgan(x).join(', ')], ['Loại trò chơi', D.LOAI[x.loai]], ['Nơi chơi', D.NOI[x.noi]], ['Số trẻ', x.so], ['Thời gian', x.tg]];
    var dd = x.dd ? x.dd.split('|') : null;
    var h = '<div class="tc-pg" style="--a:' + c.a + ';--a2:' + c.a2 + ';--b:' + c.b + ';--b2:' + c.b2 + ';--ink:' + c.ink + ';--wash:' + c.wash + '">' + bgArt(x.m, p) +
      '<div class="tc-in">' +
        '<div class="tc-top"><div class="tc-lg">' + M.logo() + '</div><p class="tc-sch">' + e(sch()) + '</p>' +
        '<p class="tc-eb">TRÒ CHƠI ' + D.LOAI[x.loai].toUpperCase() + ' · THÁNG ' + x.m + '</p>' +
        '<h2 class="tc-tt' + (x.ten.length > 22 ? ' s' : '') + '">' + e(x.ten) + '</h2>' +
        '<p class="tc-cd' + (t.cd.length > 30 ? ' s' : '') + '">Chủ đề: ' + e(t.cd) + '</p></div>' +
        '<div class="tc-body"><div class="tc-fit">' +
          '<div class="tc-meta">' + meta.map(function(z){ return '<div><span>' + z[0] + '</span><b>' + e(z[1]) + '</b></div>'; }).join('') + '</div>' +
          '<div class="tc-cols"><div class="tc-c1">' +
            sec('Mục tiêu', IC.mt) + '<ul>' + x.mt.map(function(z){ return '<li>' + mt(z) + '</li>'; }).join('') + '</ul>' +
            (x.yc ? '<p class="tc-yc">Hướng tới yêu cầu cần đạt (QĐ 388): ' + x.yc.join(' · ') + '</p>' : '') +
            sec('Chuẩn bị', IC.cb) + '<ul>' + x.cb.map(function(z){ return '<li>' + e(z) + '</li>'; }).join('') + '</ul>' +
            '<p class="tc-kg"><b>Không gian:</b> ' + e(x.kg) + '</p>' +
            '<div class="tc-dh">' + sec('Đội hình', IC.dh) + '<figure class="tc-fig">' + dg(x.dh, c) + '<figcaption>' + DGT[x.dh] + '</figcaption></figure></div>' +
          '</div><div class="tc-c2">' +
            sec('Cách chơi', IC.cc) + '<ol>' + x.cach.map(function(z){ return '<li>' + e(z) + '</li>'; }).join('') + '</ol>' +
            sec('Luật chơi', IC.lu) + '<ul class="tc-luat">' + x.luat.map(function(z){ return '<li>' + e(z) + '</li>'; }).join('') + '</ul>' +
          '</div></div>' +
          (dd ? '<div class="tc-dd"><p class="tc-ddh">Đồng dao</p><div class="tc-ddl' + (dd.length > 6 ? ' two" style="grid-template-rows:repeat(' + Math.ceil(dd.length / 2) + ',auto)' : '') + '">' + dd.map(function(z){ return '<span>' + e(z) + '</span>'; }).join('') + '</div><small>Lời đồng dao dân gian, có nhiều dị bản; cô dùng bản quen thuộc ở địa phương.</small></div>' : '') +
          '<div class="tc-bt"><div><b>▲ Nâng cao</b>' + e(x.nc) + '</div><div><b>▼ Đơn giản hơn</b>' + e(x.dg) + '</div></div>' +
          '<div class="tc-at">' + sec('Lưu ý an toàn', IC.at) + '<ul>' + x.at.map(function(z){ return '<li>' + e(z) + '</li>'; }).join('') + '</ul></div>' +
        '</div></div>' +
        '<div class="tc-ft os-row"><span>' + M.brand('left') + ' · Chủ đề tháng ' + x.m + '</span>' + M.brand('right') + '</div>' +
      '</div></div>';
    return h;
  }
  /* Co chữ để vừa một trang A4 */
  function fit1(b, f){
    var s = 22; f.style.fontSize = s + 'px';
    while (f.scrollHeight > b.clientHeight + 1 && s > 14) { s -= .5; f.style.fontSize = s + 'px'; }
    return s;
  }
  /* Thử đặt sơ đồ đội hình ở cột trái hoặc cột phải, chọn cách cho chữ to hơn */
  function fit(root){
    var b = root.querySelector('.tc-body'), f = root.querySelector('.tc-fit'); if (!b || !f) return;
    var c1 = f.querySelector('.tc-c1'), c2 = f.querySelector('.tc-c2'), fg = c1 && c1.querySelector('.tc-dh');
    var s1 = fit1(b, f);
    if (!fg) return;
    c2.appendChild(fg); var s2 = fit1(b, f);
    if (s2 <= s1) { c1.appendChild(fg); fit1(b, f); }
  }
  function draw(){ var x = byId(S.id); po.innerHTML = sheet(x, 'p'); fit(po); }

  M.on(function(){ draw(); gate(); });
  M.fit(po, $('ly-wrap'), W, H);
  function msg(t){ $('ly-msg').textContent = t; }
  function gate(){ $('mau-tool').classList.toggle('ly-ok', !!(P.name && P.logo)); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);

  /* ================= PDF ================= */
  function file(x, all){ return 'tro-choi-thang-' + x.m + '-' + M.slug(all ? theme(x.m).cd : x.ten); }
  function prep(x){ return function(){ work.innerHTML = sheet(x, 'w'); fit(work); }; }
  $('b-pdf').onclick = function(){
    if (M.need(msg)) return;
    var x = byId(S.id);
    M.gate('tro-choi', function(){ msg('Đang tạo PDF…'); M.pdf(work, file(x), 'portrait', [prep(x)]).then(function(){ msg('Đã tải phiếu trò chơi, in A4 dọc được ngay.'); }, function(){ msg('Chưa tạo được PDF, cô thử lại nhé.'); }); });
  };
  $('b-all').onclick = function(){
    if (M.need(msg)) return;
    var x = byId(S.id), L = D.G.filter(function(z){ return z.m === x.m; });
    M.gate('tro-choi', function(){ msg('Đang tạo PDF ' + L.length + ' trang, cô chờ chút nhé…'); M.pdf(work, file(x, true), 'portrait', L.map(prep)).then(function(){ msg('Đã tải ' + L.length + ' trò chơi chủ đề ' + theme(x.m).cd + '.'); }, function(){ msg('Chưa tạo được PDF, cô thử lại nhé.'); }); });
  };

  /* ================= CHÉP NỘI DUNG (dán vào giáo án) ================= */
  function plain(x){
    var t = theme(x.m), L = [];
    L.push('TRÒ CHƠI: ' + x.ten.toUpperCase());
    L.push('Chủ đề: ' + t.cd + ' (tháng ' + x.m + ')');
    L.push('Loại trò chơi: ' + D.LOAI[x.loai] + ' · Độ tuổi: ' + x.tuoi.map(function(a){ return D.TUOI[a]; }).join(', '));
    L.push('Nơi chơi: ' + D.NOI[x.noi] + ' · Số trẻ: ' + x.so + ' · Thời gian: ' + x.tg);
    L.push('', '1. Mục tiêu'); x.mt.forEach(function(z){ L.push('- ' + z); });
    if (x.yc) L.push('- Hướng tới yêu cầu cần đạt (QĐ 388): ' + x.yc.join(', '));
    L.push('', '2. Chuẩn bị'); x.cb.forEach(function(z){ L.push('- ' + z); }); L.push('- Không gian: ' + x.kg); L.push('- Đội hình: ' + DGT[x.dh]);
    L.push('', '3. Cách chơi'); x.cach.forEach(function(z, i){ L.push('Bước ' + (i + 1) + ': ' + z); });
    L.push('', '4. Luật chơi'); x.luat.forEach(function(z){ L.push('- ' + z); });
    if (x.dd) { L.push('', 'Lời đồng dao:'); x.dd.split('|').forEach(function(z){ L.push('   ' + z); }); }
    L.push('', '5. Biến thể'); L.push('- Nâng cao: ' + x.nc); L.push('- Đơn giản hơn: ' + x.dg);
    L.push('', '6. Lưu ý an toàn'); x.at.forEach(function(z){ L.push('- ' + z); });
    return L.join('\n');
  }
  $('b-copy').onclick = function(){
    var t = plain(byId(S.id));
    function ok(){ msg('Đã chép nội dung trò chơi, cô dán vào giáo án (Ctrl + V) nhé.'); }
    function old(){ var a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;left:-9999px'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); ok(); } catch(err){ msg('Trình duyệt chưa cho chép, cô thử lại nhé.'); } a.remove(); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(ok, old); else old();
  };

  window.TROCHOI_UI = { plain: plain, sheet: sheet, fit: fit };
  render(); gate();
})();
