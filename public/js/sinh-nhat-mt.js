/* Sinh nhật Montessori: thẻ tháng dài 8 × 21 cm (4 kiểu họa tiết), giáo án chi tiết, bài hát, thư gửi bố mẹ.
   Dùng trong the-van-hoa.html, được the-montessori.js gọi qua window.SNM. */
(function(){
  var EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  /* màu mùa thống nhất toàn bộ sản phẩm theo quy ước Montessori: xuân xanh lá, hạ đỏ, thu vàng, đông xanh dương */
  var SEA = [{ c: '#4fa84a', bg: '#eaf6e6', t: '#3f9a3a', ink: '#ffffff' }, { c: '#e2483d', bg: '#fde9e7', t: '#d63c32', ink: '#ffffff' },
    { c: '#f2b320', bg: '#fff6dc', t: '#c98a00', ink: '#4a3200' }, { c: '#3a7bd5', bg: '#e7f0fc', t: '#2f6fc9', ink: '#ffffff' }];
  if (window.MTS && window.MTS.MUA) window.MTS.MUA.forEach(function(x, i){ x.c = SEA[i].c; x.bg = SEA[i].bg; if (i === 1) x.a = 'hoa_phuong'; });
  function chip(i, cls){ return '<div class="' + cls + '" style="background:' + SEA[i].c + ';color:' + SEA[i].ink + '">' + SEA[i].c.slice(0, 0) + '%T%</div>'; }
  function img(f){ return '<img src="img/art/' + f + '.webp" alt="">'; }
  function tint(h, a){ var n = parseInt(h.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255;
    return '#' + [r, g, b].map(function(v){ return Math.round(255 - (255 - v) * a).toString(16).padStart(2, '0'); }).join(''); }

  /* ---------- dải họa tiết đầu thẻ (SVG 436 × 96) ---------- */
  function band(inner){ return '<svg class="snm-band" viewBox="0 0 436 96" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>'; }
  function confetti(c){
    var cs = [c, '#ffc531', '#4ab1bb', '#ff8fa3', '#7ccf6a'], s = '', pts = [[34, 30], [78, 62], [120, 24], [168, 56], [214, 20], [262, 60], [306, 28], [350, 64], [398, 30], [56, 78], [190, 82], [330, 84], [240, 40]];
    pts.forEach(function(p, i){ var k = cs[i % cs.length];
      s += i % 3 === 0 ? '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="' + k + '"/>' :
        i % 3 === 1 ? '<rect x="' + (p[0] - 9) + '" y="' + (p[1] - 4) + '" width="18" height="8" rx="4" fill="' + k + '" transform="rotate(' + (i * 37 % 90 - 45) + ' ' + p[0] + ' ' + p[1] + ')"/>' :
        '<path d="M' + p[0] + ' ' + (p[1] - 10) + 'l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="' + k + '"/>'; });
    return band(s);
  }
  var MOTIF = [
    /* xuân: hoa đào */ function(x, y){ var s = ''; for (var i = 0; i < 5; i++){ var a = i * 72 * Math.PI / 180; s += '<circle cx="' + (x + Math.sin(a) * 9).toFixed(1) + '" cy="' + (y - Math.cos(a) * 9).toFixed(1) + '" r="8" fill="#ffb3c8"/>'; } return s + '<circle cx="' + x + '" cy="' + y + '" r="5" fill="#f2668b"/>'; },
    /* hạ: mặt trời */ function(x, y){ var s = '<g stroke="#f7a21b" stroke-width="3.5" stroke-linecap="round">'; for (var i = 0; i < 8; i++){ var a = i * 45 * Math.PI / 180; s += '<path d="M' + (x + Math.cos(a) * 14).toFixed(1) + ' ' + (y + Math.sin(a) * 14).toFixed(1) + 'L' + (x + Math.cos(a) * 20).toFixed(1) + ' ' + (y + Math.sin(a) * 20).toFixed(1) + '"/>'; } return s + '</g><circle cx="' + x + '" cy="' + y + '" r="10" fill="#ffc531"/>'; },
    /* thu: lá */ function(x, y){ return '<g transform="translate(' + x + ' ' + y + ') rotate(-30)"><path d="M0 -18C12 -10 12 10 0 18C-12 10 -12 -10 0 -18z" fill="#f0a35c"/><path d="M0 -14V22" stroke="#c46b2a" stroke-width="2.4" stroke-linecap="round"/></g>'; },
    /* đông: bông tuyết */ function(x, y){ var s = '<g stroke="#5b9bd5" stroke-width="3" stroke-linecap="round">'; for (var i = 0; i < 3; i++){ var a = i * 60 * Math.PI / 180, dx = (Math.cos(a) * 16).toFixed(1), dy = (Math.sin(a) * 16).toFixed(1); s += '<path d="M' + (x - dx) + ' ' + (y - dy) + 'L' + (x + +dx) + ' ' + (y + +dy) + '"/>'; } return s + '</g><circle cx="' + x + '" cy="' + y + '" r="3.5" fill="#5b9bd5"/>'; }
  ];
  function seasonBand(m){ var f = MOTIF[m], s = '', xs = [40, 112, 184, 256, 328, 400];
    xs.forEach(function(x, i){ s += f(x, i % 2 ? 62 : 34); }); return band(s); }
  function skyBand(c){
    var s = '<path d="M-10 70C90 20 200 100 300 46S420 30 450 40" fill="none" stroke="' + c + '" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>';
    [[40, 28, 11, '#ffc531'], [150, 22, 8, '#ffc531'], [232, 74, 6, '#ffb3c8'], [356, 18, 10, '#ffc531'], [404, 70, 7, '#4ab1bb'], [96, 74, 6, '#4ab1bb']].forEach(function(p){
      var x = p[0], y = p[1], r = p[2]; s += '<path d="M' + x + ' ' + (y - r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + 'z" fill="' + p[3] + '"/>'; });
    return band(s + '<circle cx="300" cy="46" r="9" fill="#ff8fa3"/><ellipse cx="300" cy="46" rx="16" ry="5" fill="none" stroke="' + c + '" stroke-width="2.4"/>');
  }
  /* bánh sinh nhật vẽ tay */
  function cake(c){
    return '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="100" cy="176" rx="80" ry="10" fill="#000" opacity=".06"/>' +
      '<rect x="34" y="104" width="132" height="66" rx="16" fill="#fff3e0" stroke="#3d2b22" stroke-width="4"/>' +
      '<path d="M34 120c11 12 22 12 33 0s22-12 33 0 22 12 33 0 22-12 33 0" fill="none" stroke="' + c + '" stroke-width="9" stroke-linecap="round"/>' +
      '<rect x="52" y="70" width="96" height="40" rx="12" fill="' + tint(c, .35) + '" stroke="#3d2b22" stroke-width="4"/>' +
      '<g fill="#ffc531" stroke="#3d2b22" stroke-width="3"><rect x="72" y="44" width="10" height="26" rx="4"/><rect x="95" y="38" width="10" height="32" rx="4"/><rect x="118" y="44" width="10" height="26" rx="4"/></g>' +
      '<g fill="#ff8a3d"><path d="M77 26c6 7 6 12 0 14-6-2-6-7 0-14z"/><path d="M100 20c6 7 6 12 0 14-6-2-6-7 0-14z"/><path d="M123 26c6 7 6 12 0 14-6-2-6-7 0-14z"/></g>' +
      '<g fill="#ff8fa3"><circle cx="60" cy="150" r="5"/><circle cx="100" cy="146" r="5"/><circle cx="140" cy="150" r="5"/></g><g fill="#4ab1bb"><circle cx="80" cy="154" r="4"/><circle cx="120" cy="154" r="4"/></g></svg>';
  }

  /* ---------- 4 kiểu họa tiết ---------- */
  var EVC = ['#3d7fd0', '#d93a32', '#e0608a', '#3f9b3a', '#f0a32c', '#2a9fae', '#1f8fc9', '#e5802f', '#d98a1c', '#8a55c4', '#4aa86b', '#2e8b57'];
  var PASTEL = ['#ef7aa1', '#f29b54', '#e8b923', '#6cc04a', '#3fb6a8', '#4aa3df', '#7b8ce0', '#a874d6', '#e57fc8', '#f08a6c', '#5bbf8a', '#5aa9d6'];
  var STYLES = [
    { id: 'su-kien', ten: 'Sự kiện trong tháng',
      art: ['C09-phao-hoa', 'C11-li-xi-banh-chung', 'C13-bo-tulip', 'R09-tay-om-trai-dat', 'C19-mat-troi-dua', 'C15-chum-bong-bay', 'C20-phao-kem-bong', 'C16-dieu', 'Q16-den-ong-sao-mn', 'M01-me-om-be-mn', 'M02-be-tang-hoa-co-mn', 'C07-cay-thong'],
      cap: ['Chào năm mới', 'Tết Nguyên đán', 'Ngày 8 tháng 3', 'Ngày Trái đất', 'Chào hè rực rỡ', 'Tết Thiếu nhi 1/6', 'Đi biển mùa hè', 'Gió về, thả diều', 'Khai giảng, Trung thu', 'Ngày Phụ nữ 20/10', 'Ngày Nhà giáo 20/11', 'Giáng sinh an lành'],
      col: function(m, D){ return SEA[D.THANG[m - 1].mua].t; }, bg: function(c, m, D){ return SEA[D.THANG[m - 1].mua].bg; }, band: function(m, c){ return confetti(c); } },
    { id: 'bon-mua', ten: 'Bốn mùa',
      col: function(m, D){ return SEA[D.THANG[m - 1].mua].t; }, bg: function(c, m, D){ return D.MUA[D.THANG[m - 1].mua].bg; },
      band: function(m, c, D){ return seasonBand(D.THANG[m - 1].mua); } },
    { id: 'quy-dao', ten: 'Trái đất quanh mặt trời',
      col: function(m, D){ return SEA[D.THANG[m - 1].mua].t; }, bg: function(c, m, D){ return SEA[D.THANG[m - 1].mua].bg; }, band: function(m, c){ return skyBand(c); } },
    { id: 'tiec', ten: 'Tiệc sinh nhật',
      art: ['cake', 'C15-chum-bong-bay', 'C25-hop-qua-mo', 'C10-dong-ho-bong-bay', 'G07-bong-bay-mn', 'C14-hop-qua-tim'],
      col: function(m, D){ return SEA[D.THANG[m - 1].mua].c; }, bg: function(c){ return tint(c, .13); }, band: function(){ return '<div class="snm-flag">' + img('F07-day-co') + '</div>'; } },
    { id: 'mau-nuoc', ngang: 1, ten: 'Màu nước thời tiết' },
    { id: 'mau-mua', ngang: 1, ten: '4 màu mùa Montessori' }
  ];
  STYLES.forEach(function(x){ x.nhom = x.ngang ? 'Thẻ ngang 21 × 7,4 cm (4 thẻ/tờ)' : 'Thẻ dọc 8 × 21 cm'; });

  /* ---------- thẻ ngang: A4 dọc chia 4, mỗi thẻ 21 × 7,4 cm (1240 × 438 px) ---------- */
  /* 4 màu mùa theo Montessori: xuân xanh lá, hạ đỏ, thu vàng, đông xanh dương */
  var MC4 = SEA.map(function(x, i){ return { c: x.c, ink: x.ink, sub: i === 2 ? '#6b4a00' : x.bg }; });
  var ICO = [['hoa_mai', 'khan_len', 'cay_thong'], ['banh_chung', 'li_xi', 'hoa_dao'], ['mam_cay', 'may_mua', 'hoa_dao'], ['hoa_loa_ken', 'buom', 'cau_vong'], ['hoa_phuong', 'mat_troi', 'que_kem'], ['bai_bien', 'que_kem', 'ca_heo'],
    ['hoa_sen', 'may_mua', 'cau_vong'], ['dieu', 'may_mua', 'chuon_chuon'], ['den_ong_sao', 'banh_trung_thu', 'den_long'], ['hoa_cuc', 'la_vang', 'dieu'], ['la_vang', 'hoa_cuc', 'khan_len'], ['cay_thong', 'khan_len', 'bong_bay']];
  function cardH(m, st, o){
    var D = o.D, e = o.e, t = D.THANG[m - 1], ss = D.MUA[t.mua];
    if (st.id === 'mau-nuoc') {
      return '<div class="snh-cut"><div class="snh-c snh-wc" style="--pc:' + SEA[t.mua].t + ';--pl:' + tint(SEA[t.mua].c, .4) + '">' +
        '<div class="snh-sc">' + (window.WCT ? window.WCT.svg(m) : '') + '</div>' +
        '<div class="snh-tx"><div class="snh-th">Tháng ' + m + '</div>' + (o.en === false ? '' : '<div class="snh-en">' + EN[m - 1] + '</div>') +
        (o.cap === false ? '' : '<div class="snh-cap">' + e(window.WCT ? window.WCT.CAP[m - 1] : t.g) + '</div>') + chip(t.mua, 'snh-ss').replace('%T%', e(ss.t)) + '</div>' + sig(o) + '</div></div>';
    }
    var k = MC4[t.mua], ic = ICO[m - 1];
    return '<div class="snh-cut"><div class="snh-c snh-mm" style="--pc:' + k.c + ';--pt:' + SEA[t.mua].t + ';--sub:' + SEA[t.mua].bg + '">' +
      '<div class="snh-tx"><div class="snh-th">Tháng ' + m + '</div>' + (o.en === false ? '' : '<div class="snh-en">' + EN[m - 1] + '</div>') + chip(t.mua, 'snh-ss').replace('%T%', e(ss.t)) + '</div>' +
      '<div class="snh-art"><div class="snh-big">' + o.svg(ic[0]) + '</div><div class="snh-s1">' + o.svg(ic[1]) + '</div><div class="snh-s2">' + o.svg(ic[2]) + '</div></div>' + sig(o) + '</div></div>';
  }

  function sig(o){ return '<div class="snh-logo">' + (o.logo || '') + '</div><div class="snh-web">' + (o.web || 'os.rmon.edu.vn') + '</div>'; }
  /* vị trí trái đất trên quỹ đạo theo tháng: tháng 1 ở đỉnh, đi ngược chiều kim đồng hồ */
  function orbit(m){
    var s = '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="100" r="74" fill="none" stroke="#9cb8c9" stroke-width="2.5" stroke-dasharray="2 6" stroke-linecap="round"/>', k, a;
    for (k = 0; k < 12; k++){ a = -k * 30 * Math.PI / 180; var on = k < m;
      s += '<circle cx="' + (100 - Math.sin(a) * 74).toFixed(1) + '" cy="' + (100 - Math.cos(a) * 74).toFixed(1) + '" r="' + (on ? 5 : 4) + '" fill="' + (on ? SEA[[3, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3][k]].c : '#d6e0e6') + '"/>'; }
    var g = ''; for (k = 0; k < 12; k++){ a = k * Math.PI / 6; g += '<path d="M' + (100 + Math.cos(a) * 22).toFixed(1) + ' ' + (100 + Math.sin(a) * 22).toFixed(1) + 'L' + (100 + Math.cos(a) * 31).toFixed(1) + ' ' + (100 + Math.sin(a) * 31).toFixed(1) + '"/>'; }
    s += '<g stroke="#f7a21b" stroke-width="4" stroke-linecap="round">' + g + '</g><circle cx="100" cy="100" r="17" fill="#ffc531"/><circle cx="100" cy="100" r="12" fill="#ffd84d"/>';
    a = -(m - 1) * 30 * Math.PI / 180; var x = 100 - Math.sin(a) * 74, y = 100 - Math.cos(a) * 74;
    s += '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"><circle r="17" fill="#4aa3df" stroke="#fff" stroke-width="3"/><path d="M-9 -8c5-4 10-2 9 3s-6 4-8 9c-2-3-4-7-1-12zM4 4c4-1 8 1 7 5-3 3-7 3-9 1 0-3 0-4 2-6z" fill="#7cc576"/></g>';
    return s + '</svg>';
  }
  function card(m, st, o){
    var D = o.D, e = o.e, t = D.THANG[m - 1], ss = D.MUA[t.mua], c = st.col(m, D), bg = st.bg(c, m, D), art, cap;
    if (st.id === 'bon-mua') { art = o.svg(t.a); cap = t.g; }
    else if (st.id === 'tiec') { var a = st.art[(m - 1) % st.art.length]; art = a === 'cake' ? cake(c) : img(a); cap = 'Sinh nhật tháng ' + m; }
    else if (st.id === 'quy-dao') { art = orbit(m); cap = 'Chặng ' + m + ' của 12'; }
    else { art = img(st.art[m - 1]); cap = st.cap[m - 1]; }
    return '<div class="snm-cut"><div class="snm-c snm-' + st.id + '" style="--pc:' + c + ';--pb:' + bg + ';--pl:' + tint(c, .35) + '">' +
      '<div class="snm-top">' + st.band(m, c, D) + '</div>' +
      '<div class="snm-num">' + m + '</div>' +
      '<div class="snm-th">tháng ' + m + '</div>' + (o.en === false ? '<div class="snm-en">&nbsp;</div>' : '<div class="snm-en">' + EN[m - 1] + '</div>') +
      '<div class="snm-art">' + art + '</div>' +
      (o.cap === false ? '<div class="snm-cap">&nbsp;</div>' : '<div class="snm-cap">' + e(cap) + '</div>') + chip(t.mua, 'snm-ss').replace('%T%', e(ss.t)) +
      '<div class="snm-names"><span>Các bạn sinh tháng ' + m + '</span><i></i><i></i><i></i></div>' +
      '</div></div>';
  }
  function monthPages(o){
    var st = STYLES.filter(function(s){ return s.id === o.ht; })[0] || STYLES[0], out = [];
    if (st.ngang) { for (var q = 1; q <= 12; q += 4) (function(a){
      out.push({ full: 1, c: '#e8a21f', r: 'Sinh nhật Montessori · thẻ tháng ' + a + ' đến ' + (a + 3) + ' · ' + st.ten, h: function(){
        return '<div class="snh-col">' + cardH(a, st, o) + cardH(a + 1, st, o) + cardH(a + 2, st, o) + cardH(a + 3, st, o) + '</div>'; } });
    })(q); return out; }
    for (var m = 1; m <= 12; m += 2) (function(a){
      out.push({ c: '#e8a21f', r: 'Sinh nhật Montessori · thẻ tháng ' + a + ', ' + (a + 1) + ' · ' + st.ten, h: function(){
        return '<div class="snm-pg"><div class="snm-row">' + card(a, st, o) + card(a + 1, st, o) + '</div>' +
          '<p class="snm-note">Thẻ dài 8 × 21 cm · In A4 đúng tỉ lệ 100% (Actual size, không chọn “Fit”) · Cắt theo nét đứt, ép plastic</p></div>'; } });
    })(m);
    return out;
  }

  /* ---------- sơ đồ bày vòng ---------- */
  /* mặt trời không mặt cười, sát thực tế hơn cho khu vực văn hoá – khoa học */
  function realSun(){ var r = ''; for (var i = 0; i < 12; i++){ var a = i * Math.PI / 6; r += '<path d="M' + (50 + Math.cos(a) * 30).toFixed(1) + ' ' + (50 + Math.sin(a) * 30).toFixed(1) + 'L' + (50 + Math.cos(a) * 44).toFixed(1) + ' ' + (50 + Math.sin(a) * 44).toFixed(1) + '"/>'; }
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><g stroke="#f7a21b" stroke-width="6" stroke-linecap="round">' + r + '</g><circle cx="50" cy="50" r="24" fill="#ffc531"/><circle cx="50" cy="50" r="17" fill="#ffd84d"/></svg>'; }
  function ringSvg(){
    var s = '<svg viewBox="-6 -6 412 412" xmlns="http://www.w3.org/2000/svg"><circle cx="200" cy="200" r="190" fill="none" stroke="#9cc9cf" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round"/>';
    for (var m = 0; m < 12; m++) { var a = -m * 30;
      s += '<g transform="rotate(' + a + ' 200 200)"><rect x="187" y="58" width="26" height="66" rx="6" fill="' + SEA[[3, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3][m]].c + '"/><text x="200" y="81" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="700" font-size="16" fill="' + SEA[[3, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3][m]].ink + '" transform="rotate(' + (-a) + ' 200 76)">' + (m + 1) + '</text></g>'; }
    s += '<circle cx="200" cy="200" r="58" fill="#ffd84d" stroke="#e8a21f" stroke-width="4"/><text x="200" y="207" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="700" font-size="20" fill="#7a4b12">mặt trời</text>';
    [['xuân', -60, SEA[0].c], ['hạ', -150, SEA[1].c], ['thu', -240, '#c98a00'], ['đông', -330, SEA[3].c]].forEach(function(q){ var r = q[1] * Math.PI / 180;
      s += '<rect x="' + (200 + Math.sin(r) * 172 - 28).toFixed(0) + '" y="' + (200 - Math.cos(r) * 172 - 14).toFixed(0) + '" width="56" height="28" rx="14" fill="#fff" stroke="' + q[2] + '" stroke-width="3"/><text x="' + (200 + Math.sin(r) * 172).toFixed(0) + '" y="' + (200 - Math.cos(r) * 172 + 6).toFixed(0) + '" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="700" font-size="15" fill="' + q[2] + '">' + q[0] + '</text>'; });
    return s + '<path d="M168 24a178 178 0 0 0 -56 14" fill="none" stroke="#2a7f88" stroke-width="4" stroke-linecap="round"/><path d="M102 44l16 2 -6-14z" fill="#2a7f88"/></svg>';
  }

  var SONG = '<div class="snm-song"><div><h5>Trái đất quay quanh mặt trời</h5><p>Trái đất quay quanh mặt trời<br>Trái đất quay quanh mặt trời<br>Mỗi năm chúng ta lại được<br>Đi quanh mặt trời một lần</p></div>' +
    '<div><h5>A trip around the sun</h5><p>A trip around the sun<br>A trip around the sun<br>Every year we make<br>A trip around the sun</p></div></div>';

  function guidePages(o){
    var e = o.e, nm = o.name || '……………', th = o.th, tu = +o.tuoi, c = '#e8a21f', pr = 'Sinh nhật Montessori · giáo án';
    var st = '';
    for (var y = 1; y <= tu; y++) st += '<p><span class="bl">Vòng ' + y + ':</span> ' + e(nm) + ' tròn ' + y + ' tuổi. ' + (y === 1 ? 'Con biết lẫy, biết bò, tập những bước đi đầu tiên… ' : 'Năm ấy con ') + '…………………………………</p>';
    var p1 = { c: c, r: pr + ' (1/3)', h: function(){
      return '<div class="mt-g snm-g" style="--sc:#d9822b;--bg:#fff5e3">' +
        '<div class="snm-hd"><div><h2><small>Giáo án · Nghi thức Mừng sự sống (Montessori)</small>Sinh nhật Montessori: bé đi vòng quanh mặt trời</h2>' +
        '<div class="snm-meta"><span>Độ tuổi: 2 đến 6 tuổi</span><span>Thời lượng: 15 đến 20 phút</span><span>Hình thức: cả lớp, ngồi vòng tròn</span><span>YCCĐ: NT 4.7, TX 1.1</span></div></div>' +
        '<div class="snm-ic">' + realSun() + o.svg('qua_dia_cau') + '</div></div>' +
        '<p>Trái đất đi hết một vòng quanh mặt trời là một năm. Mỗi vòng bé cầm trái đất đi là một tuổi. Nghi thức giúp trẻ cảm nhận thời gian, thấy mình lớn lên từng năm, biết ơn gia đình và biết chúc mừng bạn.</p>' +
        '<div><h4>1. Mục tiêu</h4><div class="mt-3">' +
          '<div><h5>Kiến thức</h5><p>Trẻ biết trái đất quay quanh mặt trời, đi hết một vòng là một năm. Trẻ biết 1 năm có 12 tháng, 4 mùa; biết tháng sinh của mình thuộc mùa nào.</p></div>' +
          '<div><h5>Kỹ năng</h5><p>Đếm số vòng tương ứng với số tuổi. Lắng nghe, kể lại một điều về bản thân. Hát đúng nhịp, đi chậm theo vòng tròn, giữ trật tự.</p></div>' +
          '<div><h5>Thái độ</h5><p>Tự hào về bản thân, biết ơn bố mẹ. Vui vẻ chúc mừng bạn, kiên nhẫn chờ đến lượt.</p></div></div>' +
          '<div class="snm-mo"><div><b>Mục tiêu trực tiếp</b>Hiểu một năm là một vòng trái đất quanh mặt trời; tuổi của mình bằng số vòng đã đi.</div>' +
          '<div><b>Mục tiêu gián tiếp</b>Nền tảng cho khái niệm thời gian, lịch, lịch sử bản thân; chuẩn bị cho bài ngày đêm, các mùa.</div>' +
          '<div><b>Điểm hứng thú</b>Bé cầm trái đất bước vòng cuối, cả lớp đếm to số tuổi; ảnh của bé qua từng năm.</div>' +
          '<div><b>Kiểm soát lỗi</b>Số trên thẻ tháng và màu mùa giúp trẻ tự kiểm tra khi bày vòng; số ảnh bằng số vòng.</div></div></div>' +
        '<div class="snm-2"><div><h4>2. Đồ dùng</h4><ul>' +
          '<li>Thẻ mặt trời đặt giữa vòng (1 tờ hoặc ghép 4 tờ A4)</li><li>12 thẻ tháng dài 8 × 21 cm, 4 thẻ mùa</li><li>Quả địa cầu nhỏ hoặc thẻ trái đất cho bé cầm</li>' +
          '<li>Thảm tròn hoặc dây vẽ vòng elip trên sàn</li><li>Nến điện đặt cạnh mặt trời</li><li>Mỗi năm 1 ảnh của bé (bố mẹ gửi), xếp theo tuổi</li><li>Thẻ “Chúc mừng sinh nhật” có tên bé, nhạc bài hát</li></ul>' +
        '<h4 style="margin-top:14px">3. Chuẩn bị</h4><ul class="snm-tl">' +
          '<li><b>Trước 1 tuần:</b> gửi thư cho bố mẹ (tờ “Thư gửi bố mẹ”), xin ảnh và vài dòng kể mỗi năm.</li>' +
          '<li><b>Trước 1 ngày:</b> cô viết lời kể từ thông tin bố mẹ, xếp ảnh theo năm, tập bài hát với cả lớp.</li>' +
          '<li><b>Sáng hôm đó:</b> bày vòng, thử nến điện, đặt ảnh theo thứ tự ở khay cạnh cô.</li></ul></div>' +
        '<div class="snm-ring"><h4>4. Sơ đồ bày vòng</h4>' + ringSvg() +
          '<p>Mặt trời ở giữa. 12 thẻ tháng xếp tỏa ra như tia nắng, tháng 1 ở vị trí 12 giờ, các tháng tiếp theo đi ngược chiều kim đồng hồ: đúng chiều trái đất quay quanh mặt trời khi nhìn từ phía trên. 4 thẻ mùa ở vòng ngoài. Nét đứt là lối bé đi.</p></div></div>' +
        '</div>'; } };
    var steps = [
      ['Ổn định', '2 phút', 'Cô bật nến điện cạnh mặt trời, mời cả lớp ngồi quanh vòng.', 'Hôm nay mình mừng sinh nhật bạn ' + nm + '.'],
      ['Mặt trời và trái đất', '2 phút', 'Cô giơ quả địa cầu, im lặng đi chậm một vòng làm mẫu rồi mới nói.', 'Đây là mặt trời. Đây là trái đất. Trái đất đi một vòng quanh mặt trời là một năm.'],
      ['Tháng và mùa', '2 phút', 'Cô chỉ từng thẻ tháng, cả lớp đếm từ 1 đến 12. Mời bé đứng ở thẻ tháng sinh.', 'Tháng ' + th + ' là mùa gì?'],
      ['Ngày bé chào đời', '2 phút', 'Cô kể đoạn mở đầu, cho cả lớp xem ảnh sơ sinh.', 'Ngày ấy ' + nm + ' chưa đi vòng nào.'],
      ['Đi vòng quanh mặt trời', '1 đến 2 phút mỗi vòng', 'Bé cầm trái đất bằng hai tay, đi chậm một vòng ngược chiều kim đồng hồ (theo chiều mũi tên trên sơ đồ). Cả lớp hát “Trái đất quay quanh mặt trời”, hết bài là hết một vòng. Bé dừng ở tháng sinh, cả lớp đếm to số tuổi. Cô kể năm đó, cho xem ảnh. Lặp lại đến đủ số tuổi.', 'Một tuổi!'],
      ['Chúc mừng', '2 phút', 'Cô tặng bé thẻ “Chúc mừng sinh nhật”. Cả lớp hát mừng hoặc hát “A trip around the sun”. Bé tắt nến điện, nói lời cảm ơn hoặc điều ước.', '' + nm + ' tròn ' + tu + ' tuổi. Con muốn cảm ơn ai?'],
      ['Trò chuyện', '2 phút', 'Cô hỏi 2 đến 3 câu gợi mở (tờ 3), mời vài bạn chúc mừng.', 'Ai muốn chúc bạn?'],
      ['Kết thúc', '1 phút', 'Bé mời một bạn cùng cất thẻ vào khay. Cô chụp ảnh nghi thức gửi bố mẹ.', 'Cảm ơn các con.']
    ];
    var p2 = { c: c, r: pr + ' (2/3)', h: function(){
      return '<div class="mt-g snm-g" style="--sc:#d9822b;--bg:#fff5e3">' +
        '<h2><small>Giáo án · Sinh nhật Montessori</small>5. Tiến trình nghi thức</h2>' +
        '<div class="snm-steps">' + steps.map(function(s, i){ return '<div><b class="n">' + (i + 1) + '</b><div><h5>' + e(s[0]) + ' <em>' + e(s[1]) + '</em></h5><p>' + e(s[2]) + '</p><p class="snm-say">Cô: “' + e(s[3]) + '”</p></div></div>'; }).join('') + '</div>' +
        '<div><h4>6. Bài hát khi bé đi vòng</h4>' + SONG +
        '<p class="snm-sm">Hát chậm theo bước chân bé, mỗi lần hát trọn bài là một vòng. Lớp song ngữ hát lời tiếng Việt khi đi vòng, lời tiếng Anh khi chúc mừng.</p></div>' +
        '</div>'; } };
    var p3 = { c: c, r: pr + ' (3/3)', h: function(){
      return '<div class="mt-g snm-g" style="--sc:#d9822b;--bg:#fff5e3">' +
        '<h2><small>Giáo án · Sinh nhật Montessori</small>7. Lời kể mẫu' + (o.name ? ' cho ' + e(o.name) : '') + '</h2>' +
        '<div class="mt-story"><p>Hôm nay là ngày rất đặc biệt của bạn <b>' + e(nm) + '</b>. Vào một ngày tháng ' + e(th) + ', cách đây ' + tu + ' năm, ' + e(nm) + ' chào đời. Bố mẹ ôm con vào lòng, hạnh phúc vô cùng.</p>' + st +
          '<p>Hôm nay ' + e(nm) + ' tròn ' + tu + ' tuổi. Cả lớp cùng hát mừng sinh nhật bạn nhé!</p></div>' +
        '<div class="snm-2"><div class="mt-box"><h4>8. Câu hỏi gợi mở</h4><ul><li>Trái đất đi một vòng quanh mặt trời hết bao lâu?</li><li>' + e(nm) + ' sinh tháng mấy, mùa nào?</li><li>Bạn đã đi mấy vòng quanh mặt trời?</li><li>Năm sau ' + e(nm) + ' sẽ mấy tuổi?</li><li>Con nhớ điều gì khi con còn bé?</li><li>Tháng sinh của con ở đâu trên vòng?</li></ul></div>' +
          '<div class="mt-box"><h4>9. Điều chỉnh theo độ tuổi</h4><ul><li><b>2 đến 3 tuổi:</b> rút còn 8 đến 10 phút, cô dắt tay bé đi vòng, mỗi năm kể 1 câu kèm ảnh.</li><li><b>3 đến 4 tuổi:</b> đủ các bước, bé tự cầm trái đất, cả lớp đếm vòng.</li><li><b>5 đến 6 tuổi:</b> bé tự kể một điều về mình mỗi năm, các bạn đặt câu hỏi, hát cả lời tiếng Anh.</li></ul></div></div>' +
        '<div class="snm-2"><div class="mt-box"><h4>10. Lưu ý</h4><ul><li>Dùng nến điện, không dùng lửa thật.</li><li>Gia đình chưa có ảnh: dùng tranh bé tự vẽ hoặc chỉ kể.</li><li>Giữ nghi thức trong 15 đến 20 phút.</li><li>Bé ngại thì mời một bạn thân đi cùng.</li><li>Tôn trọng hoàn cảnh riêng của gia đình, chỉ kể điều bố mẹ đã đồng ý.</li></ul></div>' +
          '<div class="mt-box"><h4>11. Bài trước, bài sau, mở rộng</h4><ul><li><b>Nên học trước:</b> mặt trời và trái đất (quả địa cầu đất, nước), bài hát và lịch 12 tháng của lớp.</li><li><b>Bài tiếp theo:</b> dòng thời gian của bé; ngày và đêm; vì sao có các mùa (5 đến 6 tuổi).</li><li>Để vòng ở góc văn hoá cả tuần cho trẻ tự bày, tự kiểm tra.</li><li>Ghi tên các bạn vào ô “Các bạn sinh tháng…”; bé làm sổ ảnh “Em lớn lên”.</li></ul></div></div>' +
        '<div class="mt-box"><h4>12. Quan sát sau hoạt động</h4><table class="mt-tb snm-ev"><colgroup><col style="width:52%"><col></colgroup><tr><th>Điều cô quan sát</th><th>Ghi chép của cô</th></tr>' +
          ['Trẻ nói gì về trái đất, mặt trời, một năm', 'Bé sinh nhật đếm vòng, kể về mình ra sao', 'Cả lớp chờ đợi, hát theo, chú ý thế nào', 'Lời chúc trẻ tự nói với bạn'].map(function(x){ return '<tr><td>' + x + '</td><td></td></tr>'; }).join('') + '</table></div>' +
        '</div>'; } };
    return [p1, p2, p3];
  }

  function letterPages(o){
    var e = o.e, nm = o.name || '……………', tu = +o.tuoi, rows = '', rh = Math.min(120, Math.floor(620 / (tu + 1)));
    for (var y = 0; y <= tu; y++) rows += '<tr style="height:' + rh + 'px"><td>' + (y ? 'Năm ' + y : 'Ngày chào đời') + '</td><td>' + (y ? 'tròn ' + y + ' tuổi' : '0 tuổi') + '</td><td></td></tr>';
    return [{ c: '#e8a21f', r: 'Sinh nhật Montessori · thư gửi bố mẹ', h: function(){
      return '<div class="mt-g snm-g snm-letter" style="--sc:#d9822b;--bg:#fff5e3">' +
        '<div class="snm-hd"><h2><small>Thư gửi bố mẹ</small>Mời bố mẹ cùng chuẩn bị Sinh nhật Montessori cho bé ' + e(nm) + '</h2><div class="snm-ic">' + realSun() + o.svg('qua_dia_cau') + '</div></div>' +
        '<p>Kính gửi bố mẹ bé <b>' + e(nm) + '</b>,</p>' +
        '<p>Nhân dịp bé tròn ' + tu + ' tuổi vào tháng ' + e(o.th) + ', lớp sẽ tổ chức nghi thức Sinh nhật Montessori. Bé cầm trái đất đi vòng quanh mặt trời, mỗi vòng là một năm bé lớn lên. Cô sẽ kể lại câu chuyện của bé qua từng năm để cả lớp cùng chúc mừng.</p>' +
        '<p>Để câu chuyện thật gần gũi, bố mẹ giúp cô:</p><ul><li>Mỗi năm 1 ảnh của bé, ghi tuổi ở mặt sau (ảnh in hoặc gửi qua Zalo của lớp).</li><li>Vài dòng về điều đáng nhớ của năm đó: bé biết đi, nói câu đầu tiên, có em, đi học…</li></ul>' +
        '<table class="mt-tb snm-tb"><colgroup><col style="width:190px"><col style="width:150px"><col></colgroup><tr><th>Năm</th><th>Tuổi</th><th>Điều đáng nhớ của bé</th></tr>' + rows + '</table>' +
        '<p>Bố mẹ gửi lại cô trước ngày: …………………… Ảnh in sẽ được trả lại sau buổi lễ. Nếu bố mẹ muốn dự, xin báo cô trước để lớp sắp xếp.</p>' +
        '<div class="snm-sign"><div>Phụ huynh<br><i>(ký, ghi rõ họ tên)</i></div><div>Giáo viên chủ nhiệm<br><i>(ký, ghi rõ họ tên)</i></div></div>' +
        '</div>'; } }];
  }

  /* ---------- 4 mùa: chữ thật to đậm, minh hoạ tối giản một màu ---------- */
  function seasonIcon(i, c){
    var b = '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">', k, a, p = '';
    if (i === 0) { for (k = 0; k < 5; k++){ a = k * 72 * Math.PI / 180; p += '<circle cx="' + (100 + Math.sin(a) * 38).toFixed(1) + '" cy="' + (100 - Math.cos(a) * 38).toFixed(1) + '" r="34" fill="' + c + '"/>'; }
      return b + p + '<circle cx="100" cy="100" r="22" fill="#fff"/></svg>'; }
    if (i === 1) { for (k = 0; k < 12; k++){ a = k * Math.PI / 6; p += '<path d="M' + (100 + Math.cos(a) * 54).toFixed(1) + ' ' + (100 + Math.sin(a) * 54).toFixed(1) + 'L' + (100 + Math.cos(a) * 82).toFixed(1) + ' ' + (100 + Math.sin(a) * 82).toFixed(1) + '"/>'; }
      return b + '<g stroke="' + c + '" stroke-width="13" stroke-linecap="round">' + p + '</g><circle cx="100" cy="100" r="40" fill="' + c + '"/></svg>'; }
    if (i === 2) return b + '<g transform="rotate(-35 100 100)"><path d="M100 22C150 52 150 140 100 178C50 140 50 52 100 22Z" fill="' + c + '"/><path d="M100 50V196" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M100 92l-22-16M100 124l22-16M100 150l-20-14" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g></svg>';
    for (k = 0; k < 3; k++){ a = k * 60; p += '<g transform="rotate(' + a + ' 100 100)"><path d="M100 20V180"/><path d="M100 46l-20-18M100 46l20-18M100 154l-20 18M100 154l20 18"/></g>'; }
    return b + '<g stroke="' + c + '" stroke-width="13" stroke-linecap="round" fill="none">' + p + '</g></svg>';
  }
  function earthIcon(){ return '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="100" r="78" fill="#4aa3df"/><path d="M58 62c22-18 48-10 44 12s-26 18-34 40c-10-10-24-30-10-52zM118 112c18-6 38 2 34 22-12 14-30 14-40 6-2-12-2-20 6-28zM112 40c14-4 30 2 36 14-10 6-26 6-36-2z" fill="#7cc576"/></svg>'; }
  function seasonPages(o){
    var e = o.e, D = o.D, cells = D.MUA.map(function(m, i){ var k = SEA[i];
      return '<div><div class="sn4" style="--pc:' + k.c + ';--pt:' + k.t + ';--pb:' + k.bg + '"><div class="sn4-ic">' + seasonIcon(i, k.c) + '</div><div class="sn4-t">' + e(m.t) + '</div><div class="sn4-s">' + e(m.th) + '</div></div></div>'; });
    cells.push('<div><div class="sn4" style="--pc:#3a93cf;--pt:#2a78b8;--pb:#e8f3fb"><div class="sn4-ic">' + earthIcon() + '</div><div class="sn4-t">trái đất</div><div class="sn4-s">bé cầm khi đi vòng</div></div></div>');
    cells.push('<div><div class="sn4" style="--pc:#e0608a;--pt:#c94374;--pb:#fdeaf1"><div class="sn4-s" style="margin:0 0 8px;font-size:30px">Chúc mừng sinh nhật</div><div class="sn4-t sn4-nm">' + (o.name ? e(o.name) : '<span></span>') + '</div><div class="sn4-s">tròn ' + e(o.tuoi) + ' tuổi</div></div></div>');
    return [{ c: '#e8a21f', r: 'Sinh nhật Montessori · 4 mùa, trái đất', h: function(){ return '<div class="mt-grid" style="grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(3,529px)">' + cells.join('') + '</div>'; } }];
  }
  window.SNM = { STYLES: STYLES, monthPages: monthPages, guidePages: guidePages, letterPages: letterPages, seasonPages: seasonPages };
})();
