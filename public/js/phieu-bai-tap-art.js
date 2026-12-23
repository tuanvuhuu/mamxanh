/* Hình màu bổ sung cho Phiếu bé làm quen chữ cái và toán.
   Vẽ tay, nguyên bản, cùng phong cách kho the-hinh-art.js (khung 200 × 200, nét nâu đậm, màu tươi).
   Nạp SAU the-hinh-art.js; chỉ THÊM khoá mới tiền tố "pb_", không sửa hình có sẵn. */
(function(){
  if (!window.THA) return;
  var A = THA.A, l = THA.lib, E = l.E, B = l.B, L = l.L, F = l.F, T = l.T, SH = l.SH, n = l.n, O = l.O;
  function c(x, y, r, f, a){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (a || '') + '/>'; }
  function p(d, f, a){ return '<path d="' + d + '" fill="' + f + '"' + (a || '') + '/>'; }
  function r(x, y, w, h, rx, f, a){ return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + f + '"' + (a || '') + '/>'; }
  var NS = ' stroke="none"';
  /* lưỡi liềm: đường tròn lớn (R) trừ đường tròn nhỏ lệch (dx, dy, rr) */
  function crescent(cx, cy, R, dx, dy, rr){
    var d = Math.sqrt(dx * dx + dy * dy), a = (R * R - rr * rr + d * d) / (2 * d), h = Math.sqrt(R * R - a * a), ux = dx / d, uy = dy / d;
    var p1 = [n(cx + a * ux - h * uy), n(cy + a * uy + h * ux)], p2 = [n(cx + a * ux + h * uy), n(cy + a * uy - h * ux)];
    return 'M' + p1.join(' ') + ' A' + R + ' ' + R + ' 0 1 1 ' + p2.join(' ') + ' A' + rr + ' ' + rr + ' 0 1 0 ' + p1.join(' ') + ' Z';
  }

  A.pb_ao = SH(100, 186, 60) +
    p('M70 30 L84 26 Q100 46 116 26 L130 30 L172 62 L152 90 L136 78 V176 H64 V78 L48 90 L28 62 Z', '#4fa3e0') +
    L('M84 26 Q100 52 116 26', 4) + r(110, 100, 20, 20, 3, '#ffd23f', ' stroke-width="3"') +
    l.star(84, 126, 15, 6.5, '#fff') + L('M70 160 H130', 3);

  A.pb_anh = SH(100, 186, 64) + r(28, 34, 144, 132, 12, '#f7a23b') + r(44, 50, 112, 100, 4, '#cdeefd') +
    c(132, 76, 12, '#ffd23f') + p('M44 150 L80 100 L102 126 L120 106 L156 150 Z', '#6cc04a', ' stroke-width="3"') +
    p('M60 128 Q66 120 72 128 M118 120 Q124 112 130 120', 'none', ' stroke="#fff" stroke-width="3"') +
    L('M86 166 L74 186 M114 166 L126 186', 5);

  A.pb_trang = p(crescent(96, 104, 74, 46, -30, 62), '#ffd23f') +
    E(52, 104, 5.5) + B(54, 126, 7) + L('M40 116 q8 8 18 2', 3.5) +
    l.star(150, 140, 15, 6.5, '#ffd23f') + l.star(168, 52, 11, 5, '#ffd23f') + c(132, 178, 5, '#ffd23f', ' stroke-width="3"');

  A.pb_de = SH(100, 192, 58) +
    p('M58 190 C52 152 72 128 100 128 C128 128 148 152 142 190 Z', '#fafafa') +
    '<ellipse cx="82" cy="188" rx="13" ry="7" fill="#c9a27a"/><ellipse cx="118" cy="188" rx="13" ry="7" fill="#c9a27a"/>' +
    T('M84 50 C76 24 56 20 48 34', 9, '#c9a27a') + T('M116 50 C124 24 144 20 152 34', 9, '#c9a27a') +
    '<ellipse cx="50" cy="78" rx="24" ry="10" fill="#fafafa" transform="rotate(-18 50 78)"/><ellipse cx="150" cy="78" rx="24" ry="10" fill="#fafafa" transform="rotate(18 150 78)"/>' +
    '<ellipse cx="52" cy="78" rx="13" ry="4.5" fill="#ffc1cc" stroke="none" transform="rotate(-18 52 78)"/><ellipse cx="148" cy="78" rx="13" ry="4.5" fill="#ffc1cc" stroke="none" transform="rotate(18 148 78)"/>' +
    p('M92 136 L100 166 L108 136 Z', '#fafafa') +
    p('M68 72 Q68 44 100 44 Q132 44 132 72 L124 120 Q100 146 76 120 Z', '#fafafa') +
    E(86, 82, 6) + E(114, 82, 6) + B(76, 100, 6) + B(124, 100, 6) +
    '<ellipse cx="100" cy="118" rx="14" ry="9" fill="#ffc1cc"/>' + c(95, 117, 2.2, O, NS) + c(105, 117, 2.2, O, NS) +
    c(100, 132, 6, '#ffd23f', ' stroke-width="3"');

  function sole(x, y, f, s){ return '<g transform="translate(' + x + ' ' + y + ')">' + p('M30 0 C56 0 62 32 56 72 C50 122 60 154 30 154 C0 154 4 122 4 72 C2 32 4 0 30 0 Z', f) +
    T('M6 66 Q30 38 30 22 Q32 38 56 64', 8, s) + c(30, 22, 6, s, ' stroke-width="3"') + '</g>'; }
  A.pb_dep = SH(100, 188, 70) + sole(36, 24, '#ffd23f', '#ef5350') + sole(106, 30, '#ffd23f', '#ef5350');

  A.pb_dan = SH(100, 190, 52) + r(92, 22, 16, 84, 3, '#a0673f') + r(86, 8, 28, 24, 6, '#7a4a2a') +
    c(84, 14, 3.5, '#ffd23f', ' stroke-width="2"') + c(84, 26, 3.5, '#ffd23f', ' stroke-width="2"') + c(116, 14, 3.5, '#ffd23f', ' stroke-width="2"') + c(116, 26, 3.5, '#ffd23f', ' stroke-width="2"') +
    p('M100 96 C74 96 66 112 72 128 C44 136 44 186 100 188 C156 186 156 136 128 128 C134 112 126 96 100 96 Z', '#f7a23b') +
    c(100, 146, 14, O) + r(82, 168, 36, 8, 3, '#7a4a2a') +
    p('M96 30 V170 M104 30 V170', 'none', ' stroke="#fff3d6" stroke-width="1.6"');

  A.pb_en = SH(100, 186, 50) +
    p('M78 96 Q90 40 146 28 Q122 70 110 104 Z', '#2f56b8') +
    p('M38 102 Q68 78 112 88 L172 58 L150 98 L178 130 L112 114 Q68 126 38 102 Z', '#3f6fd8') +
    p('M44 108 Q72 120 106 110 Q76 132 44 108 Z', '#fff') +
    p('M38 100 L22 105 L38 108 Z', '#ffb12b', ' stroke-width="3"') + c(52, 108, 6, '#ef5350', NS) +
    E(54, 96, 5) + p('M96 92 Q120 70 140 46', 'none', ' stroke="#9ec0ff" stroke-width="3"');

  A.pb_goi = SH(100, 172, 70) +
    p('M30 52 Q100 36 170 52 Q182 100 170 148 Q100 164 30 148 Q18 100 30 52 Z', '#ffb3c6') +
    p('M44 64 Q100 52 156 64 Q166 100 156 136 Q100 148 44 136 Q34 100 44 64 Z', 'none', ' stroke="#fff" stroke-width="3" stroke-dasharray="7 6"') +
    l.star(76, 90, 10, 4.5, '#fff') + l.star(126, 112, 10, 4.5, '#fff') + c(118, 80, 5, '#fff', NS) + c(80, 120, 5, '#fff', NS) +
    L('M30 52 L18 42 M170 52 L182 42 M30 148 L18 158 M170 148 L182 158', 4);

  A.pb_hop = SH(100, 182, 64) + r(44, 88, 112, 90, 6, '#ef5350') + r(92, 88, 16, 90, 0, '#ffd23f') +
    p('M100 66 C78 34 52 46 66 66 Z', '#ffd23f') + p('M100 66 C122 34 148 46 134 66 Z', '#ffd23f') +
    r(36, 64, 128, 28, 6, '#ff6b6b') + r(92, 64, 16, 28, 0, '#ffd23f') +
    c(66, 126, 5, '#fff', NS) + c(134, 146, 5, '#fff', NS) + c(132, 112, 4, '#fff', NS) + c(64, 156, 4, '#fff', NS);

  function marble(x, y, rr, f){ return c(x, y, rr, f) + p('M' + (x - rr * .6) + ' ' + (y - rr * .1) + ' Q' + x + ' ' + (y - rr * .9) + ' ' + (x + rr * .6) + ' ' + (y - rr * .1), 'none', ' stroke="#fff" stroke-width="4" opacity=".85"') + c(x - rr * .35, y - rr * .45, rr * .16, '#fff', NS); }
  A.pb_bi = SH(100, 182, 70) + marble(64, 140, 36, '#4fa3e0') + marble(140, 146, 32, '#6cc04a') + marble(104, 70, 34, '#ef5350');

  function lens(x){ return '<rect x="' + x + '" y="70" width="70" height="58" rx="24" fill="#d9f2ff" stroke-width="14"/><rect x="' + x + '" y="70" width="70" height="58" rx="24" fill="none" stroke="#ef5350" stroke-width="7"/>' +
    p('M' + (x + 16) + ' 92 L' + (x + 30) + ' 80', 'none', ' stroke="#fff" stroke-width="5"'); }
  A.pb_kinh = SH(100, 160, 70) + T('M22 86 L8 70', 5, '#ef5350') + T('M178 86 L192 70', 5, '#ef5350') +
    lens(18) + lens(112) + T('M88 92 Q100 80 112 92', 5, '#ef5350');

  A.pb_la = SH(100, 182, 56) + T('M54 160 L30 184', 6, '#5aa33a') + l.leaf(52, 162, -48, 168, '#6cc04a') +
    L('M86 124 L78 100 M108 100 L100 76 M86 124 L112 128 M108 100 L134 102', 3);

  A.pb_le = SH(100, 182, 52) +
    p('M100 46 C84 46 82 72 80 86 C52 100 50 166 100 172 C150 166 148 100 120 86 C118 72 116 46 100 46 Z', '#c6dd4f') +
    L('M100 46 Q100 30 110 20', 5) + l.leaf(106, 30, -28, 44, '#6cc04a') +
    '<ellipse cx="74" cy="132" rx="7" ry="14" fill="#fff" opacity=".6" stroke="none" transform="rotate(20 74 132)"/>' +
    c(118, 132, 2.5, '#9bb33a', NS) + c(96, 148, 2.5, '#9bb33a', NS) + c(110, 104, 2.5, '#9bb33a', NS);

  A.pb_mu = SH(100, 160, 74) + p('M48 126 C46 62 154 62 152 126 Z', '#4fa3e0') +
    L('M100 62 V124 M74 72 Q66 96 70 124 M126 72 Q134 96 130 124', 3) + c(100, 62, 7, '#ffd23f', ' stroke-width="3"') +
    p('M40 126 H156 Q190 128 190 144 Q150 148 40 138 Q34 132 40 126 Z', '#2f7fc4') + l.star(82, 100, 14, 6, '#ffd23f');

  A.pb_may = p('M48 146 C18 146 18 102 50 100 C48 62 92 50 108 78 C120 54 160 62 156 96 C184 96 184 146 154 146 Z', '#bfe6ff') +
    F(100, 116, 18) + c(50, 176, 5, '#4fa3e0', NS) + c(100, 182, 5, '#4fa3e0', NS) + c(150, 176, 5, '#4fa3e0', NS);

  A.pb_nam = SH(100, 182, 52) + p('M78 108 L74 170 Q100 182 126 170 L122 108 Z', '#fff1d6') +
    p('M24 116 Q26 38 100 36 Q174 38 176 116 Q100 130 24 116 Z', '#ef5350') +
    c(64, 80, 11, '#fff', ' stroke-width="3"') + c(106, 58, 10, '#fff', ' stroke-width="3"') + c(140, 90, 11, '#fff', ' stroke-width="3"') + c(98, 100, 7, '#fff', ' stroke-width="3"') +
    E(90, 140, 4.5) + E(110, 140, 4.5) + L('M95 152 q5 5 10 0', 3);

  A.pb_no = SH(100, 182, 50) + p('M94 106 L74 172 L92 160 L100 176 L104 112 Z', '#ff4d8d') + p('M106 106 L126 172 L108 160 L100 176 L96 112 Z', '#ff4d8d') +
    p('M100 100 C76 58 26 60 28 100 C26 140 76 142 100 100 Z', '#ff6fa5') + p('M100 100 C124 58 174 60 172 100 C174 140 124 142 100 100 Z', '#ff6fa5') +
    c(52, 92, 6, '#fff', NS) + c(64, 116, 5, '#fff', NS) + c(146, 92, 6, '#fff', NS) + c(136, 116, 5, '#fff', NS) +
    r(86, 84, 28, 32, 10, '#ff4d8d');

  A.pb_nen = '<ellipse cx="100" cy="180" rx="52" ry="11" fill="#ffd23f"/>' + r(70, 82, 60, 98, 8, '#ff8fa3') +
    L('M70 112 L130 100 M70 142 L130 130', 4) + p('M84 82 V100 Q84 108 90 104', '#fff', ' stroke-width="3"') +
    L('M100 82 V68', 4) + p('M100 18 Q128 50 100 70 Q72 50 100 18 Z', '#ffb12b') + p('M100 40 Q112 56 100 66 Q88 56 100 40 Z', '#ffd23f', NS);

  A.pb_oi = SH(100, 182, 56) +
    p('M100 48 C54 48 38 100 48 130 C62 176 138 176 152 130 C162 100 146 48 100 48 Z', '#9ccc4a') +
    L('M100 48 Q102 34 96 24', 5) + l.leaf(102, 34, -32, 48, '#4caf50') +
    '<ellipse cx="72" cy="100" rx="8" ry="16" fill="#fff" opacity=".55" stroke="none" transform="rotate(20 72 100)"/>' +
    c(122, 104, 3, '#6f9a2c', NS) + c(96, 128, 3, '#6f9a2c', NS) + c(130, 140, 3, '#6f9a2c', NS) + L('M94 164 l6 -6 l6 6', 3);

  A.pb_o = SH(100, 188, 52) + T('M100 104 V166 Q100 184 84 180 Q74 176 76 166', 6, '#a0673f') +
    p('M18 106 Q100 -2 182 106 Q162 90 141 106 Q120 90 100 106 Q80 90 59 106 Q38 90 18 106 Z', '#ef5350') +
    p('M100 30 Q78 60 59 106 Q80 90 100 106 Q120 90 141 106 Q122 60 100 30 Z', '#ffd23f') + L('M100 30 V20', 6);

  A.pb_ot = SH(110, 186, 56) +
    p('M62 54 Q40 70 52 100 Q70 152 172 176 Q122 138 106 88 Q98 58 82 52 Z', '#ef3b2c') +
    p('M48 56 Q66 34 90 52 Q68 66 48 56 Z', '#4caf50') + T('M68 46 Q66 24 82 14', 5, '#4caf50') +
    p('M66 82 Q74 118 108 146', 'none', ' stroke="#fff" stroke-width="5" opacity=".6"');

  A.pb_pin = SH(100, 186, 40) + r(84, 26, 32, 16, 4, '#cfd8dc') + r(64, 40, 72, 142, 12, '#ffd23f') +
    p('M64 110 H136 V170 Q136 182 124 182 H76 Q64 182 64 170 Z', '#3d3d48') +
    p('M100 58 V90 M84 74 H116', 'none', ' stroke-width="8"') + p('M88 146 H112', 'none', ' stroke="#fff" stroke-width="7"');

  A.pb_bupbe = SH(100, 192, 48) +
    p('M88 170 V188 M112 170 V188', 'none', ' stroke-width="8"') + '<ellipse cx="86" cy="188" rx="9" ry="5" fill="#ef5350"/><ellipse cx="114" cy="188" rx="9" ry="5" fill="#ef5350"/>' +
    T('M78 112 L56 138', 8, '#ffe0c2') + T('M122 112 L144 138', 8, '#ffe0c2') +
    p('M78 102 H122 L150 172 H50 Z', '#ff6fa5') + p('M84 102 L100 118 L116 102 Z', '#fff', ' stroke-width="3"') +
    c(70, 140, 4, '#fff', NS) + c(100, 150, 4, '#fff', NS) + c(128, 140, 4, '#fff', NS) +
    c(60, 52, 13, '#6d4c41') + c(140, 52, 13, '#6d4c41') + c(100, 64, 36, '#ffe0c2') +
    p('M64 62 C62 28 138 28 136 62 C124 46 100 42 88 50 C80 56 72 58 64 62 Z', '#6d4c41') +
    c(64, 44, 6, '#ff6fa5', ' stroke-width="3"') + c(136, 44, 6, '#ff6fa5', ' stroke-width="3"') + F(100, 70, 13, { r: 5 });

  A.pb_quan = SH(100, 184, 68) + p('M46 30 H154 L166 178 H112 L100 86 L88 178 H34 Z', '#4fa3e0') +
    r(46, 30, 108, 20, 4, '#2f7fc4') + c(100, 40, 4.5, '#ffd23f', ' stroke-width="2.5"') +
    L('M100 50 V86 M58 50 Q64 70 82 72 M142 50 Q136 70 118 72', 3) + L('M40 160 H86 M114 160 H160', 3);

  A.pb_ro = SH(100, 186, 72) + T('M38 92 Q100 6 162 92', 8, '#c48a4e') +
    c(78, 82, 20, '#ff9f1c') + c(118, 80, 20, '#ef5350') + l.leaf(118, 60, -70, 18, '#6cc04a') + c(98, 92, 16, '#ffd23f') +
    p('M26 92 H174 L156 172 Q100 184 44 172 Z', '#e0a85e') +
    L('M34 120 H166 M40 146 H160 M66 96 L72 176 M100 96 V180 M134 96 L128 176', 3) +
    '<rect x="22" y="84" width="156" height="16" rx="8" fill="#c48a4e"/>';

  A.pb_sao = SH(100, 188, 46) + l.star(100, 104, 84, 38, '#ffd23f') + F(100, 112, 16);

  A.pb_so = SH(100, 188, 46) + p('M82 164 H118 L114 184 H86 Z', '#ff8a80') +
    p('M100 172 L26 98 Q36 30 100 24 Q164 30 174 98 Z', '#ffb3a7') +
    L('M100 172 L44 62 M100 172 L74 34 M100 172 V26 M100 172 L126 34 M100 172 L156 62', 3) +
    c(64, 62, 4, '#fff', NS) + c(136, 62, 4, '#fff', NS);

  A.pb_tui = SH(100, 186, 64) + T('M68 84 Q68 32 100 32 Q132 32 132 84', 7, '#ffd23f') +
    p('M38 82 H162 L150 178 H50 Z', '#9c6ade') + p('M38 82 H162 L156 112 Q100 128 44 112 Z', '#b48cf0') +
    r(90, 106, 20, 18, 4, '#ffd23f', ' stroke-width="3"') + l.star(70, 150, 10, 4.5, '#fff') + l.star(132, 152, 8, 3.5, '#fff');

  A.pb_ung = SH(108, 190, 64) + p('M62 22 H120 V118 Q172 120 176 160 V176 H62 Z', '#ffd23f') +
    r(58, 22, 66, 18, 6, '#ef5350') + r(56, 170, 124, 16, 7, '#ef5350') +
    c(84, 76, 6, '#fff', NS) + c(100, 100, 5, '#fff', NS) + c(136, 142, 6, '#fff', NS);

  A.pb_vay = SH(100, 186, 66) +
    p('M78 24 H88 L92 44 H108 L112 24 H122 L126 70 L114 86 L164 178 Q100 190 36 178 L86 86 L74 70 Z', '#ff6fa5') +
    r(84, 80, 32, 12, 4, '#ffd23f', ' stroke-width="3"') +
    c(70, 150, 6, '#fff', NS) + c(100, 130, 6, '#fff', NS) + c(130, 152, 6, '#fff', NS) + c(96, 166, 5, '#fff', NS) + c(116, 108, 5, '#fff', NS);

  A.pb_xo = SH(100, 186, 50) + T('M52 78 Q100 4 148 78', 5, '#9e9e9e') +
    p('M50 78 H150 L136 180 H64 Z', '#4fa3e0') + r(54, 110, 92, 14, 0, '#ffd23f', ' stroke-width="3"') +
    '<ellipse cx="100" cy="78" rx="50" ry="11" fill="#2f7fc4"/>' + '<ellipse cx="100" cy="80" rx="40" ry="6" fill="#9ed8ff" stroke="none"/>';
})();
