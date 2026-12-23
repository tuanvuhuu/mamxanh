/* Cảnh màu nước cho thông báo nghỉ lễ và thư mời (khung vẽ 1240 × 880, nhân vật đứng ở đáy)
   WCS.svg(k, w, h) → SVG hoàn chỉnh; WCS.KEYS: danh sách cảnh. Chỉ có hình, không có chữ
   (chữ đặt bằng HTML bên ngoài để tải ảnh/PDF giữ đúng phông). */
(function(){
  var C = window.WC;
  function ground(c1, c2){
    return '<g filter="url(#wcs)"><path d="M-40 840 Q260 700 620 740 Q960 780 1280 690 L1280 900 L-40 900 Z" fill="' + (c1 || '#a8dd8a') + '" opacity=".8"/></g>' +
      C.W('<path d="M-20 870 Q320 770 640 800 Q960 830 1260 760 L1260 900 L-20 900 Z" fill="' + (c2 || '#7cc576') + '" opacity=".5"/>');
  }
  function sky(c, op){ return C.wash(620, 400, 660, 420, c || '#a9e2f7', op == null ? .7 : op); }
  var HAT_NOEL = '<path d="M-27 -156 Q-6 -214 36 -196 Q20 -186 26 -156 Z" fill="#ff5a5a"/><path d="M-29 -156 Q0 -164 29 -156" stroke="#fff" stroke-width="11" stroke-linecap="round" fill="none"/><circle cx="38" cy="-196" r="8" fill="#fff"/>';

  var S = {
    /* ---------- Lịch nghỉ lễ ---------- */
    'duong-lich': function(o){
      var y = o.yr || '2027', cs = ['#ff8a7a', '#ffd35a', '#5cc8b4', '#6aa8e8'], s = sky() + C.wash(1050, 160, 220, 160, '#ffe9a8', .5) + C.sun(1060, 180, 70) + C.cloud(260, 250, 1.1) + C.cloud(860, 330, .8) + C.confetti(60, 160, 1120, 520, 70);
      for (var i = 0; i < 4; i++) s += C.balloon(420 + i * 120, [330, 290, 320, 284][i], 1.25, cs[i], y.charAt(i));
      s += C.dove(220, 420, 1.4) + C.dove(1010, 470, 1.1, true) + ground() + C.tree(130, 830, 1.3) + C.tree(1120, 800, 1.1, ['#a6d96a', '#7cc576', '#5fb36a']) + C.flowers(220, 870, 820);
      s += C.kid({ x: 450, y: 850, k: 1.45, hs: 'buns', c: '#ff9fc0', c2: '#ffffff', pose: 'up', face: .3 }) + C.kid({ x: 640, y: 860, k: 1.4, hs: 'short', c: '#ffd35a', c2: '#3f6fb5', dress: false, pose: 'up' }) + C.kid({ x: 830, y: 852, k: 1.42, hs: 'pig', hair: '#7a4a2e', c: '#5cc8b4', c2: '#ffd35a', pose: 'wave', face: -.4, flip: true });
      return s;
    },
    tet: function(){
      var s = C.wash(620, 400, 660, 420, '#ffe4d6', .75) + C.wash(1000, 200, 260, 180, '#fff0b8', .6) + C.sun(1040, 190, 60);
      s += C.peach(-30, 230, 1.5) + C.peach(1270, 160, 1.3, true);
      s += C.lantern(360, 150, 1.1, '#e8322b') + C.lantern(880, 120, 1, '#ff6b6b') + C.lantern(620, 90, .9, '#e8322b');
      s += ground('#ffd6a8', '#ffb98a') + C.banhChung(250, 846, 1.3) + C.banhChung(330, 852, 1) + C.flowers(120, 870, 1000, ['#ffd35a', '#ff7aa8', '#ff8a7a']);
      s += C.kid({ x: 520, y: 852, k: 1.45, hs: 'buns', c: '#e8322b', c2: '#ffd35a', aodai: true, khan: '#ffd35a', pose: 'give', face: .4, inHand: C.lixi() });
      s += C.kid({ x: 720, y: 858, k: 1.42, hs: 'short', c: '#3f6fb5', c2: '#ffffff', aodai: true, khan: '#3f6fb5', pose: 'wave', face: -.2 });
      s += C.kid({ x: 920, y: 852, k: 1.4, hs: 'pig', hair: '#7a4a2e', c: '#ff9fc0', c2: '#ffffff', aodai: true, pose: 'hold', face: -.4, flip: true, inHand: C.lixi() });
      return s;
    },
    'van-hoa': function(){
      var s = sky('#c8ecd9', .7) + C.wash(300, 160, 260, 160, '#fff0b8', .55) + C.sun(240, 170, 54) + C.cloud(820, 200, 1);
      s += C.kite(900, 260, 1.4, '#ff8a7a') + C.kite(1080, 380, 1, '#6aa8e8');
      s += ground() + C.tree(1110, 820, 1.6) + C.drum(300, 850, 1.3) + C.flowers(400, 870, 600);
      s += C.kid({ x: 470, y: 852, k: 1.42, hs: 'buns', c: '#ffd35a', c2: '#e8604c', aodai: true, khan: '#e8604c', pose: 'hold', face: .4, inHand: C.book('#ff8a7a') });
      s += C.kid({ x: 660, y: 858, k: 1.42, hs: 'short', c: '#5cc8b4', c2: '#ffffff', dress: false, pose: 'up', face: .2 });
      s += C.kid({ x: 850, y: 852, k: 1.4, hs: 'pig', hair: '#7a4a2e', c: '#ff9fc0', c2: '#ffd35a', pose: 'wave', face: -.4, flip: true });
      return s;
    },
    'gio-to': function(){
      var s = sky('#cfeefb', .7) + C.sun(1050, 170, 58) + C.cloud(300, 210, 1) + C.cloud(760, 160, .8);
      s += '<g filter="url(#wcs)"><path d="M-40 700 L180 420 L360 640 L560 380 L780 660 L980 450 L1280 700 Z" fill="#9fd3b0" opacity=".7"/></g>';
      s += C.W('<path d="M-40 740 L220 520 L420 700 L640 500 L860 720 L1060 560 L1280 740 Z" fill="#7cc576" opacity=".45"/>');
      s += C.dove(500, 300, 1.3) + C.dove(680, 260, 1, true);
      s += ground('#b9e39a', '#8fd07a') + C.banhChung(250, 850, 1.3) + C.flowers(330, 870, 300) + C.flagGarland(60, 120, 1180, 120, 14);
      s += C.kid({ x: 520, y: 852, k: 1.42, hs: 'buns', c: '#ffd35a', c2: '#e8604c', aodai: true, pose: 'wave', face: .3 });
      s += C.kid({ x: 720, y: 858, k: 1.42, hs: 'short', c: '#e8604c', c2: '#ffd35a', aodai: true, khan: '#ffd35a', pose: 'hold', face: 0, inHand: C.banhChung(0, 18, .38) });
      s += C.kid({ x: 920, y: 852, k: 1.4, hs: 'pig', c: '#5cc8b4', c2: '#ffffff', pose: 'down', face: -.4, flip: true });
      return s;
    },
    '30-4': function(){
      var s = C.wash(620, 300, 660, 320, '#a9e2f7', .75) + C.sun(1060, 170, 64) + C.cloud(260, 200, 1.1) + C.cloud(720, 150, .8);
      s += C.dove(420, 320, 1.4) + C.dove(600, 260, 1, true) + C.dove(760, 330, .8);
      s += C.sea(560, 1240);
      s += '<g filter="url(#wcs)"><path d="M-40 760 Q400 700 620 730 Q900 760 1280 700 L1280 900 L-40 900 Z" fill="#ffe2a8" opacity=".95"/></g>';
      s += C.umbrella(1080, 830, 1.3);
      s += C.kid({ x: 380, y: 852, k: 1.42, hs: 'buns', c: '#ff9fc0', c2: '#ffffff', pose: 'wave', face: .3, inHand: C.flagVN(0, 0, .7) });
      s += C.kid({ x: 600, y: 858, k: 1.45, hs: 'short', c: '#ffffff', c2: '#e8322b', dress: false, pose: 'up', face: 0 });
      s += C.kid({ x: 820, y: 852, k: 1.4, hs: 'pig', hair: '#7a4a2e', c: '#ffd35a', c2: '#5cc8b4', pose: 'wave', face: -.4, flip: true, inHand: C.flagVN(0, 0, .7) });
      return s;
    },
    '2-9': function(){
      var s = sky('#bfe9f7', .7) + C.sun(200, 180, 58) + C.cloud(900, 230, 1) + C.flagGarland(40, 110, 1200, 110, 16);
      s += C.balloon(820, 360, 1.1, '#e8322b') + C.balloon(940, 320, 1.1, '#ffd35a') + C.balloon(1060, 380, 1.1, '#e8322b');
      s += C.dove(420, 330, 1.3) + C.dove(560, 290, .9, true);
      s += ground() + C.flowers(120, 870, 1000, ['#e8322b', '#ffd35a', '#ff8a7a']);
      s += C.kid({ x: 400, y: 852, k: 1.42, hs: 'buns', c: '#ffffff', c2: '#e8322b', pose: 'wave', face: .3, inHand: C.flagVN(0, 0, .75) });
      s += C.kid({ x: 610, y: 858, k: 1.45, hs: 'short', c: '#e8322b', c2: '#ffd35a', dress: false, pose: 'wave', face: 0, inHand: C.flagVN(0, 0, .75) });
      s += C.kid({ x: 820, y: 852, k: 1.4, hs: 'pig', hair: '#7a4a2e', c: '#ffd35a', c2: '#e8322b', aodai: true, pose: 'wave', face: -.4, flip: true, inHand: C.flagVN(0, 0, .75) });
      return s;
    },

    /* ---------- Thư mời ---------- */
    'hop-ph': function(){
      var s = sky('#d6f1fb', .7) + C.sun(1080, 160, 54) + C.cloud(260, 180, 1);
      s += ground('#bfe6a6', '#9ad48a') + C.school(620, 760, 1.15, '#5cc8b4') + C.tree(150, 820, 1.3) + C.tree(1100, 820, 1.2, ['#a6d96a', '#7cc576', '#5fb36a']);
      s += C.teacher({ x: 330, y: 860, k: 1.3, c: '#5cc8b4', pose: 'open' });
      s += C.teacher({ x: 860, y: 860, k: 1.25, c: '#ffb08a', hair: '#5a3b2a', pose: 'down' });
      s += C.teacher({ x: 990, y: 862, k: 1.3, c: '#6aa8e8', hs: 'short', pants: '#3f4f6b', hair: '#2e2a26', pose: 'down', flip: true });
      s += C.kid({ x: 925, y: 866, k: 1.05, hs: 'buns', c: '#ffd35a', c2: '#ff8a7a', pose: 'up', face: -.3 });
      s += C.kid({ x: 470, y: 866, k: 1.05, hs: 'short', c: '#ff8a7a', c2: '#3f6fb5', dress: false, pose: 'wave', face: .3 });
      return s;
    },
    'khai-giang': function(){
      var s = sky() + C.sun(1080, 150, 56) + C.cloud(240, 170, 1) + C.confetti(80, 120, 1080, 360, 40);
      s += C.balloon(330, 360, 1, '#ff8a7a') + C.balloon(420, 320, 1, '#ffd35a') + C.balloon(850, 330, 1, '#5cc8b4') + C.balloon(940, 370, 1, '#6aa8e8');
      s += ground() + C.school(620, 740, 1.1, '#ff8a7a') + C.flowers(120, 870, 1000);
      s += C.kid({ x: 380, y: 858, k: 1.4, hs: 'buns', c: '#ffffff', c2: '#3f6fb5', pose: 'wave', face: .3, behind: '<g transform="translate(-24 -100)">' + C.bag('#ff8a7a') + '</g>' });
      s += C.kid({ x: 620, y: 864, k: 1.42, hs: 'short', c: '#ffffff', c2: '#3f6fb5', dress: false, pose: 'up', face: 0 });
      s += C.kid({ x: 860, y: 858, k: 1.4, hs: 'pig', hair: '#7a4a2e', c: '#ffffff', c2: '#ff8a7a', pose: 'hold', face: -.3, flip: true, inHand: C.book('#ffd35a') });
      return s;
    },
    'trung-thu': function(){
      var s = C.wash(620, 420, 660, 440, '#dcd3fb', .55) + C.wash(620, 300, 560, 320, '#ffe4b3', .6) + C.moon(940, 220, 110) + C.cloud(320, 220, 1) + C.cloud(700, 330, .7);
      s += C.lantern(200, 170, 1, '#ff6b6b') + C.lantern(420, 130, .9, '#ffd35a') + C.lantern(620, 160, 1, '#ff8a7a');
      s += ground('#b9e39a', '#8fd07a') + C.tree(1120, 830, 1.3) + C.flowers(120, 870, 800, ['#ffd35a', '#ff8a7a', '#ff9fc0']);
      s += C.kid({ x: 380, y: 852, k: 1.42, hs: 'buns', c: '#ff9fc0', c2: '#ffffff', pose: 'give', face: .3, inHand: C.starLantern(10, -36, .8) });
      s += C.kid({ x: 600, y: 858, k: 1.42, hs: 'short', c: '#ffd35a', c2: '#e8604c', dress: false, pose: 'give', face: .2, inHand: C.lantern(8, 20, .6, '#e8322b') });
      s += C.kid({ x: 820, y: 852, k: 1.4, hs: 'pig', hair: '#7a4a2e', c: '#5cc8b4', c2: '#ffd35a', pose: 'give', face: -.3, flip: true, inHand: C.starLantern(10, -36, .8, '#ff8a7a') });
      return s;
    },
    '20-11': function(){
      var s = sky('#bfe9f7', .65) + C.sun(1080, 150, 54) + C.cloud(280, 170, 1) + C.dove(820, 260, 1.3) + C.dove(960, 300, .9, true);
      s += ground() + C.tree(1110, 830, 1.4) + C.bush(140, 860, 1.2) + C.flowers(180, 872, 900);
      s += C.teacher({ x: 640, y: 860, k: 1.5, pose: 'receive', c: '#5cc8b4' });
      s += C.kid({ x: 470, y: 864, k: 1.3, hs: 'buns', c: '#ff8a7a', c2: '#ffd35a', pose: 'give', face: .6, extra: C.bouquet(44, -100, 1.15, 10) });
      s += C.kid({ x: 810, y: 866, k: 1.25, hs: 'short', c: '#6aa8e8', c2: '#3f6fb5', dress: false, pose: 'wave', face: -.5, flip: true });
      s += C.kid({ x: 320, y: 870, k: 1.1, hs: 'pig', hair: '#7a4a2e', c: '#ffd35a', c2: '#ff9fc0', pose: 'hold', face: .5, inHand: C.heart(0, 0, .7) });
      return s;
    },
    'giang-sinh': function(){
      var s = C.wash(620, 380, 660, 380, '#cfeefb', .75) + C.wash(300, 160, 260, 160, '#e8f6ff', .7) + C.snow(40, 40, 1160, 700, 80);
      s += '<g filter="url(#wcs)"><path d="M-40 800 Q300 720 620 750 Q930 780 1280 710 L1280 900 L-40 900 Z" fill="#ffffff" opacity=".95"/></g>';
      s += C.W('<path d="M40 830 Q340 770 620 798 Q900 820 1200 770 L1200 860 Q620 900 40 860 Z" fill="#e4f2fb" opacity=".9"/>');
      s += C.xtree(620, 820, 1.7) + C.gift(450, 840, 1.15, '#ff8a7a', '#ffd35a') + C.gift(790, 838, .95, '#6aa8e8', '#ffffff') + C.gift(525, 850, .8, '#ffd35a', '#ff6b6b');
      s += C.kid({ x: 300, y: 858, k: 1.42, hs: 'bob', c: '#ff6b6b', c2: '#ffffff', pose: 'up', face: .4, hat: HAT_NOEL });
      s += C.kid({ x: 950, y: 860, k: 1.38, hs: 'short', c: '#4fae74', c2: '#c0392b', dress: false, pose: 'wave', face: -.4, flip: true, hat: HAT_NOEL });
      s += C.kid({ x: 150, y: 866, k: 1.1, hs: 'pig', hair: '#7a4a2e', c: '#ffd35a', c2: '#ff6b6b', pose: 'hold', face: .5 });
      s += C.kid({ x: 1100, y: 868, k: 1.08, hs: 'buns', c: '#ff9fc0', c2: '#ffffff', pose: 'down', face: -.5, flip: true });
      return s;
    },
    '1-6': function(){
      var s = sky() + C.sun(620, 160, 64) + C.cloud(240, 200, 1) + C.cloud(1000, 220, .9) + C.confetti(60, 120, 1120, 560, 80);
      var cs = ['#ff8a7a', '#ffd35a', '#5cc8b4', '#6aa8e8', '#ff9fc0', '#b9a3f0'];
      for (var i = 0; i < 6; i++) s += C.balloon(160 + i * 184, [380, 330, 400, 340, 390, 350][i], 1, cs[i]);
      s += ground() + C.flowers(80, 872, 1080);
      s += C.kid({ x: 260, y: 856, k: 1.36, hs: 'buns', c: '#ff8a7a', c2: '#ffd35a', pose: 'up', face: .3 });
      s += C.kid({ x: 500, y: 862, k: 1.42, hs: 'short', c: '#6aa8e8', c2: '#3f6fb5', dress: false, pose: 'up', face: .1 });
      s += C.kid({ x: 740, y: 856, k: 1.4, hs: 'pig', hair: '#7a4a2e', c: '#ffd35a', c2: '#ff9fc0', pose: 'up', face: -.1, flip: true });
      s += C.kid({ x: 980, y: 860, k: 1.36, hs: 'bob', c: '#5cc8b4', c2: '#ffffff', pose: 'wave', face: -.4, flip: true });
      return s;
    },
    'tot-nghiep': function(){
      var s = sky('#bfe9f7', .7) + C.sun(1070, 160, 56) + C.cloud(260, 180, 1) + C.confetti(80, 120, 1080, 420, 60);
      s += C.balloon(160, 420, 1.1, '#ffd35a') + C.balloon(1080, 420, 1.1, '#5cc8b4');
      s += C.dove(470, 300, 1.2) + C.dove(760, 260, 1, true);
      s += ground() + C.flowers(100, 872, 1040);
      s += C.kid({ x: 330, y: 856, k: 1.42, hs: 'buns', c: '#2e4a56', c2: '#ffd35a', pose: 'hold', face: .3, hat: C.gradCap(), inHand: C.scroll() });
      s += C.kid({ x: 540, y: 862, k: 1.45, hs: 'short', c: '#2e4a56', c2: '#ffd35a', pose: 'up', face: .1, hat: C.gradCap() });
      s += C.kid({ x: 750, y: 856, k: 1.42, hs: 'pig', hair: '#7a4a2e', c: '#2e4a56', c2: '#ffd35a', pose: 'wave', face: -.2, flip: true, hat: C.gradCap(), inHand: C.scroll() });
      s += C.kid({ x: 950, y: 862, k: 1.38, hs: 'bob', c: '#2e4a56', c2: '#ffd35a', pose: 'hold', face: -.4, flip: true, hat: C.gradCap(), inHand: C.scroll() });
      return s;
    },
    '8-3': function(){
      var s = C.wash(620, 400, 660, 420, '#ffe0ea', .7) + C.sun(1080, 160, 54) + C.cloud(260, 200, 1);
      for (var i = 0; i < 9; i++) s += C.heart(120 + i * 125, 180 + (i % 3) * 70, .9 + (i % 2) * .3, i % 2 ? '#ff9fc0' : '#ff7a8a');
      s += ground('#c7e9a8', '#a6d98a') + C.bush(140, 860, 1.2) + C.bush(1080, 860, 1.1) + C.flowers(120, 872, 1000, ['#ff7aa8', '#ff9fc0', '#ffd35a', '#b9a3f0']);
      s += C.teacher({ x: 520, y: 860, k: 1.5, pose: 'receive', c: '#ff9fc0', hair: '#4a3020' });
      s += C.kid({ x: 380, y: 864, k: 1.3, hs: 'buns', c: '#ffd35a', c2: '#ff8a7a', pose: 'give', face: .6, extra: C.bouquet(44, -100, 1.15, 10) });
      s += C.teacher({ x: 820, y: 860, k: 1.45, pose: 'open', c: '#5cc8b4', flip: true });
      s += C.kid({ x: 960, y: 866, k: 1.25, hs: 'short', c: '#6aa8e8', c2: '#3f6fb5', dress: false, pose: 'give', face: -.5, flip: true, inHand: C.heart(6, -6, .8) });
      return s;
    }
  };
  var SEED = { 'duong-lich': 13, tet: 3, 'van-hoa': 8, 'gio-to': 17, '30-4': 23, '2-9': 29, 'hop-ph': 31, 'khai-giang': 37, 'trung-thu': 41, '20-11': 21, 'giang-sinh': 5, '1-6': 43, 'tot-nghiep': 47, '8-3': 53 };
  /* w × h: khung hiển thị; cảnh luôn bám đáy, cắt bớt trời nếu khung thấp hơn 880 */
  function svg(k, w, h, o){
    C.seed(SEED[k] || 1);
    w = w || 1240; h = h || 880;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1240 880" width="' + w + '" height="' + h + '" preserveAspectRatio="xMidYMax slice" style="display:block"><defs>' + C.defs() + '</defs>' +
      (S[k] ? S[k](o || {}) : '') + '</svg>';
  }
  function paper(w, h){ return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" style="position:absolute;inset:0;pointer-events:none"><defs>' + C.defs() + '</defs>' + C.paper(w, h) + '</svg>'; }
  window.WCS = { svg: svg, paper: paper, KEYS: Object.keys(S) };
})();
