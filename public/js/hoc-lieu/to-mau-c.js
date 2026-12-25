/* to-mau-c: thêm tranh tô màu cho Tháng 3 (Động vật · 8/3),
   Tháng 4 (Nước, hiện tượng tự nhiên, giao thông), Tháng 5 (Quê hương, Bác Hồ, mùa hè).
   Hình SVG tự vẽ, nguyên bản, khung 1000 × 1000, nét đen nền trắng. */
(function(){
  var L = TOMAU.lib, W = L.W, N = L.N, K = L.K, r1 = L.r1, tp = L.tp, mini = L.mini, cloud = L.cloud, sun = L.sun,
    star = L.star, heart = L.heart, flower = L.flower, grass = L.grass, bush = L.bush, line = L.line, drop = L.drop, bird = L.bird, rot = L.rot;

  function dot(x, y, r){ return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" ' + K + ' stroke="none"/>'; }
  function hi(x, y, r){ return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="#fff" stroke="none"/>'; }
  /* mắt tròn có đốm sáng */
  function eye(x, y, s){ s = s || 1; return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r1(24 * s) + '" ry="' + r1(30 * s) + '"/>' + dot(x + 2 * s, y + 7 * s, 13 * s) + hi(x + 7 * s, y + 1 * s, 4.5 * s); }
  /* mắt đen nhỏ có đốm sáng */
  function bead(x, y, r){ return dot(x, y, r) + hi(x + r * .35, y - r * .35, r * .32); }
  function cheek(x, y, r){ return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" ' + W + '/>'; }
  function smile(x, y, w, d, sw){ return line('M' + r1(x - w) + ' ' + r1(y) + ' Q' + r1(x) + ' ' + r1(y + d) + ' ' + r1(x + w) + ' ' + r1(y), sw || 7); }
  /* ống có viền (vẽ nét đen dày rồi nét trắng mỏng hơn) – để tô được */
  function tube(d, o, i){ return line(d, o) + '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="' + i + '"/>'; }
  function flip(svg, x){ return '<g transform="translate(' + (2 * x) + ' 0) scale(-1 1)">' + svg + '</g>'; }
  function stem(x, y1, y2){ return line('M' + x + ' ' + y1 + ' V' + y2, 8); }

  /* ======================= THÁNG 3 · ĐỘNG VẬT ======================= */
  var gaMe = (function(){
    function chick(x, y){
      return line('M' + (x - 15) + ' ' + (y + 40) + ' V' + (y + 88) + ' M' + (x + 22) + ' ' + (y + 40) + ' V' + (y + 88), 8) +
        line('M' + (x - 35) + ' ' + (y + 92) + ' H' + (x + 2) + ' M' + (x + 4) + ' ' + (y + 92) + ' H' + (x + 42), 8) +
        '<ellipse cx="' + x + '" cy="' + y + '" rx="72" ry="58"/>' +
        '<path d="M' + (x - 5) + ' ' + (y - 5) + ' C' + (x + 30) + ' ' + (y - 25) + ' ' + (x + 62) + ' ' + (y - 5) + ' ' + (x + 55) + ' ' + (y + 25) + ' C' + (x + 30) + ' ' + (y + 35) + ' ' + (x + 5) + ' ' + (y + 25) + ' ' + (x - 5) + ' ' + (y - 5) + ' Z" ' + W + '/>' +
        '<circle cx="' + (x - 40) + '" cy="' + (y - 70) + '" r="50"/>' +
        line('M' + (x - 42) + ' ' + (y - 118) + ' q-6 -22 10 -32 M' + (x - 38) + ' ' + (y - 119) + ' q10 -18 26 -14', 6) +
        '<path d="M' + (x - 86) + ' ' + (y - 78) + ' L' + (x - 122) + ' ' + (y - 66) + ' L' + (x - 86) + ' ' + (y - 54) + ' Z"/>' +
        bead(x - 52, y - 82, 10) + cheek(x - 32, y - 52, 13);
    }
    return sun(860, 130, 50, 1) + cloud(170, 140, .8) + cloud(540, 110, .55) +
      '<ellipse cx="735" cy="350" rx="44" ry="118" transform="rotate(12 735 350)"/>' +
      '<ellipse cx="810" cy="395" rx="44" ry="112" transform="rotate(42 810 395)"/>' +
      '<ellipse cx="850" cy="480" rx="40" ry="100" transform="rotate(70 850 480)"/>' +
      line('M470 760 V858 M610 760 V858', 10) +
      line('M470 858 L438 880 M470 858 V882 M470 858 L502 880 M610 858 L578 880 M610 858 V882 M610 858 L642 880', 9) +
      '<ellipse cx="540" cy="590" rx="265" ry="195"/>' +
      '<path d="M455 560 C530 500 700 510 725 610 C705 650 672 660 650 648 C640 680 608 700 578 690 C556 715 512 712 495 690 C455 678 440 620 455 560 Z"/>' +
      line('M520 640 Q580 640 630 600 M548 685 Q600 670 640 640', 6) +
      '<ellipse cx="245" cy="480" rx="24" ry="36"/>' +
      '<circle cx="290" cy="282" r="32"/><circle cx="340" cy="262" r="38"/><circle cx="392" cy="282" r="30"/>' +
      '<circle cx="335" cy="395" r="118"/>' +
      '<path d="M228 375 L158 405 L228 435 Z"/>' + line('M195 405 H228', 6) +
      eye(318, 375, 1.1) + cheek(378, 440, 26) +
      chick(870, 790) + flip(chick(150, 800), 150) +
      line('M20 885 H980', 9) + grass(300, 965, 6) + grass(640, 965, 6) +
      flower(70, 950, 40) + flower(930, 950, 40);
  })();

  var tho = (function(){
    var carrot = '<path d="M-20 -235 C-80 -330 -105 -420 -62 -472 C-12 -430 0 -330 -5 -242 Z"/>' +
      '<path d="M0 -245 C-12 -350 10 -450 52 -505 C84 -432 52 -330 16 -245 Z"/>' +
      '<path d="M-130 -200 C-130 -262 130 -262 130 -200 C120 0 40 300 0 400 C-40 300 -120 0 -130 -200 Z"/>' +
      line('M-128 -120 H-70 M125 -60 H70 M-108 40 H-58 M98 120 H55');
    return star(120, 150, 44) + heart(880, 160, 100) + star(880, 420, 30) + star(110, 430, 28) +
      rot(mini(carrot, 0, 0, .4), 175, 800, -35) + line('M20 950 H980', 9) +
      '<circle cx="690" cy="830" r="52"/>' +
      '<ellipse cx="400" cy="210" rx="56" ry="160" transform="rotate(-12 400 210)"/><ellipse cx="403" cy="222" rx="26" ry="112" transform="rotate(-12 403 222)" ' + W + '/>' +
      '<ellipse cx="600" cy="210" rx="56" ry="160" transform="rotate(12 600 210)"/><ellipse cx="597" cy="222" rx="26" ry="112" transform="rotate(12 597 222)" ' + W + '/>' +
      '<path d="M330 915 C295 730 360 600 500 600 C640 600 705 730 670 915 Z"/>' + '<ellipse cx="500" cy="780" rx="100" ry="118" ' + W + '/>' +
      '<ellipse cx="400" cy="700" rx="40" ry="66" transform="rotate(22 400 700)"/><ellipse cx="600" cy="700" rx="40" ry="66" transform="rotate(-22 600 700)"/>' +
      '<ellipse cx="420" cy="912" rx="80" ry="40"/><ellipse cx="580" cy="912" rx="80" ry="40"/>' +
      '<circle cx="408" cy="918" r="14" ' + W + '/><circle cx="592" cy="918" r="14" ' + W + '/>' +
      '<ellipse cx="500" cy="460" rx="190" ry="160"/>' +
      eye(425, 445, 1.1) + eye(575, 445, 1.1) + cheek(370, 515, 30) + cheek(630, 515, 30) +
      '<path d="M482 492 Q500 484 518 492 Q514 510 500 514 Q486 510 482 492 Z"/>' +
      line('M500 514 V526 M500 526 Q482 548 462 532 M500 526 Q518 548 538 532', 7) +
      '<path d="M484 538 H516 V566 Q500 572 484 566 Z" ' + W + '/>' + line('M500 538 V568', 5) +
      flower(850, 870, 55) + stem(850, 900, 950);
  })();

  var buom = (function(){
    var up = '<path d="M515 440 C540 250 720 130 850 180 C940 220 920 410 790 470 C700 510 600 495 515 465 Z"/>',
      lo = '<path d="M515 490 C620 490 760 525 790 640 C815 760 700 805 630 770 C565 735 530 640 515 535 Z"/>',
      sp = '<circle cx="760" cy="300" r="62"/><path d="M590 410 C620 360 680 360 690 420 C650 450 610 440 590 410 Z" ' + W + '/>' +
        '<circle cx="680" cy="660" r="48"/>';
    var half = up + lo + sp;
    return star(110, 110, 36) + star(890, 110, 36) + heart(120, 640, 70) + heart(880, 640, 70) +
      half + flip(half, 500) +
      '<rect x="468" y="380" width="64" height="370" rx="32"/>' + line('M470 480 H530 M470 560 H530 M470 640 H530', 6) +
      line('M470 270 C440 200 400 160 360 165 M530 270 C560 200 600 160 640 165', 8) +
      '<circle cx="352" cy="165" r="22"/><circle cx="648" cy="165" r="22"/>' +
      '<circle cx="500" cy="330" r="80"/>' +
      eye(470, 320, .8) + eye(530, 320, .8) + cheek(445, 362, 15) + cheek(555, 362, 15) + smile(500, 360, 22, 20) +
      flower(170, 860, 70) + stem(170, 895, 980) + '<ellipse cx="215" cy="945" rx="34" ry="16" transform="rotate(-30 215 945)"/>' +
      flower(780, 900, 52) + stem(780, 928, 980) +
      line('M20 980 H980', 9);
  })();

  var suTu = (function(){
    var cx = 500, cy = 420, R = 275, n = 16, d = '', ln = '';
    for (var i = 0; i <= n; i++) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n, x = r1(cx + Math.cos(a) * R), y = r1(cy + Math.sin(a) * R);
      if (i === 0) d = 'M' + x + ' ' + y; else d += ' A54 54 0 0 1 ' + x + ' ' + y;
      if (i < n) ln += 'M' + r1(cx + Math.cos(a) * 175) + ' ' + r1(cy + Math.sin(a) * 175) + ' L' + x + ' ' + y + ' ';
    }
    return star(110, 130, 40) + star(890, 130, 40) + star(120, 640, 30) + star(880, 640, 30) +
      '<path d="M660 860 C760 880 830 820 830 740" ' + N + ' stroke-width="12"/>' +
      '<path d="M830 760 C790 730 790 670 830 640 C870 670 870 730 830 760 Z"/>' +
      '<path d="M320 935 C290 770 360 650 500 650 C640 650 710 770 680 935 Z"/>' +
      '<ellipse cx="500" cy="830" rx="90" ry="100" ' + W + '/>' +
      '<ellipse cx="420" cy="930" rx="75" ry="40"/><ellipse cx="580" cy="930" rx="75" ry="40"/>' + line('M400 915 V940 M440 915 V940 M560 915 V940 M600 915 V940', 6) +
      '<path d="' + d + ' Z"/>' + line(ln) +
      '<circle cx="372" cy="290" r="48"/><circle cx="628" cy="290" r="48"/><circle cx="372" cy="290" r="22" ' + W + '/><circle cx="628" cy="290" r="22" ' + W + '/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="175"/>' +
      eye(435, 395, 1.05) + eye(565, 395, 1.05) +
      '<ellipse cx="462" cy="505" rx="52" ry="40"/><ellipse cx="538" cy="505" rx="52" ry="40"/>' +
      '<path d="M470 455 H530 Q538 457 532 466 L506 490 Q500 495 494 490 L468 466 Q462 457 470 455 Z" ' + K + '/>' +
      dot(450, 505, 5) + dot(430, 520, 5) + dot(550, 505, 5) + dot(570, 520, 5) +
      cheek(365, 470, 26) + cheek(635, 470, 26) +
      '<path d="M468 545 Q500 580 532 545 Z"/>' +
      line('M30 970 H970', 9);
  })();

  var caHeo = (function(){
    var d = '<path d="M-20 -110 C20 -200 85 -215 120 -200 C85 -170 82 -140 92 -105 Z"/>' +
      '<path d="M-95 50 C-85 125 -45 155 5 152 C-20 110 -25 80 -25 55 Z"/>' +
      '<path d="M330 50 C370 -10 430 -40 480 -30 C445 15 432 45 420 72 C445 100 460 140 450 175 C400 155 360 120 330 85 Z"/>' +
      '<path d="M-330 20 C-320 -8 -295 -20 -255 -26 C-225 -85 -125 -125 0 -125 C150 -125 270 -65 345 40 L355 85 C280 62 200 45 100 52 C0 60 -150 82 -220 62 C-260 52 -300 46 -330 20 Z"/>' +
      line('M-292 44 C-200 72 -60 72 100 50', 6) +
      line('M-330 20 Q-298 36 -258 22', 7) +
      eye(-210, -40, .9) + cheek(-175, 5, 18);
    var ball = '<circle cx="0" cy="0" r="72"/>' + line('M-72 0 C-30 -30 30 -30 72 0 M-30 -64 C-10 -20 -10 20 -30 64', 6);
    return sun(860, 130, 50, 1) + cloud(560, 120, .7) +
      rot(ball, 180, 272, 0) +
      rot(mini(d, 0, 0, .92), 480, 420, 15) +
      line('M20 770 Q80 730 140 770 T260 770 T380 770 T500 770 T620 770 T740 770 T860 770 T980 770', 9) +
      line('M60 850 Q120 815 180 850 T300 850 M420 860 Q480 825 540 860 T660 860 M760 850 Q820 815 880 850 T1000 850', 8) +
      line('M150 950 Q210 915 270 950 T390 950 M560 950 Q620 915 680 950 T800 950', 8) +
      drop(700, 650, .5) + drop(770, 700, .4) + drop(630, 700, .4) + drop(930, 640, .45) +
      star(110, 480, 30) + star(330, 560, 24);
  })();

  var ong = (function(){
    var bodyPath = 'M290 500 C290 360 420 320 560 320 C720 320 790 410 790 500 C790 590 720 680 560 680 C420 680 290 640 290 500 Z';
    return cloud(160, 140, .75) + sun(870, 130, 45, 1) +
      '<ellipse cx="500" cy="250" rx="90" ry="140" transform="rotate(-22 500 250)"/>' +
      '<ellipse cx="640" cy="260" rx="78" ry="122" transform="rotate(24 640 260)"/>' +
      '<path d="M780 480 L860 500 L780 520 Z"/>' +
      '<path d="' + bodyPath + '"/>' +
      '<clipPath id="tm-ong-__ID"><path d="' + bodyPath + '"/></clipPath>' +
      '<g clip-path="url(#tm-ong-__ID)"><path d="M470 300 Q440 500 470 700 H545 Q515 500 545 300 Z"/><path d="M630 300 Q600 500 630 700 H700 Q672 500 700 300 Z"/></g>' +
      '<path d="' + bodyPath + '" ' + N + '/>' +
      line('M232 340 C215 280 225 230 260 205 M300 330 C305 270 330 230 370 215', 8) +
      '<circle cx="258" cy="200" r="20"/><circle cx="374" cy="212" r="20"/>' +
      '<circle cx="280" cy="460" r="135"/>' +
      eye(240, 445, 1.05) + eye(325, 445, 1.05) + cheek(205, 515, 22) + cheek(360, 515, 22) +
      '<path d="M250 515 Q285 560 320 515 Z"/>' +
      flower(170, 830, 82) + stem(170, 870, 975) + '<ellipse cx="225" cy="930" rx="40" ry="18" transform="rotate(-30 225 930)"/>' +
      flower(500, 860, 64) + stem(500, 890, 975) +
      flower(820, 820, 88) + stem(820, 862, 975) + '<ellipse cx="765" cy="925" rx="40" ry="18" transform="rotate(30 765 925)"/>' +
      line('M20 975 H980', 9) + heart(890, 380, 70);
  })();

  TOMAU.add(3, [['GÀ MẸ GÀ CON', gaMe], ['CON THỎ', tho], ['CON BƯỚM', buom], ['SƯ TỬ', suTu], ['CÁ HEO', caHeo], ['CON ONG', ong]]);

  /* ============ THÁNG 4 · NƯỚC, HIỆN TƯỢNG TỰ NHIÊN, GIAO THÔNG ============ */
  var tauHoa = (function(){
    function wheel(x, y, r){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r1(r * .35) + '"/>'; }
    var sl = ''; for (var x = 40; x < 980; x += 120) sl += '<rect x="' + x + '" y="800" width="70" height="30" rx="8"/>';
    return sun(130, 130, 48, 1) + cloud(420, 120, .7) +
      '<circle cx="620" cy="140" r="64"/><circle cx="715" cy="215" r="50"/><circle cx="790" cy="290" r="38"/>' +
      sl + line('M20 800 H980', 9) +
      /* toa khách */
      '<path d="M60 435 Q60 385 110 385 H440 Q490 385 490 435 Z"/>' +
      '<rect x="80" y="435" width="390" height="215" rx="18"/>' +
      '<rect x="115" y="475" width="95" height="85" rx="14"/><rect x="228" y="475" width="95" height="85" rx="14"/><rect x="341" y="475" width="95" height="85" rx="14"/>' +
      line('M80 600 H470') +
      '<rect x="70" y="650" width="410" height="42" rx="12"/><rect x="470" y="655" width="50" height="24" rx="8"/>' +
      wheel(175, 735, 58) + wheel(375, 735, 58) +
      /* đầu máy */
      '<path d="M755 470 L738 372 H822 L805 470 Z"/><rect x="722" y="340" width="116" height="40" rx="12"/>' +
      '<rect x="690" y="470" width="215" height="180" rx="30"/>' +
      '<rect x="515" y="360" width="195" height="290" rx="14"/>' +
      '<path d="M495 365 Q495 320 540 320 H690 Q735 320 735 365 Z"/>' +
      '<rect x="555" y="405" width="115" height="105" rx="14"/>' +
      '<circle cx="912" cy="520" r="28"/>' +
      '<path d="M905 650 L965 745 H880 Z"/>' +
      '<rect x="500" y="650" width="420" height="44" rx="12"/>' +
      bead(760, 545, 13) + bead(845, 545, 13) + cheek(735, 590, 18) + cheek(870, 590, 18) + smile(802, 585, 28, 24) +
      wheel(590, 732, 62) + wheel(745, 732, 62) + wheel(870, 752, 42) +
      '<rect x="580" y="720" width="175" height="24" rx="12"/>' +
      grass(80, 960, 6) + flower(500, 920, 45) + grass(700, 960, 7);
  })();

  var xeBuyt = (function(){
    function wheel(x){ return '<circle cx="' + x + '" cy="735" r="82"/><circle cx="' + x + '" cy="735" r="34"/>'; }
    function kid(x, girl){
      var y = 448;
      return (girl ? '<circle cx="' + (x - 36) + '" cy="' + (y - 18) + '" r="15"/><circle cx="' + (x + 36) + '" cy="' + (y - 18) + '" r="15"/>' : '') +
        '<circle cx="' + x + '" cy="' + y + '" r="37"/>' +
        '<path d="M' + (x - 37) + ' ' + (y - 2) + ' A37 37 0 0 1 ' + (x + 37) + ' ' + (y - 2) + ' Q' + (x + 18) + ' ' + (y - 20) + ' ' + x + ' ' + (y - 12) + ' Q' + (x - 18) + ' ' + (y - 20) + ' ' + (x - 37) + ' ' + (y - 2) + ' Z"/>' +
        dot(x - 14, y + 6, 6) + dot(x + 14, y + 6, 6) + smile(x, y + 20, 13, 11, 6);
    }
    return sun(140, 130, 50, 1) + cloud(520, 130, .8) + cloud(860, 170, .6) +
      '<path d="M100 700 V385 Q100 330 155 330 H735 Q795 330 815 385 L860 515 Q920 525 920 585 V700 Q920 735 885 735 H135 Q100 735 100 700 Z"/>' +
      '<rect x="138" y="378" width="118" height="115" rx="16"/><rect x="276" y="378" width="118" height="115" rx="16"/><rect x="414" y="378" width="118" height="115" rx="16"/><rect x="552" y="378" width="100" height="115" rx="16"/>' +
      kid(197, 1) + kid(335, 0) + kid(473, 1) + kid(602, 0) +
      '<path d="M675 378 H765 Q785 378 792 398 L830 515 H675 Z"/>' +
      '<rect x="100" y="545" width="560" height="44" ' + W + '/>' +
      '<rect x="680" y="545" width="100" height="160" rx="10"/>' + line('M730 545 V705') +
      '<ellipse cx="905" cy="600" rx="18" ry="26"/>' + '<rect x="880" y="680" width="62" height="34" rx="12"/>' +
      '<rect x="90" y="640" width="30" height="40" rx="8"/>' +
      wheel(255) + wheel(745) +
      line('M20 820 H980', 9) +
      '<rect x="60" y="890" width="150" height="34" rx="12"/><rect x="320" y="890" width="150" height="34" rx="12"/><rect x="580" y="890" width="150" height="34" rx="12"/><rect x="840" y="890" width="140" height="34" rx="12"/>' +
      line('M20 975 H980', 9);
  })();

  var trucThang = (function(){
    var h = '<path d="M680 455 L880 400 Q915 392 915 425 V450 Q915 478 885 482 L680 540 Z"/>' +
      '<path d="M860 415 L890 300 Q895 285 912 288 L930 292 Q945 296 942 312 L915 430 Z"/>' +
      '<ellipse cx="915" cy="445" rx="18" ry="78"/><circle cx="915" cy="445" r="16"/>' +
      line('M330 640 L305 725 M590 640 L615 725', 12) +
      '<path d="M180 712 H745 Q790 712 800 676 L812 680 Q805 740 745 740 H180 Q166 740 166 726 Q166 712 180 712 Z"/>' +
      '<rect x="452" y="290" width="40" height="60" rx="8"/>' +
      '<path d="M190 520 C190 400 300 340 430 340 H560 C690 340 720 420 720 500 C720 600 650 645 560 645 H320 C230 645 190 600 190 520 Z"/>' +
      '<path d="M205 495 C215 420 285 382 365 378 V495 Z"/>' +
      '<rect x="400" y="390" width="120" height="105" rx="18"/><rect x="545" y="390" width="110" height="105" rx="18"/>' +
      line('M200 560 H700') +
      '<rect x="110" y="262" width="720" height="30" rx="15"/><rect x="415" y="250" width="114" height="54" rx="20"/>';
    return sun(870, 110, 44, 1) + cloud(150, 130, .75) + bird(640, 110) + bird(720, 160, .7) +
      '<g transform="translate(0 40)">' + h + '</g>' +
      cloud(210, 900, 1.15) + cloud(800, 880, .95) + star(500, 900, 32);
  })();

  var xeDap = (function(){
    function wheel(x){ return '<circle cx="' + x + '" cy="680" r="160"/><circle cx="' + x + '" cy="680" r="128"/><circle cx="' + x + '" cy="680" r="26"/>' +
      line('M' + x + ' 654 V552 M' + r1(x - 22.5) + ' 693 L' + r1(x - 111) + ' 744 M' + r1(x + 22.5) + ' 693 L' + r1(x + 111) + ' 744', 6); }
    var fr = 'M260 680 L485 680 L705 445 L425 455 L485 680 M260 680 L425 455 M705 445 L740 680';
    return sun(130, 120, 46, 1) + cloud(480, 110, .7) + bird(820, 110) + bird(900, 160, .7) +
      wheel(260) + wheel(740) +
      tube(fr, 44, 24) + tube('M425 455 L410 400', 34, 16) +
      '<path d="M330 392 C350 362 470 365 488 392 C478 418 360 420 330 392 Z"/>' +
      tube('M705 445 L695 360 Q690 335 660 330 L615 330', 30, 14) + '<rect x="575" y="314" width="60" height="32" rx="14"/>' +
      '<path d="M712 370 H890 L862 488 H740 Z"/>' + line('M720 410 H880 M732 450 H870', 6) +
      flower(760, 330, 48) + flower(845, 325, 44) +
      '<circle cx="485" cy="680" r="48"/>' + tube('M485 680 L530 760', 26, 12) + '<rect x="500" y="752" width="70" height="26" rx="10"/>' +
      line('M20 850 H980', 9) + grass(60, 950, 7) + grass(420, 950, 6) + grass(720, 950, 8);
  })();

  var o = (function(){
    var J = [830, 720, 610, 500, 390, 280, 170], d = 'M170 520 C170 330 330 200 500 200 C670 200 830 330 830 520', rib = '';
    for (var i = 1; i < J.length; i++) d += ' A55 55 0 0 0 ' + J[i] + ' 520';
    [720, 610, 390, 280].forEach(function(j){ rib += 'M500 205 Q' + r1(500 + (j - 500) * .7) + ' 270 ' + j + ' 520 '; });
    return cloud(190, 150, .9) + cloud(830, 130, .8) +
      drop(130, 230, .55) + drop(220, 260, .55) + drop(790, 220, .55) + drop(880, 250, .55) +
      drop(90, 420, .6) + drop(910, 420, .6) + drop(110, 640, .55) + drop(890, 650, .55) + drop(200, 760, .5) + drop(800, 770, .5) +
      '<ellipse cx="500" cy="925" rx="330" ry="50"/>' + line('M300 925 Q350 905 400 925 M600 925 Q650 905 700 925', 6) +
      tube('M500 515 V830 Q500 885 445 885 Q395 885 395 835', 40, 22) +
      '<rect x="485" y="160" width="30" height="50" rx="12"/>' +
      '<path d="' + d + ' Z"/>' + line(rib) + line('M500 205 V520', 6) +
      '<circle cx="388" cy="840" r="20"/>' +
      flower(90, 880, 48) + stem(90, 910, 975) + flower(910, 880, 48) + stem(910, 910, 975);
  })();

  var nguoiTuyet = (function(){
    function flake(x, y, r){ var s = ''; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3, c = Math.cos(a), n = Math.sin(a);
      s += 'M' + x + ' ' + y + ' L' + r1(x + c * r) + ' ' + r1(y + n * r) + ' '; }
      return line(s, 7) + '<circle cx="' + x + '" cy="' + y + '" r="' + r1(r * .25) + '"/>'; }
    function tree(x){ return '<rect x="' + (x - 18) + '" y="800" width="36" height="70"/>' +
      '<path d="M' + (x - 110) + ' 810 L' + x + ' 650 L' + (x + 110) + ' 810 Z"/><path d="M' + (x - 90) + ' 700 L' + x + ' 560 L' + (x + 90) + ' 700 Z"/><path d="M' + (x - 70) + ' 600 L' + x + ' 480 L' + (x + 70) + ' 600 Z"/>'; }
    return flake(110, 140, 42) + flake(880, 120, 46) + flake(840, 400, 32) + flake(150, 380, 30) +
      '<path d="M20 900 Q260 830 500 880 Q740 830 980 890" ' + N + '/>' +
      tree(140) + flake(900, 640, 36) +
      '<circle cx="500" cy="770" r="195"/>' +
      line('M372 485 L230 400 M276 428 L252 365 M628 485 L770 400 M724 428 L748 365', 13) +
      '<circle cx="500" cy="495" r="148"/>' +
      '<circle cx="500" cy="470" r="20"/><circle cx="500" cy="545" r="20"/><circle cx="500" cy="700" r="24"/><circle cx="500" cy="790" r="24"/>' +
      '<path d="M572 390 L612 520 Q600 535 585 530 L548 545 Q532 545 530 530 L520 405 Z"/>' + line('M545 455 L590 448 M552 500 L600 492', 6) +
      '<circle cx="500" cy="270" r="122"/>' +
      '<path d="M372 352 Q500 420 628 352 L640 395 Q500 470 360 395 Z"/>' +
      eye(450, 245, 1) + eye(550, 245, 1) +
      '<path d="M494 288 L606 308 Q612 312 606 316 L494 330 Z"/>' + line('M530 296 L536 322 M560 302 L564 318', 5) +
      cheek(410, 305, 20) +
      smile(470, 350, 32, 18) +
      '<rect x="370" y="150" width="260" height="38" rx="16"/>' +
      '<path d="M410 155 V60 Q410 40 430 40 H570 Q590 40 590 60 V155 Z"/><rect x="410" y="112" width="180" height="40" ' + W + '/>' +
      heart(555, 132, 46);
  })();

  TOMAU.add(4, [['TÀU HỎA', tauHoa], ['XE BUÝT', xeBuyt], ['TRỰC THĂNG', trucThang], ['XE ĐẠP', xeDap], ['CHIẾC Ô', o], ['NGƯỜI TUYẾT', nguoiTuyet]]);

  /* ============ THÁNG 5 · QUÊ HƯƠNG, BÁC HỒ, MÙA HÈ ============ */
  function lotus(x, y, s){ return mini('<path d="M0 0 C-95 -10 -135 -70 -140 -120 C-80 -110 -30 -70 0 0 Z"/><path d="M0 0 C95 -10 135 -70 140 -120 C80 -110 30 -70 0 0 Z"/>' +
    '<path d="M0 0 C-60 -50 -60 -140 0 -190 C60 -140 60 -50 0 0 Z"/>', x, y, s); }
  function lotusLeaf(x, y, rx, ry){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '"/>' + line('M' + x + ' ' + y + ' L' + r1(x + rx * .55) + ' ' + r1(y - ry * .8) + ' M' + x + ' ' + y + ' L' + r1(x + rx * .2) + ' ' + r1(y - ry * .95), 6); }

  var chua = (function(){
    return sun(140, 120, 46, 1) + cloud(830, 120, .8) +
      '<ellipse cx="500" cy="870" rx="465" ry="100"/>' +
      line('M120 900 Q160 880 200 900 M360 940 Q400 920 440 940 M600 930 Q640 910 680 930 M780 900 Q820 880 860 900', 6) +
      mini(line('M500 700 L360 628 M500 700 L640 628', 13) +
      '<rect x="463" y="610" width="74" height="300" rx="8"/>' +
      '<rect x="290" y="585" width="420" height="44" rx="10"/>' +
      '<rect x="320" y="525" width="360" height="60" rx="6"/>' + line('M380 525 V585 M440 525 V585 M560 525 V585 M620 525 V585', 6) +
      '<rect x="360" y="400" width="280" height="125"/>' +
      '<rect x="445" y="425" width="110" height="100" rx="6"/>' + line('M500 425 V525', 6) +
      '<circle cx="402" cy="462" r="20"/><circle cx="598" cy="462" r="20"/>' +
      '<path d="M215 375 C255 405 315 400 345 345 H655 C685 400 745 405 785 375 C770 425 710 440 655 418 H345 C290 440 230 425 215 375 Z"/>' +
      '<rect x="410" y="285" width="180" height="62"/>' +
      '<path d="M285 260 C320 285 375 280 400 222 H600 C625 280 680 285 715 260 C705 305 650 318 600 300 H400 C350 318 295 305 285 260 Z"/>' +
      '<path d="M462 222 Q500 175 538 222 Z"/><circle cx="500" cy="168" r="20"/>', -60, -108, 1.12) +
      lotusLeaf(190, 860, 95, 34) + lotusLeaf(800, 885, 85, 30) +
      line('M300 850 V790', 8) + lotus(300, 790, .42) + line('M700 860 V800', 8) + lotus(700, 800, .38);
  })();

  var trau = (function(){
    function lua(x){ var d = ''; [[-60, 62], [0, 100], [60, 62]].forEach(function(q){
      var tx = x + q[0] * 1.6, ty = 990 - q[1] * 1.45;
      d += '<path d="M' + (x - 22) + ' 990 Q' + r1(x + q[0] * .45 - 26) + ' ' + r1(990 - q[1] * .95) + ' ' + r1(tx) + ' ' + r1(ty) + ' Q' + r1(x + q[0] * .45 + 26) + ' ' + r1(990 - q[1] * .75) + ' ' + (x + 22) + ' 990 Z"/>'; });
      return d; }
    return sun(860, 120, 48, 1) + cloud(580, 120, .7) + bird(150, 120) + bird(240, 90, .7) +
      line('M20 850 H980', 9) +
      '<path d="M845 520 C895 560 900 640 880 700" ' + N + ' stroke-width="12"/><path d="M880 690 C850 700 845 760 880 785 C915 760 910 700 880 690 Z"/>' +
      '<rect x="520" y="640" width="78" height="205" rx="24"/><rect x="770" y="640" width="78" height="205" rx="24"/>' +
      '<rect x="400" y="640" width="85" height="210" rx="24"/><rect x="660" y="640" width="85" height="210" rx="24"/>' +
      '<ellipse cx="600" cy="560" rx="270" ry="160"/>' +
      line('M400 815 H485 M660 815 H745 M520 812 H598 M770 812 H848', 6) +
      '<path d="M235 410 C130 405 65 330 92 235 C122 305 175 345 255 360 Z"/><path d="M365 410 C470 405 535 330 508 235 C478 305 425 345 345 360 Z"/>' +
      '<ellipse cx="180" cy="445" rx="55" ry="26" transform="rotate(-18 180 445)"/><ellipse cx="420" cy="445" rx="55" ry="26" transform="rotate(18 420 445)"/>' +
      '<ellipse cx="300" cy="480" rx="120" ry="130"/>' +
      '<ellipse cx="300" cy="590" rx="98" ry="62"/>' +
      '<ellipse cx="262" cy="582" rx="11" ry="15" ' + K + ' stroke="none"/><ellipse cx="338" cy="582" rx="11" ry="15" ' + K + ' stroke="none"/>' + smile(300, 618, 28, 14, 6) +
      eye(255, 465, .95) + eye(345, 465, .95) + cheek(210, 525, 20) + cheek(390, 525, 20) +
      line('M270 365 Q285 345 300 365 Q315 345 330 365', 6) +
      lua(80) + lua(330) + lua(600) + lua(880) +
      line('M180 970 Q210 955 240 970 M440 975 Q470 960 500 975 M720 970 Q750 955 780 970', 6);
  })();

  var thaDieu = (function(){
    function bowAt(x, y, a){ return rot('<path d="M0 0 L-34 -20 Q-40 0 -34 20 Z M0 0 L34 -20 Q40 0 34 20 Z"/><circle cx="0" cy="0" r="9"/>', x, y, a); }
    var kid = '<circle cx="152" cy="570" r="16"/><circle cx="308" cy="570" r="16"/>' +
      tube('M175 665 L140 745', 34, 18) + '<circle cx="137" cy="752" r="18"/>' +
      tube('M285 665 L340 600', 34, 18) + '<circle cx="345" cy="592" r="18"/>' +
      '<rect x="180" y="790" width="36" height="45" rx="10"/><rect x="244" y="790" width="36" height="45" rx="10"/>' +
      '<ellipse cx="190" cy="842" rx="34" ry="17"/><ellipse cx="270" cy="842" rx="34" ry="17"/>' +
      '<rect x="168" y="750" width="124" height="52" rx="12"/>' +
      '<path d="M170 650 Q230 628 290 650 L304 765 H156 Z"/>' + star(230, 705, 26) +
      '<circle cx="230" cy="565" r="78"/>' +
      '<path d="M152 565 A78 78 0 0 1 308 565 Q290 530 255 528 Q235 540 210 530 Q172 532 152 565 Z"/>' +
      dot(205, 580, 9) + dot(255, 580, 9) + hi(208, 576, 3) + hi(258, 576, 3) + cheek(185, 608, 14) + cheek(277, 608, 14) + smile(230, 610, 20, 16, 6);
    return sun(140, 120, 46, 1) + cloud(330, 220, .7) + cloud(880, 640, .6) + bird(200, 330, .8) +
      line('M640 560 C710 620 610 680 690 725 C760 765 760 800 820 815', 7) +
      bowAt(668, 615, 20) + bowAt(690, 724, 30) + bowAt(790, 806, 15) +
      '<path d="M640 70 L880 300 L640 560 L400 300 Z"/>' + line('M640 70 V560 M400 300 H880', 6) +
      line('M640 300 Q480 380 394 514', 5) +
      line('M20 870 Q260 790 520 850 Q760 905 980 840', 9) +
      mini(kid, -37, -226, 1.25) +
      flower(470, 905, 42) + flower(880, 905, 46) + grass(560, 980, 6) + grass(60, 980, 6);
  })();

  var lauDai = (function(){
    function tower(x, y, w, h, n){ var m = 36, seg = w / (2 * n - 1), d = 'M' + x + ' ' + (y + h) + ' V' + (y - m);
      for (var i = 0; i < 2 * n - 1; i++) { var xi = r1(x + seg * (i + 1)); d += (i % 2 === 0) ? ' H' + xi + ' V' + y : ' H' + xi + ' V' + (y - m); }
      return '<path d="' + d + ' V' + (y + h) + ' Z"/>'; }
    function flag(x, y){ return line('M' + x + ' ' + y + ' V' + (y - 120), 8) + '<path d="M' + x + ' ' + (y - 120) + ' L' + (x + 70) + ' ' + (y - 98) + ' L' + x + ' ' + (y - 76) + ' Z"/>'; }
    function win(x, y){ return '<path d="M' + (x - 22) + ' ' + (y + 30) + ' V' + y + ' A22 22 0 0 1 ' + (x + 22) + ' ' + y + ' V' + (y + 30) + ' Z"/>'; }
    return sun(140, 120, 50, 1) + cloud(560, 110, .6) + bird(780, 100) + bird(860, 150, .7) +
      line('M20 520 Q60 500 100 520 T180 520 M820 520 Q860 500 900 520 T980 520 M40 580 Q80 560 120 580 M860 580 Q900 560 940 580', 7) +
      flag(500, 300) + tower(400, 300, 200, 560, 3) + win(500, 380) +
      flag(290, 450) + tower(220, 450, 140, 410, 2) + win(290, 520) +
      flag(710, 450) + tower(640, 450, 140, 410, 2) + win(710, 520) +
      tower(205, 640, 590, 220, 5) +
      '<path d="M440 860 V760 A60 60 0 0 1 560 760 V860 Z"/>' +
      '<circle cx="290" cy="740" r="22"/><circle cx="710" cy="740" r="22"/>' +
      line('M20 860 H980', 9) +
      '<path d="M40 830 L60 960 H170 L190 830 Z"/>' + '<rect x="30" y="815" width="170" height="30" rx="10"/>' + line('M40 830 Q115 735 190 830', 7) +
      rot('<rect x="-12" y="-120" width="24" height="150" rx="10"/><path d="M-45 30 H45 L40 95 Q0 125 -40 95 Z"/>', 900, 880, 28) +
      star(620, 935, 40) + '<path d="M380 965 L330 900 Q380 870 430 900 Z"/>' + line('M380 965 L360 905 M380 965 L400 905', 5);
  })();

  var dua = (function(){
    function bz(p, t){ var u = 1 - t; return [u*u*u*p[0] + 3*u*u*t*p[2] + 3*u*t*t*p[4] + t*t*t*p[6], u*u*u*p[1] + 3*u*u*t*p[3] + 3*u*t*t*p[5] + t*t*t*p[7]]; }
    var A = [390, 880, 430, 700, 520, 480, 580, 290], B = [480, 880, 510, 720, 580, 490, 630, 300], seg = '';
    [.15, .3, .45, .6, .75].forEach(function(t){ var a = bz(A, t), b = bz(B, t); seg += 'M' + r1(a[0]) + ' ' + r1(a[1]) + ' Q' + r1((a[0] + b[0]) / 2) + ' ' + r1((a[1] + b[1]) / 2 + 16) + ' ' + r1(b[0]) + ' ' + r1(b[1]) + ' '; });
    function leaf(a, mirror, Lg){ var l = Lg || 300;
      var g = '<path d="M0 0 C' + r1(l * .35) + ' ' + r1(-l * .3) + ' ' + r1(l * .75) + ' ' + r1(-l * .22) + ' ' + l + ' ' + r1(l * .25) + ' C' + r1(l * .7) + ' ' + r1(l * .02) + ' ' + r1(l * .35) + ' ' + r1(l * .1) + ' 0 0 Z"/>' +
        line('M0 0 C' + r1(l * .35) + ' ' + r1(-l * .13) + ' ' + r1(l * .75) + ' ' + r1(-l * .07) + ' ' + l + ' ' + r1(l * .25), 6);
      g = '<g transform="rotate(' + a + ')">' + g + '</g>';
      return '<g transform="translate(605 285)' + (mirror ? ' scale(-1 1)' : '') + '">' + g + '</g>'; }
    var ball = '<circle cx="0" cy="0" r="72"/>' + line('M-72 0 C-30 -30 30 -30 72 0 M-30 -64 C-10 -20 -10 20 -30 64 M30 -64 C10 -20 10 20 30 64', 6) + '<circle cx="0" cy="-2" r="14"/>';
    return sun(140, 140, 55, 1) + cloud(200, 470, .7) + bird(860, 110) + bird(780, 150, .7) +
      line('M20 760 H980', 7) + line('M620 820 Q660 800 700 820 T780 820 M860 800 Q890 785 920 800', 6) +
      '<ellipse cx="430" cy="900" rx="400" ry="75"/>' +
      line('M20 960 Q80 935 140 960 M800 950 Q860 925 920 950', 7) +
      '<path d="M' + A.slice(0, 2).join(' ') + ' C' + A.slice(2).join(' ') + ' L' + B[6] + ' ' + B[7] + ' C' + [B[4], B[5], B[2], B[3], B[0], B[1]].join(' ') + ' Z"/>' + line(seg) +
      leaf(-40, 1, 280) + leaf(-40, 0, 280) + leaf(5, 1, 310) + leaf(5, 0, 310) + leaf(45, 1, 260) + leaf(45, 0, 260) +
      '<circle cx="575" cy="320" r="32"/><circle cx="638" cy="325" r="32"/><circle cx="605" cy="365" r="32"/>' +
      rot(ball, 760, 840, 0) + star(210, 890, 40) + '<path d="M330 910 L290 860 Q330 835 370 860 Z"/>';
  })();

  var nonLa = (function(){
    return flower(110, 130, 58) + flower(890, 130, 58) + heart(120, 560, 80) + heart(880, 560, 80) + star(120, 800, 34) + star(880, 800, 34) +
      '<path d="M345 480 C315 570 318 690 362 745 H638 C682 690 685 570 655 480 Z"/>' +
      '<path d="M215 995 C225 880 325 812 445 800 H555 C675 812 775 880 785 995 Z"/>' +
      line('M555 806 C610 830 650 850 680 885 M318 860 Q302 930 312 995 M682 860 Q698 930 688 995', 6) + flower(420, 905, 40) + flower(560, 935, 30) +
      '<rect x="462" y="690" width="76" height="80"/>' +
      '<rect x="446" y="756" width="108" height="50" rx="16"/>' +
      '<circle cx="500" cy="560" r="160"/>' +
      '<path d="M342 575 C325 470 400 420 500 420 C600 420 675 470 658 575 C640 530 605 508 565 510 Q535 482 500 512 Q465 482 435 510 C395 508 360 530 342 575 Z"/>' +
      eye(440, 580, 1.05) + eye(560, 580, 1.05) + cheek(400, 640, 24) + cheek(600, 640, 24) +
      line('M497 612 Q510 626 494 632', 6) +
      '<path d="M455 655 Q500 705 545 655 Z"/>' +
      '<path d="M110 450 L500 115 L890 450 Q500 505 110 450 Z"/>' + line('M500 122 L300 470 M500 122 L700 470 M500 122 V478', 6);
  })();

  TOMAU.add(5, [['CHÙA MỘT CỘT', chua], ['CON TRÂU', trau], ['THẢ DIỀU', thaDieu], ['LÂU ĐÀI CÁT', lauDai], ['CÂY DỪA', dua], ['NÓN LÁ', nonLa]]);
})();
