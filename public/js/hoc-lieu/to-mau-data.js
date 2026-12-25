/* Tranh tô màu theo chủ đề năm học (Mẫu giáo 3–6 tuổi).
   Mọi hình là SVG tự vẽ, nguyên bản, khung 1000 × 1000.
   Quy ước: nét chính 9, nét chi tiết 6, nền trắng để bé tô. */
(function(){
  var W = 'stroke-width="6"', N = 'fill="none"', K = 'fill="#1d1d1b"';
  function r1(v){ return Math.round(v * 10) / 10; }
  /* dịch + phóng một path chỉ gồm M L C Q S T Z (toạ độ tuyệt đối) */
  function tp(d, s, dx, dy){ var i = 0; return d.replace(/-?\d+(\.\d+)?/g, function(n){ var v = +n; v = (i++ % 2 === 0) ? v * s + dx : v * s + dy; return r1(v); }); }
  /* thu nhỏ cả một nhóm hình, giữ độ dày nét */
  function mini(svg, x, y, s){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-width="' + r1(9 / s) + '">' + svg.replace(/stroke-width="6"/g, 'stroke-width="' + r1(6 / s) + '"') + '</g>'; }
  function cloud(x, y, s){ s = s || 1; function k(v){ return r1(v * s); }
    return '<path d="M' + r1(x - 110 * s) + ' ' + r1(y + 40 * s) + ' a' + k(42) + ' ' + k(42) + ' 0 0 1 ' + k(18) + ' ' + k(-78) + ' a' + k(62) + ' ' + k(62) + ' 0 0 1 ' + k(112) + ' ' + k(-28) + ' a' + k(50) + ' ' + k(50) + ' 0 0 1 ' + k(88) + ' ' + k(38) + ' a' + k(40) + ' ' + k(40) + ' 0 0 1 ' + k(2) + ' ' + k(68) + ' z"/>'; }
  function sun(x, y, r, face){
    var s = '';
    for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6, c = Math.cos(a), n = Math.sin(a); s += 'M' + r1(x + c * (r + 16)) + ' ' + r1(y + n * (r + 16)) + 'L' + r1(x + c * (r + 48)) + ' ' + r1(y + n * (r + 48)); }
    var f = face ? '<circle cx="' + r1(x - r * .35) + '" cy="' + r1(y - r * .1) + '" r="' + r1(r * .1) + '" ' + K + ' stroke="none"/><circle cx="' + r1(x + r * .35) + '" cy="' + r1(y - r * .1) + '" r="' + r1(r * .1) + '" ' + K + ' stroke="none"/><path d="M' + r1(x - r * .4) + ' ' + r1(y + r * .25) + 'Q' + x + ' ' + r1(y + r * .65) + ' ' + r1(x + r * .4) + ' ' + r1(y + r * .25) + '" ' + N + ' ' + W + '/>' : '';
    return '<path d="' + s + '" ' + N + '/><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>' + f;
  }
  function star(cx, cy, R, ri){ ri = ri || R * .45; var p = [];
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? ri : R; p.push(r1(cx + Math.cos(a) * rr) + ',' + r1(cy + Math.sin(a) * rr)); }
    return '<polygon points="' + p.join(' ') + '"/>'; }
  function heart(cx, cy, w){ var s = w / 2.4;
    return '<path d="' + tp('M0 0.95 C-1.3 0.1 -1.15 -1 0 -0.4 C1.15 -1 1.3 0.1 0 0.95 Z', s, cx, cy) + '"/>'; }
  function flower(cx, cy, r, n){ n = n || 5; var s = '';
    for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; s += '<circle cx="' + r1(cx + Math.cos(a) * r * .62) + '" cy="' + r1(cy + Math.sin(a) * r * .62) + '" r="' + r1(r * .5) + '"/>'; }
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(r * .36) + '"/>'; }
  function grass(x, y, n){ var d = 'M' + x + ' ' + y; for (var i = 0; i < n; i++) d += ' l12 -' + (i % 2 ? 26 : 38) + ' l12 ' + (i % 2 ? 26 : 38); return '<path d="' + d + '" ' + N + ' ' + W + '/>'; }
  function bush(x, y){ return '<path d="M' + x + ' ' + y + ' a40 40 0 0 1 20 -70 a45 45 0 0 1 80 -10 a44 44 0 0 1 30 80 z"/>'; }
  function line(d, w){ return '<path d="' + d + '" ' + N + (w ? ' stroke-width="' + w + '"' : ' ' + W) + '/>'; }
  function drop(x, y, s){ return '<path d="' + tp('M0 0 C25 40 32 62 22 82 C12 100 -12 100 -22 82 C-32 62 -25 40 0 0 Z', s || 1, x, y) + '"/>'; }
  function bird(x, y, s){ s = s || 1; return line('M' + (x - 40 * s) + ' ' + (y - 10 * s) + ' Q' + (x - 20 * s) + ' ' + (y - 30 * s) + ' ' + x + ' ' + y + ' Q' + (x + 20 * s) + ' ' + (y - 30 * s) + ' ' + (x + 40 * s) + ' ' + (y - 10 * s), 7); }
  function rot(svg, x, y, a){ return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')">' + svg + '</g>'; }

  /* ================= THÁNG 9 · TRƯỜNG MẦM NON ================= */
  var truong = sun(150, 150, 58, 1) + cloud(800, 160, 1) +
    bush(50, 880) + bush(820, 880) +
    line('M500 205 V78', 9) + '<path d="M500 82 L600 108 L500 140 Z"/>' +
    '<path d="M140 445 L500 205 L860 445 Z"/>' +
    '<rect x="190" y="445" width="620" height="435"/>' +
    '<circle cx="500" cy="345" r="56"/>' + line('M500 345 V310 M500 345 L527 360') +
    '<rect x="235" y="495" width="130" height="110" rx="8"/>' + line('M300 495 V605 M235 550 H365') +
    '<rect x="635" y="495" width="130" height="110" rx="8"/>' + line('M700 495 V605 M635 550 H765') +
    '<rect x="235" y="665" width="130" height="110" rx="8"/>' + line('M300 665 V775 M235 720 H365') +
    '<rect x="635" y="665" width="130" height="110" rx="8"/>' + line('M700 665 V775 M635 720 H765') +
    '<rect x="405" y="490" width="190" height="80" rx="16"/>' + star(500, 530, 26) +
    '<path d="M425 880 V665 A75 75 0 0 1 575 665 V880 Z"/>' + line('M500 590 V880') +
    '<circle cx="482" cy="760" r="8" ' + K + ' stroke="none"/><circle cx="518" cy="760" r="8" ' + K + ' stroke="none"/>' +
    '<path d="M425 880 L385 975 H615 L575 880 Z"/>' + line('M20 880 H425 M575 880 H980', 9) +
    grass(70, 960, 6) + grass(780, 960, 6);

  var cap = star(140, 300, 58) + star(870, 250, 46) + star(130, 640, 40) + star(870, 620, 50) +
    '<path d="M408 268 C405 130 595 130 592 268 L552 268 C552 182 448 182 448 268 Z"/>' +
    '<rect x="270" y="250" width="460" height="610" rx="110"/>' +
    line('M274 420 Q500 515 726 420') +
    '<rect x="468" y="440" width="64" height="76" rx="16"/>' + '<circle cx="500" cy="478" r="10"/>' +
    '<rect x="335" y="590" width="330" height="220" rx="50"/>' + line('M335 655 H665') + '<rect x="585" y="645" width="22" height="42" rx="8"/>' +
    '<rect x="230" y="900" width="55" height="56" rx="12"/><rect x="285" y="900" width="410" height="56"/>' + line('M285 928 H695') +
    '<path d="M695 900 L790 928 L695 956 Z"/><path d="M760 919 L790 928 L760 937 Z" ' + K + '/>';

  var sao = (function(){
    var cx = 500, cy = 450, R = 320, ri = 140, s = star(cx, cy, R, ri), l = '';
    for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5; l += 'M' + cx + ' ' + cy + 'L' + r1(cx + Math.cos(a) * R) + ' ' + r1(cy + Math.sin(a) * R); }
    var p1 = [r1(cx + Math.cos(Math.PI * .3) * R), r1(cy + Math.sin(Math.PI * .3) * R)], p2 = [r1(cx + Math.cos(Math.PI * .7) * R), r1(cy + Math.sin(Math.PI * .7) * R)];
    function tua(x, y){ return line('M' + x + ' ' + y + ' V' + (y + 40), 7) + '<path d="M' + (x - 26) + ' ' + (y + 125) + ' L' + x + ' ' + (y + 40) + ' L' + (x + 26) + ' ' + (y + 125) + ' Z"/>' + line('M' + (x - 9) + ' ' + (y + 80) + ' V' + (y + 122) + ' M' + (x + 9) + ' ' + (y + 80) + ' V' + (y + 122)); }
    return '<path d="M115 70 A85 85 0 1 0 190 205 A68 68 0 1 1 115 70 Z"/>' + star(860, 110, 34) + star(910, 300, 24) + star(90, 360, 26) +
      '<path d="M490 600 L520 600 L370 990 L340 990 Z"/>' +
      s + line(l) + '<circle cx="' + cx + '" cy="' + cy + '" r="34"/>' + tua(p1[0], p1[1]) + tua(p2[0], p2[1]) +
      star(860, 860, 40) + star(640, 930, 26);
  })();

  var cauTruot = (function(){
    var r = '';
    for (var y = 410; y <= 810; y += 100) r += '<rect x="208" y="' + y + '" width="192" height="24" rx="8"/>';
    return sun(820, 150, 52, 1) + cloud(480, 150, .9) +
      '<rect x="180" y="180" width="28" height="700" rx="10"/><rect x="400" y="180" width="28" height="700" rx="10"/>' + r +
      '<rect x="180" y="180" width="248" height="28" rx="10"/>' +
      '<path d="M440 280 C600 280 650 520 710 690 C750 800 800 830 920 830 L920 885 C780 885 700 850 655 720 C600 560 560 345 440 345 Z"/>' +
      '<rect x="160" y="290" width="300" height="44" rx="12"/>' +
      '<rect x="640" y="700" width="26" height="180" rx="8"/>' +
      line('M30 880 H970', 9) +
      '<circle cx="545" cy="820" r="58"/>' + line('M490 805 Q545 840 600 805 M545 762 Q520 820 545 878') +
      grass(60, 960, 7) + grass(700, 960, 8);
  })();

  /* ================= THÁNG 10 · BẢN THÂN ================= */
  var banTay = star(170, 230, 56) + star(860, 190, 46) + star(150, 760, 44) + star(870, 760, 56) +
    '<path d="M410 935 L405 700 C360 660 300 585 252 522 A46 46 0 0 1 322 464 C360 508 390 548 410 570 L410 300 A45 45 0 0 1 500 300 L500 470 L500 232 A47.5 47.5 0 0 1 595 232 L595 470 L595 272 A45 45 0 0 1 685 272 L685 500 L685 382 A40 40 0 0 1 765 382 L765 640 C765 760 735 830 695 870 L690 935 Z"/>' +
    '<rect x="433" y="262" width="44" height="40" rx="16"/><rect x="526" y="194" width="44" height="40" rx="16"/><rect x="618" y="234" width="44" height="38" rx="16"/><rect x="706" y="347" width="38" height="34" rx="14"/>' +
    heart(560, 690, 150) +
    '<rect x="372" y="920" width="356" height="66" rx="16"/>';

  var beVui = star(120, 150, 52) + heart(880, 150, 110) + star(110, 720, 40) + star(895, 720, 40) +
    '<rect x="445" y="690" width="110" height="130"/>' +
    '<path d="M170 985 C180 870 300 800 500 800 C700 800 820 870 830 985 Z"/>' +
    '<path d="M420 802 L500 875 L580 802" ' + N + ' ' + W + '/>' +
    '<circle cx="240" cy="500" r="52"/><circle cx="760" cy="500" r="52"/>' +
    '<circle cx="500" cy="470" r="265"/>' +
    '<path d="M238 440 C230 230 360 180 500 180 C640 180 770 230 762 440 C700 400 650 340 625 290 C580 360 480 385 375 360 C330 400 290 425 238 440 Z"/>' +
    line('M500 182 C480 130 520 100 565 112', 9) +
    line('M362 445 Q400 420 438 445 M562 445 Q600 420 638 445', 8) +
    '<ellipse cx="400" cy="505" rx="28" ry="36"/><ellipse cx="600" cy="505" rx="28" ry="36"/>' +
    '<circle cx="404" cy="512" r="14" ' + K + ' stroke="none"/><circle cx="604" cy="512" r="14" ' + K + ' stroke="none"/>' +
    '<circle cx="335" cy="595" r="36" ' + W + '/><circle cx="665" cy="595" r="36" ' + W + '/>' +
    line('M500 555 Q512 575 494 585') +
    '<path d="M410 625 Q500 730 590 625 Z"/>';

  var banChai = (function(){
    var tooth = tp('M250 320 C250 230 330 210 380 240 C410 255 430 255 460 240 C510 210 590 230 590 320 C590 420 560 460 555 560 C550 700 520 760 490 760 C450 760 450 620 420 620 C390 620 390 760 350 760 C320 760 290 700 285 560 C280 460 250 420 250 320 Z', 1.3, -170, -100);
    var brush = '<rect x="-38" y="0" width="76" height="540" rx="38"/>' + '<circle cx="0" cy="470" r="18"/>' +
      '<rect x="-46" y="-200" width="92" height="215" rx="30"/>' +
      '<rect x="-118" y="-190" width="72" height="180" rx="12"/>' + line('M-100 -190 V-10 M-82 -190 V-10 M-64 -190 V-10');
    return '<path d="' + tooth + '"/>' +
      '<ellipse cx="300" cy="420" rx="22" ry="30"/><ellipse cx="440" cy="420" rx="22" ry="30"/>' +
      '<circle cx="303" cy="426" r="11" ' + K + ' stroke="none"/><circle cx="443" cy="426" r="11" ' + K + ' stroke="none"/>' +
      '<path d="M320 490 Q370 545 420 490 Z"/>' + '<circle cx="255" cy="485" r="26" ' + W + '/><circle cx="485" cy="485" r="26" ' + W + '/>' +
      line('M180 280 Q190 230 225 205', 7) +
      rot(brush, 790, 420, 22) +
      '<circle cx="610" cy="170" r="40"/><circle cx="700" cy="95" r="26"/><circle cx="560" cy="80" r="18"/>' +
      '<circle cx="150" cy="880" r="36"/><circle cx="240" cy="935" r="22"/><circle cx="600" cy="900" r="30"/>' + star(870, 120, 40);
  })();

  var aoPhong = cloud(150, 110, .75) + cloud(860, 120, .7) +
    line('M500 205 V150 C500 120 540 110 548 135', 9) +
    '<path d="M330 205 L200 275 L110 455 L240 515 L290 425 L290 900 L710 900 L710 425 L760 515 L890 455 L800 275 L670 205 C640 265 580 295 500 295 C420 295 360 265 330 205 Z"/>' +
    line('M352 218 C400 320 600 320 648 218') +
    line('M128 418 L257 478 M872 418 L743 478 M290 860 H710') +
    star(500, 590, 130, 60) +
    '<path d="M560 400 H650 V470 Q605 495 560 470 Z" ' + W + '/>';

  /* ================= THÁNG 11 · GIA ĐÌNH VÀ CÔ GIÁO ================= */
  var nha = sun(140, 140, 55, 1) + cloud(330, 110, .7) +
    '<circle cx="700" cy="220" r="24" ' + W + '/><circle cx="745" cy="160" r="32" ' + W + '/><circle cx="810" cy="95" r="40" ' + W + '/>' +
    '<rect x="615" y="250" width="72" height="170"/>' +
    '<rect x="260" y="480" width="480" height="380"/>' +
    '<path d="M195 495 L500 230 L805 495 Z"/>' +
    '<circle cx="500" cy="400" r="42"/>' + line('M500 358 V442 M458 400 H542') +
    '<path d="M440 860 V712 Q440 690 462 690 H538 Q560 690 560 712 V860 Z"/><circle cx="540" cy="780" r="9" ' + K + ' stroke="none"/>' +
    '<rect x="295" y="560" width="110" height="100" rx="8"/>' + line('M350 560 V660 M295 610 H405') +
    '<rect x="595" y="560" width="110" height="100" rx="8"/>' + line('M650 560 V660 M595 610 H705') +
    '<rect x="285" y="660" width="130" height="30" rx="8"/><rect x="585" y="660" width="130" height="30" rx="8"/>' +
    '<rect x="30" y="780" width="220" height="22" rx="6"/><rect x="750" y="780" width="220" height="22" rx="6"/>' +
    [45, 110, 175, 770, 835, 900].map(function(x){ return '<path d="M' + x + ' 860 V745 L' + (x + 22) + ' 720 L' + (x + 44) + ' 745 V860 Z"/>'; }).join('') +
    line('M20 860 H980', 9) + '<path d="M440 860 L400 975 H600 L560 860 Z"/>' + grass(60, 960, 7) + grass(710, 960, 8);

  var boHoa = heart(150, 160, 90) + heart(850, 160, 80) + star(140, 820, 44) + star(860, 820, 50) +
    '<path d="M420 560 C330 480 230 470 170 500 C230 580 340 600 420 560 Z"/>' + line('M415 558 Q300 520 178 502') +
    '<path d="M580 560 C670 480 770 470 830 500 C770 580 660 600 580 560 Z"/>' + line('M585 558 Q700 520 822 502') +
    line('M290 420 L450 620 M710 420 L550 620 M500 300 V620', 12) +
    flower(270, 360, 125) + flower(730, 360, 125) + flower(500, 235, 140, 6) +
    '<path d="M330 560 H670 L500 965 Z"/>' + line('M400 560 L500 800 M600 560 L500 800') +
    '<path d="M500 760 C430 690 360 740 410 785 C440 810 480 785 500 760 Z"/><path d="M500 760 C570 690 640 740 590 785 C560 810 520 785 500 760 Z"/>' +
    '<path d="M488 772 L450 870 L480 858 L500 776 Z"/><path d="M512 772 L550 870 L520 858 L500 776 Z"/>' + '<circle cx="500" cy="764" r="22"/>';

  var thiep = star(120, 140, 46) + star(880, 130, 50) + star(110, 420, 30) + star(890, 400, 34) +
    '<rect x="220" y="170" width="560" height="460" rx="20"/>' + flower(360, 310, 110) + heart(630, 300, 170) +
    line('M300 420 H700 M300 470 H620') +
    '<rect x="150" y="470" width="700" height="410" rx="24"/>' +
    line('M162 875 L430 650 M838 875 L570 650') +
    '<path d="M152 488 L500 720 L848 488" ' + N + '/>' + heart(500, 705, 160) +
    flower(140, 930, 50) + flower(860, 930, 50);

  var sach = star(270, 140, 48) + star(500, 90, 38) + star(730, 140, 48) + star(110, 300, 30) + star(890, 300, 30) +
    '<path d="M110 365 L110 850 C270 820 420 830 500 880 C580 830 730 820 890 850 L890 365 Z"/>' +
    '<path d="M500 380 C420 330 280 320 145 350 L145 805 C280 775 420 785 500 835 Z"/>' +
    '<path d="M500 380 C580 330 720 320 855 350 L855 805 C720 775 580 785 500 835 Z"/>' +
    line('M205 470 C300 450 380 455 445 480 M205 550 C300 530 380 535 445 560 M205 630 C300 610 380 615 445 640 M205 710 C300 690 380 695 445 720') +
    heart(680, 580, 230) + grass(150, 960, 7) + grass(690, 960, 7);

  /* ================= THÁNG 12 · NGHỀ NGHIỆP ================= */
  var cuuHoa = cloud(180, 150, .9) + sun(840, 140, 50, 1) +
    '<g transform="rotate(-6 600 420)"><rect x="330" y="395" width="560" height="56" rx="10"/>' + line([400, 470, 540, 610, 680, 750, 820].map(function(x){ return 'M' + x + ' 395 V451'; }).join(' ')) + '</g>' +
    '<rect x="390" y="440" width="22" height="40"/><rect x="820" y="410" width="22" height="70"/>' +
    '<rect x="300" y="470" width="610" height="300" rx="16"/>' +
    '<rect x="345" y="505" width="245" height="105" rx="12"/><rect x="620" y="505" width="245" height="105" rx="12"/>' +
    line('M345 540 H590 M345 575 H590 M620 540 H865 M620 575 H865') +
    '<path d="M70 770 V575 L150 465 H310 V770 Z"/>' + '<path d="M110 585 L165 505 H270 V585 Z"/>' +
    '<rect x="190" y="425" width="66" height="40" rx="12"/>' + line('M175 405 L190 420 M223 395 V412 M271 405 L256 420', 7) +
    '<rect x="230" y="620" width="50" height="20" rx="8"/>' +
    '<circle cx="455" cy="690" r="46"/><circle cx="455" cy="690" r="18"/>' +
    '<rect x="50" y="730" width="70" height="40" rx="10"/>' +
    '<circle cx="215" cy="780" r="88"/><circle cx="215" cy="780" r="36"/><circle cx="745" cy="780" r="88"/><circle cx="745" cy="780" r="36"/>' +
    line('M20 870 H980', 9) + grass(330, 960, 7) + grass(60, 960, 4) + grass(820, 960, 5);

  var bep = (function(){
    var h = '<path d="' + tp('M300 560 C200 540 175 380 280 335 C290 225 420 185 485 245 C535 165 690 185 695 300 C805 300 830 470 700 560 Z', 1, 0, 60) + '"/>' +
      line(tp('M395 560 Q385 450 420 380 M500 560 Q500 440 500 330 M605 560 Q615 450 585 380', 1, 0, 60)) +
      '<rect x="298" y="595" width="404" height="170" rx="20"/>' + line('M298 645 H702') + star(500, 708, 34);
    var spoon = '<ellipse cx="0" cy="-200" rx="62" ry="88"/><rect x="-16" y="-115" width="32" height="360" rx="16"/>';
    var whisk = '<rect x="-22" y="70" width="44" height="190" rx="18"/>' + line('M0 70 C-90 -40 -60 -240 0 -250 C60 -240 90 -40 0 70 M0 70 C-40 -40 -30 -230 0 -250 C30 -230 40 -40 0 70 M0 70 V-250') ;
    return rot(spoon, 125, 560, -12) + rot(whisk, 880, 600, 12) + h + star(250, 900, 34) + star(500, 880, 44) + star(750, 900, 34) + star(140, 160, 34) + star(870, 160, 40);
  })();

  var yTe = heart(140, 150, 100) + heart(860, 150, 100) +
    '<path d="M390 330 V255 Q390 210 435 210 H565 Q610 210 610 255 V330 H570 V262 Q570 250 558 250 H442 Q430 250 430 262 V330 Z"/>' +
    '<rect x="170" y="320" width="660" height="510" rx="50"/>' + line('M170 420 H830') +
    '<rect x="240" y="395" width="60" height="50" rx="10"/><rect x="700" y="395" width="60" height="50" rx="10"/>' +
    '<path d="M435 470 H565 V560 H655 V690 H565 V780 H435 V690 H345 V560 H435 Z"/>' +
    rot('<rect x="-130" y="-38" width="260" height="76" rx="38"/><rect x="-45" y="-38" width="90" height="76"/>' + '<circle cx="-85" cy="-10" r="5" ' + K + ' stroke="none"/><circle cx="-85" cy="12" r="5" ' + K + ' stroke="none"/><circle cx="85" cy="-10" r="5" ' + K + ' stroke="none"/><circle cx="85" cy="12" r="5" ' + K + ' stroke="none"/>', 230, 915, -12) +
    rot('<rect x="-130" y="-38" width="260" height="76" rx="38"/><rect x="-45" y="-38" width="90" height="76"/>' + '<circle cx="-85" cy="-10" r="5" ' + K + ' stroke="none"/><circle cx="-85" cy="12" r="5" ' + K + ' stroke="none"/><circle cx="85" cy="-10" r="5" ' + K + ' stroke="none"/><circle cx="85" cy="12" r="5" ' + K + ' stroke="none"/>', 760, 915, 14) +
    '<circle cx="500" cy="915" r="38" ' + W + '/>' + line('M500 890 V940 M475 915 H525');

  var bua = (function(){
    var h = '<rect x="-40" y="-150" width="80" height="560" rx="36"/>' + line('M-40 300 H40 M-40 340 H40 M-40 380 H40') +
      '<rect x="-60" y="-215" width="120" height="90" rx="14"/>' +
      '<rect x="-230" y="-300" width="460" height="130" rx="26"/>' + line('M-150 -300 V-170 M150 -300 V-170');
    function dinh(x, y){ return '<path d="M' + (x - 13) + ' ' + y + ' V' + (y + 95) + ' L' + x + ' ' + (y + 128) + ' L' + (x + 13) + ' ' + (y + 95) + ' V' + y + ' Z"/><rect x="' + (x - 38) + '" y="' + (y - 16) + '" width="76" height="20" rx="8"/>'; }
    return rot(h, 390, 500, -30) +
      '<rect x="560" y="860" width="400" height="80" rx="12"/>' + line('M580 900 H700 M760 885 H930') +
      dinh(650, 745) + dinh(780, 740) + dinh(890, 760) +
      star(130, 140, 44) + star(870, 150, 50) + star(880, 420, 30) + star(120, 820, 40);
  })();

  /* ================= THÁNG 1 · THỰC VẬT ================= */
  var cay = sun(880, 110, 42, 1) + bird(130, 140) + bird(220, 100, .8) +
    '<path d="M440 590 L425 880 H575 L560 590 Z"/>' + line('M470 790 Q500 770 520 800') +
    '<path d="M260 520 A110 110 0 0 1 250 330 A120 120 0 0 1 390 190 A130 130 0 0 1 610 190 A120 120 0 0 1 750 330 A110 110 0 0 1 740 520 A120 120 0 0 1 560 610 A110 110 0 0 1 440 610 A120 120 0 0 1 260 520 Z"/>' +
    [[370, 320], [600, 290], [690, 450], [460, 480], [320, 470], [520, 380]].map(function(p){ return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="32"/>' + line('M' + p[0] + ' ' + (p[1] - 32) + ' q4 -18 16 -24', 6); }).join('') +
    line('M20 880 H980', 9) + grass(60, 960, 8) + grass(640, 960, 10) +
    flower(170, 820, 60) + line('M170 850 V880') + flower(840, 820, 60) + line('M840 850 V880');

  var huongDuong = (function(){
    var cx = 500, cy = 360, p = '', d = '';
    for (var i = 0; i < 14; i++) p += '<path transform="translate(' + cx + ' ' + cy + ') rotate(' + r1(i * 360 / 14) + ')" d="M0 -100 C48 -140 48 -220 0 -270 C-48 -220 -48 -140 0 -100 Z"/>';
    [[-40, -40], [0, -50], [40, -40], [-50, 0], [0, 0], [50, 0], [-40, 40], [0, 50], [40, 40]].forEach(function(q){ d += '<circle cx="' + (cx + q[0]) + '" cy="' + (cy + q[1]) + '" r="11" ' + W + '/>'; });
    return '<path d="M484 470 V850 H516 V470 Z"/>' +
      '<path d="M516 680 C600 600 720 600 770 640 C710 720 600 730 516 680 Z"/>' + line('M520 680 Q640 650 765 642') +
      '<path d="M484 760 C400 680 280 680 230 720 C290 800 400 810 484 760 Z"/>' + line('M480 760 Q360 730 235 722') +
      p + '<circle cx="' + cx + '" cy="' + cy + '" r="120"/>' + d +
      '<rect x="340" y="840" width="320" height="50" rx="12"/><path d="M368 890 L400 985 H600 L632 890 Z"/>' +
      bird(130, 130) + bird(860, 150, .9);
  })();

  var tao = (function(){
    var big = 'M500 300 C430 240 230 230 200 450 C175 650 330 860 440 850 C470 848 480 830 500 830 C520 830 530 848 560 850 C670 860 825 650 800 450 C770 230 570 240 500 300 Z';
    function one(s, x, y){ return '<path d="' + tp(big, s, x, y) + '"/>' + line(tp('M500 300 Q505 260 525 235', s, x, y), 7); }
    return '<path d="M488 305 C485 240 500 200 520 162 L548 174 C527 210 514 250 514 305 Z"/>' +
      '<path d="' + big + '"/>' +
      '<path d="M528 215 C580 140 690 135 730 168 C676 240 580 252 528 215 Z"/>' + line('M532 213 Q630 190 725 170') +
      line('M290 420 C300 375 330 345 372 330', 9) +
      one(.28, -20, 700) + one(.24, 700, 730) + star(120, 160, 40) + star(880, 300, 34) + star(160, 470, 26);
  })();

  var caRot = (function(){
    var c = '<path d="M-20 -235 C-80 -330 -105 -420 -62 -472 C-12 -430 0 -330 -5 -242 Z"/>' +
      '<path d="M0 -245 C-12 -350 10 -450 52 -505 C84 -432 52 -330 16 -245 Z"/>' +
      '<path d="M14 -238 C60 -322 130 -380 172 -392 C172 -320 100 -262 30 -232 Z"/>' +
      '<path d="M-130 -200 C-130 -262 130 -262 130 -200 C120 0 40 300 0 400 C-40 300 -120 0 -130 -200 Z"/>' +
      line('M-128 -120 H-70 M125 -60 H70 M-108 40 H-58 M98 120 H55 M-62 220 H-25');
    return rot(c, 520, 470, 32) + mini(c, 205, 650, .38) + mini(c, 840, 640, .32) +
      star(120, 160, 36) + star(880, 880, 40) + star(150, 930, 28);
  })();

  /* ================= THÁNG 2 · TẾT VÀ MÙA XUÂN ================= */
  var liXi = flower(110, 110, 70) + flower(890, 110, 70) + flower(120, 480, 50) + flower(880, 470, 50) +
    '<rect x="270" y="180" width="460" height="690" rx="30"/>' +
    '<path d="M270 212 Q270 180 302 180 H698 Q730 180 730 212 V300 L500 460 L270 300 Z"/>' +
    '<circle cx="500" cy="460" r="78"/>' + flower(500, 460, 92) +
    line('M310 640 Q355 600 400 640 Q445 680 490 640 Q535 600 580 640 Q625 680 670 640 M310 720 Q355 680 400 720 Q445 760 490 720 Q535 680 580 720 Q625 760 670 720') +
    '<circle cx="150" cy="820" r="75"/><rect x="128" y="798" width="44" height="44" rx="6"/>' +
    '<circle cx="855" cy="835" r="85"/><rect x="830" y="810" width="50" height="50" rx="6"/>';

  var banhChung = flower(110, 110, 70) + flower(890, 110, 70) + flower(110, 890, 70) + flower(890, 890, 70) +
    '<circle cx="500" cy="500" r="395"/><circle cx="500" cy="500" r="355" ' + W + '/>' +
    '<rect x="250" y="250" width="500" height="500" rx="18"/>' +
    line('M250 330 L330 250 M670 250 L750 330 M250 670 L330 750 M670 750 L750 670') +
    '<rect x="372" y="232" width="32" height="536" rx="6"/><rect x="596" y="232" width="32" height="536" rx="6"/>' +
    '<rect x="232" y="372" width="536" height="32" rx="6"/><rect x="232" y="596" width="536" height="32" rx="6"/>';

  var hoaDao = (function(){
    var f = '';
    [[320, 330, 115], [560, 520, 120], [770, 360, 105], [180, 610, 95], [860, 120, 80]].forEach(function(p){
      f += flower(p[0], p[1], p[2]);
      var s = ''; for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + Math.PI / 5 + i * 2 * Math.PI / 5; s += 'M' + p[0] + ' ' + p[1] + 'L' + r1(p[0] + Math.cos(a) * p[2] * .55) + ' ' + r1(p[1] + Math.sin(a) * p[2] * .55); }
      f += line(s) + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r1(p[2] * .2) + '"/>';
    });
    return '<path d="M40 960 C190 820 340 700 520 610 C650 545 790 420 920 210 L950 228 C820 445 680 580 550 650 C370 742 230 850 80 990 Z"/>' +
      line('M300 760 C250 700 200 660 180 610', 16) + line('M420 670 C380 560 350 450 320 330', 16) + line('M690 535 C720 480 750 420 770 360', 16) + line('M820 430 C840 330 850 230 860 120', 14) +
      f + drop(450, 230, .9) + drop(650, 300, .8) + drop(110, 420, .8) +
      '<ellipse cx="660" cy="660" rx="30" ry="62" transform="rotate(50 660 660)"/><ellipse cx="400" cy="760" rx="28" ry="58" transform="rotate(-40 400 760)"/>' +
      bird(170, 150) + bird(620, 120, .8);
  })();

  var denLong = (function(){
    var L = '<rect x="405" y="160" width="190" height="55" rx="12"/>' +
      '<rect x="405" y="685" width="190" height="55" rx="12"/>' +
      '<ellipse cx="500" cy="450" rx="265" ry="245"/>' +
      '<ellipse cx="500" cy="450" rx="165" ry="245" ' + N + ' ' + W + '/><ellipse cx="500" cy="450" rx="70" ry="245" ' + N + ' ' + W + '/>' +
      '<circle cx="500" cy="760" r="20"/><path d="M455 780 H545 L565 950 H435 Z"/>' + line('M470 800 L462 945 M500 800 V945 M530 800 L538 945');
    return line('M0 40 Q500 100 1000 40', 8) + line('M500 70 V150 M150 55 V215 M850 55 V215', 7) +
      mini(L, 100, 30, .8) + mini(L, -30, 160, .36) + mini(L, 670, 160, .36) +
      flower(150, 760, 55) + flower(850, 760, 55) + star(110, 920, 30) + star(890, 920, 30);
  })();

  /* ================= THÁNG 3 · ĐỘNG VẬT ================= */
  var caVang = (function(){
    var sc = '';
    [440, 510, 580].forEach(function(y, j){ for (var x = 440 + (j % 2) * 28; x < 640; x += 56) sc += 'M' + x + ' ' + y + ' q28 32 56 0 '; });
    function rong(x, h){ return '<path d="M' + x + ' 990 C' + (x - 40) + ' ' + (990 - h * .3) + ' ' + (x + 40) + ' ' + (990 - h * .6) + ' ' + x + ' ' + (990 - h) + ' C' + (x + 70) + ' ' + (990 - h * .6) + ' ' + (x + 10) + ' ' + (990 - h * .3) + ' ' + (x + 50) + ' 990 Z"/>'; }
    return rong(90, 260) + rong(160, 180) + rong(800, 220) + rong(870, 300) +
      '<path d="M660 470 C740 350 860 270 920 290 C890 410 890 590 920 710 C860 730 740 650 660 580 Z"/>' + line('M680 525 L880 370 M690 525 L895 525 M680 525 L880 680') +
      '<path d="M360 340 C400 200 570 200 620 360 Z"/><path d="M400 660 C420 770 530 790 560 680 Z"/>' +
      '<path d="M180 500 C240 290 520 260 660 400 C710 450 715 560 660 610 C520 740 240 710 180 500 Z"/>' +
      line('M380 365 Q440 500 380 650') + line(sc) +
      '<circle cx="290" cy="460" r="40"/><circle cx="296" cy="466" r="18" ' + K + ' stroke="none"/>' + line('M192 532 Q215 550 238 532') +
      '<circle cx="150" cy="380" r="24"/><circle cx="110" cy="290" r="34"/><circle cx="170" cy="190" r="20"/>' +
      line('M20 990 H980', 9);
  })();

  var meo = (function(){
    var c = '';
    c += '<circle cx="200" cy="860" r="80"/>' + line('M140 830 Q200 800 260 840 M135 870 Q200 840 265 880 M160 920 Q210 880 255 905 M270 890 C320 940 300 990 360 985');
    c += '<path d="M650 860 C800 880 870 760 810 680 C790 650 755 660 765 690 C805 760 770 830 650 820 Z"/>';
    c += '<path d="M330 900 C300 700 360 560 500 560 C640 560 700 700 670 900 Z"/>' + '<ellipse cx="500" cy="770" rx="95" ry="115" ' + W + '/>';
    c += '<ellipse cx="425" cy="900" rx="62" ry="34"/><ellipse cx="575" cy="900" rx="62" ry="34"/>' + line('M410 888 V912 M440 888 V912 M560 888 V912 M590 888 V912');
    c += '<path d="M330 360 L320 170 L465 255 Z"/><path d="M670 360 L680 170 L535 255 Z"/>';
    c += '<ellipse cx="500" cy="420" rx="210" ry="180"/>' + line('M352 300 L345 215 L420 262 M648 300 L655 215 L580 262');
    c += '<ellipse cx="425" cy="410" rx="28" ry="36"/><ellipse cx="575" cy="410" rx="28" ry="36"/><circle cx="428" cy="417" r="14" ' + K + ' stroke="none"/><circle cx="578" cy="417" r="14" ' + K + ' stroke="none"/>';
    c += '<path d="M482 462 H518 L500 482 Z"/>' + line('M500 484 Q480 515 458 498 M500 484 Q520 515 542 498') + line('M400 470 L285 455 M400 492 L290 510 M600 470 L715 455 M600 492 L710 510');
    c += '<circle cx="500" cy="620" r="26"/>' + line('M478 625 H522');
    return c + star(130, 160, 40) + star(870, 160, 46) + star(880, 450, 28);
  })();

  var voi = sun(860, 120, 48, 1) + cloud(170, 120, .8) +
    '<rect x="500" y="640" width="80" height="230" rx="22"/><rect x="760" y="640" width="80" height="230" rx="22"/>' +
    line('M840 560 C880 600 890 640 880 690', 9) + '<path d="M880 690 L860 740 L900 740 Z"/>' +
    '<ellipse cx="600" cy="550" rx="270" ry="195"/>' +
    '<rect x="395" y="650" width="92" height="230" rx="22"/><rect x="660" y="650" width="92" height="230" rx="22"/>' +
    line('M410 880 a14 14 0 0 1 28 0 M444 880 a14 14 0 0 1 28 0 M675 880 a14 14 0 0 1 28 0 M709 880 a14 14 0 0 1 28 0') +
    '<path d="M250 500 C200 580 170 680 180 780 C186 845 255 860 278 812 C255 802 238 785 238 750 C238 660 280 590 330 560 Z"/>' +
    '<circle cx="330" cy="440" r="165"/>' +
    '<path d="M370 320 C490 290 560 380 548 480 C536 570 450 610 385 575 C410 500 410 400 370 320 Z"/>' +
    '<circle cx="270" cy="420" r="17" ' + K + ' stroke="none"/>' + line('M235 385 Q262 368 292 380', 7) +
    '<path d="M265 545 C258 590 225 615 190 608 C218 590 230 568 232 545 Z"/>' +
    line('M20 880 H980', 9) + grass(60, 960, 7) + grass(720, 960, 9);

  var rua = (function(){
    var cx = 500, cy = 500, r = 95, h = [], l = '';
    for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; h.push([r1(cx + Math.cos(a) * r), r1(cy + Math.sin(a) * r * .85)]); }
    var hex = '<polygon points="' + h.map(function(p){ return p.join(','); }).join(' ') + '"/>';
    [[0, 820, 560], [1, 690, 640], [2, 310, 640], [3, 180, 560], [4, 330, 360], [5, 670, 360]].forEach(function(q){ l += 'M' + h[q[0]][0] + ' ' + h[q[0]][1] + ' L' + q[1] + ' ' + q[2] + ' '; });
    var t = '<rect x="250" y="640" width="100" height="130" rx="40"/><rect x="650" y="640" width="100" height="130" rx="40"/>' +
      '<path d="M150 650 L80 690 L160 690 Z"/>' +
      '<rect x="790" y="560" width="110" height="70" rx="30"/><circle cx="905" cy="560" r="78"/>' +
      '<circle cx="925" cy="540" r="13" ' + K + ' stroke="none"/>' + line('M890 595 Q920 618 950 592') +
      '<path d="M200 650 C200 380 360 285 500 285 C640 285 800 380 800 650 Z"/>' + line(l) + hex +
      '<path d="M170 640 H830 Q852 640 852 665 Q852 690 830 690 H170 Q148 690 148 665 Q148 640 170 640 Z"/>';
    return sun(140, 130, 50, 1) + cloud(560, 120, .8) + '<g transform="translate(-10 90)">' + t + '</g>' +
      line('M20 860 H980', 9) + flower(110, 920, 45) + flower(890, 920, 45) + grass(300, 960, 8);
  })();

  /* ================= THÁNG 4 · NƯỚC, TỰ NHIÊN, GIAO THÔNG ================= */
  var oTo = sun(850, 140, 52, 1) + cloud(180, 150, .9) + cloud(520, 110, .6) +
    '<path d="M100 700 V560 Q100 520 140 515 L260 500 L350 370 Q370 340 410 340 H640 Q680 340 700 370 L790 500 L870 515 Q910 525 910 570 V700 Q910 720 890 720 H120 Q100 720 100 700 Z"/>' +
    '<path d="M300 500 L370 392 Q378 380 392 380 H490 V500 Z"/><path d="M520 380 H620 Q635 380 645 392 L735 500 H520 Z"/>' +
    line('M505 505 V715') + '<rect x="420" y="550" width="56" height="18" rx="8"/><rect x="545" y="550" width="56" height="18" rx="8"/>' +
    '<ellipse cx="880" cy="585" rx="18" ry="30"/><rect x="100" y="555" width="30" height="55" rx="8"/>' +
    '<circle cx="270" cy="720" r="95"/><circle cx="270" cy="720" r="40"/><circle cx="740" cy="720" r="95"/><circle cx="740" cy="720" r="40"/>' +
    line('M20 815 H980', 9) + '<rect x="60" y="880" width="150" height="34" rx="12"/><rect x="320" y="880" width="150" height="34" rx="12"/><rect x="580" y="880" width="150" height="34" rx="12"/><rect x="840" y="880" width="140" height="34" rx="12"/>' +
    line('M20 970 H980', 9);

  var mayBay = (function(){
    var p = '<path d="M-320 -55 L-385 -265 H-300 L-205 -85 Z"/>' +
      '<path d="M-30 -80 L70 -310 H150 L130 -80 Z"/>' +
      '<path d="M-380 0 C-380 -70 -300 -90 -200 -90 H300 C380 -90 420 -40 420 0 C420 40 380 90 300 90 H-200 C-300 90 -380 70 -380 0 Z"/>' +
      '<path d="M300 -62 Q372 -50 398 -12 H300 Z"/>' +
      [-170, -100, -30, 40, 110, 180].map(function(x){ return '<circle cx="' + x + '" cy="-18" r="22"/>'; }).join('') +
      line('M-370 30 H380') +
      '<path d="M-50 40 L90 330 H175 L135 40 Z"/>' + '<path d="M-330 20 L-405 110 H-330 L-255 20 Z"/>';
    return cloud(150, 820, 1.1) + cloud(820, 880, .9) + cloud(830, 150, .8) + rot(p, 500, 480, -14) +
      line('M60 700 H200 M40 640 H150 M80 760 H260', 8) + star(140, 130, 36) + star(560, 900, 30);
  })();

  var thuyen = sun(850, 150, 55, 1) + cloud(170, 170, .9) + bird(560, 110) + bird(650, 160, .7) +
    '<rect x="488" y="160" width="24" height="490" rx="8"/>' + '<path d="M512 165 L590 190 L512 215 Z"/>' +
    '<path d="M478 200 L478 600 H220 Z"/>' + line('M478 330 L350 520') +
    '<path d="M522 250 L522 600 H770 Z"/>' + line('M522 420 H640') +
    '<path d="M170 640 H830 L730 790 H270 Z"/>' + line('M210 690 H790') +
    '<circle cx="380" cy="740" r="20"/><circle cx="500" cy="740" r="20"/><circle cx="620" cy="740" r="20"/>' +
    line('M20 800 Q100 760 180 800 T340 800 T500 800 T660 800 T820 800 T980 800', 9) +
    line('M20 880 Q100 840 180 880 T340 880 T500 880 T660 880 T820 880 T980 880', 9) +
    line('M90 960 Q170 920 250 960 T410 960 M590 960 Q670 920 750 960 T910 960', 7);

  var cauVong = sun(500, 140, 48, 1) +
    '<path d="M100 720 A400 400 0 0 1 900 720 H820 A320 320 0 0 0 180 720 Z"/>' +
    line('M140 720 A360 360 0 0 1 860 720') +
    '<path d="M180 720 A320 320 0 0 1 820 720 H740 A240 240 0 0 0 260 720 Z"/>' + line('M220 720 A280 280 0 0 1 780 720') +
    cloud(195, 700, 1.25) + cloud(815, 700, 1.25) +
    drop(110, 790, .7) + drop(195, 840, .8) + drop(280, 790, .7) + drop(150, 900, .6) + drop(250, 920, .6) +
    drop(720, 790, .7) + drop(805, 840, .8) + drop(890, 790, .7) + drop(760, 920, .6) + drop(860, 910, .6) +
    star(110, 200, 36) + star(890, 200, 36);

  /* ================= THÁNG 5 · QUÊ HƯƠNG, BÁC HỒ, MÙA HÈ ================= */
  var co = cloud(830, 640, .8) + bird(800, 110) + bird(890, 70, .7) +
    '<path d="M240 930 Q450 760 650 930 Z" ' + W + '/><path d="M560 930 Q760 800 960 930 Z" ' + W + '/>' +
    '<rect x="170" y="120" width="26" height="800" rx="10"/><circle cx="183" cy="104" r="26"/>' +
    '<path d="M196 170 C350 120 500 220 660 170 C740 145 800 150 860 170 V560 C800 540 740 535 660 560 C500 610 350 510 196 560 Z"/>' +
    star(530, 365, 140, 56) +
    '<rect x="110" y="900" width="150" height="50" rx="12"/>' + line('M20 950 H980', 9);

  var sen = (function(){
    var s = '<path d="M500 575 C330 595 215 515 165 400 C280 390 420 450 500 575 Z"/><path d="M500 575 C670 595 785 515 835 400 C720 390 580 450 500 575 Z"/>' +
      '<path d="M500 570 C380 530 300 430 300 290 C395 325 465 420 500 570 Z"/><path d="M500 570 C620 530 700 430 700 290 C605 325 535 420 500 570 Z"/>' +
      '<path d="M500 225 C585 325 595 470 500 570 C405 470 415 325 500 225 Z"/>' + line('M500 300 V520') +
      '<path d="M470 600 C440 620 420 640 410 660 M530 600 C560 620 580 640 590 660" ' + N + '/>';
    return sun(850, 120, 46, 1) + bird(150, 120) +
      '<rect x="488" y="560" width="24" height="200"/>' +
      '<path d="M500 790 L520 720 C690 720 830 755 830 800 C830 845 680 870 500 870 C320 870 170 845 170 800 C170 760 300 725 470 720 Z"/>' + line('M500 790 L320 830 M500 790 L680 830 M500 790 L500 865') +
      s +
      line('M180 760 V560', 14) + '<path d="M180 450 C230 500 235 560 180 600 C125 560 130 500 180 450 Z"/>' + line('M180 470 V590') +
      line('M30 920 Q110 890 190 920 T350 920 T510 920 T670 920 T830 920 T990 920') +
      '<ellipse cx="860" cy="860" rx="110" ry="36"/>' + line('M860 860 L790 845');
  })();

  var boCau = (function(){
    var leaves = [[130, 560, -60], [95, 615, 20], [150, 625, -20], [80, 680, 50]].map(function(q){ return '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="20" ry="42" transform="rotate(' + q[2] + ' ' + q[0] + ' ' + q[1] + ')"/>'; }).join('');
    return star(120, 140, 40) + star(880, 110, 46) + cloud(830, 330, .7) + star(110, 860, 30) + star(890, 860, 30) +
      line('M190 490 C160 540 130 610 90 720', 9) + leaves +
      '<path d="M680 520 L900 430 L920 520 L900 610 L680 580 Z"/>' + line('M700 545 L908 480 M700 560 L915 560') +
      '<ellipse cx="480" cy="540" rx="250" ry="105" transform="rotate(-6 480 540)"/>' +
      '<path d="M360 510 C350 340 450 210 640 160 C620 240 640 300 700 340 C640 450 500 520 360 510 Z"/>' +
      line('M430 480 C440 380 490 300 570 250 M520 480 C560 420 610 380 670 350') +
      '<circle cx="270" cy="460" r="78"/>' + '<path d="M196 445 L140 472 L198 492 Z"/>' +
      '<circle cx="250" cy="445" r="13" ' + K + ' stroke="none"/>' +
      '<path d="M200 1000 A300 300 0 0 1 800 1000 Z"/>' + '<path d="M330 860 C380 820 450 840 470 880 C450 920 380 930 340 910 Z" ' + W + '/><path d="M560 820 C620 790 690 820 700 870 C660 900 600 890 570 860 Z" ' + W + '/><path d="M500 950 C540 930 600 940 610 990 H520 Z" ' + W + '/>';
  })();

  var kem = (function(){
    var cone = '<path d="M355 520 L500 925 L645 520 Z"/>';
    var lines = '';
    for (var k = -6; k <= 6; k++) { var x = 500 + k * 55; lines += 'M' + (x - 300) + ' 520 L' + (x + 140) + ' 925 M' + (x + 300) + ' 520 L' + (x - 140) + ' 925 '; }
    return sun(140, 140, 55, 1) + star(870, 140, 40) + star(880, 520, 30) + star(110, 560, 30) + flower(150, 880, 60) + flower(850, 880, 60) +
      cone + '<clipPath id="tm-kem-__ID"><path d="M355 520 L500 925 L645 520 Z"/></clipPath><path clip-path="url(#tm-kem-__ID)" d="' + lines + '" ' + N + ' ' + W + '/>' + '<path d="M355 520 L500 925 L645 520 Z" ' + N + '/>' +
      '<circle cx="500" cy="320" r="135"/>' +
      '<path d="M330 530 C300 430 380 362 500 372 C620 362 700 430 670 530 C652 562 630 520 610 542 C590 582 560 562 540 540 C512 520 490 582 460 562 C440 548 420 520 400 545 C380 572 345 566 330 530 Z"/>' +
      line('M430 270 l18 10 M520 240 l-6 20 M570 300 l18 -8 M450 350 l14 14 M410 450 l18 6 M560 440 l-14 14 M610 470 l18 -6') +
      '<circle cx="500" cy="168" r="42"/>' + line('M505 128 C510 90 540 70 570 66', 8);
  })();

  window.TOMAU = {
    THEMES: [
      { m: 9, cd: 'Trường mầm non của bé', sk: 'Khai giảng · Tết Trung thu', pics: [['NGÔI TRƯỜNG', truong], ['CẶP SÁCH', cap], ['ĐÈN ÔNG SAO', sao], ['CẦU TRƯỢT', cauTruot]] },
      { m: 10, cd: 'Bản thân bé', sk: 'Ngày Phụ nữ Việt Nam 20/10', pics: [['BÉ VUI', beVui], ['BÀN CHẢI', banChai], ['ÁO PHÔNG', aoPhong]] },
      { m: 11, cd: 'Gia đình và cô giáo', sk: 'Ngày Nhà giáo Việt Nam 20/11', pics: [['NGÔI NHÀ', nha], ['BÓ HOA', boHoa], ['TẤM THIỆP', thiep], ['QUYỂN SÁCH', sach]] },
      { m: 12, cd: 'Nghề nghiệp quanh bé', sk: 'Ngày Quân đội nhân dân 22/12', pics: [['XE CỨU HỎA', cuuHoa], ['MŨ ĐẦU BẾP', bep], ['HỘP Y TẾ', yTe], ['CÁI BÚA', bua]] },
      { m: 1, cd: 'Thế giới thực vật', sk: 'Tết Dương lịch', pics: [['CÂY XANH', cay], ['HOA HƯỚNG DƯƠNG', huongDuong], ['QUẢ TÁO', tao], ['CỦ CÀ RỐT', caRot]] },
      { m: 2, cd: 'Tết và mùa xuân', sk: 'Tết Nguyên đán', pics: [['BAO LÌ XÌ', liXi], ['BÁNH CHƯNG', banhChung], ['HOA ĐÀO', hoaDao], ['ĐÈN LỒNG', denLong]] },
      { m: 3, cd: 'Thế giới động vật', sk: 'Ngày Quốc tế Phụ nữ 8/3', pics: [['CÁ VÀNG', caVang], ['CON MÈO', meo], ['CON VOI', voi], ['CON RÙA', rua]] },
      { m: 4, cd: 'Nước, hiện tượng tự nhiên và giao thông', sk: 'Giỗ Tổ Hùng Vương · 30/4', pics: [['Ô TÔ', oTo], ['MÁY BAY', mayBay], ['THUYỀN BUỒM', thuyen], ['CẦU VỒNG', cauVong]] },
      { m: 5, cd: 'Quê hương, Bác Hồ và mùa hè', sk: 'Sinh nhật Bác 19/5 · Quốc tế Thiếu nhi 1/6', pics: [['LÁ CỜ', co], ['HOA SEN', sen], ['CHIM BỒ CÂU', boCau], ['QUE KEM', kem]] }
    ],
    /* Thêm tranh từ file khác: TOMAU.add(thang, [['TÊN', svgArt], …]) */
    add: function(m, pics){ var t = this.THEMES.filter(function(x){ return x.m === m; })[0]; if (t) t.pics = t.pics.concat(pics); },
    lib: { W: W, N: N, K: K, r1: r1, tp: tp, mini: mini, cloud: cloud, sun: sun, star: star, heart: heart, flower: flower, grass: grass, bush: bush, line: line, drop: drop, bird: bird, rot: rot },
    svg: function(art, id){
      return '<svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" fill="#fff" stroke="#1d1d1b" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">' + art.replace(/__ID/g, id || 'x') + '</svg>';
    }
  };
})();
