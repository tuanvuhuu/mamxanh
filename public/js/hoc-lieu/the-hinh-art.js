/* Thư viện hình thẻ học Mầm Xanh Preschool: SVG tự vẽ, nguyên bản, khung 200 × 200.
   Nét nâu đậm gọn, màu tươi, dùng chung cho Bộ thẻ học theo chủ đề và Thẻ 3 phần Montessori. */
(function(){
  var O = '#3d2b22', A = {};
  function n(v){ return Math.round(v * 10) / 10; }
  /* mắt tròn có đốm sáng */
  function E(x, y, r){ r = r || 5.5; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + O + '" stroke="none"/><circle cx="' + n(x + r * .38) + '" cy="' + n(y - r * .4) + '" r="' + n(r * .4) + '" fill="#fff" stroke="none"/>'; }
  /* má hồng */
  function B(x, y, r){ r = r || 8; return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + n(r * .62) + '" fill="#ff8fa3" opacity=".55" stroke="none"/>'; }
  /* nét không tô */
  function L(d, w){ return '<path d="' + d + '" fill="none"' + (w ? ' stroke-width="' + w + '"' : '') + '/>'; }
  /* mặt cười: 2 mắt, má, miệng */
  function F(cx, cy, sp, o){ o = o || {};
    var s = E(cx - sp, cy, o.r) + E(cx + sp, cy, o.r);
    if (!o.nob) s += B(cx - sp - 9, cy + 13, o.b) + B(cx + sp + 9, cy + 13, o.b);
    if (!o.nom) s += L('M' + (cx - 6) + ' ' + (cy + 12) + ' q6 6 12 0', 3.5);
    return s; }
  /* lá: gốc (x,y), góc độ, dài, màu */
  function leaf(x, y, a, l, c){ c = c || '#6cc04a';
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')"><path d="M0 0 C' + n(l * .3) + ' ' + n(-l * .32) + ' ' + n(l * .75) + ' ' + n(-l * .3) + ' ' + l + ' 0 C' + n(l * .75) + ' ' + n(l * .3) + ' ' + n(l * .3) + ' ' + n(l * .32) + ' 0 0 Z" fill="' + c + '"/><path d="M4 0 L' + n(l * .8) + ' 0" fill="none" stroke-width="2.5"/></g>'; }
  /* bánh xe */
  function W(x, y, r){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#4a4a52"/><circle cx="' + x + '" cy="' + y + '" r="' + n(r * .42) + '" fill="#dfe4e8"/>'; }
  /* cánh hoa quanh tâm */
  function petals(cx, cy, k, d, rx, ry, c, a0){ var s = '';
    for (var i = 0; i < k; i++) { var a = (a0 || 0) + i * 360 / k; s += '<ellipse cx="' + cx + '" cy="' + n(cy - d) + '" rx="' + rx + '" ry="' + ry + '" fill="' + c + '" transform="rotate(' + n(a) + ' ' + cx + ' ' + cy + ')"/>'; }
    return s; }
  function star(cx, cy, R, ri, c){ var p = [];
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? ri : R; p.push(n(cx + Math.cos(a) * r) + ',' + n(cy + Math.sin(a) * r)); }
    return '<polygon points="' + p.join(' ') + '" fill="' + c + '"/>'; }
  /* bóng mờ dưới chân */
  /* ống tô màu có viền (đuôi, thân cây) */
  function T(d, w, c){ return '<path d="' + d + '" fill="none" stroke-width="' + (w + 8) + '"/><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '"/>'; }
  function SH(cx, cy, rx){ return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + n(rx * .13) + '" fill="#000" opacity=".08" stroke="none"/>'; }

  window.THA = {
    A: A, lib: { O: O, E: E, B: B, L: L, F: F, leaf: leaf, W: W, petals: petals, star: star, SH: SH, T: T, n: n },
    svg: function(k){ return '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" stroke="' + O + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">' + (A[k] || '') + '</svg>'; },
    has: function(k){ return !!A[k]; }
  };
})();
/* Động vật nuôi và hoang dã */
(function(){
  var A = THA.A, l = THA.lib, E = l.E, B = l.B, L = l.L, F = l.F, T = l.T, SH = l.SH, petals = l.petals, O = l.O;
  var CR = '#fff1d6', PK = '#f48fb1';
  /* thân ngồi chung cho mèo, chó, hổ, sư tử, gấu, khỉ */
  function sit(c, belly){ return '<path d="M60 188 C54 146 72 122 100 122 C128 122 146 146 140 188 Z" fill="' + c + '"/>' + (belly ? '<ellipse cx="100" cy="160" rx="21" ry="23" fill="' + belly + '"/>' : ''); }
  function paws(c){ return '<ellipse cx="82" cy="186" rx="14" ry="8" fill="' + c + '"/><ellipse cx="118" cy="186" rx="14" ry="8" fill="' + c + '"/>'; }

  A.meo = SH(100, 192, 60) + T('M136 176 C172 172 178 132 158 120', 12, '#f7a23b') + sit('#f7a23b', CR) + paws(CR) +
    '<path d="M58 80 L60 30 L96 52 Z" fill="#f7a23b"/><path d="M142 80 L140 30 L104 52 Z" fill="#f7a23b"/>' +
    '<path d="M66 64 L67 42 L84 54 Z" fill="' + PK + '" stroke="none"/><path d="M134 64 L133 42 L116 54 Z" fill="' + PK + '" stroke="none"/>' +
    '<ellipse cx="100" cy="86" rx="52" ry="44" fill="#f7a23b"/>' + L('M100 44 v13 M87 46 l3 10 M113 46 l-3 10', 4) +
    '<ellipse cx="100" cy="106" rx="18" ry="12" fill="' + CR + '" stroke="none"/>' +
    E(80, 88, 6.5) + E(120, 88, 6.5) + B(68, 104) + B(132, 104) +
    '<path d="M94 99 h12 l-6 7 Z" fill="' + PK + '" stroke-width="3"/>' + L('M100 106 q-5 7 -10 3 M100 106 q5 7 10 3', 3) +
    L('M62 100 l-20 -4 M62 107 l-20 3 M138 100 l20 -4 M138 107 l20 3', 3);

  A.cho = SH(100, 192, 60) + T('M136 172 C160 170 166 150 160 136', 11, '#e8b37a') + sit('#e8b37a', CR) + paws(CR) +
    T('M72 130 Q100 146 128 130', 6, '#ef5350') + '<circle cx="100" cy="142" r="7" fill="#ffd23f"/>' +
    '<ellipse cx="100" cy="84" rx="47" ry="43" fill="#e8b37a"/>' +
    '<ellipse cx="119" cy="80" rx="14" ry="13" fill="#b27445" stroke="none"/>' +
    '<path d="M64 52 C40 54 32 102 50 114 C64 114 72 90 74 64 Z" fill="#9b6238"/><path d="M136 52 C160 54 168 102 150 114 C136 114 128 90 126 64 Z" fill="#9b6238"/>' +
    '<ellipse cx="100" cy="106" rx="23" ry="17" fill="' + CR + '"/>' +
    '<path d="M95 113 q5 14 10 0 Z" fill="#f06292" stroke-width="3"/>' +
    '<ellipse cx="100" cy="97" rx="9" ry="6.5" fill="' + O + '"/>' + L('M100 103 v6 M89 108 q11 9 22 0', 3) +
    E(81, 80, 6.5) + E(119, 80, 6.5) + B(66, 100) + B(134, 100);

  A.ga = SH(100, 190, 52) +
    '<path d="M60 112 C30 104 26 72 40 62 C48 82 58 92 68 98 Z" fill="#e8743b"/><path d="M62 100 C42 80 46 52 62 46 C62 68 70 84 78 92 Z" fill="#ffb347"/>' +
    L('M88 158 v26 m-9 0 h18 M112 158 v26 m-9 0 h18', 0) .replace('fill="none"', 'fill="none" stroke="#f08a24" stroke-width="5"') +
    '<ellipse cx="100" cy="124" rx="50" ry="40" fill="#ffd27a"/>' +
    '<path d="M124 62 C118 46 134 42 137 54 C137 40 152 40 151 54 C156 44 168 52 160 64 Z" fill="#ef4b4b"/>' +
    '<circle cx="140" cy="82" r="27" fill="#ffd27a"/>' +
    '<path d="M164 78 L182 85 L164 92 Z" fill="#ffa726"/><path d="M162 94 q8 14 -3 14 q-6 -6 3 -14 Z" fill="#ef4b4b" stroke-width="3"/>' +
    E(148, 77) + B(150, 95, 6) +
    '<path d="M74 118 C82 98 114 100 122 118 C114 140 90 144 74 118 Z" fill="#f5a83d"/>' + L('M86 120 q8 6 16 0 M90 130 q8 4 14 -2', 3);

  A.vit = L('M28 178 q10 -7 20 0 t20 0 M128 178 q10 -7 20 0 t20 0', 0).replace('fill="none"', 'fill="none" stroke="#4fa3e0"') +
    '<path d="M48 130 C48 104 78 98 110 108 L156 94 C166 120 156 162 110 164 C70 166 48 152 48 130 Z" fill="#ffd84d"/>' +
    '<circle cx="80" cy="86" r="30" fill="#ffd84d"/>' +
    '<path d="M56 90 C36 86 30 102 46 105 C52 106 58 104 62 101 Z" fill="#ff9f1c"/>' + L('M40 97 h18', 2.5) +
    E(84, 80) + B(96, 96, 6) +
    '<path d="M88 124 C98 106 132 108 138 126 C126 144 100 144 88 124 Z" fill="#ffc21a"/>' + L('M100 126 q10 6 22 0', 3) +
    '<path d="M80 56 q-2 -12 8 -14 q-2 8 4 12" fill="#ffd84d" stroke-width="3"/>';

  A.lon = SH(100, 192, 58) +
    '<rect x="66" y="166" width="20" height="24" rx="7" fill="#f48fb1"/><rect x="114" y="166" width="20" height="24" rx="7" fill="#f48fb1"/>' +
    '<ellipse cx="100" cy="156" rx="50" ry="30" fill="#f9b4c4"/>' +
    '<path d="M56 66 L58 30 L90 50 Z" fill="#f48fb1"/><path d="M144 66 L142 30 L110 50 Z" fill="#f48fb1"/>' +
    '<ellipse cx="100" cy="94" rx="54" ry="46" fill="#f9b4c4"/>' +
    '<ellipse cx="100" cy="110" rx="22" ry="15" fill="#f48fb1"/><ellipse cx="92" cy="110" rx="3.5" ry="6" fill="' + O + '" stroke="none"/><ellipse cx="108" cy="110" rx="3.5" ry="6" fill="' + O + '" stroke="none"/>' +
    E(76, 86, 6.5) + E(124, 86, 6.5) + B(62, 106) + B(138, 106) + L('M93 132 q7 6 14 0', 3.5);

  A.con_bo = '<path d="M60 56 C46 50 44 34 52 26 C58 40 66 44 76 46 Z" fill="#fff1c9"/><path d="M140 56 C154 50 156 34 148 26 C142 40 134 44 124 46 Z" fill="#fff1c9"/>' +
    '<ellipse cx="44" cy="78" rx="22" ry="11" transform="rotate(-18 44 78)" fill="#fff"/><ellipse cx="156" cy="78" rx="22" ry="11" transform="rotate(18 156 78)" fill="#fff"/>' +
    '<ellipse cx="44" cy="79" rx="12" ry="5" transform="rotate(-18 44 79)" fill="#ffc2c8" stroke="none"/><ellipse cx="156" cy="79" rx="12" ry="5" transform="rotate(18 156 79)" fill="#ffc2c8" stroke="none"/>' +
    T('M70 150 Q100 162 130 150', 6, '#ef5350') +
    '<path d="M60 60 C60 38 140 38 140 60 L146 122 C146 146 54 146 54 122 Z" fill="#fff"/>' +
    '<path d="M64 60 C72 46 96 50 92 68 C88 84 64 80 64 60 Z" fill="#5b4036" stroke="none"/><path d="M128 96 C140 92 142 110 132 112 C124 112 120 100 128 96 Z" fill="#5b4036" stroke="none"/>' +
    L('M92 44 q8 -12 16 0', 3.5) +
    '<ellipse cx="100" cy="124" rx="40" ry="24" fill="#ffc2c8"/><ellipse cx="86" cy="122" rx="4.5" ry="6.5" fill="#c2707a" stroke="none"/><ellipse cx="114" cy="122" rx="4.5" ry="6.5" fill="#c2707a" stroke="none"/>' +
    L('M92 136 q8 5 16 0', 3) + E(80, 88, 6.5) + E(120, 88, 6.5) +
    '<circle cx="100" cy="164" r="10" fill="#ffd23f"/>' + L('M96 166 h8', 3);

  A.trau = '<path d="M68 62 C30 64 14 40 26 14 C36 34 56 40 80 46 Z" fill="#ece3d4"/><path d="M132 62 C170 64 186 40 174 14 C164 34 144 40 120 46 Z" fill="#ece3d4"/>' +
    '<ellipse cx="46" cy="84" rx="20" ry="10" transform="rotate(14 46 84)" fill="#6b7884"/><ellipse cx="154" cy="84" rx="20" ry="10" transform="rotate(-14 154 84)" fill="#6b7884"/>' +
    '<path d="M62 58 C62 40 138 40 138 58 L142 124 C142 150 58 150 58 124 Z" fill="#7d8b97"/>' +
    L('M88 50 q12 12 24 0', 3.5) +
    '<ellipse cx="100" cy="130" rx="36" ry="21" fill="#b9c3cc"/><ellipse cx="88" cy="130" rx="4.5" ry="6" fill="' + O + '" stroke="none"/><ellipse cx="112" cy="130" rx="4.5" ry="6" fill="' + O + '" stroke="none"/>' +
    E(80, 92, 6.5) + E(120, 92, 6.5) + B(70, 108) + B(130, 108) +
    L('M90 144 q10 5 20 0', 3);

  A.tho = SH(100, 194, 54) +
    '<ellipse cx="80" cy="50" rx="15" ry="40" transform="rotate(-10 80 50)" fill="#fff"/><ellipse cx="120" cy="50" rx="15" ry="40" transform="rotate(10 120 50)" fill="#fff"/>' +
    '<ellipse cx="80" cy="54" rx="6" ry="28" transform="rotate(-10 80 54)" fill="#ffb6c8" stroke="none"/><ellipse cx="120" cy="54" rx="6" ry="28" transform="rotate(10 120 54)" fill="#ffb6c8" stroke="none"/>' +
    '<ellipse cx="100" cy="160" rx="42" ry="32" fill="#fff"/><ellipse cx="76" cy="188" rx="17" ry="8" fill="#fff"/><ellipse cx="124" cy="188" rx="17" ry="8" fill="#fff"/>' +
    '<circle cx="100" cy="100" r="41" fill="#fff"/>' +
    '<path d="M100 136 l-6 -10 m6 10 l0 -12 m0 12 l6 -10" fill="none" stroke="#3f9b3a" stroke-width="4"/>' +
    '<path d="M90 140 L110 140 L100 180 Z" fill="#ff8a3d"/>' + L('M95 152 h6 M97 164 h5', 2.5) +
    '<ellipse cx="86" cy="146" rx="10" ry="8" fill="#fff"/><ellipse cx="114" cy="146" rx="10" ry="8" fill="#fff"/>' +
    E(84, 98, 6) + E(116, 98, 6) + B(72, 114) + B(128, 114) +
    '<path d="M95 108 h10 l-5 6 Z" fill="' + PK + '" stroke-width="3"/>' + L('M100 114 q-4 6 -8 3 M100 114 q4 6 8 3', 3);

  A.voi = SH(110, 190, 66) +
    '<rect x="78" y="136" width="26" height="50" rx="8" fill="#8ea9c2"/><rect x="138" y="136" width="26" height="50" rx="8" fill="#8ea9c2"/>' +
    L('M172 110 q14 10 8 30', 4) +
    '<ellipse cx="120" cy="116" rx="58" ry="44" fill="#9fb8cf"/>' +
    '<rect x="92" y="140" width="26" height="48" rx="8" fill="#9fb8cf"/><rect x="150" y="140" width="24" height="48" rx="8" fill="#9fb8cf"/>' +
    L('M98 184 h4 M106 184 h4 M156 184 h4 M164 184 h4', 3) +
    '<path d="M42 96 C22 116 16 148 32 162 C42 168 52 160 46 152 C36 140 44 122 58 112 Z" fill="#9fb8cf"/>' +
    '<circle cx="66" cy="88" r="38" fill="#9fb8cf"/>' +
    '<path d="M84 62 C124 50 136 104 108 126 C94 136 78 122 80 104 Z" fill="#c5d6e6"/>' +
    '<path d="M52 112 C44 122 48 132 60 130 L58 114 Z" fill="#fff8e6" stroke-width="3"/>' +
    E(56, 82, 6) + B(48, 98, 6) + '<path d="M70 50 q2 -10 10 -10" fill="none" stroke-width="3"/>';

  A.ho = SH(100, 192, 60) + T('M136 176 C172 172 178 132 158 120', 12, '#f7902a') + L('M164 146 l10 4 M168 132 l10 -2', 4) +
    sit('#f7902a', '#fff') + L('M64 156 l13 1 M62 172 l13 2 M136 156 l-13 1 M138 172 l-13 2', 4.5) + paws('#fff') +
    '<circle cx="62" cy="46" r="17" fill="#f7902a"/><circle cx="138" cy="46" r="17" fill="#f7902a"/><circle cx="62" cy="47" r="8" fill="#fff1d6" stroke="none"/><circle cx="138" cy="47" r="8" fill="#fff1d6" stroke="none"/>' +
    '<ellipse cx="100" cy="86" rx="54" ry="45" fill="#f7902a"/>' +
    L('M100 42 v14 M87 44 l3 11 M113 44 l-3 11 M47 82 l13 4 M47 96 l13 0 M153 82 l-13 4 M153 96 l-13 0', 4.5) +
    '<ellipse cx="78" cy="88" rx="14" ry="11" fill="#fff" stroke="none"/><ellipse cx="122" cy="88" rx="14" ry="11" fill="#fff" stroke="none"/>' +
    '<ellipse cx="89" cy="108" rx="15" ry="11" fill="#fff"/><ellipse cx="111" cy="108" rx="15" ry="11" fill="#fff"/>' +
    '<path d="M93 98 h14 l-7 8 Z" fill="' + PK + '" stroke-width="3"/>' + E(79, 86, 6.5) + E(121, 86, 6.5);

  A.su_tu = SH(100, 192, 60) + T('M136 176 C170 174 174 146 162 134', 9, '#ffc94d') + '<ellipse cx="160" cy="128" rx="9" ry="11" fill="#d9822b"/>' +
    sit('#ffc94d', '#fff1d6') + paws('#fff1d6') +
    petals(100, 82, 14, 50, 18, 20, '#d9822b') + '<circle cx="100" cy="82" r="50" fill="#d9822b" stroke="none"/>' +
    '<circle cx="70" cy="50" r="11" fill="#ffc94d"/><circle cx="130" cy="50" r="11" fill="#ffc94d"/>' +
    '<circle cx="100" cy="84" r="40" fill="#ffc94d"/>' +
    '<ellipse cx="91" cy="100" rx="12" ry="9" fill="#fff1d6"/><ellipse cx="109" cy="100" rx="12" ry="9" fill="#fff1d6"/>' +
    '<path d="M94 91 h12 l-6 7 Z" fill="#8a4b2a" stroke-width="3"/>' + E(84, 78, 6) + E(116, 78, 6) + B(74, 94, 6) + B(126, 94, 6);

  A.gau = SH(100, 192, 60) + sit('#a0673f', '#e3b58a') + paws('#e3b58a') +
    '<circle cx="62" cy="46" r="17" fill="#a0673f"/><circle cx="138" cy="46" r="17" fill="#a0673f"/><circle cx="62" cy="47" r="8" fill="#e3b58a" stroke="none"/><circle cx="138" cy="47" r="8" fill="#e3b58a" stroke="none"/>' +
    '<circle cx="100" cy="86" r="47" fill="#a0673f"/>' +
    '<ellipse cx="100" cy="104" rx="21" ry="16" fill="#e3b58a"/><ellipse cx="100" cy="97" rx="9" ry="6" fill="' + O + '"/>' + L('M100 103 v5 M92 109 q8 6 16 0', 3) +
    E(80, 82, 6.5) + E(120, 82, 6.5) + B(68, 100) + B(132, 100);

  A.khi = SH(100, 192, 60) + T('M134 174 C178 178 178 122 150 130 C138 134 144 148 154 144', 9, '#9b6238') +
    sit('#9b6238', '#f3c9a0') + paws('#9b6238') +
    '<circle cx="52" cy="82" r="17" fill="#9b6238"/><circle cx="148" cy="82" r="17" fill="#9b6238"/><circle cx="52" cy="82" r="9" fill="#f3c9a0" stroke="none"/><circle cx="148" cy="82" r="9" fill="#f3c9a0" stroke="none"/>' +
    '<circle cx="100" cy="80" r="45" fill="#9b6238"/>' + L('M92 36 q8 -10 16 0', 3.5) +
    '<path d="M100 62 C88 48 62 54 64 80 C64 102 80 120 100 120 C120 120 136 102 136 80 C138 54 112 48 100 62 Z" fill="#f3c9a0"/>' +
    E(87, 78, 6) + E(113, 78, 6) + '<circle cx="96" cy="94" r="2.2" fill="' + O + '" stroke="none"/><circle cx="104" cy="94" r="2.2" fill="' + O + '" stroke="none"/>' +
    L('M86 102 q14 12 28 0', 3.5) + B(76, 98, 6) + B(124, 98, 6) +
    '<path d="M82 150 C94 170 122 168 128 146 C116 156 98 158 82 150 Z" fill="#ffd84d"/>' +
    '<circle cx="82" cy="150" r="9" fill="#9b6238"/><circle cx="127" cy="147" r="9" fill="#9b6238"/>';

  A.huou_cao_co = SH(100, 192, 62) +
    '<rect x="60" y="126" width="13" height="62" rx="5" fill="#f2bf3a"/><rect x="80" y="128" width="13" height="60" rx="5" fill="#f7c948"/><rect x="112" y="128" width="13" height="60" rx="5" fill="#f2bf3a"/><rect x="130" y="126" width="13" height="62" rx="5" fill="#f7c948"/>' +
    L('M60 184 h13 M80 184 h13 M112 184 h13 M130 184 h13', 5) +
    L('M50 112 q-12 12 -8 30', 4) + '<ellipse cx="42" cy="146" rx="5" ry="8" fill="#8a5a3b"/>' +
    '<ellipse cx="98" cy="118" rx="52" ry="27" fill="#f7c948"/>' +
    '<path d="M118 112 L132 44 L156 50 L150 120 Z" fill="#f7c948"/>' +
    L('M146 28 L144 14 M158 28 L161 14', 4) + '<circle cx="144" cy="12" r="5" fill="#8a5a3b"/><circle cx="161" cy="12" r="5" fill="#8a5a3b"/>' +
    '<ellipse cx="134" cy="32" rx="11" ry="5" transform="rotate(-25 134 32)" fill="#f7c948"/>' +
    '<ellipse cx="156" cy="40" rx="25" ry="16" transform="rotate(15 156 40)" fill="#f7c948"/>' +
    '<ellipse cx="174" cy="48" rx="11" ry="9" fill="#f2b04b"/>' +
    ['80,108,9,6', '102,124,10,7', '120,108,7,6', '72,128,6,5', '138,72,5,7', '142,96,6,8', '136,54,4,5', '58,116,5,6'].map(function(s){ s = s.split(','); return '<ellipse cx="' + s[0] + '" cy="' + s[1] + '" rx="' + s[2] + '" ry="' + s[3] + '" fill="#c77d3a" stroke="none"/>'; }).join('') +
    E(160, 35, 5) + B(164, 52, 5);

  A.ngua_van = SH(100, 190, 62) +
    '<rect x="60" y="124" width="14" height="62" rx="5" fill="#fff"/><rect x="80" y="126" width="14" height="60" rx="5" fill="#fff"/><rect x="116" y="126" width="14" height="60" rx="5" fill="#fff"/><rect x="134" y="124" width="14" height="62" rx="5" fill="#fff"/>' +
    '<path d="M60 178 h14 v8 h-14 Z M80 178 h14 v8 h-14 Z M116 178 h14 v8 h-14 Z M134 178 h14 v8 h-14 Z" fill="' + O + '"/>' +
    L('M63 150 h8 M83 152 h8 M119 152 h8 M137 150 h8 M63 164 h8 M83 166 h8 M119 166 h8 M137 164 h8', 3.5) +
    L('M152 112 q14 8 10 30', 4) + '<ellipse cx="162" cy="146" rx="5" ry="8" fill="' + O + '"/>' +
    '<ellipse cx="104" cy="114" rx="52" ry="28" fill="#fff"/>' +
    '<path d="M78 56 L92 102" fill="none" stroke-width="12"/>' +
    '<path d="M58 114 L44 52 L70 44 L88 106 Z" fill="#fff"/>' +
    '<ellipse cx="40" cy="66" rx="15" ry="25" transform="rotate(32 40 66)" fill="#fff"/>' +
    '<ellipse cx="29" cy="83" rx="11" ry="9" transform="rotate(32 29 83)" fill="#5a5a62"/>' +
    '<path d="M50 42 l2 -16 l10 12 Z" fill="#fff"/>' +
    L('M84 92 q-5 12 2 22 M102 87 q-5 14 2 28 M120 88 q-5 14 2 26 M138 94 q-5 10 2 18 M72 124 q6 4 4 14 M130 128 q6 4 4 12', 5) +
    L('M52 70 l12 -4 M56 84 l13 -4 M60 98 l13 -4', 4.5) +
    E(44, 60, 4.5) + B(38, 74, 5);

  A.ca_sau = SH(100, 160, 80) +
    '<rect x="62" y="122" width="16" height="30" rx="6" fill="#4f9a3c"/><rect x="132" y="120" width="16" height="30" rx="6" fill="#4f9a3c"/>' +
    '<path d="M86 102 l7 -12 l7 12 Z M106 100 l7 -12 l7 12 Z M126 100 l7 -12 l7 12 Z M146 104 l7 -11 l7 11 Z" fill="#3f8a32"/>' +
    '<path d="M16 122 C16 104 40 98 60 100 L110 96 C142 94 172 102 194 122 C172 126 150 130 110 134 L60 136 C38 138 16 136 16 122 Z" fill="#6cc04a"/>' +
    L('M18 124 L66 124', 3) + '<path d="M26 124 l3 6 l3 -6 Z M38 124 l3 6 l3 -6 Z M50 124 l3 6 l3 -6 Z" fill="#fff" stroke-width="2.5"/>' +
    '<circle cx="52" cy="98" r="11" fill="#6cc04a"/>' + E(52, 96, 5) + '<circle cx="22" cy="112" r="2.5" fill="' + O + '" stroke="none"/>' +
    L('M80 118 q30 6 60 0', 3) + B(64, 112, 6);
})();
/* Con vật dưới nước và côn trùng */
(function(){
  var A = THA.A, l = THA.lib, E = l.E, B = l.B, L = l.L, F = l.F, T = l.T, SH = l.SH, star = l.star, O = l.O;
  function bub(x, y, r){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#e3f4fb" stroke-width="3"/>'; }
  function wave(y, c){ return '<path d="M20 ' + y + ' q15 -9 30 0 t30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke="' + (c || '#4fa3e0') + '" stroke-width="4"/>'; }

  A.ca_vang = bub(40, 52, 7) + bub(28, 30, 5) +
    '<path d="M138 100 C158 64 190 62 184 92 C181 100 181 102 184 110 C190 140 158 136 138 100 Z" fill="#ffb066"/>' +
    '<path d="M74 70 C84 42 118 44 124 70 Z" fill="#ffb066"/><path d="M92 132 C96 152 116 152 118 130 Z" fill="#ffb066"/>' +
    '<ellipse cx="96" cy="102" rx="54" ry="38" fill="#ff8a3d"/>' +
    L('M104 88 q9 9 0 18 M120 84 q9 12 0 24 M104 106 q9 9 0 18', 3) +
    '<circle cx="70" cy="94" r="13" fill="#fff"/>' + E(72, 94, 7) + B(72, 118, 7) + L('M44 108 q6 5 12 0', 3.5);

  A.cua = T('M58 124 l-24 6 l-6 16 M56 136 l-20 14 l0 14 M64 146 l-12 16 l4 12', 6, '#ef5350') +
    T('M142 124 l24 6 l6 16 M144 136 l20 14 l0 14 M136 146 l12 16 l-4 12', 6, '#ef5350') +
    T('M66 104 L44 78 M134 104 L156 78', 8, '#ef5350') +
    '<circle cx="40" cy="62" r="20" fill="#ef5350"/><circle cx="160" cy="62" r="20" fill="#ef5350"/>' +
    '<path d="M40 60 L30 38 L50 40 Z M160 60 L170 38 L150 40 Z" fill="#fff"/>' +
    L('M86 96 v-22 M114 96 v-22', 4) +
    '<ellipse cx="100" cy="124" rx="54" ry="36" fill="#ff6b5e"/>' +
    '<circle cx="86" cy="68" r="11" fill="#fff"/><circle cx="114" cy="68" r="11" fill="#fff"/>' + E(87, 69, 5.5) + E(115, 69, 5.5) +
    B(74, 128) + B(126, 128) + L('M90 126 q10 10 20 0', 3.5) + '<circle cx="78" cy="108" r="4" fill="#ffd0c8" stroke="none"/><circle cx="124" cy="110" r="5" fill="#ffd0c8" stroke="none"/>';

  A.tom = '<path d="M140 140 L118 168 L138 160 L154 172 L152 144 Z" fill="#ffab91"/>' +
    '<ellipse cx="144" cy="126" rx="15" ry="15" fill="#ff8a65"/><ellipse cx="132" cy="100" rx="18" ry="18" fill="#ff8a65"/>' +
    '<ellipse cx="106" cy="86" rx="21" ry="20" fill="#ff8a65"/>' +
    L('M92 104 l-4 14 M106 106 l-2 14 M120 112 l0 13', 3.5) +
    '<ellipse cx="70" cy="88" rx="30" ry="22" fill="#ff7043"/>' +
    L('M46 80 C24 62 26 40 48 30 M52 74 C38 52 50 34 74 28', 3.5) +
    '<path d="M42 92 L26 96 L42 100 Z" fill="#ff7043" stroke-width="3"/>' + E(64, 82, 6) + B(70, 98, 6) + L('M48 96 q5 4 10 0', 3);

  A.bach_tuoc = T('M66 112 C54 142 38 150 26 138', 14, '#b47ede') + T('M80 120 C76 152 66 170 52 172', 14, '#b47ede') +
    T('M100 124 C100 150 96 168 104 182', 14, '#b47ede') + T('M120 120 C124 152 134 170 148 172', 14, '#b47ede') + T('M134 112 C146 142 162 150 174 138', 14, '#b47ede') +
    '<ellipse cx="100" cy="78" rx="52" ry="50" fill="#b47ede"/>' +
    '<circle cx="80" cy="50" r="7" fill="#d4b0f0" stroke="none"/><circle cx="126" cy="56" r="5" fill="#d4b0f0" stroke="none"/><circle cx="112" cy="40" r="4" fill="#d4b0f0" stroke="none"/>' +
    F(100, 86, 18, { r: 7 });

  A.sao_bien = star(100, 106, 84, 38, '#ffa94d') +
    '<circle cx="100" cy="52" r="5" fill="#ffd8a8" stroke="none"/><circle cx="52" cy="92" r="5" fill="#ffd8a8" stroke="none"/><circle cx="148" cy="92" r="5" fill="#ffd8a8" stroke="none"/><circle cx="70" cy="150" r="5" fill="#ffd8a8" stroke="none"/><circle cx="130" cy="150" r="5" fill="#ffd8a8" stroke="none"/>' +
    F(100, 106, 16);

  A.ca_heo = wave(170) + wave(186, '#a8dcf5') +
    '<path d="M94 68 C98 46 116 40 124 42 C116 50 114 62 114 72 Z" fill="#4a98d6"/>' +
    '<path d="M28 116 L8 94 L18 116 L6 136 Z" fill="#4a98d6"/>' +
    '<path d="M22 114 C42 70 112 56 152 76 C166 84 176 90 188 96 C178 106 164 106 154 106 C142 130 102 140 66 134 C48 130 34 124 22 114 Z" fill="#5aaee8"/>' +
    '<path d="M70 130 C104 134 134 124 152 106 C130 114 100 118 70 130 Z" fill="#d6efff" stroke-width="3"/>' +
    '<path d="M104 122 C108 142 96 150 88 148 C92 140 94 130 96 124 Z" fill="#4a98d6"/>' +
    E(150, 86, 5.5) + B(156, 98, 5) + L('M164 100 q10 3 20 -3', 3);

  A.rua = '<ellipse cx="72" cy="148" rx="15" ry="10" fill="#b5e08a"/><ellipse cx="140" cy="148" rx="15" ry="10" fill="#b5e08a"/>' +
    '<path d="M164 132 l14 6 l-14 4 Z" fill="#b5e08a"/>' +
    '<path d="M56 124 C44 124 36 116 34 106" fill="none" stroke-width="22"/><path d="M56 124 C44 124 36 116 34 106" fill="none" stroke="#b5e08a" stroke-width="14"/>' +
    '<circle cx="36" cy="102" r="21" fill="#b5e08a"/>' + E(30, 96, 5.5) + B(40, 112, 6) + L('M20 108 q6 4 10 0', 3) +
    '<path d="M50 134 C50 70 162 70 162 134 Z" fill="#6cc04a"/>' +
    '<path d="M92 92 l14 -10 l14 10 v18 l-14 10 l-14 -10 Z" fill="#9adb6e" stroke-width="3"/>' +
    L('M92 92 L70 96 M120 92 L142 96 M92 110 L74 132 M120 110 L138 132 M106 120 V134 M106 82 V76', 3) +
    '<rect x="42" y="128" width="128" height="14" rx="7" fill="#3f9b3a"/>' + SH(104, 164, 70);

  A.sua = T('M62 110 q-10 16 0 30 t0 30', 6, '#f8a5c2') + T('M86 114 q10 16 0 30 t0 34', 6, '#f8a5c2') + T('M114 114 q-10 16 0 30 t0 34', 6, '#f8a5c2') + T('M138 110 q10 16 0 30 t0 30', 6, '#f8a5c2') +
    '<path d="M40 112 C40 36 160 36 160 112 C150 104 140 118 130 112 C120 104 110 118 100 112 C90 104 80 118 70 112 C60 104 50 118 40 112 Z" fill="#f8a5c2"/>' +
    '<path d="M64 56 q14 -14 30 -14" fill="none" stroke="#fff" stroke-width="6" opacity=".8"/>' + F(100, 84, 18) + bub(170, 50, 6) + bub(180, 30, 4);

  /* ---------- côn trùng ---------- */
  A.con_ong = '<ellipse cx="96" cy="72" rx="18" ry="28" transform="rotate(-22 96 72)" fill="#dff3ff"/><ellipse cx="124" cy="70" rx="18" ry="28" transform="rotate(22 124 70)" fill="#dff3ff"/>' +
    '<path d="M150 112 L170 112 L150 120 Z" fill="' + O + '"/>' +
    '<ellipse cx="108" cy="116" rx="48" ry="36" fill="#ffd23f"/>' +
    '<path d="M96 82 C88 100 88 132 96 150 L110 151 C102 132 102 100 110 81 Z" fill="' + O + '" stroke="none"/><path d="M124 84 C118 100 118 132 124 148 L136 144 C130 128 130 104 136 90 Z" fill="' + O + '" stroke="none"/>' +
    '<ellipse cx="108" cy="116" rx="48" ry="36" fill="none"/>' +
    L('M50 84 C44 66 40 56 30 52 M66 82 C68 64 66 52 60 44', 3.5) + '<circle cx="30" cy="52" r="5" fill="' + O + '"/><circle cx="60" cy="44" r="5" fill="' + O + '"/>' +
    '<circle cx="60" cy="110" r="30" fill="#ffd23f"/>' + F(60, 106, 12, { r: 5.5 });

  A.buom = '<ellipse cx="64" cy="76" rx="38" ry="32" transform="rotate(-24 64 76)" fill="#ff8fb1"/><ellipse cx="136" cy="76" rx="38" ry="32" transform="rotate(24 136 76)" fill="#ff8fb1"/>' +
    '<ellipse cx="70" cy="132" rx="28" ry="25" transform="rotate(20 70 132)" fill="#ffd23f"/><ellipse cx="130" cy="132" rx="28" ry="25" transform="rotate(-20 130 132)" fill="#ffd23f"/>' +
    '<circle cx="58" cy="72" r="12" fill="#fff" stroke-width="3"/><circle cx="142" cy="72" r="12" fill="#fff" stroke-width="3"/><circle cx="66" cy="136" r="8" fill="#ff8a3d" stroke-width="3"/><circle cx="134" cy="136" r="8" fill="#ff8a3d" stroke-width="3"/>' +
    '<circle cx="40" cy="92" r="5" fill="#fff" stroke="none"/><circle cx="160" cy="92" r="5" fill="#fff" stroke="none"/>' +
    L('M94 48 C90 30 80 24 72 26 M106 48 C110 30 120 24 128 26', 3.5) + '<circle cx="72" cy="26" r="5" fill="' + O + '"/><circle cx="128" cy="26" r="5" fill="' + O + '"/>' +
    '<ellipse cx="100" cy="112" rx="10" ry="46" fill="#7a5544"/>' + '<circle cx="100" cy="58" r="15" fill="#7a5544"/>' +
    E(94, 56, 3.5) + E(106, 56, 3.5) + L('M96 64 q4 3 8 0', 2.5);

  A.kien = L('M90 116 l-18 30 l-10 4 M98 120 l-2 34 l-8 6 M106 116 l18 30 l8 4 M92 104 l-24 -6 M108 104 l22 -10', 4) +
    '<ellipse cx="146" cy="106" rx="38" ry="30" fill="#b5513a"/><circle cx="136" cy="94" r="7" fill="#d9775f" stroke="none"/>' +
    '<ellipse cx="98" cy="108" rx="20" ry="16" fill="#b5513a"/>' +
    L('M46 76 C40 54 30 44 20 44 M60 72 C62 52 58 40 50 32', 3.5) + '<circle cx="20" cy="44" r="5" fill="' + O + '"/><circle cx="50" cy="32" r="5" fill="' + O + '"/>' +
    '<circle cx="56" cy="98" r="28" fill="#b5513a"/>' + '<circle cx="46" cy="92" r="9" fill="#fff" stroke-width="3"/><circle cx="66" cy="92" r="9" fill="#fff" stroke-width="3"/>' + E(47, 93, 4.5) + E(67, 93, 4.5) +
    B(40, 108, 6) + B(72, 108, 6) + L('M50 110 q6 5 12 0', 3) + SH(100, 168, 60);

  A.bo_rua = L('M50 92 l-20 -8 M46 120 l-24 2 M54 148 l-20 12 M150 92 l20 -8 M154 120 l24 2 M146 148 l20 12', 4.5) +
    L('M88 38 C82 24 74 20 66 22 M112 38 C118 24 126 20 134 22', 3.5) + '<circle cx="66" cy="22" r="5" fill="' + O + '"/><circle cx="134" cy="22" r="5" fill="' + O + '"/>' +
    '<circle cx="100" cy="58" r="28" fill="#3d3d48"/>' +
    '<circle cx="100" cy="116" r="58" fill="#ef4b4b"/>' + L('M100 60 V174', 4) +
    '<circle cx="72" cy="96" r="11" fill="' + O + '"/><circle cx="128" cy="96" r="11" fill="' + O + '"/><circle cx="66" cy="132" r="9" fill="' + O + '"/><circle cx="134" cy="132" r="9" fill="' + O + '"/><circle cx="84" cy="156" r="7" fill="' + O + '"/><circle cx="116" cy="156" r="7" fill="' + O + '"/>' +
    '<path d="M60 84 q10 -18 26 -22" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>' +
    '<circle cx="88" cy="48" r="8" fill="#fff" stroke="none"/><circle cx="112" cy="48" r="8" fill="#fff" stroke="none"/>' + E(89, 49, 4) + E(113, 49, 4);

  A.chuon_chuon = '<ellipse cx="82" cy="60" rx="13" ry="40" transform="rotate(-14 82 60)" fill="#d4f0fc"/><ellipse cx="82" cy="140" rx="13" ry="40" transform="rotate(14 82 140)" fill="#d4f0fc"/>' +
    '<ellipse cx="110" cy="64" rx="12" ry="36" transform="rotate(14 110 64)" fill="#d4f0fc"/><ellipse cx="110" cy="136" rx="12" ry="36" transform="rotate(-14 110 136)" fill="#d4f0fc"/>' +
    L('M80 34 v40 M80 126 v40 M112 40 v36 M112 124 v36', 2) .replace('fill="none"', 'fill="none" stroke="#9fd3ea"') +
    T('M104 100 L178 100', 10, '#4fa3e0') + L('M122 95 v10 M138 95 v10 M154 95 v10', 3) +
    '<ellipse cx="94" cy="100" rx="18" ry="13" fill="#4fa3e0"/>' +
    '<circle cx="62" cy="100" r="18" fill="#7cc4f0"/><circle cx="56" cy="88" r="10" fill="#2f7fbf"/><circle cx="56" cy="112" r="10" fill="#2f7fbf"/>' +
    '<circle cx="53" cy="85" r="3" fill="#fff" stroke="none"/><circle cx="53" cy="109" r="3" fill="#fff" stroke="none"/>' + L('M46 98 q-3 2 0 4', 3);

  A.chau_chau = L('M60 120 l-8 40 M84 124 l-4 38', 4.5) +
    L('M38 84 C34 50 50 30 70 20 M44 82 C44 54 62 38 84 32', 3.5) +
    '<ellipse cx="108" cy="114" rx="56" ry="22" fill="#8bd25a"/>' + L('M120 104 v20 M136 104 v20 M152 106 v16', 3) +
    '<path d="M98 110 L150 66 L164 76 L114 122 Z" fill="#6cc04a"/>' + L('M158 70 L180 150 l10 2', 4.5) +
    '<path d="M70 104 C90 90 130 90 150 100" fill="#b6e48f" stroke-width="3"/>' +
    '<ellipse cx="50" cy="104" rx="26" ry="22" transform="rotate(-20 50 104)" fill="#8bd25a"/>' + E(46, 98, 6) + B(48, 116, 6) + L('M28 112 q5 4 10 0', 3) + SH(110, 166, 70);

  A.sau = [[40, 130, 20], [68, 118, 22], [98, 128, 23], [128, 118, 23]].map(function(c, i){ return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="' + (i % 2 ? '#6cc04a' : '#8bd25a') + '"/>' + L('M' + (c[0] - 6) + ' ' + (c[1] + c[2]) + ' v8 M' + (c[0] + 6) + ' ' + (c[1] + c[2]) + ' v8', 3.5); }).join('') +
    L('M150 76 l-6 -18 M168 76 l6 -18', 3.5) + '<circle cx="144" cy="56" r="5" fill="#ef5350"/><circle cx="174" cy="56" r="5" fill="#ef5350"/>' +
    '<circle cx="160" cy="100" r="28" fill="#8bd25a"/>' + F(160, 96, 11, { r: 5.5 }) + SH(100, 162, 76) +
    '<path d="M24 150 C60 160 140 160 184 146" fill="none" stroke="#a0673f" stroke-width="6"/>';

  A.dom_dom = '<circle cx="132" cy="124" r="52" fill="#fff6a8" opacity=".7" stroke="none"/><circle cx="132" cy="124" r="36" fill="#fff07a" opacity=".7" stroke="none"/>' +
    '<ellipse cx="90" cy="70" rx="16" ry="34" transform="rotate(-40 90 70)" fill="#e6f6ff"/><ellipse cx="114" cy="66" rx="16" ry="34" transform="rotate(30 114 66)" fill="#e6f6ff"/>' +
    '<ellipse cx="132" cy="124" rx="28" ry="22" transform="rotate(30 132 124)" fill="#ffe14d"/>' + L('M118 128 l14 -16 M128 138 l14 -16', 3) +
    '<ellipse cx="96" cy="98" rx="24" ry="20" transform="rotate(30 96 98)" fill="#5b5f8a"/>' +
    L('M58 62 C50 46 44 40 34 40 M70 56 C70 40 66 30 58 24', 3.5) + '<circle cx="34" cy="40" r="5" fill="' + O + '"/><circle cx="58" cy="24" r="5" fill="' + O + '"/>' +
    '<circle cx="66" cy="76" r="22" fill="#5b5f8a"/>' + '<circle cx="58" cy="72" r="7" fill="#fff" stroke="none"/><circle cx="74" cy="72" r="7" fill="#fff" stroke="none"/>' + E(59, 73, 3.5) + E(75, 73, 3.5) +
    L('M62 84 q4 3 8 0', 2.5) + l.star(160, 54, 9, 4, '#ffd23f') + l.star(170, 170, 7, 3, '#ffd23f');
})();
/* Rau củ, quả, cây và hoa */
(function(){
  var A = THA.A, l = THA.lib, E = l.E, B = l.B, L = l.L, T = l.T, SH = l.SH, leaf = l.leaf, petals = l.petals, star = l.star, O = l.O;
  var G = '#6cc04a', GD = '#3f9b3a';
  function hl(d){ return '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="6" opacity=".75"/>'; }
  function stem(d){ return T(d, 7, GD); }
  function bloom(x, y, r, c, cc){ return petals(x, y, 5, n(r * .58), n(r * .48), n(r * .52), c) + '<circle cx="' + x + '" cy="' + y + '" r="' + n(r * .3) + '" fill="' + (cc || '#ffd23f') + '" stroke-width="3"/>'; }
  var n = l.n;

  /* ---------- rau củ ---------- */
  A.ca_rot = '<g transform="rotate(28 100 110)">' +
    '<path d="M98 56 C88 36 90 18 98 12 C104 26 104 42 102 56 Z M94 58 C76 44 66 30 70 20 C82 26 92 40 98 56 Z M106 58 C116 40 128 32 136 32 C132 44 120 54 106 60 Z" fill="' + G + '"/>' +
    '<path d="M70 70 C70 54 130 54 130 70 C130 112 112 160 100 190 C88 160 70 112 70 70 Z" fill="#ff8a3d"/>' +
    L('M78 90 h12 M112 110 h-12 M84 132 h10 M110 150 h-8', 3.5) + hl('M80 72 C80 100 86 120 90 134') + '</g>';

  A.bap_cai = SH(100, 182, 60) + '<circle cx="100" cy="112" r="68" fill="#8fd16a"/>' +
    '<path d="M100 44 C58 44 30 82 38 122 C44 152 76 178 100 180 C86 160 70 132 72 104 C74 76 86 58 100 44 Z" fill="#b8e29a"/>' +
    '<path d="M100 44 C142 44 170 82 162 122 C156 152 124 178 100 180 C114 160 130 132 128 104 C126 76 114 58 100 44 Z" fill="#a6db84"/>' +
    '<circle cx="100" cy="104" r="34" fill="#d4f0bc"/>' +
    L('M100 72 q-10 30 0 64 M58 96 q16 10 18 34 M142 96 q-16 10 -18 34 M86 88 q14 -8 28 0', 3);

  A.ca_chua = SH(100, 182, 58) + '<ellipse cx="100" cy="118" rx="66" ry="58" fill="#ef4b4b"/>' +
    hl('M56 96 C62 80 74 72 86 70') + star(100, 64, 30, 12, G) + T('M100 56 C100 46 104 40 110 36', 5, GD);

  A.bi_do = SH(100, 182, 70) + T('M100 66 C100 52 108 44 118 40', 8, '#8a5a3b') +
    '<ellipse cx="62" cy="120" rx="38" ry="50" fill="#ff8f1f"/><ellipse cx="138" cy="120" rx="38" ry="50" fill="#ff8f1f"/>' +
    '<ellipse cx="100" cy="120" rx="40" ry="56" fill="#ffa53d"/>' + hl('M80 84 C74 96 72 110 74 126') +
    leaf(108, 62, -20, 42, G) + L('M90 60 c-14 -6 -18 6 -10 10 c6 2 8 -6 2 -6', 3);

  A.dua_chuot = '<g transform="rotate(-30 90 110)"><rect x="18" y="84" width="150" height="50" rx="25" fill="#4caf50"/>' +
    L('M40 100 h30 M84 96 h40 M50 118 h40 M104 120 h40', 3).replace('fill="none"', 'fill="none" stroke="#a5d98a"') +
    '<circle cx="34" cy="109" r="4" fill="#2e7d32" stroke="none"/><circle cx="74" cy="110" r="3" fill="#2e7d32" stroke="none"/><circle cx="130" cy="108" r="3" fill="#2e7d32" stroke="none"/></g>' +
    '<circle cx="146" cy="146" r="34" fill="#4caf50"/><circle cx="146" cy="146" r="27" fill="#d4f2b8" stroke="none"/><circle cx="146" cy="146" r="13" fill="#b5e08a" stroke="none"/>' +
    [0, 60, 120, 180, 240, 300].map(function(a){ var r = a * Math.PI / 180; return '<ellipse cx="' + n(146 + Math.cos(r) * 9) + '" cy="' + n(146 + Math.sin(r) * 9) + '" rx="2" ry="3.5" fill="#fff" stroke="none" transform="rotate(' + (a + 90) + ' ' + n(146 + Math.cos(r) * 9) + ' ' + n(146 + Math.sin(r) * 9) + ')"/>'; }).join('');

  A.khoai_tay = SH(100, 176, 70) +
    '<path d="M40 112 C36 70 84 50 124 60 C164 70 176 110 160 136 C144 164 100 170 72 160 C52 152 42 136 40 112 Z" fill="#d9a066"/>' +
    '<path d="M60 76 C80 62 110 60 130 66" fill="none" stroke="#f0c896" stroke-width="7"/>' +
    ['74,100', '112,88', '138,118', '96,134', '62,130'].map(function(p){ p = p.split(','); return '<path d="M' + (p[0] - 5) + ' ' + p[1] + ' q5 -5 10 0" fill="none" stroke="#8a5a3b" stroke-width="3.5"/>'; }).join('');

  var kern = ''; for (var yy = 54; yy < 160; yy += 13) for (var xx = 80; xx <= 120; xx += 13) kern += '<circle cx="' + xx + '" cy="' + yy + '" r="5.5" fill="#ffe680" stroke="none"/>';
  A.bap_ngo = '<ellipse cx="100" cy="102" rx="32" ry="66" fill="#ffd23f"/>' + kern +
    L('M70 80 h60 M68 104 h64 M70 128 h60 M86 40 v124 M114 40 v124', 2.5).replace('fill="none"', 'fill="none" stroke="#e8a800"') +
    '<ellipse cx="100" cy="102" rx="32" ry="66" fill="none"/>' +
    '<path d="M100 186 C58 172 46 120 56 70 C70 110 82 146 104 160 Z" fill="' + G + '"/><path d="M100 186 C142 172 154 120 144 70 C130 110 118 146 96 160 Z" fill="#8fd16a"/>' +
    T('M100 186 v8', 6, GD);

  A.sup_lo = '<path d="M84 120 L76 182 C76 188 124 188 124 182 L116 120 Z" fill="#a6db84"/>' + L('M100 130 v40 M90 140 l10 12 M110 140 l-10 12', 3) +
    [[64, 96, 28], [136, 96, 28], [100, 70, 32], [76, 58, 22], [124, 58, 22], [100, 112, 26], [72, 126, 18], [128, 126, 18]].map(function(c){ return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#4caf50"/>'; }).join('') +
    '<circle cx="90" cy="66" r="5" fill="#7fcf6a" stroke="none"/><circle cx="66" cy="92" r="5" fill="#7fcf6a" stroke="none"/><circle cx="120" cy="96" r="5" fill="#7fcf6a" stroke="none"/><circle cx="112" cy="54" r="4" fill="#7fcf6a" stroke="none"/>';

  A.su_hao = T('M74 76 C62 58 58 48 60 40 M100 66 V36 M126 76 C138 58 142 48 140 40', 6, '#8fd16a') +
    leaf(60, 42, -120, 30, G) + leaf(100, 38, -90, 30, G) + leaf(140, 42, -60, 30, G) +
    '<circle cx="100" cy="120" r="56" fill="#b6e48f"/>' + L('M76 86 l-10 -14 M124 86 l10 -14 M58 122 l-14 -4 M142 122 l14 -4', 4) + T('M100 176 v12', 5, '#8fd16a') +
    hl('M66 108 C70 92 80 82 92 78');

  /* ---------- quả ---------- */
  A.tao = SH(100, 182, 56) + T('M100 66 C100 50 104 40 110 32', 6, '#8a5a3b') + leaf(108, 46, -30, 40, G) +
    '<path d="M100 66 C80 48 36 54 38 106 C40 150 76 182 100 168 C124 182 160 150 162 106 C164 54 120 48 100 66 Z" fill="#ef4b4b"/>' +
    hl('M58 92 C60 80 68 72 78 70');

  A.chuoi = '<path d="M34 64 C40 150 120 178 170 126 C140 146 74 132 56 60 Z" fill="#ffd84d"/>' +
    '<path d="M44 52 C62 132 140 152 176 98 C146 126 82 112 66 46 Z" fill="#ffe680"/>' +
    '<path d="M44 52 L56 34 L70 42 L66 46 Z" fill="#8fbf4a"/><path d="M34 64 L38 52 L56 60 Z" fill="#8fbf4a"/>' +
    '<circle cx="172" cy="124" r="4" fill="#6b4a3a"/><circle cx="176" cy="98" r="4" fill="#6b4a3a"/>' +
    L('M70 88 C84 116 112 126 140 122', 3).replace('fill="none"', 'fill="none" stroke="#e6b800"');

  A.cam = SH(100, 182, 56) + '<circle cx="100" cy="114" r="64" fill="#ff9f1c"/>' +
    '<circle cx="74" cy="132" r="2.5" fill="#e07b00" stroke="none"/><circle cx="128" cy="96" r="2.5" fill="#e07b00" stroke="none"/><circle cx="120" cy="148" r="2.5" fill="#e07b00" stroke="none"/><circle cx="140" cy="126" r="2.5" fill="#e07b00" stroke="none"/>' +
    hl('M60 98 C64 84 74 74 86 70') + T('M100 52 v-10', 5, '#8a5a3b') + leaf(102, 46, -28, 44, G) + '<circle cx="100" cy="52" r="5" fill="' + GD + '"/>';

  A.dua_hau = '<path d="M20 84 A80 80 0 0 0 180 84 Z" fill="#4caf50"/><path d="M30 84 A70 70 0 0 0 170 84 Z" fill="#d4f2b8" stroke="none"/><path d="M38 84 A62 62 0 0 0 162 84 Z" fill="#ff5a6a" stroke="none"/>' +
    '<path d="M20 84 A80 80 0 0 0 180 84 Z" fill="none"/>' +
    ['70,104', '100,100', '130,104', '84,128', '116,128', '100,148', '56,96', '144,96'].map(function(p){ p = p.split(','); return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="3.5" ry="6" fill="' + O + '" stroke="none"/>'; }).join('') +
    L('M40 160 q10 6 20 0 M140 160 q10 6 20 0', 0).replace('<path', '<path opacity="0"');

  var gr = [[76, 76], [100, 72], [124, 76], [88, 98], [112, 98], [64, 98], [136, 98], [76, 120], [100, 120], [124, 120], [88, 142], [112, 142], [100, 162]];
  A.nho = T('M100 60 C100 44 106 34 116 28', 6, '#8a5a3b') + leaf(108, 44, -10, 46, G) +
    gr.map(function(g){ return '<circle cx="' + g[0] + '" cy="' + g[1] + '" r="15" fill="#8e5bc8"/><circle cx="' + (g[0] - 5) + '" cy="' + (g[1] - 5) + '" r="4" fill="#c7a6ef" stroke="none"/>'; }).join('');

  /* đoạn thẳng cắt gọn trong hình elip */
  function inE(x1, y1, x2, y2, cx, cy, rx, ry){
    var dx = x2 - x1, dy = y2 - y1, ax = (x1 - cx) / rx, ay = (y1 - cy) / ry, bx = dx / rx, by = dy / ry;
    var a = bx * bx + by * by, b = 2 * (ax * bx + ay * by), c = ax * ax + ay * ay - 1, d = b * b - 4 * a * c;
    if (d <= 0) return '';
    var t1 = Math.max(0, (-b - Math.sqrt(d)) / (2 * a)), t2 = Math.min(1, (-b + Math.sqrt(d)) / (2 * a));
    if (t2 <= t1) return '';
    return 'M' + n(x1 + dx * t1) + ' ' + n(y1 + dy * t1) + 'L' + n(x1 + dx * t2) + ' ' + n(y1 + dy * t2);
  }
  THA.lib.inE = inE;
  var pine = ''; for (var i = -5; i <= 5; i++) { pine += inE(40 + i * 22, 60, 160 + i * 22, 200, 100, 128, 43, 55) + inE(160 - i * 22, 60, 40 - i * 22, 200, 100, 128, 43, 55); }
  A.dua = '<path d="M100 76 C86 54 80 34 84 20 C94 34 98 52 100 70 Z M100 76 C112 52 120 34 118 18 C108 32 102 52 100 70 Z M98 78 C74 66 62 50 60 36 C76 44 90 58 100 72 Z M102 78 C126 66 138 52 140 38 C124 46 110 58 100 72 Z" fill="' + G + '"/>' +
    '<ellipse cx="100" cy="128" rx="46" ry="58" fill="#ffc93c"/>' +
    '<path d="' + pine + '" fill="none" stroke="#d9901a" stroke-width="3"/>' +
    '<ellipse cx="100" cy="128" rx="46" ry="58" fill="none"/>' + SH(100, 190, 50);

  A.xoai = SH(100, 182, 60) + T('M118 50 C120 40 126 34 134 32', 5, '#8a5a3b') + leaf(128, 40, -10, 44, G) +
    '<path d="M118 50 C160 56 176 118 148 156 C122 190 56 180 40 140 C26 104 50 70 80 78 C96 82 102 52 118 50 Z" fill="#ffc23d"/>' +
    '<path d="M150 70 C168 96 170 130 152 154 C140 170 120 176 102 176 C140 160 158 120 150 70 Z" fill="#ff9f1c" stroke="none" opacity=".7"/>' +
    '<path d="M118 50 C160 56 176 118 148 156 C122 190 56 180 40 140 C26 104 50 70 80 78 C96 82 102 52 118 50 Z" fill="none"/>' + hl('M60 110 C62 100 70 92 78 90');

  function scale(x, y, a){ return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')"><path d="M0 0 C6 -10 4 -20 -2 -26 C-6 -16 -8 -8 0 0 Z" fill="#8fd16a" stroke-width="3"/></g>'; }
  A.thanh_long = '<ellipse cx="80" cy="104" rx="52" ry="64" transform="rotate(-18 80 104)" fill="#ef4f94"/>' +
    scale(56, 64, -50) + scale(46, 112, -80) + scale(70, 148, -120) + scale(100, 58, -10) + scale(80, 96, -40) + scale(110, 126, 20) + scale(84, 40, -20) +
    '<ellipse cx="140" cy="140" rx="40" ry="44" fill="#ef4f94"/><ellipse cx="140" cy="140" rx="33" ry="37" fill="#fff" stroke="none"/>' +
    [[128, 124], [148, 120], [136, 140], [154, 146], [126, 156], [144, 162], [158, 130], [120, 138]].map(function(p){ return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.4" fill="' + O + '" stroke="none"/>'; }).join('');

  A.dau_tay = SH(100, 184, 50) +
    '<path d="M100 178 C60 160 38 120 44 90 C50 64 80 60 100 68 C120 60 150 64 156 90 C162 120 140 160 100 178 Z" fill="#ef3b4f"/>' +
    [[72, 96], [100, 92], [128, 96], [84, 120], [116, 120], [100, 146], [66, 124], [134, 124], [90, 160], [112, 160]].map(function(p){ return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="2.5" ry="4" fill="#ffe14d" stroke="none"/>'; }).join('') +
    star(100, 68, 32, 13, G) + T('M100 60 v-16', 5, GD);

  /* ---------- cây và hoa ---------- */
  A.hoa_hong = stem('M100 190 C96 160 104 130 100 96') + leaf(98, 150, 200, 40, G) + leaf(102, 130, -20, 38, G) +
    '<circle cx="100" cy="74" r="40" fill="#ef4b6b"/>' +
    '<path d="M60 74 C64 112 136 112 140 74 C122 92 78 92 60 74 Z" fill="#d6304f"/>' +
    L('M100 50 C120 50 122 74 104 76 C90 78 86 60 100 60 M80 60 C76 74 84 88 100 88 C118 88 126 74 120 58', 3.5);

  A.huong_duong = stem('M100 190 C100 160 98 140 100 110') + leaf(100, 160, 205, 46, G) + leaf(100, 146, -25, 44, G) +
    petals(100, 74, 14, 40, 10, 21, '#ffd23f') + '<circle cx="100" cy="74" r="28" fill="#8a5a3b"/>' +
    [[90, 66], [104, 62], [112, 76], [96, 82], [86, 78], [108, 88]].map(function(p){ return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#5b3a26" stroke="none"/>'; }).join('');

  function lp(a, c){ return '<path d="M100 132 C82 112 82 72 100 44 C118 72 118 112 100 132 Z" fill="' + c + '" transform="rotate(' + a + ' 100 132)"/>'; }
  A.hoa_sen = '<ellipse cx="100" cy="150" rx="78" ry="20" fill="' + G + '"/><path d="M100 150 L150 140" fill="none" stroke-width="3"/>' +
    lp(-72, '#fbc4d8') + lp(72, '#fbc4d8') + lp(-38, '#f78fb3') + lp(38, '#f78fb3') + lp(0, '#f06aa0') +
    '<path d="M28 178 q12 -7 24 0 M148 178 q12 -7 24 0" fill="none" stroke="#4fa3e0"/>';

  A.hoa_cuc = stem('M100 190 C100 160 102 140 100 116') + leaf(100, 166, 205, 40, G) + leaf(101, 150, -25, 40, G) +
    petals(100, 76, 20, 30, 7, 22, '#ffb627') + petals(100, 76, 16, 20, 6, 16, '#ffd23f', 11) + '<circle cx="100" cy="76" r="13" fill="#ff9f1c"/>';

  A.hoa_dao = T('M20 170 C60 150 90 120 120 70 M84 132 C110 130 140 120 170 100 M108 92 C100 70 104 50 90 30', 9, '#7a4b35') +
    bloom(122, 64, 34, '#f8a5c2', '#ef4b6b') + bloom(66, 140, 32, '#f8a5c2', '#ef4b6b') + bloom(158, 106, 30, '#fbc4d8', '#ef4b6b') + bloom(92, 32, 26, '#fbc4d8', '#ef4b6b') +
    '<ellipse cx="40" cy="158" rx="7" ry="9" fill="#f78fb3"/><ellipse cx="120" cy="120" rx="6" ry="8" fill="#f78fb3"/>' + leaf(98, 104, 160, 22, G);

  A.hoa_mai = T('M20 170 C60 150 90 120 120 70 M84 132 C110 130 140 120 170 100 M108 92 C100 70 104 50 90 30', 9, '#7a4b35') +
    bloom(122, 64, 34, '#ffd23f', '#ff9f1c') + bloom(66, 140, 32, '#ffd23f', '#ff9f1c') + bloom(158, 106, 30, '#ffe066', '#ff9f1c') + bloom(92, 32, 26, '#ffe066', '#ff9f1c') +
    '<ellipse cx="40" cy="158" rx="7" ry="9" fill="#ffc21a"/><ellipse cx="120" cy="120" rx="6" ry="8" fill="#ffc21a"/>' + leaf(98, 104, 160, 22, G);

  A.cay_xanh = SH(100, 188, 60) + '<path d="M88 186 L92 120 L108 120 L112 186 Z" fill="#a0673f"/>' + L('M100 148 l-14 -14 M100 140 l12 -10', 4) +
    [[64, 98, 34], [136, 98, 34], [100, 62, 42], [82, 120, 28], [118, 120, 28]].map(function(c){ return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#5cb85c"/>'; }).join('') +
    '<circle cx="100" cy="96" r="38" fill="#5cb85c" stroke="none"/><circle cx="84" cy="56" r="8" fill="#8fd16a" stroke="none"/><circle cx="60" cy="94" r="6" fill="#8fd16a" stroke="none"/><circle cx="130" cy="88" r="6" fill="#8fd16a" stroke="none"/>';

  A.xuong_rong = '<path d="M60 150 H140 L130 190 H70 Z" fill="#e07a4f"/><rect x="54" y="140" width="92" height="16" rx="5" fill="#f08f63"/>' +
    '<path d="M66 108 C50 108 46 98 46 78 C46 70 60 70 60 78 V94 H80" fill="#6cc04a"/><path d="M134 92 C150 92 154 82 154 64 C154 56 140 56 140 64 V80 H120" fill="#6cc04a"/>' +
    '<path d="M80 140 V60 C80 36 120 36 120 60 V140 Z" fill="#6cc04a"/>' + L('M100 50 V136', 3).replace('fill="none"', 'fill="none" stroke="#3f9b3a"') +
    L('M88 70 l-6 -3 M88 96 l-6 -3 M112 82 l6 -3 M112 112 l6 -3 M88 122 l-6 -3', 3) +
    bloom(100, 38, 20, '#ff8fb1', '#ffd23f');

  A.cay_dua = '<path d="M20 186 C60 160 140 160 180 186 Z" fill="#ffe0a3"/>' +
    '<path d="M90 176 C96 140 104 100 116 64 L126 66 C116 104 108 142 104 176 Z" fill="#b07a4a"/>' + L('M98 150 h10 M101 126 h10 M106 102 h10 M111 80 h10', 3) +
    '<path d="M120 62 C96 40 62 42 40 62 C66 56 90 60 116 70 Z M122 62 C140 34 172 34 186 50 C160 46 142 56 126 70 Z M120 64 C90 64 66 80 58 104 C80 84 100 74 120 72 Z M124 64 C150 66 172 84 176 108 C160 88 142 76 124 72 Z M120 60 C116 38 124 22 140 16 C134 32 130 46 126 64 Z" fill="#4caf50"/>' +
    '<circle cx="112" cy="76" r="10" fill="#8a5a3b"/><circle cx="130" cy="78" r="10" fill="#8a5a3b"/>';

  A.cay_quat = '<path d="M60 146 H140 L130 190 H70 Z" fill="#e53935"/><rect x="54" y="136" width="92" height="16" rx="5" fill="#ffd23f"/>' + L('M88 166 h24', 4).replace('fill="none"', 'fill="none" stroke="#ffd23f"') +
    T('M100 136 V110', 8, '#7a4b35') +
    '<path d="M100 22 C140 22 168 52 166 86 C164 116 136 128 100 128 C64 128 36 116 34 86 C32 52 60 22 100 22 Z" fill="#4caf50"/>' +
    [[70, 60], [100, 46], [130, 62], [56, 92], [86, 82], [116, 88], [146, 96], [76, 110], [104, 112], [132, 112], [100, 74]].map(function(p){ return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="#ff9f1c" stroke-width="3"/>'; }).join('') +
    '<rect x="44" y="70" width="12" height="18" rx="2" fill="#e53935" stroke-width="3"/><rect x="140" y="58" width="12" height="18" rx="2" fill="#e53935" stroke-width="3"/>';
})();
/* Phương tiện giao thông, thiên nhiên, đồ dùng gia đình */
(function(){
  var A = THA.A, l = THA.lib, E = l.E, B = l.B, L = l.L, F = l.F, T = l.T, W = l.W, SH = l.SH, n = l.n, star = l.star, O = l.O;
  var SKY = '#bfe6f7';
  function cloud(x, y, s, c){ s = s || 1; return '<path d="M' + n(x - 30 * s) + ' ' + n(y + 12 * s) + ' a' + n(14 * s) + ' ' + n(14 * s) + ' 0 0 1 ' + n(4 * s) + ' ' + n(-26 * s) + ' a' + n(20 * s) + ' ' + n(20 * s) + ' 0 0 1 ' + n(36 * s) + ' ' + n(-8 * s) + ' a' + n(16 * s) + ' ' + n(16 * s) + ' 0 0 1 ' + n(26 * s) + ' ' + n(14 * s) + ' a' + n(12 * s) + ' ' + n(12 * s) + ' 0 0 1 ' + n(-2 * s) + ' ' + n(20 * s) + ' Z" fill="' + (c || '#fff') + '"/>'; }
  l.cloud = cloud;
  function spokes(x, y, r){ var s = ''; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; s += 'M' + x + ' ' + y + 'L' + n(x + Math.cos(a) * r) + ' ' + n(y + Math.sin(a) * r); } return '<path d="' + s + '" fill="none" stroke-width="2.5"/>'; }

  /* ---------- giao thông ---------- */
  A.o_to = SH(100, 160, 84) +
    '<path d="M22 138 V112 C22 102 30 98 40 97 L62 94 L80 66 C84 60 90 58 98 58 H132 C140 58 146 62 150 68 L166 94 C178 96 184 104 184 114 V138 Z" fill="#ef5350"/>' +
    '<path d="M86 70 H112 V94 H72 Z" fill="' + SKY + '" stroke-width="3.5"/><path d="M120 70 H134 C138 70 141 72 143 76 L153 94 H120 Z" fill="' + SKY + '" stroke-width="3.5"/>' +
    L('M116 98 V132 M100 108 h8', 3) + '<rect x="170" y="104" width="12" height="9" rx="3" fill="#ffd23f" stroke-width="3"/><rect x="22" y="106" width="9" height="9" rx="2" fill="#ff9f1c" stroke-width="3"/>' +
    W(60, 140, 20) + W(146, 140, 20);

  A.xe_may = SH(100, 172, 80) +
    '<path d="M36 150 C30 116 68 102 104 112 L116 150 Z" fill="#4ab1bb"/>' +
    '<path d="M46 108 C58 94 94 96 100 108 Z" fill="#8a5a3b"/>' +
    T('M132 150 L144 74', 12, '#4ab1bb') + L('M130 72 h28', 5) + '<circle cx="152" cy="92" r="8" fill="#ffd23f" stroke-width="3"/>' +
    '<rect x="96" y="140" width="40" height="12" rx="4" fill="#2f8d97"/>' +
    '<path d="M128 152 C128 128 176 128 176 152 Z" fill="#4ab1bb"/>' +
    W(52, 154, 20) + W(152, 154, 20);

  A.xe_dap = '<circle cx="52" cy="138" r="32" fill="none" stroke-width="7"/><circle cx="150" cy="138" r="32" fill="none" stroke-width="7"/>' + spokes(52, 138, 30) + spokes(150, 138, 30) +
    T('M52 138 L86 92 L134 92 L150 138 M86 92 L100 138 L134 92 M100 138 L52 138', 6, '#ef5350') +
    T('M134 92 L128 68 L146 64', 5, '#5b5f8a') + '<path d="M70 82 C76 72 98 72 102 80 Z" fill="#3d3d48"/>' + T('M86 92 L84 82', 5, '#5b5f8a') +
    '<circle cx="100" cy="138" r="8" fill="#ffd23f"/>';

  A.xe_buyt = SH(100, 170, 90) +
    '<rect x="14" y="62" width="172" height="90" rx="16" fill="#ffc93c"/>' +
    [24, 62, 100].map(function(x){ return '<rect x="' + x + '" y="74" width="30" height="30" rx="5" fill="' + SKY + '" stroke-width="3.5"/>'; }).join('') +
    '<rect x="140" y="74" width="34" height="62" rx="5" fill="' + SKY + '" stroke-width="3.5"/>' + L('M157 74 v62', 3) +
    '<rect x="14" y="114" width="126" height="10" fill="#ef5350" stroke="none"/>' + '<rect x="14" y="62" width="172" height="90" rx="16" fill="none"/>' +
    '<rect x="176" y="120" width="10" height="12" rx="2" fill="#fff6a8" stroke-width="3"/>' +
    W(50, 154, 18) + W(146, 154, 18);

  A.tau_hoa = '<circle cx="54" cy="34" r="10" fill="#e8eef2"/><circle cx="72" cy="22" r="13" fill="#e8eef2"/><circle cx="96" cy="16" r="9" fill="#e8eef2"/>' +
    L('M8 168 H192', 5) + L('M18 176 h12 M50 176 h12 M82 176 h12 M114 176 h12 M146 176 h12 M178 176 h10', 4) +
    '<rect x="44" y="50" width="20" height="30" rx="3" fill="#5b5f8a"/>' +
    '<path d="M20 146 V84 C20 78 24 76 30 76 H96 V146 Z" fill="#4fa3e0"/><rect x="96" y="54" width="54" height="92" rx="6" fill="#ef5350"/>' +
    '<rect x="88" y="44" width="70" height="14" rx="5" fill="#b8323a"/>' + '<rect x="108" y="68" width="30" height="28" rx="4" fill="' + SKY + '" stroke-width="3.5"/>' +
    '<path d="M150 112 L180 112 L186 146 H150 Z" fill="#ffc93c"/>' + '<circle cx="20" cy="100" r="7" fill="#ffd23f" stroke-width="3"/>' +
    W(46, 150, 16) + W(82, 150, 16) + W(126, 146, 22) + W(170, 154, 12);

  A.may_bay = cloud(46, 156, 1, '#eef8fd') + cloud(160, 44, .8, '#eef8fd') +
    '<path d="M86 96 L56 52 L74 50 L118 94 Z" fill="#2f8d97"/>' +
    '<path d="M28 90 C28 74 150 70 172 84 C186 92 186 106 172 112 C150 120 40 118 30 108 Z" fill="#fff"/>' +
    '<path d="M28 92 L16 58 L34 58 L52 86 Z" fill="#ef5350"/>' +
    '<path d="M172 84 C186 92 186 106 172 112 C176 104 176 92 172 84 Z" fill="' + SKY + '"/>' +
    [70, 92, 114, 136].map(function(x){ return '<circle cx="' + x + '" cy="94" r="6" fill="' + SKY + '" stroke-width="3"/>'; }).join('') +
    '<path d="M88 104 L120 152 L138 152 L120 104 Z" fill="#4ab1bb"/>' + L('M36 112 H160', 0).replace('fill="none"', 'fill="none" stroke="#ef5350" stroke-width="5"');

  A.thuyen_buom = '<path d="M14 168 q15 -9 30 0 t30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke="#4fa3e0" stroke-width="5"/>' +
    T('M100 140 V24', 5, '#8a5a3b') + '<path d="M100 26 L124 32 L100 40 Z" fill="#ef5350" stroke-width="3"/>' +
    '<path d="M106 44 C140 70 154 104 160 128 H106 Z" fill="#fff"/><path d="M94 52 C70 76 52 104 46 128 H94 Z" fill="#ffd23f"/>' +
    L('M106 80 h22 M106 104 h36', 3) +
    '<path d="M24 136 H176 L156 166 H44 Z" fill="#ef5350"/>' + '<path d="M34 146 H166" fill="none" stroke="#fff" stroke-width="5"/>';

  A.truc_thang = L('M30 40 H170', 7) + '<rect x="94" y="34" width="12" height="18" rx="3" fill="#5b5f8a"/>' +
    T('M120 100 L182 84', 12, '#ff9f1c') + '<circle cx="182" cy="84" r="14" fill="none" stroke-width="5"/><circle cx="182" cy="84" r="4" fill="' + O + '"/>' +
    '<ellipse cx="96" cy="100" rx="56" ry="44" fill="#ff9f1c"/>' +
    '<path d="M54 86 C58 66 80 58 96 58 V100 H52 Z" fill="' + SKY + '" stroke-width="3.5"/>' +
    L('M70 144 V160 M120 144 V160 M44 160 H150 C158 160 160 152 156 148', 5) + SH(100, 176, 60);

  A.xe_cuu_hoa = SH(100, 168, 90) +
    '<path d="M12 146 V92 C12 86 16 82 22 82 H120 V146 Z" fill="#e53935"/>' +
    '<path d="M120 146 V70 H160 C168 70 172 74 176 82 L188 112 V146 Z" fill="#e53935"/>' +
    '<path d="M128 80 H156 L170 110 H128 Z" fill="' + SKY + '" stroke-width="3.5"/>' +
    '<rect x="134" y="54" width="18" height="16" rx="4" fill="#4fa3e0"/>' +
    '<path d="M16 70 L118 52 M20 80 L120 62" fill="none" stroke-width="5"/>' + L('M34 66 l2 10 M54 62 l2 10 M74 59 l2 10 M94 55 l2 10', 4) +
    '<rect x="12" y="112" width="176" height="10" fill="#fff" stroke="none"/>' + '<rect x="24" y="92" width="80" height="14" rx="4" fill="#bdbdbd" stroke-width="3"/>' +
    W(46, 148, 18) + W(150, 148, 18);

  A.den_giao_thong = T('M100 178 V150', 10, '#5b5f8a') + '<rect x="66" y="16" width="68" height="138" rx="18" fill="#3d3d48"/>' +
    '<circle cx="100" cy="46" r="17" fill="#ef4b4b" stroke-width="3"/><circle cx="100" cy="85" r="17" fill="#ffd23f" stroke-width="3"/><circle cx="100" cy="124" r="17" fill="#5cc85c" stroke-width="3"/>' +
    '<rect x="70" y="174" width="60" height="12" rx="5" fill="#5b5f8a"/>';

  /* ---------- thiên nhiên ---------- */
  var ray = ''; for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; ray += 'M' + n(100 + Math.cos(a) * 58) + ' ' + n(100 + Math.sin(a) * 58) + 'L' + n(100 + Math.cos(a) * 82) + ' ' + n(100 + Math.sin(a) * 82); }
  A.mat_troi = '<path d="' + ray + '" fill="none" stroke="#ffb627" stroke-width="10"/>' + '<circle cx="100" cy="100" r="48" fill="#ffd23f"/>' + F(100, 96, 17, { r: 6.5 });

  A.may_mua = [[62, 140], [92, 160], [122, 140], [150, 162], [78, 180], [136, 184]].map(function(p){ return '<path d="M' + p[0] + ' ' + (p[1] - 14) + ' C' + (p[0] + 9) + ' ' + p[1] + ' ' + (p[0] + 7) + ' ' + (p[1] + 8) + ' ' + p[0] + ' ' + (p[1] + 8) + ' C' + (p[0] - 7) + ' ' + (p[1] + 8) + ' ' + (p[0] - 9) + ' ' + p[1] + ' ' + p[0] + ' ' + (p[1] - 14) + ' Z" fill="#4fa3e0" stroke-width="3"/>'; }).join('') +
    cloud(104, 86, 2.1, '#dfeaf2') + F(104, 82, 16);

  A.cau_vong = ['#ef4b4b', '#ff9f1c', '#ffd23f', '#6cc04a', '#4fa3e0', '#8e5bc8'].map(function(c, i){ var r = 82 - i * 11; return '<path d="M' + (100 - r) + ' 150 A' + r + ' ' + r + ' 0 0 1 ' + (100 + r) + ' 150" fill="none" stroke="' + c + '" stroke-width="11" stroke-linecap="butt"/>'; }).join('') +
    '<path d="M12 150 A88 88 0 0 1 188 150 M34 150 A66 66 0 0 1 166 150" fill="none" stroke-width="3" opacity="0"/>' +
    cloud(44, 150, 1.05) + cloud(160, 150, 1.05);

  A.giot_nuoc = '<path d="M100 24 C120 60 152 92 152 128 C152 160 128 182 100 182 C72 182 48 160 48 128 C48 92 80 60 100 24 Z" fill="#5ab4ec"/>' +
    '<path d="M70 120 C70 104 78 92 86 84" fill="none" stroke="#fff" stroke-width="7" opacity=".8"/>' + F(100, 132, 18, { r: 6.5 });

  /* ---------- đồ dùng gia đình ---------- */
  A.cai_bat = SH(100, 172, 60) + T('M128 38 L70 104 M146 44 L84 108', 5, '#c48a4e') +
    '<path d="M40 106 C40 76 160 76 160 106 Z" fill="#fff" />' + L('M66 96 q4 -6 8 0 M96 90 q4 -6 8 0 M126 96 q4 -6 8 0', 3) +
    '<path d="M28 104 H172 C170 140 140 160 100 160 C60 160 30 140 28 104 Z" fill="#4fa3e0"/>' +
    '<path d="M44 124 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#fff" stroke-width="4"/>' + '<rect x="74" y="158" width="52" height="12" rx="4" fill="#4fa3e0"/>';

  A.cai_coc = SH(96, 176, 54) + '<path d="M142 84 C170 84 170 132 142 132" fill="none" stroke-width="18"/><path d="M142 84 C170 84 170 132 142 132" fill="none" stroke="#ff8fb1" stroke-width="10"/>' +
    '<path d="M46 62 H146 V150 C146 164 136 172 122 172 H70 C56 172 46 164 46 150 Z" fill="#ff8fb1"/>' +
    '<ellipse cx="96" cy="62" rx="50" ry="10" fill="#c97a4f"/>' + '<circle cx="96" cy="116" r="18" fill="#fff" stroke-width="3"/>' + '<path d="M88 116 l6 6 l10 -12" fill="none" stroke="#ff8fb1" stroke-width="4"/>' +
    L('M78 44 q-6 -10 0 -18 M100 40 q-6 -10 0 -20 M122 44 q-6 -10 0 -18', 3.5).replace('fill="none"', 'fill="none" stroke="#9aa5ad"');

  A.am_nuoc = SH(100, 178, 64) + '<path d="M146 92 C178 90 176 140 150 146" fill="none" stroke-width="16"/><path d="M146 92 C178 90 176 140 150 146" fill="none" stroke="#4ab1bb" stroke-width="8"/>' +
    '<path d="M54 116 L24 84 L18 92 L44 132 Z" fill="#4ab1bb"/>' +
    '<path d="M44 120 C44 82 156 82 156 120 C156 152 136 172 100 172 C64 172 44 152 44 120 Z" fill="#4ab1bb"/>' +
    '<path d="M66 86 C70 66 130 66 134 86 Z" fill="#2f8d97"/><circle cx="100" cy="62" r="9" fill="#ffd23f"/>' +
    '<path d="M54 122 H146" fill="none" stroke="#fff" stroke-width="5"/>' + l.petals(100, 144, 5, 8, 6, 7, '#fff') + '<circle cx="100" cy="144" r="4" fill="#ffd23f" stroke="none"/>';

  A.cai_noi = SH(100, 176, 70) + '<path d="M40 100 H20 M160 100 H180" fill="none" stroke-width="16"/><path d="M40 100 H22 M160 100 H178" fill="none" stroke="#9aa5ad" stroke-width="8"/>' +
    '<path d="M38 88 H162 V150 C162 164 152 172 138 172 H62 C48 172 38 164 38 150 Z" fill="#ef5350"/>' +
    '<path d="M30 88 C30 60 170 60 170 88 Z" fill="#ef5350"/>' + '<rect x="84" y="50" width="32" height="14" rx="6" fill="#3d3d48"/>' +
    '<path d="M48 120 H152" fill="none" stroke="#fff" stroke-width="5"/>' + '<path d="M50 70 q20 -8 40 -8" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>';

  A.cai_ghe = SH(100, 186, 60) +
    '<rect x="62" y="22" width="76" height="80" rx="12" fill="#c48a4e"/><rect x="74" y="36" width="52" height="16" rx="5" fill="#e3b072" stroke-width="3"/>' +
    T('M66 116 V184 M134 116 V184', 9, '#a0673f') + T('M70 160 H130', 6, '#a0673f') +
    '<rect x="48" y="102" width="104" height="20" rx="7" fill="#e3b072"/>';

  A.cai_giuong = SH(100, 176, 86) +
    '<rect x="14" y="56" width="20" height="116" rx="8" fill="#a0673f"/><rect x="166" y="96" width="20" height="76" rx="8" fill="#a0673f"/>' +
    '<rect x="30" y="110" width="140" height="34" rx="6" fill="#fff"/>' +
    '<rect x="38" y="90" width="44" height="26" rx="12" fill="#fff"/>' +
    '<path d="M76 104 H170 V144 H70 C70 128 72 112 76 104 Z" fill="#4ab1bb"/>' + l.star(108, 124, 8, 3.5, '#ffd23f') + l.star(140, 120, 6, 2.6, '#ffd23f') +
    '<rect x="30" y="144" width="140" height="14" rx="4" fill="#c48a4e"/>';

  A.quat_dien = '<rect x="58" y="174" width="84" height="14" rx="7" fill="#4ab1bb"/>' + T('M100 176 V124', 9, '#9aa5ad') +
    '<circle cx="100" cy="76" r="56" fill="#eef8fd"/>' +
    l.petals(100, 76, 3, 24, 16, 26, '#4ab1bb', 20) + '<circle cx="100" cy="76" r="11" fill="#2f8d97"/>' +
    '<circle cx="100" cy="76" r="56" fill="none" stroke-width="5"/>' + L('M100 20 V132 M44 76 H156 M60 36 L140 116 M140 36 L60 116', 1.5).replace('fill="none"', 'fill="none" opacity=".45"');

  A.dong_ho = '<path d="M50 50 C40 30 62 18 74 32 Z M150 50 C160 30 138 18 126 32 Z" fill="#ffd23f"/>' + L('M64 160 L52 180 M136 160 L148 180', 6) +
    '<circle cx="100" cy="104" r="66" fill="#ef5350"/><circle cx="100" cy="104" r="52" fill="#fff"/>' +
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function(i){ var a = i * Math.PI / 6, r1 = i % 3 ? 44 : 40; return '<path d="M' + n(100 + Math.cos(a) * r1) + ' ' + n(104 + Math.sin(a) * r1) + 'L' + n(100 + Math.cos(a) * 47) + ' ' + n(104 + Math.sin(a) * 47) + '" fill="none" stroke-width="' + (i % 3 ? 2.5 : 4) + '"/>'; }).join('') +
    L('M100 104 V72 M100 104 L124 116', 5) + '<circle cx="100" cy="104" r="5" fill="' + O + '"/>';

  A.tivi = L('M78 30 L100 50 L124 24', 4) + '<rect x="18" y="50" width="164" height="110" rx="14" fill="#5b5f8a"/>' +
    '<rect x="30" y="62" width="118" height="86" rx="8" fill="' + SKY + '"/>' + '<path d="M30 130 C60 112 90 136 148 116 V148 H30 Z" fill="#8fd16a" stroke="none"/>' + '<circle cx="124" cy="84" r="10" fill="#ffd23f" stroke="none"/>' +
    '<rect x="30" y="62" width="118" height="86" rx="8" fill="none" stroke-width="3.5"/>' +
    '<circle cx="165" cy="80" r="6" fill="#ffd23f" stroke-width="3"/><circle cx="165" cy="100" r="6" fill="#ef5350" stroke-width="3"/>' +
    '<rect x="50" y="160" width="16" height="16" rx="3" fill="#3d3d48"/><rect x="134" y="160" width="16" height="16" rx="3" fill="#3d3d48"/>';
})();
/* Người: gia đình, nghề nghiệp. Bộ phận cơ thể, đồ vệ sinh cá nhân */
(function(){
  var A = THA.A, l = THA.lib, E = l.E, B = l.B, L = l.L, F = l.F, T = l.T, SH = l.SH, n = l.n, star = l.star, O = l.O;
  var SK = '#ffd9b8', HR = '#4a3026', GR = '#c9ccd1';
  /* chân dung nửa người: o = { shirt, hair, back (tóc sau), top (mũ, đồ trên đầu), body (thêm trên áo), face } */
  function P(o){
    return (o.back || '') +
      '<path d="M44 200 C44 152 68 136 100 136 C132 136 156 152 156 200 Z" fill="' + o.shirt + '"/>' + (o.body || '') +
      '<rect x="90" y="118" width="20" height="22" rx="6" fill="' + SK + '"/>' + (o.collar || '') +
      '<circle cx="60" cy="96" r="9" fill="' + SK + '"/><circle cx="140" cy="96" r="9" fill="' + SK + '"/>' +
      '<circle cx="100" cy="92" r="40" fill="' + SK + '"/>' + (o.hair || '') +
      (o.face || (E(85, 96, 5) + E(115, 96, 5) + B(76, 108, 7) + B(124, 108, 7) + L('M93 110 q7 7 14 0', 3.5))) + (o.top || ''); }
  var hairShort = '<path d="M60 92 C54 54 80 46 100 46 C126 46 148 56 140 92 C136 76 122 66 100 66 C84 66 68 74 60 92 Z" fill="' + HR + '"/>';
  var hairLongBack = '<path d="M56 94 C48 52 78 42 100 42 C126 42 154 54 146 98 L152 152 C130 160 70 160 48 152 Z" fill="' + HR + '"/>';
  var fringe = '<path d="M60 90 C58 58 84 50 104 52 C94 62 80 74 60 90 Z M104 52 C128 52 144 66 140 90 C128 76 116 64 104 52 Z" fill="' + HR + '"/>';
  var glasses = '<circle cx="85" cy="96" r="11" fill="none" stroke-width="3"/><circle cx="115" cy="96" r="11" fill="none" stroke-width="3"/>' + L('M96 96 h8', 3);

  A.bo = P({ shirt: '#4fa3e0', hair: hairShort, collar: '<path d="M86 136 L100 150 L114 136" fill="#fff" stroke-width="3"/>' });
  A.me = P({ shirt: '#ff8fb1', back: hairLongBack, hair: fringe, collar: '<path d="M84 138 C90 150 110 150 116 138" fill="none" stroke-width="3"/>' + '<circle cx="134" cy="72" r="7" fill="#ffd23f" stroke-width="3"/>' });
  A.ong = P({ shirt: '#a0673f', hair: '<path d="M60 102 C56 82 62 68 72 62 M140 102 C144 82 138 68 128 62" fill="none" stroke="' + GR + '" stroke-width="12"/><path d="M80 60 q20 -8 40 0" fill="none" stroke="' + GR + '" stroke-width="5"/>',
    face: E(85, 96, 4.5) + E(115, 96, 4.5) + glasses + B(74, 110, 7) + B(126, 110, 7) + '<path d="M84 114 C92 108 98 110 100 113 C102 110 108 108 116 114 C108 120 92 120 84 114 Z" fill="#fff" stroke-width="3"/>' + L('M80 84 l10 -3 M120 84 l-10 -3', 3),
    collar: '<path d="M88 136 V200 M112 136 V200" fill="none" stroke-width="3"/><circle cx="100" cy="160" r="3" fill="' + O + '"/><circle cx="100" cy="178" r="3" fill="' + O + '"/>' });
  A.ba = P({ shirt: '#9b7ede', back: '<circle cx="100" cy="46" r="17" fill="' + GR + '"/>', hair: '<path d="M60 92 C56 58 80 50 100 50 C122 50 146 58 140 92 C130 74 118 66 100 66 C82 66 70 74 60 92 Z" fill="' + GR + '"/>',
    face: E(85, 98, 4.5) + E(115, 98, 4.5) + glasses.replace(/cy="96"/g, 'cy="98"').replace('M96 96', 'M96 98') + B(74, 112, 7) + B(126, 112, 7) + L('M92 114 q8 7 16 0', 3.5),
    collar: '<path d="M100 140 C104 160 118 168 130 170" fill="none" stroke-width="3"/>' });
  A.em_be = '<path d="M50 200 C50 160 72 148 100 148 C128 148 150 160 150 200 Z" fill="#ffe066"/>' +
    '<path d="M76 150 C78 170 122 170 124 150 Z" fill="#fff" stroke-width="3"/>' +
    '<circle cx="54" cy="102" r="10" fill="' + SK + '"/><circle cx="146" cy="102" r="10" fill="' + SK + '"/><circle cx="100" cy="96" r="50" fill="' + SK + '"/>' +
    '<path d="M100 46 C96 34 108 28 112 36 C114 42 106 44 104 40" fill="none" stroke="' + HR + '" stroke-width="5"/>' +
    E(82, 100, 6) + E(118, 100, 6) + B(70, 116, 9) + B(130, 116, 9) + '<circle cx="100" cy="122" r="9" fill="#4fa3e0"/><ellipse cx="100" cy="122" rx="15" ry="6" fill="#8fd0f5" stroke-width="3"/>';

  /* nghề nghiệp */
  A.bac_si = P({ shirt: '#fff', hair: hairShort,
    body: '<path d="M86 138 L100 168 L114 138 Z" fill="#7cc4f0" stroke-width="3"/><path d="M80 138 L100 176 M120 138 L100 176" fill="none" stroke-width="3"/>' +
      '<path d="M84 140 C70 160 76 182 92 180" fill="none" stroke="#5b5f8a" stroke-width="5"/><circle cx="94" cy="180" r="7" fill="#9aa5ad" stroke-width="3"/>' +
      '<rect x="120" y="164" width="22" height="22" rx="3" fill="#fff" stroke-width="3"/><path d="M131 168 v14 M124 175 h14" fill="none" stroke="#ef4b4b" stroke-width="4"/>',
    top: '<path d="M64 62 C64 34 136 34 136 62 Z" fill="#fff"/><path d="M95 44 h10 M100 39 v10" fill="none" stroke="#ef4b4b" stroke-width="4"/>' });
  A.giao_vien = P({ shirt: '#4ab1bb', back: hairLongBack, hair: fringe, face: E(85, 96, 4.5) + E(115, 96, 4.5) + glasses + B(74, 110, 7) + B(126, 110, 7) + L('M93 112 q7 7 14 0', 3.5),
    body: '<path d="M60 170 L100 160 L140 170 L140 200 L100 192 L60 200 Z" fill="#ffd23f"/><path d="M100 160 V192" fill="none" stroke-width="3"/>' + L('M70 176 l22 -5 M110 171 l22 5 M70 186 l22 -5 M110 181 l22 5', 2.5) });
  A.dau_bep = P({ shirt: '#fff', hair: hairShort,
    body: '<path d="M90 140 L100 156 L110 140" fill="#ef5350" stroke-width="3"/><circle cx="112" cy="168" r="3.5" fill="' + O + '"/><circle cx="88" cy="168" r="3.5" fill="' + O + '"/><circle cx="112" cy="186" r="3.5" fill="' + O + '"/><circle cx="88" cy="186" r="3.5" fill="' + O + '"/>',
    top: '<path d="M68 62 C50 60 48 30 70 30 C72 12 98 8 104 22 C114 8 142 16 134 34 C154 34 154 62 132 62 Z" fill="#fff"/><rect x="66" y="54" width="68" height="16" rx="4" fill="#fff"/>' });
  A.linh_cuu_hoa = P({ shirt: '#3d4a5c', hair: '',
    body: '<path d="M44 176 H156" fill="none" stroke="#ffd23f" stroke-width="8"/><path d="M44 186 H156" fill="none" stroke="#bdbdbd" stroke-width="4" opacity="0"/>',
    top: '<path d="M54 80 C54 36 146 36 146 80 Z" fill="#e53935"/><path d="M44 80 H156" fill="none" stroke-width="16"/><path d="M46 80 H154" fill="none" stroke="#e53935" stroke-width="8"/>' +
      '<path d="M88 46 H112 V62 C112 70 100 74 100 74 C100 74 88 70 88 62 Z" fill="#ffd23f" stroke-width="3"/>' });
  A.nong_dan = P({ shirt: '#5aa9e6', hair: '',
    body: '<path d="M60 200 C70 172 80 160 84 150 M140 200 C130 172 120 160 116 150" fill="none" stroke="#8a5a3b" stroke-width="4" opacity="0"/>' +
      T('M126 200 L150 140', 5, '#c9a227') + '<path d="M150 140 C140 120 146 106 150 98 M150 140 C160 122 166 112 172 108 M150 140 C150 124 158 110 160 100" fill="none" stroke="#e8b923" stroke-width="5"/>',
    top: '<path d="M100 20 L172 74 C150 82 50 82 28 74 Z" fill="#f2d48a"/>' + L('M100 22 L70 78 M100 22 L130 78 M100 22 L100 80 M100 22 L48 76 M100 22 L152 76', 2.5) });
  A.tho_xay = P({ shirt: '#4fa3e0', hair: '',
    body: '<path d="M62 146 C74 140 82 138 88 138 V200 H58 Z M138 146 C126 140 118 138 112 138 V200 H142 Z" fill="#ff8a1f"/>' + '<path d="M58 176 H88 M112 176 H142" fill="none" stroke="#fff176" stroke-width="7"/>',
    top: '<path d="M58 76 C58 36 142 36 142 76 Z" fill="#ffd23f"/><path d="M48 76 H152" fill="none" stroke-width="14"/><path d="M50 76 H150" fill="none" stroke="#ffd23f" stroke-width="6"/><path d="M100 40 V72" fill="none" stroke-width="3"/>' });
  A.bo_doi = P({ shirt: '#6b8e3a', hair: '',
    collar: '<path d="M84 136 L100 152 L116 136" fill="#7fa64a" stroke-width="3"/><rect x="118" y="160" width="20" height="16" rx="3" fill="#7fa64a" stroke-width="3"/><rect x="62" y="160" width="20" height="16" rx="3" fill="#7fa64a" stroke-width="3"/>',
    top: '<ellipse cx="100" cy="74" rx="56" ry="12" fill="#5d7d30"/><path d="M58 74 C58 30 142 30 142 74 Z" fill="#6b8e3a"/><circle cx="100" cy="54" r="11" fill="#e53935" stroke-width="3"/>' + star(100, 54, 7, 3, '#ffd23f').replace('/>', ' stroke="none"/>') });
  A.cong_an = P({ shirt: '#7d9a4a', hair: hairShort,
    collar: '<path d="M84 136 L100 152 L116 136" fill="#9fbd6a" stroke-width="3"/><rect x="58" y="146" width="22" height="8" rx="2" fill="#e53935" stroke-width="2.5"/><rect x="120" y="146" width="22" height="8" rx="2" fill="#e53935" stroke-width="2.5"/>',
    top: '<path d="M56 62 C52 34 148 34 144 62 Z" fill="#7d9a4a"/><rect x="58" y="58" width="84" height="12" rx="3" fill="#e53935"/><path d="M58 70 C70 82 130 82 142 70 Z" fill="#3d3d48"/><circle cx="100" cy="50" r="9" fill="#ffd23f" stroke-width="3"/>' + star(100, 50, 5.5, 2.4, '#e53935').replace('/>', ' stroke="none"/>') });

  /* ---------- cơ thể ---------- */
  var bg = '<circle cx="100" cy="100" r="84" fill="#fff1e6" stroke="none"/>';
  A.mat = bg + '<path d="M28 100 C56 56 144 56 172 100 C144 144 56 144 28 100 Z" fill="#fff"/>' +
    '<circle cx="100" cy="100" r="30" fill="#8a5a3b"/><circle cx="100" cy="100" r="14" fill="' + O + '"/><circle cx="110" cy="90" r="7" fill="#fff" stroke="none"/>' +
    '<path d="M28 100 C56 56 144 56 172 100 C144 144 56 144 28 100 Z" fill="none" stroke-width="5"/>' + L('M50 74 l-8 -12 M74 62 l-4 -14 M100 58 v-14 M126 62 l4 -14 M150 74 l8 -12', 4) +
    '<path d="M44 46 C76 24 124 24 156 46" fill="none" stroke="#4a3026" stroke-width="9"/>';
  A.mui = bg + '<path d="M96 40 C98 70 92 100 74 124 C66 136 74 150 88 146 C92 156 108 156 112 146 C126 150 134 136 126 124 C112 106 106 80 104 40" fill="' + SK + '"/>' +
    '<ellipse cx="88" cy="138" rx="6" ry="4" fill="#c97a6a" stroke="none"/><ellipse cx="112" cy="138" rx="6" ry="4" fill="#c97a6a" stroke="none"/>' + '<path d="M84 110 q-6 10 -2 18" fill="none" stroke="#fff" stroke-width="4" opacity=".8"/>';
  A.tai = bg + '<path d="M70 66 C74 30 140 26 146 76 C150 108 126 116 118 136 C112 156 96 172 78 160 C64 150 74 132 82 122 C68 108 66 88 70 66 Z" fill="' + SK + '"/>' +
    '<path d="M86 76 C92 50 130 54 128 82 C126 100 108 100 104 116 C100 128 92 134 88 128" fill="none" stroke="#c98a6a" stroke-width="5"/>' +
    '<path d="M102 84 C106 74 116 76 114 88" fill="none" stroke="#c98a6a" stroke-width="4"/>';
  A.mieng = bg + '<path d="M36 96 C60 74 82 80 100 88 C118 80 140 74 164 96 C150 136 120 152 100 152 C80 152 50 136 36 96 Z" fill="#ef5a6f"/>' +
    '<path d="M50 98 C80 104 120 104 150 98 C140 124 122 136 100 136 C78 136 60 124 50 98 Z" fill="#7a2a33"/>' +
    '<path d="M54 99 C80 104 120 104 146 99 L142 112 C120 116 80 116 58 112 Z" fill="#fff" stroke-width="3"/>' +
    '<path d="M80 136 C88 122 112 122 120 136 C112 140 88 140 80 136 Z" fill="#ff8fa3" stroke="none"/>';
  A.ban_tay = bg + '<path d="M70 184 L66 132 C56 116 40 100 42 92 C44 84 54 84 62 94 L70 104 L68 50 C68 40 82 40 82 50 L84 94 L86 38 C86 28 100 28 100 38 L102 92 L106 44 C106 34 120 34 120 44 L118 96 L124 62 C126 52 140 54 138 64 L132 124 C130 150 124 166 124 184 Z" fill="' + SK + '"/>' +
    L('M70 184 H124', 4) + L('M90 150 q12 6 24 -2', 3).replace('fill="none"', 'fill="none" stroke="#e0a98a"');
  A.ban_chan = bg + '<path d="M78 66 C98 58 130 64 132 96 C134 120 124 132 124 152 C124 176 104 186 88 180 C68 172 70 152 70 132 C70 112 62 72 78 66 Z" fill="' + SK + '"/>' +
    [[72, 48, 11], [92, 38, 10], [110, 38, 9], [126, 44, 8], [138, 56, 7]].map(function(t){ return '<ellipse cx="' + t[0] + '" cy="' + t[1] + '" rx="' + t[2] + '" ry="' + (t[2] + 3) + '" fill="' + SK + '"/>'; }).join('') +
    '<path d="M84 140 q10 8 22 2" fill="none" stroke="#e0a98a" stroke-width="3"/>';
  A.toc = '<path d="M44 108 C30 140 44 170 66 176 C60 150 62 120 60 104 Z M156 108 C170 140 156 170 134 176 C140 150 138 120 140 104 Z" fill="#6b3f2a"/>' +
    '<circle cx="54" cy="96" r="20" fill="#6b3f2a"/><circle cx="146" cy="96" r="20" fill="#6b3f2a"/>' +
    '<circle cx="100" cy="104" r="48" fill="' + SK + '"/>' +
    '<path d="M50 104 C46 54 80 40 100 40 C128 40 156 56 150 104 C140 80 122 70 100 70 C88 82 70 94 50 104 Z" fill="#6b3f2a"/>' +
    '<circle cx="58" cy="78" r="9" fill="#ff8fb1"/><circle cx="142" cy="78" r="9" fill="#ff8fb1"/>' + '<path d="M80 52 q20 -8 40 0" fill="none" stroke="#9b6a50" stroke-width="5"/>' +
    E(84, 112, 5) + E(116, 112, 5) + B(74, 126, 7) + B(126, 126, 7) + L('M93 128 q7 6 14 0', 3.5);
  A.rang = '<path d="M60 52 C80 40 92 52 100 52 C108 52 120 40 140 52 C162 66 156 100 146 120 C138 138 140 172 126 176 C112 180 112 140 100 140 C88 140 88 180 74 176 C60 172 62 138 54 120 C44 100 38 66 60 52 Z" fill="#fff"/>' +
    '<path d="M64 66 C70 60 78 58 84 60" fill="none" stroke="#bfe6f7" stroke-width="6"/>' + F(100, 96, 18) + star(160, 40, 12, 5, '#ffd23f') + star(40, 150, 8, 3.5, '#ffd23f');

  /* ---------- vệ sinh cá nhân ---------- */
  A.ban_chai = '<g transform="rotate(-35 100 100)"><rect x="20" y="92" width="120" height="20" rx="10" fill="#4ab1bb"/><rect x="132" y="96" width="50" height="12" rx="5" fill="#4ab1bb"/>' +
    '<rect x="136" y="70" width="44" height="26" rx="4" fill="#fff"/>' + L('M144 72 v22 M152 72 v22 M160 72 v22 M168 72 v22', 2.5).replace('fill="none"', 'fill="none" stroke="#9fd3ea"') +
    '<path d="M134 70 C140 52 166 62 160 46 C176 54 184 66 180 70 Z" fill="#7fd0f0"/><path d="M140 68 C146 58 160 64 160 54" fill="none" stroke="#fff" stroke-width="4"/>' +
    '<circle cx="40" cy="102" r="5" fill="#fff" stroke="none"/></g>';
  A.khan_mat = SH(100, 176, 70) + '<path d="M30 70 H170 V160 H30 Z" fill="#ff8fb1"/>' + '<path d="M30 70 H170 V96 H30 Z" fill="#ffb6c8"/>' +
    '<path d="M30 140 H170" fill="none" stroke="#fff" stroke-width="6"/><path d="M30 150 H170" fill="none" stroke="#fff" stroke-width="3"/>' +
    L('M36 160 v10 M50 160 v10 M64 160 v10 M78 160 v10 M92 160 v10 M106 160 v10 M120 160 v10 M134 160 v10 M148 160 v10 M162 160 v10', 3) + l.petals(100, 118, 5, 9, 7, 8, '#fff') + '<circle cx="100" cy="118" r="5" fill="#ffd23f" stroke="none"/>';
  var teeth = ''; for (var x = 40; x <= 160; x += 10) teeth += 'M' + x + ' 104 V146 ';
  A.cai_luoc = '<g transform="rotate(-12 100 110)"><path d="' + teeth + '" fill="none" stroke-width="7"/><path d="' + teeth + '" fill="none" stroke="#ffb627" stroke-width="3"/>' +
    '<path d="M30 106 C30 76 170 76 170 106 Z" fill="#ffb627"/>' + '<path d="M50 92 q50 -18 100 0" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/></g>';
  A.xa_phong = SH(100, 170, 60) + [[60, 50, 12], [80, 34, 9], [140, 46, 14], [158, 70, 8], [42, 80, 7]].map(function(c){ return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#e3f4fb" stroke-width="3"/>'; }).join('') +
    '<rect x="40" y="88" width="120" height="70" rx="26" fill="#a6e0d8"/>' + '<rect x="58" y="104" width="84" height="36" rx="16" fill="#c9eee8" stroke-width="3"/>' + '<path d="M54 100 q20 -10 40 -6" fill="none" stroke="#fff" stroke-width="5"/>';
})();
/* Trường lớp, đồ dùng học tập, Trung thu, Tết, quê hương, mùa hè, gia đình */
(function(){
  var A = THA.A, l = THA.lib, E = l.E, B = l.B, L = l.L, F = l.F, T = l.T, SH = l.SH, n = l.n, star = l.star, leaf = l.leaf, petals = l.petals, O = l.O;
  var SKY = '#bfe6f7', G = '#6cc04a';

  /* ---------- trường lớp ---------- */
  A.truong = '<path d="M14 186 H186" fill="none" stroke="#6cc04a" stroke-width="8"/>' +
    T('M100 64 V14', 4, '#9aa5ad') + '<path d="M100 16 H130 V34 H100 Z" fill="#e53935" stroke-width="3"/>' + star(112, 25, 5, 2.2, '#ffd23f').replace('/>', ' stroke="none"/>') +
    '<rect x="30" y="92" width="140" height="94" fill="#ffe7a3"/>' + '<path d="M20 96 L100 50 L180 96 Z" fill="#ef5350"/>' +
    '<circle cx="100" cy="78" r="12" fill="#fff" stroke-width="3"/>' + L('M100 78 V71 M100 78 L105 81', 2.5) +
    '<path d="M84 186 V146 C84 132 116 132 116 146 V186 Z" fill="#a0673f"/>' +
    [[42, 110], [130, 110], [42, 148], [130, 148]].map(function(p){ return '<rect x="' + p[0] + '" y="' + p[1] + '" width="28" height="24" rx="4" fill="' + SKY + '" stroke-width="3.5"/>' + L('M' + (p[0] + 14) + ' ' + p[1] + ' v24', 2.5); }).join('') +
    '<rect x="78" y="100" width="44" height="14" rx="3" fill="#4ab1bb" stroke-width="3"/>';
  A.cap_sach = SH(100, 186, 60) + '<path d="M76 46 C76 22 124 22 124 46" fill="none" stroke-width="14"/><path d="M76 46 C76 22 124 22 124 46" fill="none" stroke="#e5802f" stroke-width="6"/>' +
    '<rect x="44" y="44" width="112" height="136" rx="26" fill="#ff9f1c"/>' + '<path d="M44 92 C44 64 156 64 156 92 Z" fill="#ffb84d"/>' +
    '<rect x="66" y="112" width="68" height="50" rx="12" fill="#ffb84d"/>' + L('M66 128 H134', 3) + '<rect x="94" y="122" width="12" height="12" rx="3" fill="#ffd23f" stroke-width="3"/>' + star(126, 148, 7, 3, '#fff');
  A.but_chi = '<g transform="rotate(-40 100 100)"><rect x="40" y="82" width="110" height="36" fill="#ffd23f"/><path d="M40 94 H150 M40 106 H150" fill="none" stroke="#f5b400" stroke-width="3"/>' +
    '<rect x="40" y="82" width="110" height="36" fill="none"/>' + '<path d="M150 82 L186 100 L150 118 Z" fill="#ffe0b2"/><path d="M174 94 L186 100 L174 106 Z" fill="' + O + '"/>' +
    '<rect x="26" y="82" width="16" height="36" fill="#bdbdbd"/><path d="M8 82 H26 V118 H8 C2 118 2 82 8 82 Z" fill="#ff8fb1"/></g>';
  A.quyen_sach = SH(100, 172, 80) + '<path d="M100 56 C80 42 46 40 20 48 V160 C46 152 80 154 100 168 Z" fill="#fff"/><path d="M100 56 C120 42 154 40 180 48 V160 C154 152 120 154 100 168 Z" fill="#fff"/>' +
    '<path d="M100 168 C80 154 46 152 20 160 V168 C46 160 80 162 100 176 C120 162 154 160 180 168 V160 C154 152 120 154 100 168 Z" fill="#4ab1bb"/>' + L('M100 56 V168', 4) +
    '<circle cx="58" cy="84" r="14" fill="#ffd23f" stroke-width="3"/>' + L('M36 112 h44 M36 126 h44 M36 140 h30 M118 76 h44 M118 90 h44 M118 104 h44 M118 118 h44 M118 132 h30', 3).replace('fill="none"', 'fill="none" stroke="#9aa5ad"');
  function crayon(x, c, a){ return '<g transform="rotate(' + a + ' ' + x + ' 170)"><path d="M' + (x - 14) + ' 70 L' + x + ' 34 L' + (x + 14) + ' 70 Z" fill="' + c + '"/><rect x="' + (x - 14) + '" y="70" width="28" height="100" rx="3" fill="' + c + '"/><rect x="' + (x - 14) + '" y="88" width="28" height="64" fill="#fff" opacity=".85"/><path d="M' + (x - 8) + ' 110 h16 M' + (x - 8) + ' 122 h16" fill="none" stroke="' + c + '" stroke-width="4"/></g>'; }
  A.but_sap = crayon(60, '#ef5350', -14) + crayon(100, '#4fa3e0', 0) + crayon(140, '#6cc04a', 14);
  A.cai_keo = '<g transform="rotate(-20 100 100)"><path d="M92 112 L170 52 C176 48 182 56 176 60 L100 120 Z" fill="#cfd8dc"/><path d="M92 92 L176 140 C182 144 176 152 170 148 L100 108 Z" fill="#e3e9ec"/>' +
    '<circle cx="100" cy="102" r="5" fill="' + O + '"/>' +
    '<circle cx="60" cy="72" r="22" fill="none" stroke-width="16"/><circle cx="60" cy="72" r="22" fill="none" stroke="#ef5350" stroke-width="9"/>' +
    '<circle cx="58" cy="138" r="22" fill="none" stroke-width="16"/><circle cx="58" cy="138" r="22" fill="none" stroke="#ef5350" stroke-width="9"/>' +
    T('M78 84 L94 98 M76 126 L94 108', 9, '#ef5350') + '</g>';
  A.thuoc_ke = '<g transform="rotate(-30 100 100)"><rect x="10" y="78" width="180" height="44" rx="6" fill="#ffd23f"/>' +
    (function(){ var s = ''; for (var x = 24; x < 186; x += 12) s += 'M' + x + ' 78 v' + ((x - 24) % 36 ? 10 : 20); return L(s, 3); })() + '</g>';
  A.cuc_tay = SH(100, 160, 70) + '<path d="M40 70 H150 L170 100 V140 H60 L40 110 Z" fill="#ff8fb1"/><path d="M40 70 L60 100 H170 M60 100 V140" fill="none"/>' + '<path d="M40 70 L60 100 V140 L40 110 Z" fill="#4fa3e0"/>' +
    '<path d="M86 100 V140" fill="none" stroke-width="3"/>';
  A.cau_truot = '<path d="M10 182 H190" fill="none" stroke="' + G + '" stroke-width="8"/>' +
    T('M40 182 V70 M70 182 V70', 6, '#4fa3e0') + L('M40 100 H70 M40 126 H70 M40 152 H70', 5) +
    '<rect x="32" y="62" width="46" height="12" rx="4" fill="#ffd23f"/>' +
    '<path d="M70 66 C110 66 120 150 168 168 L176 178 L164 184 C112 168 98 84 70 82 Z" fill="#ef5350"/>' + '<path d="M80 74 C104 80 118 140 160 164" fill="none" stroke="#ff8a80" stroke-width="5"/>';
  A.xich_du = '<path d="M10 186 H190" fill="none" stroke="' + G + '" stroke-width="8"/>' +
    T('M30 184 L56 30 L82 184 M118 184 L144 30 L170 184', 6, '#ef5350') + T('M50 34 H150', 8, '#ffd23f') +
    L('M86 38 V140 M114 38 V140', 3) + '<rect x="76" y="138" width="48" height="12" rx="4" fill="#4fa3e0"/>';
  A.qua_bong = SH(100, 182, 56) + '<circle cx="100" cy="104" r="68" fill="#fff"/>' +
    '<path d="M100 36 A68 68 0 0 1 168 104 H100 Z" fill="#ef5350" stroke="none"/><path d="M100 172 A68 68 0 0 1 32 104 H100 Z" fill="#4fa3e0" stroke="none"/>' +
    '<path d="M100 36 A68 68 0 0 0 32 104 H100 Z" fill="#ffd23f" stroke="none"/>' +
    '<circle cx="100" cy="104" r="68" fill="none"/>' + L('M100 36 V172 M32 104 H168', 4) + '<circle cx="100" cy="104" r="14" fill="#fff"/>' + '<path d="M58 70 q12 -16 30 -20" fill="none" stroke="#fff" stroke-width="6" opacity=".8"/>';

  /* ---------- Trung thu ---------- */
  A.den_ong_sao = T('M150 194 L112 104', 6, '#a0673f') + star(92, 90, 70, 34, '#ef4b4b') + star(92, 90, 40, 20, '#ffd23f').replace('/>', ' stroke-width="3"/>') +
    '<path d="M60 150 l-6 20 M70 156 l-2 22 M80 158 l2 20" fill="none" stroke="#ffd23f" stroke-width="5"/>' + '<circle cx="92" cy="90" r="6" fill="#fff" stroke="none"/>';
  A.banh_trung_thu = SH(100, 176, 70) + petals(100, 108, 12, 56, 20, 18, '#e8a556') + '<circle cx="100" cy="108" r="58" fill="#e8a556" stroke="none"/>' +
    '<circle cx="100" cy="108" r="44" fill="#f2bf73"/>' + petals(100, 108, 8, 22, 8, 12, '#e8a556') + '<circle cx="100" cy="108" r="9" fill="#e8a556" stroke-width="3"/>';

  /* ---------- Tết ---------- */
  A.banh_chung = SH(100, 182, 76) + '<rect x="30" y="40" width="140" height="136" rx="8" fill="#5aa54a"/>' + '<rect x="40" y="50" width="120" height="116" rx="6" fill="#7cc65e" stroke-width="3"/>' +
    L('M58 50 V166 M142 50 V166', 3).replace('fill="none"', 'fill="none" stroke="#4c8f3d"') +
    '<path d="M30 92 H170 M30 124 H170 M78 40 V176 M122 40 V176" fill="none" stroke="#f2d48a" stroke-width="7"/>' + '<rect x="30" y="40" width="140" height="136" rx="8" fill="none"/>';
  A.li_xi = SH(100, 184, 54) + '<rect x="50" y="28" width="100" height="150" rx="10" fill="#e53935"/>' + '<path d="M50 38 C50 30 56 28 60 28 H140 C144 28 150 30 150 38 L100 78 Z" fill="#c62828"/>' +
    '<circle cx="100" cy="78" r="12" fill="#ffd23f"/>' + '<rect x="66" y="104" width="68" height="56" rx="6" fill="none" stroke="#ffd23f" stroke-width="4"/>' +
    petals(100, 132, 5, 9, 7, 9, '#ffd23f') + '<circle cx="100" cy="132" r="5" fill="#e53935" stroke="none"/>';
  A.den_long = L('M100 12 V32', 4) + '<rect x="78" y="30" width="44" height="14" rx="4" fill="#ffd23f"/>' +
    '<path d="M100 44 C40 44 30 80 30 104 C30 128 40 160 100 160 C160 160 170 128 170 104 C170 80 160 44 100 44 Z" fill="#e53935"/>' +
    '<path d="M100 44 C76 60 70 84 70 104 C70 124 76 148 100 160 M100 44 C124 60 130 84 130 104 C130 124 124 148 100 160" fill="none" stroke="#b71c1c" stroke-width="3"/>' +
    '<rect x="78" y="158" width="44" height="14" rx="4" fill="#ffd23f"/>' + '<path d="M90 172 V196 M100 172 V198 M110 172 V196" fill="none" stroke="#ffb627" stroke-width="5"/>' +
    '<path d="M48 84 C52 70 60 62 70 58" fill="none" stroke="#ff8a80" stroke-width="5"/>';
  function burst(x, y, r, c){ var s = ''; for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; s += 'M' + n(x + Math.cos(a) * r * .3) + ' ' + n(y + Math.sin(a) * r * .3) + 'L' + n(x + Math.cos(a) * r) + ' ' + n(y + Math.sin(a) * r); }
    return '<path d="' + s + '" fill="none" stroke="' + c + '" stroke-width="6"/>' + '<circle cx="' + x + '" cy="' + y + '" r="' + n(r * .16) + '" fill="' + c + '" stroke="none"/>'; }
  A.phao_hoa = '<rect x="0" y="0" width="200" height="200" rx="24" fill="#2b3a67" stroke="none"/>' + burst(70, 70, 46, '#ffd23f') + burst(140, 110, 40, '#ff6fa3') + burst(70, 150, 28, '#7fe0f0') +
    star(160, 40, 7, 3, '#fff').replace('/>', ' stroke="none"/>') + star(30, 120, 5, 2, '#fff').replace('/>', ' stroke="none"/>') + star(170, 176, 5, 2, '#fff').replace('/>', ' stroke="none"/>');
  A.mam_ngu_qua = '<path d="M30 132 H170 L150 166 H50 Z" fill="#c62828"/><rect x="74" y="164" width="52" height="16" rx="4" fill="#c62828"/>' +
    '<path d="M52 128 C52 104 92 96 100 120 Z" fill="#6cc04a"/>' + '<ellipse cx="74" cy="104" rx="16" ry="34" transform="rotate(-50 74 104)" fill="#ffd84d"/>' +
    '<circle cx="128" cy="104" r="22" fill="#ff9f1c"/>' + '<circle cx="100" cy="92" r="20" fill="#ef4b4b"/>' + '<circle cx="146" cy="122" r="12" fill="#8e5bc8"/><circle cx="132" cy="126" r="12" fill="#8e5bc8"/>' +
    '<path d="M86 122 C86 104 116 104 116 122 Z" fill="#b6e48f"/>' + leaf(100, 72, -70, 22, G) + '<rect x="30" y="122" width="140" height="12" rx="5" fill="#ffd23f"/>';
  A.ao_dai = L('M70 34 C70 20 100 14 100 30 L100 40', 4) + '<path d="M52 44 H148" fill="none" stroke="#a0673f" stroke-width="7"/>' +
    '<path d="M84 44 H116 L122 60 L150 72 L172 128 L156 134 L138 96 L130 120 L140 196 H60 L70 120 L62 96 L44 134 L28 128 L50 72 L78 60 Z" fill="#e53935"/>' +
    '<path d="M84 44 C88 56 112 56 116 44" fill="#ffd23f" stroke-width="3"/>' + '<path d="M100 54 C96 80 108 90 120 92" fill="none" stroke-width="3"/>' +
    petals(84, 140, 5, 8, 6, 7, '#ffd23f') + petals(116, 166, 5, 7, 5, 6, '#ffd23f') + '<path d="M100 120 V196" fill="none" stroke-width="3"/>';

  /* ---------- quê hương, mùa hè ---------- */
  A.la_co = T('M40 190 V20', 6, '#9aa5ad') + '<path d="M44 26 C80 18 110 34 176 26 V116 C110 124 80 108 44 116 Z" fill="#e53935"/>' +
    star(110, 71, 26, 10, '#ffd23f').replace('/>', ' stroke="none"/>') + '<circle cx="40" cy="18" r="6" fill="#ffd23f"/>';
  A.chua_mot_cot = '<ellipse cx="100" cy="168" rx="88" ry="20" fill="#8fd0f5"/>' + '<path d="M40 168 q10 -6 20 0 M130 172 q10 -6 20 0" fill="none" stroke="#fff" stroke-width="4"/>' +
    '<ellipse cx="44" cy="160" rx="16" ry="5" fill="' + G + '" stroke-width="3"/><ellipse cx="160" cy="164" rx="14" ry="5" fill="' + G + '" stroke-width="3"/>' + petals(150, 150, 5, 6, 4, 7, '#f78fb3') +
    '<rect x="90" y="110" width="20" height="58" rx="3" fill="#bdbdbd"/>' + L('M92 128 h16 M92 146 h16', 2.5) +
    '<path d="M60 112 H140 L130 100 H70 Z" fill="#a0673f"/>' + '<rect x="68" y="72" width="64" height="30" fill="#c0392b"/>' + L('M84 72 V102 M100 72 V102 M116 72 V102', 3) +
    '<path d="M38 74 C56 70 70 50 100 38 C130 50 144 70 162 74 C150 60 146 58 150 50 C136 56 120 48 100 30 C80 48 64 56 50 50 C54 58 50 60 38 74 Z" fill="#5d4a7a"/>' +
    '<circle cx="100" cy="28" r="6" fill="#ffd23f"/>';
  A.non_la = SH(100, 160, 80) + '<path d="M100 30 L182 140 C150 156 50 156 18 140 Z" fill="#f2d48a"/>' +
    L('M100 32 L60 150 M100 32 L80 152 M100 32 L100 154 M100 32 L120 152 M100 32 L140 150 M100 32 L36 144 M100 32 L164 144', 2.5).replace('fill="none"', 'fill="none" stroke="#c9a227"') +
    '<path d="M60 118 C80 128 120 128 140 118" fill="none" stroke="#ef5350" stroke-width="6"/>' + '<path d="M18 140 C50 156 150 156 182 140" fill="none"/>';
  A.dieu = '<path d="M100 18 L160 78 L100 150 L40 78 Z" fill="#ffd23f"/>' + '<path d="M100 18 L100 150 M40 78 H160" fill="none" stroke-width="3"/>' +
    '<path d="M100 18 L160 78 L100 78 Z M100 78 L40 78 L100 150 Z" fill="#ef5350" stroke-width="3"/>' +
    '<path d="M100 150 C110 170 90 176 100 196" fill="none" stroke-width="3"/>' + '<path d="M96 162 l-10 -4 l2 10 Z M102 180 l10 -4 l-2 10 Z" fill="#4fa3e0" stroke-width="2.5"/>';
  A.que_kem = T('M100 196 V140', 10, '#e8b97a') +
    '<path d="M60 70 C60 40 140 40 140 70 V140 C140 148 134 152 126 152 H74 C66 152 60 148 60 140 Z" fill="#ff8fb1"/>' +
    '<path d="M60 70 C60 40 140 40 140 70 V90 C126 100 116 84 104 94 C92 104 82 88 72 96 C66 100 60 96 60 92 Z" fill="#7a4b35"/>' +
    '<rect x="70" y="60" width="6" height="12" rx="3" fill="#ffd23f" stroke="none" transform="rotate(30 73 66)"/><rect x="104" y="54" width="6" height="12" rx="3" fill="#4fd1c5" stroke="none" transform="rotate(-30 107 60)"/><rect x="122" y="72" width="6" height="12" rx="3" fill="#fff" stroke="none" transform="rotate(20 125 78)"/>' +
    '<path d="M76 104 V136" fill="none" stroke="#fff" stroke-width="6" opacity=".7"/>';
  A.bai_bien = '<rect x="0" y="0" width="200" height="200" rx="24" fill="#d9f1fb" stroke="none"/>' + '<circle cx="160" cy="40" r="20" fill="#ffd23f"/>' +
    '<path d="M0 120 C40 110 80 130 120 116 C150 106 180 118 200 112 V200 H0 Z" fill="#4fa3e0" stroke="none"/>' + '<path d="M0 150 C50 136 100 160 200 140 V200 H0 Z" fill="#ffe0a3" stroke="none"/>' +
    T('M72 180 L92 70', 4, '#8a5a3b') + '<path d="M30 84 C40 46 140 44 152 92 C136 80 118 80 108 90 C96 76 78 74 64 84 C52 74 40 76 30 84 Z" fill="#ef5350"/>' + '<path d="M64 84 C70 62 82 52 92 48 C100 58 106 74 108 90" fill="#fff" stroke-width="3"/>' +
    '<path d="M120 172 l10 -14 l10 14 Z" fill="#ffd23f" stroke-width="3"/>' + star(150, 176, 9, 4, '#ff8a3d').replace('/>', ' stroke-width="3"/>');
  A.bong_bay = L('M70 112 C74 140 92 160 100 196 M130 104 C126 140 110 160 100 196 M100 120 V196', 3) +
    '<ellipse cx="70" cy="74" rx="32" ry="38" fill="#ef5350"/><ellipse cx="130" cy="66" rx="32" ry="38" fill="#4fa3e0"/><ellipse cx="100" cy="92" rx="30" ry="36" fill="#ffd23f"/>' +
    '<path d="M66 112 l4 -6 l4 6 Z M126 104 l4 -6 l4 6 Z M96 128 l4 -6 l4 6 Z" fill="' + O + '" stroke-width="2"/>' +
    '<path d="M54 60 q4 -14 14 -18 M114 52 q4 -14 14 -18 M86 78 q4 -14 14 -18" fill="none" stroke="#fff" stroke-width="5" opacity=".8"/>';

  /* ---------- gia đình ---------- */
  A.ngoi_nha = '<path d="M14 186 H186" fill="none" stroke="' + G + '" stroke-width="8"/>' + '<rect x="128" y="40" width="20" height="40" fill="#a0673f"/>' +
    '<rect x="40" y="96" width="120" height="90" fill="#fff3d6"/>' + '<path d="M24 102 L100 40 L176 102 Z" fill="#ef5350"/>' +
    '<path d="M84 186 V140 C84 132 116 132 116 140 V186 Z" fill="#4ab1bb"/><circle cx="108" cy="162" r="3" fill="' + O + '"/>' +
    '<rect x="52" y="118" width="24" height="24" rx="3" fill="' + SKY + '" stroke-width="3.5"/><rect x="124" y="118" width="24" height="24" rx="3" fill="' + SKY + '" stroke-width="3.5"/>' + L('M64 118 v24 M52 130 h24 M136 118 v24 M124 130 h24', 2.5) +
    '<circle cx="100" cy="80" r="10" fill="' + SKY + '" stroke-width="3"/>' + l.petals(40, 180, 5, 6, 5, 6, '#ff8fb1') + l.petals(166, 180, 5, 6, 5, 6, '#ffd23f');
  A.bo_hoa = '<path d="M60 112 L140 112 L112 186 H88 Z" fill="#ffd1dc"/>' + L('M76 124 l20 50 M124 124 l-20 50', 3).replace('fill="none"', 'fill="none" stroke="#f48fb1"') +
    leaf(70, 104, 200, 30, G) + leaf(130, 104, -20, 30, G) +
    petals(70, 76, 5, 13, 11, 12, '#ef4b6b') + '<circle cx="70" cy="76" r="7" fill="#ffd23f" stroke-width="3"/>' +
    petals(130, 76, 5, 13, 11, 12, '#ff9f1c') + '<circle cx="130" cy="76" r="7" fill="#ffd23f" stroke-width="3"/>' +
    petals(100, 52, 5, 14, 12, 13, '#b47ede') + '<circle cx="100" cy="52" r="7" fill="#ffd23f" stroke-width="3"/>' +
    petals(100, 96, 5, 12, 10, 11, '#ff8fb1') + '<circle cx="100" cy="96" r="6" fill="#ffd23f" stroke-width="3"/>' +
    '<path d="M86 150 C70 160 70 172 84 168 M114 150 C130 160 130 172 116 168" fill="none" stroke="#ef5350" stroke-width="5"/><circle cx="100" cy="150" r="7" fill="#ef5350"/>';
  A.tam_thiep = SH(100, 182, 70) + '<path d="M100 40 L30 60 V172 L100 152 Z" fill="#ffe0b2"/><path d="M100 40 L170 60 V172 L100 152 Z" fill="#fff"/>' +
    '<path d="M136 92 C126 80 108 86 112 102 C116 116 136 126 136 126 C136 126 156 116 160 102 C164 86 146 80 136 92 Z" fill="#ef5350" transform="translate(-2 0)"/>' +
    L('M118 140 h36', 3).replace('fill="none"', 'fill="none" stroke="#9aa5ad"') + petals(64, 100, 5, 10, 8, 9, '#ff8fb1') + '<circle cx="64" cy="100" r="5" fill="#ffd23f" stroke-width="2.5"/>';
  A.cai_bua = '<g transform="rotate(-35 100 100)">' + '<rect x="90" y="70" width="20" height="120" rx="8" fill="#e3b072"/>' +
    '<path d="M50 40 H140 C152 40 160 48 160 60 V70 H50 C40 70 36 62 36 56 C36 48 42 40 50 40 Z" fill="#9aa5ad"/><path d="M50 50 H150" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/></g>';
})();
/* Hình cho thơ, đồng dao, xoắn lưỡi và vòng sinh nhật */
(function(){
  var A = THA.A, l = THA.lib, E = l.E, B = l.B, L = l.L, F = l.F, T = l.T, SH = l.SH, n = l.n, star = l.star, leaf = l.leaf, petals = l.petals, O = l.O;
  var G = '#6cc04a', GD = '#3f9b3a', SK = '#ffd9b8';

  A.con_co = L('M92 140 L86 190 M110 140 L116 190 M80 190 h12 M110 190 h12', 4) +
    '<path d="M40 104 C40 78 80 70 120 82 L150 74 C156 100 146 140 104 144 C64 148 40 130 40 104 Z" fill="#fff"/>' +
    '<path d="M60 96 C80 84 116 88 132 104 C112 124 76 124 60 96 Z" fill="#eef3f6"/><path d="M138 82 L176 64 L158 96 Z" fill="#3d3d48"/>' +
    '<path d="M60 92 C52 74 52 50 66 38" fill="none" stroke-width="16"/><path d="M60 92 C52 74 52 50 66 38" fill="none" stroke="#fff" stroke-width="8"/>' +
    '<circle cx="70" cy="36" r="15" fill="#fff"/><path d="M80 34 L118 42 L82 44 Z" fill="#ffb627"/>' + E(70, 33, 4) + '<path d="M58 28 C50 24 46 28 44 32" fill="none" stroke-width="4"/>';
  A.chuot = SH(100, 180, 60) + T('M150 150 C182 148 184 116 166 112', 5, '#f48fb1') +
    '<path d="M48 160 C44 120 70 100 104 100 C140 100 160 124 158 162 Z" fill="#b0bec5"/>' +
    '<circle cx="62" cy="62" r="22" fill="#b0bec5"/><circle cx="138" cy="62" r="22" fill="#b0bec5"/><circle cx="62" cy="62" r="12" fill="#ffc2d1" stroke="none"/><circle cx="138" cy="62" r="12" fill="#ffc2d1" stroke="none"/>' +
    '<ellipse cx="100" cy="96" rx="44" ry="38" fill="#cfd8dc"/>' + F(100, 92, 16, { nom: 1 }) + '<circle cx="100" cy="108" r="6" fill="#f48fb1"/>' + L('M64 106 l-18 -2 M64 114 l-18 4 M136 106 l18 -2 M136 114 l18 4', 2.5) +
    '<ellipse cx="80" cy="162" rx="14" ry="7" fill="#cfd8dc"/><ellipse cx="124" cy="162" rx="14" ry="7" fill="#cfd8dc"/>';
  A.trang = '<rect x="0" y="0" width="200" height="200" rx="24" fill="#2b3a67" stroke="none"/>' +
    '<circle cx="100" cy="96" r="58" fill="#fff3b0"/>' + '<circle cx="78" cy="78" r="9" fill="#f5e08a" stroke="none"/><circle cx="122" cy="118" r="12" fill="#f5e08a" stroke="none"/><circle cx="124" cy="74" r="6" fill="#f5e08a" stroke="none"/>' +
    l.cloud(150, 150, .9, '#d5dcef') +
    star(34, 40, 7, 3, '#fff').replace('/>', ' stroke="none"/>') + star(170, 40, 6, 2.5, '#fff').replace('/>', ' stroke="none"/>') + star(162, 166, 5, 2, '#fff').replace('/>', ' stroke="none"/>') + star(36, 160, 5, 2, '#fff').replace('/>', ' stroke="none"/>');
  A.nui = '<rect x="0" y="0" width="200" height="200" rx="24" fill="#e3f4fb" stroke="none"/>' + '<circle cx="152" cy="46" r="18" fill="#ffd23f"/>' +
    '<path d="M0 170 L60 70 L104 140 L140 90 L200 170 V200 H0 Z" fill="#6aa86a"/>' + '<path d="M60 70 L46 94 L56 92 L64 100 L74 92 Z" fill="#fff" stroke-width="3"/>' +
    '<path d="M0 176 C50 160 120 190 200 170 V200 H0 Z" fill="#4fa3e0" stroke="none"/>' + '<path d="M30 186 q10 -6 20 0 M120 188 q10 -6 20 0" fill="none" stroke="#fff" stroke-width="4"/>';
  A.lua = '<path d="M10 186 H190" fill="none" stroke="#8fd0f5" stroke-width="10"/>' +
    [40, 76, 112, 148].map(function(x, i){ return T('M' + x + ' 184 C' + (x - 4) + ' 150 ' + (x + 4) + ' 110 ' + (x + 10) + ' 76', 4, GD) + leaf(x, 160, -120, 34, G) + leaf(x + 2, 140, -50, 34, '#8fd16a') +
      '<path d="M' + (x + 10) + ' 76 C' + (x + 30) + ' 70 ' + (x + 36) + ' 90 ' + (x + 34) + ' 110" fill="none" stroke="#c9a227" stroke-width="4"/>' +
      [0, 1, 2, 3].map(function(k){ return '<ellipse cx="' + (x + 24 + k * 3) + '" cy="' + (78 + k * 9) + '" rx="5" ry="3.5" fill="#ffd23f" stroke-width="2" transform="rotate(40 ' + (x + 24 + k * 3) + ' ' + (78 + k * 9) + ')"/>'; }).join(''); }).join('');
  A.qua_bau = SH(100, 186, 50) + T('M100 38 C100 26 108 18 118 16', 5, '#8a5a3b') + leaf(110, 22, -10, 36, G) +
    '<path d="M100 38 C84 38 80 56 82 72 C84 88 56 100 56 136 C56 166 78 184 100 184 C122 184 144 166 144 136 C144 100 116 88 118 72 C120 56 116 38 100 38 Z" fill="#a6db84"/>' +
    '<path d="M74 128 C72 110 82 100 90 96" fill="none" stroke="#fff" stroke-width="6" opacity=".7"/>';
  A.cay_tre = '<path d="M10 190 H190" fill="none" stroke="#a0673f" stroke-width="6"/>' +
    [[60, 6], [100, -4], [140, 4]].map(function(c){ var x = c[0]; return '<g transform="rotate(' + c[1] + ' ' + x + ' 190)"><rect x="' + (x - 9) + '" y="20" width="18" height="170" rx="6" fill="#7cc65e"/>' + L('M' + (x - 9) + ' 70 h18 M' + (x - 9) + ' 120 h18 M' + (x - 9) + ' 160 h18', 4) +
      leaf(x + 6, 68, -30, 34, G) + leaf(x - 6, 118, 210, 34, G) + leaf(x + 6, 40, -60, 30, '#8fd16a') + '</g>'; }).join('');
  A.con_ech = SH(100, 180, 64) + '<ellipse cx="54" cy="166" rx="24" ry="12" fill="#5cb85c"/><ellipse cx="146" cy="166" rx="24" ry="12" fill="#5cb85c"/>' +
    '<ellipse cx="100" cy="128" rx="60" ry="48" fill="#6cc04a"/>' + '<ellipse cx="100" cy="142" rx="34" ry="26" fill="#c9eea8" stroke="none"/>' +
    '<circle cx="66" cy="78" r="22" fill="#6cc04a"/><circle cx="134" cy="78" r="22" fill="#6cc04a"/><circle cx="66" cy="76" r="13" fill="#fff"/><circle cx="134" cy="76" r="13" fill="#fff"/>' +
    E(68, 77, 7) + E(136, 77, 7) + B(62, 116, 9) + B(138, 116, 9) + L('M78 112 q22 18 44 0', 4) +
    '<ellipse cx="74" cy="170" rx="12" ry="8" fill="#5cb85c"/><ellipse cx="126" cy="170" rx="12" ry="8" fill="#5cb85c"/>';
  A.oc = SH(100, 172, 76) + '<path d="M24 164 C24 150 40 146 60 146 L150 146 C162 146 164 132 160 120 L170 86 C176 74 190 80 186 92 L178 130 C176 150 168 166 140 166 Z" fill="#ffcf8a"/>' +
    L('M168 86 L160 56 M180 88 L184 58', 3.5) + '<circle cx="160" cy="54" r="5" fill="' + O + '"/><circle cx="184" cy="56" r="5" fill="' + O + '"/>' + E(176, 100, 4.5) + B(178, 114, 5) +
    '<circle cx="96" cy="108" r="50" fill="#e8743b"/><path d="M96 108 m0 -36 a36 36 0 1 1 -32 20 M96 108 m-10 -8 a14 14 0 1 1 6 22" fill="none" stroke-width="4"/>' + '<circle cx="96" cy="108" r="50" fill="none"/>';
  A.mam_cay = '<path d="M30 168 C50 146 150 146 170 168 Z" fill="#a0673f"/>' + T('M100 158 C100 130 98 110 100 92', 6, GD) +
    '<path d="M100 96 C80 62 44 64 34 74 C46 104 84 110 100 96 Z" fill="#8fd16a"/><path d="M100 92 C114 54 152 48 166 58 C158 92 120 104 100 92 Z" fill="' + G + '"/>' +
    L('M44 76 C64 82 84 90 98 96 M156 60 C136 70 118 82 102 92', 2.5) + '<circle cx="64" cy="176" r="4" fill="#7a4b35" stroke="none"/><circle cx="130" cy="180" r="4" fill="#7a4b35" stroke="none"/>';
  function lk(x, y, a){ return '<g transform="rotate(' + a + ' ' + x + ' ' + y + ')"><path d="M' + x + ' ' + y + ' C' + (x - 12) + ' ' + (y - 30) + ' ' + (x - 14) + ' ' + (y - 60) + ' ' + (x - 26) + ' ' + (y - 74) + ' C' + (x - 6) + ' ' + (y - 70) + ' ' + x + ' ' + (y - 64) + ' ' + x + ' ' + (y - 64) + ' C' + x + ' ' + (y - 64) + ' ' + (x + 6) + ' ' + (y - 70) + ' ' + (x + 26) + ' ' + (y - 74) + ' C' + (x + 14) + ' ' + (y - 60) + ' ' + (x + 12) + ' ' + (y - 30) + ' ' + x + ' ' + y + ' Z" fill="#fff"/><path d="M' + x + ' ' + (y - 10) + ' V' + (y - 60) + '" fill="none" stroke="#c9e7b6" stroke-width="3"/></g>'; }
  A.hoa_loa_ken = T('M100 196 V110', 7, GD) + leaf(100, 170, 210, 50, G) + leaf(100, 150, -30, 48, G) + T('M100 112 L72 96 M100 112 L130 92', 5, GD) +
    lk(72, 98, -40) + lk(130, 94, 40) + lk(100, 112, 0);
  A.hoa_phuong = T('M20 180 C60 150 100 130 180 110', 9, '#7a4b35') +
    [[40, 150, -60], [80, 130, -80], [130, 114, -100], [160, 112, -70]].map(function(p){ var s = ''; for (var k = 0; k < 6; k++) s += leaf(p[0] + k * 4, p[1] - k * 6, p[2] + (k % 2 ? 70 : -70), 16, G); return s; }).join('') +
    [[60, 80], [110, 66], [150, 70], [86, 104], [130, 96]].map(function(p){ return petals(p[0], p[1], 5, 13, 10, 13, '#ef4b2b') + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#ffd23f" stroke-width="2.5"/>'; }).join('');
  function maple(x, y, s, c, a){ return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + s + ')"><path d="M0 40 L0 26 C-10 30 -22 30 -30 26 C-26 18 -24 12 -32 4 C-22 2 -14 4 -10 6 C-14 -6 -14 -16 -8 -28 C-4 -20 0 -16 0 -16 C0 -16 4 -20 8 -28 C14 -16 14 -6 10 6 C14 4 22 2 32 4 C24 12 26 18 30 26 C22 30 10 30 0 26" fill="' + c + '" stroke-width="' + n(4 / s) + '"/></g>'; }
  A.la_vang = maple(70, 90, 1.5, '#ffb627', -20) + maple(136, 120, 1.3, '#ef6c2b', 25) + maple(90, 156, .9, '#e8a556', 10) +
    '<path d="M40 180 q10 -6 20 0 M140 186 q10 -6 20 0" fill="none" stroke="#c9a227" stroke-width="3" opacity="0"/>';
  A.khan_len = '<path d="M50 40 C80 60 120 60 150 40 L156 66 C120 86 80 86 44 66 Z" fill="#ef5350"/>' + '<path d="M60 70 L52 160 L84 166 L90 78 Z" fill="#ef5350"/>' +
    L('M56 104 l30 3 M54 128 l30 3', 6).replace('fill="none"', 'fill="none" stroke="#fff"') + L('M56 166 v18 M66 167 v18 M76 168 v18', 4) +
    '<path d="M114 100 C114 84 150 84 150 100 V150 C150 170 114 170 114 150 Z" fill="#4fa3e0"/><path d="M114 112 C100 110 98 132 114 134" fill="#4fa3e0"/>' + '<rect x="110" y="150" width="44" height="16" rx="4" fill="#fff"/>' +
    '<path d="M140 22 l0 16 M132 30 l16 0 M134 24 l12 12 M146 24 l-12 12" fill="none" stroke="#7cc4f0" stroke-width="3"/><path d="M170 60 l0 12 M164 66 l12 0" fill="none" stroke="#7cc4f0" stroke-width="3"/>';
  A.qua_dia_cau = SH(100, 190, 50) + '<path d="M70 182 H130 L120 170 H80 Z" fill="#a0673f"/>' + T('M100 170 V150', 6, '#a0673f') +
    '<path d="M34 86 A70 70 0 0 0 150 140" fill="none" stroke="#c9a227" stroke-width="7"/>' +
    '<circle cx="96" cy="86" r="62" fill="#5ab4ec"/>' +
    '<path d="M60 48 C76 40 90 48 86 62 C82 72 92 78 86 90 C80 100 64 96 58 108 C50 96 44 70 60 48 Z" fill="#7cc65e" stroke-width="3"/>' +
    '<path d="M110 36 C128 40 146 56 150 76 C140 74 132 82 126 76 C118 70 106 72 104 60 C102 50 106 42 110 36 Z" fill="#7cc65e" stroke-width="3"/>' +
    '<path d="M104 104 C118 98 136 108 132 124 C128 138 112 140 106 132 C100 124 94 112 104 104 Z" fill="#7cc65e" stroke-width="3"/>' +
    '<path d="M54 76 C58 62 66 52 76 46" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>';
  A.tre_em = SH(100, 192, 80) + '<path d="M78 120 Q100 136 122 120" fill="none" stroke-width="16"/><path d="M78 120 Q100 136 122 120" fill="none" stroke="' + SK + '" stroke-width="8"/>' +
    [[56, '#ff8fb1', 1], [144, '#4fa3e0', 0]].map(function(c){ var x = c[0]; return T('M' + (x - 10) + ' 160 V186 M' + (x + 10) + ' 160 V186', 6, SK) +
      '<path d="M' + (x - 30) + ' 164 C' + (x - 26) + ' 120 ' + (x - 18) + ' 104 ' + x + ' 104 C' + (x + 18) + ' 104 ' + (x + 26) + ' 120 ' + (x + 30) + ' 164 Z" fill="' + c[1] + '"/>' +
      (c[2] ? '<circle cx="' + (x - 26) + '" cy="56" r="10" fill="#4a3026"/><circle cx="' + (x + 26) + '" cy="56" r="10" fill="#4a3026"/>' : '') +
      '<circle cx="' + x + '" cy="68" r="30" fill="' + SK + '"/>' +
      '<path d="M' + (x - 30) + ' 66 C' + (x - 32) + ' 36 ' + (x + 32) + ' 36 ' + (x + 30) + ' 66 C' + (x + 18) + ' 50 ' + (x - 6) + ' 48 ' + (x - 30) + ' 66 Z" fill="#4a3026"/>' +
      E(x - 10, 70, 4.5) + E(x + 10, 70, 4.5) + B(x - 18, 80, 5) + B(x + 18, 80, 5) + L('M' + (x - 6) + ' 82 q6 6 12 0', 3); }).join('');
  A.cai_cua = '<g transform="rotate(-20 100 100)"><path d="M40 84 H180 L172 120 H40 Z" fill="#cfd8dc"/>' +
    (function(){ var s = 'M40 120'; for (var x = 40; x < 172; x += 12) s += ' L' + (x + 6) + ' 130 L' + (x + 12) + ' 120'; return '<path d="' + s + '" fill="#cfd8dc" stroke-width="3"/>'; })() +
    '<path d="M14 70 H50 V134 H14 C6 134 6 70 14 70 Z" fill="#c48a4e"/><rect x="20" y="88" width="20" height="28" rx="8" fill="#fff"/></g>';
  A.cay_thong = '<rect x="88" y="160" width="24" height="26" rx="4" fill="#a0673f"/>' +
    '<path d="M100 40 L150 100 H126 L162 144 H132 L172 172 H28 L68 144 H38 L74 100 H50 Z" fill="#4caf50"/>' +
    '<path d="M64 104 C90 116 116 112 136 100 M54 150 C90 162 120 158 150 146" fill="none" stroke="#ffd23f" stroke-width="4"/>' +
    [[84, 126, '#ef5350'], [120, 128, '#4fa3e0'], [100, 86, '#ef5350'], [70, 160, '#ffd23f'], [130, 162, '#ef5350'], [104, 152, '#4fa3e0']].map(function(p){ return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="' + p[2] + '" stroke-width="3"/>'; }).join('') +
    star(100, 34, 16, 7, '#ffd23f');
})();
