/* to-mau-a: thêm tranh tô màu cho Tháng 9 (Trường mầm non · Trung thu),
   Tháng 10 (Bản thân · 20/10), Tháng 11 (Gia đình và cô giáo · 20/11).
   Hình SVG tự vẽ, nguyên bản, khung 1000 × 1000, nét đen nền trắng. */
(function(){
  var L = TOMAU.lib, W = L.W, N = L.N, K = L.K, r1 = L.r1, tp = L.tp, mini = L.mini, cloud = L.cloud, sun = L.sun,
    star = L.star, heart = L.heart, flower = L.flower, grass = L.grass, bush = L.bush, line = L.line, drop = L.drop, bird = L.bird, rot = L.rot;

  /* ---------- nhân vật: đầu chuẩn tâm (0,0), bán kính 265 ---------- */
  function dot(x, y, r){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" ' + K + ' stroke="none"/>'; }
  function eyes(){ return '<ellipse cx="-100" cy="40" rx="30" ry="38"/><ellipse cx="100" cy="40" rx="30" ry="38"/>' +
      dot(-97, 48, 17) + dot(103, 48, 17) + '<circle cx="-90" cy="38" r="6" fill="#fff" stroke="none"/><circle cx="110" cy="38" r="6" fill="#fff" stroke="none"/>'; }
  function face(o){ o = o || {};
    var s = eyes() + '<circle cx="-172" cy="125" r="34" ' + W + '/><circle cx="172" cy="125" r="34" ' + W + '/>' +
      line('M2 92 Q14 110 -4 118');
    s += o.small ? line('M-55 160 Q0 205 55 160') : '<path d="M-82 155 Q0 255 82 155 Z"/>';
    if (o.brow) s += line('M-138 -22 Q-100 -46 -62 -22 M62 -22 Q100 -46 138 -22');
    return s; }
  function ears(){ return '<circle cx="-258" cy="40" r="50"/><circle cx="258" cy="40" r="50"/>'; }
  var HEAD = '<circle cx="0" cy="0" r="265"/>';
  var hairBoy = '<path d="M-264 -10 C-276 -240 -140 -292 0 -292 C140 -292 276 -240 264 -10 C210 -60 160 -120 132 -175 C84 -105 -20 -82 -128 -108 C-176 -64 -214 -36 -264 -10 Z"/>' +
    '<path d="M0 -290 C-18 -345 22 -372 66 -358" ' + N + '/>';
  var bangs = '<path d="M-264 0 C-278 -250 -130 -298 0 -298 C130 -298 278 -250 264 0 C236 -84 196 -146 154 -168 Q104 -104 46 -150 Q0 -96 -50 -150 Q-104 -104 -152 -168 C-196 -146 -236 -84 -264 0 Z"/>';
  function bow(x, y, s){ s = s || 1; return '<path d="' + tp('M0 0 L-70 -42 Q-84 0 -70 42 Z M0 0 L70 -42 Q84 0 70 42 Z', s, x, y) + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r1(22 * s) + '"/>'; }
  function kidGirl(o){ o = o || {};
    return '<path d="M-250 -110 C-380 -90 -420 60 -360 170 C-330 120 -300 40 -250 -10 Z"/><path d="M250 -110 C380 -90 420 60 360 170 C330 120 300 40 250 -10 Z"/>' +
      ears() + HEAD + bangs + bow(-255, -130, .9) + bow(255, -130, .9) + face(o); }
  function kidBoy(o){ return ears() + HEAD + hairBoy + face(o); }
  /* cánh tay tròn + nắm tay tròn (không vẽ ngón) */
  function arm(x, y, a, len, w){ len = len || 150; w = w || 52; var t = a * Math.PI / 180;
    return rot('<rect x="' + (-w / 2) + '" y="0" width="' + w + '" height="' + len + '" rx="' + (w / 2) + '"/>', x, y, a) +
      '<circle cx="' + r1(x - Math.sin(t) * (len + 6)) + '" cy="' + r1(y + Math.cos(t) * (len + 6)) + '" r="' + r1(w * .66) + '"/>'; }

  function sleepFace(){ return line('M-132 40 Q-100 72 -68 40 M68 40 Q100 72 132 40') +
      '<circle cx="-172" cy="120" r="34" ' + W + '/><circle cx="172" cy="120" r="34" ' + W + '/>' + line('M-40 160 Q0 196 40 160'); }
  var hairBob = '<path d="M-292 140 C-322 -210 -170 -305 0 -305 C170 -305 322 -210 292 140 C286 190 236 200 214 170 L-214 170 C-236 200 -286 190 -292 140 Z"/>';
  var hairMom = '<path d="M-290 0 C-306 -262 -140 -300 0 -300 C140 -300 306 -262 290 0 C300 160 330 280 300 360 C250 380 200 360 180 330 L-180 330 C-200 360 -250 380 -300 360 C-330 280 -300 160 -290 0 Z"/>';
  var sideBangs = '<path d="M-264 10 C-280 -250 -130 -300 0 -300 C130 -300 280 -250 264 10 C240 -80 210 -140 170 -170 C90 -100 -40 -120 -110 -190 C-170 -150 -240 -80 -264 10 Z"/>';
  var hairDad = '<path d="M-264 -20 C-276 -250 -140 -296 0 -296 C140 -296 276 -250 264 -20 C244 -100 214 -140 176 -162 C80 -150 -40 -150 -110 -200 C-170 -160 -236 -100 -264 -20 Z"/>' + '<path d="M-110 -200 C-60 -250 40 -270 120 -250" ' + N + ' ' + W + '/>';
  function girlHead(o){ return mini(kidGirl(o), 0, 0, 1); }
  function g(svg, x, y){ return '<g transform="translate(' + x + ' ' + y + ')">' + svg + '</g>'; }
  function shoes(x1, x2, y){ return '<path d="M' + (x1 - 42) + ' ' + (y + 37) + ' Q' + (x1 - 42) + ' ' + y + ' ' + x1 + ' ' + y + ' H' + (x1 + 46) + ' V' + (y + 37) + ' Z"/>' +
      '<path d="M' + (x2 + 42) + ' ' + (y + 37) + ' Q' + (x2 + 42) + ' ' + y + ' ' + x2 + ' ' + y + ' H' + (x2 - 46) + ' V' + (y + 37) + ' Z"/>'; }
  function tulip(x, y, s){ return '<path d="' + tp('M-70 -50 C-82 40 -50 95 0 95 C50 95 82 40 70 -50 L36 -8 L0 -70 L-36 -8 Z', s || 1, x, y) + '"/>'; }
  function leaf(x, y, rx, ry, a){ return '<path d="' + tp('M0 -1 C0.9 -0.5 0.9 0.5 0 1 C-0.9 0.5 -0.9 -0.5 0 -1 Z', 1, 0, 0).replace(/-?\d+(\.\d+)?/g, function(n){ return n; }) + '" transform="translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + rx + ' ' + ry + ')" vector-effect="non-scaling-stroke"/>'; }
  function moon(x, y, r){ return '<path d="M' + x + ' ' + (y - r) + ' A' + r + ' ' + r + ' 0 1 0 ' + r1(x + r * .88) + ' ' + r1(y + r * .47) + ' A' + r1(r * .8) + ' ' + r1(r * .8) + ' 0 1 1 ' + x + ' ' + (y - r) + ' Z"/>'; }

  /* ======================= THÁNG 9 · TRƯỜNG MẦM NON ======================= */
  /* bé tóc ngắn đeo cặp đi học, ngôi trường nhỏ phía xa */
  var diHoc = (function(){
    var kid = '<rect x="-240" y="455" width="230" height="290" rx="56"/>' + '<rect x="-232" y="600" width="120" height="110" rx="26"/>' + line('M-232 640 H-112') +
      '<rect x="-64" y="760" width="46" height="115" rx="18"/><rect x="18" y="760" width="46" height="115" rx="18"/>' + shoes(-60, 60, 865) +
      arm(105, 495, -140) +
      '<path d="M-110 650 H110 L150 790 Q0 812 -150 790 Z"/>' + line('M-40 655 L-55 800 M40 655 L55 800') +
      '<path d="M-140 470 Q-80 445 0 445 Q80 445 140 470 L162 560 L108 574 V665 H-108 V574 L-162 560 Z"/>' +
      '<path d="M-50 448 L0 500 L50 448" ' + N + ' ' + W + '/>' + '<path d="M-28 470 L0 500 L28 470 L0 535 Z" ' + W + '/>' +
      '<path d="M104 452 L74 448 Q92 560 112 652 L138 646 Q122 560 104 452 Z"/>' +
      arm(-118, 492, 8, 150) +
      mini(hairBob + HEAD + bangs + face() + star(-178, -170, 52), 0, 285, .6);
    var school = '<path d="M680 640 L810 545 L940 640 Z"/><rect x="700" y="640" width="220" height="250"/>' +
      '<path d="M780 890 V790 Q780 760 810 760 Q840 760 840 790 V890 Z"/>' +
      '<rect x="725" y="670" width="60" height="55" rx="6"/><rect x="835" y="670" width="60" height="55" rx="6"/>' +
      line('M810 545 V450', 9) + '<path d="M810 452 L880 472 L810 494 Z"/>';
    return sun(95, 105, 36, 1) + cloud(640, 110, .7) + cloud(890, 260, .55) + school + g(kid, 420, 0) +
      line('M20 900 H980', 9) + grass(60, 975, 6) + flower(640, 850, 40) + line('M640 870 V900') + grass(720, 975, 7);
  })();

  /* lớp học: bảng, bàn nhỏ, hai ghế */
  var lopHoc = (function(){
    function chair(x){ return '<rect x="' + (x - 70) + '" y="560" width="140" height="150" rx="26"/>' +
      '<rect x="' + (x - 88) + '" y="700" width="176" height="40" rx="14"/>' +
      '<rect x="' + (x - 75) + '" y="740" width="28" height="150" rx="10"/><rect x="' + (x + 47) + '" y="740" width="28" height="150" rx="10"/>' + heart(x, 630, 70); }
    return '<rect x="150" y="70" width="700" height="420" rx="24"/><rect x="185" y="105" width="630" height="350" rx="12"/>' +
      '<rect x="160" y="490" width="680" height="34" rx="12"/><rect x="250" y="470" width="80" height="22" rx="8"/><rect x="620" y="466" width="90" height="26" rx="8"/>' +
      line('M240 300 L285 175 L330 300 M258 255 H312', 10) +
      line('M380 175 V300 M380 175 H420 Q460 175 460 207 Q460 237 420 237 H380 M420 237 Q470 237 470 268 Q470 300 420 300 H380', 10) +
      line('M590 195 Q560 170 535 180 Q505 195 505 238 Q505 282 535 296 Q562 306 590 282', 10) +
      sun(720, 200, 40, 1) + flower(700, 380, 50) + line('M700 405 V445') +
      line('M260 360 Q300 330 340 360 Q380 390 420 360 Q460 330 500 360 Q540 390 580 360', 10) +
      chair(150) + chair(850) +
      '<rect x="270" y="660" width="460" height="56" rx="18"/>' +
      '<rect x="300" y="716" width="34" height="200" rx="12"/><rect x="666" y="716" width="34" height="200" rx="12"/>' +
      '<path d="M330 660 L345 600 H495 L500 660 Z"/><path d="M670 660 L655 600 H505 L500 660 Z"/>' + line('M500 600 V660') +
      '<rect x="560" y="560" width="70" height="44" rx="10" transform="rotate(-6 595 580)" ' + N + '/>' +
      line('M20 930 H980', 9);
  })();

  /* xếp khối: 3 khối vuông có chữ, mái tam giác, khối trụ, quả bóng */
  var xepKhoi = (function(){
    function cube(x, y, s, inner){ var d = r1(s * .28);
      return '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" rx="10"/>' +
        '<path d="M' + x + ' ' + y + ' L' + (x + d) + ' ' + (y - d) + ' H' + (x + s + d) + ' L' + (x + s) + ' ' + y + ' Z"/>' +
        '<path d="M' + (x + s) + ' ' + y + ' L' + (x + s + d) + ' ' + (y - d) + ' V' + (y + s - d) + ' L' + (x + s) + ' ' + (y + s) + ' Z"/>' +
        g(inner, x + s / 2, y + s / 2); }
    var A = line('M-55 70 L0 -70 L55 70 M-33 20 H33', 10), B = line('M-45 -70 V70 M-45 -70 H5 Q50 -70 50 -35 Q50 0 5 0 H-45 M5 0 Q58 0 58 35 Q58 70 5 70 H-45', 10),
      C = line('M52 -48 Q30 -72 0 -72 Q-58 -72 -58 0 Q-58 72 0 72 Q30 72 52 48', 10);
    return star(120, 130, 46) + star(880, 160, 40) + cloud(560, 110, .7) +
      cube(110, 650, 230, A) + cube(395, 650, 230, B) + cube(250, 395, 230, heart(0, 8, 130)) +
      '<path d="M250 395 L365 200 L480 395 Z"/><path d="M365 200 L429 136 L544 331 L480 395 Z"/>' + star(365, 325, 40) +
      '<path d="M710 520 V880 A95 30 0 0 0 900 880 V520 Z"/><ellipse cx="805" cy="520" rx="95" ry="30"/>' + g(C, 805, 710) +
      line('M40 880 H960', 9) + grass(60, 960, 7) + grass(680, 960, 8);
  })();

  /* đèn cá chép Trung thu */
  var caChep = (function(){
    var sc = ''; [[430, 360], [430, 450], [430, 540], [510, 400], [510, 490], [590, 430]].forEach(function(q){ sc += 'M' + q[0] + ' ' + q[1] + ' q38 36 0 72 '; });
    return moon(130, 110, 62) + star(880, 80, 32) + star(640, 70, 24) + star(900, 880, 38) + star(110, 860, 30) + star(560, 900, 26) +
      '<rect x="50" y="198" width="900" height="30" rx="15" transform="rotate(-6 500 213)"/>' + '<rect x="40" y="230" width="90" height="46" rx="16" transform="rotate(-6 85 253)"/>' +
      line('M480 186 V250', 7) +
      '<path d="M715 470 C760 330 880 250 950 262 C905 340 890 420 925 470 C890 520 905 610 950 690 C870 690 760 610 715 490 Z"/>' + line('M745 460 C800 380 860 330 920 300 M750 480 H900 M745 500 C800 570 860 620 920 660') +
      '<path d="M330 330 C360 230 470 205 600 232 C580 270 600 300 650 345 Z"/>' + line('M420 320 Q450 270 500 245 M520 330 Q540 290 575 262') +
      '<path d="M390 610 C380 690 440 730 510 712 C485 680 475 650 485 612 Z"/><path d="M560 600 C580 660 640 680 680 660 C650 640 640 610 640 580 Z"/>' +
      '<path d="M150 520 C160 380 320 300 490 308 C620 314 700 380 740 475 C700 565 620 615 490 622 C320 632 160 630 150 520 Z"/>' +
      line('M340 335 Q295 470 345 608') + line(sc) +
      '<circle cx="250" cy="455" r="46"/>' + dot(256, 463, 23) + '<circle cx="248" cy="449" r="7" fill="#fff" stroke="none"/>' +
      line('M160 535 Q182 552 206 538 M178 548 C150 600 175 640 215 625') + '<circle cx="262" cy="545" r="26" ' + W + '/>' +
      line('M470 622 V745', 7) + '<circle cx="470" cy="760" r="18"/><path d="M440 776 H500 L515 890 H425 Z"/>' + line('M455 790 L448 885 M470 790 V885 M485 790 L492 885');
  })();

  /* thỏ ngọc ngắm trăng rằm, ôm bánh trung thu */
  var thoNgoc = (function(){
    var ear = '<ellipse cx="0" cy="0" rx="52" ry="140"/><ellipse cx="0" cy="12" rx="24" ry="96" ' + W + '/>';
    return '<circle cx="500" cy="380" r="300"/>' + '<circle cx="380" cy="280" r="40" ' + W + '/><circle cx="640" cy="230" r="28" ' + W + '/>' +
      cloud(200, 620, 1) + cloud(830, 600, 1.05) + star(110, 120, 38) + star(890, 110, 44) + star(110, 400, 26) + star(900, 380, 26) +
      '<path d="M50 990 Q500 790 950 990 Z"/>' +
      rot(ear, 430, 340, -14) + rot(ear, 570, 340, 14) +
      '<ellipse cx="500" cy="740" rx="175" ry="160"/>' + '<ellipse cx="500" cy="770" rx="105" ry="110" ' + W + '/>' +
      '<ellipse cx="385" cy="890" rx="70" ry="38"/><ellipse cx="615" cy="890" rx="70" ry="38"/>' +
      '<circle cx="500" cy="500" r="150"/>' +
      '<ellipse cx="445" cy="490" rx="20" ry="26"/><ellipse cx="555" cy="490" rx="20" ry="26"/>' + dot(447, 495, 12) + dot(557, 495, 12) +
      '<circle cx="395" cy="550" r="24" ' + W + '/><circle cx="605" cy="550" r="24" ' + W + '/>' +
      '<path d="M484 535 H516 L500 552 Z"/>' + line('M500 553 Q485 580 466 568 M500 553 Q515 580 534 568') +
      '<rect x="420" y="660" width="160" height="120" rx="34"/>' + flower(500, 720, 44, 4) +
      '<circle cx="410" cy="700" r="34"/><circle cx="590" cy="700" r="34"/>';
  })();

  /* bánh trung thu trên đĩa */
  var banhTT = (function(){
    function scal(cx, cy, rx, ry, n){ var d = '';
      for (var i = 0; i <= n; i++) { var a = i * 2 * Math.PI / n, x = r1(cx + Math.cos(a) * rx), y = r1(cy + Math.sin(a) * ry);
        if (!i) d += 'M' + x + ' ' + y; else { var m = a - Math.PI / n; d += ' Q' + r1(cx + Math.cos(m) * rx * 1.12) + ' ' + r1(cy + Math.sin(m) * ry * 1.14) + ' ' + x + ' ' + y; } }
      return d + ' Z'; }
    var cx = 470, cy = 470, rx = 290, ry = 165, h = 130;
    var side = '<path d="M' + (cx - rx - 8) + ' ' + cy + ' V' + (cy + h) + ' A' + (rx + 8) + ' ' + (ry + 8) + ' 0 0 0 ' + (cx + rx + 8) + ' ' + (cy + h) + ' V' + cy + ' Z"/>';
    var rib = ''; [-.75, -.4, 0, .4, .75].forEach(function(t){ var x = r1(cx + t * (rx + 8)), y = r1(cy + Math.sqrt(1 - t * t) * (ry + 8)); rib += 'M' + x + ' ' + y + ' V' + r1(y + h - 8) + ' '; });
    var top = '<path d="' + scal(cx, cy, rx, ry, 14) + '"/>' + '<ellipse cx="' + cx + '" cy="' + cy + '" rx="185" ry="100" ' + W + '/>';
    var fl = ''; for (var i = 0; i < 4; i++) { var a = i * Math.PI / 2; fl += '<ellipse cx="' + r1(cx + Math.cos(a) * 62) + '" cy="' + r1(cy + Math.sin(a) * 34) + '" rx="' + (i % 2 ? 46 : 56) + '" ry="' + (i % 2 ? 30 : 26) + '" ' + W + '/>'; }
    fl += '<circle cx="' + cx + '" cy="' + cy + '" r="24" ' + W + '/>';
    var small = '<path d="M700 640 V700 A110 62 0 0 0 920 700 V640 Z"/>' + '<path d="' + scal(810, 640, 110, 62, 10) + '"/>' + flower(810, 640, 46, 4).replace(/<circle/g, '<circle ' + W);
    return moon(130, 140, 72) + star(870, 120, 44) + star(700, 80, 28) + star(320, 90, 30) + cloud(520, 150, .6) +
      g('<ellipse cx="500" cy="760" rx="440" ry="140"/>' + line('M120 740 A390 105 0 0 0 880 740') + side + line(rib) + top + fl + small, 0, 70);
  })();

  TOMAU.add(9, [['BÉ ĐI HỌC', diHoc], ['LỚP HỌC', lopHoc], ['XẾP KHỐI', xepKhoi], ['ĐÈN CÁ CHÉP', caChep], ['THỎ NGỌC', thoNgoc], ['BÁNH TRUNG THU', banhTT]]);

  /* ======================= THÁNG 10 · BẢN THÂN ======================= */
  var beGai = (function(){
    return star(860, 170, 40) + heart(880, 640, 80) + star(890, 420, 30) + star(330, 90, 28) + heart(110, 640, 64) +
      line('M200 352 C230 420 250 520 290 600 C305 625 312 630 318 636', 6) +
      '<ellipse cx="200" cy="240" rx="96" ry="116"/>' + '<path d="M200 356 L182 382 H218 Z"/>' + line('M150 200 Q160 160 190 145', 7) +
      '<rect x="436" y="770" width="46" height="110" rx="18"/><rect x="518" y="770" width="46" height="110" rx="18"/>' + shoes(440, 560, 868) +
      arm(395, 495, 40) + arm(605, 495, -118) +
      '<path d="M430 450 Q500 470 570 450 L620 560 L720 790 Q500 830 280 790 L380 560 Z"/>' +
      line('M300 760 Q500 798 700 760') + heart(500, 650, 90) +
      '<ellipse cx="398" cy="490" rx="46" ry="34" transform="rotate(-35 398 490)"/><ellipse cx="602" cy="490" rx="46" ry="34" transform="rotate(35 602 490)"/>' +
      '<path d="M450 452 L500 500 L550 452" ' + N + ' ' + W + '/>' +
      mini(kidGirl(), 500, 285, .6) +
      flower(150, 870, 55) + line('M150 900 V960') + flower(860, 870, 55) + line('M860 900 V960') +
      line('M60 960 H940', 9);
  })();

  var beTrai = (function(){
    return sun(140, 140, 52, 1) + cloud(830, 150, .8) +
      '<rect x="436" y="740" width="46" height="135" rx="18"/><rect x="518" y="740" width="46" height="135" rx="18"/>' + shoes(440, 560, 862) +
      arm(395, 495, 140) + arm(605, 495, -140) +
      '<path d="M418 650 H582 L590 790 H508 L500 720 L492 790 H410 Z"/>' +
      '<path d="M360 470 Q420 445 500 445 Q580 445 640 470 L660 560 L605 575 V670 H395 V575 L340 560 Z"/>' +
      line('M455 448 Q500 490 545 448') + star(500, 580, 56) +
      mini(kidBoy(), 500, 285, .6) +
      bush(40, 960) + bush(820, 960) + line('M20 960 H980', 9) + star(150, 640, 30) + star(860, 640, 36);
  })();

  /* đôi giày thể thao */
  var giay = (function(){
    var shoe = '<path d="M-300 100 V-40 C-300 -115 -265 -150 -215 -150 C-170 -150 -150 -118 -110 -106 C-60 -92 -20 -62 30 -36 C130 4 250 14 300 50 C326 70 334 90 330 100 Z"/>' +
      '<path d="M-300 -30 C-262 -30 -232 -6 -232 34 V100 H-300 Z" ' + W + '/>' +
      '<path d="M196 18 C262 32 312 62 326 100 H168 C172 66 182 38 196 18 Z" ' + W + '/>' +
      line('M-282 -112 Q-200 -82 -120 -104') + line('M-92 -96 L-64 -54 M-44 -72 L-16 -32 M4 -48 L32 -10') +
      '<rect x="-330" y="98" width="676" height="62" rx="30"/>' + star(-40, 40, 46) + bow(-10, -78, .6);
    return heart(150, 140, 90) + star(860, 130, 44) + star(120, 480, 30) + star(890, 560, 30) + heart(860, 880, 70) + star(140, 880, 36) +
      mini(shoe, 560, 340, .8) + g(shoe, 440, 650);
  })();

  /* mũ vành có nơ */
  var mu = (function(){
    return sun(150, 150, 55, 1) + cloud(840, 140, .85) + bird(560, 120) +
      '<ellipse cx="500" cy="620" rx="410" ry="150"/>' + line('M140 640 Q500 760 860 640') +
      '<path d="M250 620 C240 400 350 300 500 300 C650 300 760 400 750 620 C680 660 320 660 250 620 Z"/>' +
      '<path d="M258 540 C330 580 670 580 742 540 L750 620 C680 660 320 660 250 620 Z"/>' +
      '<path d="M628 600 L596 704 L640 692 Z"/><path d="M652 600 L702 694 L662 706 Z"/>' + bow(640, 585, 1.1) +
      flower(380, 560, 70) +
      flower(150, 880, 50) + flower(850, 880, 50) + grass(260, 960, 8) + grass(560, 960, 8);
  })();

  /* quả bóng */
  var bong = (function(){
    var cx = 500, cy = 470, r = 310;
    return star(120, 130, 44) + star(880, 140, 40) + star(110, 640, 30) + star(890, 650, 34) +
      line('M110 400 Q150 330 210 300 M790 300 Q850 330 890 400', 9) +
      '<ellipse cx="500" cy="880" rx="250" ry="38"/>' + line('M380 940 H620 M440 975 H560', 7) +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>' +
      line('M500 160 C350 260 350 680 500 780 M500 160 C650 260 650 680 500 780 M190 470 C320 400 680 400 810 470', 9) +
      '<ellipse cx="500" cy="160" rx="48" ry="24"/>' + line('M300 300 Q340 250 390 230');
  })();

  /* bé tắm bồn, vòi sen, vịt cao su */
  var tam = (function(){
    var drops = drop(560, 250, .5) + drop(630, 290, .5) + drop(700, 250, .5) + drop(770, 290, .5) + drop(665, 360, .45) + drop(740, 380, .45);
    var b = 'M90 640 V600', x = 90, i = 0;
    while (x < 900) { var r = i % 2 ? 40 : 52; if (x + 2 * r > 910) r = (910 - x) / 2; b += ' a' + r + ' ' + r + ' 0 0 1 ' + (2 * r) + ' 0'; x += 2 * r; i++; }
    b += ' V640 Z';
    var duck = '<path d="M690 545 L665 492 L726 520 Z"/><ellipse cx="770" cy="550" rx="98" ry="56"/>' + line('M730 545 Q770 585 810 545') +
      '<circle cx="840" cy="465" r="50"/><path d="M882 458 L930 470 L882 488 Z"/>' + dot(850, 455, 9);
    return '<rect x="880" y="40" width="36" height="420" rx="16"/><rect x="640" y="40" width="276" height="36" rx="16"/><rect x="622" y="60" width="36" height="90" rx="12"/>' +
      '<path d="M570 150 H710 L752 215 H528 Z"/>' + drops +
      '<circle cx="110" cy="200" r="34" ' + W + '/><circle cx="190" cy="120" r="22" ' + W + '/><circle cx="90" cy="320" r="24" ' + W + '/>' +
      mini(kidBoy(), 380, 420, .62) +
      '<path d="' + b + '"/>' + duck +
      '<path d="M80 630 H920 V660 C920 830 810 890 700 890 H300 C190 890 80 830 80 660 Z"/>' + line('M80 670 H920') + star(300, 770, 50) + heart(500, 775, 110) + star(700, 770, 50) +
      '<path d="M250 885 L210 950 H300 L320 885 Z"/><path d="M750 885 L790 950 H700 L680 885 Z"/>' +
      line('M20 950 H980', 9);
  })();

  /* bình hoa tulip tặng mẹ */
  var hoaMe = (function(){
    return heart(140, 150, 100) + heart(860, 150, 100) + star(110, 500, 30) + star(900, 480, 30) + heart(850, 840, 80) + heart(150, 860, 70) +
      line('M500 560 V290 M500 560 C480 450 400 380 330 340 M500 560 C520 450 600 380 670 340', 14) +
      '<path d="M500 552 C420 548 362 500 352 440 C428 446 484 486 500 552 Z"/><path d="M500 548 C580 544 638 496 648 436 C572 442 516 482 500 548 Z"/>' +
      tulip(500, 230, 1.15) + tulip(320, 320, 1) + tulip(680, 320, 1) +
      '<path d="M380 600 C250 640 240 830 320 920 H680 C760 830 750 640 620 600 Z"/>' +
      '<rect x="360" y="560" width="280" height="56" rx="20"/>' +
      heart(500, 770, 170) + line('M280 880 H720');
  })();

  TOMAU.add(10, [['BÉ GÁI', beGai], ['BÉ TRAI', beTrai], ['ĐÔI GIÀY', giay], ['CHIẾC MŨ', mu], ['QUẢ BÓNG', bong], ['BÉ TẮM', tam], ['HOA TẶNG MẸ', hoaMe]]);

  /* ======================= THÁNG 11 · GIA ĐÌNH VÀ CÔ GIÁO ======================= */
  function dadHead(){ return ears() + HEAD + hairDad + face({ brow: 1 }); }
  function momHead(){ return hairMom + ears() + HEAD + sideBangs + face(); }

  /* gia đình: bố, mẹ, bé nắm tay */
  var giaDinh = (function(){
    var dad = '<path d="M-100 640 H100 L96 862 H14 L0 700 L-14 862 H-96 Z"/>' + shoes(-55, 55, 856) +
      arm(-112, 418, 6, 160, 46) + arm(112, 418, -4, 130, 46) +
      '<path d="M-122 410 Q-60 390 0 390 Q60 390 122 410 L144 520 L102 530 V650 H-102 V530 L-144 520 Z"/>' +
      '<path d="M-40 394 L0 440 L40 394" ' + N + ' ' + W + '/>' + '<path d="M0 440 L-14 470 L0 560 L14 470 Z" ' + W + '/>' +
      mini(dadHead(), 0, 270, .44);
    var mom = '<rect x="-52" y="790" width="36" height="66" rx="14"/><rect x="16" y="790" width="36" height="66" rx="14"/>' + shoes(-40, 40, 852) +
      arm(-104, 418, 4, 130, 46) + arm(104, 418, -6, 160, 46) +
      '<path d="M-92 400 Q0 384 92 400 L118 470 L180 800 Q0 832 -180 800 L-118 470 Z"/>' + line('M-160 770 Q0 798 160 770') +
      '<ellipse cx="-104" cy="430" rx="40" ry="30" transform="rotate(-35 -104 430)"/><ellipse cx="104" cy="430" rx="40" ry="30" transform="rotate(35 104 430)"/>' +
      flower(0, 620, 54) + mini(momHead(), 0, 270, .44);
    var kid = '<rect x="-40" y="760" width="32" height="90" rx="12"/><rect x="8" y="760" width="32" height="90" rx="12"/>' + shoes(-28, 28, 846) +
      arm(-52, 590, 105, 92, 40) + arm(52, 590, -105, 92, 40) +
      '<path d="M-60 562 Q0 552 60 562 L120 760 Q0 784 -120 760 Z"/>' + heart(0, 680, 64) +
      mini(kidGirl(), 0, 470, .34);
    return heart(500, 230, 150) + heart(380, 120, 70) + heart(620, 120, 70) + star(90, 120, 34) + star(910, 120, 34) +
      g(dad, 250, 0) + g(mom, 750, 0) + g(kid, 500, 0) +
      line('M30 900 H970', 9) + grass(60, 975, 6) + grass(400, 975, 8) + grass(760, 975, 6);
  })();

  /* em bé ngủ trong nôi, đồ chơi treo */
  var emBe = (function(){
    var baby = ears() + HEAD + '<path d="M0 -262 C-30 -330 40 -360 70 -320 C90 -290 60 -262 40 -280" ' + N + '/>' + sleepFace();
    var hang = line('M250 40 H750', 9) + line('M330 40 V120 M500 40 V150 M670 40 V110', 7) +
      star(330, 160, 42) + moon(500, 200, 52) + heart(670, 150, 80);
    var sc = 'M290 520 H850 V570 Q850 600 820 600', x = 820; while (x > 340) { sc += ' a30 30 0 0 1 -60 0'; x -= 60; } sc += ' Q290 600 290 570 Z';
    return hang + line('M740 260 H790 L740 310 H790 M820 200 H850 L820 230 H850', 8) +
      '<path d="M110 880 Q500 990 890 880 L900 912 Q500 1022 100 912 Z"/>' +
      '<rect x="240" y="760" width="40" height="140" rx="12"/><rect x="720" y="760" width="40" height="140" rx="12"/>' +
      mini(baby, 610, 420, .46) +
      '<path d="M140 520 H860 C860 750 720 840 500 840 C280 840 140 750 140 520 Z"/>' +
      '<path d="' + sc + '" ' + W + '/>' +
      heart(420, 720, 90) + star(580, 720, 46) + heart(730, 690, 70) +
      '<path d="M140 525 C120 300 300 196 450 246 C410 330 400 430 430 525 Z"/>' + line('M168 410 Q300 330 412 372') +
      star(890, 470, 30) + star(110, 160, 30);
  })();

  /* bữa cơm gia đình */
  var banAn = (function(){
    var bowl = function(x, y, s){ return '<path d="' + tp('M-95 0 C-90 -62 90 -62 95 0 Z', s, x, y) + '"/><path d="' + tp('M-100 0 L100 0 C100 70 60 105 0 105 C-60 105 -100 70 -100 0 Z', s, x, y) + '"/><rect x="' + r1(x - 34 * s) + '" y="' + r1(y + 100 * s) + '" width="' + r1(68 * s) + '" height="' + r1(18 * s) + '" rx="6"/>'; };
    var hem = '', x = 920; while (x > 100) { hem += ' a41 41 0 0 1 -82 0'; x -= 82; }
    function sticks(x, y, a){ return rot('<rect x="-110" y="-8" width="220" height="14" rx="7"/><rect x="-110" y="12" width="220" height="14" rx="7"/>', x, y, a); }
    return '<circle cx="150" cy="170" r="88"/>' + line('M150 170 V112 M150 170 L192 192') + dot(150, 170, 10) +
      '<rect x="740" y="80" width="190" height="170" rx="16"/><rect x="765" y="105" width="140" height="120" rx="8" ' + W + '/>' + heart(835, 168, 90) +
      line('M440 300 Q460 270 440 240 Q420 210 440 180 M500 300 Q520 270 500 240 Q480 210 500 180 M560 300 Q580 270 560 240 Q540 210 560 180', 7) +
      '<rect x="40" y="430" width="120" height="330" rx="30"/>' + heart(100, 530, 66) + '<rect x="840" y="430" width="120" height="330" rx="30"/>' + heart(900, 530, 66) +
      '<rect x="150" y="740" width="44" height="190" rx="12"/><rect x="806" y="740" width="44" height="190" rx="12"/>' +
      '<path d="M80 640 L200 450 H800 L920 640 Z"/>' +
      '<path d="M80 640 H920 V735' + hem + ' Z"/>' +
      '<rect x="350" y="425" width="300" height="22" rx="10"/><rect x="350" y="425" width="300" height="22" rx="10"/>' +
      '<path d="M370 440 H630 V540 C630 575 605 590 575 590 H425 C395 590 370 575 370 540 Z"/>' + '<path d="M360 440 C370 340 630 340 640 440 Z"/>' + '<circle cx="500" cy="345" r="22"/>' +
      '<rect x="332" y="455" width="40" height="26" rx="10"/><rect x="628" y="455" width="40" height="26" rx="10"/>' + flower(500, 512, 46) +
      bowl(230, 545, .85) + bowl(770, 545, .85) + sticks(250, 640 - 30, -8) + sticks(750, 610, 8) +
      '<ellipse cx="500" cy="615" rx="150" ry="40"/>' + '<path d="M395 610 C420 570 520 565 555 605 C520 648 420 648 395 610 Z"/><path d="M555 605 L605 578 L605 636 Z"/>' + dot(428, 600, 8) + line('M475 585 Q488 607 475 630') +
      line('M20 930 H980', 9);
  })();

  /* cô giáo mặc áo dài bên bảng 20/11 */
  var coGiao = (function(){
    var n2 = 'M0 20 Q0 0 25 0 Q50 0 50 25 Q50 45 0 90 L52 90', n0 = 'M25 0 Q52 0 52 45 Q52 90 25 90 Q-2 90 -2 45 Q-2 0 25 0 Z', sl = 'M0 90 L40 0', n1 = 'M8 20 L30 0 L30 90';
    var txt = line(tp(n2, 1, 600, 190) + ' ' + tp(n0, 1, 670, 190) + ' ' + tp(sl, 1, 745, 190) + ' ' + tp(n1, 1, 800, 190) + ' ' + tp(n1, 1, 860, 190), 10);
    var head = '<circle cx="0" cy="-300" r="88"/><path d="M-288 40 C-304 -250 -140 -300 0 -300 C140 -300 304 -250 288 40 C260 100 230 120 200 110 L-200 110 C-230 120 -260 100 -288 40 Z"/>' + ears() + HEAD + sideBangs + face();
    var t = '<path d="M-92 570 H92 L170 905 H-170 Z"/>' + line('M0 650 V905') + shoes(-80, 80, 900) +
      '<path d="M-118 432 Q-118 400 -60 392 Q0 386 60 392 Q118 400 118 432 L96 575 H-96 Z"/>' + '<rect x="-38" y="372" width="76" height="36" rx="12"/>' +
      '<path d="M-96 568 H96 L128 900 H-128 Z"/>' + flower(0, 760, 64) + line('M-40 640 Q0 660 40 640') +
      arm(-112, 420, 12, 170, 46) + arm(112, 420, -12, 170, 46) +
      '<path d="M-150 480 Q-75 462 0 480 Q75 462 150 480 V610 Q75 592 0 610 Q-75 592 -150 610 Z"/>' + line('M0 480 V610') + heart(-75, 545, 64) + star(75, 545, 34) +
      '<circle cx="-148" cy="596" r="30"/><circle cx="148" cy="596" r="30"/>' +
      mini(head, 0, 250, .46);
    return '<rect x="540" y="110" width="420" height="380" rx="20"/><rect x="570" y="140" width="360" height="320" rx="10"/>' + txt +
      flower(660, 380, 48) + line('M660 405 V445') + sun(840, 380, 34, 1) +
      '<rect x="550" y="490" width="400" height="28" rx="10"/>' +
      g(t, 340, 0) +
      '<rect x="680" y="760" width="150" height="150" rx="30"/>' + line('M700 700 V760 M810 700 V760 M755 670 V760', 10) + tulip(700, 640, .7) + tulip(810, 640, .7) + tulip(755, 600, .8) + heart(755, 835, 70) +
      heart(110, 180, 80) + star(110, 520, 34) + star(600, 640, 30) +
      line('M20 940 H980', 9);
  })();

  /* ấm chén pha trà */
  var amChen = (function(){
    function cup(x, y){ return '<ellipse cx="' + x + '" cy="' + (y + 78) + '" rx="96" ry="24"/>' + '<path d="' + tp('M-70 0 L70 0 C70 60 38 84 0 84 C-38 84 -70 60 -70 0 Z', 1, x, y) + '"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="70" ry="16"/>' + heart(x, y + 40, 44) + line('M' + (x - 20) + ' ' + (y - 40) + ' q-14 -24 0 -48 M' + (x + 20) + ' ' + (y - 40) + ' q14 -24 0 -48', 6); }
    return star(120, 130, 40) + star(880, 130, 40) + heart(860, 330, 70) + heart(140, 300, 60) +
      '<ellipse cx="500" cy="810" rx="440" ry="110"/>' + line('M110 790 A395 80 0 0 0 890 790') +
      '<path d="M320 560 C250 545 200 500 165 410 L128 412 C160 520 220 600 310 645 Z"/>' +
      '<path d="M640 500 C770 470 790 660 640 680 L640 630 C716 618 716 536 640 550 Z"/>' +
      '<path d="M300 620 C280 480 360 410 470 410 C580 410 660 480 640 620 C630 710 560 740 470 740 C380 740 310 710 300 620 Z"/>' +
      '<path d="M372 410 C382 340 558 340 568 410 Z"/>' + '<ellipse cx="470" cy="410" rx="120" ry="20"/>' + '<circle cx="470" cy="322" r="24"/>' +
      flower(470, 585, 80) +
      cup(220, 760) + cup(780, 760);
  })();

  /* ô tô của bố: bố lái xe, bé ngồi sau */
  var oToBo = (function(){
    var w1 = 'M590 400 H630 Q660 400 680 425 L770 560 H590 Z', w2 = 'M310 560 L380 425 Q398 400 430 400 H560 V560 Z';
    var dad = mini(dadHead(), 668, 508, .3), kid = mini(kidGirl(), 452, 512, .27);
    return sun(860, 120, 50, 1) + cloud(170, 130, .9) + cloud(520, 110, .6) +
      '<path d="M100 720 C90 640 130 590 210 580 L290 420 C310 380 350 360 400 360 H640 C690 360 720 380 750 420 L840 570 C890 580 915 620 910 720 Z"/>' +
      '<path d="' + w2 + '"/><clipPath id="tm-otobo2-__ID"><path d="' + w2 + '"/></clipPath><g clip-path="url(#tm-otobo2-__ID)">' + kid + '</g><path d="' + w2 + '" ' + N + '/>' +
      '<path d="' + w1 + '"/><clipPath id="tm-otobo1-__ID"><path d="' + w1 + '"/></clipPath><g clip-path="url(#tm-otobo1-__ID)">' + dad + '</g><path d="' + w1 + '" ' + N + '/>' +
      line('M575 400 V715') + '<rect x="480" y="600" width="60" height="18" rx="8"/><rect x="620" y="600" width="60" height="18" rx="8"/>' +
      '<ellipse cx="880" cy="630" rx="20" ry="32"/><rect x="100" y="620" width="34" height="56" rx="10"/>' + bird(380, 250) + bird(470, 215, .7) +
      '<circle cx="270" cy="725" r="95"/><circle cx="270" cy="725" r="38"/><circle cx="740" cy="725" r="95"/><circle cx="740" cy="725" r="38"/>' +
      line('M20 820 H980', 9) + '<rect x="60" y="885" width="150" height="34" rx="12"/><rect x="320" y="885" width="150" height="34" rx="12"/><rect x="580" y="885" width="150" height="34" rx="12"/><rect x="840" y="885" width="140" height="34" rx="12"/>' +
      line('M20 975 H980', 9);
  })();

  TOMAU.add(11, [['GIA ĐÌNH', giaDinh], ['EM BÉ', emBe], ['BỮA CƠM', banAn], ['CÔ GIÁO', coGiao], ['ẤM CHÉN', amChen], ['Ô TÔ CỦA BỐ', oToBo]]);
})();
