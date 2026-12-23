/* Hoạ tiết SVG vẽ tay cho Thông báo nghỉ lễ (lich-nghi-le.html)
   LNART.TH[k]   : bảng màu theo dịp
   LNART.ban(k)  : dải minh hoạ đầu trang (mẫu A, 1240×400)
   LNART.strip(k): dải hoạ tiết chân trang (mẫu A, 1240×64)
   LNART.frame(k): khung viền cả trang (mẫu B, 1240×1754)
   LNART.bg(k), LNART.spill(k): nền màu + hoạ tiết tràn mép thẻ (mẫu C)
   LNART.icon(k) : biểu tượng nhỏ từng dịp (lịch cả năm) */
(function(){
  var uid = 0;
  function nid(p){ return (p || 'g') + (++uid) + Math.floor(Math.random() * 1e4); }
  function n(v){ return Math.round(v * 10) / 10; }
  function G(s, x, y, k, r, op){ return '<g transform="translate(' + n(x) + ' ' + n(y) + ')' + (k && k !== 1 ? ' scale(' + k + ')' : '') + (r ? ' rotate(' + r + ')' : '') + '"' + (op != null ? ' opacity="' + op + '"' : '') + '>' + s + '</g>'; }
  function svg(w, h, s, extra){ return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '"' + (extra || '') + '>' + s + '</svg>'; }
  function lg(id, c1, c2, vert, c3){ return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (vert ? 0 : 1) + '" y2="' + (vert ? 1 : 0) + '"><stop offset="0" stop-color="' + c1 + '"/>' + (c3 ? '<stop offset=".55" stop-color="' + c3 + '"/>' : '') + '<stop offset="1" stop-color="' + c2 + '"/></linearGradient>'; }
  function rg(id, c1, c2, o2){ return '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '" stop-opacity="' + (o2 == null ? 1 : o2) + '"/></radialGradient>'; }
  function pol(cx, cy, k, r1, r2, rot){ var p = []; for (var i = 0; i < k * 2; i++) { var a = (i * 180 / k + (rot || -90)) * Math.PI / 180, r = i % 2 ? r2 : r1; p.push(n(cx + Math.cos(a) * r) + ',' + n(cy + Math.sin(a) * r)); } return p.join(' '); }

  /* ================= HOẠ TIẾT ĐƠN ================= */
  function star(r, c, st){ return '<polygon points="' + pol(0, 0, 5, r, r * .42) + '" fill="' + c + '"' + (st ? ' stroke="' + st + '" stroke-width="' + n(r * .08) + '" stroke-linejoin="round"' : '') + '/>'; }
  function sparkle(r, c){ return '<path d="M0 ' + -r + 'Q' + n(r * .14) + ' ' + n(-r * .14) + ' ' + r + ' 0Q' + n(r * .14) + ' ' + n(r * .14) + ' 0 ' + r + 'Q' + n(-r * .14) + ' ' + n(r * .14) + ' ' + -r + ' 0Q' + n(-r * .14) + ' ' + n(-r * .14) + ' 0 ' + -r + 'Z" fill="' + c + '"/>'; }
  function dot(x, y, r, c, op){ return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + r + '" fill="' + c + '"' + (op != null ? ' opacity="' + op + '"' : '') + '/>'; }

  /* Hoa mai vàng 5 cánh */
  function mai(c, e){
    c = c || '#ffd43b'; e = e || '#f59f00'; var s = '';
    for (var i = 0; i < 5; i++) s += '<g transform="rotate(' + (i * 72) + ')"><ellipse cx="0" cy="-15" rx="11.5" ry="15" fill="' + c + '" stroke="' + e + '" stroke-width="1.8"/><ellipse cx="0" cy="-17" rx="4.5" ry="7" fill="#fff6c2" opacity=".75"/></g>';
    for (var j = 0; j < 9; j++) { var a = j * 40 * Math.PI / 180; s += '<line x1="0" y1="0" x2="' + n(Math.cos(a) * 12) + '" y2="' + n(Math.sin(a) * 12) + '" stroke="#d9480f" stroke-width="1.3"/>' + dot(Math.cos(a) * 12.5, Math.sin(a) * 12.5, 1.8, '#c2410c'); }
    return s + dot(0, 0, 5.5, '#f08c00');
  }
  /* Hoa đào hồng */
  function dao(){
    var s = '';
    for (var i = 0; i < 5; i++) s += '<g transform="rotate(' + (i * 72) + ')"><path d="M0 -2C-13 -6 -17 -24 -7 -31L0 -26L7 -31C17 -24 13 -6 0 -2Z" fill="#ffa3c2" stroke="#e8577f" stroke-width="1.8" stroke-linejoin="round"/><path d="M0 -6C-6 -9 -8 -18 -3 -22L0 -20L3 -22C8 -18 6 -9 0 -6Z" fill="#ffd3e2"/></g>';
    for (var j = 0; j < 8; j++) { var a = j * 45 * Math.PI / 180; s += '<line x1="0" y1="0" x2="' + n(Math.cos(a) * 11) + '" y2="' + n(Math.sin(a) * 11) + '" stroke="#c2255c" stroke-width="1.3"/>' + dot(Math.cos(a) * 11.5, Math.sin(a) * 11.5, 1.7, '#ffd43b'); }
    return s + dot(0, 0, 5, '#d6336c');
  }
  function bud(kind){ var c = kind === 'dao' ? '#ff8fb3' : '#ffc61a', e = kind === 'dao' ? '#e8577f' : '#f08c00'; return '<path d="M0 6C-5 0 -6 -9 0 -14C6 -9 5 0 0 6Z" fill="' + c + '" stroke="' + e + '" stroke-width="1.4"/><path d="M-5 4Q0 -2 5 4Q0 9 -5 4Z" fill="#6b8e23"/>'; }
  function leaf(c, l){ l = l || 30; return '<path d="M0 0C' + n(l * .28) + ' ' + n(-l * .3) + ' ' + n(l * .26) + ' ' + n(-l * .75) + ' 0 ' + -l + 'C' + n(-l * .26) + ' ' + n(-l * .75) + ' ' + n(-l * .28) + ' ' + n(-l * .3) + ' 0 0Z" fill="' + c + '"/><path d="M0 -2L0 ' + n(-l * .85) + '" stroke="#fff" stroke-opacity=".45" stroke-width="1.4"/>'; }

  /* Cành hoa vẽ theo thủ tục: gốc (x,y), dài len, hướng ang (độ), cong bend */
  function branch(x, y, len, ang, bend, kind, k){
    k = k || 1; var a = ang * Math.PI / 180, ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len;
    var px = -Math.sin(a), py = Math.cos(a), cx = (x + ex) / 2 + px * bend, cy = (y + ey) / 2 + py * bend;
    function pt(t, x0, y0, x1, y1, x2, y2){ var u = 1 - t; return [u * u * x0 + 2 * u * t * x1 + t * t * x2, u * u * y0 + 2 * u * t * y1 + t * t * y2]; }
    var col = '#5c3317', s = '<path d="M' + n(x) + ' ' + n(y) + 'Q' + n(cx) + ' ' + n(cy) + ' ' + n(ex) + ' ' + n(ey) + '" stroke="' + col + '" stroke-width="' + n(9 * k) + '" fill="none" stroke-linecap="round"/>';
    var fl = '', subs = [[.3, 38, .5], [.55, -34, .42], [.78, 30, .3]];
    subs.forEach(function(sb){
      var p = pt(sb[0], x, y, cx, cy, ex, ey), b = a + sb[1] * Math.PI / 180, L = len * sb[2], qx = p[0] + Math.cos(b) * L, qy = p[1] + Math.sin(b) * L;
      var mx = (p[0] + qx) / 2 - Math.sin(b) * L * .12, my = (p[1] + qy) / 2 + Math.cos(b) * L * .12;
      s += '<path d="M' + n(p[0]) + ' ' + n(p[1]) + 'Q' + n(mx) + ' ' + n(my) + ' ' + n(qx) + ' ' + n(qy) + '" stroke="' + col + '" stroke-width="' + n(5 * k) + '" fill="none" stroke-linecap="round"/>';
      fl += G(kind === 'dao' ? dao() : mai(), qx, qy, .95 * k, sb[1] * 2);
      var m2 = pt(.55, p[0], p[1], mx, my, qx, qy); fl += G(bud(kind), m2[0] + 6 * k, m2[1] - 6 * k, 1.1 * k, sb[1]);
      fl += G(leaf(kind === 'dao' ? '#7cb342' : '#8bbf4a', 22), m2[0], m2[1], k, sb[1] * -1.5 + ang + 60);
    });
    [.18, .45, .66, .9, 1].forEach(function(t, i){ var p = pt(t, x, y, cx, cy, ex, ey), o = (i % 2 ? 1 : -1) * 14 * k; fl += G(i % 3 === 2 ? bud(kind) : (kind === 'dao' ? dao() : mai()), p[0] + px * o, p[1] + py * o, (i % 3 === 2 ? 1.3 : (.85 + (i % 2) * .25)) * k, i * 37); });
    return s + fl;
  }

  /* Đèn lồng đỏ */
  function lantern(c, d, str){
    c = c || '#e03131'; d = d || '#a51d1d'; var gd = '#f8b400', id = nid('ln');
    return '<defs>' + rg(id, '#ff6b5b', c) + '</defs>' + (str ? '<line x1="0" y1="' + -str + '" x2="0" y2="-40" stroke="#b07a12" stroke-width="2.5"/>' : '') +
      '<rect x="-15" y="-46" width="30" height="10" rx="3" fill="' + gd + '"/><ellipse cx="0" cy="0" rx="36" ry="38" fill="url(#' + id + ')"/>' +
      '<ellipse cx="0" cy="0" rx="22" ry="38" fill="none" stroke="' + d + '" stroke-width="2.2"/><ellipse cx="0" cy="0" rx="8" ry="38" fill="none" stroke="' + d + '" stroke-width="2.2"/>' +
      '<path d="M-35 -8H35M-35 8H35" stroke="' + gd + '" stroke-width="2" opacity=".85"/><ellipse cx="-17" cy="-14" rx="5" ry="12" fill="#fff" opacity=".28"/>' +
      '<rect x="-15" y="36" width="30" height="10" rx="3" fill="' + gd + '"/>' + dot(0, 52, 4.5, gd) + '<path d="M-6 54L-8 82M-2 55L-2 86M2 55L2 86M6 54L8 82" stroke="' + c + '" stroke-width="2.4" stroke-linecap="round"/>';
  }
  /* Bao lì xì */
  function lixi(){
    return '<rect x="-26" y="-36" width="52" height="72" rx="6" fill="#e03131"/><rect x="-21" y="-31" width="42" height="62" rx="4" fill="none" stroke="#ffcf3f" stroke-width="2"/>' +
      '<path d="M-26 -30L0 -10L26 -30V-30Q26 -36 20 -36H-20Q-26 -36 -26 -30Z" fill="#c92a2a"/>' + dot(0, -8, 11, '#ffcf3f') + '<rect x="-4" y="-12" width="8" height="8" fill="#c92a2a" transform="rotate(45 0 -8)"/>' +
      G(mai('#ffe066', '#f2b400'), 0, 16, .42);
  }
  /* Bánh chưng */
  function banhChung(){
    return '<rect x="-36" y="-34" width="72" height="72" rx="7" fill="#1f7a3a"/><rect x="-36" y="-38" width="72" height="72" rx="7" fill="#2f9e4f"/><rect x="-28" y="-30" width="56" height="56" rx="4" fill="#40b061"/>' +
      '<path d="M-28 -22L28 -22M-28 18L28 18" stroke="#2f9e4f" stroke-width="1.4"/>' +
      '<path d="M-36 -14H36M-36 10H36M-12 -38V34M12 -38V34" stroke="#f3e2b0" stroke-width="4"/><path d="M-6 -42Q0 -52 6 -42M-6 -42Q-14 -48 -12 -40M6 -42Q14 -48 12 -40" stroke="#f3e2b0" stroke-width="3" fill="none"/>';
  }
  /* Bánh giầy */
  function banhGiay(){ return '<ellipse cx="0" cy="12" rx="44" ry="13" fill="#3a9d4f"/><path d="M-44 12Q0 30 44 12" stroke="#2b7a3c" stroke-width="2" fill="none"/><ellipse cx="0" cy="4" rx="34" ry="14" fill="#e9e1cf"/><ellipse cx="0" cy="0" rx="34" ry="14" fill="#fffdf6" stroke="#e2d6bb" stroke-width="2"/><ellipse cx="-10" cy="-4" rx="12" ry="4" fill="#fff" opacity=".9"/>'; }
  /* Dây pháo */
  function phao(nn){
    nn = nn || 7; var s = '<path d="M0 -10V' + (nn * 22 + 6) + '" stroke="#b07a12" stroke-width="2.5"/>' + G('<path d="M0 0L-12 -10L-12 10ZM0 0L12 -10L12 10Z" fill="#ffcf3f"/>' + dot(0, 0, 5, '#e03131'), 0, -12);
    for (var i = 0; i < nn; i++) { var y = 8 + i * 22, sd = i % 2 ? 1 : -1; s += G('<rect x="-6" y="-14" width="12" height="28" rx="3" fill="#e03131"/><rect x="-6" y="-14" width="12" height="5" rx="2" fill="#ffcf3f"/><rect x="-6" y="9" width="12" height="5" rx="2" fill="#ffcf3f"/><rect x="-3" y="-11" width="3" height="20" fill="#fff" opacity=".25"/>', sd * 9, y, 1, sd * 28); }
    return s;
  }
  /* Chú dê Đinh Mùi 2027 */
  function de(){
    var w = '#fffaf0', o = '#e2cfb0', h = '#c99a5b';
    return '<ellipse cx="0" cy="50" rx="40" ry="6" fill="#000" opacity=".12"/>' +
      '<rect x="-27" y="22" width="11" height="26" rx="5" fill="#8d5a3b"/><rect x="-11" y="24" width="11" height="25" rx="5" fill="#a0694a"/><rect x="5" y="24" width="11" height="25" rx="5" fill="#a0694a"/><rect x="18" y="22" width="11" height="26" rx="5" fill="#8d5a3b"/>' +
      '<path d="M38 12q12 -6 10 -16q-8 4 -12 10z" fill="' + w + '" stroke="' + o + '" stroke-width="2"/>' +
      '<ellipse cx="0" cy="16" rx="40" ry="24" fill="' + w + '" stroke="' + o + '" stroke-width="2.4"/>' +
      [-28, -14, 0, 14, 28].map(function(x){ return dot(x, 0 - Math.abs(x) * .2, 9, w); }).join('') +
      '<path d="M-22 -4Q0 8 22 -4L24 6Q0 20 -24 6Z" fill="#e03131"/><path d="M10 6l8 20l8 -4l-6 -18z" fill="#c92a2a"/>' + dot(-4, 10, 3, '#ffcf3f') +
      '<ellipse cx="-34" cy="-30" rx="14" ry="7" fill="' + w + '" stroke="' + o + '" stroke-width="2" transform="rotate(24 -34 -30)"/><ellipse cx="-34" cy="-30" rx="8" ry="3.5" fill="#ffc2cf" transform="rotate(24 -34 -30)"/>' +
      '<ellipse cx="34" cy="-30" rx="14" ry="7" fill="' + w + '" stroke="' + o + '" stroke-width="2" transform="rotate(-24 34 -30)"/><ellipse cx="34" cy="-30" rx="8" ry="3.5" fill="#ffc2cf" transform="rotate(-24 34 -30)"/>' +
      '<path d="M-12 -50C-22 -66 -40 -60 -36 -46C-33 -38 -24 -42 -26 -48" stroke="' + h + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M12 -50C22 -66 40 -60 36 -46C33 -38 24 -42 26 -48" stroke="' + h + '" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-30" rx="28" ry="26" fill="' + w + '" stroke="' + o + '" stroke-width="2.4"/>' +
      dot(-8, -55, 8, w) + dot(4, -57, 8, w) + dot(13, -52, 7, w) +
      '<ellipse cx="-10" cy="-31" rx="4" ry="5" fill="#3b2a20"/><ellipse cx="10" cy="-31" rx="4" ry="5" fill="#3b2a20"/>' + dot(-8.6, -33, 1.5, '#fff') + dot(11.4, -33, 1.5, '#fff') +
      '<ellipse cx="-17" cy="-20" rx="6" ry="3.5" fill="#ffadbf"/><ellipse cx="17" cy="-20" rx="6" ry="3.5" fill="#ffadbf"/>' +
      '<path d="M-5 -18Q-2.5 -13 0 -17Q2.5 -13 5 -18" stroke="#8d5a3b" stroke-width="2" fill="none" stroke-linecap="round"/>';
  }
  /* Pháo hoa */
  function firework(r, c1, c2){
    var s = '';
    for (var i = 0; i < 16; i++) { var a = i * 22.5 * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a); s += '<line x1="' + n(cs * r * .32) + '" y1="' + n(sn * r * .32) + '" x2="' + n(cs * r * .9) + '" y2="' + n(sn * r * .9) + '" stroke="' + c1 + '" stroke-width="' + n(r * .045) + '" stroke-linecap="round"/>' + dot(cs * r, sn * r, n(r * .05), c1); }
    for (var j = 0; j < 8; j++) { var b = (j * 45 + 22) * Math.PI / 180; s += '<line x1="' + n(Math.cos(b) * r * .14) + '" y1="' + n(Math.sin(b) * r * .14) + '" x2="' + n(Math.cos(b) * r * .55) + '" y2="' + n(Math.sin(b) * r * .55) + '" stroke="' + c2 + '" stroke-width="' + n(r * .04) + '" stroke-linecap="round"/>' + dot(Math.cos(b) * r * .62, Math.sin(b) * r * .62, n(r * .045), c2); }
    return s + sparkle(r * .16, c2);
  }
  function balloon(c, str){
    var id = nid('bl');
    return '<defs>' + rg(id, '#ffffff', c, 1).replace('<stop offset="0" stop-color="#ffffff"/>', '<stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".35" stop-color="' + c + '"/>') + '</defs>' +
      '<path d="M0 34Q-8 52 0 70Q8 88 0 ' + (str || 110) + '" stroke="#8c8c8c" stroke-width="1.6" fill="none"/>' +
      '<ellipse cx="0" cy="0" rx="26" ry="32" fill="' + c + '"/><ellipse cx="0" cy="0" rx="26" ry="32" fill="url(#' + id + ')" transform="translate(-6 -8)" opacity=".7"/>' +
      '<path d="M-5 36L0 30L5 36Z" fill="' + c + '"/><ellipse cx="-9" cy="-12" rx="5" ry="9" fill="#fff" opacity=".55" transform="rotate(20 -9 -12)"/>';
  }
  function clock(){
    var s = '<path d="M-26 34L-34 46M26 34L34 46" stroke="#7a4a1d" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M-42 -26A16 16 0 0 1 -18 -44Z" fill="#ffc53d"/><path d="M42 -26A16 16 0 0 0 18 -44Z" fill="#ffc53d"/><rect x="-4" y="-50" width="8" height="10" fill="#7a4a1d"/>' +
      dot(0, 0, 40, '#ff6b5b') + dot(0, 0, 32, '#fffdf7');
    for (var i = 0; i < 12; i++) { var a = i * 30 * Math.PI / 180; s += '<line x1="' + n(Math.sin(a) * 25) + '" y1="' + n(-Math.cos(a) * 25) + '" x2="' + n(Math.sin(a) * (i % 3 ? 28 : 29.5)) + '" y2="' + n(-Math.cos(a) * (i % 3 ? 28 : 29.5)) + '" stroke="#5a3a1a" stroke-width="' + (i % 3 ? 1.6 : 3) + '" stroke-linecap="round"/>'; }
    return s + '<line x1="0" y1="0" x2="-2" y2="-16" stroke="#3b2a20" stroke-width="4" stroke-linecap="round"/><line x1="0" y1="0" x2="-1" y2="-24" stroke="#3b2a20" stroke-width="2.6" stroke-linecap="round"/>' + dot(0, 0, 3.5, '#e03131');
  }
  function gift(c, r){ return '<rect x="-30" y="-20" width="60" height="46" rx="5" fill="' + c + '"/><rect x="-34" y="-30" width="68" height="14" rx="4" fill="' + c + '"/><rect x="-34" y="-30" width="68" height="14" rx="4" fill="#fff" opacity=".2"/><rect x="-6" y="-30" width="12" height="56" fill="' + r + '"/><path d="M0 -30C-20 -52 -34 -34 0 -30C34 -34 20 -52 0 -30Z" fill="' + r + '"/>'; }

  /* Trống đồng (mặt trống, hoa văn) */
  function bird(c){ return '<path d="M-14 0C-9 -5 2 -6 7 -2L18 -4L8 1C4 4 -6 5 -12 3L-18 8L-15 1L-20 -5Z" fill="' + c + '"/><path d="M-4 -4L-8 -11M0 -5L-2 -12" stroke="' + c + '" stroke-width="1.6"/>'; }
  function trongDong(R, c, fill){
    var s = '<circle r="' + R + '" fill="' + (fill || 'none') + '" stroke="' + c + '" stroke-width="' + n(R * .022) + '"/>';
    [.93, .8, .66, .5, .33, .2].forEach(function(f){ s += '<circle r="' + n(R * f) + '" fill="none" stroke="' + c + '" stroke-width="' + n(R * .012) + '"/>'; });
    s += '<polygon points="' + pol(0, 0, 14, R * .19, R * .075) + '" fill="' + c + '"/>';
    function ring(r1, r2, k, f){ for (var i = 0; i < k; i++) { var a = i * 360 / k; s += f(a, r1, r2); } }
    ring(.2, .33, 44, function(a){ var t = a * Math.PI / 180; return '<line x1="' + n(Math.cos(t) * R * .22) + '" y1="' + n(Math.sin(t) * R * .22) + '" x2="' + n(Math.cos(t) * R * .31) + '" y2="' + n(Math.sin(t) * R * .31) + '" stroke="' + c + '" stroke-width="' + n(R * .008) + '"/>'; });
    ring(.33, .5, 10, function(a){ var t = a * Math.PI / 180, rr = R * .415; return G(bird(c), Math.cos(t) * rr, Math.sin(t) * rr, R * .0055, a + 90); });
    ring(.5, .66, 28, function(a){ var t = a * Math.PI / 180, rr = R * .58; return '<circle cx="' + n(Math.cos(t) * rr) + '" cy="' + n(Math.sin(t) * rr) + '" r="' + n(R * .045) + '" fill="none" stroke="' + c + '" stroke-width="' + n(R * .009) + '"/>' + dot(Math.cos(t) * rr, Math.sin(t) * rr, n(R * .014), c); });
    var z = ''; for (var i = 0; i <= 64; i++) { var t = i * 360 / 64 * Math.PI / 180, rr = R * (i % 2 ? .77 : .69); z += (i ? 'L' : 'M') + n(Math.cos(t) * rr) + ' ' + n(Math.sin(t) * rr); }
    s += '<path d="' + z + '" fill="none" stroke="' + c + '" stroke-width="' + n(R * .011) + '"/>';
    ring(.8, .93, 72, function(a){ var t = a * Math.PI / 180; return '<line x1="' + n(Math.cos(t) * R * .82) + '" y1="' + n(Math.sin(t) * R * .82) + '" x2="' + n(Math.cos(t) * R * .91) + '" y2="' + n(Math.sin(t) * R * .91) + '" stroke="' + c + '" stroke-width="' + n(R * .007) + '"/>'; });
    return s;
  }
  /* Nón lá */
  function nonLa(){
    var s = '<path d="M0 -46L62 14Q0 32 -62 14Z" fill="#f7dc9c" stroke="#c18e3e" stroke-width="2.4" stroke-linejoin="round"/>';
    for (var i = -4; i <= 4; i++) s += '<path d="M0 -46L' + (i * 14) + ' ' + n(22 - Math.abs(i) * 2) + '" stroke="#ddb46a" stroke-width="1.2"/>';
    [-.75, -.5, -.25].forEach(function(f){ var y = -46 + (f + 1) * 60, w = (y + 46) / 60 * 62; s += '<path d="M' + n(-w) + ' ' + n(y) + 'Q0 ' + n(y + 10 * (f + 1)) + ' ' + n(w) + ' ' + n(y) + '" stroke="#e3c27f" stroke-width="1.4" fill="none"/>'; });
    return s + '<path d="M-62 14Q0 32 62 14" stroke="#a8742c" stroke-width="3.5" fill="none"/><path d="M-30 22Q-26 54 0 60Q26 54 30 22" stroke="#e64980" stroke-width="3.5" fill="none"/>' + G('<path d="M0 0L-12 -7L-12 7ZM0 0L12 -7L12 7Z" fill="#e64980"/>', 0, 60);
  }
  /* Hoa sen */
  function sen(){
    var id = nid('sn'), id2 = nid('sn');
    function pet(w, h, r, f){ return '<path d="M0 0C' + w + ' ' + n(-h * .3) + ' ' + n(w * .6) + ' ' + n(-h * .85) + ' 0 ' + -h + 'C' + n(-w * .6) + ' ' + n(-h * .85) + ' ' + -w + ' ' + n(-h * .3) + ' 0 0Z" transform="rotate(' + r + ')" fill="' + f + '" stroke="#e0578a" stroke-width="1.6"/>'; }
    return '<defs>' + lg(id, '#f06595', '#ffe3ee', true) + lg(id2, '#f783ac', '#fff0f6', true) + '</defs><g transform="translate(0 20)">' +
      pet(18, 50, -68, 'url(#' + id + ')') + pet(18, 50, 68, 'url(#' + id + ')') + pet(20, 58, -40, 'url(#' + id + ')') + pet(20, 58, 40, 'url(#' + id + ')') +
      pet(20, 64, -14, 'url(#' + id2 + ')') + pet(20, 64, 14, 'url(#' + id2 + ')') + pet(18, 62, 0, 'url(#' + id + ')') +
      pet(17, 40, -28, 'url(#' + id2 + ')') + pet(17, 40, 28, 'url(#' + id2 + ')') +
      '<path d="M-26 2Q0 12 26 2Q0 -4 -26 2Z" fill="#69a84f"/></g>';
  }
  function laSen(){
    var s = '<ellipse cx="0" cy="0" rx="58" ry="20" fill="#2f9e44"/><ellipse cx="0" cy="-2" rx="52" ry="16" fill="#51cf66"/><path d="M0 -2L4 -18L-4 -18Z" fill="#2f9e44"/>';
    for (var i = 0; i < 9; i++) { var a = (i * 40 + 20) * Math.PI / 180; s += '<line x1="0" y1="-2" x2="' + n(Math.cos(a) * 46) + '" y2="' + n(Math.sin(a) * 13 - 2) + '" stroke="#2f9e44" stroke-width="1.4"/>'; }
    return s;
  }
  function nuSen(){ return '<path d="M0 0V60" stroke="#5c940d" stroke-width="4"/><path d="M0 0C14 -8 12 -30 0 -40C-12 -30 -14 -8 0 0Z" fill="#f783ac" stroke="#e0578a" stroke-width="1.6"/><path d="M0 0C6 -10 5 -24 0 -32" stroke="#ffdeeb" stroke-width="2" fill="none"/>'; }
  /* Quạt giấy */
  function quat(){
    var s = '', R = 66, k = 12, a0 = -165, a1 = -15;
    for (var i = 0; i < k; i++) {
      var t1 = (a0 + (a1 - a0) * i / k) * Math.PI / 180, t2 = (a0 + (a1 - a0) * (i + 1) / k) * Math.PI / 180;
      s += '<path d="M' + n(Math.cos(t1) * 16) + ' ' + n(Math.sin(t1) * 16) + 'L' + n(Math.cos(t1) * R) + ' ' + n(Math.sin(t1) * R) + 'A' + R + ' ' + R + ' 0 0 1 ' + n(Math.cos(t2) * R) + ' ' + n(Math.sin(t2) * R) + 'L' + n(Math.cos(t2) * 16) + ' ' + n(Math.sin(t2) * 16) + 'Z" fill="' + (i % 2 ? '#e8590c' : '#d6336c') + '"/>';
    }
    s += '<path d="M' + n(Math.cos(a0 * Math.PI / 180) * 52) + ' ' + n(Math.sin(a0 * Math.PI / 180) * 52) + 'A52 52 0 0 1 ' + n(Math.cos(a1 * Math.PI / 180) * 52) + ' ' + n(Math.sin(a1 * Math.PI / 180) * 52) + '" stroke="#ffd43b" stroke-width="4" fill="none" stroke-dasharray="2 7" stroke-linecap="round"/>';
    for (var j = 0; j <= k; j++) { var t = (a0 + (a1 - a0) * j / k) * Math.PI / 180; s += '<line x1="0" y1="0" x2="' + n(Math.cos(t) * 18) + '" y2="' + n(Math.sin(t) * 18) + '" stroke="#7a4a1d" stroke-width="2.4"/>'; }
    return s + G(sen(), 0, -36, .32) + dot(0, 0, 5, '#7a4a1d') + '<path d="M0 4Q-4 22 4 34" stroke="#e03131" stroke-width="2.4" fill="none"/>' + dot(4, 36, 3.5, '#ffcf3f');
  }
  /* Trống hội */
  function trong(){
    var s = '<path d="M-38 -18Q-46 6 -38 30L38 30Q46 6 38 -18Z" fill="#d9381e"/><path d="M-38 30Q0 44 38 30" fill="#a51d1d"/>' +
      '<path d="M-41 6H41" stroke="#ffcf3f" stroke-width="5"/><path d="M-41 6H41" stroke="#a51d1d" stroke-width="1.5" stroke-dasharray="4 4"/>' +
      '<ellipse cx="0" cy="-18" rx="38" ry="11" fill="#f5deb0" stroke="#b5832f" stroke-width="3"/>' + G(trongDong(9, '#c98a2c'), 0, -18, 1) ;
    for (var i = 0; i < 9; i++) { var x = -32 + i * 8; s += dot(x, -6 + Math.abs(x) * .05, 1.8, '#ffcf3f') + dot(x, 22 - Math.abs(x) * .02, 1.8, '#ffcf3f'); }
    return s + '<path d="M-30 -60L6 -24M30 -62L-4 -26" stroke="#7a4a1d" stroke-width="5" stroke-linecap="round"/>' + dot(-30, -60, 7, '#e03131') + dot(30, -62, 7, '#e03131');
  }
  /* Mái đền */
  function mai2(w, y, h, c){ return '<path d="M' + -w + ' ' + y + 'C' + n(-w + 14) + ' ' + (y - 2) + ' ' + n(-w + 18) + ' ' + (y - 8) + ' ' + n(-w * .82) + ' ' + (y - h) + 'L' + n(w * .82) + ' ' + (y - h) + 'C' + n(w - 18) + ' ' + (y - 8) + ' ' + n(w - 14) + ' ' + (y - 2) + ' ' + w + ' ' + y + 'L' + n(w * .86) + ' ' + (y - 4) + 'L' + n(-w * .86) + ' ' + (y - 4) + 'Z" fill="' + c + '"/>' + '<path d="M' + n(-w * .82) + ' ' + (y - h) + 'H' + n(w * .82) + '" stroke="#e8b34a" stroke-width="3"/>' +
    '<path d="M' + -w + ' ' + y + 'q-6 -8 -2 -16q4 6 10 4" stroke="#e8b34a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M' + w + ' ' + y + 'q6 -8 2 -16q-4 6 -10 4" stroke="#e8b34a" stroke-width="3" fill="none" stroke-linecap="round"/>'; }
  function den(){
    var s = '<rect x="-104" y="-12" width="208" height="14" rx="3" fill="#c8a27a"/><rect x="-92" y="-22" width="184" height="12" fill="#ddbf98"/>' +
      '<rect x="-74" y="-66" width="148" height="46" fill="#fff1d6"/>';
    [-66, -38, 30, 58].forEach(function(x){ s += '<rect x="' + x + '" y="-66" width="8" height="46" fill="#b3261e"/>'; });
    s += '<path d="M-20 -22V-48Q0 -62 20 -48V-22Z" fill="#e8b34a"/><path d="M0 -22V-56" stroke="#b07a12" stroke-width="2"/>' +
      mai2(98, -62, 18, '#a33a2a') + '<rect x="-46" y="-96" width="92" height="22" fill="#fff1d6"/><rect x="-46" y="-96" width="92" height="5" fill="#e8b34a"/>' + mai2(64, -94, 16, '#b8432f') +
      dot(0, -118, 7, '#ffcf3f') + '<path d="M-14 -112Q-7 -122 0 -118Q7 -122 14 -112" stroke="#e8b34a" stroke-width="3" fill="none"/>';
    return s;
  }
  /* Cờ đỏ sao vàng bay */
  function co(w, pole){
    var h = w * 2 / 3, id = nid('co');
    var s = '<defs>' + lg(id, '#ff3b30', '#c8102e') + '</defs><path d="M0 0C' + n(w * .33) + ' ' + n(-h * .12) + ' ' + n(w * .66) + ' ' + n(h * .12) + ' ' + w + ' 0L' + w + ' ' + h + 'C' + n(w * .66) + ' ' + n(h * 1.12) + ' ' + n(w * .33) + ' ' + n(h * .88) + ' 0 ' + h + 'Z" fill="url(#' + id + ')"/>' +
      '<path d="M' + n(w * .5) + ' ' + n(h * .02) + 'C' + n(w * .6) + ' ' + n(h * .3) + ' ' + n(w * .6) + ' ' + n(h * .7) + ' ' + n(w * .5) + ' ' + n(h * 1.0) + '" stroke="#fff" stroke-opacity=".12" stroke-width="' + n(w * .1) + '" fill="none"/>' +
      G(star(h * .3, '#ffde00'), w * .5, h * .52, 1, -4);
    if (pole) s = '<rect x="-7" y="-14" width="7" height="' + pole + '" rx="3" fill="#8a5a2b"/>' + dot(-3.5, -16, 7, '#f2b400') + G(s, 0, -4);
    return s;
  }
  /* Chim bồ câu ngậm cành ô liu */
  function dove(){
    var st = 'stroke="#b9c9d6" stroke-width="2" stroke-linejoin="round"';
    return '<path d="M-6 -2C-18 -26 -10 -54 14 -66C10 -48 16 -32 28 -20Z" fill="#f1f6fb" ' + st + '/>' +
      '<path d="M-2 -10C-6 -20 -4 -32 4 -40M6 -12C4 -24 8 -36 14 -44" stroke="#c9d6e2" stroke-width="1.6" fill="none"/>' +
      '<path d="M-42 6L-64 -6L-58 6L-66 16L-42 12Z" fill="#fff" ' + st + '/>' +
      '<path d="M-44 6C-28 -6 2 -10 22 -4C30 -14 42 -14 46 -6L56 -3L46 1C42 12 28 18 10 18C-12 20 -30 16 -44 6Z" fill="#fff" ' + st + '/>' +
      '<path d="M-20 4C-10 18 10 20 24 8C14 2 -6 -2 -20 4Z" fill="#e7eef5"/>' + dot(40, -6, 2.2, '#2b2b2b') + '<path d="M46 -6L56 -3L46 1Z" fill="#f59f00"/>' +
      '<path d="M52 -2Q66 4 74 18" stroke="#5c940d" stroke-width="2.2" fill="none"/>' + G(leaf('#74b816', 14), 60, 2, 1, 120) + G(leaf('#5c940d', 14), 66, 8, 1, 40) + G(leaf('#74b816', 13), 70, 14, 1, 130) + G(leaf('#5c940d', 12), 74, 18, 1, 70);
  }
  /* Bông lúa */
  function lua(h, c){
    h = h || 120; c = c || '#f2b632'; var s = '<path d="M0 0C4 ' + n(-h * .35) + ' 12 ' + n(-h * .7) + ' 30 ' + -h + '" stroke="#b7791f" stroke-width="3" fill="none"/>';
    for (var i = 0; i < 9; i++) { var t = .3 + i * .08, x = 30 * t * t * 1.1, y = -h * t; s += '<ellipse cx="' + n(x + (i % 2 ? 8 : -8)) + '" cy="' + n(y) + '" rx="5" ry="11" fill="' + c + '" stroke="#c98a12" stroke-width="1.4" transform="rotate(' + (i % 2 ? 34 : -28) + ' ' + n(x + (i % 2 ? 8 : -8)) + ' ' + n(y) + ')"/>'; }
    return s + '<path d="M0 0C-10 -30 -30 -50 -44 -56C-30 -40 -16 -24 0 0Z" fill="#74b816"/>';
  }
  /* Hoa tròn nhiều màu */
  function hoa(c, cc){
    var s = ''; for (var i = 0; i < 6; i++) { var a = i * 60 * Math.PI / 180; s += dot(Math.cos(a) * 11, Math.sin(a) * 11, 9, c); }
    return s + dot(0, 0, 7.5, cc || '#ffd43b') + dot(-2, -2, 2.5, '#fff', .7);
  }
  function bouquet(cols){
    var s = '';
    [[-40, 30, -30], [-14, 0, -10], [14, 10, 12], [40, 34, 32], [0, 36, 0]].forEach(function(p, i){ s += '<path d="M' + p[0] + ' ' + p[1] + 'Q' + (p[0] * .3) + ' 70 0 110" stroke="#5c940d" stroke-width="3" fill="none"/>'; });
    s += G(leaf('#74b816', 34), -20, 80, 1, -50) + G(leaf('#5c940d', 34), 20, 84, 1, 50);
    [[-40, 30], [-14, 0], [14, 10], [40, 34], [0, 36]].forEach(function(p, i){ s += G(hoa(cols[i % cols.length], i % 2 ? '#fff3bf' : '#ffd43b'), p[0], p[1], 1.25); });
    return s;
  }
  /* Dải lụa đỏ */
  function silk(path, w, id, c1, c2){ return '<defs>' + lg(id, c1 || '#ff4d4d', c2 || '#c8102e') + '</defs><path d="' + path + '" stroke="url(#' + id + ')" stroke-width="' + w + '" fill="none" stroke-linecap="round"/><path d="' + path + '" stroke="#ffd43b" stroke-width="2" fill="none" opacity=".7" transform="translate(0 ' + n(w * .36) + ')"/>'; }
  /* Mây cuộn */
  function may(c, f){ return '<path d="M0 0C-4 -18 18 -26 28 -14C34 -30 60 -28 62 -10C76 -12 82 4 70 10H4C-8 10 -10 2 0 0Z" fill="' + (f || 'none') + '" stroke="' + c + '" stroke-width="3" stroke-linejoin="round"/><path d="M30 -2C30 -10 40 -12 42 -6C44 -2 38 0 36 -4" stroke="' + c + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>'; }
  function cloud(c){ return '<path d="M-60 16C-74 16 -74 -4 -58 -4C-60 -22 -36 -28 -26 -16C-20 -36 12 -38 18 -14C30 -24 52 -16 48 0C64 -2 70 16 54 16Z" fill="' + (c || '#fff') + '"/>'; }
  function sun(r, c){ var s = ''; for (var i = 0; i < 12; i++) { var a = i * 30 * Math.PI / 180; s += '<line x1="' + n(Math.cos(a) * r * 1.2) + '" y1="' + n(Math.sin(a) * r * 1.2) + '" x2="' + n(Math.cos(a) * r * 1.5) + '" y2="' + n(Math.sin(a) * r * 1.5) + '" stroke="' + c + '" stroke-width="' + n(r * .1) + '" stroke-linecap="round"/>'; } return s + dot(0, 0, r, c); }
  /* Hội trường Ba Đình cách điệu + cột cờ + thảm cỏ ô vuông */
  function baDinh(){
    var s = '';
    for (var r = 0; r < 3; r++) for (var i = 0; i < 9; i++) { var y = 10 + r * 14, x0 = -150 + i * 34 - r * 6; s += '<path d="M' + n(x0) + ' ' + y + 'h28l-3 11h-28z" fill="' + ((r + i) % 2 ? '#5fbf4f' : '#7bd06a') + '"/>'; }
    s += '<rect x="-130" y="-10" width="260" height="14" fill="#e6d3b3"/><rect x="-118" y="-20" width="236" height="12" fill="#f1e2c6"/>' +
      '<rect x="-104" y="-86" width="208" height="68" fill="#fff8ec"/><rect x="-112" y="-98" width="224" height="14" fill="#f3e3c4"/><rect x="-104" y="-104" width="208" height="7" fill="#e8d2a8"/>';
    for (var j = 0; j < 9; j++) s += '<rect x="' + (-96 + j * 23) + '" y="-84" width="10" height="64" fill="#efe0c2"/><rect x="' + (-86 + j * 23) + '" y="-84" width="4" height="64" fill="#d8c29a" opacity=".7"/>';
    s += '<rect x="-30" y="-112" width="60" height="9" fill="#f3e3c4"/>' + G(star(9, '#e03131'), 0, -98);
    s += '<rect x="-182" y="-200" width="5" height="210" fill="#8a8f98"/>' + dot(-179.5, -202, 5, '#f2b400') + G(co(76), -177, -196);
    return s;
  }
  /* Bộ dây cờ đuôi nheo */
  function bunting(x1, y1, x2, y2, sag, k, cols){
    var cx = (x1 + x2) / 2, cy = (y1 + y2) / 2 + sag, s = '<path d="M' + x1 + ' ' + y1 + 'Q' + cx + ' ' + cy + ' ' + x2 + ' ' + y2 + '" stroke="#8a5a2b" stroke-width="2.5" fill="none"/>';
    function pt(t){ var u = 1 - t; return [u * u * x1 + 2 * u * t * cx + t * t * x2, u * u * y1 + 2 * u * t * cy + t * t * y2]; }
    for (var i = 0; i < k; i++) { var a = pt((i + .1) / k), b = pt((i + .9) / k), m = pt((i + .5) / k); s += '<path d="M' + n(a[0]) + ' ' + n(a[1]) + 'L' + n(b[0]) + ' ' + n(b[1]) + 'L' + n(m[0]) + ' ' + n(m[1] + 34) + 'Z" fill="' + cols[i % cols.length] + '"/>'; }
    return s;
  }
  /* Bốn mùa */
  function laThu(c){ return '<path d="M0 30L0 4M0 4L-22 -2L-14 -8L-26 -22L-12 -20L-10 -34L0 -24L10 -34L12 -20L26 -22L14 -8L22 -2Z" fill="' + c + '" stroke="' + c + '" stroke-width="3" stroke-linejoin="round"/><path d="M0 26V-20M0 2L-14 -12M0 2L14 -12" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/>'; }
  function denSao(){ return '<path d="M0 -70V-46" stroke="#7a4a1d" stroke-width="3"/><path d="M-60 -76L40 -64" stroke="#a0693a" stroke-width="5" stroke-linecap="round"/>' + G(star(46, '#e03131', '#ffcf3f'), 0, 0) + G(star(20, '#ffe066'), 0, 2, 1, 0, .6) + '<path d="M-26 36L-30 64M26 36L30 64M0 40V70" stroke="#ffcf3f" stroke-width="3" stroke-linecap="round"/>'; }
  function tuyet(r, c){ var s = ''; for (var i = 0; i < 6; i++) s += '<g transform="rotate(' + i * 60 + ')"><line x1="0" y1="0" x2="0" y2="' + -r + '" stroke="' + c + '" stroke-width="' + n(r * .12) + '" stroke-linecap="round"/><path d="M' + n(-r * .3) + ' ' + n(-r * .75) + 'L0 ' + n(-r * .5) + 'L' + n(r * .3) + ' ' + n(-r * .75) + '" stroke="' + c + '" stroke-width="' + n(r * .1) + '" fill="none" stroke-linecap="round"/></g>'; return s; }
  function muLen(){ return '<path d="M-40 10C-40 -36 40 -36 40 10Z" fill="#4c6ef5"/><path d="M-30 -14H30M-38 -2H38" stroke="#fff" stroke-width="4" stroke-dasharray="6 6"/><rect x="-46" y="6" width="92" height="20" rx="8" fill="#e64980"/><path d="M-40 16H40" stroke="#fff" stroke-width="3" stroke-dasharray="3 5"/>' + dot(0, -38, 13, '#fff') + dot(-4, -42, 4, '#e7f0ff'); }
  function cayThong(){ return '<rect x="-6" y="40" width="12" height="16" fill="#8a5a2b"/><path d="M0 -50L30 0H14L40 42H-40L-14 0H-30Z" fill="#2b8a3e"/><path d="M0 -50L30 0H14L40 42H0Z" fill="#237032"/>' + dot(-12, 18, 4, '#ffd43b') + dot(14, 30, 4, '#ff6b6b') + dot(4, -10, 4, '#fff'); }
  function sach(){ return '<path d="M0 -30C-16 -38 -36 -38 -50 -32V26C-36 20 -16 20 0 28Z" fill="#fff" stroke="#2a8f99" stroke-width="3" stroke-linejoin="round"/><path d="M0 -30C16 -38 36 -38 50 -32V26C36 20 16 20 0 28Z" fill="#fff" stroke="#2a8f99" stroke-width="3" stroke-linejoin="round"/><path d="M-40 -18C-30 -22 -18 -22 -10 -18M-40 -6C-30 -10 -18 -10 -10 -6M10 -18C18 -22 30 -22 40 -18M10 -6C18 -10 30 -10 40 -6" stroke="#9fd3d8" stroke-width="2.4" fill="none"/>'; }

  /* ================= BẢNG MÀU ================= */
  var TH = {
    'van-hoa':   { m: '#b8561b', d: '#7a3410', g: '#e9a23b', s: '#fff6e8', s2: '#fde6c6', a: '#d6336c', ink: '#3d2414', bg1: '#c9692a', bg2: '#8a3a12', tag: 'Ngày Văn hóa Việt Nam' },
    'duong-lich':{ m: '#3346b8', d: '#1d2a80', g: '#f7a90b', s: '#f1f3ff', s2: '#fff1d6', a: '#e8467c', ink: '#1d2340', bg1: '#2a3a9e', bg2: '#5b2f91', tag: 'Chào năm mới 2027' },
    tet:         { m: '#d7261e', d: '#a0150f', g: '#f5a800', s: '#fff6e9', s2: '#ffe6e3', a: '#e8577f', ink: '#3a1712', bg1: '#e0342a', bg2: '#a3120c', tag: 'Xuân Đinh Mùi 2027' },
    'gio-to':    { m: '#a3261e', d: '#6e140f', g: '#d9960f', s: '#fff7e6', s2: '#e8f4e1', a: '#2f8a4c', ink: '#3a1a12', bg1: '#b22d22', bg2: '#6e140f', tag: 'Giỗ Tổ Hùng Vương · 10/3 âm lịch' },
    '30-4':      { m: '#d9251d', d: '#a3150f', g: '#f5a800', s: '#f0f8ff', s2: '#fff0e8', a: '#1c7ed6', ink: '#1f2a33', bg1: '#47a8e6', bg2: '#1c6fc2', tag: 'Mừng ngày Thống nhất 30/4 · Quốc tế Lao động 1/5' },
    '2-9':       { m: '#d0201a', d: '#8f0f0b', g: '#eba900', s: '#fff8ea', s2: '#ffece8', a: '#2f8a4c', ink: '#33150f', bg1: '#d8261c', bg2: '#8f0f0b', tag: 'Mừng Quốc khánh 2/9' },
    nam:         { m: '#2a8f99', d: '#14545c', g: '#e5802f', s: '#f1fafa', s2: '#fdf0e3', a: '#e5802f', ink: '#16353a', bg1: '#3aa6b0', bg2: '#1d6e77', tag: 'Năm học 2026 – 2027' }
  };

  /* ================= MẪU A: BĂNG RÔN 1240×400 ================= */
  var W = 1240, BH = 400;
  function wave(fill){ return '<path d="M0 352C160 330 300 372 460 360C620 348 700 330 860 346C1000 360 1120 344 1240 336V400H0Z" fill="' + fill + '"/>'; }
  function scatter(fn, n0, w, h, seed, x0, y0){ var s = '', r = seed || 7; function rnd(){ r = (r * 9301 + 49297) % 233280; return r / 233280; } for (var i = 0; i < n0; i++) s += fn(x0 + rnd() * w, y0 + rnd() * h, rnd(), i); return s; }
  var BAN = {
    tet: function(t){ var id = nid('b');
      return '<defs>' + lg(id, '#ef3b2f', '#b5170f', true) + '</defs><rect width="1240" height="400" fill="url(#' + id + ')"/>' +
        scatter(function(x, y, r){ return G(may('#ffcf3f'), x, y, .8 + r * .5, 0, .16); }, 10, 1180, 300, 3, 0, 30) +
        branch(-20, 40, 420, 18, -50, 'mai', 1.25) + branch(1260, 30, 420, 160, 40, 'dao', 1.25) +
        G(lantern(null, null, 70), 290, 110, 1.05) + G(lantern(null, null, 70), 950, 110, 1.05) +
        G(phao(6), 1190, 150, .9) + G(de(), 160, 290, 1.35) + G(banhChung(), 300, 312, .95) + G(lixi(), 1000, 300, 1.05, 12) + G(lixi(), 1070, 316, .85, -10) + G(mai(), 380, 330, 1) + G(dao(), 880, 336, 1);
    },
    'duong-lich': function(){ var id = nid('b');
      return '<defs>' + lg(id, '#1d2a80', '#6a2f9a', true, '#3b3aa6') + '</defs><rect width="1240" height="400" fill="url(#' + id + ')"/>' +
        scatter(function(x, y, r, i){ return G(i % 3 ? sparkle(4 + r * 6, i % 2 ? '#fff' : '#ffd43b') : dot(0, 0, 1.5 + r * 2, '#fff'), x, y); }, 70, 1240, 330, 11, 0, 10) +
        G(firework(110, '#ff6b9a', '#ffd43b'), 170, 130) + G(firework(70, '#ffd43b', '#fff'), 380, 90) + G(firework(115, '#3bc9db', '#ffd43b'), 1070, 130) + G(firework(64, '#b197fc', '#fff'), 860, 80) + G(firework(40, '#ffa94d', '#fff'), 300, 250) + G(firework(44, '#69db7c', '#fff'), 950, 250) +
        G(balloon('#ff6b6b'), 60, 250, 1.1, -8) + G(balloon('#ffd43b'), 120, 220, 1.05, 4) + G(balloon('#4dabf7'), 186, 262, 1, 8) +
        G(balloon('#9775fa'), 1080, 250, 1.05, -6) + G(balloon('#ff922b'), 1150, 216, 1.1, 6) + G(balloon('#51cf66'), 1200, 270, .95, 10) + G(clock(), 340, 300, 1.05, -8) + G(gift('#ff6b9a', '#ffd43b'), 900, 316, 1, 6);
    },
    'van-hoa': function(){ var id = nid('b');
      return '<defs>' + lg(id, '#ffe8bf', '#f7c77e', true) + '</defs><rect width="1240" height="400" fill="url(#' + id + ')"/>' +
        G(trongDong(250, '#c27a2c'), 620, 150, 1, 0, .28) +
        G(may('#d08a3a'), 40, 60, 1.3, 0, .6) + G(may('#d08a3a'), 1100, 50, 1.2, 0, .6) +
        G(quat(), 330, 210, 1.5, -12) + G(nonLa(), 150, 270, 1.75, -10) + G(trong(), 470, 300, 1.05) +
        G(laSen(), 940, 336, 1.3) + G(laSen(), 1160, 318, 1.1) + G(nuSen(), 1060, 230, 1.1, 8) + G(sen(), 980, 260, 1.45) + G(sen(), 1150, 230, 1.15) + G(laSen(), 800, 352, .9);
    },
    'gio-to': function(){ var id = nid('b');
      return '<defs>' + lg(id, '#fff2cc', '#ffd27a', true) + '</defs><rect width="1240" height="400" fill="url(#' + id + ')"/>' +
        G(sun(60, '#ffb627'), 920, 150, 1, 0, .5) + G(cloud('#fff'), 760, 110, 1.1) + G(cloud('#fff'), 1130, 90, .9) + G(cloud('#fff'), 120, 120, .9) +
        bunting(0, 20, 1240, 20, 70, 26, ['#e03131', '#f59f00', '#2f9e44', '#1c7ed6', '#ae3ec9']) +
        '<path d="M560 400C680 250 860 230 1000 260C1100 280 1180 300 1240 290V400Z" fill="#82c785"/><path d="M640 400C760 300 900 290 1240 340V400Z" fill="#5aae62"/><path d="M0 330C140 300 300 320 420 340V400H0Z" fill="#82c785"/>' +
        G(den(), 930, 300, 1.3) + G(laSen(), 1150, 360, .8) + G(sen(), 1170, 330, .8) +
        '<ellipse cx="240" cy="340" rx="170" ry="26" fill="#c0392b"/><ellipse cx="240" cy="334" rx="170" ry="26" fill="#e8b34a"/><ellipse cx="240" cy="334" rx="150" ry="18" fill="#f5cf72"/>' +
        G(banhChung(), 180, 300, 1.15) + G(banhGiay(), 310, 318, 1.05) + G(banhGiay(), 330, 300, .8) + G(trongDong(56, '#a86b1f', '#f0c36a'), 450, 290, 1);
    },
    '30-4': function(){ var id = nid('b');
      return '<defs>' + lg(id, '#8fd0ff', '#e8f6ff', true) + '</defs><rect width="1240" height="400" fill="url(#' + id + ')"/>' +
        G(sun(46, '#ffd43b'), 1120, 70) + G(cloud('#fff'), 820, 70, 1.2) + G(cloud('#fff'), 360, 60, 1) + G(cloud('#fff'), 1000, 200, .8) +
        G(co(230, 340), 90, 50) +
        G(dove(), 400, 160, 1.15) + G(dove(), 860, 160, 1.3) + G(dove(), 1010, 100, .8) +
        '<path d="M0 320C200 290 420 330 620 320C820 310 1000 290 1240 310V400H0Z" fill="#8ce99a"/>' +
        silk('M-20 300C200 250 380 350 620 300C860 250 1020 330 1260 270', 26, nid('sl')) +
        G(bouquet(['#ff6b6b', '#ffa94d', '#f06595', '#ffd43b', '#e64980']), 300, 250, 1) + G(bouquet(['#f06595', '#ff6b6b', '#ffd43b', '#ff922b', '#da77f2']), 1110, 252, 1.05) +
        scatter(function(x, y, r, i){ return G(hoa(['#ff6b6b', '#f06595', '#ffd43b', '#ffa94d'][i % 4]), x, y, .55 + r * .3); }, 16, 1240, 40, 5, 0, 335);
    },
    '2-9': function(){ var id = nid('b');
      return '<defs>' + lg(id, '#d8261c', '#ffd27a', true, '#ff8a3c') + '</defs><rect width="1240" height="400" fill="url(#' + id + ')"/>' +
        scatter(function(x, y, r){ return G(star(5 + r * 7, '#ffe066'), x, y, 1, r * 60, .55); }, 26, 1240, 160, 9, 0, 10) +
        G(firework(80, '#ffe066', '#fff'), 130, 110) + G(firework(60, '#fff3bf', '#ffd43b'), 340, 70) + G(firework(90, '#ffe066', '#fff'), 1110, 100) +
        G(baDinh(), 930, 320, 1.15) +
        G(lua(150), 70, 360, 1.1, -10) + G(lua(130), 120, 370, 1, 10) + G(sen(), 250, 290, 1.25) + G(laSen(), 260, 336, 1.1) + G(nuSen(), 340, 280, .9, 10) + G(co(110, 190), 430, 160, .9);
    },
    nam: function(){ var id = nid('b');
      return '<defs>' + lg(id, '#2a8f99', '#6cc6cf', true) + '</defs><rect width="1240" height="400" fill="url(#' + id + ')"/>' +
        scatter(function(x, y, r, i){ return G(i % 2 ? sparkle(5 + r * 6, '#fff') : dot(0, 0, 3, '#fff'), x, y, 1, 0, .5); }, 40, 1240, 320, 4, 0, 10) +
        G(cloud('#fff'), 330, 70, .9, 0, .85) + G(cloud('#fff'), 940, 80, 1, 0, .85) +
        G(branch(-10, 60, 260, 20, -30, 'mai', .9), 0, 0) + G(sun(34, '#ffd43b'), 1150, 70) +
        G(icon('van-hoa', 1), 110, 270, 1.15) + G(icon('duong-lich', 1), 250, 230, 1.15) + G(icon('tet', 1), 390, 290, 1.15) +
        G(icon('gio-to', 1), 850, 290, 1.15) + G(icon('30-4', 1), 990, 230, 1.15) + G(icon('2-9', 1), 1130, 270, 1.15);
    }
  };
  function ban(k, paper){ var t = TH[k]; return svg(W, BH, BAN[k](t) + wave(paper || t.s), ' preserveAspectRatio="xMidYMax slice"'); }

  /* Dải chân trang mẫu A */
  function strip(k){
    var t = TH[k], s = '<rect width="1240" height="64" fill="' + t.m + '"/><rect y="0" width="1240" height="6" fill="' + t.g + '"/>';
    var mot = { tet: function(i){ return i % 2 ? G(dao(), 0, 0, .7) : G(mai(), 0, 0, .7); }, 'duong-lich': function(i){ return i % 2 ? sparkle(12, '#ffd43b') : G(star(10, '#fff'), 0, 0); },
      'van-hoa': function(i){ return i % 2 ? G(trongDong(18, '#ffe3b3'), 0, 0) : G(sen(), 0, -4, .3); }, 'gio-to': function(i){ return i % 2 ? G(may('#ffd27a'), -30, 4, .5) : G(trongDong(18, '#ffd27a'), 0, 0); },
      '30-4': function(i){ return G(hoa(['#fff', '#ffd43b'][i % 2], t.m), 0, 0, .75); }, '2-9': function(i){ return i % 2 ? G(star(13, '#ffde00'), 0, 0) : G(sen(), 0, -4, .3); },
      nam: function(i){ return G([mai(), sun(9, '#ffd43b'), laThu('#ffa94d'), tuyet(13, '#fff')][i % 4], 0, 0, i % 4 === 0 ? .7 : 1); } };
    for (var i = 0; i < 16; i++) s += G(mot[k](i), 40 + i * 77.3, 36);
    return svg(1240, 64, s, ' preserveAspectRatio="none"');
  }

  /* ================= MẪU B: KHUNG VIỀN 1240×1754 ================= */
  var H = 1754;
  function border(t, style){
    var s = '<rect x="26" y="26" width="1188" height="1702" rx="30" fill="none" stroke="' + t.m + '" stroke-width="12"/><rect x="50" y="50" width="1140" height="1654" rx="16" fill="none" stroke="' + t.g + '" stroke-width="3"/>';
    var i, x, y;
    if (style === 'dot') { for (i = 0; i < 30; i++) { x = 90 + i * 36; s += dot(x, 38, 0, '#fff'); } }
    for (i = 0; i < 26; i++) { x = 120 + i * 40; s += G(style === 'star' ? star(5, t.g) : '<rect x="-3" y="-3" width="6" height="6" fill="' + t.g + '" transform="rotate(45)"/>', x, 38) + G(style === 'star' ? star(5, t.g) : '<rect x="-3" y="-3" width="6" height="6" fill="' + t.g + '" transform="rotate(45)"/>', x, 1716); }
    for (i = 0; i < 40; i++) { y = 140 + i * 37; s += G(style === 'star' ? star(5, t.g) : '<rect x="-3" y="-3" width="6" height="6" fill="' + t.g + '" transform="rotate(45)"/>', 38, y) + G(style === 'star' ? star(5, t.g) : '<rect x="-3" y="-3" width="6" height="6" fill="' + t.g + '" transform="rotate(45)"/>', 1202, y); }
    return s;
  }
  function cornerCurl(c){ return '<path d="M0 90V30Q0 0 30 0H90" stroke="' + c + '" stroke-width="6" fill="none"/><path d="M18 90V40Q18 18 40 18H90" stroke="' + c + '" stroke-width="2.5" fill="none"/><path d="M30 30q20 -2 22 16q2 14 -12 14q-10 0 -10 -10" stroke="' + c + '" stroke-width="3" fill="none" stroke-linecap="round"/>'; }
  function corners4(c){ return G(cornerCurl(c), 64, 64) + G(cornerCurl(c), 1176, 64, 1, 90) + G(cornerCurl(c), 1176, 1690, 1, 180) + G(cornerCurl(c), 64, 1690, 1, 270); }
  var FRAME = {
    tet: function(t){ return border(t) + corners4(t.g) + branch(0, 30, 330, 30, -40, 'mai', 1.05) + G(lantern(null, null, 60), 300, 100, .9) + branch(1240, 20, 330, 150, 40, 'dao', 1.05) + G(lantern(null, null, 60), 940, 100, .9) +
      G(banhChung(), 120, 1600, 1.05) + G(lixi(), 220, 1630, .9, 14) + G(mai(), 80, 1500, .9) + G(de(), 1110, 1612, 1.1) + G(phao(5), 1200, 1350, .8) + G(dao(), 1000, 1660, .8); },
    'duong-lich': function(t){ return border(t, 'star') + corners4(t.g) + G(firework(100, '#ff6b9a', '#ffd43b'), 120, 130) + G(firework(56, '#3bc9db', '#ffd43b'), 260, 70) +
      G(balloon('#ff6b6b'), 1070, 130, 1, -8) + G(balloon('#ffd43b'), 1140, 100, 1.05, 6) + G(balloon('#4dabf7'), 1180, 170, .9, 10) +
      G(clock(), 110, 1600, 1.05, -8) + G(gift('#9775fa', '#ffd43b'), 230, 1640, .9, 8) + G(firework(80, '#ffd43b', '#ff6b9a'), 1120, 1620) + scatter(function(x, y, r, i){ return G(sparkle(6 + r * 6, i % 2 ? t.g : t.a), x, y); }, 8, 80, 1300, 3, 74, 300) + scatter(function(x, y, r, i){ return G(sparkle(6 + r * 6, i % 2 ? t.g : t.a), x, y); }, 8, 80, 1100, 5, 1086, 360); },
    'van-hoa': function(t){ return border(t) + G(trongDong(250, t.m, '#fff1db'), 0, 0, 1, 0, .9) + G(trongDong(250, t.m, '#fff1db'), 1240, 0, 1, 0, .9) +
      G(nonLa(), 210, 230, 1.15, -14) + G(quat(), 1030, 240, 1.2, 12) +
      G(laSen(), 120, 1660, 1.2) + G(sen(), 110, 1610, 1.15) + G(nuSen(), 230, 1600, .9, 10) + G(laSen(), 1130, 1670, 1.1) + G(sen(), 1150, 1625, 1) + G(trong(), 1040, 1640, .8); },
    'gio-to': function(t){ return border(t) + corners4(t.g) + bunting(60, 70, 1180, 70, 70, 22, ['#e03131', '#f59f00', '#2f9e44', '#1c7ed6', '#ae3ec9']) +
      G(may(t.g), 70, 200, 1.4) + G(may(t.g), 1080, 200, 1.4) +
      G(banhChung(), 120, 1610, 1.05) + G(banhGiay(), 230, 1650, .9) + G(den(), 1080, 1690, .9) + G(sen(), 960, 1650, .7); },
    '30-4': function(t){ return border(t) + corners4(t.g) + G(co(170, 250), 90, 80) + G(dove(), 1040, 140, 1.1) + G(dove(), 1150, 230, .7) + G(sun(30, '#ffd43b'), 1150, 100) +
      G(bouquet(['#ff6b6b', '#ffa94d', '#f06595', '#ffd43b', '#e64980']), 140, 1560, 1.1) + G(bouquet(['#f06595', '#ff6b6b', '#ffd43b', '#ff922b', '#da77f2']), 1100, 1560, 1.1) +
      scatter(function(x, y, r, i){ return G(hoa(['#ff6b6b', '#f06595', '#ffd43b', '#ffa94d'][i % 4]), x, y, .5 + r * .3); }, 10, 400, 30, 3, 420, 1676); },
    '2-9': function(t){ return border(t, 'star') + corners4(t.g) + G(co(170, 250), 90, 80) + G(firework(90, '#f2b400', '#e03131'), 1100, 140) + G(firework(50, '#e03131', '#f2b400'), 960, 90) +
      G(lua(150), 80, 1690, 1.05, -8) + G(lua(130), 130, 1700, 1, 12) + G(sen(), 1110, 1620, 1.1) + G(laSen(), 1120, 1668, 1) + G(nuSen(), 1010, 1610, .8, -10); },
    nam: function(t){ return border(t) + corners4(t.g) +
      branch(0, 40, 260, 34, -30, 'dao', .9) + branch(30, 0, 200, 70, 20, 'mai', .8) +
      G(sun(36, '#ffb627'), 1130, 120) + G(sen(), 1040, 200, .9) + G(laSen(), 1060, 240, .9) +
      G(denSao(), 130, 1600, .9, -8) + G(laThu('#ff922b'), 240, 1660, 1, 20) + G(laThu('#e8590c'), 60, 1480, .8, -30) + G(laThu('#fab005'), 250, 1560, .7, 50) +
      G(cayThong(), 1130, 1610, 1.05) + G(tuyet(18, '#74c0fc'), 1020, 1670) + G(tuyet(12, '#74c0fc'), 1190, 1480) + G(muLen(), 1010, 1590, .7, -10); }
  };
  function frame(k){ var t = TH[k]; return svg(1240, H, FRAME[k](t)); }

  /* ================= MẪU C: THIỆP MÀU ================= */
  function bg(k){
    var t = TH[k], id = nid('c'), s = '<defs>' + lg(id, t.bg1, t.bg2, true) + '</defs><rect width="1240" height="1754" fill="url(#' + id + ')"/>';
    var pat = {
      tet: function(i){ return i % 2 ? G(mai('#ffd43b', '#ffd43b'), 0, 0, .9) : G(may('#ffd43b'), -30, 0, .7); },
      'duong-lich': function(i){ return i % 3 ? sparkle(10, '#fff') : G(star(9, '#ffd43b'), 0, 0); },
      'van-hoa': function(i){ return i % 2 ? G(trongDong(30, '#ffe3b3'), 0, 0) : G(may('#ffe3b3'), -30, 0, .7); },
      'gio-to': function(i){ return G(may('#ffd27a'), -30, 0, .8); },
      '30-4': function(i){ return i % 2 ? G(cloud('#fff'), 0, 0, .5) : G(hoa('#fff', '#fff'), 0, 0, .7); },
      '2-9': function(i){ return G(star(12, '#ffde00'), 0, 0, 1, i * 13); },
      nam: function(i){ return G([mai('#fff', '#fff'), sun(9, '#fff'), laThu('#fff'), tuyet(14, '#fff')][i % 4], 0, 0, 1); }
    }[k];
    for (var r = 0; r < 18; r++) for (var c = 0; c < 9; c++) s += G(pat(r + c), 60 + c * 140 + (r % 2) * 70, 50 + r * 100, 1, 0, k === '30-4' ? .35 : .16);
    if (k === 'van-hoa' || k === 'gio-to' || k === '2-9') s += G(trongDong(420, '#ffe3b3'), 620, 120, 1, 0, .14);
    if (k === '2-9') s += G(baDinh(), 620, 190, 1.1, 0, .22);
    return svg(1240, H, s);
  }
  var SPILL = {
    tet: function(t){ return branch(-10, 60, 340, 30, -40, 'mai', 1.1) + G(lantern(null, null, 120), 990, 150, 1.05) + G(lantern(null, null, 70), 1110, 120, .85) + G(phao(5), 1200, 260, .85) +
      G(banhChung(), 110, 1640, 1.05) + G(lixi(), 210, 1672, .85, 14) + G(de(), 1100, 1640, 1.1) + G(dao(), 990, 1700, .8); },
    'duong-lich': function(){ return G(firework(110, '#ff6b9a', '#ffd43b'), 130, 150) + G(firework(60, '#3bc9db', '#fff'), 300, 70) + G(balloon('#ff6b6b'), 1060, 140, 1, -8) + G(balloon('#ffd43b'), 1130, 110, 1.05, 6) + G(balloon('#4dabf7'), 1185, 175, .9, 10) +
      G(clock(), 110, 1630, 1.1, -8) + G(gift('#ff6b9a', '#ffd43b'), 1120, 1660, 1, 8) + G(gift('#4dabf7', '#fff'), 1020, 1690, .7, -6); },
    'van-hoa': function(){ return G(nonLa(), 150, 200, 1.4, -14) + G(quat(), 1080, 220, 1.3, 14) + G(laSen(), 120, 1690, 1.2) + G(sen(), 110, 1640, 1.15) + G(nuSen(), 230, 1640, .9, 10) + G(trong(), 1120, 1660, 1); },
    'gio-to': function(t){ return G(den(), 170, 210, 1.05) + G(trongDong(110, '#ffd27a', t.d), 1110, 170, 1) + G(banhChung(), 110, 1650, 1.05) + G(banhGiay(), 220, 1690, .9) + G(sen(), 1120, 1640, 1.05) + G(laSen(), 1130, 1690, 1); },
    '30-4': function(){ return G(co(180, 260), 90, 90) + G(dove(), 1060, 160, 1.15) + G(dove(), 1150, 260, .7) + G(bouquet(['#ff6b6b', '#ffa94d', '#f06595', '#ffd43b', '#e64980']), 140, 1590, 1.05) + G(bouquet(['#f06595', '#ff6b6b', '#ffd43b', '#ff922b', '#da77f2']), 1100, 1590, 1.05); },
    '2-9': function(){ return G(co(180, 260), 90, 90) + G(firework(100, '#ffe066', '#fff'), 1110, 150) + G(lua(160), 70, 1720, 1.05, -8) + G(lua(140), 125, 1730, 1, 12) + G(sen(), 1110, 1640, 1.1) + G(laSen(), 1120, 1690, 1); },
    nam: function(){ return branch(-10, 60, 280, 30, -30, 'dao', 1) + G(sun(40, '#ffd43b'), 1120, 140) + G(sen(), 1020, 210, .9) + G(denSao(), 130, 1630, .9, -8) + G(laThu('#ff922b'), 250, 1690, 1, 20) + G(cayThong(), 1120, 1640, 1.05) + G(muLen(), 1010, 1680, .7, -10); }
  };
  function spill(k){ return svg(1240, H, SPILL[k](TH[k])); }

  /* Biểu tượng từng dịp (vòng tròn 0,0 bán kính ~46) */
  function icon(k, raw){
    var t = TH[k], ic = {
      'van-hoa': G(trongDong(31, '#a8480f', '#ffc978'), 0, 0),
      'duong-lich': G(firework(30, '#ff6b9a', '#f7a90b'), 0, 0),
      tet: G(mai(), 0, 0, 1.15),
      'gio-to': G(banhChung(), 0, 4, .62),
      '30-4': G(hoa('#f03e3e', '#ffd43b'), 0, 0, 1.45) + G(star(9, '#ffde00'), 0, 0),
      '2-9': G(co(48), -24, -16)
    }[k];
    var s = '<circle r="46" fill="#fff"/><circle r="40" fill="' + t.s2 + '" stroke="' + t.m + '" stroke-width="3"/>' + ic;
    return raw ? s : svg(100, 100, G(s, 50, 50));
  }


  /* ================= THIẾT KẾ MỚI · thông báo từng dịp (tối giản, phẳng) =================
     LNART.NT[k]          : bảng màu tiết chế theo dịp
     LNART.art(k, ten, o) : 1 minh hoạ phẳng, trả về <svg> co theo khung chứa */
  var NT = {
    'van-hoa':   { m: '#B5643C', d: '#7E3F22', a: '#2F8C88', s2: '#F6EAE2', t: '#F3E5DA', ink: '#2B211C' },
    'duong-lich':{ m: '#1F2A4D', d: '#141C36', a: '#E2B24A', s2: '#ECEEF4', t: '#E9ECF3', ink: '#1A2033' },
    tet:         { m: '#C8372D', d: '#8E2A22', a: '#E0A93B', s2: '#FBEAE5', t: '#F9E3DC', ink: '#2A1D1A' },
    'gio-to':    { m: '#8E3B2E', d: '#6B2A20', a: '#5E7444', s2: '#F4ECE5', t: '#F1E7DD', ink: '#2A1F1B' },
    '30-4':      { m: '#C8372D', d: '#8E2A22', a: '#E3AE3A', s2: '#FAEDE8', t: '#F8EBE5', ink: '#1F2328' },
    '2-9':       { m: '#B8302A', d: '#86231E', a: '#E3AE3A', s2: '#FAECE6', t: '#F7E9E3', ink: '#231C1A' }
  };
  function V(w, h, s, al){ return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="100%" height="100%" preserveAspectRatio="' + (al || 'xMidYMid meet') + '">' + s + '</svg>'; }
  function C(x, y, r, f, op){ return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="' + f + '"' + (op != null ? ' fill-opacity="' + op + '"' : '') + '/>'; }

  /* Hoa 5 cánh tròn */
  function bloom(x, y, r, pc, cc, rot){
    var s = '';
    for (var i = 0; i < 5; i++) { var a = (i * 72 + (rot || 0)) * Math.PI / 180; s += C(x + Math.cos(a) * r * .5, y + Math.sin(a) * r * .5, r * .52, pc); }
    return s + C(x, y, r * .26, cc);
  }
  /* Cành đào/mai tinh giản (khung 600×600) */
  function nBranch(p){
    var st = function(d, w){ return '<path d="' + d + '" stroke="' + p.br + '" stroke-width="' + w + '" fill="none" stroke-linecap="round"/>'; };
    var s = (p.disc ? C(330, 300, 220, p.disc) : '') +
      st('M20 600C150 480 245 390 330 305S480 150 585 90', 15) + st('M232 398C200 340 170 300 136 246', 9) +
      st('M392 238C398 196 408 158 432 112', 8) + st('M470 178C510 188 540 204 572 238', 7) + st('M120 512C90 470 80 440 82 400', 7);
    var b = [[136, 246, 44, 0], [330, 305, 52, 1], [432, 112, 44, 0], [572, 238, 36, 1], [232, 398, 34, 0], [505, 150, 30, 1], [82, 400, 32, 1]];
    b.forEach(function(q, i){ s += bloom(q[0], q[1], q[2], q[3] ? p.p1 : p.p2, p.c, i * 23); });
    [[190, 330, 9], [280, 350, 8], [365, 268, 8], [462, 128, 7], [548, 206, 8], [100, 456, 8]].forEach(function(q){ s += C(q[0], q[1], q[2] * 1.4, p.p2); });
    return s;
  }
  /* Bao lì xì + đồng xu */
  function nLixi(p){
    var s = (p.disc ? C(300, 310, 240, p.disc) : '') +
      '<g transform="rotate(-8 270 300)"><rect x="160" y="120" width="230" height="320" rx="22" fill="' + p.r + '"/><path d="M160 150Q160 120 182 120H368Q390 120 390 150V176L275 250L160 176Z" fill="' + p.r2 + '"/>' + C(275, 250, 34, p.g) + bloom(275, 250, 30, p.r2, p.g, 0) + C(275, 250, 9, p.g) +
      '<rect x="205" y="350" width="140" height="10" rx="5" fill="' + p.r2 + '"/><rect x="230" y="378" width="90" height="10" rx="5" fill="' + p.r2 + '"/></g>';
    [[440, 430, 62], [390, 500, 44]].forEach(function(q){ s += C(q[0], q[1], q[2], p.g) + C(q[0], q[1], q[2] * .72, 'none') + '<rect x="' + n(q[0] - q[2] * .22) + '" y="' + n(q[1] - q[2] * .22) + '" width="' + n(q[2] * .44) + '" height="' + n(q[2] * .44) + '" rx="3" fill="' + p.hole + '"/>' + '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + n(q[2] * .74) + '" fill="none" stroke="' + p.hole + '" stroke-opacity=".35" stroke-width="4"/>'; });
    return s;
  }
  /* Pháo hoa hình học */
  function burst(x, y, R, c1, c2, k){
    k = k || 12; var s = '';
    for (var i = 0; i < k; i++) { var a = i * 360 / k * Math.PI / 180, b = (i + .5) * 360 / k * Math.PI / 180;
      s += '<line x1="' + n(x + Math.cos(a) * R * .34) + '" y1="' + n(y + Math.sin(a) * R * .34) + '" x2="' + n(x + Math.cos(a) * R) + '" y2="' + n(y + Math.sin(a) * R) + '" stroke="' + c1 + '" stroke-width="' + n(R * .075) + '" stroke-linecap="round"/>';
      if (c2) s += C(x + Math.cos(b) * R * .7, y + Math.sin(b) * R * .7, R * .045, c2); }
    return s + C(x, y, R * .1, c1);
  }
  function spark(x, y, r, c){ return '<path d="M' + n(x) + ' ' + n(y - r) + 'Q' + n(x + r * .12) + ' ' + n(y - r * .12) + ' ' + n(x + r) + ' ' + n(y) + 'Q' + n(x + r * .12) + ' ' + n(y + r * .12) + ' ' + n(x) + ' ' + n(y + r) + 'Q' + n(x - r * .12) + ' ' + n(y + r * .12) + ' ' + n(x - r) + ' ' + n(y) + 'Q' + n(x - r * .12) + ' ' + n(y - r * .12) + ' ' + n(x) + ' ' + n(y - r) + 'Z" fill="' + c + '"/>'; }
  function nFire(p){ return burst(330, 250, 200, p.c1, p.c2, 14) + burst(110, 120, 82, p.c2, null, 10) + burst(500, 480, 96, p.c2, p.c1, 10) + spark(120, 420, 22, p.c1) + spark(560, 90, 16, p.c1) + spark(250, 520, 12, p.c2); }
  /* Mặt trống đồng hình học */
  function nDrum(R, fill, line, op){
    var s = C(0, 0, R, fill), w = n(R * .012);
    [.86, .64, .4].forEach(function(f){ s += '<circle r="' + n(R * f) + '" fill="none" stroke="' + line + '" stroke-opacity="' + (op || 1) + '" stroke-width="' + w + '"/>'; });
    s += '<polygon points="' + pol(0, 0, 12, R * .3, R * .11) + '" fill="' + line + '" fill-opacity="' + (op || 1) + '"/>';
    for (var i = 0; i < 18; i++) { var a = i * 20 * Math.PI / 180, b = (i * 20 + 10) * Math.PI / 180;
      s += '<path d="M' + n(Math.cos(a) * R * .66) + ' ' + n(Math.sin(a) * R * .66) + 'L' + n(Math.cos(b) * R * .84) + ' ' + n(Math.sin(b) * R * .84) + 'L' + n(Math.cos((i * 20 + 20) * Math.PI / 180) * R * .66) + ' ' + n(Math.sin((i * 20 + 20) * Math.PI / 180) * R * .66) + 'Z" fill="' + line + '" fill-opacity="' + n((op || 1) * .55) + '"/>';
      s += C(Math.cos(a) * R * .52, Math.sin(a) * R * .52, R * .025, line, op || 1); }
    return s;
  }
  /* Hoa sen phẳng (gốc 0,0 ở đáy) */
  function nLotus(p){
    function pet(w, h, r, f){ return '<path d="M0 0C' + n(w * .95) + ' ' + n(-h * .32) + ' ' + n(w * .6) + ' ' + n(-h * .82) + ' 0 ' + -h + 'C' + n(-w * .6) + ' ' + n(-h * .82) + ' ' + n(-w * .95) + ' ' + n(-h * .32) + ' 0 0Z" transform="rotate(' + r + ')" fill="' + f + '"/>'; }
    return '<ellipse cx="0" cy="6" rx="230" ry="30" fill="' + p.leaf + '"/>' +
      pet(66, 150, -66, p.p1) + pet(66, 150, 66, p.p1) + pet(74, 210, -34, p.p2) + pet(74, 210, 34, p.p2) + pet(76, 250, 0, p.p1) + pet(40, 120, -14, p.p3) + pet(40, 120, 14, p.p3);
  }
  /* Nón lá */
  function nNon(p){ return '<path d="M0 -150L250 40Q0 92 -250 40Z" fill="' + p.c + '"/><path d="M0 -150L250 40Q0 92 -250 40L-120 -58Q0 -30 120 -58Z" fill="' + p.c2 + '" fill-opacity=".5"/><path d="M-110 54Q-90 150 0 160Q90 150 110 54" stroke="' + p.st + '" stroke-width="10" fill="none" stroke-linecap="round"/>'; }
  /* Đền tinh giản (gốc giữa đáy) */
  function nTemple(p){
    var s = '<rect x="-260" y="-26" width="520" height="26" fill="' + p.c + '"/><rect x="-220" y="-50" width="440" height="22" fill="' + p.c + '"/>' +
      '<rect x="-190" y="-170" width="380" height="118" fill="' + p.c2 + '"/>';
    [-160, -86, 66, 140].forEach(function(x){ s += '<rect x="' + x + '" y="-170" width="20" height="118" fill="' + p.c + '"/>'; });
    s += '<path d="M-44 -52V-118Q0 -150 44 -118V-52Z" fill="' + p.c + '"/>' +
      '<path d="M-270 -160Q-238 -164 -222 -200H222Q238 -164 270 -160L262 -150H-262Z" fill="' + p.c + '"/>' +
      '<rect x="-130" y="-248" width="260" height="50" fill="' + p.c2 + '"/>' +
      '<path d="M-190 -240Q-164 -244 -150 -276H150Q164 -244 190 -240L182 -230H-182Z" fill="' + p.c + '"/>' + C(0, -292, 14, p.c);
    return s;
  }
  /* Bánh chưng (gốc tâm) */
  function nBanh(p, z){ z = z || 1; var h = 110 * z, s = '<rect x="' + -h + '" y="' + -h + '" width="' + 2 * h + '" height="' + 2 * h + '" rx="' + 18 * z + '" fill="' + p.g + '"/>' +
      '<path d="M' + -h + ' ' + n(-h * .2) + 'L' + n(-h * .2) + ' ' + -h + 'H' + n(-h + 18 * z) + 'Q' + -h + ' ' + -h + ' ' + -h + ' ' + n(-h + 18 * z) + 'Z" fill="' + p.g2 + '"/>' +
      '<path d="M' + h + ' ' + n(h * .2) + 'L' + n(h * .2) + ' ' + h + 'H' + n(h - 18 * z) + 'Q' + h + ' ' + h + ' ' + h + ' ' + n(h - 18 * z) + 'Z" fill="' + p.g2 + '"/>';
    s += '<rect x="' + n(-6 * z) + '" y="' + -h + '" width="' + 12 * z + '" height="' + 2 * h + '" fill="' + p.tie + '"/><rect x="' + -h + '" y="' + n(-6 * z) + '" width="' + 2 * h + '" height="' + 12 * z + '" fill="' + p.tie + '"/>';
    return s + '<path d="M0 ' + n(-h + 2) + 'C' + n(-30 * z) + ' ' + n(-h - 34 * z) + ' ' + n(-52 * z) + ' ' + n(-h - 6 * z) + ' 0 ' + n(-h + 2) + 'C' + n(52 * z) + ' ' + n(-h - 6 * z) + ' ' + n(30 * z) + ' ' + n(-h - 34 * z) + ' 0 ' + n(-h + 2) + 'Z" fill="' + p.tie + '"/>'; }
  /* Cờ đỏ sao vàng (gốc cán cờ trên) */
  function nFlag(p, w){
    w = w || 300; var h = w * .66;
    return '<rect x="-10" y="-14" width="12" height="' + n(h * 2.3) + '" rx="6" fill="' + p.pole + '"/>' +
      '<path d="M0 0C' + n(w * .3) + ' ' + n(-h * .12) + ' ' + n(w * .62) + ' ' + n(h * .12) + ' ' + w + ' ' + n(-h * .02) + 'V' + n(h * .98) + 'C' + n(w * .62) + ' ' + n(h * 1.12) + ' ' + n(w * .3) + ' ' + n(h * .88) + ' 0 ' + h + 'Z" fill="' + p.r + '"/>' +
      '<polygon points="' + pol(w * .5, h * .5, 5, h * .3, h * .12) + '" fill="' + p.y + '"/>';
  }
  /* Bồ câu bay (gốc tâm thân) */
  function nDove(p){
    return '<path d="M-30 -10C-44 -70 -14 -130 56 -160C44 -104 54 -52 32 -10Z" fill="' + p.sh + '"/>' +
      '<path d="M-80 8L-140 -14L-124 14L-140 42L-70 26Z" fill="' + p.w + '"/>' +
      '<path d="M-92 12C-60 -22 0 -26 44 -10C64 -34 92 -30 100 -12L122 -5L100 2C90 28 52 42 0 40C-42 38 -72 32 -92 12Z" fill="' + p.w + '"/>' +
      '<path d="M-6 -12C2 -64 34 -104 92 -122C72 -80 66 -44 46 -10Z" fill="' + p.w + '"/>' + C(84, -12, 5, p.eye) + '<path d="M118 -8L138 -3L118 3Z" fill="' + p.b + '"/>';
  }
  /* Lịch nhỏ */

  var ART = {
    'van-hoa': {
      lotus: function(o){ var t = NT['van-hoa'], d = o.dk; return V(600, 600, G(nDrum(250, d ? 'rgba(255,255,255,.08)' : t.t, d ? '#fff' : t.m, d ? .28 : .3), 300, 280) + G(nLotus({ leaf: t.a, p1: d ? '#F3D3C0' : t.m, p2: d ? '#FBEADF' : '#D99673', p3: d ? '#fff' : '#F0C2A6' }), 300, 520, 1.05)); },
      drum: function(o){ var t = NT['van-hoa'], d = o.dk; return V(600, 600, G(nDrum(290, d ? 'rgba(255,255,255,.1)' : t.s2, d ? '#fff' : t.m, d ? .35 : .55), 300, 300)); },
      non: function(o){ var t = NT['van-hoa']; return V(600, 420, C(390, 170, 150, t.s2) + G(nNon({ c: t.m, c2: '#fff', st: t.a }), 300, 210, .95)); }
    },
    'duong-lich': {
      fire: function(o){ var t = NT['duong-lich']; return V(600, 600, nFire(o.dk ? { c1: t.a, c2: '#C9D1E6' } : { c1: t.m, c2: t.a })); },
      mini: function(o){ var t = NT['duong-lich']; return V(600, 600, burst(300, 300, 240, t.m, t.a, 14) + spark(520, 520, 40, t.a)); }
    },
    tet: {
      branch: function(o){ var t = NT.tet, d = o.dk; return V(600, 600, nBranch(d ? { disc: 'rgba(255,255,255,.09)', br: '#5E1913', p1: '#F7D3CB', p2: '#FBE6E1', c: t.a } : { disc: o.nodisc ? null : t.t, br: '#3B2420', p1: t.m, p2: '#EEA79C', c: t.a })); },
      lixi: function(o){ var t = NT.tet; return V(600, 600, nLixi({ disc: o.nodisc ? null : '#fff', r: t.m, r2: t.d, g: t.a, hole: o.dk ? t.m : t.t })); }
    },
    'gio-to': {
      temple: function(o){ var t = NT['gio-to'], d = o.dk; return V(600, 360, G(nTemple(d ? { c: '#F1E4D6', c2: '#C9A48D' } : { c: t.m, c2: '#D9BBA8' }), 300, 360), 'xMidYMax meet'); },
      banh: function(o){ var t = NT['gio-to'], d = o.dk; return V(600, 600, (o.nodisc ? '' : C(300, 300, 270, d ? 'rgba(255,255,255,.1)' : t.t)) + G(nTemple({ c: d ? '#F1E4D6' : t.m, c2: d ? 'rgba(255,255,255,.3)' : '#D9BBA8' }), 300, 460, .95) + '<rect x="30" y="460" width="540" height="8" rx="4" fill="' + (d ? 'rgba(255,255,255,.3)' : '#D9BBA8') + '"/>' + G(nBanh({ g: t.a, g2: '#4C5F37', tie: '#F3E6CF' }, .6), 300, 404)); },
      banhS: function(o){ var t = NT['gio-to']; return V(300, 300, G(nBanh({ g: t.a, g2: '#4C5F37', tie: '#F3E6CF' }, 1), 150, 160)); }
    },
    '30-4': {
      flag: function(o){ var t = NT['30-4'], d = o.dk; return V(600, 600, C(300, 290, 240, d ? t.a : t.t) + G(nFlag({ pole: d ? '#fff' : t.ink, r: t.m, y: d ? '#F7D27A' : t.a }, 300), 150, 120) + G(nDove({ w: '#fff', sh: d ? '#F1E3DA' : '#DCE2EA', eye: t.ink, b: d ? t.d : t.a }), 410, 450, 1.05)); },
      dove: function(o){ var t = NT['30-4']; return V(600, 420, C(330, 220, 190, t.t) + G(nDove({ w: '#fff', sh: '#DCE2EA', eye: t.ink, b: t.a }), 300, 250, 1.4)); },
      doveDk: function(o){ var t = NT['30-4']; return V(600, 420, G(nDove({ w: '#fff', sh: '#F2C9C2', eye: t.d, b: t.a }), 300, 250, 1.4)); }
    },
    '2-9': {
      flag: function(o){ var t = NT['2-9'], d = o.dk; return V(600, 600, (o.nodisc ? '' : C(300, 300, 240, d ? t.a : t.t)) + burst(480, 120, 95, d ? '#F7D27A' : t.a, null, 12) + burst(110, 480, 70, d ? '#fff' : t.m, null, 10) + G(nFlag({ pole: d ? '#fff' : t.ink, r: t.m, y: d ? '#F7D27A' : t.a }, 300), 160, 170)); },
      fire: function(o){ var t = NT['2-9']; return V(600, 600, burst(300, 300, 250, t.a, t.m, 16) + burst(120, 110, 70, t.m, null, 10)); }
    }
  };
  function art(k, name, o){ return ART[k][name](o || {}); }

  window.LNART = { TH: TH, NT: NT, art: art, ban: ban, strip: strip, frame: frame, bg: bg, spill: spill, icon: icon,
    mini: { sen: sen, mai: mai, dao: dao, star: star, sparkle: sparkle, trongDong: trongDong, svg: svg, G: G } };
})();
