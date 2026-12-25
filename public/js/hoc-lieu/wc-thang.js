/* 12 cảnh màu nước thời tiết theo tháng (miền Bắc) cho thẻ tháng Sinh nhật Montessori.
   Dùng thư viện WC (wc-art.js). WCT.svg(m) → SVG khung 900 × 600, mép loang hữu cơ. */
(function(){
  var C = window.WC, n = function(v){ return Math.round(v * 10) / 10; };
  var W = C.W, G = C.G, blob = C.blob, rnd = C.rnd;

  function sky(c, c2){ return '<rect width="900" height="600" fill="' + c + '" opacity=".55"/>' + C.wash(450, 200, 560, 300, c, .95) + (c2 ? C.wash(300, 120, 300, 160, c2, .6) : ''); }
  function ground(c1, c2, y){ y = y || 470;
    return '<g filter="url(#wcs)"><path d="M-60 ' + y + ' Q200 ' + (y - 70) + ' 460 ' + (y - 30) + ' Q700 ' + (y + 6) + ' 960 ' + (y - 60) + ' L960 660 L-60 660 Z" fill="' + c1 + '" opacity=".95"/></g>' +
      W('<path d="M-30 ' + (y + 40) + ' Q260 ' + (y - 10) + ' 520 ' + (y + 20) + ' Q760 ' + (y + 44) + ' 940 ' + y + ' L940 640 L-30 640 Z" fill="' + c2 + '" opacity=".7"/>'); }
  function rain(x0, y0, w, h, cnt, c, len, ang){
    var s = ''; len = len || 26; ang = ang == null ? 8 : ang;
    for (var i = 0; i < cnt; i++) { var x = x0 + rnd() * w, y = y0 + rnd() * h; s += '<path d="M' + n(x) + ' ' + n(y) + ' l' + n(-ang) + ' ' + len + '"/>'; }
    return '<g stroke="' + (c || '#6aa8e8') + '" stroke-width="3" stroke-linecap="round" opacity=".7">' + s + '</g>';
  }
  function drizzle(x0, y0, w, h, cnt){ var s = ''; for (var i = 0; i < cnt; i++) s += '<circle cx="' + n(x0 + rnd() * w) + '" cy="' + n(y0 + rnd() * h) + '" r="' + n(1.6 + rnd() * 1.8) + '" fill="#8cc3ee" opacity=".75"/>'; return s; }
  function fog(y, op){ return '<g filter="url(#wcs)">' + blob(220, y, 300, 34, '#ffffff', op || .85, .08) + blob(680, y + 30, 320, 36, '#ffffff', op || .85, .08) + '</g>'; }
  function wind(x, y, k, c){ c = c || '#8fbfe0';
    return G('<g fill="none" stroke="' + c + '" stroke-width="4" stroke-linecap="round" opacity=".8"><path d="M0 0 Q60 -10 110 0 Q150 8 140 -18 Q130 -36 112 -24"/><path d="M-30 30 Q50 20 140 32"/><path d="M10 60 Q80 52 120 62 Q150 70 146 50"/></g>', x, y, k); }
  function trunk(h){ return '<path d="M-8 0 L-6 ' + (-h) + ' Q0 ' + (-h - 6) + ' 6 ' + (-h) + ' L9 0 Z" fill="#a8775a"/>'; }
  function bareTree(x, y, k){
    var br = '<g stroke="#8a5f46" stroke-linecap="round" fill="none"><path d="M0 0 L0 -120" stroke-width="14"/><path d="M0 -80 Q-40 -110 -70 -170" stroke-width="8"/><path d="M0 -100 Q34 -130 70 -180" stroke-width="8"/><path d="M0 -120 Q4 -170 -6 -210" stroke-width="7"/>' +
      '<path d="M-50 -136 Q-80 -146 -98 -138 M-62 -160 Q-50 -196 -60 -214 M48 -150 Q80 -152 96 -168 M58 -168 Q46 -200 54 -222 M-4 -186 Q20 -200 30 -224" stroke-width="4"/></g>';
    return G(W(br), x, y, k);
  }
  function leafTree(x, y, k, cs, dots){
    var f = trunk(96) + blob(-38, -126, 50, 42, cs[0], .9) + blob(34, -134, 52, 44, cs[1], .85) + blob(0, -176, 54, 46, cs[2], .85) + blob(-6, -118, 40, 30, cs[1], .6), d = '';
    if (dots) for (var i = 0; i < 12; i++) d += blob(-58 + rnd() * 116, -206 + rnd() * 110, 8, 6, dots[i % dots.length], .95, .2);
    return G(W(f + d), x, y, k);
  }
  function fallLeaves(x0, y0, w, h, cnt, cs){
    var s = ''; cs = cs || ['#f2b134', '#f08a3c', '#e9c25a'];
    for (var i = 0; i < cnt; i++) { var x = x0 + rnd() * w, y = y0 + rnd() * h, a = rnd() * 180;
      s += '<g transform="translate(' + n(x) + ' ' + n(y) + ') rotate(' + n(a) + ')"><path d="M0 -12 C9 -6 9 6 0 12 C-9 6 -9 -6 0 -12 Z" fill="' + cs[i % cs.length] + '"/></g>'; }
    return W(s);
  }
  function butterfly(x, y, k, c){ return G(W('<ellipse cx="-10" cy="-6" rx="11" ry="9" fill="' + c + '"/><ellipse cx="10" cy="-6" rx="11" ry="9" fill="' + c + '"/><ellipse cx="-8" cy="8" rx="7" ry="6" fill="' + c + '" opacity=".8"/><ellipse cx="8" cy="8" rx="7" ry="6" fill="' + c + '" opacity=".8"/>') + '<path d="M0 -10 L0 12" stroke="#5a3b2a" stroke-width="3" stroke-linecap="round"/>', x, y, k); }
  function cuc(x, y, k){ var s = '<path d="M0 0 L0 -60" stroke="#5fb36a" stroke-width="4"/>' + blob(10, -26, 12, 5, '#7cc576', .9) + blob(-10, -38, 12, 5, '#7cc576', .9);
    for (var i = 0; i < 14; i++){ var a = i / 14 * 360; s += '<ellipse cx="0" cy="-74" rx="5" ry="15" fill="#ffc531" transform="rotate(' + a + ' 0 -60)"/>'; }
    return G(W(s + '<circle cx="0" cy="-60" r="8" fill="#f09a1a"/>'), x, y, k); }
  function sprout(x, y, k){ return G(W('<path d="M0 0 Q2 -20 0 -34" stroke="#5fb36a" stroke-width="4" fill="none"/>' + blob(-12, -36, 13, 7, '#8fd07a', .95, .06) + blob(12, -40, 13, 7, '#7cc576', .95, .06)), x, y, k); }
  function lily(x, y, k){ return G(W('<path d="M0 0 Q4 -50 0 -110" stroke="#5fb36a" stroke-width="5" fill="none"/>' + blob(-12, -50, 16, 6, '#7cc576', .9) +
    '<path d="M0 -110 Q-30 -130 -34 -160 Q-12 -148 0 -146 Q12 -148 34 -160 Q30 -130 0 -110 Z" fill="#ffffff"/><path d="M0 -146 Q-6 -168 0 -184 Q6 -168 0 -146" fill="#f4f8f0"/>') + C.P('<path d="M0 -110 Q-30 -130 -34 -160 Q-12 -148 0 -146 Q12 -148 34 -160 Q30 -130 0 -110 Z"/>', 1.3), x, y, k); }
  function rainbow(cx, cy, r){ var cs = ['#ff8a7a', '#ffb066', '#ffd35a', '#8fd07a', '#6aa8e8', '#b9a3f0'], s = '';
    cs.forEach(function(c, i){ s += '<path d="M' + (cx - r + i * 16) + ' ' + cy + ' A' + (r - i * 16) + ' ' + (r - i * 16) + ' 0 0 1 ' + (cx + r - i * 16) + ' ' + cy + '" stroke="' + c + '" stroke-width="16" fill="none" opacity=".75"/>'; });
    return '<g filter="url(#wcs)">' + s + '</g>'; }
  function puddle(x, y, w){ return W(blob(x, y, w, 12, '#9fd3f0', .8, .1)) + '<path d="M' + (x - w * .4) + ' ' + y + ' q' + (w * .2) + ' -6 ' + (w * .4) + ' 0" stroke="#fff" stroke-width="3" fill="none"/>'; }
  var SCARF = '<path d="M-22 -114 Q0 -104 22 -114 L22 -104 Q0 -96 -22 -104 Z" fill="#ff6b6b"/><path d="M12 -106 L20 -76 L10 -74 Z" fill="#ff6b6b"/>';
  var BEANIE = '<path d="M-28 -146 Q-26 -176 0 -176 Q26 -176 28 -146 Z" fill="#ff8a7a"/><circle cx="0" cy="-178" r="8" fill="#fff4dc"/><path d="M-29 -148 L29 -148" stroke="#fff4dc" stroke-width="6"/>';
  var HOOD = '<path d="M-34 -132 Q-36 -178 0 -178 Q36 -178 34 -132 Q28 -160 0 -162 Q-28 -160 -34 -132 Z" fill="#ffd35a"/>';
  var STRAW = '<ellipse cx="0" cy="-160" rx="44" ry="9" fill="#f3d27a"/><path d="M-22 -162 Q0 -190 22 -162 Z" fill="#f3d27a"/><path d="M-22 -164 L22 -164" stroke="#ff8a7a" stroke-width="4"/>';
  function umb(c){ return '<g transform="translate(12 -70)"><path d="M0 4 L0 -110" stroke="#a8775a" stroke-width="4"/><path d="M-80 -110 Q0 -190 80 -110 Q60 -122 40 -110 Q20 -122 0 -110 Q-20 -122 -40 -110 Q-60 -122 -80 -110 Z" fill="' + c + '"/></g>'; }

  var S = [
    /* 1 · rét đậm, sương mù */ function(){ return sky('#cfe4f6', '#e9e2f7') + C.sun(760, 130, 40) + fog(250) + ground('#cfe6c8', '#b5d9b0') + bareTree(200, 470, 1.25) + fog(390, .7) +
      C.kid({ x: 560, y: 540, k: 1.75, c: '#6aa8e8', c2: '#2e4a56', dress: false, hs: 'short', hat: BEANIE, extra: SCARF }) + C.bush(720, 520, 1, '#a9d49a'); },
    /* 2 · mưa xuân, đào nở */ function(){ return sky('#d9effa', '#ffe4ee') + C.cloud(620, 120, 1.1) + C.peach(-20, 120, 1.1) + ground('#bfe6a6', '#8fd07a') + drizzle(0, 140, 900, 360, 120) +
      C.kid({ x: 520, y: 550, k: 1.75, c: '#ff8a7a', c2: '#ffd35a', hs: 'buns', pose: 'hold', behind: umb('#ff9fc0') }) + C.flowers(640, 520, 200, ['#ff9fc0', '#ff7aa8', '#ffd35a']) + C.banhChung(780, 470, .9); },
    /* 3 · mưa phùn, cây đâm chồi */ function(){ return sky('#dcf0f7') + C.cloud(240, 110, 1) + C.cloud(700, 150, .8) + ground('#c5ebac', '#8fd07a') + drizzle(0, 120, 900, 380, 150) +
      leafTree(170, 470, 1.15, ['#b6e38c', '#9bd477', '#cdeea0']) + sprout(440, 520, 1.4) + sprout(520, 540, 1.1) + sprout(600, 515, 1.5) +
      C.kid({ x: 720, y: 560, k: 1.75, c: '#5cc8b4', c2: '#ffd35a', hs: 'pig', pose: 'down' }); },
    /* 4 · nắng ấm, hoa nở, bướm */ function(){ return sky('#bfe6fa', '#fff1c4') + C.sun(140, 120, 52) + C.cloud(620, 120, .9) + ground('#c2ea9e', '#8fd07a') + lily(300, 520, 1.1) + lily(360, 530, .9) + lily(250, 540, .85) +
      C.flowers(420, 530, 300) + butterfly(560, 260, 1.3, '#ff9fc0') + butterfly(700, 320, 1, '#b9a3f0') + C.kid({ x: 720, y: 560, k: 1.75, c: '#ffd35a', c2: '#ff8a7a', hs: 'bob', pose: 'wave' }); },
    /* 5 · nắng hè, hoa phượng */ function(){ return sky('#b4e2fa', '#fff0b8') + C.sun(780, 110, 56) + ground('#c6eaa0', '#94d47e') + leafTree(230, 480, 1.45, ['#7cc576', '#5fb36a', '#94d47e'], ['#ff5a4a', '#ff7a5a', '#ff9466']) +
      fallLeaves(380, 300, 200, 160, 8, ['#ff6a52', '#ff8a6a']) + C.kid({ x: 600, y: 560, k: 1.75, c: '#ffffff', c2: '#2e4a56', dress: false, hs: 'short', pose: 'hold', inHand: C.book('#6aa8e8') }); },
    /* 6 · nóng, đi biển */ function(){ return sky('#a9e2f7', '#fff3c0') + C.sun(160, 110, 58) + C.cloud(620, 110, .9) + C.sea(300, 900) + '<g filter="url(#wcs)"><path d="M-40 470 Q300 420 600 450 Q800 470 960 430 L960 640 L-40 640 Z" fill="#ffe2a8"/></g>' +
      C.umbrella(220, 540, .9) + C.kid({ x: 520, y: 570, k: 1.75, c: '#ff8a7a', c2: '#ffd35a', hs: 'buns', pose: 'wave', hat: STRAW }) + W(blob(720, 540, 50, 22, '#f3c77a', .95) + '<path d="M690 530 L690 470 L750 470 L750 530 Z" fill="#f3c77a"/><path d="M700 470 L700 450 L712 470 M728 470 L728 446 L740 470" fill="#f3c77a"/>'); },
    /* 7 · mưa rào, cầu vồng */ function(){ return sky('#c6e8fa') + rainbow(470, 420, 330) + C.cloud(150, 140, 1.1) + C.cloud(780, 120, 1) + rain(40, 160, 220, 260, 22) + rain(660, 150, 220, 260, 22) + ground('#c2ea9e', '#8fd07a') +
      puddle(300, 540, 70) + C.kid({ x: 470, y: 560, k: 1.75, c: '#6aa8e8', c2: '#ffd35a', hs: 'bob', pose: 'hold', behind: umb('#5cc8b4') }) + C.flowers(600, 530, 220); },
    /* 8 · mưa ngâu, gió giông */ function(){ return sky('#cddff2', '#dfe8f7') + C.cloud(220, 120, 1.4) + C.cloud(600, 100, 1.5) + C.cloud(820, 170, 1) + rain(0, 150, 900, 340, 90, '#6a9fd8', 34, 12) + ground('#b9e3a2', '#86c870') +
      wind(80, 300, 1.1) + puddle(620, 550, 90) + leafTree(150, 480, 1.1, ['#86c870', '#6cbf6f', '#a6d96a']) +
      C.kid({ x: 480, y: 560, k: 1.75, c: '#ffd35a', c2: '#ffd35a', hs: 'short', pose: 'down', hat: HOOD }); },
    /* 9 · trời thu, trăng rằm */ function(){ return sky('#c9d8f5', '#e8dcf7') + C.moon(740, 130, 62) + C.wash(450, 90, 420, 80, '#ffffff', .25) + ground('#c5e3a8', '#9fcf86') +
      C.starLantern(560, 300, 1.1) + C.kid({ x: 420, y: 560, k: 1.75, c: '#ff8a7a', c2: '#ffd35a', hs: 'buns', pose: 'up' }) + C.kid({ x: 620, y: 570, k: 1.6, c: '#5cc8b4', c2: '#2e4a56', dress: false, hs: 'short', pose: 'hold', inHand: '<path d="M0 0 L0 -60" stroke="#a8775a" stroke-width="3"/>' + G(W('<path d="M0 -46 L13 -16 L44 -14 L20 6 L28 38 L0 20 L-28 38 L-20 6 L-44 -14 L-13 -16 Z" fill="#ffc93a"/>'), 0, -80, .5) }) + C.lantern(180, 330, .9); },
    /* 10 · gió heo may, lá vàng */ function(){ return sky('#cfe8f7', '#ffecc8') + C.sun(780, 120, 40) + ground('#e6e3a4', '#cfd88a') + leafTree(220, 480, 1.4, ['#f2b134', '#f08a3c', '#f5c95a']) + wind(420, 200, 1.1, '#d9a85a') +
      fallLeaves(330, 220, 520, 300, 16) + C.kite(700, 230, .9, '#5cc8b4') + C.kid({ x: 600, y: 565, k: 1.75, c: '#ff8a7a', c2: '#6aa8e8', hs: 'pig', pose: 'wave' }); },
    /* 11 · se lạnh, hoa cúc */ function(){ return sky('#d6ebf7', '#fff1d0') + C.sun(160, 110, 40) + C.cloud(650, 120, 1) + ground('#d9e8b0', '#b8d98e') + cuc(380, 540, 1.2) + cuc(440, 520, 1) + cuc(500, 545, 1.15) + cuc(320, 520, .9) + cuc(560, 525, .95) +
      fallLeaves(100, 200, 700, 200, 7) + C.kid({ x: 700, y: 565, k: 1.75, c: '#f08a3c', c2: '#2e4a56', dress: false, hs: 'bob', pose: 'hold', inHand: C.bouquet(0, 0, .8), extra: SCARF }); },
    /* 12 · gió mùa đông bắc */ function(){ return sky('#cfe3f7', '#e6eefb') + C.cloud(230, 120, 1.2) + C.cloud(700, 150, 1) + wind(100, 230, 1.2) + wind(560, 300, 1) + ground('#d4e8d0', '#b7dab4') + bareTree(170, 470, 1.15) + C.xtree(760, 520, .75) +
      C.kid({ x: 500, y: 560, k: 1.75, c: '#e8604c', c2: '#2e4a56', dress: false, hs: 'short', hat: BEANIE, extra: SCARF + '<path d="M20 -106 Q46 -100 58 -112" stroke="#ff6b6b" stroke-width="8" stroke-linecap="round" fill="none"/>' }); }
  ];
  var CAP = ['Rét đậm, sương mù giăng', 'Mưa xuân lất phất, đào nở', 'Mưa phùn, cây đâm chồi', 'Nắng ấm, hoa nở, bướm bay', 'Nắng hè, hoa phượng đỏ', 'Trời nóng, đi tắm biển',
    'Mưa rào, cầu vồng', 'Mưa ngâu, gió giông', 'Trời thu xanh, trăng rằm', 'Gió heo may, lá vàng rơi', 'Se lạnh, hoa cúc nở', 'Gió mùa đông bắc về'];
  /* khung chữ nhật bo góc, mép gợn như giấy màu nước */
  function edge(w, h, r){
    var pts = [], i, step = 26;
    function add(x, y, nx, ny){ var j = (rnd() * 2 - 1) * 5; pts.push([x + nx * j, y + ny * j]); }
    for (i = r; i < w - r; i += step) add(i, 6, 0, 1);
    for (i = 0; i <= 8; i++){ var a = -Math.PI / 2 + i / 8 * Math.PI / 2; add(w - r + Math.cos(a) * (r - 6), r + Math.sin(a) * (r - 6), Math.cos(a), Math.sin(a)); }
    for (i = r; i < h - r; i += step) add(w - 6, i, -1, 0);
    for (i = 0; i <= 8; i++){ a = i / 8 * Math.PI / 2; add(w - r + Math.cos(a) * (r - 6), h - r + Math.sin(a) * (r - 6), Math.cos(a), Math.sin(a)); }
    for (i = w - r; i > r; i -= step) add(i, h - 6, 0, -1);
    for (i = 0; i <= 8; i++){ a = Math.PI / 2 + i / 8 * Math.PI / 2; add(r + Math.cos(a) * (r - 6), h - r + Math.sin(a) * (r - 6), Math.cos(a), Math.sin(a)); }
    for (i = h - r; i > r; i -= step) add(6, i, 1, 0);
    for (i = 0; i <= 8; i++){ a = Math.PI + i / 8 * Math.PI / 2; add(r + Math.cos(a) * (r - 6), r + Math.sin(a) * (r - 6), Math.cos(a), Math.sin(a)); }
    var d = 'M' + n(pts[0][0]) + ' ' + n(pts[0][1]);
    for (i = 1; i < pts.length; i++){ var p = pts[i], q = pts[i - 1]; d += 'Q' + n(q[0]) + ' ' + n(q[1]) + ' ' + n((q[0] + p[0]) / 2) + ' ' + n((q[1] + p[1]) / 2); }
    return d + 'Z';
  }
  function svg(m){
    C.seed(100 + m * 7);
    var clip = edge(900, 600, 46);
    C.seed(200 + m * 11);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" preserveAspectRatio="xMidYMid meet" style="display:block;width:100%;height:100%"><defs>' + C.defs() +
      '<clipPath id="wct' + m + '"><path d="' + clip + '"/></clipPath></defs><g clip-path="url(#wct' + m + ')"><rect width="900" height="600" fill="#fffdf8"/>' + S[m - 1]() + C.paper(900, 600) + '</g></svg>';
  }
  window.WCT = { svg: svg, CAP: CAP };
})();
