/* thu-noel: 9 mẫu thư BÉ GỬI ông già Noel, mỗi mẫu 2 trang (Tiếng Việt, English). Đặt ngay sau 'thu-noel-chon-qua'.
   Mẫu 'thu-noel-chon-qua' (tao-hinh-giang-sinh.js) cũng được vẽ lại ở đây cho cùng phong cách.
   Hình vẽ kiểu sticker dùng chung bút và nhân vật của tao-hinh-giang-sinh-2.js (THD.gs2).
   Mỗi phần tử gắn data-o để kiểm tra chồng lấn: t = chữ, i = hình minh hoạ, l = dòng kẻ / ô, f = khung chứa chữ, b = nền. */
(function(){
  var L = THD.lib, G = THD.gs, P2 = THD.gs2; if (!G || !P2) return;
  var n = L.n, R = L.R, CAP = L.CAP, STAR = L.STAR, T = L.T, SC = L.SC;
  var TF = G.TF, EA = G.EA, hl = G.hl, snowflake = G.snowflake, holly = G.holly, cane = G.cane, hollow = G.hollow;
  var X = Object.assign({}, P2.X, { ging: '#c97b3d', brick: '#d8664f', brick2: '#c2533f', twig: '#8a5a32', paper: '#fffaf0' });
  var eye2 = P2.eye2, cheek = P2.cheek, nose = P2.nose, gloss = P2.gloss, cloudE = P2.cloudE, cloudBar = P2.cloudBar, MUST2 = P2.MUST2;
  var INK = '#3a2417';

  /* ---------- nhãn kiểm tra ---------- */
  function g(o, s){ return s ? '<g data-o="' + o + '">' + s + '</g>' : ''; }
  function I(s){ return g('i', s); }
  function Fr(s){ return g('f', s); }
  function Bg(s){ return g('b', s); }
  function Ln(s){ return g('l', s); }
  function Tt(s){ return g('t', s); }
  /* khung vô hình chỉ để máy kiểm tra (vd. vùng râu của hình dán) */
  function ghost(o, d){ return g(o, '<path d="' + d + '" fill="none" stroke="none"/>'); }

  /* ---------- chữ ---------- */
  function KS(k){ return k.c ? k.k : '#1d1d1d'; }
  function tw(t, s){
    var w = 0;
    for (var i = 0; i < t.length; i++) { var c = t[i]; w += /[ilIjtfr.,:;!'’ ]/.test(c) ? 0.32 : /[mwMW]/.test(c) ? 0.86 : c !== c.toLowerCase() ? 0.68 : 0.58; }
    return (w + 0.3) * s;
  }
  function cw(fk, t, s){ var q = window.THU_CHU && THU_CHU.S[fk + '|' + t]; return q ? q.w * s / 100 : tw(t, s); }
  function TX(x, y, s, t, k, col, o){ o = o || {}; return Tt(T(x, y, s, t, { f: k.c ? (col || INK) : '#1d1d1d', w: o.w || 700, a: o.a || 'start', ls: o.ls })); }
  /* TT: tiêu đề Pacifico, HS: dòng chữ tay Dancing Script */
  function TT(t, x, y, s, k, col, o){ o = o || {}; o.f = col || X.red; o.fb = function(){ return hollow(o.a === 'middle' ? x : x + tw(t, s * 0.7) / 2, y, s * 0.7, t, k, col || X.red); }; return Tt(window.thuChu ? thuChu('P', t, x, y, s, k, o) : o.fb()); }
  function HS(t, x, y, s, k, col, o){ o = o || {}; o.f = col || X.redd; o.solid = true; if (o.hw == null) o.hw = 0.9; o.fb = function(){ return T(x, y, s * 0.68, t, { a: o.a || 'start', f: k.c ? (col || X.redd) : '#1d1d1d', w: 800 }); }; return Tt(window.thuChu ? thuChu('D', t, x, y, s, k, o) : o.fb()); }
  function WL(x0, x1, y, k, col){ return Ln('<path d="M' + n(x0) + ' ' + n(y) + 'H' + n(x1) + '" stroke="' + (k.c ? (col || '#c4b2a4') : '#8f8f8f') + '" stroke-width=".55" stroke-linecap="round"/>'); }
  function DL(x0, x1, y, k, col){ return Ln('<path d="M' + n(x0) + ' ' + n(y) + 'H' + n(x1) + '" stroke="' + (k.c ? (col || '#c9a98f') : '#8f8f8f') + '" stroke-width=".7" stroke-dasharray="0.01 1.8" stroke-linecap="round"/>'); }
  function field(x, y, s, t, x1, k, col){ return TX(x, y, s, t, k, col) + WL(x + tw(t, s) + 3, x1, y + 0.8, k); }
  function ckBox(x, y, s, k){ return Ln('<rect x="' + n(x) + '" y="' + n(y - s * 0.92) + '" width="' + n(s * 1.05) + '" height="' + n(s * 1.05) + '" rx="1" fill="#fff" stroke="' + KS(k) + '" stroke-width=".7"/>'); }
  /* hàng ô tích: tự dàn vị trí theo độ dài chữ */
  function CBrow(x, y, s, items, gap, k, col){
    var o = '';
    items.forEach(function(t){ o += ckBox(x, y, s, k) + TX(x + s * 1.6, y, s, t, k, col); x += s * 1.6 + tw(t, s) + gap; });
    return o;
  }
  function pill(x, y, w, h, k, col){ return Ln('<path d="' + R(x, y, w, h, h / 2) + '" fill="#fff" stroke="' + (k.c ? (col || INK) : '#1d1d1d') + '" stroke-width=".8"/>'); }
  function box(x, y, w, h, k, col, r){ return Fr('<path d="' + R(x, y, w, h, r == null ? 4 : r) + '" fill="#fff" stroke="' + (k.c ? (col || INK) : '#1d1d1d') + '" stroke-width=".8"/>'); }

  /* ---------- hình nhỏ ---------- */
  function HEART(cx, cy, s){ return TF('M0 3.2C-4.5 0 -5 -3.4 -2.6 -4.4C-1.2 -5 0 -4 0 -2.8C0 -4 1.2 -5 2.6 -4.4C5 -3.4 4.5 0 0 3.2Z', cx, cy, s); }
  function heart(cx, cy, s, k, col){ return I(k.p(HEART(cx, cy, s), col || X.red, { w: 0.6 }) + (k.c ? gloss(cx - 1.4 * s, cy - 2.4 * s, 0.9 * s, 0.6 * s, -30, 0.7) : '')); }
  function star(x, y, r, k, col){ return I(k.p(STAR(x, y, r, 0, 0.46), col || X.gold, { w: 0.5 })); }
  function flake(x, y, r, k, col, w){ return I(snowflake(x, y, r, k, col, w)); }
  function spark(x, y, r, k, col){ return I(P2.sparkle(x, y, r, k, col)); }
  function dot(x, y, r, col, k, o){ return P2.dot(x, y, r, col, k, o); }
  function gift(x, y, w, h, col, rib, k){ return I(P2.giftSt(x, y, w, h, col, rib, k, true)); }
  function hollyI(x, y, s, rot, k){ return I(holly(x, y, s, rot, k)); }
  function caneI(d, k, w){ return I(cane(d, k, w)); }
  /* đám mây / khung gợn: siêu elip, các bướu hướng ra ngoài */
  function cloud(cx, cy, rx, ry, nb, amp, e){
    e = e || 0.5; var p = [];
    for (var i = 0; i < nb; i++) { var a = 2 * Math.PI * i / nb, c = Math.cos(a), s = Math.sin(a); p.push([cx + rx * (c < 0 ? -1 : 1) * Math.pow(Math.abs(c), e), cy + ry * (s < 0 ? -1 : 1) * Math.pow(Math.abs(s), e)]); }
    var d = 'M' + n(p[0][0]) + ' ' + n(p[0][1]);
    for (var j = 0; j < nb; j++) {
      var a0 = p[j], a1 = p[(j + 1) % nb], dx = a1[0] - a0[0], dy = a1[1] - a0[1], l = Math.hypot(dx, dy) || 1;
      d += 'Q' + n((a0[0] + a1[0]) / 2 + dy / l * amp * 2) + ' ' + n((a0[1] + a1[1]) / 2 - dx / l * amp * 2) + ' ' + n(a1[0]) + ' ' + n(a1[1]);
    }
    return d + 'Z';
  }
  function bulb(x, y, ang, col, k){
    return '<g transform="rotate(' + n(ang - 90) + ' ' + n(x) + ' ' + n(y) + ')">' + k.p(R(x - 1.7, y - 0.4, 3.4, 3.2, 0.6), '#6f7a86', { w: 0.5, sh: 0 }) +
      k.p('M' + x + ' ' + (y + 11) + 'Q' + (x - 4) + ' ' + (y + 8) + ' ' + (x - 2.7) + ' ' + (y + 4) + 'Q' + x + ' ' + (y + 2) + ' ' + (x + 2.7) + ' ' + (y + 4) + 'Q' + (x + 4) + ' ' + (y + 8) + ' ' + x + ' ' + (y + 11) + 'Z', col, { w: 0.7 }) +
      '<ellipse cx="' + n(x - 1.1) + '" cy="' + n(y + 6) + '" rx=".7" ry="1.5" fill="#fff" opacity=".85"/></g>';
  }
  function ribbon(cx, y, w, h, col, t, k, ts){
    var x0 = cx - w / 2, x1 = cx + w / 2;
    return I(k.p('M' + (x0 - 6) + ' ' + (y + 2) + 'H' + (x0 + 2) + 'V' + (y + h + 2) + 'H' + (x0 - 6) + 'L' + (x0 - 3) + ' ' + (y + h / 2 + 2) + 'Z', col, { w: 0.6 })) +
      I(k.p('M' + (x1 + 6) + ' ' + (y + 2) + 'H' + (x1 - 2) + 'V' + (y + h + 2) + 'H' + (x1 + 6) + 'L' + (x1 + 3) + ' ' + (y + h / 2 + 2) + 'Z', col, { w: 0.6 })) +
      Fr(k.p(R(x0, y, w, h, 0.8), col, { w: 0.7 })) + Tt(T(cx, y + h / 2 + (ts || 3.6) * 0.36, ts || 3.6, t, { f: k.c ? '#fff' : '#1d1d1d', w: 800, ls: 0.3 }));
  }
  function sprig(x, y, m, k){
    var o = '';
    for (var i = 0; i < 3; i++) { var xx = x + m * i * 4.2; o += k.p('M' + n(xx) + ' ' + y + 'Q' + n(xx + m * 2) + ' ' + (y - 3.4) + ' ' + n(xx + m * 4.4) + ' ' + (y - 3.2) + 'Q' + n(xx + m * 2.6) + ' ' + (y - 0.6) + ' ' + n(xx) + ' ' + y + 'Z', X.grn2, { w: 0.4 }) + k.p('M' + n(xx) + ' ' + y + 'Q' + n(xx + m * 2) + ' ' + (y + 3.4) + ' ' + n(xx + m * 4.4) + ' ' + (y + 3.2) + 'Q' + n(xx + m * 2.6) + ' ' + (y + 0.6) + ' ' + n(xx) + ' ' + y + 'Z', X.grn2, { w: 0.4 }); }
    return I(k.s('M' + x + ' ' + y + 'H' + n(x + m * 14), 0.6, X.grn) + o);
  }
  function stamp(x, y, w, h, k){
    var o = k.p(R(x, y, w, h, 0), '#fff', { w: 0.7, sh: 0 });
    for (var i = 0; i <= w / 3; i++) o += '<circle cx="' + n(x + i * 3) + '" cy="' + y + '" r=".9" fill="#fff"/><circle cx="' + n(x + i * 3) + '" cy="' + (y + h) + '" r=".9" fill="#fff"/>';
    for (var j = 0; j <= h / 3; j++) o += '<circle cx="' + x + '" cy="' + n(y + j * 3) + '" r=".9" fill="#fff"/><circle cx="' + (x + w) + '" cy="' + n(y + j * 3) + '" r=".9" fill="#fff"/>';
    return o + k.p(R(x + 2.5, y + 2.5, w - 5, h - 5, 0.6), '#e9f5fb', { w: 0.5, sh: 0 });
  }
  function postmark(x, y, r, k, t){
    var o = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (k.c ? '#d6eef6' : '#fff') + '" stroke="' + (k.c ? '#5fa9c4' : '#1d1d1d') + '" stroke-width=".7"/>', w = '';
    for (var i = 0; i < 4; i++) { var yy = y - 6 + i * 4; w += k.s('M' + (x - r - 26) + ' ' + yy + 'Q' + (x - r - 20) + ' ' + (yy - 2) + ' ' + (x - r - 14) + ' ' + yy + 'Q' + (x - r - 8) + ' ' + (yy + 2) + ' ' + (x - r - 2) + ' ' + yy, 0.6, '#5fa9c4'); }
    if (t) return I(w) + Fr(o) + Tt(T(x, y + 1.3, r * 0.3, t, { f: k.c ? '#2f7f9c' : '#1d1d1d', w: 800 }));
    return I(w + o + snowflake(x, y, r * 0.62, k, k.c ? '#fff' : null, 0.9));
  }
  function cookies(x, y, k){
    var o = k.p(EA(x, y + 3, 13, 3.4), '#e3edf5', { w: 0.6 });
    [[-6, 0], [5, 0], [0, -3]].forEach(function(p){ o += k.p(EA(x + p[0], y + p[1], 5.2, 3.2), '#d9a465', { w: 0.6 }) + dot(x + p[0] - 1.6, y + p[1] - 0.6, 0.6, X.dark, k, { keep: true, ns: true }) + dot(x + p[0] + 1.8, y + p[1] + 0.6, 0.6, X.dark, k, { keep: true, ns: true }); });
    return I(o);
  }
  function milk(x, y, k){ return I(k.p('M' + (x - 5) + ' ' + y + 'H' + (x + 5) + 'L' + (x + 4) + ' ' + (y + 15) + 'H' + (x - 4) + 'Z', '#eef6fb', { w: 0.7 }) + k.p('M' + (x - 4.6) + ' ' + (y + 4) + 'H' + (x + 4.6) + 'L' + (x + 4) + ' ' + (y + 15) + 'H' + (x - 4) + 'Z', '#fff', { w: 0.5 }) + gloss(x - 2.6, y + 8, 0.8, 3, 0, 0.9)); }
  function peppermint(x, y, r, k){
    var o = k.p(EA(x, y, r), '#fff', { w: 0.9 });
    for (var i = 0; i < 6; i++) {
      var a0 = i * 60 * Math.PI / 180, a1 = a0 + 0.5;
      o += k.p('M' + x + ' ' + y + 'Q' + n(x + r * 0.7 * Math.cos(a0 - 0.5)) + ' ' + n(y + r * 0.7 * Math.sin(a0 - 0.5)) + ' ' + n(x + r * 0.96 * Math.cos(a0)) + ' ' + n(y + r * 0.96 * Math.sin(a0)) + 'A' + r + ' ' + r + ' 0 0 1 ' + n(x + r * 0.96 * Math.cos(a1)) + ' ' + n(y + r * 0.96 * Math.sin(a1)) + 'Q' + n(x + r * 0.5 * Math.cos(a1 - 0.3)) + ' ' + n(y + r * 0.5 * Math.sin(a1 - 0.3)) + ' ' + x + ' ' + y + 'Z', X.red, { ns: true });
    }
    return o + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + KS(k) + '" stroke-width=".7"/>' + gloss(x - r * 0.4, y - r * 0.45, r * 0.3, r * 0.16, -35, 0.8);
  }

  /* ---------- nhân vật kiểu sticker ---------- */
  function santa(cx, cy, s, k){ return I(P2.ch('santa', cx, cy, s, k)); }
  function deer(cx, cy, s, k){ return I(P2.kitAsm(P2.KIT.deer, cx, cy, s, k)); }
  function tree(cx, cy, s, k){ return I(P2.kitAsm(P2.KIT.tree, cx, cy, s, k)); }
  function sock(cx, cy, s, k){ return I(P2.kitAsm(P2.KIT.sock, cx, cy, s, k)); }
  /* người tuyết: khung khoảng x ±31, y -42…31 */
  function snowman(cx, cy, s, k){
    function t(d){ return TF(d, cx, cy, s); }
    var o = '';
    o += k.s(t('M-15 4L-29 -6M-24.5 -2.8L-27 -10M-24.5 -2.8L-31 -1.5'), 1.5, X.twig) + k.s(t('M15 4L29 -6M24.5 -2.8L27 -10M24.5 -2.8L31 -1.5'), 1.5, X.twig);
    o += k.p(t(EA(0, 14, 19, 17)), X.snow, { w: 0.8 }) + k.p(t(EA(0, -12, 14, 13)), X.snow, { w: 0.8 });
    o += k.p(t('M4 -1L7.5 15Q10.5 16.5 13.5 15L10 -1Z'), X.red, { w: 0.6 }) + k.p(t(R(-14, -3.5, 28, 6.5, 3.2)), X.red, { w: 0.6 });
    o += k.s(t('M-7 -3V2.6M0 -3V2.6M7 -3V2.6M8.3 6L11.3 5.2M9.6 11L12.6 10.2'), 0.9, k.c ? '#fff' : null);
    o += k.p(t(R(-10, -42, 20, 17, 2.5)), X.navy, { w: 0.7 }) + k.p(t(R(-10, -31.5, 20, 4.4, 0)), X.red, { w: 0.5 }) + k.p(t(R(-16, -27, 32, 4.6, 2.3)), X.navy, { w: 0.7 });
    o += holly(cx + 6 * s, cy - 29.4 * s, 0.32 * s, -90, k);
    o += eye2(cx - 5 * s, cy - 15 * s, 1.8 * s, 2.3 * s, k) + eye2(cx + 5 * s, cy - 15 * s, 1.8 * s, 2.3 * s, k);
    o += cheek(cx - 9.2 * s, cy - 8.6 * s, 2.8 * s, 1.9 * s, k) + cheek(cx + 9.2 * s, cy - 8.6 * s, 2.8 * s, 1.9 * s, k);
    o += k.p(t('M0 -12.2Q7 -11.6 12.5 -9.2Q7 -8 0 -8.4Q-1.6 -10.3 0 -12.2Z'), X.org, { w: 0.5 });
    o += k.s(t('M-3.4 -4.8Q0 -2.6 3.4 -4.8'), 0.8, X.dark);
    [9, 16, 23].forEach(function(y){ o += dot(cx, cy + y * s, 1.5 * s, X.dark, k, { keep: true, w: 0.3 }); });
    return I(o);
  }
  /* gấu bông: khung khoảng x ±19, y -27…32; acc: 'bow' nơ cổ | 'scarf' khăn */
  function bear(cx, cy, s, k, col, mz, acc){
    function t(d){ return TF(d, cx, cy, s); }
    col = col || X.tan; mz = mz || X.mz;
    var o = '';
    [-1, 1].forEach(function(m){ o += k.p(t(EA(m * 11.5, -20.5, 5.8)), col, { w: 0.7 }) + k.p(t(EA(m * 11.5, -20.5, 3.1)), mz, { w: 0.45 }); });
    [-1, 1].forEach(function(m){ o += k.p(t(EA(m * 8, 26.5, 6.6, 5)), col, { w: 0.7 }) + k.p(t(EA(m * 8, 27, 3.4, 2.6)), mz, { w: 0.4 }); });
    o += k.p(t(EA(0, 14.5, 14.5, 13.5)), col, { w: 0.75 }) + k.p(t(EA(0, 16.5, 8.5, 8)), mz, { w: 0.5 });
    o += k.p(t(EA(-14, 11, 5, 8.2, 30)), col, { w: 0.7 }) + k.p(t(EA(14, 11, 5, 8.2, -30)), col, { w: 0.7 });
    o += k.p(t(EA(0, -9, 15.5, 13.5)), col, { w: 0.8 });
    o += k.p(t(EA(0, -3.6, 6.6, 5)), mz, { w: 0.5 }) + k.p(t(EA(0, -5.8, 2.6, 1.9)), X.dark, { keep: true, w: 0.4 }) + hl(cx - 0.8 * s, cy - 6.4 * s, 0.6 * s);
    o += k.s(t('M0 -3.9V-2.3M-2.4 -1.5Q0 0.4 2.4 -1.5'), 0.7, X.dark);
    o += eye2(cx - 6 * s, cy - 11 * s, 1.8 * s, 2.3 * s, k) + eye2(cx + 6 * s, cy - 11 * s, 1.8 * s, 2.3 * s, k);
    o += cheek(cx - 10.5 * s, cy - 4.6 * s, 2.8 * s, 1.9 * s, k) + cheek(cx + 10.5 * s, cy - 4.6 * s, 2.8 * s, 1.9 * s, k);
    if (acc === 'scarf') o += k.p(t('M4 2L7.5 13L12 11.6L9 1Z'), X.red, { w: 0.5 }) + k.p(t(R(-11.5, -0.6, 23, 5.2, 2.6)), X.red, { w: 0.55 }) + k.s(t('M-5 -0.3V4.3M1 -0.3V4.3M7 -0.3V4.3'), 0.8, k.c ? '#fff' : null);
    else o += k.p(t('M0 2.2L-7.2 -1.8V6.2Z'), X.red, { w: 0.5 }) + k.p(t('M0 2.2L7.2 -1.8V6.2Z'), X.red, { w: 0.5 }) + k.p(t(EA(0, 2.2, 2.3)), X.redd, { w: 0.45 });
    return I(o);
  }
  /* bánh gừng: khung khoảng x ±21.5, y -23…29 */
  function ginger(cx, cy, s, k){
    function t(d){ return TF(d, cx, cy, s); }
    var ds = [EA(0, -14, 9), CAP(-14, -2, 14, -2, 7.4), R(-8.5, -8, 17, 22, 6), CAP(-5, 12, -9.5, 25, 7.6), CAP(5, 12, 9.5, 25, 7.6)].map(t), o = '';
    ds.forEach(function(d){ o += '<path d="' + d + '" fill="none" stroke="' + KS(k) + '" stroke-width="' + n(k.c ? 1.2 : 1.7) + '" stroke-linejoin="round"/>'; });
    ds.forEach(function(d){ o += '<path d="' + d + '" fill="' + k.f(X.ging) + '"/>'; });
    if (k.c) ds.forEach(function(d){ o += '<path d="' + d + '" fill="url(#' + k.id + 'v)"/>'; });
    o += k.s(t('M-16.2 -5Q-14.6 -2 -16.2 1M16.2 -5Q14.6 -2 16.2 1M-12.4 23Q-10 25 -7.4 24.2M12.4 23Q10 25 7.4 24.2'), 0.9, k.c ? '#fff' : null);
    o += dot(cx, cy - 2 * s, 1.6 * s, X.red, k, { w: 0.4 }) + dot(cx, cy + 5 * s, 1.6 * s, X.grn2, k, { w: 0.4 });
    o += k.p(t('M0 -6.4L-4.6 -9.2V-3.6Z'), X.red, { w: 0.4 }) + k.p(t('M0 -6.4L4.6 -9.2V-3.6Z'), X.red, { w: 0.4 });
    o += eye2(cx - 3.4 * s, cy - 15.6 * s, 1.3 * s, 1.7 * s, k) + eye2(cx + 3.4 * s, cy - 15.6 * s, 1.3 * s, 1.7 * s, k);
    o += cheek(cx - 6 * s, cy - 11.6 * s, 2 * s, 1.4 * s, k) + cheek(cx + 6 * s, cy - 11.6 * s, 2 * s, 1.4 * s, k);
    o += k.s(t('M-2.8 -10.6Q0 -8.4 2.8 -10.6'), 0.7, X.dark);
    return I(o);
  }
  /* ông Noel ngồi trên ống khói */
  function chimneySanta(x, y, k){
    var o = P2.ch('santa', x + 25, y - 6, 0.5, k);
    o += k.p(R(x + 3, y + 8, 44, 18, 1), X.brick, { w: 0.9 });
    if (k.c) [[6, 12], [22, 12], [34, 18.5], [12, 18.5]].forEach(function(p){ o += '<rect x="' + (x + p[0]) + '" y="' + (y + p[1]) + '" width="9" height="4" rx="1" fill="' + X.brick2 + '"/>'; });
    o += k.s('M' + (x + 3) + ' ' + (y + 17) + 'H' + (x + 47) + 'M' + (x + 14) + ' ' + (y + 8) + 'V' + (y + 17) + 'M' + (x + 30) + ' ' + (y + 8) + 'V' + (y + 17) + 'M' + (x + 22) + ' ' + (y + 17) + 'V' + (y + 26) + 'M' + (x + 38) + ' ' + (y + 17) + 'V' + (y + 26), 0.6, k.c ? '#f4d2c4' : null);
    o += k.p(R(x, y + 3, 50, 7, 1.5), X.brick, { w: 0.9 }) + k.p(cloudBar(x - 1, y - 0.5, 52, 6.5, 9), X.fur, { w: 0.6 });
    return I(o);
  }
  /* mặt ông Noel to (mẫu 1) */
  function bigFace(k){
    var o = k.p('M47 47Q49 8 98 6Q138 5 158 27L147 45Z', X.red, { w: 1 });
    [[66, 26], [84, 16], [104, 14], [124, 20], [80, 32], [114, 33], [140, 30]].forEach(function(p){ o += dot(p[0], p[1], 1.7, '#fff', k, { ns: k.c, w: 0.4 }); });
    o += peppermint(161, 30, 11.5, k);
    o += k.p(EA(95, 64, 40, 25), X.skin, { w: 1 });
    o += k.p(cloudBar(41, 35, 108, 14, 12), X.fur, { w: 0.9 });
    o += k.p(cloudE(80, 53, 6.6, 2.6, 7, 1.2), X.fur, { w: 0.5 }) + k.p(cloudE(110, 53, 6.6, 2.6, 7, 1.2), X.fur, { w: 0.5 });
    o += eye2(80, 62, 3, 3.8, k) + eye2(110, 62, 3, 3.8, k);
    o += cheek(65, 72, 7, 4.4, k) + cheek(125, 72, 7, 4.4, k);
    o += k.p('M87.5 95Q95 104.5 102.5 95Q95 98 87.5 95Z', '#d63b3b', { w: 0.6 });
    o += k.p(TF(MUST2, 95, 68.5, 2.15), X.fur, { w: 0.8 });
    o += nose(95, 71, 7.6, 6.4, k);
    return I(o);
  }

  /* =========== 1. MẶT ÔNG NOEL, RÂU LÀ KHUNG THƯ =========== */
  function faceBeard(k, t){
    var s = '', bd = cloud(95, 141, 84, 87, 36, 3, 0.42);
    s += Fr(k.p(bd, X.fur, { w: 1.1, sc: '#a9b6c4', sh: 0 }));
    s += bigFace(k);
    s += HS(t.dear, 28, 120, 9.5, k, X.redd, { mw: 134 });
    for (var y = 135; y <= 197; y += 15.5) s += WL(26, 164, y, k);
    var lw = Math.min(cw('D', t.love, 9), 60); s += HS(t.love, 34, 216, 9, k, X.redd) + WL(34 + lw + 4, 150, 216, k);
    s += flake(14, 16, 5, k) + flake(180, 70, 4, k) + flake(12, 224, 4.4, k) + star(180, 222, 3.4, k) + star(14, 46, 2.6, k) + spark(178, 50, 2.4, k);
    return s;
  }

  /* =========== 2. DẢI RÂU DÀI (2 thư / trang) =========== */
  function longBeard(k, t){
    var s = '';
    [[50, X.skin, X.red], [140, '#c98f62', X.grn]].forEach(function(c){
      var cx = c[0];
      var beard = cloud(cx, 142, 38, 82, 30, 2.4, 0.33);
      var hat = 'M' + (cx - 25) + ' 40Q' + (cx - 23) + ' 13 ' + cx + ' 12Q' + (cx + 23) + ' 13 ' + (cx + 25) + ' 40Z';
      s += Bg(P2.sticker([{ d: beard, fill: X.fur, flat: 1 }, { d: hat, fill: c[2] }, { d: cloudE(cx, 12, 5.6, 5.6, 8), fill: X.fur }, { d: EA(cx, 54, 24, 16), fill: c[1] }, { d: cloudBar(cx - 29, 34, 58, 10, 9), fill: X.fur }], k));
      s += ghost('f', beard) + ghost('i', EA(cx, 54, 24, 16));
      var d = '';
      [[-12, 30], [-2, 22], [10, 26], [4, 34]].forEach(function(p){ d += dot(cx + p[0], p[1], 1.3, '#fff', k, { ns: k.c, w: 0.35 }); });
      d += k.p(cloudE(cx - 8, 46.2, 3.6, 1.5, 6, 1.2), X.fur, { w: 0.4 }) + k.p(cloudE(cx + 8, 46.2, 3.6, 1.5, 6, 1.2), X.fur, { w: 0.4 });
      d += eye2(cx - 8, 51, 1.9, 2.4, k) + eye2(cx + 8, 51, 1.9, 2.4, k) + cheek(cx - 15, 57, 3.6, 2.3, k) + cheek(cx + 15, 57, 3.6, 2.3, k);
      d += k.p('M' + (cx - 3) + ' 69Q' + cx + ' 73.5 ' + (cx + 3) + ' 69Q' + cx + ' 70 ' + (cx - 3) + ' 69Z', '#d63b3b', { w: 0.45 });
      d += k.p(TF(MUST2, cx, 57.5, 1.15), X.fur, { w: 0.5 }) + nose(cx, 59, 3.6, 3, k);
      d += k.s('M' + (cx - 20) + ' 82Q' + (cx - 17) + ' 85 ' + (cx - 13) + ' 84M' + (cx + 13) + ' 84Q' + (cx + 17) + ' 85 ' + (cx + 20) + ' 82', 0.7, '#c8d3e0');
      s += I(d);
      s += HS(t.dear, cx - 30, 97, 8, k, X.redd, { mw: 60 });
      for (var y = 110; y <= 198; y += 11) s += DL(cx - 30, cx + 30, y, k);
      var fw = cw('D', t.from, 7); s += HS(t.from, cx - 29, 214, 7, k, X.grn) + WL(cx - 29 + fw + 3, cx + 26, 214, k);
      s += SC(cx, 231, 180);
    });
    return s;
  }

  /* =========== 3. NỀN NAVY VIỀN HOA VĂN =========== */
  function navy(k, t){
    var s = Bg(k.p(R(2, 2, 186, 231, 7), X.navy, { w: 0.9, sh: 0 }));
    function deco(x, y, i){ return i % 3 === 0 ? flake(x, y, 3.4, k, k.c ? '#fff' : null, 0.7) : i % 3 === 1 ? star(x, y, 2.6, k) : I(dot(x, y, 1.3, X.pink, k, { w: 0.4 })); }
    var i = 0, x, y;
    for (x = 12; x <= 178; x += 11) { s += deco(x, 7.5, i++) + deco(x, 227.5, i++); }
    for (y = 22; y <= 212; y += 11) { s += deco(7.5, y, i++) + deco(182.5, y, i++); }
    s += Fr(k.p(cloud(95, 117.5, 81, 106, 44, 1.5, 0.22), '#fffaf0', { w: 0.9, sh: 0 }));
    s += TT(t.title, 95, 32.5, 16, k, X.red, { a: 'middle', mw: 118 });
    var sw = Math.min(cw('D', t.sub, 7.5), 96) / 2; s += HS(t.sub, 95, 48.5, 7.5, k, X.grn, { a: 'middle', mw: 96 }) + sprig(95 - sw - 4, 46, -1, k) + sprig(95 + sw + 4, 46, 1, k);
    /* cột trái */
    s += heart(25, 58, 0.72, k) + TX(31, 60, 4.6, t.name, k); var nx = 31 + tw(t.name, 4.6) + 3; s += pill(nx, 53.5, 114 - nx, 9, k, X.navy);
    s += flake(25, 73, 2.6, k, X.pink) + TX(31, 75, 4.6, t.proud, k);
    s += box(22, 79, 92, 26, k, X.navy) + WL(27, 109, 91, k) + WL(27, 109, 100, k);
    s += star(25, 114, 2.6, k, X.grn2) + TX(31, 116, 4.6, t.wish, k);
    s += box(22, 120, 92, 40, k, X.navy) + WL(27, 109, 132, k) + WL(27, 109, 143, k) + WL(27, 109, 154, k);
    s += cookies(30, 174, k) + TX(47, 177, 4.4, t.treat, k);
    s += CBrow(47 + tw(t.treat, 4.4) + 4, 177, 4.4, [t.yes, t.no], 5, k);
    s += heart(25, 188, 0.72, k) + TX(31, 190, 4.6, t.thanks, k, X.redd, { w: 800 });
    s += box(22, 194, 146, 24, k, X.navy) + TX(26, 200.5, 3.8, t.pic, k, '#6b5b52');
    /* cột phải: cây thông, ông Noel, gấu trắng */
    s += I(k.p(EA(150, 166, 28, 3.2), X.ice, { w: 0.6, sh: 0 }));
    s += tree(150, 96, 0.8, k) + santa(137, 143, 0.5, k) + bear(166, 147, 0.62, k, '#fdfdff', '#e6edf6', 'scarf');
    s += flake(128, 62, 3, k) + spark(176, 120, 2, k);
    return s;
  }

  /* =========== 4. VIỀN DÂY ĐÈN MÀU =========== */
  function lightsLetter(k, t){
    var s = '', cols = [X.red, X.yel, X.blue, X.grn2, X.red, X.pink], i, j = 0, b = '';
    var wire = 'M4 9'; for (i = 0; i < 12; i++) wire += 'Q' + n(4 + (i + 0.5) * 15.17) + ' ' + (i % 2 ? 3 : 15) + ' ' + n(4 + (i + 1) * 15.17) + ' 9';
    var wl = 'M8 9'; for (i = 0; i < 7; i++) wl += 'Q' + (i % 2 ? 2 : 14) + ' ' + n(9 + (i + 0.5) * 15) + ' 8 ' + n(9 + (i + 1) * 15);
    var wr = 'M182 9'; for (i = 0; i < 7; i++) wr += 'Q' + (i % 2 ? 188 : 176) + ' ' + n(9 + (i + 0.5) * 15) + ' 182 ' + n(9 + (i + 1) * 15);
    s += I(k.s(wire, 0.9, '#2f6b45')) + I(k.s(wl, 0.9, '#2f6b45')) + I(k.s(wr, 0.9, '#2f6b45'));
    for (i = 0; i < 12; i++) b += bulb(n(4 + (i + 0.5) * 15.17), i % 2 ? 6.5 : 11.5, 90 + (i % 2 ? -14 : 14), cols[j++ % 6], k);
    s += I(b); b = '';
    for (i = 0; i < 7; i++) { s += I(bulb(i % 2 ? 5.6 : 10.4, n(9 + (i + 0.5) * 15), 0, cols[j++ % 6], k)) + I(bulb(i % 2 ? 184.4 : 179.6, n(9 + (i + 0.5) * 15), 180, cols[j++ % 6], k)); }
    s += TT(t.title, 76, 45, 14, k, X.red, { a: 'middle', mw: 80 });
    s += postmark(158, 40, 8, k);
    s += field(30, 68, 5, t.name, 168, k);
    var x = 30; s += TX(x, 83, 5, t.age1, k); x += tw(t.age1, 5) + 2; s += WL(x, x + 16, 84, k); x += 19; s += TX(x, 83, 5, t.age2, k);
    s += CBrow(32, 97, 4.6, [t.b1, t.b2, t.b3], 7, k);
    s += TX(30, 113, 5, t.gifts, k);
    for (var y = 128; y <= 170; y += 14) s += WL(y > 160 ? 60 : 30, 140, y, k, '#e7a19a');
    s += TT('HO', 166, 131, 13, k, X.red, { a: 'middle', rot: -8 }) + TT('HO', 158, 149, 13, k, X.red, { a: 'middle', rot: -8 }) + TT('HO', 166, 167, 13, k, X.red, { a: 'middle', rot: -8 });
    s += gift(18, 133, 17, 17, X.red, X.gold, k);
    s += TT(t.thanks, 104, 196, 12, k, X.red, { a: 'middle', mw: 80 });
    var fw = cw('D', t.from, 8); s += HS(t.from, 64, 219, 8, k, X.redd) + WL(64 + fw + 3, 140, 219, k);
    s += snowman(30, 194, 0.72, k);
    s += caneI('M163 230V199Q163 191 170 191Q177 191 177 198', k, 4.2) + caneI('M176 230V205Q176 197 183 197', k, 4.2);
    s += I(k.p(EA(165.5, 210, 4.6, 2.6, -20), X.sky, { w: 0.5 }) + k.p(EA(175, 210, 4.6, 2.6, 20), X.sky, { w: 0.5 }) + dot(170.2, 211, 1.9, X.blue, k));
    return s;
  }

  /* =========== 5. THƯ + PHONG BÌ GỬI BẮC CỰC =========== */
  function desk(k, t){
    var s = Bg(k.p(R(2, 2, 186, 231, 3), '#fff8ee', { ns: true }) + '<path d="' + R(4, 4, 182, 227, 3) + '" fill="none" stroke="' + (k.c ? X.red : '#777') + '" stroke-width=".6" stroke-dasharray="2.4 1.6"/>');
    s += santa(31, 37, 0.54, k);
    s += HS(t.pre, 112, 17.5, 7.5, k, X.grn, { a: 'middle', mw: 80 });
    s += TT(t.santa, 112, 40, 15, k, X.red, { a: 'middle', mw: 94 });
    s += hollyI(173, 16, 0.55, 20, k) + star(70, 14, 2.4, k) + star(160, 46, 2.2, k) + heart(178, 36, 0.55, k);
    s += Ln('<path d="M62 54H176" stroke="' + (k.c ? X.gold : '#999') + '" stroke-width=".8"/>');
    s += heart(24, 67, 0.6, k) + HS(t.dear, 30, 70, 8, k, X.redd, { mw: 140 });
    s += field(30, 82, 4.6, t.name, 166, k);
    s += TX(30, 94, 4.6, t.been, k);
    s += CBrow(32, 105, 4.3, [t.b1, t.b2, t.b3], 6, k);
    s += TX(30, 118, 4.6, t.wish, k);
    s += DL(30, 120, 129, k) + DL(30, 120, 140, k) + DL(30, 120, 151, k);
    var tw2 = cw('D', t.thanks, 8); s += HS(t.thanks, 30, 163, 8, k, X.redd) + heart(30 + tw2 + 6, 160, 0.7, k);
    s += bear(159, 136, 0.96, k, X.tan, X.mz, 'bow') + gift(131, 158, 13, 13, X.grn2, X.red, k);
    /* đường cắt rời phong bì */
    s += Ln('<path d="M4 172H186" stroke="#2d2d2d" stroke-width=".75" stroke-dasharray="2.4 1.5"/>') + Bg(SC(12, 172, 0)) + Tt(T(90, 168.6, 2.8, t.cut, { a: 'start', f: '#888', w: 700 }));
    /* phong bì */
    s += Bg(k.p(R(8, 176, 174, 53, 2), '#fffdf8', { w: 0.6, sc: '#e3c9a8', sh: 0 }));
    var st = ''; for (var i = 0; i < 29; i++) { var xx = 8 + i * 6; st += k.p('M' + xx + ' 176H' + (xx + 3) + 'L' + (xx + 1) + ' 179H' + (xx - 2) + 'Z', i % 2 ? X.blue : X.red, { ns: true }); }
    s += I(st);
    s += ribbon(36, 184, t.sender.length * 2.3 + 13, 7, X.grn, t.sender, k, 3.4);
    s += box(14, 196, 74, 30, k, X.red, 5) + heart(51, 196, 0.66, k);
    s += field(18, 207, 4.2, t.nm, 84, k) + field(18, 219, 4.2, t.ag, 60, k);
    s += I(stamp(159, 182, 21, 25, k)) + santa(169.5, 195.5, 0.2, k);
    s += postmark(144, 192, 6, k);
    s += TX(100, 207, 4.2, t.to, k, X.redd, { w: 800 }) + TX(100, 215.5, 4.6, t.a1, k, X.redd, { w: 800 }) + TX(100, 223.5, 4, t.a2, k, X.redd);
    return s;
  }

  /* =========== 6. NỀN XANH LÁ, ỐNG KHÓI, TUẦN LỘC, NGƯỜI TUYẾT =========== */
  function green(k, t){
    var s = Bg(k.p(R(2, 2, 186, 231, 7), X.grn, { w: 0.9, sh: 0 }));
    [[9, 80], [181, 96], [9, 130], [181, 150], [9, 106], [181, 122], [9, 176]].forEach(function(p, i){ s += i % 2 ? flake(p[0], p[1], 3.2, k, k.c ? '#fff' : null, 0.7) : star(p[0], p[1], 2.6, k); });
    s += Fr(k.p(cloud(95, 122, 81, 108, 44, 2.2, 0.26), '#fffdf7', { w: 0.9, sh: 0 }));
    s += chimneySanta(6, 32, k);
    s += deer(166, 33, 0.6, k);
    s += TT(t.t1, 102, 31, 11, k, X.redd, { a: 'middle', mw: 72 }) + TT(t.t2, 102, 52, 14, k, X.red, { a: 'middle', mw: 78 });
    s += field(26, 70, 4.6, t.name, 104, k) + field(112, 70, 4.6, t.age, 166, k);
    s += field(26, 82, 4.6, t.date, 166, k);
    s += HS(t.dear, 26, 97, 8.5, k, X.redd);
    s += TX(26, 108, 4.2, t.good, k) + WL(26, 166, 120, k);
    s += TX(26, 133, 4.8, t.wish, k, X.redd, { w: 800 });
    [1, 2, 3].forEach(function(nm, i){ var yy = 145 + i * 11; s += TX(28, yy, 4.6, String(nm), k, X.redd, { w: 800 }) + WL(34, 126, yy + 0.8, k); });
    s += TX(26, 181, 4.8, t.leave, k, X.redd, { w: 800 });
    s += CBrow(28, 193, 4.2, [t.l1, t.l2, t.l3], 5, k);
    var tw2 = Math.min(cw('D', t.thanks, 7.5), 96); s += HS(t.thanks, 26, 209, 7.5, k, X.redd, { mw: 96 }) + WL(26 + tw2 + 3, 124, 209, k);
    /* người tuyết cầm biển */
    s += I(k.s('M146 193L148 163', 1.6, X.twig)) + Fr(k.p(R(130, 150, 36, 13, 2), '#f6deb0', { w: 0.8 })) + TX(148, 158.6, 3.6, t.sign, k, X.redd, { a: 'middle', w: 800 });
    s += snowman(166, 199, 0.66, k);
    s += gift(139, 214, 14, 14, X.red, X.gold, k) + gift(150, 220, 9, 9, X.blue, X.yel, k);
    return s;
  }

  /* =========== 7. CHỮ TO, ÔNG NOEL LÓ GÓC, BIỂN BẮC CỰC =========== */
  function bigTitle(k, t){
    var s = '';
    s += TT(t.t1, 12, 31, 19, k, X.dark, { mw: 62 }) + TT(t.t2, 14, 68, 28, k, X.red, { mw: 98 });
    s += postmark(114, 16, 8.5, k, t.np.length > 7 ? 'N. POLE' : t.np);
    s += santa(153, 47, 0.8, k);
    s += I(k.s('M120 79H186', 1.1, X.dark));
    [[134, -1], [172, 1]].forEach(function(p){ s += I(k.p(cloudBar(p[0] - 7.5, 72, 15, 5.5, 4), X.fur, { w: 0.6 }) + k.p(EA(p[0], 80, 7, 5.2), X.grn, { w: 0.7 }) + k.p(EA(p[0] + p[1] * 5.5, 77.6, 2.4, 3.4, p[1] * 30), X.grn, { w: 0.5 })); });
    s += star(118, 46, 2.6, k) + heart(120, 58, 0.6, k) + star(180, 100, 2.6, k) + heart(12, 134, 0.7, k) + star(182, 144, 2.6, k) + heart(10, 174, 0.7, k);
    s += field(18, 96, 5, t.name, 172, k);
    s += TX(18, 110, 4.8, t.been, k);
    s += CBrow(20, 122, 4.5, [t.b1, t.b2, t.b3], 7, k);
    s += star(21, 136, 2.4, k) + TX(26, 138, 4.8, t.wish, k);
    for (var y = 151; y <= 175; y += 12) s += WL(18, 174, y, k, '#e7a19a');
    s += gift(24, 213, 18, 18, X.red, X.gold, k) + gift(42, 217, 12, 12, X.blue, X.yel, k) + gift(30, 196, 12, 11, X.grn2, X.red, k);
    s += TT(t.thanks, 96, 196, 10.5, k, X.red, { a: 'middle', mw: 88 }) + heart(96, 208, 0.7, k);
    var lw = cw('D', t.love, 8); s += HS(t.love, 62, 219, 8, k, X.redd) + WL(62 + lw + 3, 134, 219, k);
    /* biển Bắc Cực */
    s += Bg(cane('M167 230V190', k, 4.6));
    s += I(k.p('M146 186Q148 180 156 182Q164 178 172 182Q180 179 186 185V187H146Z', X.fur, { w: 0.7 })) + Fr(k.p(R(146, 184, 40, 14, 2), '#8a5a32', { w: 0.9 }));
    s += Tt(T(166, 193.6, t.np.length > 7 ? 3.8 : 4.4, t.np, { f: k.c ? '#fff' : '#1d1d1d', w: 800 }));
    s += I(k.s('M2 229Q40 224 80 229Q120 233 188 226', 0.8, '#9cc7e6'));
    return s;
  }

  /* =========== 8. VIỀN HÌNH VẼ NHỎ (DOODLE) =========== */
  function doodle(k, t){
    var s = '';
    s += santa(21, 22, 0.4, k) + deer(172, 24, 0.46, k);
    s += hollyI(56, 13, 0.55, -90, k) + star(80, 11, 2.8, k) + flake(98, 11, 3.2, k) + star(116, 13, 2.2, k) + star(134, 10, 2.6, k);
    s += caneI('M13 82V64Q13 58 18 58Q23 58 23 63', k, 3.4) + I(k.p(EA(11, 70, 3, 1.8, -20), X.grn2, { w: 0.5 }) + k.p(EA(17, 70, 3, 1.8, 20), X.grn2, { w: 0.5 }) + dot(14, 70.5, 1.3, X.red, k, { w: 0.4 }));
    s += gift(15, 107, 16, 16, X.grn2, X.red, k) + tree(15, 150, 0.42, k) + sock(19, 196, 0.5, k);
    s += hollyI(177, 68, 0.48, -90, k) + ginger(176, 104, 0.52, k) + caneI('M176 152V136Q176 130 181 130Q186 130 186 135', k, 3.4) + gift(176, 170, 15, 15, X.red, X.grn2, k);
    s += snowman(172, 208, 0.52, k);
    [[10, 40], [184, 48], [8, 124], [184, 120], [10, 172], [184, 186], [42, 224], [150, 226]].forEach(function(p, i){ s += i % 2 ? flake(p[0], p[1], 2.6, k) : star(p[0], p[1], 2.1, k); });
    s += TT(t.title, 96, 44, 15, k, X.red, { a: 'middle', mw: 104 });
    s += field(32, 60, 4.8, t.name, 156, k);
    s += TX(32, 74, 4.8, t.been, k);
    s += CBrow(34, 86, 4.3, [t.b1, t.b2, t.b3], 6, k);
    s += TX(32, 101, 4.8, t.wish, k);
    for (var y = 114; y <= 180; y += 11) s += WL(32, 156, y, k);
    s += TX(32, 195, 4.4, t.hope, k, null, { w: 700 });
    var lw = cw('D', t.love, 8); s += HS(t.love, 32, 211, 8, k, X.redd) + WL(32 + lw + 3, 148, 211, k);
    s += sprig(80, 225, -1, k) + heart(95, 225, 0.8, k) + sprig(110, 225, 1, k);
    return s;
  }

  /* =========== 9. VIỀN CHẤM BI ĐỎ, Ô VẼ QUÀ =========== */
  function polka(k, t){
    var s = '', x, y, d = '';
    s += Bg(k.p(R(2, 2, 186, 231, 6), X.red, { w: 0.9, sh: 0 }));
    for (x = 12; x <= 178; x += 12) d += '<circle cx="' + x + '" cy="7.8" r="3.9" fill="#fff" stroke="' + KS(k) + '" stroke-width=".55"/><circle cx="' + x + '" cy="227.2" r="3.9" fill="#fff" stroke="' + KS(k) + '" stroke-width=".55"/>';
    for (y = 22; y <= 214; y += 12) d += '<circle cx="7.8" cy="' + y + '" r="3.9" fill="#fff" stroke="' + KS(k) + '" stroke-width=".55"/><circle cx="182.2" cy="' + y + '" r="3.9" fill="#fff" stroke="' + KS(k) + '" stroke-width=".55"/>';
    s += Bg(d) + Fr('<path d="' + R(14, 14, 162, 207, 7) + '" fill="#fff" stroke="' + KS(k) + '" stroke-width=".9"/>');
    s += TT(t.title, 22, 34, 13, k, X.red, { mw: 98 });
    s += gift(135, 29, 15, 15, X.yel, X.red, k) + sock(162, 30.5, 0.46, k);
    s += TX(22, 51, 5, t.name, k); var px = 22 + tw(t.name, 5) + 3; s += pill(px, 44, 168 - px, 10, k);
    s += TX(22, 67, 5, t.age1, k); px = 22 + tw(t.age1, 5) + 3; s += pill(px, 60, 40, 10, k) + TX(px + 43, 67, 5, t.age2, k);
    s += TX(22, 83, 5, t.live, k); px = 22 + tw(t.live, 5) + 3; s += pill(px, 76, 128 - px, 10, k);
    s += TX(22, 98, 4.8, t.been, k);
    var nw = tw(t.nice, 4.4) + 6, gw = tw(t.naughty, 4.4) + 6;
    s += ckBox(26, 108.6, 7.2, k) + Fr(k.p(R(37, 102, nw, 9, 1.2), '#f3dfc6', { w: 0.6, sh: 0 })) + TX(40, 108.6, 4.4, t.nice, k);
    var nx = 37 + nw + 8;
    s += ckBox(nx, 108.6, 7.2, k) + Fr(k.p(R(nx + 11, 102, gw, 9, 1.2), '#f8c9c4', { w: 0.6, sc: X.red, sh: 0 })) + TX(nx + 14, 108.6, 4.4, t.naughty, k);
    s += tree(156, 102, 0.5, k);
    s += TX(22, 129, 4.8, t.wish, k);
    s += box(66, 135, 102, 48, k, INK, 7) + Tt(T(117, 161, 3.2, t.draw, { f: '#b5b5b5', w: 600 }));
    s += I(k.p('M22 182Q18 174 24 168L22 164Q26 161 30 164L28 168Q34 174 30 182Z', '#c4874c', { w: 0.7 }) + k.p(STAR(26, 175, 2.6, 0, 0.46), X.gold, { w: 0.4 }));
    s += santa(44, 157, 0.52, k);
    s += HS(t.thanks, 95, 196, 7.6, k, X.redd, { a: 'middle', mw: 144 });
    s += milk(27, 204, k) + cookies(48, 214, k);
    var lw = cw('D', t.love, 8); s += HS(t.love, 68, 215, 8, k, X.redd) + pill(68 + lw + 4, 206, 168 - 68 - lw - 4, 10, k);
    return s;
  }

  /* =========== 0. THƯ CHỌN QUÀ (vẽ lại mẫu 'thu-noel-chon-qua') =========== */
  function pick(k, en){
    var s = '';
    s += Bg(k.p(R(5, 3, 180, 228, 7), '#f2faf4', { w: 2.4, sc: X.grn, sh: 0 }) + (k.c ? '' : '<path d="' + R(5, 3, 180, 228, 7) + '" fill="none" stroke="#1d1d1d" stroke-width="1.6"/>'));
    s += Bg('<path d="' + R(9, 7, 172, 220, 5) + '" fill="none" stroke="' + (k.c ? X.red : '#555') + '" stroke-width=".7" stroke-dasharray="2.2 1.6"/>');
    s += hollyI(14, 12, 0.8, 45, k) + hollyI(176, 12, 0.8, 135, k) + hollyI(14, 222, 0.8, -45, k) + hollyI(176, 222, 0.8, -135, k);
    s += santa(37, 28, 0.42, k);
    s += TT(en ? 'Dear Santa,' : 'Ông già Noel thân mến,', 108, 22, 12, k, X.red, { a: 'middle', mw: 84 });
    s += HS(en ? 'I would love this present:' : 'Con mong có món quà này:', 108, 35, 6.8, k, X.grn, { a: 'middle' });
    s += Tt(T(108, 42.5, 3.3, en ? 'I put a tick next to the present I like best.' : 'Con tích vào ô trước món quà con thích nhất.', { f: '#777', w: 600 }));
    s += spark(164, 18, 2.2, k) + flake(170, 36, 3, k);
    var items = [['teddy', 'Gấu bông', 0.98], ['doll', 'Búp bê'], ['car', 'Ô tô'], ['ball', 'Quả bóng'], ['book', 'Sách'], ['crayons', 'Bộ màu'], ['xylo', 'Đàn'], ['bike', 'Xe đạp'], ['dino', 'Khủng long', 0.9]];
    if (en) ['Teddy bear', 'Doll', 'Car', 'Ball', 'Book', 'Crayons', 'Xylophone', 'Bike', 'Dinosaur'].forEach(function(w, i){ items[i][1] = w; });
    var bg = ['#fff0ee', '#eef7ff', '#fff7dc'], bc = [X.red, X.blue, X.golk];
    items.forEach(function(it, i){
      var cx = i % 3, cy = Math.floor(i / 3), x = 14 + cx * 57, y = 47 + cy * 55, ci = (cx + cy) % 3;
      s += Fr(k.p(R(x, y, 52, 51, 5), bg[ci], { w: 0.9, sc: bc[ci], sh: 0 }));
      s += I(G.ch(it[0], x + 26, y + 18, it[2] || 1.0, k));
      s += ckBox(x + 5, y + 47, 8.5, k) + TX(x + 17, y + 46.3, 4.4, it[1], k, null, { w: 800 });
    });
    s += star(31, 215.5, 2.6, k) + TX(36, 217.6, 4.8, en ? 'My name is:' : 'Con tên là:', k, X.grn, { w: 800 }) + WL(36 + tw(en ? 'My name is:' : 'Con tên là:', 4.8) + 3, 156, 218, k);
    return s;
  }

  /* ---------- chữ (bé viết gửi ông già Noel, xưng con – ông) ---------- */
  var TXT = {
    faceBeard: [{ dear: 'Gửi ông già Noel thân yêu,', love: 'Con yêu ông,' }, { dear: 'Dear Father Christmas,', love: 'Love,' }],
    longBeard: [{ dear: 'Ông già Noel ơi,', from: 'Tên con:' }, { dear: 'Dear Santa,', from: 'From:' }],
    navy: [{ title: 'Ông già Noel kính mến,', sub: 'Năm nay con rất ngoan!', name: 'Con tên là:', proud: 'Năm nay con tự hào vì:', wish: 'Những món quà con mong:', treat: 'Con sẽ để bánh cho ông:', yes: 'Có', no: 'Không', thanks: 'Con cảm ơn ông!', pic: 'Tranh hoặc chữ ký của con:' },
      { title: 'Dearest Santa,', sub: 'I’ve been good this year!', name: 'My name is:', proud: 'This year I am proud of:', wish: 'My wish list:', treat: 'I will leave you a treat:', yes: 'Yes', no: 'No', thanks: 'Thank you, Santa!', pic: 'My picture or signature:' }],
    lights: [{ title: 'Ông già Noel yêu thương!', name: 'Con tên là', age1: 'Con', age2: 'tuổi, năm nay con đã:', b1: 'Rất ngoan', b2: 'Ngoan', b3: 'Hơi nghịch', gifts: 'Con rất muốn có những món quà:', thanks: 'Con cảm ơn ông!', from: 'Thương ông,' },
      { title: 'Hello Santa!', name: 'My name is', age1: 'I am', age2: 'years old. This year I have been:', b1: 'Very good', b2: 'Good', b3: 'A little cheeky', gifts: 'For Christmas I would really love:', thanks: 'Thank you!', from: 'Love from' }],
    desk: [{ pre: 'Thư gửi', santa: 'Ông già Noel', dear: 'Con chào ông ạ!', name: 'Con tên là', been: 'Năm nay con đã:', b1: 'Ngoan', b2: 'Rất cố gắng', b3: 'Đôi khi nghịch', wish: 'Điều con mong ước Giáng sinh này:', thanks: 'Con cảm ơn ông!', cut: 'cắt rời phong bì', sender: 'NGƯỜI GỬI', nm: 'Tên:', ag: 'Tuổi:', to: 'Gửi tới:', a1: 'Ông già Noel', a2: 'Làng Giáng sinh, Bắc Cực' },
      { pre: 'A Letter to', santa: 'Santa Claus', dear: 'Hello, Santa!', name: 'My name is', been: 'This year I have been:', b1: 'Nice', b2: 'Tried my best', b3: 'Sometimes naughty', wish: 'What I would like for Christmas:', thanks: 'Thank you, Santa!', cut: 'cut out the envelope', sender: 'FROM', nm: 'Name:', ag: 'Age:', to: 'To:', a1: 'Santa Claus', a2: 'Christmas Village, North Pole' }],
    green: [{ t1: 'Lá thư gửi', t2: 'ông già Noel', name: 'Tên:', age: 'Tuổi:', date: 'Ngày:', dear: 'Con chào ông già Noel!', good: 'Năm nay con đã ngoan và biết giúp đỡ mọi người.', wish: 'Điều ước Giáng sinh của con:', leave: 'Con sẽ để lại cho ông:', l1: 'Bánh quy', l2: 'Sữa', l3: 'Cà rốt cho tuần lộc', thanks: 'Con cảm ơn ông! Thương ông,', sign: 'Bắc Cực' },
      { t1: 'A Letter', t2: 'to Santa', name: 'Name:', age: 'Age:', date: 'Date:', dear: 'Hi there, Santa!', good: 'This year I have been kind and helpful.', wish: 'My wishes for Christmas:', leave: 'I will leave:', l1: 'Cookies', l2: 'Milk', l3: 'Carrots for reindeer', thanks: 'Thank you, Santa! Love from', sign: 'North Pole' }],
    bigTitle: [{ t1: 'Ông già', t2: 'Noel ơi!', np: 'BẮC CỰC', name: 'Con tên là', been: 'Năm nay con đã:', b1: 'Rất ngoan', b2: 'Khá ngoan', b3: 'Hơi nghịch một chút', wish: 'Giáng sinh này, con rất muốn có…', thanks: 'Con cảm ơn ông già Noel!', love: 'Thương ông,' },
      { t1: 'Dear', t2: 'Santa!', np: 'NORTH POLE', name: 'My name is', been: 'This year I have been…', b1: 'Very good', b2: 'Mostly good', b3: 'A little bit naughty', wish: 'For Christmas, I would love…', thanks: 'Thank you, Santa!', love: 'Love from' }],
    doodle: [{ title: 'Gửi ông già Noel', name: 'Con tên là', been: 'Năm nay con đã:', b1: 'Ngoan', b2: 'Rất ngoan', b3: 'Hơi nghịch một chút!', wish: 'Năm nay con rất muốn có…', hope: 'Con chúc ông thật vui ở Bắc Cực!', love: 'Thương ông rất nhiều,' },
      { title: 'To Santa, with love', name: 'My name is', been: 'This year I have been…', b1: 'Good', b2: 'Very good', b3: 'A little bit cheeky!', wish: 'This year I would really like…', hope: 'I hope you have a lovely time at the North Pole!', love: 'Lots of love,' }],
    polka: [{ title: 'Ông già Noel quý mến,', name: 'Con tên là', age1: 'Con', age2: 'tuổi.', live: 'Con sống ở', been: 'Năm nay con đã:', nice: 'rất ngoan', naughty: 'hơi nghịch', wish: 'Giáng sinh này, ông mang cho con nhé:', draw: 'Con vẽ món quà con mong ước', thanks: 'Con cảm ơn ông và chúc ông Giáng sinh vui vẻ!', love: 'Thương ông,' },
      { title: 'Hi Santa!', name: 'My name is', age1: 'I am', age2: 'years old.', live: 'I live in', been: 'This year, I have been really:', nice: 'nice', naughty: 'naughty', wish: 'For Christmas, please bring me:', draw: 'I drew the present I wish for', thanks: 'Thank you and Merry Christmas!', love: 'Love,' }]
  };
  var FN = { faceBeard: faceBeard, longBeard: longBeard, navy: navy, lights: lightsLetter, desk: desk, green: green, bigTitle: bigTitle, doodle: doodle, polka: polka };
  function pages(key){ return [P2.W(function(k){ return FN[key](k, TXT[key][0]); }), P2.W(function(k){ return FN[key](k, TXT[key][1]); })]; }
  var LANG = ['Tiếng Việt', 'English'];
  var list = [
    { id: 'thu-noel-mat-rau', name: 'Thư mặt ông Noel, râu là khung thư', tag: 'Thư · Việt / Anh', steps: ['Tô màu ông Noel', 'Bé viết hoặc cô viết hộ', 'Ký tên, gửi ông Noel'], pages: pages('faceBeard'), sub: LANG, noLegend: true },
    { id: 'thu-noel-rau-dai', name: 'Thư dải râu dài (2 thư/trang)', tag: 'Thư cắt · Việt / Anh', steps: ['Tô màu, cắt theo nét đứt', 'Viết điều ước lên râu', 'Ký tên, gửi ông Noel'], pages: pages('longBeard'), sub: LANG, noLegend: true },
    { id: 'thu-noel-nen-navy', name: 'Thư nền navy, gấu trắng', tag: 'Thư · Việt / Anh', steps: ['Điền tên, điều tự hào', 'Ghi danh sách quà', 'Vẽ tranh hoặc ký tên'], pages: pages('navy'), sub: LANG, noLegend: true },
    { id: 'thu-noel-day-den', name: 'Thư viền dây đèn, HO HO HO', tag: 'Thư · Việt / Anh', steps: ['Điền tên, tuổi', 'Tích ô, ghi món quà', 'Tô màu, gửi ông Noel'], pages: pages('lights'), sub: LANG, noLegend: true },
    { id: 'thu-noel-phong-bi', name: 'Thư kèm phong bì gửi Bắc Cực', tag: 'Thư + phong bì · Việt / Anh', steps: ['Điền thư, tích ô', 'Cắt rời phong bì', 'Ghi người gửi, gửi thư'], pages: pages('desk'), sub: LANG, noLegend: true },
    { id: 'thu-noel-nen-xanh', name: 'Thư nền xanh, ống khói', tag: 'Thư · Việt / Anh', steps: ['Điền tên, tuổi, ngày', 'Ghi 3 điều ước', 'Tích món để lại cho ông'], pages: pages('green'), sub: LANG, noLegend: true },
    { id: 'thu-noel-chu-to', name: 'Thư chữ to, biển Bắc Cực', tag: 'Thư · Việt / Anh', steps: ['Điền tên, tích ô', 'Viết món quà mong muốn', 'Tô màu, ký tên'], pages: pages('bigTitle'), sub: LANG, noLegend: true },
    { id: 'thu-noel-doodle', name: 'Thư viền hình vẽ nhỏ', tag: 'Thư · Việt / Anh', steps: ['Tô màu các hình viền', 'Điền tên, viết điều ước', 'Ký tên, gửi ông Noel'], pages: pages('doodle'), sub: LANG, noLegend: true },
    { id: 'thu-noel-cham-bi', name: 'Thư viền chấm bi, vẽ quà', tag: 'Thư · Việt / Anh', steps: ['Điền tên, tuổi, nơi ở', 'Tích ngoan hay nghịch', 'Vẽ món quà mong muốn'], pages: pages('polka'), sub: LANG, noLegend: true }
  ];
  var ev = THD.events.filter(function(e){ return e.id === 'giang-sinh'; })[0]; if (!ev) return;
  var at = -1; ev.tpls.forEach(function(x, i){ if (x.id === 'thu-noel-chon-qua') at = i; });
  if (at >= 0) ev.tpls[at].pages = [P2.W(function(k){ return pick(k); }), P2.W(function(k){ return pick(k, true); })];
  /* chèn ngay sau 'thu-noel-chon-qua' */
  if (at < 0) ev.tpls = ev.tpls.concat(list);
  else ev.tpls = ev.tpls.slice(0, at + 1).concat(list, ev.tpls.slice(at + 1));
})();
