/* Hình minh hoạ chính (hero) trang Lịch nghỉ lễ
   window.LNHERO[k][i](o) → chuỗi <svg viewBox="0 0 800 800">, k: van-hoa · duong-lich · tet · gio-to · 30-4 · 2-9, i: 0..2
   o.bg = true (mặc định): có nền tròn mềm phía sau · o.bg = false: nền trong suốt, viền sticker trắng để đặt lên khối màu đậm.
   Mỗi lần gọi sinh bộ id riêng trong <defs>. */
(function(){
  var C = 0;
  function n(v){ return Math.round(v * 10) / 10; }
  function tf(x, y, k, r){ return 'translate(' + n(x) + ' ' + n(y) + ')' + (r ? ' rotate(' + r + ')' : '') + (k != null && k !== 1 ? ' scale(' + k + ')' : ''); }
  function G(s, x, y, k, r, ex){ return '<g transform="' + tf(x, y, k, r) + '"' + (ex || '') + '>' + s + '</g>'; }
  function P(d, f, ex){ return '<path d="' + d + '" fill="' + f + '"' + (ex || '') + '/>'; }
  function E(cx, cy, rx, ry, f, ex){ return '<ellipse cx="' + n(cx) + '" cy="' + n(cy) + '" rx="' + n(rx) + '" ry="' + n(ry) + '" fill="' + f + '"' + (ex || '') + '/>'; }
  function O(cx, cy, r, f, ex){ return '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r) + '" fill="' + f + '"' + (ex || '') + '/>'; }
  function Rc(x, y, w, h, rx, f, ex){ return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" rx="' + n(rx) + '" fill="' + f + '"' + (ex || '') + '/>'; }
  function Ln(x1, y1, x2, y2, c, w, ex){ return '<line x1="' + n(x1) + '" y1="' + n(y1) + '" x2="' + n(x2) + '" y2="' + n(y2) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"' + (ex || '') + '/>'; }
  function S(d, c, w, ex){ return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (ex || '') + '/>'; }
  function pts(cx, cy, R, r, k, rot){ var p = []; k = k || 5; rot = rot == null ? -90 : rot; for (var i = 0; i < k * 2; i++) { var a = (rot + i * 180 / k) * Math.PI / 180, q = i % 2 ? r : R; p.push(n(cx + Math.cos(a) * q) + ',' + n(cy + Math.sin(a) * q)); } return p.join(' '); }
  function star(cx, cy, R, f, ex, r, k){ return '<polygon points="' + pts(cx, cy, R, r == null ? R * .382 : r, k) + '" fill="' + f + '"' + (ex || '') + '/>'; }
  function spark(x, y, r, c, op){ return G('<path d="M0 ' + -r + 'Q' + n(r * .16) + ' ' + n(-r * .16) + ' ' + r + ' 0Q' + n(r * .16) + ' ' + n(r * .16) + ' 0 ' + r + 'Q' + n(-r * .16) + ' ' + n(r * .16) + ' ' + -r + ' 0Q' + n(-r * .16) + ' ' + n(-r * .16) + ' 0 ' + -r + 'Z" fill="' + c + '"/>', x, y, 1, 0, op != null ? ' opacity="' + op + '"' : ''); }
  function bz(t, a, b, c){ var u = 1 - t; return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]]; }
  function mir(s){ return '<g transform="translate(800 0) scale(-1 1)">' + s + '</g>'; }

  /* ---- bộ defs riêng cho từng lần gọi ---- */
  function Ctx(o){
    var p = 'lnh' + (++C) + 'x', seen = {}, list = [], d = { bg: !(o && o.bg === false) };
    function add(k, s){ if (!seen[k]) { seen[k] = 1; list.push(s); } return 'url(#' + p + k + ')'; }
    function st(cs){ return cs.map(function(c, i){ var a = typeof c === 'string' ? [c] : c, off = a[2] != null ? a[2] : (cs.length < 2 ? 0 : i / (cs.length - 1)); return '<stop offset="' + Math.round(off * 1000) / 1000 + '" stop-color="' + a[0] + '"' + (a[1] != null ? ' stop-opacity="' + a[1] + '"' : '') + '/>'; }).join(''); }
    d.L = function(k, cs, x1, y1, x2, y2, user){ if (x1 == null) { x1 = 0; y1 = 0; x2 = 0; y2 = 1; } return add(k, '<linearGradient id="' + p + k + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + (user ? ' gradientUnits="userSpaceOnUse"' : '') + '>' + st(cs) + '</linearGradient>'); };
    d.H = function(k, cs){ return d.L(k, cs, 0, 0, 1, 0); };
    d.R = function(k, cs, cx, cy, r, fx, fy, user){ cx = cx == null ? .5 : cx; cy = cy == null ? .5 : cy; r = r == null ? .5 : r; return add(k, '<radialGradient id="' + p + k + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + (fx != null ? ' fx="' + fx + '" fy="' + fy + '"' : '') + (user ? ' gradientUnits="userSpaceOnUse"' : '') + '>' + st(cs) + '</radialGradient>'); };
    d.def = function(k, s){ return add(k, s.replace(/@ID/g, p + k)); };
    d.id = function(k){ return p + k; };
    d.out = function(){ return '<defs>' + list.join('') + '</defs>'; };
    return d;
  }

  /* nền tròn mềm (bg) */
  var DISC = {
    tet: ['#FFF6EA', '#FFE3CF', '#FFD0B8'], 'duong-lich': ['#4257C4', '#26338A', '#18215E'], 'van-hoa': ['#FFF7E8', '#FFE7C2', '#FAD49C'],
    'gio-to': ['#F2FAEA', '#DDF1CF', '#C4E6B2'], '30-4': ['#FFF5EC', '#FFE2D2', '#FFCDB8'], '2-9': ['#FFF8E4', '#FFEBB8', '#FFDA8A'],
    sky: ['#F4FBFF', '#D9F0FB', '#BFE3F5'], night: ['#3B56B8', '#24357F', '#16205A']
  };
  function mk(o, disc, fn){
    var d = Ctx(o), r = fn(d), back = '', main = r, front = '';
    if (typeof r !== 'string') { back = r[0] || ''; main = r[1] || ''; front = r[2] || ''; }
    var clip = r && r[3] && d.bg;
    var bgS = '';
    if (d.bg) {
      var c = DISC[disc] || DISC.tet;
      bgS = O(400, 400, 378, d.R('disc', [c[0], c[1], c[2]], .5, .42, .62)) +
        O(400, 400, 350, 'none', ' stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-dasharray="2 14" stroke-linecap="round"');
      d.def('fx', '<filter id="@ID" x="-20%" y="-20%" width="140%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="9"/><feOffset dy="12" result="b"/><feFlood flood-color="#3b1408" flood-opacity=".2"/><feComposite in2="b" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>');
    } else {
      d.def('fx', '<filter id="@ID" x="-20%" y="-20%" width="140%" height="150%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="9" result="d"/><feGaussianBlur in="d" stdDeviation="2" result="ds"/><feComponentTransfer in="ds" result="dd"><feFuncA type="linear" slope="3" intercept="-.6"/></feComponentTransfer><feGaussianBlur in="dd" stdDeviation="10"/><feOffset dy="14" result="sb"/><feFlood flood-color="#000" flood-opacity=".28"/><feComposite in2="sb" operator="in" result="sh"/><feFlood flood-color="#fff"/><feComposite in2="dd" operator="in" result="w"/><feMerge><feMergeNode in="sh"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter>');
    }
    return '<svg viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">' + d.out() + bgS + (clip ? '<clipPath id="' + d.id('cp') + '"><circle cx="400" cy="400" r="378"/></clipPath><g clip-path="url(#' + d.id('cp') + ')">' : '') + back + '<g filter="url(#' + d.id('fx') + ')">' + main + '</g>' + front + (clip ? '</g>' : '') + '</svg>';
  }
  function ground(d, x, y, rx, ry){ return E(x, y, rx, ry, d.bg ? '#7a2e14' : '#000', ' opacity="' + (d.bg ? .12 : .18) + '"'); }

  /* ====================== thành phần ====================== */
  function gold(d){ return d.R('gold', ['#FFF7C9', '#FFD84A', '#F2A900', '#C98200'], .38, .3, .8); }
  function goldL(d){ return d.L('goldL', ['#FFE992', '#F6B90E', '#D99100']); }

  /* cành cây thuôn: bezier bậc 2, nét to → nhỏ */
  function limb(d, a, b, c, w0, w1){
    var s = '', h = '', N = 16, col = d.L('bark', ['#8A5536', '#5E341F'], 0, 0, 1, 1);
    for (var i = 0; i < N; i++) {
      var p = bz(i / N, a, b, c), q = bz((i + 1) / N, a, b, c), w = w0 + (w1 - w0) * (i + .5) / N;
      s += Ln(p[0], p[1], q[0], q[1], '#6B3D24', n(w));
      h += Ln(p[0], p[1] - w * .18, q[0], q[1] - w * .18, '#B07A52', n(w * .28), ' opacity=".55"');
    }
    return s + h;
  }
  function onB(t, a, b, c){ return bz(t, a, b, c); }

  function flower(d, kind, r, rot){
    var dao = kind === 'dao', f = dao ? d.L('pd', ['#FFE3EC', '#FFA3C2', '#F0628F']) : d.L('pm', ['#FFF6B0', '#FFD23C', '#F59F00']),
      pth = dao ? 'M0 0C' + n(-r * .66) + ' ' + n(-r * .2) + ' ' + n(-r * .74) + ' ' + n(-r * .95) + ' ' + n(-r * .2) + ' ' + -r + 'Q0 ' + n(-r * .88) + ' ' + n(r * .2) + ' ' + -r + 'C' + n(r * .74) + ' ' + n(-r * .95) + ' ' + n(r * .66) + ' ' + n(-r * .2) + ' 0 0Z'
        : 'M0 0C' + n(-r * .6) + ' ' + n(-r * .22) + ' ' + n(-r * .6) + ' ' + n(-r * .92) + ' 0 ' + -r + 'C' + n(r * .6) + ' ' + n(-r * .92) + ' ' + n(r * .6) + ' ' + n(-r * .22) + ' 0 0Z', s = '';
    for (var i = 0; i < 5; i++) s += P(pth, f, ' transform="rotate(' + (i * 72) + ')" stroke="' + (dao ? '#FFF0F5' : '#FFF4C2') + '" stroke-width="' + n(r * .04) + '"');
    s += O(0, 0, r * .3, dao ? '#D6336C' : '#E8590C');
    for (i = 0; i < 10; i++) { var a = i * 36 * Math.PI / 180; s += Ln(0, 0, Math.cos(a) * r * .46, Math.sin(a) * r * .46, dao ? '#C2255C' : '#D9480F', n(r * .045)) + O(Math.cos(a) * r * .48, Math.sin(a) * r * .48, r * .07, '#FFE066'); }
    s += O(0, 0, r * .14, '#FFE066');
    return '<g transform="rotate(' + (rot || 0) + ')">' + s + '</g>';
  }
  function bud(d, kind, r, rot){
    var dao = kind === 'dao';
    return '<g transform="rotate(' + (rot || 0) + ')">' + P('M0 0C' + n(-r * .7) + ' ' + n(-r * .3) + ' ' + n(-r * .5) + ' ' + n(-r * 1.1) + ' 0 ' + n(-r * 1.3) + 'C' + n(r * .5) + ' ' + n(-r * 1.1) + ' ' + n(r * .7) + ' ' + n(-r * .3) + ' 0 0Z', dao ? d.L('pd', ['#FFE3EC', '#FFA3C2', '#F0628F']) : d.L('pm', ['#FFF6B0', '#FFD23C', '#F59F00'])) +
      P('M' + n(-r * .55) + ' ' + n(-r * .1) + 'Q0 ' + n(-r * .7) + ' ' + n(r * .55) + ' ' + n(-r * .1) + 'Q0 ' + n(r * .3) + ' ' + n(-r * .55) + ' ' + n(-r * .1) + 'Z', '#7A9A2E') + '</g>';
  }
  function leaf(d, l, rot, c){
    return '<g transform="rotate(' + rot + ')">' + P('M0 0C' + n(l * .32) + ' ' + n(-l * .28) + ' ' + n(l * .3) + ' ' + n(-l * .76) + ' 0 ' + -l + 'C' + n(-l * .3) + ' ' + n(-l * .76) + ' ' + n(-l * .32) + ' ' + n(-l * .28) + ' 0 0Z', c || d.L('lf', ['#9BE07A', '#4CA845', '#2F7F33'])) + S('M0 -3V' + n(-l * .85), '#fff', 2, ' opacity=".45"') + '</g>';
  }

  function lantern(d){
    var red = d.R('lr', ['#FF8A6E', '#F0412F', '#C2190F', '#8F0F08'], .36, .3, .78), s = '';
    s += Ln(0, -170, 0, -100, '#C99A2E', 5);
    s += Rc(-50, -108, 100, 26, 10, goldL(d)) + Rc(-50, -108, 100, 8, 4, '#FFF3B0', ' opacity=".6"');
    s += P('M-104 0C-104 -72 -58 -90 0 -90C58 -90 104 -72 104 0C104 72 58 90 0 90C-58 90 -104 72 -104 0Z', red);
    s += E(0, 0, 36, 89, 'none', ' stroke="#A3140C" stroke-opacity=".5" stroke-width="4"') + E(0, 0, 72, 89.5, 'none', ' stroke="#A3140C" stroke-opacity=".45" stroke-width="4"');
    s += P('M-104 0H104', 'none', ' stroke="#FFD24A" stroke-width="5" opacity=".9"');
    s += O(0, 0, 36, gold(d)) + O(0, 0, 26, '#D92B1E') + flower(d, 'mai', 22, 18);
    s += E(-56, -36, 16, 34, '#fff', ' opacity=".35" transform="rotate(28 -56 -36)"');
    s += Rc(-50, 84, 100, 24, 10, goldL(d));
    s += O(0, 122, 13, gold(d)) + P('M-14 132H14L28 236Q0 248 -28 236Z', d.L('tas', ['#F2463A', '#B5150E']));
    for (var i = -2; i <= 2; i++) s += Ln(i * 6, 140, i * 10, 232, '#FFD24A', 2, ' opacity=".7"');
    return s;
  }
  function lixi(d, w, h){
    w = w || 150; h = h || 210; var s = '', x = -w / 2, y = -h / 2;
    s += Rc(x, y, w, h, 16, d.L('lx', ['#FF5A47', '#E2281D', '#B3150E'], 0, 0, 1, 1));
    s += Rc(x + 10, y + 10, w - 20, h - 20, 9, 'none', ' stroke="#FFD24A" stroke-width="3" opacity=".85"');
    s += P('M' + x + ' ' + n(y + 16) + 'Q' + x + ' ' + y + ' ' + n(x + 16) + ' ' + y + 'H' + n(-x - 16) + 'Q' + n(-x) + ' ' + y + ' ' + n(-x) + ' ' + n(y + 16) + 'V' + n(-h * .1) + 'L0 ' + n(h * .07) + 'L' + x + ' ' + n(-h * .1) + 'Z', d.L('lxf', ['#E53327', '#BE1A12']), ' stroke="#FFD24A" stroke-width="3" stroke-linejoin="round"');
    s += O(0, h * .07, w * .22, gold(d)) + O(0, h * .07, w * .16, 'none', ' stroke="#C46A00" stroke-width="2.5"') + G(flower(d, 'mai', w * .12, 0).replace(/#E8590C/g, '#E8590C'), 0, h * .07);
    s += P('M' + n(x + 22) + ' ' + n(h * .36) + 'Q' + n(x + 34) + ' ' + n(h * .28) + ' ' + n(x + 46) + ' ' + n(h * .36) + 'M' + n(-x - 46) + ' ' + n(h * .36) + 'Q' + n(-x - 34) + ' ' + n(h * .28) + ' ' + n(-x - 22) + ' ' + n(h * .36), 'none', ' stroke="#FFD24A" stroke-width="3" stroke-linecap="round"');
    s += Rc(x + 8, y + 24, 10, h * .5, 5, '#fff', ' opacity=".18"');
    return s;
  }
  function coin(d, r){
    return O(0, 0, r, gold(d)) + O(0, 0, r * .8, 'none', ' stroke="#C98200" stroke-width="' + n(r * .06) + '"') +
      Rc(-r * .2, -r * .2, r * .4, r * .4, r * .04, '#C27C00') + Rc(-r * .2, -r * .2, r * .4, r * .12, r * .03, '#8F5A00', ' opacity=".5"') +
      O(0, -r * .5, r * .07, '#C98200') + O(0, r * .5, r * .07, '#C98200') + O(-r * .5, 0, r * .07, '#C98200') + O(r * .5, 0, r * .07, '#C98200') +
      E(-r * .45, -r * .45, r * .18, r * .1, '#fff', ' opacity=".65" transform="rotate(-45 ' + n(-r * .45) + ' ' + n(-r * .45) + ')"');
  }
  function coinFlat(d, r, k){ var s = ''; for (var i = 0; i < k; i++) { var y = -i * r * .16; s += E(0, y + r * .1, r, r * .36, '#C27C00') + E(0, y, r, r * .36, d.L('cf', ['#FFE992', '#FFC21A', '#E39A00'])) + E(0, y, r * .78, r * .27, 'none', ' stroke="#C98200" stroke-width="2"'); } var t = -(k - 1) * r * .16; return s + Rc(-r * .17, t - r * .07, r * .34, r * .14, 2, '#B87400'); }

  function banhChung(d){
    var s = '', top = d.L('bct', ['#86D46A', '#56B14A'], 0, 0, 1, 1), lf = d.L('bcl', ['#3E9E3C', '#2C7E30']), rt = d.L('bcr', ['#2F8734', '#1F6526']), lat = '#F3E2A9';
    s += P('M-120 -6L0 50V128L-120 72Z', lf, ' stroke="#3E9E3C" stroke-width="10" stroke-linejoin="round"');
    s += P('M0 50L120 -6V72L0 128Z', rt, ' stroke="#2F8734" stroke-width="10" stroke-linejoin="round"');
    s += P('M0 -62L120 -6L0 50L-120 -6Z', top, ' stroke="#6CC458" stroke-width="10" stroke-linejoin="round"');
    s += S('M-104 -6L0 42M104 -6L0 42', '#8FDC74', 2, ' opacity=".6"');
    s += S('M-60 -34L60 22M60 -34L-60 22', lat, 13) + S('M60 22V100M-60 22V100', lat, 13);
    s += S('M-60 -34L60 22M60 -34L-60 22', '#C9A85E', 2, ' opacity=".6" transform="translate(0 5)"');
    s += P('M0 -62L120 -6', 'none', ' stroke="#C6F2A6" stroke-width="4" stroke-linecap="round" opacity=".7"');
    for (var i = 1; i < 4; i++) s += S('M' + (-120 + i * 30) + ' ' + n(-6 + i * 14 + 8) + 'V' + n(-6 + i * 14 + 70), '#5BB653', 2, ' opacity=".35"');
    return s;
  }
  function banhGiay(d, r){
    return E(0, 16, r * 1.22, r * .44, d.L('bgl', ['#7ED05A', '#2F8A3A'])) + S('M' + n(-r * 1.1) + ' 16H' + n(r * 1.1), '#B4EB8F', 2, ' opacity=".6"') +
      P('M' + -r + ' 0V12A' + r + ' ' + n(r * .38) + ' 0 0 0 ' + r + ' 12V0Z', '#E9DDC3') +
      E(0, 0, r, r * .38, d.R('bgt', ['#FFFFFF', '#FBF6EA', '#EFE4CC'], .45, .4, .6)) + E(-r * .3, -r * .1, r * .32, r * .1, '#fff', ' opacity=".9"');
  }
  function tray(d, rx, ry){
    return Rc(-rx * .62, 40, 34, 46, 10, '#9A1E14') + Rc(rx * .62 - 34, 40, 34, 46, 10, '#9A1E14') +
      P('M' + -rx + ' 0L' + -rx + ' 30A' + rx + ' ' + ry + ' 0 0 0 ' + rx + ' 30L' + rx + ' 0A' + rx + ' ' + ry + ' 0 0 1 ' + -rx + ' 0Z', d.H('trs', ['#7E140D', '#C8352A', '#E2523F', '#9A1E14'])) +
      E(0, 0, rx, ry, d.R('trt', ['#F36B53', '#D3301F', '#A31B12'], .5, .45, .6), ' stroke="#F7C043" stroke-width="9"') +
      E(0, 0, rx * .82, ry * .8, 'none', ' stroke="#F7C043" stroke-width="3" opacity=".7" stroke-dasharray="1 12" stroke-linecap="round"');
  }

  function dove(d, branch){
    var s = '', wb = d.L('dwb', ['#E9F0F8', '#B9C9DF']), wf = d.L('dwf', ['#FFFFFF', '#DCE7F4']), body = d.L('dbd', ['#FFFFFF', '#F2F6FB', '#CCD9EA']);
    s += P('M-30 -6C-70 -70 -120 -130 -196 -160C-186 -132 -186 -112 -178 -98C-198 -100 -212 -92 -218 -86C-190 -58 -150 -30 -96 -6Z', wb);
    s += P('M-118 20C-168 2 -210 -6 -240 -2C-228 12 -232 26 -244 38C-230 46 -228 60 -236 72C-200 70 -160 60 -116 50Z', d.L('dtl', ['#F4F8FC', '#C8D6E8']));
    s += P('M-150 30C-110 -2 -40 -20 30 -18C58 -52 110 -64 140 -42C152 -34 158 -24 160 -16L196 -4L158 6C150 36 110 62 40 66C-30 70 -100 60 -150 30Z', body);
    s += P('M-50 2C-70 -90 -16 -170 92 -214C82 -184 86 -164 78 -148C102 -160 118 -152 122 -148C102 -122 94 -108 88 -100C110 -106 122 -98 124 -94C100 -62 62 -30 20 -6Z', wf);
    s += S('M-28 -40Q20 -60 70 -120M-24 -14Q30 -30 80 -86', '#C3D3E8', 4, ' opacity=".8"');
    s += P('M156 -16L198 -4L156 6Z', '#FFA94D') + P('M156 -4L198 -4L156 6Z', '#F08C00');
    s += O(128, -30, 8, '#24324F') + O(131, -33, 2.6, '#fff') + E(122, -8, 12, 7, '#FFB3C1', ' opacity=".7"');
    if (branch !== false) s += G(S('M0 0Q28 10 58 4', '#5C8A2E', 4) + G(leaf(d, 30, 70), 18, 4) + G(leaf(d, 28, 140), 34, 7) + G(leaf(d, 26, 95), 52, 4) + G(leaf(d, 22, 40), 40, 6), 178, -2);
    return s;
  }

  function flagVN(d, W, H, a){
    a = a == null ? .12 : a;
    var pth = 'M0 0C' + n(W * .33) + ' ' + n(-H * a * 1.6) + ' ' + n(W * .66) + ' ' + n(H * a * 1.4) + ' ' + W + ' ' + n(H * a * .2) + 'L' + W + ' ' + n(H + H * a * .2) + 'C' + n(W * .66) + ' ' + n(H + H * a * 1.4) + ' ' + n(W * .33) + ' ' + n(H - H * a * 1.6) + ' 0 ' + H + 'Z';
    return P(pth, d.L('fl', [['#D11F17', 1, 0], ['#F2463A', 1, .2], ['#C91C14', 1, .48], ['#F44B3E', 1, .76], ['#C81B13', 1, 1]], 0, 0, 1, 0)) +
      P(pth, d.L('flh', [['#fff', .22, 0], ['#fff', 0, .35]]) ) +
      star(W * .5, H * .5, H * .3, d.R('fs', ['#FFF8B5', '#FFDF2E', '#FFC400'], .5, .5, .55), ' transform="rotate(-4 ' + n(W * .5) + ' ' + n(H * .5) + ')"');
  }
  function pole(d, h){ return Rc(-9, 0, 18, h, 9, d.H('pl', ['#9AA3B0', '#FFFFFF', '#C3CAD4', '#7F8896'])) + O(0, -6, 17, gold(d)); }

  function burst(d, k, cx, cy, R, c1, c2, nr, rot){
    var g = d.def('bu' + k, '<radialGradient id="@ID" gradientUnits="userSpaceOnUse" cx="' + cx + '" cy="' + cy + '" r="' + R + '"><stop offset="0" stop-color="' + c2 + '" stop-opacity="0"/><stop offset=".3" stop-color="' + c2 + '" stop-opacity=".25"/><stop offset=".62" stop-color="' + c2 + '"/><stop offset="1" stop-color="' + c1 + '"/></radialGradient>'),
      s = '', i, a;
    nr = nr || 22; rot = rot || 0;
    s += O(cx, cy, R * .42, d.R('bug' + k, [['#fff', .95], [c2, .55, .3], [c1, 0]]));
    for (i = 0; i < nr; i++) { a = (rot + i * 360 / nr) * Math.PI / 180; s += Ln(cx + Math.cos(a) * R * .24, cy + Math.sin(a) * R * .24, cx + Math.cos(a) * R * .84, cy + Math.sin(a) * R * .84, g, n(R * .05)) + O(cx + Math.cos(a) * R * .96, cy + Math.sin(a) * R * .96, R * .042, c1); }
    for (i = 0; i < nr; i++) { a = (rot + (i + .5) * 360 / nr) * Math.PI / 180; s += Ln(cx + Math.cos(a) * R * .44, cy + Math.sin(a) * R * .44, cx + Math.cos(a) * R * .64, cy + Math.sin(a) * R * .64, c1, n(R * .03), ' opacity=".9"') + O(cx + Math.cos(a) * R * .74, cy + Math.sin(a) * R * .74, R * .025, '#fff'); }
    return s + O(cx, cy, R * .07, '#fff');
  }

  function balloon(d, k, c1, c2, c3){
    return P('M0 -110C62 -110 98 -62 98 -8C98 52 48 96 0 102C-48 96 -98 52 -98 -8C-98 -62 -62 -110 0 -110Z', d.R('bl' + k, [c1, c2, c3], .36, .3, .78)) +
      P('M-10 112L0 100L10 112Z', c3) + E(-42, -52, 16, 32, '#fff', ' opacity=".55" transform="rotate(32 -42 -52)"') + O(-20, -82, 6, '#fff', ' opacity=".6"');
  }
  function gift(d, w, h, c1, c2, rib){
    var s = '';
    s += Rc(-w / 2, -h, w, h, 14, d.L('gb', [c1, c2]));
    s += Rc(w * .18, -h, w * .32, h, 0, '#000', ' opacity=".07"');
    s += Rc(-w / 2 - 16, -h - 46, w + 32, 56, 14, d.L('gl', [c1, c2]), ' stroke="#fff" stroke-opacity=".25" stroke-width="3"');
    s += Rc(-w * .09, -h - 46, w * .18, h + 46, 0, rib) + Rc(-w * .09, -h - 46, w * .05, h + 46, 0, '#fff', ' opacity=".3"');
    s += P('M0 -' + n(h + 46) + 'C-30 -' + n(h + 120) + ' -100 -' + n(h + 104) + ' -70 -' + n(h + 56) + 'C-50 -' + n(h + 40) + ' -18 -' + n(h + 44) + ' 0 -' + n(h + 46) + 'Z', rib);
    s += P('M0 -' + n(h + 46) + 'C30 -' + n(h + 120) + ' 100 -' + n(h + 104) + ' 70 -' + n(h + 56) + 'C50 -' + n(h + 40) + ' 18 -' + n(h + 44) + ' 0 -' + n(h + 46) + 'Z', rib);
    s += P('M-6 -' + n(h + 58) + 'C-26 -' + n(h + 96) + ' -66 -' + n(h + 92) + ' -56 -' + n(h + 64) + 'Z', '#000', ' opacity=".12"') + P('M6 -' + n(h + 58) + 'C26 -' + n(h + 96) + ' 66 -' + n(h + 92) + ' 56 -' + n(h + 64) + 'Z', '#000', ' opacity=".12"');
    s += O(0, -h - 48, 16, rib) + O(-4, -h - 52, 5, '#fff', ' opacity=".5"');
    return s;
  }

  function lotusPetal(d, w, h, rot, k){
    var g = d.L('lp' + (k || ''), k === 'b' ? ['#FF7FAA', '#FFB3CC', '#FFE6EF'] : ['#FF4F8B', '#FF97BB', '#FFE9F1']);
    return '<g transform="rotate(' + rot + ')">' + P('M0 0C' + n(-w) + ' ' + n(-h * .18) + ' ' + n(-w * .9) + ' ' + n(-h * .72) + ' ' + n(-w * .1) + ' ' + n(-h * .97) + 'Q0 ' + -h + ' ' + n(w * .1) + ' ' + n(-h * .97) + 'C' + n(w * .9) + ' ' + n(-h * .72) + ' ' + w + ' ' + n(-h * .18) + ' 0 0Z', g, ' stroke="#FFF0F5" stroke-width="3"') +
      S('M0 -6Q' + n(w * .1) + ' ' + n(-h * .5) + ' 0 ' + n(-h * .86), '#fff', 2.5, ' opacity=".5"') + '</g>';
  }
  function lotus(d){
    return lotusPetal(d, 62, 170, -70, 'b') + lotusPetal(d, 62, 170, 70, 'b') + lotusPetal(d, 70, 210, -42, 'b') + lotusPetal(d, 70, 210, 42, 'b') +
      lotusPetal(d, 72, 232, -16) + lotusPetal(d, 72, 232, 16) +
      E(0, -150, 38, 14, '#F2C230') + E(0, -153, 30, 9, '#FFE066') +
      lotusPetal(d, 74, 190, -30) + lotusPetal(d, 74, 190, 30) + lotusPetal(d, 78, 210, 0);
  }
  function lotusLeaf(d, rx, ry){
    var s = E(0, 0, rx, ry, d.R('ll', ['#A6E37E', '#5DB548', '#2F8A35'], .5, .4, .62)), i;
    for (i = 0; i < 14; i++) { var a = i * Math.PI * 2 / 14; s += Ln(0, 0, Math.cos(a) * rx * .92, Math.sin(a) * ry * .92, '#C5F0A4', 2.5, ' opacity=".55"'); }
    return s + P('M0 0L' + n(rx * .18) + ' ' + n(-ry) + 'L' + n(-rx * .06) + ' ' + n(-ry) + 'Z', d.bg ? '#FFE7C2' : 'none', d.bg ? ' opacity="0"' : '') + O(0, 0, 8, '#4C9A3A');
  }
  function lotusBud(d, h){
    return P('M0 0C-36 -14 -38 -' + n(h * .7) + ' 0 -' + h + 'C38 -' + n(h * .7) + ' 36 -14 0 0Z', d.L('lb', ['#FF4F8B', '#FF97BB', '#FFE0EC'])) + P('M0 0C-18 -10 -16 -' + n(h * .6) + ' 0 -' + n(h * .9) + 'C16 -' + n(h * .6) + ' 18 -10 0 0Z', '#FF6C9C', ' opacity=".5"');
  }

  function lua(d, len, bend, side){
    var a = [0, 0], b = [bend * .3, -len * .55], c = [bend, -len], s = S('M0 0Q' + n(b[0]) + ' ' + n(b[1]) + ' ' + n(c[0]) + ' ' + n(c[1]), '#B5891C', 5), g = d.L('lg', ['#FFE58A', '#F2B705', '#C98A00']);
    s += G(P('M0 0C30 -30 50 -90 40 -170C20 -110 0 -60 -6 -10Z', d.L('lgl', ['#E8C34A', '#A48A1E'])), 0, -10, 1, side * 18);
    for (var i = 0; i < 13; i++) {
      var t = .36 + i * .05, p = bz(t, a, b, c), q = bz(t + .01, a, b, c), ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI + 90, sd = i % 2 ? 1 : -1;
      s += G(E(0, -15, 8.5, 17, g) + E(-2, -20, 2.5, 6, '#fff', ' opacity=".6"'), p[0], p[1], 1, ang + sd * 34);
    }
    return s + G(E(0, -14, 8, 16, g), c[0], c[1], 1, Math.atan2(c[1] - b[1], c[0] - b[0]) * 180 / Math.PI + 90);
  }

  function cloud(d, w){
    var g = d.def('cl', '<linearGradient id="@ID" x1="0" y1="-60" x2="0" y2="40" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#ffffff"/><stop offset="1" stop-color="#D6E6F5"/></linearGradient>');
    return '<g transform="scale(' + n(w / 200) + ')">' + P('M-100 30C-130 30 -132 -6 -104 -10C-110 -44 -70 -60 -46 -38C-36 -78 30 -84 44 -40C64 -62 108 -50 100 -14C130 -14 134 30 104 30Z', g) + E(-30, -30, 24, 10, '#fff', ' opacity=".9"') + '</g>';
  }

  function drumMotif(d){
    var s = '', i, a, r, bird = 'M-44 0C-24 -9 18 -10 40 -4L86 -2L40 5C18 10 -24 9 -44 0ZM34 -6L18 -24L40 -10ZM26 -6L6 -22L30 -8ZM-6 -6L-34 -36L14 -6ZM-44 0L-76 -14L-66 0L-78 12Z';
    function ring(R){ return O(0, 0, R, 'none', ' stroke="currentColor" stroke-width="3"'); }
    s += ring(282) + ring(262);
    for (i = 0; i < 96; i++) { a = i * 3.75 * Math.PI / 180; s += Ln(Math.cos(a) * 265, Math.sin(a) * 265, Math.cos(a) * 279, Math.sin(a) * 279, 'currentColor', 2.2, ''); }
    s += ring(256) + ring(228);
    for (i = 0; i < 22; i++) { a = i * 360 / 22; s += G(O(0, 0, 10, 'none', ' stroke="currentColor" stroke-width="2.5"') + O(0, 0, 3.5, 'currentColor'), Math.cos(a * Math.PI / 180) * 242, Math.sin(a * Math.PI / 180) * 242); }
    s += ring(222);
    for (i = 0; i < 8; i++) { a = i * 45; r = (a + 22) * Math.PI / 180; s += G(P(bird, 'currentColor'), Math.cos(r) * 182, Math.sin(r) * 182, .9, a + 22 + 90); }
    s += ring(146) + ring(134);
    for (i = 0; i < 64; i++) { a = i * 5.625 * Math.PI / 180; s += Ln(Math.cos(a) * 136, Math.sin(a) * 136, Math.cos(a) * 144, Math.sin(a) * 144, 'currentColor', 2); }
    for (i = 0; i < 16; i++) { a = i * 22.5 * Math.PI / 180; s += O(Math.cos(a) * 118, Math.sin(a) * 118, 6, 'none', ' stroke="currentColor" stroke-width="2.4"'); }
    s += ring(102);
    return s;
  }
  function drumFace(d, R){
    var s = O(0, 0, 300, d.R('drf', ['#FFE7A6', '#F2C063', '#D9973A', '#A8681F'], .44, .38, .7)) + O(0, 0, 296, 'none', ' stroke="#8A561C" stroke-width="8"');
    var m = drumMotif(d);
    s += '<g transform="translate(1.6 1.6)" style="color:#FFF1C4" opacity=".7">' + m + '</g><g style="color:#8E5718">' + m + '</g>';
    s += star(0, 0, 92, d.R('drs', ['#FFF6D0', '#FFD45A', '#E9A62A'], .5, .5, .5), ' stroke="#8E5718" stroke-width="3" stroke-linejoin="round"', 30, 14);
    s += O(0, 0, 24, '#E9A62A', ' stroke="#8E5718" stroke-width="3"') + O(-6, -6, 8, '#FFF6D0', ' opacity=".8"');
    return '<g transform="scale(' + n(R / 300 * 100) / 100 + ')">' + s + '</g>';
  }

  function nguSac(d, W, H){
    var s = '', cols = ['#1C7ED6', '#E03131', '#FFFFFF', '#2F9E44', '#FFD43B'], i, b = W * .1;
    for (i = 0; i < 5; i++) s += Rc(i * b * .9, i * b * .9 * H / W, W - i * b * 1.8, H - i * b * 1.8 * H / W, 4, cols[i]);
    var tc = ['#E03131', '#FFD43B', '#1C7ED6', '#2F9E44', '#ffffff'];
    for (i = 0; i < 7; i++) s += P('M' + n(i * W / 7) + ' ' + H + 'L' + n((i + .5) * W / 7) + ' ' + n(H + W * .1) + 'L' + n((i + 1) * W / 7) + ' ' + H + 'Z', tc[i % 5]);
    for (i = 0; i < 5; i++) s += P('M' + W + ' ' + n(i * H / 5) + 'L' + n(W + W * .1) + ' ' + n((i + .5) * H / 5) + 'L' + W + ' ' + n((i + 1) * H / 5) + 'Z', tc[(i + 2) % 5]);
    return s + Rc(0, 0, W, H, 4, d.L('ngs', [['#fff', .25], ['#000', 0, .5], ['#000', .12]], 0, 0, 1, 1));
  }

  function kidHead(d, hair, girl){
    var s = '', sk = d.R('sk', ['#FFF0E2', '#FFDCC0', '#F7C29E'], .45, .4, .62);
    if (girl) s += P('M-120 -10C-130 -150 130 -150 120 -10C126 50 128 100 112 136C90 150 60 120 0 118C-60 120 -90 150 -112 136C-128 100 -126 50 -120 -10Z', hair);
    s += O(-112, 16, 22, sk) + O(112, 16, 22, sk) + O(-112, 18, 10, '#F4B08C', ' opacity=".6"') + O(112, 18, 10, '#F4B08C', ' opacity=".6"');
    s += P('M0 -118C76 -118 118 -66 118 6C118 80 66 118 0 118C-66 118 -118 80 -118 6C-118 -66 -76 -118 0 -118Z', sk);
    s += girl ? P('M-124 10C-136 -100 -60 -134 0 -134C60 -134 136 -100 124 10C112 -20 96 -44 70 -56C40 -30 -10 -24 -52 -44C-70 -26 -100 -10 -124 10Z', hair)
      : P('M-122 0C-134 -100 -64 -138 0 -138C64 -138 134 -100 122 0C110 -26 96 -46 76 -58C66 -40 50 -34 36 -36C30 -52 22 -58 12 -62C2 -42 -24 -38 -44 -44C-56 -30 -80 -20 -100 -26C-108 -14 -116 -8 -122 0Z', hair);
    s += E(-46, -100, 30, 10, '#fff', ' opacity=".18" transform="rotate(-20 -46 -100)"');
    s += E(-44, 22, 13, 17, '#2B1F1C') + E(44, 22, 13, 17, '#2B1F1C') + O(-39, 15, 5, '#fff') + O(49, 15, 5, '#fff') + O(-48, 29, 2.4, '#fff') + O(40, 29, 2.4, '#fff');
    s += E(-74, 54, 20, 12, '#FF8E9E', ' opacity=".55"') + E(74, 54, 20, 12, '#FF8E9E', ' opacity=".55"');
    s += P('M-26 58Q0 92 26 58Q0 68 -26 58Z', '#C53A4A') + P('M-12 76Q0 84 12 76Q0 70 -12 76Z', '#FF8A9A');
    return s;
  }

  /* ====================== cảnh ====================== */
  var H = {};

  /* ---------- TẾT ---------- */
  H.tet = [
    function(o){ return mk(o, 'tet', function(d){
      var cream = d.R('gt', ['#FFFFFF', '#FFF7EA', '#EADBC2'], .42, .36, .66), horn = d.L('gh', ['#F4CF8E', '#D79A4E', '#A86A2C'], 0, 0, 1, 1), s = '', i;
      var A = [770, 470], B = [690, 170], Cc = [470, 150];
      s += limb(d, A, B, Cc, 26, 8) + limb(d, [664, 200], [700, 120], [640, 70], 12, 5) + limb(d, [710, 360], [620, 330], [585, 360], 12, 5);
      s += G(leaf(d, 34, -60), 600, 160) + G(leaf(d, 30, 200), 690, 300) + G(leaf(d, 30, 20), 660, 120);
      [[470, 150, 46, 10], [548, 132, 40, 30], [636, 66, 38, 0], [704, 210, 44, 20], [590, 362, 36, 5], [740, 390, 40, 40]].forEach(function(f){ s += G(flower(d, 'mai', f[2], f[3]), f[0], f[1]); });
      s += G(bud(d, 'mai', 18, -60), 420, 160) + G(bud(d, 'mai', 16, 30), 712, 122) + G(bud(d, 'mai', 16, 110), 676, 290);
      var g = '';
      g += Rc(338, 600, 48, 96, 22, cream) + Rc(414, 600, 48, 96, 22, cream) + Rc(338, 666, 48, 32, 14, '#6B4A3A') + Rc(414, 666, 48, 32, 14, '#6B4A3A');
      g += P('M400 470C486 470 524 540 524 600C524 650 474 672 400 672C326 672 276 650 276 600C276 540 314 470 400 470Z', d.L('ao', ['#FF5B45', '#D92A1F', '#A81810']));
      g += P('M282 626C330 650 470 650 518 626', 'none', ' stroke="#FFD24A" stroke-width="10" stroke-linecap="round"');
      g += G(lixi(d, 128, 172), 404, 590, 1, -6);
      g += O(338, 598, 30, cream) + O(468, 584, 30, cream) + E(330, 604, 10, 6, '#EADBC2') + E(476, 590, 10, 6, '#EADBC2');
      var head = '';
      head += P('M332 252C296 168 210 158 196 226C188 262 222 280 244 258C230 244 240 216 262 216C290 220 300 252 306 272Z', horn) + S('M226 196Q236 214 222 236M256 186Q262 206 252 224M286 198Q284 218 276 238', '#A86A2C', 4, ' opacity=".5"');
      head += E(250, 350, 66, 28, cream, ' transform="rotate(24 250 350)"') + E(254, 354, 46, 15, '#FFB8C2', ' transform="rotate(24 254 354)"');
      var half = head;
      g += half + mir(half);
      g += P('M400 214C492 214 548 270 548 346C548 428 488 476 400 476C312 476 252 428 252 346C252 270 308 214 400 214Z', cream);
      g += O(372, 222, 24, cream) + O(400, 210, 26, cream) + O(428, 222, 24, cream) + S('M386 218Q400 206 414 218', '#E4D4B8', 3);
      g += E(350, 352, 18, 23, '#2B1E1A') + E(450, 352, 18, 23, '#2B1E1A') + O(356, 343, 7, '#fff') + O(456, 343, 7, '#fff') + O(345, 362, 3, '#fff') + O(445, 362, 3, '#fff');
      g += E(310, 402, 26, 15, '#FF9AA8', ' opacity=".6"') + E(490, 402, 26, 15, '#FF9AA8', ' opacity=".6"');
      g += E(400, 424, 64, 40, '#FFFFFF') + P('M386 402Q400 396 414 402Q412 414 400 418Q388 414 386 402Z', '#E58A8A') + S('M400 418V426M382 428Q391 440 400 426Q409 440 418 428', '#8A4B3B', 4);
      g += P('M352 478Q400 496 448 478', 'none', ' stroke="#D92A1F" stroke-width="14" stroke-linecap="round"') + O(400, 500, 17, gold(d)) + Rc(392, 500, 16, 5, 2, '#B87400');
      g += E(330, 270, 32, 14, '#fff', ' opacity=".7" transform="rotate(-28 330 270)"');
      return [ground(d, 400, 706, 190, 22), s + g];
    }); },
    function(o){ return mk(o, 'tet', function(d){
      var s = '', A = [20, 250], B = [360, 30], Cc = [790, 180];
      s += limb(d, A, B, Cc, 32, 10) + limb(d, [240, 110], [230, 60], [170, 40], 12, 5) + limb(d, [520, 92], [600, 150], [610, 230], 14, 6) + limb(d, [130, 180], [120, 250], [70, 300], 12, 5);
      s += G(leaf(d, 32, 200), 300, 100) + G(leaf(d, 30, -30), 470, 80) + G(leaf(d, 30, 160), 660, 140) + G(leaf(d, 28, 60), 140, 210);
      var ln = '';
      ln += Ln(400, 70, 400, 250, '#C99A2E', 5) + G(lantern(d), 400, 420, 1.3);
      ln += Ln(212, 100, 212, 300, '#C99A2E', 4) + G(lantern(d), 212, 430, .78);
      ln += Ln(610, 230, 610, 330, '#C99A2E', 4) + G(lantern(d), 610, 460, .8);
      var fl = '';
      [[90, 196, 40, 0], [170, 40, 34, 20], [270, 92, 44, 12], [340, 50, 38, 40], [470, 46, 46, 0], [560, 96, 38, 25], [610, 232, 36, 0], [690, 118, 44, 15], [770, 180, 38, 30], [70, 300, 34, 10]].forEach(function(f){ fl += G(flower(d, 'dao', f[2], f[3]), f[0], f[1]); });
      fl += G(bud(d, 'dao', 16, -40), 210, 60) + G(bud(d, 'dao', 15, 60), 520, 120) + G(bud(d, 'dao', 15, 0), 740, 120) + G(bud(d, 'dao', 15, -100), 40, 240);
      return ['', s + ln + fl];
    }); },
    function(o){ return mk(o, 'tet', function(d){
      var s = '';
      s += G(lixi(d, 150, 210), 250, 400, 1, -16) + G(lixi(d, 150, 210), 552, 392, 1, 14);
      s += G(tray(d, 300, 82), 400, 560);
      s += G(banhChung(d), 400, 472, 1.25);
      s += G(coinFlat(d, 46, 4), 210, 590) + G(coin(d, 50), 262, 540, 1, -12);
      s += G(coinFlat(d, 46, 3), 594, 594) + G(coin(d, 44), 548, 556, 1, 14) + G(coin(d, 38), 400, 628, 1, 0);
      return [G(ground(d, 400, 668, 260, 22), -48, -110, 1.12), G(s, -48, -110, 1.12)];
    }); }
  ];

  /* ---------- DƯƠNG LỊCH ---------- */
  H['duong-lich'] = [
    function(o){ return mk(o, 'duong-lich', function(d){
      var b = '';
      b += S('M400 690Q404 560 400 400', d.L('tr1', [['#FFD43B', 0], ['#FFD43B', .8]]), 6) + S('M200 660Q206 460 220 260', d.L('tr2', [['#FF6FAE', 0], ['#FF6FAE', .7]]), 5) + S('M600 660Q596 460 590 250', d.L('tr3', [['#4FE3E0', 0], ['#4FE3E0', .7]]), 5);
      b += burst(d, 'a', 220, 260, 150, '#FF6FAE', '#FFC2DF', 18, 5) + burst(d, 'b', 590, 250, 160, '#4FE3E0', '#BFFBF6', 20, 0) + burst(d, 'd', 560, 560, 110, '#B197FC', '#E5DBFF', 16, 8) + burst(d, 'e', 230, 540, 96, '#FFA94D', '#FFE8CC', 14, 4);
      b += burst(d, 'c', 400, 380, 230, '#FFD43B', '#FFF3BF', 26, 0);
      b += spark(110, 400, 22, '#fff') + spark(690, 420, 26, '#FFE066') + spark(400, 110, 26, '#fff') + spark(700, 120, 16, '#fff', .8) + spark(110, 120, 16, '#FFE066', .9) + spark(400, 690, 18, '#fff', .8);
      return [b, ''];
    }); },
    function(o){ return mk(o, 'duong-lich', function(d){
      var s = '', strings = '', B = [[300, 220, 'v', '#D0BFFF', '#9775FA', '#6741D9'], [520, 200, 't', '#96F2D7', '#20C997', '#0CA678'], [410, 150, 'y', '#FFF3BF', '#FFD43B', '#F59F00'], [300, 360, 'p', '#FFC2D1', '#FF6B9A', '#E64980'], [500, 350, 'o', '#FFD8A8', '#FF922B', '#E8590C']];
      B.forEach(function(b){ strings += S('M' + b[0] + ' ' + (b[1] + 112) + 'Q' + (b[0] + (400 - b[0]) * .3 + 14) + ' ' + (b[1] + 220) + ' 400 520', '#fff', 3, ' opacity=".9"'); });
      B.forEach(function(b){ s += G(balloon(d, b[2], b[3], b[4], b[5]), b[0], b[1], .95); });
      var g = G(gift(d, 230, 150, '#FF6B6B', '#E03131', '#FFD43B'), 400, 700);
      return [ground(d, 400, 706, 170, 18), strings + s + g];
    }); },
    function(o){ return mk(o, 'duong-lich', function(d){
      var s = '', i, rim = d.R('ckr', ['#FF8A80', '#F03E3E', '#B0201A'], .38, .3, .75);
      var fr = S('M90 250C140 200 120 150 170 120S230 90 250 60', '#FFD43B', 12) + S('M640 110C690 150 660 200 710 230S760 300 720 340', '#FF6FAE', 12) + S('M90 560C120 610 170 590 190 640', '#63E6BE', 12) + S('M700 560C670 610 620 600 600 650', '#FFD43B', 12);
      s = Ln(300, 590, 260, 690, '#B0201A', 18) + Ln(500, 590, 540, 690, '#B0201A', 18) + E(256, 692, 30, 12, '#8F1A14') + E(544, 692, 30, 12, '#8F1A14');
      s += G(P('M-80 0A80 80 0 0 1 80 0Z', gold(d)) + Rc(-90, -6, 180, 16, 8, '#E3A008'), 268, 222, 1, -34) + G(P('M-80 0A80 80 0 0 1 80 0Z', gold(d)) + Rc(-90, -6, 180, 16, 8, '#E3A008'), 532, 222, 1, 34);
      s += Rc(388, 186, 24, 40, 8, '#B0201A') + E(400, 186, 50, 14, gold(d));
      s += O(400, 420, 200, rim) + O(400, 420, 166, d.R('ckf', ['#FFFFFF', '#FFF8EC', '#F2E3C8'], .45, .4, .6)) + O(400, 420, 166, 'none', ' stroke="#9B1C15" stroke-width="5" opacity=".25"');
      for (i = 0; i < 12; i++) { var a = i * 30 * Math.PI / 180, big = i % 3 === 0; s += Ln(400 + Math.sin(a) * (big ? 128 : 140), 420 - Math.cos(a) * (big ? 128 : 140), 400 + Math.sin(a) * 152, 420 - Math.cos(a) * 152, big ? '#E03131' : '#C9B79A', big ? 12 : 7); }
      s += E(350, 470, 15, 19, '#2B1F1C') + E(450, 470, 15, 19, '#2B1F1C') + O(355, 463, 5, '#fff') + O(455, 463, 5, '#fff');
      s += E(318, 508, 20, 11, '#FF9AA8', ' opacity=".6"') + E(482, 508, 20, 11, '#FF9AA8', ' opacity=".6"') + P('M376 508Q400 540 424 508Z', '#C53A4A');
      s += Ln(400, 420, 400, 330, '#2B2F4A', 16) + Ln(400, 420, 400, 290, '#2B2F4A', 10) + Ln(400, 420, 400, 448, '#F03E3E', 5) + O(400, 420, 18, gold(d));
      s += P('M262 330C290 270 350 240 400 236', 'none', ' stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".45"');
      fr += spark(150, 400, 24, '#FFE066') + spark(660, 430, 28, d.bg ? '#fff' : '#FFF3BF') + spark(170, 340, 12, '#fff') + spark(640, 330, 14, '#FFE066');
      return [ground(d, 400, 702, 190, 18), s, fr];
    }); }
  ];

  /* ---------- VĂN HOÁ ---------- */
  H['van-hoa'] = [
    function(o){ return mk(o, 'van-hoa', function(d){
      var s = '', straw = d.L('nl', ['#FFF1C9', '#F2D58F', '#D9AE5E'], 0, 0, 1, 1), i;
      var non = '';
      non += S('M-150 60Q-60 250 40 200', '#FF7FA6', 9) + S('M150 60Q100 190 40 200', '#FF7FA6', 9);
      non += P('M0 -230L-300 30A300 76 0 0 0 300 30Z', straw);
      for (i = 1; i < 7; i++) { var t = i / 7; non += P('M' + n(-300 * t) + ' ' + n(-230 + 260 * t) + 'A' + n(300 * t) + ' ' + n(76 * t) + ' 0 0 0 ' + n(300 * t) + ' ' + n(-230 + 260 * t), 'none', ' stroke="#C99A4E" stroke-width="2.5" opacity=".55"'); }
      for (i = -4; i <= 4; i++) non += Ln(0, -226, i * 66, 30 + 76 * Math.sqrt(Math.max(0, 1 - Math.pow(i * 66 / 300, 2))), '#fff', 2, ' opacity=".3"');
      non += P('M-300 30A300 76 0 0 0 300 30', 'none', ' stroke="#B88A3E" stroke-width="7"');
      non += P('M0 -230L-120 -60L-60 -54Z', '#fff', ' opacity=".28"');
      s += G(non, 360, 330, 1, -10);
      s += G(lotusLeaf(d, 210, 64), 480, 650) + G(lotusLeaf(d, 120, 40), 210, 640);
      s += S('M260 640Q250 560 268 520', '#4E9A35', 9) + G(lotusBud(d, 120), 268, 520, 1, -8);
      s += G(lotus(d), 520, 640, 1.05);
      return [ground(d, 420, 712, 250, 20), s];
    }); },
    function(o){ return mk(o, 'van-hoa', function(d){
      var s = '';
      s += G(drumFace(d, 300), 400, 360);
      s += G(lotusLeaf(d, 160, 46), 230, 660) + G(lotusLeaf(d, 160, 46), 570, 664);
      s += G(lotus(d), 400, 680, 1.3);
      return [ground(d, 400, 716, 240, 18), s];
    }); },
    function(o){ return mk(o, 'van-hoa', function(d){
      var s = '', i, red = d.L('ad', ['#FF5B45', '#E03121', '#B81C12']);
      // trống hội phía sau
      var dr = '';
      dr += Ln(-110, 70, -150, 190, '#7A3B1A', 16) + Ln(110, 70, 150, 190, '#7A3B1A', 16) + Ln(0, 80, 0, 190, '#7A3B1A', 16);
      dr += Rc(-130, -110, 260, 190, 40, d.H('drb', ['#8F1A14', '#E03A2A', '#F25A45', '#A11E15']));
      for (i = 0; i < 9; i++) dr += O(-112 + i * 28, -96, 5, '#FFD24A') + O(-112 + i * 28, 66, 5, '#FFD24A');
      dr += E(-130, -15, 26, 95, d.R('drh', ['#FFF4DC', '#F2D6A4', '#D4AE6E'], .5, .45, .6)) + E(-130, -15, 18, 70, 'none', ' stroke="#C2924A" stroke-width="3"') + star(-130, -15, 18, '#E03121', '', 8, 8);
      s += G(dr, 210, 470, 1, 0);
      s += Ln(176, 330, 250, 260, '#8A5536', 10) + O(250, 260, 14, '#E03121');
      // bé gái
      var g = '';
      g += Rc(366, 620, 30, 74, 14, '#FFFFFF', ' stroke="#E8E2D8" stroke-width="2"') + Rc(404, 620, 30, 74, 14, '#FFFFFF', ' stroke="#E8E2D8" stroke-width="2"') + E(380, 696, 24, 12, '#E03121') + E(420, 696, 24, 12, '#E03121');
      g += P('M346 392C330 470 318 560 308 650L400 664L492 650C482 560 470 470 454 392Z', red);
      g += P('M346 392C330 470 318 560 308 650L400 664', 'none', ' stroke="#fff" stroke-width="4" opacity=".2"');
      g += P('M330 380Q400 360 470 380L462 470Q400 482 338 470Z', red);
      g += S('M360 470Q400 486 440 470', '#B81C12', 3, ' opacity=".6"');
      [[372, 420], [430, 440], [350, 560], [410, 600], [450, 530], [380, 500]].forEach(function(p){ g += G(flower(d, 'mai', 13, p[0]), p[0], p[1]); });
      g += Rc(384, 352, 32, 30, 8, '#FFD9BC') + Rc(380, 366, 40, 18, 6, '#E03121') + Rc(380, 366, 40, 5, 2, '#FFD24A');
      g += P('M330 384Q300 420 300 470L330 482Q338 440 352 414Z', red) + O(316, 486, 18, '#FFE0C9');
      g += P('M470 384Q508 400 520 440L494 456Q480 428 456 412Z', red);
      var fan = '', fi;
      for (fi = 0; fi < 9; fi++) { var a0 = (-150 + fi * 15) * Math.PI / 180, a1 = (-150 + (fi + 1) * 15) * Math.PI / 180;
        fan += P('M0 0L' + n(Math.cos(a0) * 180) + ' ' + n(Math.sin(a0) * 180) + 'A180 180 0 0 1 ' + n(Math.cos(a1) * 180) + ' ' + n(Math.sin(a1) * 180) + 'Z', fi % 2 ? '#FF6B5A' : '#FFD24A'); }
      fan += P('M' + n(Math.cos(-150 * Math.PI / 180) * 70) + ' ' + n(Math.sin(-150 * Math.PI / 180) * 70) + 'A70 70 0 0 1 ' + n(Math.cos(-15 * Math.PI / 180) * 70) + ' ' + n(Math.sin(-15 * Math.PI / 180) * 70) + 'L0 0Z', '#fff', ' opacity=".0"');
      fan += P('M' + n(Math.cos(-150 * Math.PI / 180) * 180) + ' ' + n(Math.sin(-150 * Math.PI / 180) * 180) + 'A180 180 0 0 1 ' + n(Math.cos(-15 * Math.PI / 180) * 180) + ' ' + n(Math.sin(-15 * Math.PI / 180) * 180), 'none', ' stroke="#C4321F" stroke-width="6"');
      fan += G(flower(d, 'dao', 30, 0), Math.cos(-82 * Math.PI / 180) * 128, Math.sin(-82 * Math.PI / 180) * 128) + G(flower(d, 'dao', 22, 20), Math.cos(-118 * Math.PI / 180) * 120, Math.sin(-118 * Math.PI / 180) * 120) + G(flower(d, 'dao', 22, 40), Math.cos(-46 * Math.PI / 180) * 120, Math.sin(-46 * Math.PI / 180) * 120);
      for (fi = 0; fi <= 9; fi++) { var a = (-150 + fi * 15) * Math.PI / 180; fan += Ln(0, 0, Math.cos(a) * 60, Math.sin(a) * 60, '#8A5536', 5); }
      fan += O(0, 0, 9, '#8A5536');
      g += G(fan, 520, 456, 1, 30) + O(512, 452, 20, '#FFE0C9');
      g += G(kidHead(d, '#2B2124', true), 400, 250, .95);
      g += G(flower(d, 'dao', 24, 10), 310, 170);
      return [ground(d, 400, 706, 210, 20), s + g];
    }); }
  ];

  /* ---------- GIỖ TỔ ---------- */
  H['gio-to'] = [
    function(o){ return mk(o, 'sky', function(d){
      var b = '', s = '', i;
      b += O(400, 300, 170, d.R('sun', [['#FFF6D5', 1], ['#FFE08A', 1, .7], ['#FFD25A', 0]]));
      s += G(cloud(d, 260), 170, 260) + G(cloud(d, 220), 640, 210);
      s += P('M40 720C80 600 170 540 250 560C300 500 360 470 400 470C440 470 500 500 550 560C630 540 720 600 760 720Z', d.L('mt', ['#8EDB72', '#4FAF4A', '#2E8A3C']));
      s += P('M40 720C80 600 170 540 250 560C300 500 360 470 400 470', 'none', ' stroke="#BDF29E" stroke-width="5" opacity=".6"');
      s += P('M372 480L332 700H468L428 480Z', d.L('st', ['#F6EAD0', '#DCC79E']));
      for (i = 0; i < 9; i++) { var y = 500 + i * 22, w = 30 + (y - 480) * .18; s += Ln(400 - w, y, 400 + w, y, '#C4AC7C', 3); }
      [[240, 560, 46], [196, 590, 36], [560, 560, 46], [606, 590, 36], [140, 650, 30], [664, 650, 30]].forEach(function(t){ s += Rc(t[0] - 5, t[1], 10, t[2] * .7, 4, '#7A4A2A') + O(t[0], t[1] - t[2] * .2, t[2], d.R('tr', ['#7BD167', '#3F9C46', '#2A7535'], .4, .35, .7)) + O(t[0] - t[2] * .35, t[1] - t[2] * .55, t[2] * .3, '#A5E58C', ' opacity=".6"'); });
      var tp = '', roof = d.L('rf', ['#C4513A', '#8E2A1F']);
      tp += Rc(260, 466, 280, 22, 6, '#E9D8B4') + Rc(260, 484, 280, 6, 2, '#C4AC7C');
      tp += Rc(290, 380, 220, 88, 4, '#F7E7C4');
      tp += Rc(300, 382, 16, 86, 3, '#B8342A') + Rc(484, 382, 16, 86, 3, '#B8342A') + Rc(360, 382, 14, 86, 3, '#B8342A') + Rc(426, 382, 14, 86, 3, '#B8342A');
      tp += P('M380 468V420Q400 398 420 420V468Z', '#5A2A1A') + P('M320 468V430Q338 414 356 430V468Z', '#5A2A1A') + P('M444 468V430Q462 414 480 430V468Z', '#5A2A1A');
      tp += P('M240 392Q226 386 220 366Q250 378 276 352H524Q550 378 580 366Q574 386 560 392Z', roof) + Rc(270, 348, 260, 10, 4, '#6E1F16');
      tp += Rc(340, 300, 120, 50, 4, '#F7E7C4') + Rc(352, 304, 12, 46, 3, '#B8342A') + Rc(436, 304, 12, 46, 3, '#B8342A') + Rc(380, 312, 40, 26, 3, '#FFD24A');
      tp += P('M300 310Q288 304 284 286Q310 296 330 272H470Q490 296 516 286Q512 304 500 310Z', roof) + Rc(322, 266, 156, 10, 4, '#6E1F16');
      tp += P('M318 266Q306 250 314 238Q322 256 340 262ZM482 266Q494 250 486 238Q478 256 460 262Z', '#6E1F16') + O(400, 250, 14, gold(d)) + P('M384 262Q400 240 416 262Z', '#6E1F16');
      tp += P('M240 392Q226 386 220 366', 'none', ' stroke="#E8A87C" stroke-width="3" opacity=".7"');
      s += tp;
      return [b, s, '', 1];
    }); },
    function(o){ return mk(o, 'gio-to', function(d){
      var s = '', lf = d.L('ld', ['#7ED05A', '#3C9A3E', '#25752D']);
      [[-60], [-30], [0], [30], [60]].forEach(function(a, i){ s += G(P('M0 0C70 -60 70 -230 0 -300C-70 -230 -70 -60 0 0Z', lf) + S('M0 -10V-290', '#B4EB8F', 3, ' opacity=".7"'), 400, 520, 1, a[0]); });
      s += G(tray(d, 300, 84), 400, 560);
      s += G(banhChung(d), 400, 480, 1.2);
      s += G(banhGiay(d, 62), 222, 566) + G(banhGiay(d, 54), 236, 530);
      s += G(banhGiay(d, 62), 578, 566) + G(banhGiay(d, 54), 564, 530);
      return [ground(d, 400, 668, 260, 22), s];
    }); },
    function(o){ return mk(o, 'gio-to', function(d){
      var s = '', i, br = d.H('dsb', ['#8A561C', '#D9973A', '#FFE29A', '#E9B357', '#9C6421']);
      var fg = Rc(-6, 0, 12, 420, 6, '#7A4A2A') + O(0, -6, 14, gold(d)) + '<g transform="translate(-6 14) scale(-1 1) skewY(10)">' + nguSac(d, 190, 150) + '</g>';
      s += G(fg, 290, 150, 1, -16) + '<g transform="translate(800 0) scale(-1 1)">' + G(fg, 290, 150, 1, -16) + '</g>';
      var dr = '';
      dr += P('M-200 0C-224 40 -232 80 -200 120C-184 140 -176 150 -176 180V250C-176 270 -210 290 -214 320H214C210 290 176 270 176 250V180C176 150 184 140 200 120C232 80 224 40 200 0Z', br);
      dr += Rc(-210, 18, 420, 10, 3, '#8A561C', ' opacity=".55"') + Rc(-224, 62, 448, 8, 3, '#8A561C', ' opacity=".5"');
      for (i = 0; i < 13; i++) dr += O(-180 + i * 30, 44, 7, 'none', ' stroke="#8A561C" stroke-width="2.5" opacity=".7"');
      for (i = 0; i < 12; i++) dr += Ln(-170 + i * 31, 190, -150 + i * 31, 236, '#8A561C', 3, ' opacity=".5"');
      dr += Rc(-176, 176, 352, 6, 2, '#8A561C', ' opacity=".5"') + Rc(-176, 244, 352, 6, 2, '#8A561C', ' opacity=".5"');
      dr += P('M-220 70Q-260 90 -236 130', 'none', ' stroke="#A8681F" stroke-width="12" stroke-linecap="round"') + P('M220 70Q260 90 236 130', 'none', ' stroke="#A8681F" stroke-width="12" stroke-linecap="round"');
      dr += E(0, 0, 200, 52, d.R('dtop', ['#FFE7A6', '#F2C063', '#C98A33'], .45, .4, .65)) + E(0, 0, 200, 52, 'none', ' stroke="#8A561C" stroke-width="5"');
      dr += '<g transform="scale(1 .26)">' + O(0, 0, 160, 'none', ' stroke="#8E5718" stroke-width="5"') + O(0, 0, 120, 'none', ' stroke="#8E5718" stroke-width="4" stroke-dasharray="4 8"') + star(0, 0, 80, '#FFE29A', ' stroke="#8E5718" stroke-width="4"', 26, 14) + '</g>';
      dr += Rc(-120, 100, 36, 160, 18, '#fff', ' opacity=".18"');
      s += G(dr, 400, 440, .86);
      return [ground(d, 400, 706, 240, 20), s];
    }); }
  ];

  /* ---------- 30/4 ---------- */
  H['30-4'] = [
    function(o){ return mk(o, '30-4', function(d){
      var s = '';
      s += G(pole(d, 590), 200, 110) + G(flagVN(d, 440, 290, .14), 208, 130);
      s += G(dove(d), 520, 580, .85, -8);
      s += spark(640, 120, 22, '#FFD43B') + spark(130, 300, 16, '#FFD43B');
      return [ground(d, 200, 704, 70, 12), s];
    }); },
    function(o){ return mk(o, '30-4', function(d){
      var s = '', i, rib = d.L('rb', ['#FF5A47', '#D7261C', '#A9150E']);
      var fl = [[330, 300, '#FF4D6D', '#C9184A'], [470, 290, '#FFD43B', '#F08C00'], [400, 220, '#FF6B6B', '#E03131'], [300, 210, '#FFFFFF', '#FFC9D6'], [500, 200, '#FF8FAB', '#E64980'], [400, 330, '#FFFFFF', '#FFD8E1']];
      s += G(leaf(d, 90, -60), 330, 380) + G(leaf(d, 90, 60), 470, 380) + G(leaf(d, 80, -20), 370, 330) + G(leaf(d, 80, 25), 440, 320);
      fl.forEach(function(f, k){
        var g = '';
        for (i = 0; i < 10; i++) g += P('M0 0C-22 -14 -22 -58 0 -66C22 -58 22 -14 0 0Z', d.L('bq' + k, [f[2], f[3]]), ' transform="rotate(' + i * 36 + ')"');
        for (i = 0; i < 8; i++) g += P('M0 0C-14 -10 -14 -36 0 -42C14 -36 14 -10 0 0Z', f[2], ' transform="rotate(' + (i * 45 + 20) + ')" opacity=".9"');
        g += O(0, 0, 16, '#FFD43B') + O(0, 0, 9, '#F08C00');
        s += G(g, f[0], f[1], 1);
      });
      s += P('M260 360L540 360L430 640H370Z', d.H('wr', ['#E9D3A8', '#FFF4DC', '#D9BE8A']));
      s += P('M260 360L340 360L380 640H370Z', '#fff', ' opacity=".35"');
      s += P('M270 370Q400 330 530 370', 'none', ' stroke="#D9BE8A" stroke-width="4"');
      s += S('M400 530C340 570 250 560 210 620', rib, 26) + S('M400 530C470 580 520 620 580 690', rib, 26);
      s += P('M400 530C360 480 300 490 318 530C330 556 380 540 400 530ZM400 530C440 480 500 490 482 530C470 556 420 540 400 530Z', rib) + O(400, 530, 20, '#D7261C');
      s += G(dove(d), 610, 120, .5, -12);
      return [ground(d, 400, 690, 160, 16), s];
    }); },
    function(o){ return mk(o, '30-4', function(d){
      var s = '';
      s += star(400, 360, 300, d.R('hal', [['#FFE066', .55], ['#FFD43B', .15]]), '', 140);
      s += Ln(572, 370, 590, 110, '#8A5536', 9) + O(590, 106, 9, gold(d)) + G(flagVN(d, 150, 100, .16), 592, 114, 1, 4);
      var k = '';
      k += Rc(352, 590, 38, 76, 16, '#FFDCC0') + Rc(410, 590, 38, 76, 16, '#FFDCC0') + Rc(344, 650, 52, 30, 14, '#E03131') + Rc(404, 650, 52, 30, 14, '#E03131') + Rc(344, 668, 52, 10, 4, '#fff');
      k += P('M330 530H470L478 604Q440 616 404 600H396Q360 616 322 604Z', d.L('qs', ['#3B5BDB', '#2C3E9E']));
      k += P('M336 410Q400 386 464 410L474 540H326Z', d.L('sh', ['#FFFFFF', '#EEF2F7']));
      k += S('M400 404V536', '#D7DEE8', 3) + O(400, 440, 4, '#C6CFDC') + O(400, 480, 4, '#C6CFDC');
      k += P('M360 400L400 452L440 400L420 396L400 420L380 396Z', '#E03131') + P('M392 444L380 498L400 486L420 498L408 444Z', '#E03131') + O(400, 446, 10, '#C92A2A');
      k += S('M462 418Q520 400 564 360', '#FFFFFF', 34) + O(570, 356, 24, '#FFDCC0');
      k += S('M338 418Q290 440 262 400', '#FFFFFF', 34) + O(254, 392, 24, '#FFDCC0') + S('M240 372Q236 358 244 352M254 366Q252 352 260 346', '#F4B08C', 4);
      k += G(kidHead(d, '#3A2A24', false), 400, 280, .98);
      return [ground(d, 400, 690, 140, 16), s + k];
    }); }
  ];

  /* ---------- 2/9 ---------- */
  H['2-9'] = [
    function(o){ return mk(o, '2-9', function(d){
      var b = '', s = '';
      b += d.bg ? burst(d, 'a', 560, 220, 180, '#F76707', '#FFC078', 24, 0) + burst(d, 'b', 240, 560, 120, '#E03131', '#FFA8A8', 18, 6) + burst(d, 'c', 640, 520, 110, '#F59F00', '#FFE066', 16, 3)
        : burst(d, 'a', 560, 220, 180, '#FFD43B', '#FFF3BF', 24, 0) + burst(d, 'b', 240, 560, 120, '#FFE066', '#FFFFFF', 18, 6) + burst(d, 'c', 640, 520, 110, '#FFFFFF', '#FFE8A3', 16, 3);
      s += G(pole(d, 600), 220, 104) + G(flagVN(d, 430, 290, .15), 228, 124, 1, -4);
      s += spark(140, 220, 22, '#FFE066') + spark(700, 380, 18, '#fff');
      return [b, s];
    }); },
    function(o){ return mk(o, '2-9', function(d){
      var b = '', s = '', i, wall = d.L('bw', ['#FFFDF6', '#F1E6CC']);
      b += d.bg ? burst(d, 'a', 190, 220, 130, '#F76707', '#FFC078', 20, 0) + burst(d, 'b', 620, 200, 140, '#E03131', '#FFA8A8', 20, 5)
        : burst(d, 'a', 190, 220, 130, '#FFD43B', '#FFF3BF', 20, 0) + burst(d, 'b', 620, 200, 140, '#FFFFFF', '#FFE3E3', 20, 5);
      s += P('M60 690C140 640 660 640 740 690Z', d.L('gr', ['#8EDB72', '#3E9B3A']));
      s += Rc(110, 610, 580, 30, 6, '#D9C9A6') + Rc(130, 592, 540, 22, 6, '#E9DCC0');
      s += Rc(150, 420, 500, 176, 6, wall) + Rc(130, 400, 540, 30, 6, '#EBDDBC') + Rc(130, 400, 540, 8, 4, '#fff', ' opacity=".6"');
      for (i = 0; i < 12; i++) s += Rc(168 + i * 40, 440, 22, 152, 6, d.H('col', ['#E8DCC0', '#FFFFFF', '#D8C9A6']));
      s += Rc(150, 440, 500, 6, 2, '#D8C9A6', ' opacity=".7"');
      s += Rc(300, 370, 200, 34, 6, '#F4EAD2') + Rc(300, 370, 200, 7, 3, '#fff', ' opacity=".6"');
      s += P('M330 640L350 596H450L470 640Z', '#E2D4B4');
      s += G(pole(d, 520), 400, 140) + G(flagVN(d, 220, 148, .16), 408, 156);
      s += Rc(372, 640, 56, 30, 8, '#C4AC7C');
      return [b, s];
    }); },
    function(o){ return mk(o, '2-9', function(d){
      var s = '';
      s += Ln(400, 560, 400, 90, '#8A5536', 10) + O(400, 86, 13, gold(d)) + G(flagVN(d, 250, 168, .14), 404, 98);
      s += G(lua(d, 380, -130, -1), 300, 690, 1, -6) + G(lua(d, 340, -110, -1), 250, 680, 1, -20) + '<g transform="translate(800 0) scale(-1 1)">' + G(lua(d, 380, -130, -1), 300, 690, 1, -6) + G(lua(d, 340, -110, -1), 250, 680, 1, -20) + '</g>';
      s += G(lotusLeaf(d, 190, 50), 400, 650);
      s += G(lotus(d), 400, 650, 1.25);
      return [ground(d, 400, 712, 220, 18), s];
    }); }
  ];

  window.LNHERO = H;
})();
