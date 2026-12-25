/* Hoạ tiết MÀU NƯỚC cho Mầm Xanh Preschool (banner, thư mời, thông báo nghỉ lễ)
   Phong cách: màu nước trong, tươi (không nhờ nhờ), nét chì nâu mảnh, có nhân vật và cảnh.
   WC.defs()            : bộ lọc màu nước, nét chì, giấy (đặt trong <defs>)
   WC.kid(o), WC.teacher(o), WC.tree(), WC.bush(), WC.flowers(), WC.bouquet(), WC.dove(),
   WC.balloon(), WC.xtree(), WC.gift(), WC.sun(), WC.cloud(), WC.wash(), WC.confetti(), WC.paper() */
(function(){
  var seed = 7;
  function rnd(){ seed = (seed + 0x6D2B79F5) | 0; var t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  function setSeed(s){ seed = s | 0; }
  function n(v){ return Math.round(v * 10) / 10; }
  function G(s, x, y, k, r, extra){ return '<g transform="translate(' + n(x) + ' ' + n(y) + ')' + (k && k !== 1 ? ' scale(' + k + ')' : '') + (r ? ' rotate(' + r + ')' : '') + '"' + (extra || '') + '>' + s + '</g>'; }
  var INK = '#7a5440';

  /* Hình tròn méo, mềm như vệt cọ */
  function blobD(cx, cy, rx, ry, j, pts){
    pts = pts || 9; j = j == null ? .16 : j; ry = ry || rx;
    var p = [];
    for (var i = 0; i < pts; i++) { var a = i / pts * Math.PI * 2, k = 1 + (rnd() * 2 - 1) * j; p.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
    var d = '';
    for (i = 0; i < pts; i++) {
      var p0 = p[(i - 1 + pts) % pts], p1 = p[i], p2 = p[(i + 1) % pts], p3 = p[(i + 2) % pts];
      if (!i) d += 'M' + n(p1[0]) + ' ' + n(p1[1]);
      d += 'C' + n(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + n(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + n(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + n(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + n(p2[0]) + ' ' + n(p2[1]);
    }
    return d + 'Z';
  }
  function blob(cx, cy, rx, ry, c, op, j){ return '<path d="' + blobD(cx, cy, rx, ry, j) + '" fill="' + c + '"' + (op != null ? ' opacity="' + op + '"' : '') + '/>'; }

  function defs(){
    return '' +
    /* vệt màu nước: mép gợn + hạt giấy + viền đậm ở mép */
    '<filter id="wc" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="4" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="9" result="g"/>' +
      '<feColorMatrix in="g" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -.55 1.12" result="ga"/>' +
      '<feComposite in="d" in2="ga" operator="in" result="tex"/>' +
      '<feMorphology in="d" operator="erode" radius="2.2" result="er"/>' +
      '<feComposite in="d" in2="er" operator="out" result="edge"/>' +
      '<feGaussianBlur in="edge" stdDeviation=".7" result="edgeb"/>' +
      '<feMerge><feMergeNode in="tex"/><feMergeNode in="edgeb"/></feMerge>' +
    '</filter>' +
    /* nền loang lớn */
    '<filter id="wcs" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="3" seed="2" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="40" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      '<feGaussianBlur in="d" stdDeviation="5" result="b"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="2" seed="5" result="g"/>' +
      '<feColorMatrix in="g" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -.8 1.15" result="ga"/>' +
      '<feComposite in="b" in2="ga" operator="in"/>' +
    '</filter>' +
    /* nét chì */
    '<filter id="pen" x="-5%" y="-5%" width="110%" height="110%">' +
      '<feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="3" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>' +
    '</filter>' +
    /* hạt giấy */
    '<filter id="paper" x="0" y="0" width="100%" height="100%">' +
      '<feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="11"/>' +
      '<feColorMatrix type="matrix" values="0 0 0 0 .55 0 0 0 0 .47 0 0 0 0 .38 0 0 0 .07 0"/>' +
    '</filter>';
  }
  function W(s){ return '<g filter="url(#wc)">' + s + '</g>'; }
  function P(s, w){ return '<g filter="url(#pen)" fill="none" stroke="' + INK + '" stroke-width="' + (w || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" opacity=".75">' + s + '</g>'; }
  function paper(w, h){ return '<rect width="' + w + '" height="' + h + '" filter="url(#paper)"/>'; }
  function wash(cx, cy, rx, ry, c, op){ return '<g filter="url(#wcs)">' + blob(cx, cy, rx, ry, c, op == null ? .55 : op, .1) + '</g>'; }

  /* ===== NHÂN VẬT ===== */
  var SKIN = ['#ffd9c0', '#f7cba8', '#f1c09a'];
  /* o: {x,y,k,skin,hair,hs:'bob'|'buns'|'pig'|'short'|'long',c (áo),c2 (quần/váy),dress,pose:'down'|'up'|'hold'|'wave'|'give',face:-1..1,flip} */
  function kid(o){
    o = o || {};
    var sk = o.skin || SKIN[0], hr = o.hair || '#5a3b2a', c = o.c || '#ff8a7a', c2 = o.c2 || '#6aa8e8', fl = o.flip ? -1 : 1;
    var pose = o.pose || 'down';
    var hand = { down: [[-27, -62], [27, -62]], up: [[-36, -158], [36, -158]], hold: [[-9, -84], [9, -84]], wave: [[-27, -62], [38, -160]], give: [[-22, -66], [44, -100]] }[pose];
    var fill = '', line = '';
    /* chân */
    fill += '<path d="M-10 -58 L-11 -6 M10 -58 L11 -6" stroke="' + sk + '" stroke-width="9" stroke-linecap="round" fill="none"/>';
    fill += blob(-13, -3, 11, 6, '#8a5a44', 1, .05) + blob(13, -3, 11, 6, '#8a5a44', 1, .05);
    /* tay (vẽ trước thân) */
    function arm(sx, h){ return '<path d="M' + sx + ' -104 Q' + n((sx + h[0]) / 2 + sx * .3) + ' ' + n((-104 + h[1]) / 2) + ' ' + h[0] + ' ' + h[1] + '" stroke="' + c + '" stroke-width="11" stroke-linecap="round" fill="none"/>' + '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="5.5" fill="' + sk + '"/>'; }
    fill += arm(-15, hand[0]) + arm(15, hand[1]);
    /* thân */
    var body;
    if (o.aodai) body = 'M-15 -112 Q0 -116 15 -112 L22 -24 Q0 -20 -22 -24 Z';
    else if (o.dress !== false) body = 'M-15 -112 Q0 -116 15 -112 L31 -54 Q0 -46 -31 -54 Z';
    else body = 'M-17 -112 Q0 -116 17 -112 L19 -74 L-19 -74 Z';
    fill += '<path d="' + body + '" fill="' + c + '"/>';
    if (o.aodai) fill += '<path d="M-14 -24 L-15 -8 L15 -8 L14 -24 Z" fill="' + c2 + '"/><path d="M-6 -112 Q0 -104 6 -112" stroke="' + c2 + '" stroke-width="3" fill="none"/>' + (o.khan ? '<path d="M-30 -140 Q0 -176 30 -140 Q0 -158 -30 -140 Z" fill="' + o.khan + '"/>' : '');
    else if (o.dress === false) fill += '<path d="M-19 -76 L19 -76 L20 -54 L3 -54 L0 -66 L-3 -54 L-20 -54 Z" fill="' + c2 + '"/>';
    else fill += '<path d="M-24 -66 Q0 -60 24 -66" stroke="' + c2 + '" stroke-width="5" fill="none" opacity=".8"/>';
    /* đầu */
    fill += '<rect x="-5" y="-120" width="10" height="10" fill="' + sk + '"/>';
    var hs = o.hs || 'bob', hair = '';
    if (hs === 'buns') hair = '<circle cx="-22" cy="-160" r="11" fill="' + hr + '"/><circle cx="22" cy="-160" r="11" fill="' + hr + '"/>';
    if (hs === 'pig') hair = '<ellipse cx="-31" cy="-128" rx="9" ry="15" fill="' + hr + '"/><ellipse cx="31" cy="-128" rx="9" ry="15" fill="' + hr + '"/>';
    if (hs === 'long') hair = '<path d="M-28 -140 Q-34 -100 -24 -92 L24 -92 Q34 -100 28 -140 Z" fill="' + hr + '"/>';
    if (hs === 'bob') hair = '<path d="M-29 -138 Q-31 -116 -22 -112 L22 -112 Q31 -116 29 -138 Z" fill="' + hr + '"/>';
    fill += hair;
    fill += '<circle cx="0" cy="-138" r="26" fill="' + sk + '"/>';
    fill += hs === 'short' ? '<path d="M-27 -140 Q-26 -168 0 -166 Q26 -168 27 -140 Q14 -152 -4 -150 Q-18 -150 -27 -140 Z" fill="' + hr + '"/>'
                          : '<path d="M-28 -136 Q-27 -168 0 -166 Q27 -168 28 -136 Q18 -152 2 -146 Q-14 -154 -28 -136 Z" fill="' + hr + '"/>';
    if (o.hat) fill += o.hat;
    line += '<circle cx="0" cy="-138" r="26"/><path d="' + body + '"/>';
    /* mặt (không lọc để rõ nét) */
    var fx = (o.face || 0) * 4;
    var face = '<circle cx="' + n(-9 + fx) + '" cy="-137" r="2.7" fill="#4a3226"/><circle cx="' + n(9 + fx) + '" cy="-137" r="2.7" fill="#4a3226"/>' +
      '<ellipse cx="' + n(-15 + fx) + '" cy="-128" rx="5.5" ry="3.5" fill="#ff8f8f" opacity=".45"/><ellipse cx="' + n(15 + fx) + '" cy="-128" rx="5.5" ry="3.5" fill="#ff8f8f" opacity=".45"/>' +
      '<path d="M' + n(-6 + fx) + ' -127 Q' + n(fx) + ' -121 ' + n(6 + fx) + ' -127" stroke="#8a4a3a" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    var k = o.k || 1;
    var held = (o.inHand ? G(o.inHand, hand[1][0], hand[1][1]) : '') + (o.inHandL ? G(o.inHandL, hand[0][0], hand[0][1]) : '');
    return '<g transform="translate(' + n(o.x || 0) + ' ' + n(o.y || 0) + ') scale(' + (fl * k) + ' ' + k + ')">' + (o.behind || '') + W(fill) + P(line) + face + held + (o.extra || '') + '</g>';
  }
  function teacher(o){
    o = o || {};
    var sk = o.skin || SKIN[1], hr = o.hair || '#3e2a20', c = o.c || '#5cc8b4', pose = o.pose || 'down';
    var hand = { down: [[-30, -92], [30, -92]], hold: [[-12, -118], [12, -118]], open: [[-48, -130], [48, -130]], receive: [[-40, -116], [-6, -118]] }[pose];
    var fill = '', line = '';
    fill += '<path d="M-11 -64 L-12 -6 M11 -64 L12 -6" stroke="' + sk + '" stroke-width="10" stroke-linecap="round" fill="none"/>';
    fill += blob(-14, -3, 12, 6, '#7a4e3a', 1, .05) + blob(14, -3, 12, 6, '#7a4e3a', 1, .05);
    if (o.hs !== 'short') fill += '<path d="M-32 -186 Q-40 -130 -26 -122 L26 -122 Q40 -130 32 -186 Z" fill="' + hr + '"/>';
    if (o.pants) fill += '<path d="M-20 -96 L20 -96 L18 -6 L4 -6 L0 -70 L-4 -6 L-18 -6 Z" fill="' + o.pants + '"/>';
    function arm(sx, h){ return '<path d="M' + sx + ' -150 Q' + n((sx + h[0]) / 2 + sx * .4) + ' ' + n((-150 + h[1]) / 2 + 6) + ' ' + h[0] + ' ' + h[1] + '" stroke="' + c + '" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="' + h[0] + '" cy="' + h[1] + '" r="6.5" fill="' + sk + '"/>'; }
    var body = o.pants ? 'M-21 -158 Q0 -163 21 -158 L24 -92 Q0 -88 -24 -92 Z' : 'M-19 -158 Q0 -163 19 -158 L42 -60 Q0 -50 -42 -60 Z';
    fill += '<path d="' + body + '" fill="' + c + '"/>';
    fill += '<path d="M-14 -158 L0 -136 L14 -158" fill="#fff" opacity=".85"/>';
    fill += arm(-19, hand[0]) + arm(19, hand[1]);
    fill += '<rect x="-6" y="-168" width="12" height="12" fill="' + sk + '"/>';
    fill += '<circle cx="0" cy="-190" r="29" fill="' + sk + '"/>';
    fill += o.hs === 'short' ? '<path d="M-30 -192 Q-30 -226 0 -224 Q30 -226 30 -192 Q18 -206 -2 -204 Q-20 -204 -30 -192 Z" fill="' + hr + '"/>'
                             : '<path d="M-31 -186 Q-30 -224 0 -222 Q30 -224 31 -186 Q22 -206 6 -200 Q-14 -210 -31 -186 Z" fill="' + hr + '"/>';
    line += '<circle cx="0" cy="-190" r="29"/><path d="' + body + '"/>';
    var face = '<path d="M-14 -190 Q-10 -194 -6 -190 M6 -190 Q10 -194 14 -190" stroke="#4a3226" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="-17" cy="-180" rx="6" ry="3.6" fill="#ff8f8f" opacity=".42"/><ellipse cx="17" cy="-180" rx="6" ry="3.6" fill="#ff8f8f" opacity=".42"/>' +
      '<path d="M-7 -177 Q0 -170 7 -177" stroke="#a24a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    var held = (o.inHand ? G(o.inHand, hand[1][0], hand[1][1]) : '') + (o.inHandL ? G(o.inHandL, hand[0][0], hand[0][1]) : '');
    var k = o.k || 1;
    return '<g transform="translate(' + n(o.x || 0) + ' ' + n(o.y || 0) + ') scale(' + (o.flip ? -k : k) + ' ' + k + ')">' + W(fill) + P(line) + face + held + '</g>';
  }

  /* ===== CẢNH VẬT ===== */
  function tree(x, y, k, c){
    c = c || ['#7cc576', '#5fb36a', '#a6d96a'];
    var f = '<path d="M-7 0 L-5 -90 Q0 -96 5 -90 L8 0 Z" fill="#a8775a"/>';
    f += blob(-34, -120, 46, 40, c[0], .9) + blob(30, -128, 48, 42, c[1], .85) + blob(0, -168, 50, 44, c[2], .85) + blob(-6, -112, 38, 30, c[1], .6);
    var dots = ''; for (var i = 0; i < 6; i++) dots += '<circle cx="' + n(-50 + rnd() * 100) + '" cy="' + n(-190 + rnd() * 90) + '" r="' + n(5 + rnd() * 3) + '" fill="#ff8a7a" opacity=".9"/>';
    return G(W(f + dots) + P('<path d="M-5 -88 L-7 0 M5 -88 L8 0"/>', 1.6), x, y, k);
  }
  function bush(x, y, k, c){ c = c || '#8fd07a'; return G(W(blob(-30, -22, 34, 24, c, .85) + blob(16, -30, 36, 30, '#6cbf6f', .8) + blob(46, -18, 26, 18, c, .85)), x, y, k); }
  function flower(x, y, c, r){
    r = r || 9; var s = '';
    for (var i = 0; i < 5; i++) { var a = i / 5 * Math.PI * 2; s += '<circle cx="' + n(Math.cos(a) * r) + '" cy="' + n(Math.sin(a) * r) + '" r="' + n(r * .78) + '" fill="' + c + '" opacity=".85"/>'; }
    return G(s + '<circle r="' + n(r * .5) + '" fill="#ffd35a"/>', x, y);
  }
  function flowers(x, y, w, cs){
    cs = cs || ['#ff8a7a', '#ff9fc0', '#ffd35a', '#b9a3f0', '#6aa8e8'];
    var st = '', fl = '', lf = '';
    for (var i = 0; i < Math.round(w / 34); i++) {
      var fx = i * 34 + rnd() * 14, h = 26 + rnd() * 36;
      st += '<path d="M' + n(fx) + ' 0 Q' + n(fx + 4) + ' ' + n(-h / 2) + ' ' + n(fx + rnd() * 8 - 4) + ' ' + n(-h) + '" stroke="#5fb36a" stroke-width="3" fill="none"/>';
      lf += blob(fx + 8, -h * .4, 9, 4, '#7cc576', .9, .05);
      fl += flower(fx + rnd() * 8 - 4, -h, cs[i % cs.length], 7 + rnd() * 4);
    }
    return G(W(st + lf + fl), x, y);
  }
  function bouquet(x, y, k, r){
    var s = '<path d="M0 0 L-14 -46 M0 0 L0 -52 M0 0 L14 -46" stroke="#5fb36a" stroke-width="3" fill="none"/>';
    s += blob(-20, -48, 10, 5, '#7cc576', .9) + blob(20, -50, 10, 5, '#7cc576', .9);
    s += flower(-14, -54, '#ff8a7a', 9) + flower(2, -64, '#ff9fc0', 10) + flower(16, -52, '#ffd35a', 8) + flower(-2, -46, '#b9a3f0', 7);
    s += '<path d="M-10 -20 L10 -20 L4 4 L-4 4 Z" fill="#ffe7a8"/>';
    return G(W(s), x, y, k, r);
  }
  function dove(x, y, k, flip){
    var f = '<path d="M-30 0 Q-10 -14 14 -6 Q26 -10 32 -4 Q24 0 18 2 Q4 14 -20 8 Z" fill="#ffffff"/><path d="M-6 -4 Q-2 -34 22 -40 Q14 -18 8 -4 Z" fill="#eaf4ff"/>';
    var l = '<path d="M-30 0 Q-10 -14 14 -6 Q26 -10 32 -4 Q24 0 18 2 Q4 14 -20 8 Z"/><path d="M-6 -4 Q-2 -34 22 -40 Q14 -18 8 -4"/>';
    return G(W(f) + P(l, 1.5) + '<circle cx="22" cy="-5" r="1.6" fill="#4a3226"/>', x, y, flip ? -k : k);
  }
  function balloon(x, y, k, c, txt, fnt){
    var f = blob(0, -60, 34, 42, c, .92, .04) + '<path d="M-5 -16 L5 -16 L0 -10 Z" fill="' + c + '"/>';
    var hi = '<ellipse cx="-12" cy="-76" rx="7" ry="12" fill="#fff" opacity=".55" transform="rotate(-20 -12 -76)"/>';
    var str = '<path d="M0 -10 Q-10 30 4 60 Q14 90 0 120" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".6"/>';
    var t = txt ? '<text x="0" y="-44" text-anchor="middle" font-family="' + (fnt || "'Baloo 2', 'Be Vietnam Pro', sans-serif") + '" font-weight="800" font-size="48" fill="#fff" opacity=".95">' + txt + '</text>' : '';
    return G(str + W(f) + hi + t, x, y, k);
  }
  function xtree(x, y, k){
    var f = '<rect x="-12" y="-30" width="24" height="32" fill="#a8775a"/>';
    f += '<path d="M-110 -30 Q0 -12 110 -30 L0 -150 Z" fill="#4fae74"/><path d="M-86 -110 Q0 -94 86 -110 L0 -220 Z" fill="#5fbf7a"/><path d="M-60 -180 Q0 -166 60 -180 L0 -280 Z" fill="#72c985"/>';
    var orn = '', cs = ['#ff6b6b', '#ffd35a', '#6aa8e8', '#ff9fc0'];
    var pos = [[-60, -46], [-20, -40], [30, -48], [74, -44], [-40, -122], [10, -118], [52, -124], [-22, -192], [26, -196], [0, -150], [-74, -64], [56, -86]];
    pos.forEach(function(p, i){ orn += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="' + cs[i % 4] + '"/>'; });
    var star = '<path d="M0 -318 L9 -296 L32 -294 L14 -280 L20 -258 L0 -270 L-20 -258 L-14 -280 L-32 -294 L-9 -296 Z" fill="#ffc93a"/>';
    var garland = '<path d="M-80 -70 Q0 -40 84 -80 M-62 -150 Q0 -124 62 -152 M-40 -220 Q0 -200 40 -222" stroke="#fff3c4" stroke-width="4" fill="none" opacity=".9"/>';
    return G(W(f + garland + orn + star) + P('<path d="M-110 -30 Q0 -12 110 -30"/>', 1.5), x, y, k);
  }
  function gift(x, y, k, c, rb){
    var f = '<rect x="-30" y="-50" width="60" height="50" fill="' + c + '"/><rect x="-34" y="-62" width="68" height="14" fill="' + c + '"/><rect x="-5" y="-62" width="10" height="62" fill="' + rb + '"/>' +
      '<path d="M0 -62 Q-26 -86 -16 -64 Z M0 -62 Q26 -86 16 -64 Z" fill="' + rb + '"/>';
    return G(W(f) + P('<rect x="-30" y="-50" width="60" height="50"/><rect x="-34" y="-62" width="68" height="14"/>', 1.4), x, y, k);
  }
  function sun(x, y, r){ return '<g filter="url(#wcs)">' + blob(x, y, r * 1.5, r * 1.5, '#ffe58a', .5, .05) + '</g>' + W(blob(x, y, r, r, '#ffd35a', .95, .04)); }
  function cloud(x, y, k){ return G('<g filter="url(#wcs)">' + blob(0, 0, 70, 26, '#ffffff', .95, .1) + blob(-30, -16, 34, 24, '#ffffff', .95, .1) + blob(24, -20, 40, 28, '#ffffff', .95, .1) + '</g>', x, y, k); }
  function confetti(x0, y0, w, h, cnt, cs){
    cs = cs || ['#ff8a7a', '#ffd35a', '#5cc8b4', '#6aa8e8', '#ff9fc0', '#b9a3f0'];
    var s = '';
    for (var i = 0; i < cnt; i++) {
      var x = x0 + rnd() * w, y = y0 + rnd() * h, c = cs[i % cs.length];
      s += rnd() < .5 ? '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(3 + rnd() * 4) + '" fill="' + c + '"/>'
                       : '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(6 + rnd() * 6) + '" height="' + n(3 + rnd() * 3) + '" fill="' + c + '" transform="rotate(' + n(rnd() * 180) + ' ' + n(x) + ' ' + n(y) + ')"/>';
    }
    return W(s);
  }
  function snow(x0, y0, w, h, cnt){ var s = ''; for (var i = 0; i < cnt; i++) s += '<circle cx="' + n(x0 + rnd() * w) + '" cy="' + n(y0 + rnd() * h) + '" r="' + n(2 + rnd() * 4) + '" fill="#fff" opacity=".9"/>'; return s; }
  function holly(x, y, k, r){
    var f = '<path d="M0 0 Q-20 -18 -46 -10 Q-40 -2 -44 8 Q-24 4 0 0 Z" fill="#4fae74"/><path d="M0 0 Q20 -22 48 -16 Q42 -6 46 4 Q24 2 0 0 Z" fill="#5fbf7a"/>' +
      '<circle cx="-6" cy="4" r="7" fill="#ff5a5a"/><circle cx="6" cy="6" r="7" fill="#ff6b6b"/><circle cx="0" cy="-6" r="7" fill="#ff5a5a"/>';
    return G(W(f), x, y, k, r);
  }

  /* ===== ĐỒ VẬT THEO DỊP ===== */
  function school(x, y, k, roof){
    roof = roof || '#ff8a7a';
    var f = '<rect x="-170" y="-170" width="340" height="170" fill="#fff4dc"/><path d="M-196 -168 L0 -262 L196 -168 Z" fill="' + roof + '"/>' +
      '<rect x="-40" y="-230" width="80" height="70" fill="#fff4dc"/><path d="M-52 -228 L0 -276 L52 -228 Z" fill="' + roof + '"/>' +
      '<circle cx="0" cy="-200" r="18" fill="#a9e2f7"/>' +
      '<rect x="-140" y="-130" width="56" height="50" rx="6" fill="#a9e2f7"/><rect x="84" y="-130" width="56" height="50" rx="6" fill="#a9e2f7"/>' +
      '<rect x="-34" y="-96" width="68" height="96" rx="30" fill="#c98a5e"/>' +
      '<path d="M0 -276 L0 -320" stroke="#a8775a" stroke-width="4"/><path d="M0 -320 L44 -308 L0 -296 Z" fill="#5cc8b4"/>';
    var l = '<rect x="-170" y="-170" width="340" height="170"/><path d="M-196 -168 L0 -262 L196 -168"/><rect x="-140" y="-130" width="56" height="50" rx="6"/><rect x="84" y="-130" width="56" height="50" rx="6"/>';
    return G(W(f) + P(l, 1.6), x, y, k);
  }
  function lantern(x, y, k, c){
    c = c || '#ff6b6b';
    var f = '<path d="M0 -150 L0 -60" stroke="#a8775a" stroke-width="3"/>' + blob(0, -30, 30, 34, c, .95, .04) +
      '<rect x="-12" y="-66" width="24" height="8" fill="#ffd35a"/><rect x="-12" y="2" width="24" height="8" fill="#ffd35a"/><path d="M0 10 L0 40" stroke="' + c + '" stroke-width="4"/>';
    return G(W(f) + '<ellipse cx="-10" cy="-40" rx="6" ry="11" fill="#fff" opacity=".5"/>', x, y, k);
  }
  function starLantern(x, y, k, c){
    c = c || '#ffc93a';
    var p = 'M0 -46 L13 -16 L44 -14 L20 6 L28 38 L0 20 L-28 38 L-20 6 L-44 -14 L-13 -16 Z';
    return G(W('<path d="' + p + '" fill="' + c + '"/><circle r="10" fill="#fff6c9" opacity=".8"/>') + P('<path d="' + p + '"/>', 1.4), x, y, k);
  }
  function moon(x, y, r){ return '<g filter="url(#wcs)">' + blob(x, y, r * 1.6, r * 1.6, '#fff3b0', .55, .05) + '</g>' + W(blob(x, y, r, r, '#ffe27a', .95, .03) + blob(x - r * .3, y - r * .2, r * .18, r * .18, '#f5cd5a', .5) + blob(x + r * .25, y + r * .3, r * .12, r * .12, '#f5cd5a', .5)); }
  function peach(x, y, k, flip){
    var br = '<path d="M0 0 Q80 -40 150 -30 Q220 -20 280 -70 M120 -34 Q150 -80 200 -96 M200 -28 Q230 10 270 14" stroke="#7a4e3a" stroke-width="7" stroke-linecap="round" fill="none"/>';
    var fl = '', pts = [[60, -26], [100, -40], [150, -32], [190, -90], [210, -30], [250, -52], [276, -72], [240, 8], [268, 14], [130, -62], [170, -78]];
    pts.forEach(function(p, i){ fl += flower(p[0], p[1], i % 3 ? '#ff9fc0' : '#ff7aa8', 9 + (i % 3) * 2); });
    return G(W(br + fl), x, y, flip ? -k : k);
  }
  function banhChung(x, y, k){
    var f = '<rect x="-40" y="-70" width="80" height="70" rx="6" fill="#4fae74"/><path d="M-40 -46 L40 -46 M-40 -22 L40 -22 M-14 -70 L-14 0 M14 -70 L14 0" stroke="#d6f0c8" stroke-width="4"/>';
    return G(W(f) + P('<rect x="-40" y="-70" width="80" height="70" rx="6"/>', 1.4), x, y, k);
  }
  function flagVN(x, y, k, r){
    var st = 'M0 -12 L3.5 -3.7 L12.4 -3.7 L5.2 1.6 L7.9 10 L0 4.9 L-7.9 10 L-5.2 1.6 L-12.4 -3.7 L-3.5 -3.7 Z';
    var f = '<path d="M0 0 L0 -130" stroke="#a8775a" stroke-width="4" stroke-linecap="round"/><path d="M2 -128 Q30 -136 58 -126 Q78 -120 92 -126 L92 -74 Q76 -68 58 -74 Q30 -84 2 -76 Z" fill="#e8322b"/>' + G('<path d="' + st + '" fill="#ffd400"/>', 47, -101, 1.35);
    return G(W(f), x, y, k, r);
  }
  function flagGarland(x1, y1, x2, y2, cnt){
    var s = '<path d="M' + x1 + ' ' + y1 + ' Q' + n((x1 + x2) / 2) + ' ' + n(Math.max(y1, y2) + 60) + ' ' + x2 + ' ' + y2 + '" stroke="#a8775a" stroke-width="2.4" fill="none"/>';
    for (var i = 1; i < cnt; i++) { var t = i / cnt, x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * (x1 + x2) / 2 + t * t * x2, y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 60) + t * t * y2;
      s += '<path d="M' + n(x - 16) + ' ' + n(y) + ' L' + n(x + 16) + ' ' + n(y) + ' L' + n(x) + ' ' + n(y + 34) + ' Z" fill="' + (i % 2 ? '#e8322b' : '#ffd400') + '"/>'; }
    return W(s);
  }
  function sea(y, w){
    return '<g filter="url(#wcs)"><path d="M0 ' + y + ' L' + w + ' ' + y + ' L' + w + ' ' + (y + 160) + ' L0 ' + (y + 160) + ' Z" fill="#7fd0f0" opacity=".85"/></g>' +
      W('<path d="M0 ' + (y + 30) + ' Q60 ' + (y + 14) + ' 120 ' + (y + 30) + ' T240 ' + (y + 30) + ' T360 ' + (y + 30) + ' T480 ' + (y + 30) + ' T600 ' + (y + 30) + ' T720 ' + (y + 30) + ' T840 ' + (y + 30) + ' T960 ' + (y + 30) + ' T1080 ' + (y + 30) + ' T1200 ' + (y + 30) + ' T1320 ' + (y + 30) + '" stroke="#fff" stroke-width="6" fill="none" opacity=".9"/>');
  }
  function umbrella(x, y, k){
    var f = '<path d="M0 0 L0 -170" stroke="#a8775a" stroke-width="5"/><path d="M-120 -150 Q0 -260 120 -150 Q90 -166 60 -150 Q30 -166 0 -150 Q-30 -166 -60 -150 Q-90 -166 -120 -150 Z" fill="#ff8a7a"/><path d="M-60 -150 Q-40 -230 0 -232 Q40 -230 60 -150 Q30 -166 0 -150 Q-30 -166 -60 -150 Z" fill="#fff4dc"/>';
    return G(W(f), x, y, k);
  }
  function gradCap(c){ c = c || '#2e4a56'; return '<path d="M-30 -164 L0 -178 L30 -164 L0 -150 Z" fill="' + c + '"/><path d="M-18 -158 L-18 -146 Q0 -138 18 -146 L18 -158" fill="' + c + '"/><path d="M26 -165 L30 -136" stroke="#ffd35a" stroke-width="3"/><circle cx="30" cy="-134" r="4" fill="#ffd35a"/>'; }
  function scroll(c){ c = c || '#fff4dc'; return '<rect x="-6" y="-26" width="12" height="40" rx="5" fill="' + c + '" transform="rotate(30)"/><rect x="-7" y="-4" width="14" height="5" fill="#e8322b" transform="rotate(30)"/>'; }
  function kite(x, y, k, c){
    c = c || '#ff8a7a';
    var f = '<path d="M0 -60 L44 0 L0 60 L-44 0 Z" fill="' + c + '"/><path d="M0 -60 L0 60 M-44 0 L44 0" stroke="#fff" stroke-width="3"/>';
    var t = '<path d="M0 60 Q-20 100 10 140 Q30 180 0 220" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".6"/>' + '<path d="M-6 100 l12 6 l-12 6z M4 150 l12 6 l-12 6z" fill="#ffd35a"/>';
    return G(t + W(f), x, y, k);
  }
  function heart(x, y, k, c){ return G(W('<path d="M0 12 C-30 -8 -22 -34 0 -20 C22 -34 30 -8 0 12 Z" fill="' + (c || '#ff7a8a') + '"/>'), x, y, k); }
  function book(c){ return '<path d="M-20 -14 L0 -8 L20 -14 L20 10 L0 16 L-20 10 Z" fill="' + (c || '#6aa8e8') + '"/><path d="M0 -8 L0 16" stroke="#fff" stroke-width="2"/>'; }
  function bag(c){ return '<rect x="-16" y="-20" width="32" height="38" rx="8" fill="' + (c || '#ffd35a') + '"/><rect x="-10" y="-4" width="20" height="12" rx="3" fill="#fff" opacity=".6"/>'; }
  function lixi(){ return '<rect x="-11" y="-16" width="22" height="30" rx="3" fill="#e8322b"/><circle cx="0" cy="-2" r="5" fill="#ffd400"/>'; }
  function drum(x, y, k){
    var f = '<ellipse cx="0" cy="-70" rx="56" ry="16" fill="#ffe0a8"/><path d="M-56 -70 L-56 -10 Q0 8 56 -10 L56 -70 Q0 -54 -56 -70 Z" fill="#e8604c"/><path d="M-56 -40 Q0 -24 56 -40" stroke="#ffd35a" stroke-width="5" fill="none"/>';
    return G(W(f) + P('<ellipse cx="0" cy="-70" rx="56" ry="16"/><path d="M-56 -70 L-56 -10 Q0 8 56 -10 L56 -70"/>', 1.4), x, y, k);
  }

  window.WC = { defs: defs, blob: blob, blobD: blobD, wash: wash, paper: paper, W: W, P: P, G: G, seed: setSeed, rnd: rnd,
    kid: kid, teacher: teacher, tree: tree, bush: bush, flower: flower, flowers: flowers, bouquet: bouquet, dove: dove,
    balloon: balloon, xtree: xtree, gift: gift, sun: sun, cloud: cloud, confetti: confetti, snow: snow, holly: holly, INK: INK,
    school: school, lantern: lantern, starLantern: starLantern, moon: moon, peach: peach, banhChung: banhChung, flagVN: flagVN, flagGarland: flagGarland,
    sea: sea, umbrella: umbrella, gradCap: gradCap, scroll: scroll, kite: kite, heart: heart, book: book, bag: bag, lixi: lixi, drum: drum };
})();
