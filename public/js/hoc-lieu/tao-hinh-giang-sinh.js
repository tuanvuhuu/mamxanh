/* giang-sinh: thêm 10 mẫu tạo hình Giáng sinh (thư gửi ông già Noel, rối, đứng, mũ, tất, cây thông 3D, tô màu) */
(function(){
  var L = THD.lib, n = L.n, R = L.R, CAP = L.CAP, STAR = L.STAR, T = L.T,
      sticker = L.sticker, piece = L.piece, cutLine = L.cutLine, fold = L.fold, glue = L.glue, glueIn = L.glueIn,
      punch = L.punch, SC = L.SC, C = L.C;
  var X = {
    skin: '#fcd6ba', red: '#e23d35', redd: '#b9271f', fur: '#ffffff', grn: '#2e9d5a', grn2: '#5cc27e', grn3: '#9ad9a6',
    gold: '#f8c845', golk: '#c68a14', tan: '#d9a465', rd: '#b0703f', mz: '#f3dcb8', navy: '#34405c', snow: '#f4fbff',
    ice: '#e3f3fc', sky: '#bfe2f6', pink: '#f7a7b6', ck: '#f8a3a0', org: '#f58a2e', ging: '#c97b3d', teal: '#36b0ad',
    pur: '#8a6fd8', blue: '#4b9ee2', cream: '#fff4dd', dark: '#2b1a10', yel: '#ffd94d', rose: '#ffd3df'
  };

  /* ---------- công cụ riêng ---------- */
  /* đổi toạ độ một đường (chỉ lệnh viết hoa M L Q C H V A Z) sang vị trí ox, oy với tỉ lệ s */
  function TF(d, ox, oy, s){
    var tk = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g), out = [], i = 0, cmd = '';
    function px(v){ return n(ox + v * s); }
    function py(v){ return n(oy + v * s); }
    while (i < tk.length) {
      var t = tk[i];
      if (/[A-Za-z]/.test(t)) { cmd = t; out.push(t); i++; continue; }
      if (cmd === 'H') { out.push(px(+tk[i])); i++; }
      else if (cmd === 'V') { out.push(py(+tk[i])); i++; }
      else if (cmd === 'A') { out.push(n(+tk[i] * s), n(+tk[i + 1] * s), tk[i + 2], tk[i + 3], tk[i + 4], px(+tk[i + 5]), py(+tk[i + 6])); i += 7; }
      else { out.push(px(+tk[i]), py(+tk[i + 1])); i += 2; }
    }
    return out.join(' ');
  }
  /* elip tuyệt đối, xoay được */
  function EA(cx, cy, rx, ry, rot){
    ry = ry == null ? rx : ry; rot = rot || 0;
    var a = rot * Math.PI / 180, dx = rx * Math.cos(a), dy = rx * Math.sin(a);
    return 'M' + n(cx - dx) + ' ' + n(cy - dy) + 'A' + rx + ' ' + ry + ' ' + rot + ' 1 0 ' + n(cx + dx) + ' ' + n(cy + dy) + 'A' + rx + ' ' + ry + ' ' + rot + ' 1 0 ' + n(cx - dx) + ' ' + n(cy - dy) + 'Z';
  }
  function dot(x, y, r, col, k, o){ return k.p(EA(x, y, r), col, Object.assign({ w: 0.6 }, o || {})); }
  function hl(x, y, r){ return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="#fff"/>'; }
  function tx(k, col){ return k.c ? col : '#1d1d1d'; }
  function note(y, t){ return T(95, y, 3.4, t, { f: '#666', w: 500 }); }
  function snowflake(x, y, r, k, col, w){
    var d = '';
    for (var i = 0; i < 6; i++) {
      var a = i * 60 * Math.PI / 180, ex = x + r * Math.cos(a), ey = y + r * Math.sin(a);
      d += 'M' + n(x) + ' ' + n(y) + 'L' + n(ex) + ' ' + n(ey);
      var bx = x + r * 0.6 * Math.cos(a), by = y + r * 0.6 * Math.sin(a);
      [-1, 1].forEach(function(sg){ var b = a + sg * 0.75; d += 'M' + n(bx) + ' ' + n(by) + 'L' + n(bx + r * 0.32 * Math.cos(b)) + ' ' + n(by + r * 0.32 * Math.sin(b)); });
    }
    return k.s(d, w || 0.8, col || '#7fbfe6');
  }
  function sparkle(x, y, r, k, col){ return k.p('M' + x + ' ' + (y - r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + 'Z', col || X.gold, { w: 0.5 }); }

  /* ---------- nhân vật: vẽ trong hệ toạ độ riêng (đầu ở 0,0; cao khoảng -46…40) ----------
     b: mảng thân (viền cắt), u: nhóm hợp nhất, p: chi tiết có tô, s: nét, h: chấm sáng mắt, ck: má hồng */
  function eyes(x, y, rx, ry){ return [{ p: EA(-x, y, rx, ry), f: X.dark, keep: 1 }, { p: EA(x, y, rx, ry), f: X.dark, keep: 1 }, { h: [-x + rx * 0.35, y - ry * 0.4, rx * 0.42] }, { h: [x + rx * 0.35, y - ry * 0.4, rx * 0.42] }]; }
  function cheeks(x, y, rx, ry){ return [{ ck: EA(-x, y, rx, ry) }, { ck: EA(x, y, rx, ry) }]; }
  var CH = {};
  CH.santa = function(){
    return [
      { b: 'M-25 40Q-27 20 -13 17H13Q27 20 25 40Z', f: X.red },
      { b: 'M-20 -17C-19 -36 -6 -47 10 -46C21 -45 28 -39 30 -31L21 -32C21 -27 21 -22 20 -17Z', f: X.red },
      { b: EA(30, -30, 6.5), f: X.fur },
      { b: EA(-17.5, 0, 4, 5), f: X.skin }, { b: EA(17.5, 0, 4, 5), f: X.skin },
      { b: EA(0, -1, 18, 17), f: X.skin },
      { b: 'M-22 -4Q-29 8 -22 17Q-20 27 -10 28Q-4 35 4 32Q12 34 15 26Q26 25 23 15Q29 6 22 -4Q14 8 0 8Q-14 8 -22 -4Z', f: X.fur },
      { b: R(-24, -24, 48, 10, 5), f: X.fur },
      { p: R(-25, 35, 50, 5, 2.5), f: X.fur },
      { s: 'M-13 18Q-11 21.5 -7.5 20.5M7.5 20.5Q11 21.5 13 18M-2 25Q0 27 2 25', w: 0.7, c: '#b9c3d6' }
    ].concat(eyes(7, -6, 2.2, 2.8), cheeks(12.5, 1, 3.6, 2.3), [
      { p: 'M0 4Q-5 0.5 -11 3Q-13.5 7 -9 8.5Q-4 9 0 6Q4 9 9 8.5Q13.5 7 11 3Q5 0.5 0 4Z', f: X.fur },
      { p: EA(0, 1.6, 3.4, 2.8), f: '#f08a7a' }, { h: [-1.2, 0.6, 0.9] },
      { p: 'M-3 10.5Q0 14.5 3 10.5Z', f: '#c0392b' }
    ]);
  };
  CH.reindeer = function(){
    return [
      { u: [CAP(-8, -14, -16, -40, 5.5), CAP(-14, -32, -25, -37, 4.5), CAP(-12, -24, -23, -25, 4.5)], f: X.tan },
      { u: [CAP(8, -14, 16, -40, 5.5), CAP(14, -32, 25, -37, 4.5), CAP(12, -24, 23, -25, 4.5)], f: X.tan },
      { b: EA(-20, -7, 9.5, 4.8, 25), f: X.rd }, { b: EA(20, -7, 9.5, 4.8, -25), f: X.rd },
      { b: 'M-21 40Q-23 22 -11 16H11Q23 22 21 40Z', f: X.rd },
      { b: EA(0, 0, 17, 18), f: X.rd },
      { p: EA(-21, -7.5, 5.5, 2.2, 25), f: X.mz, ns: 1 }, { p: EA(21, -7.5, 5.5, 2.2, -25), f: X.mz, ns: 1 },
      { p: 'M-11 40Q-12 28 0 26Q12 28 11 40Z', f: X.mz, ns: 1 },
      { p: EA(0, 10, 11, 8), f: X.mz, ns: 1 }
    ].concat(eyes(7, -4, 2.2, 2.8), cheeks(12.5, 5, 3.4, 2.2), [
      { p: EA(0, 4.5, 5.6, 4.6), f: X.red }, { h: [-1.8, 3, 1.4] },
      { s: 'M-4 12.5Q0 16 4 12.5', w: 1.1, c: '#4a2a14' },
      { p: R(-13, 15, 26, 5, 2.5), f: X.grn },
      { p: EA(0, 21.5, 3.4), f: X.gold }, { s: 'M-1.6 22.5H1.6', w: 0.7 }
    ]);
  };
  CH.snowman = function(){
    return [
      { u: [CAP(-17, 14, -32, 3, 2.8), CAP(-27, 6.5, -29, -3, 2.3)], f: X.rd },
      { u: [CAP(17, 14, 32, 3, 2.8), CAP(27, 6.5, 29, -3, 2.3)], f: X.rd },
      { b: EA(0, 21, 21, 19), f: X.snow },
      { b: EA(0, -8, 15, 14), f: X.snow },
      { b: R(-10, -40, 20, 19, 2.5), f: X.navy },
      { b: R(-15, -23, 30, 5, 2.5), f: X.navy },
      { p: R(-10, -27, 20, 4, 0), f: X.red },
      { p: 'M5 -29Q8 -34 12 -32Q9 -28 5 -29Z', f: X.grn2 }, { p: 'M5 -29Q2 -34 -2 -33Q1 -28 5 -29Z', f: X.grn2 },
      { p: EA(5, -29, 2), f: X.red }
    ].concat(eyes(5, -10, 1.8, 2.3), cheeks(10, -4, 3, 2), [
      { p: 'M0 -7Q6 -6.8 12 -4.5Q6 -3.2 0 -4Z', f: X.org },
      { s: 'M-5 -0.5Q0 3 5 -0.5', w: 1.1, c: X.dark },
      { p: R(-14, 3, 28, 6, 3), f: X.red },
      { p: R(4.5, 5, 6.5, 15, 2), f: X.red },
      { s: 'M-6 3.3V8.7M1 3.3V8.7M4.8 13H10.7', w: 0.9, c: '#fff' },
      { p: EA(0, 16, 1.8), f: X.dark, keep: 1 }, { p: EA(0, 24, 1.8), f: X.dark, keep: 1 }, { p: EA(0, 32, 1.8), f: X.dark, keep: 1 }
    ]);
  };
  CH.penguin = function(){
    return [
      { b: EA(-20, 13, 5, 12, 22), f: X.navy }, { b: EA(20, 13, 5, 12, -22), f: X.navy },
      { b: EA(-8, 37, 7, 3.5), f: X.org }, { b: EA(8, 37, 7, 3.5), f: X.org },
      { b: EA(0, 8, 21, 30), f: X.navy },
      { b: 'M-15 -14Q-16 -31 0 -32Q16 -31 15 -14Z', f: X.teal },
      { b: EA(0, -33, 5), f: X.fur },
      { b: R(-17, -17, 34, 6, 3), f: X.fur },
      { s: 'M-8 -18Q-7 -25 -4 -29M0 -18V-31M8 -18Q7 -25 4 -29', w: 0.8, c: '#1f7d7a' },
      { p: EA(0, 15, 14, 21), f: X.fur, ns: 1 },
      { p: 'M0 -5Q-5 -12 -10 -11Q-16 -9 -15 -1Q-13 8 0 9Q13 8 15 -1Q16 -9 10 -11Q5 -12 0 -5Z', f: X.fur, ns: 1 }
    ].concat(eyes(6, -2, 2, 2.6), cheeks(10.5, 4, 3, 1.9), [
      { p: 'M-4 2.5Q0 0.5 4 2.5Q0 7.5 -4 2.5Z', f: X.org },
      { p: R(-16, 8, 32, 5.5, 2.7), f: X.red },
      { p: R(5, 10, 6, 12, 2), f: X.red },
      { s: 'M-9 8.3V13.2M-2 8.3V13.2M5.3 15.5H10.7', w: 0.9, c: '#fff' }
    ]);
  };
  CH.ginger = function(){
    return [
      { u: [EA(0, -20, 15, 14), R(-12, -10, 24, 30, 9), CAP(-9, -3, -26, 6, 11), CAP(9, -3, 26, 6, 11), CAP(-6, 15, -12, 35, 12), CAP(6, 15, 12, 35, 12)], f: X.ging },
      { s: 'M-24.5 -0.5Q-20.5 1.5 -23 4.5Q-19.5 6.5 -20 10M24.5 -0.5Q20.5 1.5 23 4.5Q19.5 6.5 20 10M-17 31Q-14.5 28.5 -12 31Q-9.5 33.5 -7 31M17 31Q14.5 28.5 12 31Q9.5 33.5 7 31', w: 1.1, c: '#fff' },
      { s: 'M-10 -28Q-5 -32 0 -28Q5 -32 10 -28', w: 1.1, c: '#fff' }
    ].concat(eyes(5, -21, 1.9, 2.4), cheeks(9.5, -16, 2.8, 1.8), [
      { s: 'M-4.5 -15Q0 -11.5 4.5 -15', w: 1.2, c: '#5a2d14' },
      { p: 'M0 -6L-6.5 -9.5V-2.5Z', f: X.red }, { p: 'M0 -6L6.5 -9.5V-2.5Z', f: X.red }, { p: EA(0, -6, 1.8), f: X.redd },
      { p: EA(0, 2, 2.6), f: X.grn2 }, { p: EA(0, 10, 2.6), f: X.red }
    ]);
  };
  CH.bear = function(){
    var bw = '#f2f7fc';
    return [
      { b: EA(-17, -8, 5.5), f: bw }, { b: EA(17, -8, 5.5), f: bw },
      { b: 'M-20 40Q-22 20 -11 15H11Q22 20 20 40Z', f: bw },
      { b: EA(0, 0, 18, 16), f: bw },
      { b: 'M-15 -12C-14 -27 -2 -36 12 -34C20 -33 25 -28 26 -22L18 -23C17 -19 16 -15 15 -12Z', f: X.red },
      { b: EA(26, -21, 5), f: X.fur },
      { b: R(-18, -19, 36, 7.5, 3.7), f: X.fur },
      { p: EA(-17.5, -6.5, 2.6), f: X.pink, ns: 1 }, { p: EA(17.5, -6.5, 2.6), f: X.pink, ns: 1 },
      { p: 'M-10 40Q-11 28 0 26Q11 28 10 40Z', f: X.cream, ns: 1 },
      { p: EA(0, 6, 8.5, 6), f: X.cream }
    ].concat(eyes(7, -3, 2, 2.5), cheeks(12, 4, 3.2, 2), [
      { p: EA(0, 3.2, 3.6, 2.6), f: X.dark, keep: 1 }, { h: [-1.2, 2.4, 0.8] },
      { s: 'M0 5.6V8M-3.5 8.3Q-1.7 10.5 0 8M0 8Q1.7 10.5 3.5 8.3', w: 0.9, c: X.dark },
      { p: R(-14, 13, 28, 6, 3), f: X.grn },
      { p: R(-11, 15, 6, 13, 2), f: X.grn },
      { s: 'M-6 13.3V18.7M1 13.3V18.7M-10.7 23H-5.3', w: 0.9, c: '#fff' }
    ]);
  };
  CH.elf = function(){
    return [
      { b: 'M-15 -4L-27 -13Q-25 2 -14 4Z', f: X.skin }, { b: 'M15 -4L27 -13Q25 2 14 4Z', f: X.skin },
      { b: 'M-19 40Q-21 22 -10 16H10Q21 22 19 40Z', f: X.grn },
      { b: 'M-15 -15Q-9 -32 3 -43Q7 -46 8.5 -42Q9 -30 15 -15Z', f: X.grn },
      { b: EA(6, -44, 3.8), f: X.gold },
      { b: EA(0, 0, 15, 16), f: X.skin },
      { b: R(-17.5, -18, 35, 7, 3.5), f: X.red },
      { p: 'M-14 -11Q-11 -6 -8 -11Q-5 -6 -2 -11Q1 -6 4 -11Q7 -6 10 -11Q12.5 -7 14 -11Z', f: '#a4652f', w: 0.7 },
      { s: 'M-22 -6L-16 -2M22 -6L16 -2', w: 0.7, c: '#e3a885' },
      { p: 'M-14 15L-10 22L-5 16L0 23L5 16L10 22L14 15Z', f: X.red },
      { p: R(-19.6, 30, 39.2, 5, 0), f: X.dark },
      { p: R(-4, 28.5, 8, 8, 1.2), f: X.gold }, { p: R(-2, 30.5, 4, 4, 0.6), f: X.dark, keep: 1 }
    ].concat(eyes(5.5, -2, 2, 2.6), cheeks(10, 4, 3, 2), [
      { p: EA(0, 2.5, 2, 1.6), f: '#f19a80' },
      { p: 'M-4 7Q0 12.5 4 7Z', f: '#c0392b' }
    ]);
  };
  CH.angel = function(){
    var hair = '#f7c443';
    return [
      { b: 'M-8 18Q-30 2 -31 20Q-31 36 -10 30Z', f: X.ice }, { b: 'M8 18Q30 2 31 20Q31 36 10 30Z', f: X.ice },
      { b: EA(0, -26, 11, 3.6), f: X.gold },
      { b: 'M-8 13L-20 40H20L8 13Z', f: X.rose },
      { b: EA(-11, 24, 3.4), f: X.skin }, { b: EA(11, 24, 3.4), f: X.skin },
      { b: EA(-15, 2, 5.5, 9), f: hair }, { b: EA(15, 2, 5.5, 9), f: hair },
      { b: EA(0, -2, 15.5, 15), f: hair },
      { b: EA(0, 1, 12.5, 12.5), f: X.skin },
      { s: 'M-7 -26H7', w: 0.8, c: X.golk },
      { p: 'M-13 -1Q-12 -13 0 -13.5Q12 -13 13 -1Q8 -7 3 -6Q-5 -6 -13 -1Z', f: hair },
      { s: 'M-22 14Q-25 20 -22 26M22 14Q25 20 22 26', w: 0.7, c: '#9cc7e6' },
      { p: R(-9, 34, 18, 3.5, 1.7), f: X.gold },
      { p: STAR(0, 22, 4, 0, 0.45), f: X.gold }
    ].concat(eyes(5, 1, 1.8, 2.3), cheeks(8.5, 6, 2.6, 1.7), [
      { s: 'M-3 7.5Q0 10.5 3 7.5', w: 1.1, c: '#b5523f' }
    ]);
  };

  /* vẽ nhân vật tại cx, cy, tỉ lệ s; st = có viền cắt */
  function ch(name, cx, cy, s, k, st, pre){
    var ops = CH[name](), out = '', parts = (pre || []).slice();
    function sw(w){ return n(w * (0.55 + 0.45 * s)); }
    function tf(d){ return TF(d, cx, cy, s); }
    ops.forEach(function(o){ if (o.b || o.u) parts.push(o); });
    if (st) out += sticker(parts.map(function(o){ return o.d ? o : o.u ? { u: o.u.map(tf), fill: o.f } : { d: tf(o.b), fill: o.f }; }), k);
    else parts.forEach(function(o){
      if (o.u) {
        var ds = o.u.map(tf), sc = k.c ? k.k : '#1d1d1d';
        ds.forEach(function(d){ out += '<path d="' + d + '" fill="none" stroke="' + sc + '" stroke-width="' + n(2 * k.w) + '" stroke-linejoin="round"/>'; });
        ds.forEach(function(d){ out += '<path d="' + d + '" fill="' + k.f(o.f) + '"/>'; });
      } else out += k.p(tf(o.b), o.f, { w: k.w });
    });
    ops.forEach(function(o){
      if (o.p) out += k.p(tf(o.p), o.f, { w: sw(o.w || 0.8), ns: o.ns && k.c, keep: o.keep });
      else if (o.s) out += k.s(tf(o.s), sw(o.w || 0.8), o.c);
      else if (o.h) out += hl(cx + o.h[0] * s, cy + o.h[1] * s, o.h[2] * s);
      else if (o.ck) out += k.p(tf(o.ck), X.ck, { ns: k.c, w: sw(0.6) });
    });
    return out;
  }

  /* ---------- đồ chơi (thư chọn quà), vẽ quanh 0,0 trong khung khoảng 40 x 30 ---------- */
  CH.teddy = function(){
    var b = '#c98a52';
    return [
      { b: EA(-8, -11, 4.2), f: b }, { b: EA(8, -11, 4.2), f: b },
      { b: EA(-10, 7, 3.6, 4.6, 25), f: b }, { b: EA(10, 7, 3.6, 4.6, -25), f: b },
      { b: EA(-6, 15, 4.2, 3.2), f: b }, { b: EA(6, 15, 4.2, 3.2), f: b },
      { b: EA(0, 9, 9, 7.5), f: b },
      { b: EA(0, -3, 10.5, 9.5), f: b },
      { p: EA(-8, -11, 2.2), f: X.mz, ns: 1 }, { p: EA(8, -11, 2.2), f: X.mz, ns: 1 },
      { p: EA(0, 10, 5, 4.2), f: X.mz, ns: 1 },
      { p: EA(0, 0, 4.8, 3.5), f: X.mz }, { p: EA(0, -1.2, 1.7, 1.2), f: X.dark, keep: 1 },
      { s: 'M0 0V1.6M-1.8 2Q0 3.4 1.8 2', w: 0.6, c: X.dark },
      { p: 'M0 4.5L-4.5 2.5V7Z', f: X.red, w: 0.6 }, { p: 'M0 4.5L4.5 2.5V7Z', f: X.red, w: 0.6 }
    ].concat(eyes(4.2, -4.5, 1.3, 1.6), cheeks(7, -1, 2, 1.3));
  };
  CH.doll = function(){
    var h = '#8a4f2a';
    return [
      { b: EA(-10, -1, 3.4, 6), f: h }, { b: EA(10, -1, 3.4, 6), f: h },
      { b: CAP(-3, 13, -3.5, 17, 2.8), f: X.skin }, { b: CAP(3, 13, 3.5, 17, 2.8), f: X.skin },
      { b: CAP(-5, 6, -9.5, 11, 2.6), f: X.skin }, { b: CAP(5, 6, 9.5, 11, 2.6), f: X.skin },
      { b: 'M-4.5 4L-10.5 15Q0 17 10.5 15L4.5 4Z', f: X.pur },
      { b: EA(0, -4, 9, 8.6), f: h },
      { b: EA(0, -2.5, 7, 7), f: X.skin },
      { p: 'M-7 -3Q-6 -9.5 0 -9.6Q6 -9.5 7 -3Q3 -6.5 0 -6Q-3 -6.5 -7 -3Z', f: h },
      { p: 'M7 -11L11 -14V-8Z', f: X.red, w: 0.6 }, { p: 'M7 -11L3 -14V-8Z', f: X.red, w: 0.6 }, { p: EA(7, -11, 1.3), f: X.redd, w: 0.5 },
      { p: 'M-2.5 4.2L0 7L2.5 4.2Z', f: X.fur, w: 0.5 },
      { s: 'M-2 0.8Q0 2.6 2 0.8', w: 0.7, c: '#b5523f' },
      { s: 'M-7 13Q0 14.6 7 13', w: 0.6, c: '#fff' }
    ].concat(eyes(2.8, -2.5, 1.1, 1.4), cheeks(4.8, 0, 1.6, 1));
  };
  CH.car = function(){
    return [
      { b: 'M-19 6V0Q-19 -3 -15 -3.5L-9 -11Q-8 -12.5 -6 -12.5H6Q8.5 -12.5 10 -10.5L14 -3.5Q20 -3 20 1V6Q20 8 18 8H-17Q-19 8 -19 6Z', f: X.red },
      { p: 'M-8 -10.2H-1V-4H-12.5Z', f: X.sky, w: 0.6 }, { p: 'M1 -10.2H6.5Q7.5 -10.2 8 -9.3L11 -4H1Z', f: X.sky, w: 0.6 },
      { s: 'M0 -3.5V6M2.5 0H5', w: 0.6 },
      { p: EA(17.2, 0.5, 1.6), f: X.yel, w: 0.5 },
      { p: EA(-10, 8, 5), f: X.navy }, { p: EA(10, 8, 5), f: X.navy },
      { p: EA(-10, 8, 2), f: '#d6dbe4', w: 0.5 }, { p: EA(10, 8, 2), f: '#d6dbe4', w: 0.5 }
    ];
  };
  CH.ball = function(){
    return [
      { b: EA(0, 0, 13.5), f: X.blue },
      { p: 'M0 -13.5Q-18 0 0 13.5Q18 0 0 -13.5Z', f: X.yel, w: 0.6 },
      { p: 'M0 -13.5Q-7 0 0 13.5Q7 0 0 -13.5Z', f: X.red, w: 0.6 },
      { p: EA(0, -12, 3.2, 1.6), f: X.fur, w: 0.6 },
      { s: 'M-10.5 -3Q-10 -7.5 -6.5 -10', w: 1.3, c: '#fff' }
    ];
  };
  CH.book = function(){
    return [
      { b: 'M0 -5Q-9 -9.5 -20 -7.5V11.5Q-9 9.5 0 13.5Q9 9.5 20 11.5V-7.5Q9 -9.5 0 -5Z', f: X.blue },
      { p: 'M0 -7Q-8 -11 -18 -9.5V9Q-8 7.5 0 11Z', f: X.fur, w: 0.6 },
      { p: 'M0 -7Q8 -11 18 -9.5V9Q8 7.5 0 11Z', f: X.fur, w: 0.6 },
      { s: 'M-15 -4Q-9 -5.5 -4 -3.5M-15 0Q-9 -1.5 -4 0.5M-15 4Q-9 2.5 -4 4.5', w: 0.6, c: '#9bb0c9' },
      { p: STAR(9.5, -1, 5, 0, 0.46), f: X.gold, w: 0.6 },
      { s: 'M5 6Q9.5 4.5 14 5.5', w: 0.6, c: '#9bb0c9' }
    ];
  };
  CH.crayons = function(){
    var o = [], cols = [X.red, X.org, X.yel, X.grn2, X.blue];
    cols.forEach(function(c, i){
      var x = -10 + i * 5, top = -12 + (i % 2) * 3;
      o.push({ b: 'M' + (x - 2.2) + ' ' + top + 'L' + x + ' ' + (top - 5) + 'L' + (x + 2.2) + ' ' + top + 'V0H' + (x - 2.2) + 'Z', f: c });
    });
    o.push({ b: R(-14, -1, 28, 16, 2), f: X.grn });
    o.push({ p: R(-14, 3.5, 28, 6.5, 0), f: X.yel, w: 0.6 });
    o.push({ p: STAR(0, 6.8, 2.6, 0, 0.45), f: X.red, w: 0.5 });
    return o;
  };
  CH.xylo = function(){
    var o = [{ b: CAP(-19, -5, 15, -8, 2.6), f: X.rd }, { b: CAP(-19, 7, 15, 4, 2.6), f: X.rd }],
        cols = [X.red, X.org, X.yel, X.grn2, X.blue, X.pur];
    cols.forEach(function(c, i){ var x = -16 + i * 5.6, h = 22 - i * 1.8; o.push({ b: R(x - 2.3, -0.5 - h / 2 - i * 0.3, 4.6, h, 1.2), f: c }); });
    o.push({ b: CAP(6, -12, 17, -3, 1.6), f: X.tan }, { b: EA(4.5, -13.5, 2.6), f: X.red });
    cols.forEach(function(c, i){ var x = -16 + i * 5.6; o.push({ p: EA(x, -5.2 - i * 0.3 - (22 - i * 1.8) / 2 + 13, 0.8), f: '#fff', ns: 1 }); });
    return o;
  };
  CH.bike = function(){
    return [
      { p: EA(-11, 6, 7.5), f: X.navy }, { p: EA(11, 6, 7.5), f: X.navy },
      { p: EA(-11, 6, 5), f: '#fff', keep: 1, w: 0.6 }, { p: EA(11, 6, 5), f: '#fff', keep: 1, w: 0.6 },
      { s: 'M-11 6L-3 -4H8L11 6M-3 -4L0 6L8 -4M0 6H-11', w: 2.6, c: k0 },
      { s: 'M-11 6L-3 -4H8L11 6M-3 -4L0 6L8 -4M0 6H-11', w: 1.5, c: X.red },
      { s: 'M8 -4L6.5 -9.5H11', w: 1.3, c: X.dark },
      { p: R(-8, -8.6, 7, 2.8, 1.4), f: X.dark, keep: 1 },
      { p: EA(-11, 6, 1.3), f: X.dark, keep: 1 }, { p: EA(11, 6, 1.3), f: X.dark, keep: 1 }
    ];
  };
  var k0 = '#3a2417';
  CH.dino = function(){
    var g = '#6cc072';
    return [
      { b: 'M-12 -6L-9 -11L-6 -6.5L-3 -12L0 -6.5L2 -12.5L4 -7Z', f: X.org },
      { u: [EA(-3, 4, 13, 9), CAP(5, 0, 9, -8, 8), EA(11, -10, 7.5, 5.8), 'M-14 0Q-24 1 -27 -5Q-23 9 -11 9Z', R(-11, 8, 5.5, 8, 2), R(2, 8, 5.5, 8, 2)], f: g },
      { p: 'M-12 10Q-3 13 6 9Q2 4 -4 4Q-10 5 -12 10Z', f: '#d9f2b8', ns: 1 },
      { p: EA(12.5, -12, 1.4, 1.8), f: X.dark, keep: 1 }, { h: [13, -12.8, 0.6] },
      { s: 'M13.5 -7.5Q16 -6.5 18 -8.5', w: 0.8, c: X.dark },
      { ck: EA(9, -7.5, 1.8, 1.1) },
      { p: EA(-6, 0, 1.6), f: '#4fa356', ns: 1 }, { p: EA(0, 3, 1.3), f: '#4fa356', ns: 1 }
    ];
  };

  /* ---------- đồ trang trí dùng chung ---------- */
  var HOLLY = 'M0 0Q2.5 -3.5 4.5 -2.6Q5.5 -5.6 8.5 -4.4Q10 -6.6 12.5 -4Q15 -2.5 16 0Q15 2.5 12.5 4Q10 6.6 8.5 4.4Q5.5 5.6 4.5 2.6Q2.5 3.5 0 0Z';
  function holly(x, y, s, rot, k){
    var o = '';
    [-28, 28, 180].forEach(function(r, i){
      if (i === 2 && s < 0) return;
      var t = 'translate(' + x + ' ' + y + ') rotate(' + (rot + r) + ') scale(' + Math.abs(s) + ')';
      o += '<path d="' + HOLLY + '" transform="' + t + '" fill="' + k.f(i ? X.grn2 : X.grn) + '" stroke="' + (k.c ? k.k : '#1d1d1d') + '" stroke-width="' + n(0.75 / Math.abs(s)) + '" stroke-linejoin="round"/>';
      o += '<path d="M1.5 0H13.5" transform="' + t + '" fill="none" stroke="' + (k.c ? '#1d6b3c' : '#1d1d1d') + '" stroke-width="' + n(0.5 / Math.abs(s)) + '" stroke-linecap="round"/>';
    });
    var a = (rot + 90) * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), as = Math.abs(s);
    o += dot(x - 2.6 * as, y + 0.4 * as, 2.4 * as, X.red, k) + dot(x + 2.6 * as, y + 0.4 * as, 2.4 * as, X.red, k) + dot(x, y - 2.2 * as, 2.4 * as, X.red, k);
    void ux; void uy;
    return o;
  }
  function giftBox(x, y, w, h, col, rib, k){
    var o = '', bx = x + w / 2;
    o += k.p(EA(bx - w * 0.17, y + h * 0.07, w * 0.17, h * 0.1, -18), rib, { w: 0.7 }) + k.p(EA(bx + w * 0.17, y + h * 0.07, w * 0.17, h * 0.1, 18), rib, { w: 0.7 });
    o += k.p(R(x, y + h * 0.3, w, h * 0.7, 1.2), col, { w: 0.85 });
    o += k.p(R(x - w * 0.06, y + h * 0.14, w * 1.12, h * 0.2, 1.2), col, { w: 0.85 });
    o += k.p(R(bx - w * 0.09, y + h * 0.14, w * 0.18, h * 0.86, 0), rib, { w: 0.7 });
    o += k.p(EA(bx, y + h * 0.12, w * 0.08, h * 0.07), rib, { w: 0.7 });
    return o;
  }
  /* gậy kẹo: d là đường trục */
  function cane(d, k, w){
    w = w || 3.6;
    var sc = k.c ? k.k : '#1d1d1d';
    return '<path d="' + d + '" fill="none" stroke="' + sc + '" stroke-width="' + n(w + 1.3) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="' + w + '" stroke-linecap="round"/>' +
      '<path d="' + d + '" fill="none" stroke="' + (k.c ? X.red : '#1d1d1d') + '" stroke-width="' + w + '" stroke-dasharray="' + (k.c ? '2.2 2.2' : '0.35 2.4') + '"/>';
  }
  /* dây đèn nháy */
  function lights(x0, x1, y, amp, nb, k){
    var d = 'M' + x0 + ' ' + y, o = '', cols = [X.red, X.gold, X.blue, X.grn2, X.pink], step = (x1 - x0) / nb;
    for (var i = 0; i < nb; i++) d += 'Q' + n(x0 + (i + 0.5) * step) + ' ' + n(y + amp) + ' ' + n(x0 + (i + 1) * step) + ' ' + y;
    o += k.s(d, 0.9, '#2f6b45');
    for (var j = 0; j < nb; j++) {
      var bx = n(x0 + (j + 0.5) * step), by = n(y + amp / 2), rot = (j % 2 ? 1 : -1) * 8;
      var t = 'rotate(' + rot + ' ' + bx + ' ' + by + ')';
      o += '<g transform="' + t + '">' + k.p(R(bx - 1.6, by - 0.4, 3.2, 3, 0.6), '#6f7a86', { w: 0.6 }) + k.p('M' + bx + ' ' + n(by + 10) + 'Q' + n(bx - 3.6) + ' ' + n(by + 7) + ' ' + n(bx - 2.4) + ' ' + n(by + 3.6) + 'Q' + bx + ' ' + n(by + 1.8) + ' ' + n(bx + 2.4) + ' ' + n(by + 3.6) + 'Q' + n(bx + 3.6) + ' ' + n(by + 7) + ' ' + bx + ' ' + n(by + 10) + 'Z', cols[j % cols.length], { w: 0.7 }) + '<ellipse cx="' + n(bx - 1) + '" cy="' + n(by + 5) + '" rx=".7" ry="1.3" fill="#fff" opacity=".85"/></g>';
    }
    return o;
  }
  /* dòng kẻ to để viết */
  function wline(x0, x1, y){
    return '<path d="M' + x0 + ' ' + n(y - 6.5) + 'H' + x1 + '" stroke="#cfcfcf" stroke-width=".4" stroke-dasharray="1.4 1.2"/><path d="M' + x0 + ' ' + y + 'H' + x1 + '" stroke="#8f8f8f" stroke-width=".55"/>';
  }
  function bullet(x, y, k, col){ return k.p(STAR(x, y, 2.6, 0, 0.46), col || X.gold, { w: 0.55 }); }
  function hollow(x, y, s, t, k, col, ls){
    return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" font-family="Be Vietnam Pro, Arial, sans-serif" font-weight="800" text-anchor="middle"' + (ls ? ' letter-spacing="' + ls + '"' : '') +
      ' fill="' + (k.c ? col : '#fff') + '" stroke="' + (k.c ? '#fff' : '#1d1d1d') + '" stroke-width="' + (k.c ? 1.1 : 0.75) + '" paint-order="stroke" stroke-linejoin="round">' + t + '</text>' +
      (k.c ? '<text x="' + x + '" y="' + y + '" font-size="' + s + '" font-family="Be Vietnam Pro, Arial, sans-serif" font-weight="800" text-anchor="middle"' + (ls ? ' letter-spacing="' + ls + '"' : '') + ' fill="none" stroke="' + k.k + '" stroke-width=".35">' + t + '</text>' : '');
  }

  /* ---------- 1. THƯ GỬI ÔNG GIÀ NOEL: VIẾT ---------- */
  function letterWrite(k){
    var s = '', sc = k.c ? k.k : '#1d1d1d';
    var band = R(7, 3, 176, 227, 7);
    s += '<path d="' + band + '" fill="' + k.f('#fffaf0') + '" stroke="' + sc + '" stroke-width="7.6" stroke-linejoin="round"/>';
    s += '<path d="' + band + '" fill="none" stroke="#fff" stroke-width="6.1" stroke-linejoin="round"/>';
    s += '<path d="' + band + '" fill="none" stroke="' + (k.c ? X.red : '#1d1d1d') + '" stroke-width="6.1" stroke-dasharray="' + (k.c ? '4 4' : '0.4 3.6') + '"/>';
    s += '<path d="' + R(10.6, 6.6, 168.8, 219.8, 4) + '" fill="none" stroke="' + sc + '" stroke-width=".6"/>';
    /* đầu thư */
    s += ch('santa', 36, 53, 0.66, k) + ch('reindeer', 155, 53, 0.62, k);
    s += T(95, 25, 5.4, 'Thư gửi', { f: tx(k, X.grn), w: 800 });
    s += hollow(95, 41, 11, 'Ông già Noel', k, X.red);
    s += snowflake(66, 22, 4, k) + snowflake(124, 22, 4, k) + sparkle(60, 46, 2.4, k) + sparkle(131, 47, 2.4, k);
    s += lights(16, 174, 76, 7, 12, k);
    /* các dòng viết */
    var lab = function(yy, t, x1, col){ return bullet(19, yy - 2.6, k, col) + T(24, yy - 0.6, 5, t, { a: 'start', f: tx(k, col === X.gold ? X.redd : X.grn), w: 800 }) + wline(x1, 172, yy); };
    s += lab(103, 'Con tên là:', 56, X.gold);
    s += lab(122, 'Năm nay con đã ngoan:', 86, X.grn2) + wline(19, 172, 139);
    s += lab(158, 'Con mong ước:', 63, X.gold) + wline(19, 172, 175) + wline(19, 172, 192);
    /* cuối thư */
    s += T(19, 218, 5.6, 'Con cảm ơn ông!', { a: 'start', f: tx(k, X.red), w: 800 });
    s += k.p('M76 213.5Q76 210.5 79 210.5Q81 210.5 81.5 212.5Q82 210.5 84 210.5Q87 210.5 87 213.5Q87 217 81.5 220.5Q76 217 76 213.5Z', X.pink, { w: 0.7 });
    s += giftBox(126, 205, 16, 18, X.grn2, X.red, k) + giftBox(144, 199, 18, 24, X.red, X.gold, k) + giftBox(163, 209, 11, 14, X.blue, X.yel, k);
    s += holly(108, 216, -0.85, -90, k);
    return s;
  }

  /* ---------- 2. THƯ GỬI ÔNG GIÀ NOEL: TÍCH CHỌN QUÀ ---------- */
  function letterPick(k, en){
    var s = '', sc = k.c ? k.k : '#1d1d1d';
    s += k.p(R(5, 3, 180, 228, 7), '#f2faf4', { w: 2.4, sc: X.grn });
    if (!k.c) s += '<path d="' + R(5, 3, 180, 228, 7) + '" fill="none" stroke="#1d1d1d" stroke-width="1.6"/>';
    s += '<path d="' + R(9, 7, 172, 220, 5) + '" fill="none" stroke="' + (k.c ? X.red : '#555') + '" stroke-width=".7" stroke-dasharray="2.2 1.6"/>';
    s += holly(13, 11, 0.85, 45, k) + holly(177, 11, 0.85, 135, k) + holly(13, 223, 0.85, -45, k) + holly(177, 223, 0.85, -135, k);
    s += ch('santa', 39, 27, 0.45, k);
    var tt = en ? 'Dear Santa!' : 'Ông già Noel ơi!', st = en ? 'I would love this present:' : 'Con mong có món quà này:';
    s += window.thuChu ? thuChu('P', tt, 104, 24, 12.5, k, { a: 'middle', mw: 92, f: X.red }) : hollow(103, 22, 9, tt, k, X.red);
    s += window.thuChu ? thuChu('D', st, 104, 34.5, 7, k, { a: 'middle', f: X.grn, solid: true, hw: 0.9 }) : T(103, 33, 5, st, { f: tx(k, X.grn), w: 800 });
    s += T(103, 40, 3.5, en ? 'I put a tick next to the present I like best.' : 'Con tích vào ô trước món quà con thích nhất.', { f: '#777', w: 600 });
    s += sparkle(160, 15, 2.4, k) + sparkle(46, 9, 2, k) + snowflake(170, 34, 3.4, k);
    var items = [['teddy', 'Gấu bông', 0.98], ['doll', 'Búp bê'], ['car', 'Ô tô'], ['ball', 'Quả bóng'], ['book', 'Sách'], ['crayons', 'Bộ màu'], ['xylo', 'Đàn'], ['bike', 'Xe đạp'], ['dino', 'Khủng long', 0.9]];
    if (en) ['Teddy bear', 'Doll', 'Car', 'Ball', 'Book', 'Crayons', 'Xylophone', 'Bike', 'Dinosaur'].forEach(function(w, i){ items[i][1] = w; });
    var bg = ['#fff0ee', '#eef7ff', '#fff7dc'], bc = [X.red, X.blue, X.golk];
    items.forEach(function(it, i){
      var cx = i % 3, cy = Math.floor(i / 3), x = 14 + cx * 57, y = 46 + cy * 55, ci = (cx + cy) % 3;
      s += k.p(R(x, y, 52, 51, 5), bg[ci], { w: 0.9, sc: bc[ci] });
      s += ch(it[0], x + 26, y + 20, it[2] || 1.04, k);
      s += '<rect x="' + (x + 5) + '" y="' + (y + 39.5) + '" width="8.5" height="8.5" rx="1.6" fill="#fff" stroke="' + sc + '" stroke-width=".9"/>';
      s += T(x + 17, y + 46.3, 4.6, it[1], { a: 'start', f: tx(k, '#3a2417'), w: 800 });
    });
    s += bullet(31, 215.5, k) + T(36, 217.6, 5, en ? 'My name is:' : 'Con tên là:', { a: 'start', f: tx(k, X.grn), w: 800 }) + wline(67, 163, 218);
    return s;
  }

  /* ---------- 3. THƯ GỬI ÔNG GIÀ NOEL: VẼ TRANH ---------- */
  function letterDraw(k){
    var s = '', sc = k.c ? k.k : '#1d1d1d';
    s += k.p(R(4, 3, 182, 228, 8), '#eef7fd', { w: 1.2, sc: X.blue });
    s += lights(10, 180, 5, 8, 13, k);
    s += hollow(95, 33, 8.4, 'Con vẽ tặng ông già Noel', k, X.red);
    s += snowflake(12, 30, 3.5, k) + snowflake(178, 30, 3.5, k);
    /* khung vẽ */
    s += '<path d="' + R(13, 41, 164, 158, 7) + '" fill="#fff" stroke="' + (k.c ? X.grn : '#1d1d1d') + '" stroke-width="2.6"/>';
    s += '<path d="' + R(17, 45, 156, 150, 4.5) + '" fill="none" stroke="' + (k.c ? X.red : '#666') + '" stroke-width=".6" stroke-dasharray="2 1.5"/>';
    s += holly(18, 46, 1, 45, k) + holly(172, 46, 1, 135, k);
    s += cane('M18 196V176Q18 170 23.5 170Q29 170 29 175', k) + cane('M27 197V181Q27 175 32.5 175Q38 175 38 180', k);
    s += ch('santa', 163, 186, 0.52, k);
    s += sparkle(45, 203, 2, k) + snowflake(9.5, 120, 2.6, k) + snowflake(180.5, 120, 2.6, k);
    s += bullet(17, 213, k) + T(22, 215, 5, 'Con tên là:', { a: 'start', f: tx(k, X.grn), w: 800 }) + wline(53, 175, 215.5);
    s += T(95, 228, 3.6, 'Bé vẽ món quà con mong muốn hoặc vẽ tặng ông già Noel một bức tranh thật đẹp.', { f: '#777', w: 600 });
    return s;
  }

  /* ---------- cảnh: cây thông, nhà, xe trượt, hộp quà (đáy ở y = 40) ---------- */
  CH.tree = function(){
    var o = [
      { b: R(-5, 22, 10, 10, 1.5), f: '#9a5a2e' },
      { b: 'M-12 30H12L10 40H-10Z', f: X.red },
      { b: 'M0 -12L25 19Q27 23 22 23H-22Q-27 23 -25 19Z', f: X.grn },
      { b: 'M0 -27L20 -2Q22 2 17 2H-17Q-22 2 -20 -2Z', f: X.grn },
      { b: 'M0 -41L14 -20Q16 -16 12 -16H-12Q-16 -16 -14 -20Z', f: X.grn },
      { b: STAR(0, -42, 7.5, 0, 0.48), f: X.gold },
      { p: R(-13.5, 29, 27, 4, 1.5), f: X.gold },
      { s: 'M-9 -18Q0 -15 10 -21M-14 -4Q0 1 15 -9M-19 15Q0 22 21 8', w: 1.3, c: X.gold }
    ];
    [[-4, -24, X.red], [5, -31, X.blue], [-11, -9, X.yel], [9, -4, X.red], [-1, -13, X.blue], [-15, 12, X.blue], [12, 15, X.yel], [1, 8, X.red], [16, 2, X.pink], [-7, 3, X.pink]].forEach(function(b){ o.push({ p: EA(b[0], b[1], 2.4), f: b[2], w: 0.6 }); });
    return o;
  };
  CH.house = function(){
    return [
      { b: R(10, -30, 9, 18, 1), f: '#c4553f' },
      { b: R(-24, 4, 48, 36, 1.5), f: '#f0b27a' },
      { b: 'M-30 8L0 -23L30 8Z', f: X.redd },
      { b: 'M-33 3L0 -31L33 3Q31 7 28 4Q25 9 22 0L0 -22L-22 0Q-25 9 -28 4Q-31 7 -33 3Z', f: X.fur },
      { b: R(8.5, -33, 12, 4.5, 2.2), f: X.fur },
      { s: 'M10 -24H19M14.5 -24V-19M10 -19H19', w: 0.6, c: '#8f3324' },
      { p: 'M-6 40V25Q-6 18 0 18Q6 18 6 25V40Z', f: '#8a4b2a' },
      { p: EA(0, 26, 3.6), f: X.grn }, { p: EA(0, 26, 1.7), f: '#8a4b2a' }, { p: EA(0, 29.5, 1.2), f: X.red, w: 0.5 },
      { p: EA(3.6, 33, 0.9), f: X.gold, w: 0.4 },
      { p: R(-21, 13, 11, 10, 1.5), f: X.yel }, { p: R(10, 13, 11, 10, 1.5), f: X.yel },
      { s: 'M-15.5 13V23M-21 18H-10M15.5 13V23M10 18H21', w: 0.6 },
      { p: R(-22, 22.5, 13, 2.4, 1.2), f: X.fur }, { p: R(9, 22.5, 13, 2.4, 1.2), f: X.fur },
      { p: EA(0, -9, 4.2), f: X.yel }, { s: 'M0 -13.2V-4.8M-4.2 -9H4.2', w: 0.6 }
    ];
  };
  CH.sleigh = function(){
    return [
      { b: 'M-28 38Q-27 27 -16 27Q-4 22 6 26Q17 24 20 38Z', f: X.snow },
      { u: [CAP(-32, 38, 26, 38, 3.4), CAP(26, 38, 34, 30, 3.4), CAP(-18, 21, -18, 38, 3), CAP(12, 21, 12, 38, 3)], f: X.gold },
      { b: R(-26, -8, 15, 15, 1.5), f: X.grn2 }, { b: R(-12, -18, 14, 25, 1.5), f: X.blue }, { b: R(3, -5, 12, 12, 1.5), f: X.yel },
      { b: 'M-30 6H20Q26 6 28 -2Q30 -10 36 -8Q39 -6 37 -2Q33 14 22 20Q19 23 13 23H-24Q-30 23 -30 17Z', f: X.red },
      { p: R(-20.5, -8, 4, 14, 0), f: X.red, w: 0.6 }, { p: R(-7, -18, 4, 24, 0), f: X.gold, w: 0.6 }, { p: R(7, -5, 4, 11, 0), f: X.red, w: 0.6 },
      { p: EA(-21, -10, 3.4, 2, -20), f: X.red, w: 0.6 }, { p: EA(-15, -10, 3.4, 2, 20), f: X.red, w: 0.6 },
      { p: EA(-8, -20, 3.4, 2, -20), f: X.gold, w: 0.6 }, { p: EA(-2, -20, 3.4, 2, 20), f: X.gold, w: 0.6 },
      { p: R(-30, 10, 52, 4, 0), f: X.gold, w: 0.6 },
      { p: STAR(-20, 17.5, 2.6, 0, 0.45), f: X.gold, w: 0.5 }, { p: STAR(-6, 17.5, 2.6, 0, 0.45), f: X.gold, w: 0.5 }, { p: STAR(8, 17.5, 2.6, 0, 0.45), f: X.gold, w: 0.5 }
    ];
  };
  CH.gifts = function(){
    return [
      { b: R(-26, 6, 28, 34, 2), f: X.red }, { b: R(4, 14, 22, 26, 2), f: X.blue },
      { b: EA(-8.5, -21.5, 5, 2.8, -20), f: X.red }, { b: EA(0.5, -21.5, 5, 2.8, 20), f: X.red },
      { b: R(-16, -18, 24, 24, 2), f: X.grn2 },
      { b: EA(11.5, 11, 3.8, 2.2, -20), f: X.yel }, { b: EA(18.5, 11, 3.8, 2.2, 20), f: X.yel },
      { p: R(-14, 6, 4, 34, 0), f: X.gold, w: 0.6 }, { p: R(-26, 21, 28, 4, 0), f: X.gold, w: 0.6 },
      { p: R(13, 14, 4, 26, 0), f: X.yel, w: 0.6 }, { p: R(4, 25, 22, 4, 0), f: X.yel, w: 0.6 },
      { p: R(-6, -18, 4, 24, 0), f: X.red, w: 0.6 }, { p: R(-16, -8, 24, 4, 0), f: X.red, w: 0.6 },
      { p: EA(-4, -20, 2), f: X.redd, w: 0.6 },
      { p: STAR(-20, 33, 2.6, 0, 0.45), f: X.gold, w: 0.5 }, { p: STAR(21, 35, 2.4, 0, 0.45), f: X.yel, w: 0.5 }
    ];
  };

  /* ---------- 4. RỐI QUE ---------- */
  var NAMES = { santa: 'Ông già Noel', reindeer: 'Tuần lộc', snowman: 'Người tuyết', penguin: 'Chim cánh cụt', ginger: 'Bánh quy gừng', bear: 'Gấu Bắc Cực', elf: 'Chú lùn', angel: 'Thiên thần nhỏ',
    tree: 'Cây thông', house: 'Ngôi nhà tuyết', sleigh: 'Xe trượt tuyết', gifts: 'Hộp quà' };
  function stickPage(list){
    return function(k){
      var s = '';
      list.forEach(function(nm, i){
        var cx = i % 2 ? 140 : 50, cy = i < 2 ? 52 : 156;
        s += ch(nm, cx, cy, 1, k, true);
        var ox = { ginger: -12, penguin: -8 }[nm] || 0;
        s += SC(cx + ox, cy + (nm === 'ginger' ? 44.5 : 43.6), 180);
        s += T(cx, cy + 52.5, 4.4, NAMES[nm], { f: tx(k, '#3a2417'), w: 800 });
      });
      s += note(218, 'Cắt rời nhân vật, dán que kem vào mặt sau, phía dưới thân. Bé cầm que kể chuyện Giáng sinh.');
      return s;
    };
  }

  /* ---------- 5. RỐI NGÓN TAY ---------- */
  function fingerPage(k){
    var s = '', list = ['santa', 'reindeer', 'snowman', 'penguin', 'ginger', 'elf'],
        bandCol = [X.red, X.rd, X.blue, X.teal, X.ging, X.grn];
    list.forEach(function(nm, i){
      var cx = i % 2 ? 140 : 50, cy = 33 + Math.floor(i / 2) * 71, sc = 0.6, by = cy + 22;
      var pre = [{ d: R(cx - 32, by, 64, 13, 2), fill: bandCol[i] }];
      s += ch(nm, cx, cy, sc, k, true, pre);
      s += glueIn(R(cx + 21, by + 0.6, 10.4, 11.8, 1.5), cx + 26.2, by + 6.5, 90);
      for (var j = 0; j < 6; j++) {
        var x = cx - 27 + j * 8;
        if (x > cx - 9 && x < cx + 9) continue;
        s += j % 2 ? k.p(STAR(x, by + 6.5, 2.6, 0, 0.45), '#fff', { w: 0.5 }) : dot(x, by + 6.5, 1.6, '#fff', k, { w: 0.5 });
      }
    });
    s += SC(14.6, 61.5, 90) + SC(14.6, 132.5, 90) + SC(14.6, 203.5, 90);
    s += note(220, 'Cắt rời, cuộn dải giấy vừa ngón tay bé rồi dán vào phần xám. Bé đeo vào ngón tay để diễn.');
    return s;
  }

  /* ---------- 6. NHÂN VẬT ĐỨNG DỰNG SÂN KHẤU ---------- */
  function standPage(list){
    return function(k){
      var s = '';
      list.forEach(function(nm, i){
        var cx = i % 2 ? 141 : 49, cy = i < 2 ? 40 : 147, sc = 0.7, w = 52;
        var y0 = cy + 38.5 * sc, ya = y0 + 15, yb = ya + 19, yc = yb + 7;
        var pre = [{ d: R(cx - w / 2, y0 - 1, w, yc - y0 + 1, 1.5), fill: '#fff' }];
        s += ch(nm, cx, cy, sc, k, true, pre);
        /* chân đế */
        s += k.p(R(cx - w / 2, y0, w, 15, 0), X.ice, { ns: true });
        s += k.p('M' + (cx - w / 2) + ' ' + (y0 + 6) + 'Q' + (cx - 16) + ' ' + (y0 + 2) + ' ' + (cx - 6) + ' ' + (y0 + 5) + 'Q' + (cx + 6) + ' ' + (y0 + 8) + ' ' + (cx + w / 2) + ' ' + (y0 + 4) + 'V' + (y0 + 15) + 'H' + (cx - w / 2) + 'Z', '#fff', { w: 0.6, keep: true });
        if (!k.c) s += '';
        s += T(cx, y0 + 11.8, 3.3, NAMES[nm], { f: tx(k, '#2a6f9a'), w: 800 });
        s += T(cx, ya + 10.8, 3, 'chân đế', { f: '#999', w: 600 });
        s += glueIn(R(cx - w / 2 + 0.4, yb + 0.4, w - 0.8, 6.2, 0), cx, yb + 3.5);
        s += fold('M' + (cx - w / 2) + ' ' + n(y0) + 'H' + (cx + w / 2)) + fold('M' + (cx - w / 2) + ' ' + n(ya) + 'H' + (cx + w / 2)) + fold('M' + (cx - w / 2) + ' ' + n(yb) + 'H' + (cx + w / 2));
        s += SC(cx - w / 2 - 3.5, ya + 8, 90);
      });
      s += note(222, 'Cắt rời. Gấp 3 nét chấm ra sau thành hình tam giác, dán phần xám vào lưng nhân vật để đứng.');
      return s;
    };
  }

  /* ---------- 7. HỘP QUÀ GẤP CÓ NẮP ---------- */
  function boxPanelDeco(x, y, w, h, k, vert){
    /* dải ruy băng giữa mặt + ngôi sao, bông tuyết ở 4 góc */
    var o = '';
    if (vert) o += k.p(R(x + w / 2 - 4, y, 8, h, 0), X.gold, { w: 0.6 });
    else o += k.p(R(x, y + h / 2 - 4, w, 8, 0), X.gold, { w: 0.6 });
    var qx = [x + w * 0.24, x + w * 0.76], qy = [y + h * 0.24, y + h * 0.76];
    qx.forEach(function(px, i){ qy.forEach(function(py, j){
      if ((i + j) % 2) o += k.p(STAR(px, py, 4.4, 0, 0.46), '#fff', { w: 0.55 });
      else o += snowflake(px, py, 4, k, k.c ? '#fff' : null, 0.8);
    }); });
    return o;
  }
  function giftBoxNet(k){
    var s = '', a = 42, x0 = 74, y0 = 4, col = X.red;
    var X1 = x0, X2 = x0 + a, Y1 = y0 + a, Y2 = y0 + 2 * a, Y3 = y0 + 3 * a, XL = x0 - a, XR = x0 + 2 * a;
    /* mép dán của 2 mặt bên */
    s += glue('M' + (XL + 3) + ' ' + Y1 + 'L' + (XL + 8) + ' ' + (Y1 - 8) + 'H' + (X1 - 0.5) + 'L' + X1 + ' ' + Y1 + 'Z', (XL + X1) / 2 + 2, Y1 - 4);
    s += glue('M' + (XL + 3) + ' ' + Y2 + 'L' + (XL + 8) + ' ' + (Y2 + 8) + 'H' + (X1 - 0.5) + 'L' + X1 + ' ' + Y2 + 'Z', (XL + X1) / 2 + 2, Y2 + 4);
    s += glue('M' + (XR - 3) + ' ' + Y1 + 'L' + (XR - 8) + ' ' + (Y1 - 8) + 'H' + (X2 + 0.5) + 'L' + X2 + ' ' + Y1 + 'Z', (X2 + XR) / 2 - 2, Y1 - 4);
    s += glue('M' + (XR - 3) + ' ' + Y2 + 'L' + (XR - 8) + ' ' + (Y2 + 8) + 'H' + (X2 + 0.5) + 'L' + X2 + ' ' + Y2 + 'Z', (X2 + XR) / 2 - 2, Y2 + 4);
    var outline = 'M' + X1 + ' ' + y0 + 'H' + X2 + 'V' + Y1 + 'H' + XR + 'V' + Y2 + 'H' + X2 + 'V' + Y3 + 'H' + X1 + 'V' + Y2 + 'H' + XL + 'V' + Y1 + 'H' + X1 + 'Z';
    s += piece(outline, col, k);
    s += boxPanelDeco(X1, y0, a, a, k, true) + boxPanelDeco(X1, Y2, a, a, k, true) + boxPanelDeco(XL, Y1, a, a, k, false) + boxPanelDeco(X2, Y1, a, a, k, false);
    s += k.p(R(X1 + 3, Y1 + 3, a - 6, a - 6, 3), '#fff', { w: 0.6 }) + T(X1 + a / 2, Y1 + a / 2 - 2, 4, 'đáy hộp', { f: '#999', w: 700 }) + T(X1 + a / 2, Y1 + a / 2 + 4, 3, 'gấp các mặt lên', { f: '#aaa', w: 600 });
    s += fold('M' + X1 + ' ' + Y1 + 'H' + X2 + 'V' + Y2 + 'H' + X1 + 'Z');
    s += SC(XL, Y1 + 10, 90);
    /* nắp */
    var b = a + 2, h = 13, lx = 95 - b / 2, ly = 152, L1 = lx, L2 = lx + b, M1 = ly, M2 = ly + b;
    s += glue('M' + (L1 - h) + ' ' + (M1 + 0.5) + 'L' + (L1 - h + 2) + ' ' + (M1 - 7) + 'H' + (L1 - 2) + 'L' + L1 + ' ' + M1 + 'Z') + glue('M' + (L1 - h) + ' ' + (M2 - 0.5) + 'L' + (L1 - h + 2) + ' ' + (M2 + 7) + 'H' + (L1 - 2) + 'L' + L1 + ' ' + M2 + 'Z');
    s += glue('M' + (L2 + h) + ' ' + (M1 + 0.5) + 'L' + (L2 + h - 2) + ' ' + (M1 - 7) + 'H' + (L2 + 2) + 'L' + L2 + ' ' + M1 + 'Z') + glue('M' + (L2 + h) + ' ' + (M2 - 0.5) + 'L' + (L2 + h - 2) + ' ' + (M2 + 7) + 'H' + (L2 + 2) + 'L' + L2 + ' ' + M2 + 'Z');
    var lid = 'M' + L1 + ' ' + (M1 - h) + 'H' + L2 + 'V' + M1 + 'H' + (L2 + h) + 'V' + M2 + 'H' + L2 + 'V' + (M2 + h) + 'H' + L1 + 'V' + M2 + 'H' + (L1 - h) + 'V' + M1 + 'H' + L1 + 'Z';
    s += piece(lid, X.grn, k);
    s += k.p(R(L1 + b / 2 - 4, M1 - h, 8, b + 2 * h, 0), X.gold, { w: 0.6 }) + k.p(R(L1 - h, M1 + b / 2 - 4, b + 2 * h, 8, 0), X.gold, { w: 0.6 });
    [[L1 + 10, M1 + 10], [L2 - 10, M1 + 10], [L1 + 10, M2 - 10], [L2 - 10, M2 - 10]].forEach(function(p, i){ s += i % 3 ? snowflake(p[0], p[1], 5, k, k.c ? '#fff' : null, 0.8) : k.p(STAR(p[0], p[1], 5, 0, 0.46), '#fff', { w: 0.55 }); });
    s += dot(95, M1 + b / 2, 6, X.redd, k) + hl(93, M1 + b / 2 - 2, 1.3);
    s += fold('M' + L1 + ' ' + M1 + 'H' + L2 + 'V' + M2 + 'H' + L1 + 'Z');
    s += T(95, M1 - h - 2.5, 3.6, 'NẮP HỘP', { f: tx(k, X.grn), w: 800, ls: 0.4 });
    s += SC(L1 - h, M1 + 30, 90);
    /* nơ to */
    var bx = 160, by = 160;
    s += sticker([{ d: EA(bx - 11, by, 11, 7.5, -15), fill: X.gold }, { d: EA(bx + 11, by, 11, 7.5, 15), fill: X.gold }, { d: 'M' + (bx - 3) + ' ' + (by + 2) + 'L' + (bx - 11) + ' ' + (by + 20) + 'L' + (bx - 5) + ' ' + (by + 18) + 'L' + (bx - 2) + ' ' + (by + 23) + 'L' + bx + ' ' + (by + 4) + 'Z', fill: X.gold }, { d: 'M' + (bx + 3) + ' ' + (by + 2) + 'L' + (bx + 11) + ' ' + (by + 20) + 'L' + (bx + 5) + ' ' + (by + 18) + 'L' + (bx + 2) + ' ' + (by + 23) + 'L' + bx + ' ' + (by + 4) + 'Z', fill: X.gold }, { d: EA(bx, by, 5), fill: X.golk }], k);
    s += k.s('M' + (bx - 16) + ' ' + (by - 1) + 'Q' + (bx - 10) + ' ' + (by + 1) + ' ' + (bx - 5) + ' ' + by + 'M' + (bx + 16) + ' ' + (by - 1) + 'Q' + (bx + 10) + ' ' + (by + 1) + ' ' + (bx + 5) + ' ' + by, 0.7, X.golk);
    s += T(bx, by + 33, 3.3, 'Nơ dán lên nắp', { f: '#777', w: 600 });
    /* thẻ tên */
    var tx0 = 7, ty0 = 150;
    s += piece('M' + (tx0 + 8) + ' ' + ty0 + 'H' + (tx0 + 44) + 'V' + (ty0 + 30) + 'H' + (tx0 + 8) + 'L' + tx0 + ' ' + (ty0 + 22) + 'V' + (ty0 + 8) + 'Z', X.cream, k);
    s += punch(tx0 + 6.5, ty0 + 15) + T(tx0 + 12, ty0 + 10, 3.8, 'Tặng:', { a: 'start', f: tx(k, X.red), w: 800 }) + '<path d="M' + (tx0 + 12) + ' ' + (ty0 + 17) + 'H' + (tx0 + 41) + '" stroke="#999" stroke-width=".4"/>' +
      T(tx0 + 12, ty0 + 24, 3.4, 'Từ bé:', { a: 'start', f: tx(k, X.grn), w: 800 }) + '<path d="M' + (tx0 + 24) + ' ' + (ty0 + 25) + 'H' + (tx0 + 41) + '" stroke="#999" stroke-width=".4"/>';
    s += holly(tx0 + 40, ty0 + 3, -0.6, -90, k);
    s += note(220, 'Gấp 4 mặt lên, dán mép xám vào trong thành hộp. Gấp nắp tương tự, đậy lên, dán nơ.');
    return s;
  }

  /* ---------- 8. CÂY THÔNG 3D CÀI KHE + đồ trang trí ---------- */
  function tallTree(cx, cy, k, isA){
    var parts = [
      { d: TF(R(-9, 55, 18, 16, 2), cx, cy, 1), fill: '#9a5a2e' },
      { d: TF('M-17 70H17L14 92H-14Z', cx, cy, 1), fill: X.red },
      { d: TF('M0 -40L40 50Q42 56 36 56H-36Q-42 56 -40 50Z', cx, cy, 1), fill: X.grn },
      { d: TF('M0 -70L32 -12Q34 -6 28 -6H-28Q-34 -6 -32 -12Z', cx, cy, 1), fill: X.grn },
      { d: TF('M0 -90L22 -50Q24 -45 18 -45H-18Q-24 -45 -22 -50Z', cx, cy, 1), fill: X.grn }
    ];
    if (isA) parts.push({ d: STAR(cx, cy - 92, 13, 0, 0.47), fill: X.gold });
    var s = sticker(parts, k);
    s += k.p(R(cx - 19, cy + 68, 38, 6, 2), X.gold, { w: 0.7 });
    s += k.s(TF('M-15 -53Q-6 -50 -2 -51M2 -52Q8 -54 15 -58M-25 -17Q-12 -13 -2 -14M2 -15Q14 -18 27 -25M-34 32Q-16 40 -2 39M2 39Q20 36 36 22', cx, cy, 1), 1.8, X.gold);
    var orn = isA ? [[-9, -62, X.red], [9, -38, X.blue], [-17, -30, X.yel], [16, -10, X.red], [-26, 20, X.pink], [11, 10, X.yel], [26, 44, X.blue], [-14, 48, X.red]] :
      [[9, -64, X.yel], [-10, -38, X.red], [18, -32, X.blue], [-17, -8, X.pink], [-11, 14, X.blue], [24, 18, X.red], [-28, 44, X.yel], [14, 50, X.pink]];
    orn.forEach(function(o){ s += dot(cx + o[0], cy + o[1], 3.6, o[2], k, { w: 0.7 }) + hl(cx + o[0] - 1.2, cy + o[1] - 1.2, 0.9); });
    if (isA) s += k.p(STAR(cx, cy - 92, 7, 0, 0.47), X.yel, { w: 0.5 });
    s += '<circle cx="' + (cx - 9) + '" cy="' + (cy + 81) + '" r="5" fill="#fff" stroke="' + (k.c ? k.k : '#1d1d1d') + '" stroke-width=".6"/>' + T(cx - 9, cy + 83.2, 6, isA ? 'A' : 'B', { f: tx(k, X.red), w: 800 });
    /* khe cài */
    if (isA) s += cutLine('M' + cx + ' ' + (cy + 96) + 'V' + (cy + 2)) + SC(cx, cy + 96, -90) + T(cx + 6, cy + 30, 3.4, 'khe', { f: k.c ? '#fff' : '#777', w: 800 });
    else s += cutLine('M' + cx + ' ' + (cy - 94) + 'V' + (cy + 2)) + SC(cx, cy - 94, 90) + T(cx + 6, cy - 22, 3.4, 'khe', { f: k.c ? '#fff' : '#777', w: 800 });
    return s;
  }
  function tree3d(k){
    var s = tallTree(48, 113, k, true) + tallTree(142, 113, k, false);
    s += SC(48 - 42, 172, 90) + SC(142 - 42, 172, 90);
    s += note(219, 'Cắt 2 hình và cắt khe giữa theo nét đứt. Cài khe B từ trên xuống khe A cho cây đứng vững.');
    return s;
  }
  function treeDeco(k){
    var s = '', cols = [X.red, X.blue, X.gold, X.pink, X.grn2, X.pur];
    /* hàng 1: quả châu */
    for (var i = 0; i < 6; i++) {
      var x = 22 + i * 29, y = 28, c = cols[i];
      s += sticker([{ d: R(x - 3.5, y - 16, 7, 6, 1.4), fill: X.gold }, { d: EA(x, y, 11.5), fill: c }], k);
      s += k.s('M' + (x - 11) + ' ' + (y - 2) + 'Q' + x + ' ' + (y + 3) + ' ' + (x + 11) + ' ' + (y - 2) + 'M' + (x - 10) + ' ' + (y + 5) + 'Q' + x + ' ' + (y + 10) + ' ' + (x + 10) + ' ' + (y + 5), 0.9, '#fff');
      s += hl(x - 5, y - 5, 1.8);
    }
    /* hàng 2: chuông, kẹo gậy, ngôi sao */
    function bell(x, y){
      return sticker([{ d: 'M' + (x - 14) + ' ' + (y + 11) + 'Q' + (x - 12) + ' ' + (y + 6) + ' ' + (x - 11) + ' ' + (y - 2) + 'Q' + (x - 10) + ' ' + (y - 14) + ' ' + x + ' ' + (y - 15) + 'Q' + (x + 10) + ' ' + (y - 14) + ' ' + (x + 11) + ' ' + (y - 2) + 'Q' + (x + 12) + ' ' + (y + 6) + ' ' + (x + 14) + ' ' + (y + 11) + 'Z', fill: X.gold }, { d: EA(x, y + 13, 3.6), fill: X.org }, { d: R(x - 15, y + 8, 30, 5, 2.5), fill: X.gold }], k) +
        holly(x, y - 15, -0.5, -90, k);
    }
    s += bell(24, 72) + bell(166, 72);
    s += sticker([{ d: STAR(95, 72, 21, 0, 0.5), fill: X.yel }], k) + k.p(EA(89, 72, 1.8, 2.4), X.dark, { keep: true }) + k.p(EA(101, 72, 1.8, 2.4), X.dark, { keep: true }) + k.s('M91.5 77Q95 80 98.5 77', 1, X.dark) + k.p(EA(85, 77, 2.4, 1.5), X.ck, { ns: k.c, w: 0.5 }) + k.p(EA(105, 77, 2.4, 1.5), X.ck, { ns: k.c, w: 0.5 });
    s += T(95, 101, 3.2, 'sao gắn đỉnh', { f: '#777', w: 600 });
    [[52, 60], [138, 60]].forEach(function(p, i){
      var x = p[0], y = p[1], m = i ? -1 : 1;
      var d = 'M' + x + ' ' + (y + 30) + 'V' + (y + 4) + 'Q' + x + ' ' + (y - 4) + ' ' + (x + 7 * m) + ' ' + (y - 4) + 'Q' + (x + 14 * m) + ' ' + (y - 4) + ' ' + (x + 14 * m) + ' ' + (y + 3);
      s += '<path d="' + d + '" fill="none" stroke="#3a3a3a" stroke-width="13" stroke-dasharray="2.2 1.5" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>' + cane(d, k, 5);
    });
    /* hàng 3: hộp quà, bông tuyết, kẹo tròn */
    function gift(x, y, c, r){ return sticker([{ d: R(x - 13, y - 9, 26, 22, 1.5), fill: c }, { d: R(x - 15, y - 13, 30, 7, 1.5), fill: c }, { d: EA(x - 5, y - 15, 5, 3, -20), fill: r }, { d: EA(x + 5, y - 15, 5, 3, 20), fill: r }], k) + k.p(R(x - 2.5, y - 13, 5, 26, 0), r, { w: 0.6 }); }
    s += gift(24, 130, X.red, X.gold) + gift(166, 130, X.blue, X.yel);
    function flake(x, y, r){
      var u = [];
      for (var j = 0; j < 6; j++) {
        var a = (j * 60 - 90) * Math.PI / 180, ex = x + r * Math.cos(a), ey = y + r * Math.sin(a), mx = x + r * 0.58 * Math.cos(a), my = y + r * 0.58 * Math.sin(a);
        u.push(CAP(x, y, n(ex), n(ey), r * 0.24));
        [-0.8, 0.8].forEach(function(t){ u.push(CAP(n(mx), n(my), n(mx + r * 0.36 * Math.cos(a + t)), n(my + r * 0.36 * Math.sin(a + t)), r * 0.2)); });
      }
      u.push(EA(x, y, r * 0.36));
      return sticker([{ u: u, fill: X.sky }], k);
    }
    s += flake(60, 130, 17) + flake(130, 130, 17);
    s += sticker([{ d: EA(95, 130, 14), fill: '#fff' }], k);
    for (var q = 0; q < 6; q++) { var a0 = q * 60, a1 = a0 + 30; s += k.p('M95 130L' + n(95 + 13.4 * Math.cos(a0 * Math.PI / 180)) + ' ' + n(130 + 13.4 * Math.sin(a0 * Math.PI / 180)) + 'A13.4 13.4 0 0 1 ' + n(95 + 13.4 * Math.cos(a1 * Math.PI / 180)) + ' ' + n(130 + 13.4 * Math.sin(a1 * Math.PI / 180)) + 'Z', X.red, { w: 0.5 }); }
    /* hàng 4: dây kim tuyến */
    var strips = [];
    for (var g = 0; g < 2; g++) {
      var gy = 170 + g * 27, d2 = 'M16 ' + gy;
      for (var m2 = 0; m2 < 6; m2++) d2 += 'Q' + (16 + m2 * 26.3 + 13.15) + ' ' + (gy + (m2 % 2 ? -6 : 6)) + ' ' + n(16 + (m2 + 1) * 26.3) + ' ' + gy;
      strips.push(d2);
    }
    strips.forEach(function(d2){ s += '<path d="' + d2 + '" fill="none" stroke="#3a3a3a" stroke-width="16" stroke-dasharray="2.2 1.5" stroke-linecap="round"/>'; });
    strips.forEach(function(d2){ s += '<path d="' + d2 + '" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/>'; });
    strips.forEach(function(d2, g){
      s += '<path d="' + d2 + '" fill="none" stroke="' + (k.c ? k.k : '#1d1d1d') + '" stroke-width="9.4" stroke-linecap="round"/><path d="' + d2 + '" fill="none" stroke="' + k.f(g ? X.gold : X.red) + '" stroke-width="8" stroke-linecap="round"/>';
      if (k.c) s += '<path d="' + d2 + '" fill="none" stroke="#fff" stroke-width="5.4" stroke-dasharray="0.01 5.4" stroke-linecap="round" opacity=".9"/>';
      else s += '<path d="' + d2 + '" fill="none" stroke="#1d1d1d" stroke-width="5" stroke-dasharray="0.01 5.4" stroke-linecap="round"/><path d="' + d2 + '" fill="none" stroke="#fff" stroke-width="3.8" stroke-dasharray="0.01 5.4" stroke-linecap="round"/>';
    });
    s += SC(10, 72, 90) + SC(95, 156, 0) + SC(8, 170, 90);
    s += note(219, 'Tô màu, cắt rời từng món rồi dán lên cây thông 3D. Dây kim tuyến dán vòng quanh cây.');
    return s;
  }

  /* ---------- 9. ÔNG GIÀ NOEL ỐNG GIẤY CUỘN ---------- */
  function santaRoll(k){
    var s = '', x0 = 6, x1 = 176, y0 = 4, fc = 91;
    s += glue(R(x1, y0, 8, 110, 0), x1 + 4, y0 + 55, 90);
    s += piece(R(x0, y0, x1 - x0, 110, 0), X.red, k);
    s += k.p(R(x0, y0 + 30, x1 - x0, 28, 0), X.skin, { ns: true });
    if (!k.c) s += k.s('M' + x0 + ' ' + (y0 + 30) + 'H' + x1, 0.9);
    /* viền lông mũ */
    var fur = 'M' + x0 + ' ' + (y0 + 20);
    for (var i = 0; i < 17; i++) fur += 'Q' + (x0 + i * 10 + 5) + ' ' + (y0 + 16.5) + ' ' + (x0 + (i + 1) * 10) + ' ' + (y0 + 20);
    fur += 'V' + (y0 + 31);
    for (var j = 17; j > 0; j--) fur += 'Q' + (x0 + j * 10 - 5) + ' ' + (y0 + 34.5) + ' ' + (x0 + (j - 1) * 10) + ' ' + (y0 + 31);
    s += k.p(fur + 'Z', X.fur, { w: 0.8 });
    /* râu quanh cằm */
    var bd = 'M' + x0 + ' ' + (y0 + 56);
    for (var b = 0; b < 17; b++) {
      var bx = x0 + b * 10, front = Math.abs(bx + 5 - fc) < 36;
      var dep = front ? 34 - Math.abs(bx + 5 - fc) * 0.42 : 12;
      bd += 'Q' + (bx + 5) + ' ' + (y0 + 56 + dep + 4) + ' ' + (bx + 10) + ' ' + (y0 + 56 + (Math.abs(bx + 10 - fc) < 36 ? 34 - Math.abs(bx + 10 - fc) * 0.42 - 2 : 10));
    }
    bd += 'V' + (y0 + 50) + 'Q' + (fc + 30) + ' ' + (y0 + 46) + ' ' + (fc + 20) + ' ' + (y0 + 40) + 'Q' + (fc + 18) + ' ' + (y0 + 56) + ' ' + fc + ' ' + (y0 + 57) + 'Q' + (fc - 18) + ' ' + (y0 + 56) + ' ' + (fc - 20) + ' ' + (y0 + 40) + 'Q' + (fc - 30) + ' ' + (y0 + 46) + ' ' + x0 + ' ' + (y0 + 50) + 'Z';
    /* thân áo: thắt lưng, nẹp áo trước khi vẽ râu */
    s += k.p(R(x0, y0 + 91, x1 - x0, 9, 0), X.dark, { w: 0.8 });
    s += k.p(R(fc - 6, y0 + 85, 12, 25, 0), X.fur, { w: 0.7 });
    s += k.p(R(fc - 8, y0 + 89.5, 16, 12, 2), X.gold, { w: 0.8 }) + k.p(R(fc - 4, y0 + 92.5, 8, 6, 1), X.dark, { keep: true });
    s += k.p(R(x0, y0 + 103, x1 - x0, 7, 0), X.fur, { w: 0.7 });
    s += k.p(bd, X.fur, { w: 0.85 });
    s += k.s('M' + (fc - 22) + ' ' + (y0 + 70) + 'Q' + (fc - 19) + ' ' + (y0 + 74) + ' ' + (fc - 15) + ' ' + (y0 + 73) + 'M' + (fc + 15) + ' ' + (y0 + 73) + 'Q' + (fc + 19) + ' ' + (y0 + 74) + ' ' + (fc + 22) + ' ' + (y0 + 70) + 'M' + (fc - 4) + ' ' + (y0 + 80) + 'Q' + fc + ' ' + (y0 + 83) + ' ' + (fc + 4) + ' ' + (y0 + 80), 0.8, '#b9c3d6');
    /* mặt */
    s += k.p(EA(fc - 10, y0 + 44, 2.8, 3.5), X.dark, { keep: true }) + k.p(EA(fc + 10, y0 + 44, 2.8, 3.5), X.dark, { keep: true }) + hl(fc - 9, y0 + 42.6, 1.1) + hl(fc + 11, y0 + 42.6, 1.1);
    s += k.p(EA(fc - 18, y0 + 50, 4.4, 2.8), X.ck, { ns: k.c, w: 0.6 }) + k.p(EA(fc + 18, y0 + 50, 4.4, 2.8), X.ck, { ns: k.c, w: 0.6 });
    s += k.p(TF('M0 4Q-5 0.5 -11 3Q-13.5 7 -9 8.5Q-4 9 0 6Q4 9 9 8.5Q13.5 7 11 3Q5 0.5 0 4Z', fc, y0 + 52, 1.4), X.fur, { w: 0.8 });
    s += k.p(EA(fc, y0 + 52, 4.6, 3.8), '#f08a7a', { w: 0.8 }) + hl(fc - 1.5, y0 + 50.6, 1.2);
    s += k.p('M' + (fc - 4) + ' ' + (y0 + 66) + 'Q' + fc + ' ' + (y0 + 71) + ' ' + (fc + 4) + ' ' + (y0 + 66) + 'Z', '#c0392b', { w: 0.7 });
    s += k.s('M' + (fc - 14) + ' ' + (y0 + 37.5) + 'Q' + (fc - 10) + ' ' + (y0 + 35.5) + ' ' + (fc - 6) + ' ' + (y0 + 37.5) + 'M' + (fc + 6) + ' ' + (y0 + 37.5) + 'Q' + (fc + 10) + ' ' + (y0 + 35.5) + ' ' + (fc + 14) + ' ' + (y0 + 37.5), 1.4, k.c ? '#d9d9d9' : null);
    /* sao trên mũ */
    [24, 58, 124, 158].forEach(function(x, i){ s += k.p(STAR(x, y0 + 10, 3.6, i * 10, 0.45), X.fur, { w: 0.55 }); });
    s += holly(fc, y0 + 10, 0.55, 0, k);
    s += T(x0 + 3, y0 + 114.5 + 2.5, 3, '↑ mặt trước ở giữa, cuộn tròn rồi dán mép xám', { a: 'start', f: '#999', w: 600 });
    s += SC(x0, y0 + 75, 90);
    /* nón mũ */
    var ax = 64, ay = 126, Rr = 60, a1 = 9, a2 = 171;
    function P(r, d){ return [n(ax + r * Math.cos(d * Math.PI / 180)), n(ay + r * Math.sin(d * Math.PI / 180))]; }
    var p1 = P(Rr, a1), p2 = P(Rr, a2), g1 = P(Rr * 0.95, a2 + 9), g0 = P(6, a2 + 40);
    s += glue('M' + ax + ' ' + ay + 'L' + g0[0] + ' ' + g0[1] + 'L' + g1[0] + ' ' + g1[1] + 'L' + p2[0] + ' ' + p2[1] + 'Z', n((ax + p2[0]) / 2 - 2), n((ay + p2[1]) / 2 - 3), 9);
    s += piece('M' + ax + ' ' + ay + 'L' + p1[0] + ' ' + p1[1] + 'A' + Rr + ' ' + Rr + ' 0 0 1 ' + p2[0] + ' ' + p2[1] + 'Z', X.red, k);
    var r2 = Rr - 11, q2 = P(r2, a2 - 1.2), sq = 'M' + q2[0] + ' ' + q2[1];
    for (var t = 0; t < 14; t++) { var da = a2 - 1.2 - (t + 0.5) * (a2 - a1 - 2.4) / 14, db = a2 - 1.2 - (t + 1) * (a2 - a1 - 2.4) / 14, cm = P(r2 - 3.5, da), ce = P(r2, db); sq += 'Q' + cm[0] + ' ' + cm[1] + ' ' + ce[0] + ' ' + ce[1]; }
    var pe = P(r2, a1 + 1.2);
    s += k.p('M' + p1[0] + ' ' + p1[1] + 'A' + Rr + ' ' + Rr + ' 0 0 1 ' + p2[0] + ' ' + p2[1] + 'L' + sq.slice(1) + 'L' + pe[0] + ' ' + pe[1] + 'Z', X.fur, { ns: true });
    s += k.s(sq, 0.8);
    s += cutLine('M' + p1[0] + ' ' + p1[1] + 'A' + Rr + ' ' + Rr + ' 0 0 1 ' + p2[0] + ' ' + p2[1]);
    s += fold('M' + ax + ' ' + ay + 'L' + p2[0] + ' ' + p2[1]);
    [[0.45, 50], [0.62, 90], [0.45, 130], [0.7, 30], [0.7, 150]].forEach(function(d){ var p = P(Rr * d[0], d[1]); s += k.p(STAR(p[0], p[1], 3.4, 0, 0.45), X.fur, { w: 0.5 }); });
    s += T(ax, ay + 22, 3.6, 'NÓN MŨ', { f: k.c ? '#fff' : '#555', w: 800, ls: 0.4 });
    s += SC(p1[0], p1[1] + 3, 0);
    /* tay, quả bông */
    function arm(x, m){
      return sticker([{ d: CAP(x, 128, x, 176, 13), fill: X.red }, { d: R(x - 8.5, 172, 17, 7, 3.5), fill: X.fur }, { d: EA(x, 186, 8, 8.5), fill: X.grn }, { d: EA(x + 6.5 * m, 182, 3.2, 5, 20 * m), fill: X.grn }], k) +
        glueIn(R(x - 5.5, 126, 11, 9, 2), x, 130.5);
    }
    s += arm(141, -1) + arm(167, 1);
    s += sticker([{ d: EA(154, 207, 8.5), fill: X.fur }], k) + T(154, 208.4, 3, 'bông', { f: '#999', w: 600 });
    s += note(222, 'Cuộn thân thành ống, dán mép. Cuộn nón dán lên miệng ống, dán quả bông, dán 2 tay hai bên.');
    return s;
  }

  /* ---------- 10. DÂY CỜ ĐUÔI NHEO ---------- */
  function flag(x, y, col, k){
    var s = '', w = 54, h = 100;
    s += piece('M' + (x - w / 2) + ' ' + y + 'H' + (x + w / 2) + 'V' + (y + 10) + 'L' + x + ' ' + (y + h) + 'L' + (x - w / 2) + ' ' + (y + 10) + 'Z', col, k);
    s += glueIn(R(x - w / 2 + 0.4, y + 0.4, w - 0.8, 9.2, 0), x, y + 5);
    s += fold('M' + (x - w / 2) + ' ' + (y + 10) + 'H' + (x + w / 2));
    s += '<path d="M' + (x - w / 2 + 5) + ' ' + (y + 14) + 'H' + (x + w / 2 - 5) + 'L' + x + ' ' + (y + h - 11) + 'Z" fill="none" stroke="' + (k.c ? '#fff' : '#9a9a9a') + '" stroke-width="' + (k.c ? 0.8 : 0.5) + '"' + (k.c ? ' stroke-dasharray="2 1.6"' : '') + ' stroke-linejoin="round"/>';
    return s;
  }
  function bunting(icons){
    return function(k){
      var s = '', cols = [X.red, X.grn, X.gold, X.blue, X.red, X.grn];
      icons.forEach(function(ic, i){
        var x = 33 + (i % 3) * 62, y = i < 3 ? 4 : 112;
        s += flag(x, y, cols[i], k);
        s += ic(x, y, k) + k.p(STAR(x, y + 62, 4.6, 0, 0.46), X.yel, { w: 0.6 }) + sparkle(x, y + 75, 3, k, '#fff');
      });
      s += SC(6, 40, 90) + SC(6, 148, 90);
      s += note(220, 'Cắt rời từng lá cờ. Gấp phần xám ra sau, kẹp sợi dây vào nếp gấp rồi dán. Treo thành dây cờ.');
      return s;
    };
  }
  function flagCh(name, s0, dy){ return function(x, y, k){ return '<circle cx="' + x + '" cy="' + (y + 33) + '" r="18" fill="' + k.f('#fff') + '" stroke="' + (k.c ? k.k : '#1d1d1d') + '" stroke-width=".8"/>' + ch(name, x, y + 33 + (dy || 0), s0, k); }; }
  function flagLetter(t, col){
    return function(x, y, k){
      return '<circle cx="' + x + '" cy="' + (y + 33) + '" r="18" fill="' + k.f('#fff') + '" stroke="' + (k.c ? k.k : '#1d1d1d') + '" stroke-width=".8"/>' + hollow(x, y + 42.5, 26, t, k, col);
    };
  }
  function flagStar(x, y, k){
    return '<circle cx="' + x + '" cy="' + (y + 33) + '" r="18" fill="' + k.f('#fff') + '" stroke="' + (k.c ? k.k : '#1d1d1d') + '" stroke-width=".8"/>' + k.p(STAR(x, y + 34, 15, 0, 0.48), X.yel, { w: 0.9 }) +
      k.p(EA(x - 4.4, y + 34, 1.5, 2), X.dark, { keep: true }) + k.p(EA(x + 4.4, y + 34, 1.5, 2), X.dark, { keep: true }) + k.s('M' + (x - 2.3) + ' ' + (y + 37.5) + 'Q' + x + ' ' + (y + 39.8) + ' ' + (x + 2.3) + ' ' + (y + 37.5), 0.9, X.dark);
  }

  /* ---------- 11 & 12. DÂY TREO ---------- */
  CH.flake = function(){
    var u = [], r = 30;
    for (var j = 0; j < 6; j++) {
      var a = (j * 60 - 90) * Math.PI / 180, ex = r * Math.cos(a), ey = r * Math.sin(a), mx = r * 0.6 * Math.cos(a), my = r * 0.6 * Math.sin(a);
      u.push(CAP(0, 0, n(ex), n(ey), 7));
      [-0.8, 0.8].forEach(function(t){ u.push(CAP(n(mx), n(my), n(mx + 10 * Math.cos(a + t)), n(my + 10 * Math.sin(a + t)), 5.5)); });
    }
    u.push(EA(0, 0, 14));
    var hx = [];
    for (var q = 0; q < 6; q++) { var aa = (q * 60 - 60) * Math.PI / 180; hx.push(n(19 * Math.cos(aa)) + ' ' + n(19 * Math.sin(aa))); }
    u.push('M' + hx.join('L') + 'Z');
    return [{ u: u, f: X.sky }, { p: EA(0, 0, 11.5), f: '#fff' }].concat(eyes(4.5, -1.5, 1.7, 2.2), cheeks(7.5, 3, 2.3, 1.5), [{ s: 'M-3 4Q0 7 3 4', w: 1, c: X.dark }]);
  };
  var HOLES = { santa: [15, -19], reindeer: [10, -9], snowman: [10, -20.5], penguin: [10, -14], bear: [11, -15.3], elf: [10, -14.5], ginger: [10, -27], flake: [8.5, -18] };
  function hang(list){
    return function(k){
      var s = '', sc = 0.74;
      list.forEach(function(nm, i){
        var cx = i % 2 ? 140 : 50, cy = 40 + Math.floor(i / 2) * 72, h = HOLES[nm];
        s += ch(nm, cx, cy, nm === 'flake' ? 0.86 : sc, k, true);
        var f = nm === 'flake' ? 0.86 : sc;
        s += punch(n(cx - h[0] * f), n(cy + h[1] * f)) + punch(n(cx + h[0] * f), n(cy + h[1] * f));
        if (i % 2 === 0) s += SC(cx, n(cy + (nm === 'flake' ? 30 : 40) * f + 3.5), 180);
      });
      s += note(222, 'Cắt rời từng hình, đục 2 lỗ, xỏ dây ruy băng qua các hình rồi treo ngang lớp học.');
      return s;
    };
  }

  /* cho tao-hinh-giang-sinh-2.js dùng lại công cụ và nhân vật */
  THD.gs = { X: X, TF: TF, EA: EA, dot: dot, hl: hl, tx: tx, note: note, snowflake: snowflake, sparkle: sparkle, CH: CH, ch: ch, holly: holly, giftBox: giftBox, hollow: hollow, cane: cane };

  THD.add('giang-sinh', [
    { id: 'thu-noel-chon-qua', name: 'Thư chọn quà Noel', tag: 'Thư tích chọn', steps: ['Tô màu các món quà', 'Tích vào quà con thích', 'Ghi tên, gửi ông già Noel'], pages: [function(k){ return letterPick(k); }, function(k){ return letterPick(k, true); }], sub: ['Tiếng Việt', 'English'], noLegend: true },
    { id: 'roi-que-giang-sinh', name: 'Rối que Giáng sinh', tag: 'Rối que · 2 trang', steps: ['Tô màu nhân vật', 'Cắt rời, dán que kem', 'Cầm que, kể chuyện'], pages: [stickPage(['santa', 'reindeer', 'snowman', 'penguin']), stickPage(['ginger', 'bear', 'elf', 'angel'])], sub: ['Ông già Noel và bạn', 'Bánh gừng và bạn'] },
    { id: 'roi-ngon-tay', name: 'Rối ngón tay Giáng sinh', tag: 'Rối ngón tay', steps: ['Tô màu 6 nhân vật', 'Cắt rời từng rối', 'Cuộn dải, dán, đeo ngón'], pages: [fingerPage] },
    { id: 'nhan-vat-dung', name: 'Sân khấu Giáng sinh', tag: 'Đứng · 2 trang', steps: ['Tô màu nhân vật, cảnh', 'Cắt, gấp chân đế', 'Dựng sân khấu, kể chuyện'], pages: [standPage(['santa', 'reindeer', 'snowman', 'penguin']), standPage(['tree', 'house', 'sleigh', 'gifts'])], sub: ['Nhân vật', 'Cảnh'] },
    { id: 'hop-qua-gap', name: 'Hộp quà gấp có nắp', tag: 'Gấp hộp', steps: ['Tô màu hộp, nắp, nơ', 'Cắt, gấp theo nét chấm', 'Dán thành hộp, đậy nắp'], pages: [giftBoxNet] },
    { id: 'cay-thong-3d', name: 'Cây thông 3D cài khe', tag: '3D · 2 trang', steps: ['Tô màu cây, đồ trang trí', 'Cắt, cắt khe giữa', 'Cài 2 hình, dán trang trí'], pages: [tree3d, treeDeco], sub: ['Hai hình cây', 'Đồ trang trí'] },
    { id: 'ong-noel-ong-giay', name: 'Ông già Noel ống giấy', tag: 'Cuộn ống', steps: ['Tô màu thân, nón, tay', 'Cắt theo nét đứt', 'Cuộn ống, dán nón, tay'], pages: [santaRoll] },
    { id: 'day-co-duoi-nheo', name: 'Dây cờ đuôi nheo Noel', tag: 'Dây treo · 2 trang', steps: ['Tô màu lá cờ', 'Cắt, gấp mép xám', 'Kẹp dây, dán, treo lên'], pages: [bunting([flagCh('santa', 0.38, 1.5), flagCh('tree', 0.4, 1.5), flagCh('snowman', 0.39, 2.5), flagCh('reindeer', 0.38, 3), flagCh('gifts', 0.42, -1.5), flagStar]), bunting([flagStar, flagLetter('N', X.red), flagLetter('O', X.grn), flagLetter('E', X.blue), flagLetter('L', X.red), flagStar])], sub: ['Cờ hình', 'Cờ chữ NOEL'] },
    { id: 'day-bong-tuyet', name: 'Dây bông tuyết, người tuyết', tag: 'Dây treo', steps: ['Tô màu 6 hình', 'Cắt rời, đục 2 lỗ', 'Xỏ dây, treo lên'], pages: [hang(['flake', 'snowman', 'snowman', 'flake', 'flake', 'snowman'])] },
    { id: 'day-nhan-vat-noel', name: 'Dây treo bạn Giáng sinh', tag: 'Dây treo', steps: ['Tô màu 6 bạn', 'Cắt rời, đục 2 lỗ', 'Xỏ dây, treo lên'], pages: [hang(['santa', 'reindeer', 'snowman', 'penguin', 'bear', 'elf'])] }
  ]);
})();
