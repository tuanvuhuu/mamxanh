/* Banner fanpage – 5 bố cục mới theo mẫu chị Hằng chọn (29/10/2026):
   anh-tron (khung ảnh tròn, tiêu đề trên dải màu), khoi-song (ảnh viền sóng + khối màu),
   o-gia (ô ưu đãi lớn + khung ảnh nghiêng), cau-vong (cầu vồng, mây), nua-anh (ảnh lớn một nửa).
   Ảnh do trường tải lên; chưa có ảnh thì khung hiện tranh minh hoạ của chủ đề. */
(function(){
  var B = window.BNPRIM, A = window.BNART, G = B.G, lt = B.lt, dk = B.dk, mix = B.mix, dot = B.dot, n = B.n;

  function lum(c){ var x = B.mix(c, c, 0).replace('#', ''); return (parseInt(x.substr(0, 2), 16) * .299 + parseInt(x.substr(2, 2), 16) * .587 + parseInt(x.substr(4, 2), 16) * .114) / 255; }
  /* màu đậm đủ để chữ trắng đọc rõ */
  function strong(c){ var t = 0; while (lum(c) > .6 && t < 3) { c = dk(c, .1); t++; } return c; }
  /* chọn màu tươi trong bảng đã đủ đậm cho chữ trắng; không làm tối màu sáng (tránh màu nâu đục) */
  function pick(list, fb){ for (var i = 0; i < list.length; i++) if (list[i] && lum(list[i]) <= .64) return list[i]; return strong(fb || list[0]); }
  function svg(W, H, s){ return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" style="display:block">' + s + '</svg>'; }

  /* đường cong kín mượt qua các điểm (catmull-rom) */
  function smooth(pts){
    var d = 'M' + n(pts[0][0]) + ' ' + n(pts[0][1]), m = pts.length;
    for (var i = 0; i < m; i++) {
      var p0 = pts[(i - 1 + m) % m], p1 = pts[i], p2 = pts[(i + 1) % m], p3 = pts[(i + 2) % m];
      d += 'C' + n(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + n(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + n(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + n(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + n(p2[0]) + ' ' + n(p2[1]);
    }
    return d + 'Z';
  }
  function blob(cx, cy, r, seed, k){
    var rr = B.rnd(seed || 3), pts = [], m = 9;
    for (var i = 0; i < m; i++) { var a = i / m * Math.PI * 2, q = r * (1 - (k || .16) + rr() * (k || .16) * 2); pts.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]); }
    return smooth(pts);
  }

  /* quả địa cầu và máy bay giấy – họa tiết "Ready for future" của RMON */
  function globe(r, sea, land){
    var i = B.id('gl');
    return B.D(B.rgB(i, lt(sea, .35), sea, .35, .3)) + '<circle r="' + r + '" fill="url(#' + i + ')"/>' +
      '<path d="M' + n(-r * .62) + ' ' + n(-r * .55) + 'c' + n(r * .3) + ' ' + n(-r * .2) + ' ' + n(r * .55) + ' ' + n(-r * .05) + ' ' + n(r * .5) + ' ' + n(r * .2) + 's' + n(-r * .35) + ' ' + n(r * .2) + ' ' + n(-r * .2) + ' ' + n(r * .45) + 's' + n(-r * .45) + ' ' + n(r * .05) + ' ' + n(-r * .55) + ' ' + n(-r * .15) + 'z" fill="' + land + '"/>' +
      '<path d="M' + n(r * .2) + ' ' + n(r * .1) + 'c' + n(r * .25) + ' ' + n(-r * .1) + ' ' + n(r * .5) + ' ' + n(r * .05) + ' ' + n(r * .45) + ' ' + n(r * .3) + 's' + n(-r * .25) + ' ' + n(r * .4) + ' ' + n(-r * .45) + ' ' + n(r * .35) + 's' + n(-r * .1) + ' ' + n(-r * .5) + ' 0 ' + n(-r * .65) + 'z" fill="' + land + '"/>' +
      '<ellipse rx="' + n(r * 1.45) + '" ry="' + n(r * .32) + '" fill="none" stroke="' + lt(sea, .55) + '" stroke-width="' + n(r * .1) + '" transform="rotate(-18)"/>' + dot(-r * .35, -r * .4, r * .16, '#fff', .45);
  }
  function plane(w, c){
    return '<path d="M0 0L' + w + ' ' + n(-w * .42) + 'L' + n(w * .42) + ' ' + n(w * .1) + 'Z" fill="' + c + '"/><path d="M' + n(w * .42) + ' ' + n(w * .1) + 'L' + w + ' ' + n(-w * .42) + 'L' + n(w * .5) + ' ' + n(w * .3) + 'Z" fill="' + dk(c, .18) + '"/><path d="M0 0L' + n(w * .42) + ' ' + n(w * .1) + 'L' + n(w * .3) + ' ' + n(w * .36) + 'Z" fill="' + lt(c, .25) + '"/>' +
      '<path d="M' + n(-w * .2) + ' ' + n(w * .25) + 'q' + n(-w * .6) + ' ' + n(w * .5) + ' ' + n(-w * 1.3) + ' ' + n(w * .15) + '" stroke="' + c + '" stroke-width="' + n(w * .04) + '" stroke-dasharray="' + n(w * .1) + ' ' + n(w * .08) + '" fill="none" stroke-linecap="round" opacity=".7"/>';
  }


  /* ---------- Hình vẽ thật trong img/art (vẽ bằng AI, chị Hằng duyệt) ---------- */
  var AM = {"C01-truong-hoc":[432,350],"C02-sach-but-abc":[387,310],"C03-den-ong-sao":[343,378],"C04-trang-tho-banh":[431,359],"C05-bo-hoa":[381,361],"C06-sach-trai-tim":[385,271],"C07-cay-thong":[395,401],"C08-nguoi-tuyet":[410,347],"C09-phao-hoa":[389,387],"C10-dong-ho-bong-bay":[381,389],"C11-li-xi-banh-chung":[389,326],"C12-de-con":[331,371],"C13-bo-tulip":[407,376],"C14-hop-qua-tim":[437,325],"C15-chum-bong-bay":[356,368],"C16-dieu":[310,331],"C17-bang-tot-nghiep":[369,273],"C18-mu-tung":[403,349],"C19-mat-troi-dua":[420,346],"C20-phao-kem-bong":[423,287],"C21-cong-truong":[437,316],"C22-be-va-ba-me":[432,361],"C23-bang-den":[393,354],"C24-the-giam-gia":[335,328],"C25-hop-qua-mo":[394,338],"C26-bang-mau":[385,327],"C27-be-boi":[433,313],"C28-loa":[384,318],"F01-khung-polaroid":[331,350],"F03-huy-chuong":[567,700],"F04-cup":[700,677],"F05-ruy-bang":[474,208],"F06-khung-nhan":[377,320],"F07-day-co":[435,171],"F10-sao-lap-lanh":[233,258],"G01-mu-tot-nghiep-mn":[413,321],"G02-bang-cuon-mn":[387,291],"G03-vong-nguyet-que-mn":[394,362],"G04-sach-mu-mn":[425,360],"G05-cu-meo-mn":[376,346],"G06-bo-hoa-mn":[395,394],"G07-bong-bay-mn":[361,376],"G08-be-tung-mu-mn":[437,378],"G09-balo-lop-1-mn":[428,320],"H01-hoa-goc":[745,654],"H02-day-la":[693,424],"H03-canh-dao":[701,442],"H04-canh-mai":[750,460],"K01-be-trai-vay-tay":[575,1000],"K02-be-gai-vay-tay":[613,1000],"K02b-be-gai-vay-tay-ao-xanh":[648,1000],"K03-be-trai-reo":[250,329],"K04-be-gai-nhay":[276,351],"K05-hai-be-nam-tay":[380,356],"K06-be-doc-sach":[234,321],"K07-be-deo-balo":[211,354],"K08-co-giao":[192,354],"K09-co-om-be":[306,369],"K10-be-tot-nghiep":[257,386],"K11-be-ao-dai":[280,351],"K12-be-thap-hong":[404,386],"L01-me-om-be-tim":[437,399],"L02-be-tang-hoa-co-tim":[409,399],"L03-be-cam-thiep-tim":[436,375],"L04-bo-tulip-tim":[434,400],"L05-bo-hoa-tim":[430,400],"L06-hop-qua-tim":[418,400],"L07-tach-tra-tim":[435,398],"L08-trai-tim-tim":[401,390],"L09-binh-hoa-tim":[410,384],"M01-me-om-be-mn":[427,399],"M02-be-tang-hoa-co-mn":[392,395],"M03-be-cam-thiep-mn":[317,361],"M04-bo-tulip-mn":[405,376],"M05-hoa-mau-don-mn":[437,330],"M06-hop-qua-mn":[371,350],"M07-tach-tra-mn":[432,345],"M08-trai-tim-mn":[342,299],"M09-binh-hoa-tim-mn":[432,393],"N03-may-nho":[291,188],"N03-may-to":[639,398],"N03-may-vua":[444,288],"N04-not-nhac-1":[267,291],"N04-not-nhac-2":[340,310],"N04-not-nhac-3":[256,309],"N04-not-nhac-4":[261,313],"N04-not-nhac-5":[326,283],"N04-not-nhac-6":[260,289],"N04-not-nhac-7":[237,306],"N04-not-nhac-8":[372,293],"P01-may-bay-giay-mn":[338,237],"P02-khinh-khi-cau-mu-mn":[353,451],"P03-qua-dia-cau-mn":[401,356],"P04-chu-oh-the-places":[410,392],"P05-be-phong-may-bay-mn":[388,379],"P06-va-li-mn":[396,305],"P07-la-ban-mn":[398,324],"P08-con-duong-mn":[382,347],"P09-may-may-bay-mn":[383,260],"P10-duong-bay-vang":[293,207],"Q01-chi-hang-mn":[385,390],"Q02-trang-ram-mn":[352,347],"Q03-den-troi-mn":[235,362],"Q04-canh-den-long-mn":[319,382],"Q05-tho-banh-mn":[412,312],"Q06-ba-be-ruoc-den-mn":[579,284],"Q07-tho-may-mn":[340,272],"Q08-mat-na-mn":[372,226],"Q09-dau-lan-mn":[320,253],"Q10-trong-mn":[215,194],"Q11-mua-roi-bong-mn":[398,238],"Q12-thuyen-sen-mn":[398,225],"Q13-mam-co-trung-thu-mn":[350,240],"Q14-den-ca-tho-mn":[276,256],"Q15-cuoi-cau-ca-mn":[322,265],"Q16-den-ong-sao-mn":[375,389],"Q17-den-ca-chep-mn":[417,394],"Q18-banh-tra-mn":[437,365],"Q19-hai-be-cam-den-mn":[429,352],"Q20-cuoi-cay-da-mn":[404,390],"R01-be-phi-cong":[1000,766],"R01b-be-phi-cong-ao-trang":[1000,779],"R02-dia-cau-cong-trinh":[1400,928],"R03-qua-dia-cau":[288,288],"R04-khinh-khi-cau":[279,348],"R05-may-bay-giay":[367,249],"R06-ten-lua":[290,349],"R07-hanh-tinh":[400,268],"R08-bo-cau":[375,390],"R09-tay-om-trai-dat":[313,281],"R10-mu-tot-nghiep":[374,269],"S01-dia-cau-xanh-cam":[427,321],"S02-khinh-khi-cau-xanh-cam":[366,435],"S03-be-phi-cong-xanh-cam":[402,360],"S04-goc-la-xanh-cam":[418,391],"S05-day-vien-xanh-cam":[675,140],"S06-con-dau-xanh-cam":[271,335],"S07-may-bay-giay-xanh-cam":[411,318],"S08-may-khinh-khi-cau-xanh-cam":[428,309],"S09-vong-nguyet-que-xanh-cam":[380,374],"T01-canh-dao-mn":[352,273],"T02-canh-mai-mn":[363,266],"T03-de-khan-do-mn":[319,303],"T04-de-nhay-mn":[270,333],"T05-noi-banh-chung-mn":[384,352],"T06-bo-con-dap-xe-mn":[455,398],"T07-mam-co-tet-mn":[451,339],"T08-li-xi-mn":[306,239],"T09-cay-quat-mn":[330,278],"T10-den-long-mn":[294,278],"T11-banh-chung-mn":[329,238],"T12-be-o-an-quan-mn":[540,284],"T13-phao-mn":[189,246],"T14-de-nam-mn":[317,264],"T15-dua-hau-mn":[218,247],"T16-banh-chung-li-xi-mn":[419,381],"T17-hai-be-ao-dai-mn":[418,357],"T18-mam-ngu-qua-mn":[381,345],"T19-de-dung-mn":[335,358]};
  /* dịp mùa nóng: bé phi công áo trắng khăn đỏ; mùa lạnh: áo khoác nâu */
  var SUMMER = { 'khai-giang': 1, 'trung-thu': 1, '1-6': 1, 'ra-truong': 1, 'chao-he': 1, 'lop-he': 1, 'tuyen-sinh': 1, 'ngay-hoi': 1 };
  var K = function(c){ return { 'K01': 'K01-be-trai-vay-tay', 'K02': 'K02-be-gai-vay-tay', 'K02b': 'K02b-be-gai-vay-tay-ao-xanh', 'K03': 'K03-be-trai-reo', 'K04': 'K04-be-gai-nhay', 'K05': 'K05-hai-be-nam-tay', 'K06': 'K06-be-doc-sach', 'K07': 'K07-be-deo-balo', 'K08': 'K08-co-giao', 'K09': 'K09-co-om-be', 'K10': 'K10-be-tot-nghiep', 'K11': 'K11-be-ao-dai', 'K12': 'K12-be-thap-hong', 'C22': 'C22-be-va-ba-me', 'C27': 'C27-be-boi', 'T17': 'T17-hai-be-ao-dai-mn', 'M01': 'M01-me-om-be-mn', 'M02': 'M02-be-tang-hoa-co-mn', 'M03': 'M03-be-cam-thiep-mn', 'Q06': 'Q06-ba-be-ruoc-den-mn', 'Q19': 'Q19-hai-be-cam-den-mn' }[c]; };
  var P2 = { balloon: 'R04-khinh-khi-cau', plane: 'R05-may-bay-giay', rocket: 'R06-ten-lua', planet: 'R07-hanh-tinh', dove: 'R08-bo-cau', earth: 'R09-tay-om-trai-dat', globe: 'R03-qua-dia-cau', cap: 'R10-mu-tot-nghiep', kite: 'C16-dieu', star: 'F10-sao-lap-lanh', cup: 'F04-cup', medal: 'F03-huy-chuong', flower: 'H01-hoa-goc', peach: 'H03-canh-dao', mai: 'H04-canh-mai', vine: 'H02-day-la', flags: 'F07-day-co', school: 'C01-truong-hoc', books: 'C02-sach-but-abc', lantern: 'C03-den-ong-sao', moon: 'C04-trang-tho-banh', bouquet: 'C05-bo-hoa', heartbook: 'C06-sach-trai-tim', xtree: 'C07-cay-thong', snowman: 'C08-nguoi-tuyet', fireworks: 'C09-phao-hoa', clock: 'C10-dong-ho-bong-bay', lixi: 'C11-li-xi-banh-chung', goat: 'C12-de-con', tulip: 'C13-bo-tulip', heartbox: 'C14-hop-qua-tim', balloons: 'C15-chum-bong-bay', diploma: 'C17-bang-tot-nghiep', caps: 'C18-mu-tung', sun: 'C19-mat-troi-dua', beach: 'C20-phao-kem-bong', gate: 'C21-cong-truong', board: 'C23-bang-den', tag: 'C24-the-giam-gia', giftopen: 'C25-hop-qua-mo', palette: 'C26-bang-mau', megaphone: 'C28-loa', wcap: 'G01-mu-tot-nghiep-mn', wdiploma: 'G02-bang-cuon-mn', wlaurel: 'G03-vong-nguyet-que-mn', wbooks: 'G04-sach-mu-mn', wowl: 'G05-cu-meo-mn', wbouquet: 'G06-bo-hoa-mn', wballoons: 'G07-bong-bay-mn', wtoss: 'G08-be-tung-mu-mn', wbag: 'G09-balo-lop-1-mn', tquat: 'T09-cay-quat-mn', tlantern: 'T10-den-long-mn', tlixi: 'T08-li-xi-mn', tgoat: 'T03-de-khan-do-mn', mtulip: 'M04-bo-tulip-mn', mpeony: 'M05-hoa-mau-don-mn', mgift: 'M06-hop-qua-mn', mhearts: 'M08-trai-tim-mn', qmoon: 'Q02-trang-ram-mn', qstar: 'Q16-den-ong-sao-mn', qcarp: 'Q17-den-ca-chep-mn', qrabbit: 'Q05-tho-banh-mn', qlion: 'Q09-dau-lan-mn' };
  var TA = {
    _: [['K01', 'K02'], ['balloon', 'star']],
    'khai-giang': [['K07', 'K05', 'K01'], ['school', 'books']],
    'trung-thu': [['Q19', 'Q06'], ['qstar', 'qrabbit']],
    '20-11': [['M02', 'K09'], ['bouquet', 'heartbook']],
    'giang-sinh': [['K01', 'K02b'], ['xtree', 'snowman']],
    'tet-duong-lich': [['K03', 'K04'], ['fireworks', 'clock']],
    'tet-nguyen-dan': [['T17', 'K11'], ['tgoat', 'tquat']],
    '8-3': [['M01', 'M03'], ['mtulip', 'mgift']],
    '1-6': [['K03', 'K04', 'K05'], ['balloons', 'kite']],
    'ra-truong': [['K10', 'K03'], ['wbooks', 'wballoons']],
    'chao-he': [['K03', 'K04'], ['sun', 'beach']],
    'tuyen-sinh': [['C22', 'K05', 'K12'], ['gate', 'school']],
    'ngay-hoi': [['K12', 'K06', 'K05'], ['board', 'balloons']],
    'uu-dai': [['K01', 'K02'], ['tag', 'giftopen']],
    'lop-he': [['K06', 'C27', 'K04'], ['palette', 'sun']],
    'tuyen-dung': [['K08', 'K09'], ['megaphone', 'star']]
  };
  function kids(ctx){ return (TA[ctx.k] || TA._)[0].map(K); }
  function props(ctx){ return (TA[ctx.k] || TA._)[1].map(function(x){ return P2[x]; }); }
  function pilot(ctx){ return SUMMER[ctx.k] ? 'R01b-be-phi-cong-ao-trang' : 'R01-be-phi-cong'; }
  function note(j){ return 'N04-not-nhac-' + ((j % 8) + 1); }
  /* đặt hình: neo a = 'cb' giữa-đáy (mặc định), 'cc' giữa, 'lt' trái-trên; o.r xoay, o.fx lật ngang */
  function im(ctx, nm, x, y, w, o){
    o = o || {}; var z = AM[nm]; if (!z) return '';
    var hh = w * z[1] / z[0], a = o.a || 'cb';
    var l = a[0] === 'c' ? x - w / 2 : a[0] === 'l' ? x : x - w, t = a[1] === 'b' ? y - hh : a[1] === 'c' ? y - hh / 2 : y;
    var tf = (o.fx ? 'scaleX(-1) ' : '') + (o.r ? 'rotate(' + o.r + 'deg)' : '');
    ctx.imgs.push('<img class="b2-im" src="img/art/' + nm + '.webp" alt="" style="left:' + n(l) + 'px;top:' + n(t) + 'px;width:' + n(w) + 'px;height:' + n(hh) + 'px' + (tf ? ';transform:' + tf : '') + (o.op != null ? ';opacity:' + o.op : '') + '">');
    return '';
  }
  /* bề rộng để hình vừa khung w × h */
  function fitW(nm, w, h){ var z = AM[nm]; return z ? Math.min(w, h * z[0] / z[1]) : w; }
  function notesAt(ctx, list){ list.forEach(function(q, j){ im(ctx, note(j + (q[3] || 0)), q[0], q[1], q[2], { a: 'cc', r: q[4] || 0 }); }); }

  /* ---------- Khung ảnh: ảnh trường hoặc tranh minh hoạ chủ đề ---------- */
  function illus(k, p, w, h){
    var t = A.T[k] || A.T['khai-giang'], sk = t.sky(p), ig = B.id('ig'), s = '';
    s += B.D(B.lgB(ig, lt(p.bg, .15), lt(p.bg2, .1))) + '<rect width="' + n(w) + '" height="' + n(h) + '" fill="url(#' + ig + ')"/>';
    var q = Math.min(w / 640, h / 540);
    s += G(sk[0], w * .2, h * .2, q * 1.1) + G(sk[1], w * .8, h * .18, q * 1.1);
    s += G(B.hills(w, h * .26, lt(p.leaf, .5), lt(p.leaf, .2), 5), 0, h);
    s += G(t.hero(p), w / 2, h * .975, q);
    return s;
  }
  /* shape: {c:[cx,cy,r]} hoặc {d:'path', box:[x,y,w,h]} */
  function photo(ctx, i, shape){
    var ic = B.id('cp'), bx = shape.c ? [shape.c[0] - shape.c[2], shape.c[1] - shape.c[2], shape.c[2] * 2, shape.c[2] * 2] : shape.box;
    var clip = shape.c ? '<circle cx="' + n(shape.c[0]) + '" cy="' + n(shape.c[1]) + '" r="' + n(shape.c[2]) + '"/>' : '<path d="' + shape.d + '"/>';
    var src = ctx.photos[i], inner;
    if (src) inner = '<image href="' + src + '" xlink:href="' + src + '" x="' + n(bx[0]) + '" y="' + n(bx[1]) + '" width="' + n(bx[2]) + '" height="' + n(bx[3]) + '" preserveAspectRatio="xMidYMid slice"/>';
    else {
      var ig = B.id('pg');
      inner = B.D(B.lgB(ig, lt(ctx.p.a1, .82), lt(ctx.p.a2 || ctx.p.a1, .7))) + '<rect x="' + n(bx[0]) + '" y="' + n(bx[1]) + '" width="' + n(bx[2]) + '" height="' + n(bx[3]) + '" fill="url(#' + ig + ')"/>';
      /* chưa có ảnh: đặt một bé vào giữa khung (vừa trong khung tròn hoặc chữ nhật) */
      var kk = kids(ctx), nm = kk[(ctx.ki = (ctx.ki || 0) + 1, ctx.ki - 1) % kk.length];
      var cxx = bx[0] + bx[2] / 2, side = shape.c ? shape.c[2] * 1.3 : Math.min(bx[2], bx[3]) * .82, cyy = shape.c ? shape.c[1] : bx[1] + bx[3] / 2;
      im(ctx, nm, cxx, cyy + side * .52, fitW(nm, side, side * 1.04));
    }
    return '<defs><clipPath id="' + ic + '">' + clip + '</clipPath></defs><g clip-path="url(#' + ic + ')">' + inner + '</g>';
  }
  function ringPhoto(ctx, i, cx, cy, r, ring, w){
    return '<circle cx="' + n(cx) + '" cy="' + n(cy + r * .05) + '" r="' + n(r + w * 1.6) + '" fill="#000" opacity=".08"/>' +
      '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r + w * 1.6) + '" fill="' + ring + '"/><circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r + w * .55) + '" fill="#fff"/>' + photo(ctx, i, { c: [cx, cy, r] });
  }

  /* ---------- Chữ ---------- */
  var e = function(t){ return window.MAU.esc(t); };
  var ICK = '<svg class="b2-ic" viewBox="0 0 24 24" width="1em" height="1em"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var IPIN = '<svg class="b2-ic" viewBox="0 0 24 24" width="1em" height="1em"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" fill="currentColor"/><circle cx="12" cy="9" r="2.6" fill="#fff"/></svg>';
  var ITEL = '<svg class="b2-ic" viewBox="0 0 24 24" width="1em" height="1em"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" fill="currentColor"/></svg>';
  function info(t, check){
    if (!t) return '';
    var i = t.indexOf(':'), body = i > 0 && i < 26 ? '<span>' + e(t.slice(0, i + 1)) + '</span> <b>' + e(t.slice(i + 1).trim()) + '</b>' : '<b>' + e(t) + '</b>';
    return '<p>' + (check ? ICK : '') + '<span class="b2-it">' + body + '</span></p>';
  }
  /* khối chữ chính: các phần lấy từ v; o.rib = tiêu đề trên dải màu; o.ck = gạch đầu dòng dấu tích; o.big = nhãn nổi bật cỡ lớn; o.noBadge, o.noInfo */
  function textBox(ctx, bx, o){
    var v = ctx.v, P = ctx.P, M = window.MAU;
    var lines = v.title.split('\n').map(function(x){ return '<span>' + e(x) + '</span>'; }).join('');
    var s = '<div class="bn-tx b2 al-' + (bx.al || 'l') + ' ' + (o.cls || '') + '" style="left:' + bx.x + 'px;top:' + bx.y + 'px;width:' + bx.w + 'px;height:' + bx.h + 'px;' + o.vars + '">' +
      '<div class="bn-fit" style="font-size:' + (bx.fs || 30) + 'px">';
    if (!o.noHead) s += '<div class="bn-head"><span class="bn-logo">' + M.logo() + '</span></div>';
    if (v.kicker && !o.kickAfter) s += '<p class="bn-k">' + e(v.kicker) + '</p>';
    s += '<h2 class="bn-t' + (o.rib ? ' rib' : '') + '">' + lines + '</h2>';
    if (v.kicker && o.kickAfter) s += '<p class="bn-k">' + e(v.kicker) + '</p>';
    if (v.sub) s += '<p class="bn-s">' + e(v.sub) + '</p>';
    if (v.badge && !o.noBadge) s += o.big ? '<p class="b2-big"><span>' + e(v.badge) + '</span></p>' : '<p class="bn-b"><span>' + e(v.badge) + '</span></p>';
    var ii = (o.skipI1 ? [v.i2, v.i3] : [v.i1, v.i2, v.i3]).filter(Boolean);
    if (ii.length && !o.noInfo) s += '<div class="bn-i' + (o.ck ? ' ck' : '') + '">' + ii.map(function(t){ return info(t, o.ck); }).join('') + '</div>';
    return s + '</div></div>';
  }
  /* dải chân: địa chỉ + hotline; một hoặc hai dòng tự co */
  function foot(ctx, x, y, w, h, color, bg, al){
    var t = ctx.v.foot; if (!t) return '';
    var parts = t.split(/\s+[·|]\s+|\n/).filter(Boolean);
    var html = parts.map(function(q){ var tel = /hotline|đt|điện thoại|liên hệ|zalo|sđt|\d{4}\s?\d{3}/i.test(q) && !/địa chỉ|đường|số \d/i.test(q); return '<span>' + (tel ? ITEL : IPIN) + e(q.replace(/^(Địa chỉ|Hotline):\s*/i, function(m){ return m; })) + '</span>'; }).join('');
    return '<div class="b2-foot' + (al === 'c' ? ' c' : '') + '" style="left:' + n(x) + 'px;top:' + n(y) + 'px;width:' + n(w) + 'px;height:' + n(h) + 'px;color:' + color + (bg ? ';background:' + bg : '') + '"><div class="b2-fi" style="font-size:' + Math.round(h * .36) + 'px">' + html + '</div></div>';
  }
  function vars(p, o){
    o = o || {};
    return '--ink:' + (o.ink || p.ink) + ';--sub:' + (o.sub || p.sub) + ';--acc:' + (o.acc || p.acc) + ';--rib:' + (o.rib || pick([p.a1, p.acc, p.a3], p.ink)) + ';--ribt:#ffffff;--bdg:' + (o.bdg || pick([p.acc, p.a3, p.a1], p.ink)) + ';--bdgt:#ffffff;--ck:' + (o.ck || pick([p.a1, p.acc, p.a3], p.ink));
  }
  function deco(ctx, list){ return list.join(''); }

  /* ======================= 1. ẢNH TRÒN (mẫu Gom nhóm) ======================= */
  function anhTron(ctx){
    var W = ctx.W, H = ctx.H, p = ctx.p, cov = ctx.cov, s = '', h = '', seed = ctx.k.length;
    var main = pick([p.a1, p.acc, p.a3], p.ink), warm = pick([p.a3, p.acc, p.a2, p.a1], p.ink), mi = (A.T[ctx.k] || A.T['khai-giang']).mini(p);
    var ib = B.id('bg');
    s += B.D(B.lgB(ib, '#ffffff', lt(p.bg, p.dark ? .85 : .25), false)) + '<rect width="' + W + '" height="' + H + '" fill="url(#' + ib + ')"/>';
    s += B.confetti(W, H, [lt(p.a1, .5), lt(p.a2, .4), lt(p.a3, .5)], Math.round(W * H / 26000), seed, cov ? [200, 20, 760, 520] : [40, 40, W - 80, H * .45]);
    if (cov) {
      s += '<path d="' + blob(1370, 290, 330, seed + 2, .12) + '" fill="' + main + '"/>';
      s += '<path d="' + blob(1580, 570, 150, seed + 5) + '" fill="' + lt(p.a1, .55) + '"/>';
      s += dot(1530, 70, 46, lt(p.a2, .2)) + dot(905, 70, 16, lt(p.a3, .3)) + dot(960, 560, 12, lt(p.a1, .35));
      s += ringPhoto(ctx, 0, 1255, 330, 215, warm, 10);
      s += ringPhoto(ctx, 1, 1000, 155, 100, warm, 8);
      im(ctx, props(ctx)[0], 1530, 604, 150); im(ctx, props(ctx)[1], 1555, 300, 120);
      s += '<path d="M0 ' + H + 'V' + (H - 112) + 'C330 ' + (H - 150) + ' 720 ' + (H - 128) + ' 1050 ' + (H - 84) + 'L1120 ' + H + 'Z" fill="' + warm + '"/>';
      h += textBox(ctx, { x: 215, y: 30, w: 690, h: 455, al: 'l', fs: 42 }, { rib: 1, ck: 1, vars: vars(p) });
      h += foot(ctx, 215, H - 100, 830, 64, '#fff');
    } else {
      var por = ctx.por, ty = por ? 56 : 46, th = por ? 640 : 520, cy = por ? 970 : 790, R = por ? 225 : 185;
      s += '<path d="' + blob(W - 60, cy - 10, R + 190, seed + 2, .12) + '" fill="' + main + '"/>';
      s += '<path d="' + blob(90, cy + 160, 150, seed + 5) + '" fill="' + lt(p.a1, .6) + '"/>';
      s += ringPhoto(ctx, 0, W - 330, cy, R, warm, 10);
      s += ringPhoto(ctx, 1, 250, cy - R * .35, R * .6, warm, 8);
      im(ctx, props(ctx)[0], 170, Math.min(cy + R * 1.05, H - 150), 120); im(ctx, props(ctx)[1], W - 110, ty + 130, 100);
      s += '<path d="M0 ' + H + 'V' + (H - 140) + 'Q' + (W / 2) + ' ' + (H - 182) + ' ' + W + ' ' + (H - 140) + 'V' + H + 'Z" fill="' + warm + '"/>';
      h += textBox(ctx, { x: 70, y: ty, w: W - 140, h: th, al: 'l', fs: 48 }, { rib: 1, ck: 1, vars: vars(p) });
      h += foot(ctx, 60, H - 128, W - 120, 82, '#fff', '', 'c');
    }
    return { art: svg(W, H, s), tx: h };
  }

  /* ======================= 2. KHỐI SÓNG (mẫu RMON Kindergarten) ======================= */
  function khoiSong(ctx){
    var W = ctx.W, H = ctx.H, p = ctx.p, cov = ctx.cov, s = '', h = '', seed = ctx.k.length + 3;
    var main = pick([p.a1, p.acc, p.a3], p.ink), warm = pick([p.a3, p.acc, p.a2, p.a1], p.ink), mi = (A.T[ctx.k] || A.T['khai-giang']).mini(p);
    s += '<rect width="' + W + '" height="' + H + '" fill="#ffffff"/>';
    if (cov) {
      var wave = 'M780 0H' + W + 'V420C1560 452 1480 470 1400 440C1300 402 1210 420 1140 460C1050 512 940 470 905 380C870 290 905 210 860 120C835 70 800 40 780 0Z';
      s += '<g transform="translate(-26 22)"><path d="' + wave + '" fill="' + main + '"/></g>';
      s += photo(ctx, 0, { d: wave, box: [780, 0, W - 780, 480] });
      s += '<path d="' + wave + '" fill="none" stroke="#fff" stroke-width="6"/>';
      s += '<path d="M0 0H170C150 60 90 90 40 120C20 132 8 140 0 150Z" fill="' + main + '"/>';
      s += '<path d="M0 ' + H + 'V' + (H - 70) + 'C40 ' + (H - 90) + ' 70 ' + (H - 40) + ' 140 ' + (H - 30) + 'C170 ' + (H - 26) + ' 190 ' + (H - 10) + ' 200 ' + H + 'Z" fill="' + main + '"/>';
      s += '<path d="M' + W + ' ' + H + 'V' + (H - 90) + 'C' + (W - 40) + ' ' + (H - 120) + ' ' + (W - 110) + ' ' + (H - 60) + ' ' + (W - 160) + ' ' + (H - 40) + 'C' + (W - 200) + ' ' + (H - 24) + ' ' + (W - 220) + ' ' + (H - 10) + ' ' + (W - 230) + ' ' + H + 'Z" fill="' + main + '"/>';
      s += ringPhoto(ctx, 1, 1050, 478, 112, main, 7);
      s += ringPhoto(ctx, 2, 1330, 455, 138, main, 7);
      im(ctx, P2.globe, 92, 54, 70, { a: 'cc' }); im(ctx, props(ctx)[0], 770, 604, 130); im(ctx, props(ctx)[1], 1545, 604, 120);
      h += textBox(ctx, { x: 215, y: 34, w: 560, h: 470, al: 'l', fs: 42 }, { big: 1, vars: vars(p, { ink: main, acc: pick([p.acc, p.a3, p.ink]) }), cls: 'b2-ks' });
      h += foot(ctx, 215, H - 76, 640, 54, '#fff', warm);
    } else {
      var por = ctx.por, wh = por ? 600 : 470;
      var wave2 = 'M0 0H' + W + 'V' + wh + 'C' + (W - 120) + ' ' + (wh + 40) + ' ' + (W - 260) + ' ' + (wh - 10) + ' ' + (W - 420) + ' ' + (wh - 30) + 'C' + (W - 620) + ' ' + (wh - 55) + ' 300 ' + (wh + 60) + ' 150 ' + (wh + 30) + 'C80 ' + (wh + 16) + ' 30 ' + (wh - 10) + ' 0 ' + (wh - 30) + 'Z';
      s += '<g transform="translate(0 24)"><path d="' + wave2 + '" fill="' + main + '"/></g>';
      s += photo(ctx, 0, { d: wave2, box: [0, 0, W, wh + 70] });
      s += '<path d="' + wave2 + '" fill="none" stroke="#fff" stroke-width="6"/>';
      var cy = wh + 20;
      s += ringPhoto(ctx, 1, W - 330, cy + 10, 105, main, 7) + ringPhoto(ctx, 2, W - 135, cy - 40, 92, main, 7);
      s += '<path d="M' + W + ' ' + H + 'V' + (H - 150) + 'C' + (W - 60) + ' ' + (H - 190) + ' ' + (W - 150) + ' ' + (H - 90) + ' ' + (W - 220) + ' ' + (H - 60) + 'C' + (W - 260) + ' ' + (H - 40) + ' ' + (W - 280) + ' ' + (H - 15) + ' ' + (W - 290) + ' ' + H + 'Z" fill="' + main + '"/>';
      im(ctx, props(ctx)[0], W - 150, H - 120, 120);
      h += textBox(ctx, { x: 70, y: cy + 60, w: W - 330, h: H - cy - 170, al: 'l', fs: 48 }, { big: 1, vars: vars(p, { ink: main }), cls: 'b2-ks' });
      h += foot(ctx, 70, H - 112, W - 330, 60, '#fff', warm);
    }
    return { art: svg(W, H, s), tx: h };
  }

  /* ======================= 3. Ô ƯU ĐÃI (mẫu 3.000.000 hồng) ======================= */
  function oGia(ctx){
    var W = ctx.W, H = ctx.H, p = ctx.p, cov = ctx.cov, s = '', h = '', v = ctx.v;
    var pill = pick([p.acc, p.a1, p.a3], p.ink), frame = pick([p.a3 === p.acc ? p.a2 : p.a3, p.a2, p.a1], p.ink), stripC = dk(p.ink, .25), ipt = B.id('gr');
    var bg = p.dark ? lt(p.bg, .9) : mix(lt(p.bg, .35), '#fffaf0', .4);
    s += '<defs><pattern id="' + ipt + '" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="' + dk(p.line || p.a1, .1) + '" opacity=".35"/></pattern></defs>';
    s += '<rect width="' + W + '" height="' + H + '" fill="' + bg + '"/><rect width="' + W + '" height="' + H + '" fill="url(#' + ipt + ')"/>';
    var hasBadge = !!v.badge;
    function scallop(x0, x1, y, c){ var d = 'M' + x0 + ' ' + H + 'V' + (y + 14), r = 16, m = Math.floor((x1 - x0) / (r * 2)); for (var j = 0; j < m; j++) d += 'a' + r + ' ' + r + ' 0 0 1 ' + (r * 2) + ' 0'; return '<path d="' + d + 'V' + H + 'Z" fill="' + c + '"/>'; }
    var kk = kids(ctx), kA = kk[0], kB = kk[1] || kk[0];
    if (cov) {
      im(ctx, P2.plane, 110, 110, 120, { a: 'cc' }); im(ctx, P2.planet, 1500, 96, 130, { a: 'cc' }); im(ctx, P2.star, 975, 70, 60, { a: 'cc' });
      s += '<path d="M0 ' + (H - 30) + 'C20 ' + (H - 120) + ' 110 ' + (H - 130) + ' 150 ' + (H - 70) + 'C170 ' + (H - 40) + ' 200 ' + (H - 30) + ' 200 ' + H + 'H0Z" fill="' + lt(p.a1, .3) + '"/>';
      s += '<g transform="rotate(3 1220 290)"><rect x="1010" y="70" width="420" height="430" rx="18" fill="' + frame + '"/>' + photo(ctx, 0, { d: 'M1032 92H1408V478H1032Z', box: [1032, 92, 376, 386] }) + '</g>';
      im(ctx, kB, 1495, 616, fitW(kB, 220, 250)); im(ctx, kA, 975, 616, fitW(kA, 200, 230));
      s += scallop(0, 940, H - 74, stripC);
      h += textBox(ctx, { x: 215, y: 28, w: 720, h: hasBadge ? 330 : 470, al: 'c', fs: 42 }, { kickAfter: 0, noBadge: 1, skipI1: hasBadge, vars: vars(p, { ink: pick([p.a1, p.ink, p.acc]), acc: pick([p.acc, p.a3, p.ink]) }), cls: 'b2-og' });
      if (hasBadge) {
        s += '<rect x="230" y="372" width="690" height="150" rx="75" fill="' + pill + '"/><rect x="230" y="372" width="690" height="150" rx="75" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4" transform="translate(0 0)"/>';
        h += '<div class="bn-tx b2 al-c b2-pill" style="left:290px;top:384px;width:570px;height:126px;--ink:#fff;--sub:#fff"><div class="bn-fit" style="font-size:36px"><h2 class="bn-t"><span>' + e(v.badge) + '</span></h2>' + (v.i1 ? '<p class="bn-s">' + e(v.i1) + '</p>' : '') + '</div></div>';
      }
      h += foot(ctx, 40, H - 58, 880, 54, '#fff', '', 'c');
    } else {
      var por = ctx.por, ty = 40, th = por ? 470 : 350, py = ty + th + 14, ph = 138, fy = py + (hasBadge ? ph + 34 : 0), fh = H - 140 - fy;
      if (!hasBadge) th += 0;
      im(ctx, P2.plane, 100, 90, 110, { a: 'cc' }); im(ctx, P2.planet, W - 100, 90, 120, { a: 'cc' });
      var fw = Math.min(fh * 1.05, 560), fx = (W - fw) / 2;
      s += '<g transform="rotate(3 ' + (W / 2) + ' ' + (fy + fh / 2) + ')"><rect x="' + n(fx) + '" y="' + n(fy) + '" width="' + n(fw) + '" height="' + n(fh) + '" rx="18" fill="' + frame + '"/>' + photo(ctx, 0, { d: 'M' + n(fx + 20) + ' ' + n(fy + 20) + 'H' + n(fx + fw - 20) + 'V' + n(fy + fh - 20) + 'H' + n(fx + 20) + 'Z', box: [fx + 20, fy + 20, fw - 40, fh - 40] }) + '</g>';
      im(ctx, kA, Math.max(110, fx - 60), H - 104, fitW(kA, 200, 260)); im(ctx, kB, Math.min(W - 110, fx + fw + 60), H - 104, fitW(kB, 200, 260));
      s += scallop(0, W, H - 112, stripC);
      h += textBox(ctx, { x: 70, y: ty, w: W - 140, h: th, al: 'c', fs: 48 }, { noBadge: 1, skipI1: hasBadge, vars: vars(p, { ink: pick([p.a1, p.ink, p.acc]), acc: pick([p.acc, p.a3, p.ink]) }), cls: 'b2-og' });
      if (hasBadge) {
        s += '<rect x="110" y="' + py + '" width="' + (W - 220) + '" height="' + ph + '" rx="' + (ph / 2) + '" fill="' + pill + '"/>';
        h += '<div class="bn-tx b2 al-c b2-pill" style="left:170px;top:' + (py + 10) + 'px;width:' + (W - 340) + 'px;height:' + (ph - 20) + 'px;--ink:#fff;--sub:#fff"><div class="bn-fit" style="font-size:36px"><h2 class="bn-t"><span>' + e(v.badge) + '</span></h2>' + (v.i1 ? '<p class="bn-s">' + e(v.i1) + '</p>' : '') + '</div></div>';
      }
      h += foot(ctx, 50, H - 98, W - 100, 54, '#fff', '', 'c');
    }
    return { art: svg(W, H, s), tx: h };
  }

  /* ======================= 4. CẦU VỒNG (mẫu Rainbow) ======================= */
  function cauVong(ctx){
    var W = ctx.W, H = ctx.H, p = ctx.p, cov = ctx.cov, s = '', h = '', t = A.T[ctx.k] || A.T['khai-giang'], ib = B.id('sk');
    var rb = ['#ff7eb3', '#ffb86b', '#ffe066', '#8ee28a', '#6cc8ff', '#b79cff'];
    var top = p.dark ? lt(p.bg, .7) : mix(lt(p.bg, .1), lt(p.a1, .55), .5);
    s += B.D(B.lgB(ib, top, '#ffffff')) + '<rect width="' + W + '" height="' + H + '" fill="url(#' + ib + ')"/>';
    var cl = function(w, c){ return B.cloud(w, c || '#ffffff', lt(p.a1, .82)); };
    if (cov) {
      im(ctx, 'N03-may-to', 330, 130, 240, { a: 'cc' }); im(ctx, 'N03-may-vua', 1210, 96, 170, { a: 'cc' }); im(ctx, 'N03-may-nho', 1540, 210, 130, { a: 'cc' });
      s += G(B.rainbow(330, rb), 500, 520, 1);
      s += G(B.bank(W, 150, lt(p.a1, .78), lt(p.a1, .62), 21, 7), 0, H) + G(B.bank(W, 100, '#ffffff', lt(p.a1, .85), 9, 9), 0, H);
      var kc = kids(ctx); im(ctx, kc[0], 420, H - 40, fitW(kc[0], 190, 250)); im(ctx, kc[1] || kc[0], 590, H - 40, fitW(kc[1] || kc[0], 190, 250)); im(ctx, props(ctx)[0], 790, 210, 140, { a: 'cc' });
      s += G(B.sparkle(18, p.acc), 860, 120) + G(B.star(10, p.a2), 1500, 470) + G(B.sparkle(12, p.a1), 230, 330);
      h += textBox(ctx, { x: 880, y: 34, w: 560, h: 520, al: 'c', fs: 48 }, { kickAfter: 1, vars: vars(p, { ink: pick([p.acc, p.ink, p.a3]), acc: pick([p.a1, p.a3, p.ink]) }), cls: 'b2-cv' });
    } else {
      var por = ctx.por, ry = por ? H - 120 : H - 110;
      im(ctx, 'N03-may-to', 170, 130, 220, { a: 'cc' }); im(ctx, 'N03-may-vua', W - 160, 170, 170, { a: 'cc' });
      s += G(B.rainbow(por ? 430 : 380, rb), W / 2, ry, 1);
      s += G(B.bank(W, 170, lt(p.a1, .78), lt(p.a1, .62), 21, 6), 0, H) + G(B.bank(W, 110, '#ffffff', lt(p.a1, .85), 9, 7), 0, H);
      var kc2 = kids(ctx), kh2 = por ? 330 : 290; im(ctx, kc2[0], W / 2 - 110, H - 40, fitW(kc2[0], 240, kh2)); im(ctx, kc2[1] || kc2[0], W / 2 + 110, H - 40, fitW(kc2[1] || kc2[0], 240, kh2));
      h += textBox(ctx, { x: 70, y: 46, w: W - 140, h: por ? 640 : 520, al: 'c', fs: 48 }, { kickAfter: 1, vars: vars(p, { ink: pick([p.acc, p.ink, p.a3]), acc: pick([p.a1, p.a3, p.ink]) }), cls: 'b2-cv' });
    }
    return { art: svg(W, H, s), tx: h };
  }

  /* ======================= 5. NỬA ẢNH ======================= */
  function nuaAnh(ctx){
    var W = ctx.W, H = ctx.H, p = ctx.p, cov = ctx.cov, s = '', h = '', seed = ctx.k.length + 7;
    var main = pick([p.a1, p.acc, p.a3], p.ink), warm = pick([p.a3, p.acc, p.a2, p.a1], p.ink), mi = (A.T[ctx.k] || A.T['khai-giang']).mini(p);
    s += '<rect width="' + W + '" height="' + H + '" fill="#ffffff"/>';
    s += '<path d="' + blob(60, 60, 150, seed, .2) + '" fill="' + lt(p.a1, .78) + '"/>';
    if (cov) {
      var cut = 'M' + W + ' 0H1010C880 170 880 450 1010 ' + H + 'H' + W + 'Z';
      s += '<path d="M' + W + ' 0H952C822 170 822 450 952 ' + H + 'H' + W + 'Z" fill="' + warm + '"/>';
      s += '<path d="M' + W + ' 0H980C850 170 850 450 980 ' + H + 'H' + W + 'Z" fill="' + main + '"/>';
      s += photo(ctx, 0, { d: cut, box: [880, 0, W - 880, H] });
      s += ringPhoto(ctx, 1, 930, 470, 92, '#ffffff', 6);
      im(ctx, props(ctx)[0], 810, 604, 130); im(ctx, P2.star, 860, 90, 56, { a: 'cc' });
      h += textBox(ctx, { x: 215, y: 32, w: 600, h: 470, al: 'l', fs: 42 }, { rib: 1, ck: 1, vars: vars(p, { rib: main }) });
      h += foot(ctx, 215, H - 84, 600, 58, strong(p.ink), lt(p.a1, .82));
    } else {
      var por = ctx.por, ph = por ? 600 : 470;
      var cut2 = 'M0 0H' + W + 'V' + (ph - 60) + 'C' + (W * .7) + ' ' + (ph + 30) + ' ' + (W * .3) + ' ' + (ph + 30) + ' 0 ' + (ph - 60) + 'Z';
      s += '<path d="M0 0H' + W + 'V' + (ph - 30) + 'C' + (W * .7) + ' ' + (ph + 60) + ' ' + (W * .3) + ' ' + (ph + 60) + ' 0 ' + (ph - 30) + 'Z" fill="' + warm + '"/>';
      s += '<path d="M0 0H' + W + 'V' + (ph - 44) + 'C' + (W * .7) + ' ' + (ph + 45) + ' ' + (W * .3) + ' ' + (ph + 45) + ' 0 ' + (ph - 44) + 'Z" fill="' + main + '"/>';
      s += photo(ctx, 0, { d: cut2, box: [0, 0, W, ph + 30] });
      s += ringPhoto(ctx, 1, W - 170, ph + 8, 96, '#ffffff', 6);
      im(ctx, props(ctx)[0], W - 120, H - 120, 110);
      h += textBox(ctx, { x: 70, y: ph + 50, w: W - 140, h: H - ph - 170, al: 'l', fs: 48 }, { rib: 1, ck: 1, vars: vars(p, { rib: main }) });
      h += foot(ctx, 70, H - 116, W - 140, 62, strong(p.ink), lt(p.a1, .82));
    }
    return { art: svg(W, H, s), tx: h };
  }


  /* ======================= HỌA TIẾT RMON (theo chứng nhận, sổ tay của RMON) ======================= */
  var TEAL = '#6ccfd8', TEAL2 = '#46b9c4', NOTE_C = ['#f06292', '#ffb74d', '#4dd0c4', '#9aa5a8', '#ffd54f', '#ba68c8', '#f28b6b'];
  function note(c, kind){
    if (kind === 1) return '<ellipse cx="-14" cy="0" rx="10" ry="7.5" fill="' + c + '" transform="rotate(-22 -14 0)"/><ellipse cx="16" cy="-6" rx="10" ry="7.5" fill="' + c + '" transform="rotate(-22 16 -6)"/><path d="M-5 -2V-44L25 -50V-8" stroke="' + c + '" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M-5 -44L25 -50" stroke="' + c + '" stroke-width="9"/>';
    return '<ellipse cx="0" cy="0" rx="11" ry="8" fill="' + c + '" transform="rotate(-22)"/><path d="M9 -3V-46q4 14 18 20" stroke="' + c + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
  }
  function notes(list){ return list.map(function(q, j){ return G(note(NOTE_C[(j + (q[4] || 0)) % NOTE_C.length], j % 3 === 1 ? 1 : 0), q[0], q[1], q[2] || 1, q[3] || 0); }).join(''); }
  /* quả địa cầu với các công trình thế giới – gốc tại tâm quả cầu, bán kính R */
  function worldGlobe(R){
    var s = '', k = R / 200, ig = B.id('wg');
    function at(x, sc, body){ return G(body, x * k, -R * (Math.cos(Math.asin(Math.min(.95, Math.abs(x) / 200))) ) + 14 * k, sc * k); }
    var colos = '<path d="M-55 0V-50Q0 -64 55 -50V0Z" fill="#c9a27a"/>' + [-40, -20, 0, 20, 40].map(function(x){ return '<rect x="' + (x - 6) + '" y="-40" width="12" height="16" rx="6" fill="#7a5a44"/><rect x="' + (x - 6) + '" y="-18" width="12" height="16" rx="6" fill="#7a5a44"/>'; }).join('');
    var ben = '<rect x="-17" y="-190" width="34" height="190" fill="#e0aa5e"/><rect x="-17" y="-190" width="34" height="190" fill="none" stroke="#a8763a" stroke-width="2"/><circle cx="0" cy="-150" r="12" fill="#fffaf0" stroke="#7a5a44" stroke-width="3"/><path d="M0 -150V-158M0 -150H6" stroke="#3b2a2a" stroke-width="2"/><path d="M-21 -190H21L0 -240Z" fill="#5a6b7a"/><path d="M0 -240V-256" stroke="#5a6b7a" stroke-width="3"/>' + [-110, -80, -50, -20].map(function(y){ return '<rect x="-10" y="' + y + '" width="7" height="16" fill="#a8763a"/><rect x="3" y="' + y + '" width="7" height="16" fill="#a8763a"/>'; }).join('');
    var pag = ''; for (var j = 0; j < 5; j++) { var w = 70 - j * 10, y = -j * 42; pag += '<rect x="' + (-w / 2 + 8) + '" y="' + (y - 34) + '" width="' + (w - 16) + '" height="34" fill="#e2503f"/><rect x="' + (-w / 2 + 14) + '" y="' + (y - 28) + '" width="' + (w - 28) + '" height="6" fill="#ffd54f"/><path d="M' + (-w / 2 - 8) + ' ' + (y - 34) + 'Q0 ' + (y - 48) + ' ' + (w / 2 + 8) + ' ' + (y - 34) + 'L' + (w / 2 - 4) + ' ' + (y - 44) + 'H' + (-w / 2 + 4) + 'Z" fill="#3a6fb5"/>'; } pag += '<path d="M0 -210V-236" stroke="#3a3a3a" stroke-width="3"/>';
    var lib = '<path d="M-28 0V-60H28V0Z" fill="#b8c2c8"/><path d="M-20 -60V-80H20V-60Z" fill="#9aa5ab"/><path d="M-12 -80L-16 -170Q0 -186 16 -170L12 -80Z" fill="#5fbfa5"/><circle cx="0" cy="-182" r="12" fill="#5fbfa5"/><path d="M-9 -194l-4 -10M0 -196V-208M9 -194l4 -10" stroke="#5fbfa5" stroke-width="4" stroke-linecap="round"/><path d="M12 -168L26 -222" stroke="#5fbfa5" stroke-width="8" stroke-linecap="round"/><path d="M26 -222q-8 -14 0 -24q8 10 0 24z" fill="#ff9f43"/>';
    var pisa = '<g transform="rotate(6)">' + [0, 1, 2, 3, 4, 5].map(function(j){ return '<rect x="-24" y="' + (-32 - j * 30) + '" width="48" height="30" fill="' + (j % 2 ? '#f1f1ee' : '#e4e4e0') + '" stroke="#b9b9b2" stroke-width="2"/>' + [-14, 0, 14].map(function(x){ return '<rect x="' + (x - 4) + '" y="' + (-28 - j * 30) + '" width="8" height="18" rx="4" fill="#8c8c86"/>'; }).join(''); }).join('') + '<rect x="-18" y="-216" width="36" height="20" fill="#e4e4e0" stroke="#b9b9b2" stroke-width="2"/></g>';
    var taj = '<rect x="-46" y="-50" width="92" height="50" fill="#f6b38d"/><path d="M-30 -50Q-30 -96 0 -104Q30 -96 30 -50Z" fill="#f4a07a"/><path d="M0 -104V-118" stroke="#e07b4f" stroke-width="3"/><rect x="-14" y="-38" width="28" height="38" rx="14" fill="#e07b4f"/><path d="M-54 0V-80M54 0V-80" stroke="#f6b38d" stroke-width="7"/>';
    s += at(-160, 1, colos) + at(-112, .95, ben) + at(-40, 1, pag) + at(42, 1, lib) + at(112, .95, pisa) + at(168, .9, taj);
    s += G(B.cloud(70, '#ffffff', '#e3f4fa'), -150 * k, -330 * k, k) + G(B.cloud(60, '#ffffff', '#e3f4fa'), 170 * k, -300 * k, k);
    s += G(hotBalloon(18, '#ff8a3d'), -60 * k, -340 * k, k) + G(hotBalloon(14, '#ff8a3d'), 120 * k, -380 * k, k);
    s += B.D(B.rgB(ig, '#a5e3f7', '#5cc2ea', .4, .3)) + '<circle r="' + R + '" fill="url(#' + ig + ')"/>';
    s += '<path d="M' + n(-R * .8) + ' ' + n(-R * .3) + 'c' + n(R * .2) + ' ' + n(-R * .3) + ' ' + n(R * .6) + ' ' + n(-R * .25) + ' ' + n(R * .62) + ' ' + n(-R * .05) + 's' + n(-R * .3) + ' ' + n(R * .2) + ' ' + n(-R * .15) + ' ' + n(R * .4) + 's' + n(-R * .4) + ' ' + n(R * .1) + ' ' + n(-R * .55) + ' ' + n(-R * .1) + 'z" fill="#5cb84a"/>' +
      '<path d="M' + n(R * .2) + ' ' + n(-R * .55) + 'c' + n(R * .3) + ' ' + n(-R * .1) + ' ' + n(R * .55) + ' ' + n(R * .1) + ' ' + n(R * .5) + ' ' + n(R * .35) + 's' + n(-R * .35) + ' ' + n(R * .15) + ' ' + n(-R * .45) + ' ' + n(R * .3) + 's' + n(-R * .15) + ' ' + n(-R * .4) + ' ' + n(-R * .05) + ' ' + n(-R * .65) + 'z" fill="#5cb84a"/>' + dot(-R * .35, -R * .55, R * .12, '#fff', .35);
    return s;
  }
  function hotBalloon(r, c){
    var i = B.id('hb');
    return B.D('<linearGradient id="' + i + '" x1="0" x2="1"><stop offset="0" stop-color="#ffd54f"/><stop offset=".33" stop-color="#ffd54f"/><stop offset=".33" stop-color="' + c + '"/><stop offset=".66" stop-color="' + c + '"/><stop offset=".66" stop-color="#9ccc65"/><stop offset="1" stop-color="#9ccc65"/></linearGradient>') +
      '<path d="M0 ' + n(r * 1.25) + 'C' + n(-r * 1.4) + ' ' + n(r * .2) + ' ' + n(-r * 1.1) + ' ' + n(-r * 1.2) + ' 0 ' + n(-r * 1.2) + 'C' + n(r * 1.1) + ' ' + n(-r * 1.2) + ' ' + n(r * 1.4) + ' ' + n(r * .2) + ' 0 ' + n(r * 1.25) + 'Z" fill="url(#' + i + ')"/><path d="M' + n(-r * .3) + ' ' + n(r * 1.2) + 'L' + n(-r * .25) + ' ' + n(r * 1.6) + 'M' + n(r * .3) + ' ' + n(r * 1.2) + 'L' + n(r * .25) + ' ' + n(r * 1.6) + '" stroke="#8a5a3c" stroke-width="' + n(r * .07) + '"/><rect x="' + n(-r * .3) + '" y="' + n(r * 1.6) + '" width="' + n(r * .6) + '" height="' + n(r * .4) + '" rx="' + n(r * .08) + '" fill="#a8763a"/>';
  }
  /* máy bay RMON BABY có bé phi công cầm cờ */
  function pilotPlane(){
    var s = '';
    s += '<path d="M40 -60V-230" stroke="#f2c14e" stroke-width="5" stroke-linecap="round"/><path d="M40 -230L-90 -200L-60 -186L-96 -170L40 -170Z" fill="#f26b3a"/>';
    s += '<path d="M-80 10L-120 -20L-96 -26L-60 0Z" fill="#c5d94a"/>';
    s += '<g transform="rotate(-14)"><ellipse cx="0" cy="0" rx="120" ry="42" fill="#f26b3a"/><path d="M-60 -40V40M-36 -42V42M84 -32V32" stroke="#fff" stroke-width="10"/><ellipse cx="112" cy="0" rx="14" ry="30" fill="#e2503f"/><ellipse cx="132" cy="0" rx="8" ry="54" fill="#c5d94a" opacity=".9"/><circle cx="128" cy="0" r="7" fill="#e2503f"/><path d="M-120 0L-160 -46L-136 -46L-100 -12Z" fill="#f26b3a"/></g>';
    s += '<path d="M-30 6L-70 90L-30 96L30 14Z" fill="#c5d94a"/><path d="M-50 60L-20 64" stroke="#fff" stroke-width="5"/>';
    /* bé phi công */
    s += '<path d="M-6 -60q30 -10 50 0v20h-50z" fill="#6ac5a0"/><path d="M-4 -48q24 10 46 -2" stroke="#e2503f" stroke-width="9" fill="none"/>';
    s += '<circle cx="18" cy="-88" r="30" fill="#ffd9be"/><path d="M-14 -86Q-14 -126 18 -126Q50 -126 50 -86Q44 -110 18 -108Q-8 -110 -14 -86Z" fill="#8a4b2a"/><path d="M-14 -86q-8 18 2 30M50 -86q8 18 -2 30" stroke="#8a4b2a" stroke-width="9" stroke-linecap="round" fill="none"/>';
    s += '<circle cx="6" cy="-108" r="9" fill="#f2c14e" stroke="#7a5a44" stroke-width="3"/><circle cx="30" cy="-108" r="9" fill="#f2c14e" stroke="#7a5a44" stroke-width="3"/>' + dot(8, -86, 3.4, '#3b2a2a') + dot(28, -86, 3.4, '#3b2a2a') + '<path d="M12 -74q6 6 12 0" stroke="#c0504d" stroke-width="3" fill="none" stroke-linecap="round"/>' + dot(0, -78, 5, '#ff9e9e', .6) + dot(36, -78, 5, '#ff9e9e', .6);
    s += '<path d="M44 -58L40 -70" stroke="#ffd9be" stroke-width="10" stroke-linecap="round"/>';
    return s;
  }
  function medal(r){ return '<path d="M' + n(-r * .55) + ' ' + n(r * .2) + 'L' + n(-r * 1) + ' ' + n(r * 1.6) + 'L' + n(-r * .55) + ' ' + n(r * 1.4) + 'L' + n(-r * .3) + ' ' + n(r * 1.8) + 'L' + n(r * .05) + ' ' + n(r * .5) + 'Z" fill="#f47b2a"/><path d="M' + n(r * .55) + ' ' + n(r * .2) + 'L' + n(r * 1) + ' ' + n(r * 1.6) + 'L' + n(r * .55) + ' ' + n(r * 1.4) + 'L' + n(r * .3) + ' ' + n(r * 1.8) + 'L' + n(-r * .05) + ' ' + n(r * .5) + 'Z" fill="#e8622a"/><circle r="' + r + '" fill="#f2a93b"/><circle r="' + n(r * .8) + '" fill="#f6c445"/>' + B.star(r * .48, '#fff6d6') ; }
  function trophy(w){ return '<path d="M' + n(-w * .35) + ' ' + n(-w) + 'H' + n(w * .35) + 'Q' + n(w * .35) + ' ' + n(-w * .4) + ' 0 ' + n(-w * .35) + 'Q' + n(-w * .35) + ' ' + n(-w * .4) + ' ' + n(-w * .35) + ' ' + n(-w) + 'Z" fill="#ffd54f"/><path d="M' + n(-w * .35) + ' ' + n(-w * .9) + 'q' + n(-w * .3) + ' 0 ' + n(-w * .2) + ' ' + n(w * .28) + 'q' + n(w * .06) + ' ' + n(w * .1) + ' ' + n(w * .22) + ' ' + n(w * .1) + 'M' + n(w * .35) + ' ' + n(-w * .9) + 'q' + n(w * .3) + ' 0 ' + n(w * .2) + ' ' + n(w * .28) + 'q' + n(-w * .06) + ' ' + n(w * .1) + ' ' + n(-w * .22) + ' ' + n(w * .1) + '" stroke="#ffd54f" stroke-width="' + n(w * .06) + '" fill="none"/><rect x="' + n(-w * .06) + '" y="' + n(-w * .36) + '" width="' + n(w * .12) + '" height="' + n(w * .18) + '" fill="#f2b632"/><rect x="' + n(-w * .25) + '" y="' + n(-w * .2) + '" width="' + n(w * .5) + '" height="' + n(w * .2) + '" rx="' + n(w * .03) + '" fill="#4fc3c8"/><rect x="' + n(-w * .16) + '" y="' + n(-w * .15) + '" width="' + n(w * .32) + '" height="' + n(w * .08) + '" fill="#ffd54f"/>'; }
  function zigzag(w, c, sw){ var d = 'M0 0', m = 5; for (var j = 1; j <= m; j++) d += 'L' + n(w * j / m) + ' ' + (j % 2 ? -sw * 2.4 : 0); return '<path d="' + d + '" stroke="' + c + '" stroke-width="' + sw + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function clip(h){ return '<path d="M0 0V' + n(-h * .75) + 'a' + n(h * .16) + ' ' + n(h * .16) + ' 0 0 1 ' + n(h * .32) + ' 0V' + n(-h * .1) + 'a' + n(h * .1) + ' ' + n(h * .1) + ' 0 0 1 ' + n(-h * .2) + ' 0V' + n(-h * .6) + '" stroke="#7fb8c8" stroke-width="' + n(h * .05) + '" fill="none" stroke-linecap="round"/>'; }
  function sparkles(c){ return G(B.sparkle(26, c), 0, 0) + G(B.sparkle(15, c), 34, -22) + G(B.sparkle(13, c), 28, 26); }
  function sketchRing(cx, cy, r){
    return '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r + 10) + '" fill="#ffffff"/><path d="M' + n(cx - r - 10) + ' ' + n(cy + 4) + 'A' + n(r + 12) + ' ' + n(r + 8) + ' 0 1 1 ' + n(cx - r + 2) + ' ' + n(cy + 34) + '" stroke="#3b2f2f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M' + n(cx - r * .3) + ' ' + n(cy + r + 14) + 'l12 -14l12 14l12 -14l12 14" stroke="#3b2f2f" stroke-width="2.5" fill="none"/>' +
      '<path d="M' + n(cx - r * .95) + ' ' + n(cy - r * .78) + 'l-14 -8M' + n(cx - r * .82) + ' ' + n(cy - r * .98) + 'l-6 -14" stroke="#3b2f2f" stroke-width="3" stroke-linecap="round"/>' +
      G(B.sparkle(14, '#3b2f2f'), cx + r * .95, cy + r * .78) + G('<path d="M0 -12L4 0L0 12L-4 0Z" fill="none" stroke="#3b2f2f" stroke-width="2"/>', cx - r * 1.12, cy - r * .3);
  }
  function rFrame(ctx){ return ctx.pi === 0 || ctx.pi == null ? TEAL : lt(pick([ctx.p.a1, ctx.p.acc], ctx.p.ink), .2); }

  /* ---- R1. Khung RMON: viền xanh ngọc, nốt nhạc, máy bay, quả địa   /* ---- R1. Khung RMON: viền xanh ngọc, sóng góc, bé phi công, nốt nhạc, quả địa cầu công trình ---- */
  function rmonVien(ctx){
    var W = ctx.W, H = ctx.H, p = ctx.p, cov = ctx.cov, s = '', h = '', fr = rFrame(ctx), fr2 = dk(fr, .12), ins = cov ? 34 : 44;
    var vv = vars(p, { ink: pick([p.ink, p.acc]), acc: pick([p.acc, p.a1, p.ink]) });
    s += '<rect width="' + W + '" height="' + H + '" fill="' + fr + '"/><rect x="' + ins + '" y="' + ins + '" width="' + (W - ins * 2) + '" height="' + (H - ins * 2) + '" fill="#ffffff"/>';
    if (cov) {
      s += '<path d="M' + (W - 330) + ' 0C' + (W - 300) + ' 60 ' + (W - 220) + ' 70 ' + (W - 180) + ' 140C' + (W - 150) + ' 200 ' + (W - 120) + ' 250 ' + (W - 60) + ' 270C' + (W - 30) + ' 278 ' + (W - 10) + ' 280 ' + W + ' 284V0Z" fill="' + fr2 + '"/>';
      s += '<path d="M0 ' + (H - 250) + 'C60 ' + (H - 240) + ' 120 ' + (H - 190) + ' 150 ' + (H - 120) + 'C180 ' + (H - 50) + ' 240 ' + (H - 34) + ' 330 ' + (H - 30) + 'C350 ' + (H - 20) + ' 360 ' + (H - 10) + ' 362 ' + H + 'H0Z" fill="' + fr2 + '"/>';
      im(ctx, 'N03-may-vua', 330, 110, 170, { a: 'cc' });
      im(ctx, pilot(ctx), 205, 345, 330, { a: 'cc', r: -4 });
      notesAt(ctx, [[W - 290, 70, 54, 0, -10], [W - 215, 52, 46, 1, 8], [W - 140, 92, 62, 2, -6], [W - 75, 150, 48, 3, 10], [W - 110, 230, 56, 4, -8]]);
      notesAt(ctx, [[60, H - 180, 48, 5, 12], [90, H - 95, 58, 6, -8], [170, H - 60, 46, 7, 6], [250, H - 80, 52, 0, -12]]);
      im(ctx, 'R02-dia-cau-cong-trinh', W - 250, H - ins + 4, 430);
      h += textBox(ctx, { x: 430, y: 66, w: 690, h: H - 132, al: 'c', fs: 46 }, { vars: vv, cls: 'b2-r' });
    } else {
      var por = ctx.por;
      s += '<path d="M' + (W - 300) + ' 0C' + (W - 260) + ' 80 ' + (W - 180) + ' 90 ' + (W - 140) + ' 170C' + (W - 110) + ' 230 ' + (W - 60) + ' 280 ' + W + ' 300V0Z" fill="' + fr2 + '"/>';
      s += '<path d="M0 ' + (H - 330) + 'C70 ' + (H - 310) + ' 130 ' + (H - 250) + ' 150 ' + (H - 170) + 'C180 ' + (H - 70) + ' 240 ' + (H - 40) + ' 330 ' + (H - 34) + 'C350 ' + (H - 20) + ' 362 ' + (H - 10) + ' 364 ' + H + 'H0Z" fill="' + fr2 + '"/>';
      im(ctx, pilot(ctx), 250, 230, 380, { a: 'cc', r: -4 });
      notesAt(ctx, [[W - 250, 72, 56, 0, -10], [W - 170, 54, 48, 1, 8], [W - 100, 110, 64, 2, -6], [W - 70, 210, 50, 3, 10]]);
      notesAt(ctx, [[64, H - 250, 50, 4, 12], [92, H - 150, 60, 5, -8], [180, H - 74, 48, 6, 6]]);
      im(ctx, 'R02-dia-cau-cong-trinh', W - 300, H - ins + 4, por ? 600 : 540);
      h += textBox(ctx, { x: 90, y: por ? 420 : 380, w: W - 180, h: por ? 460 : 330, al: 'c', fs: 60 }, { vars: vv, cls: 'b2-r' });
    }
    return { art: svg(W, H, s), tx: h };
  }

  /* ---- R2. Mây xanh: nền trời, mây, ảnh tròn viền nét vẽ tay, khinh khí cầu, quả địa cầu ---- */
  function rmonMay(ctx){
    var W = ctx.W, H = ctx.H, p = ctx.p, cov = ctx.cov, s = '', h = '', sky = ctx.pi === 0 || ctx.pi == null ? '#c4eff7' : lt(p.bg2, .25);
    var vv = vars(p, { ink: '#4a2a1a', acc: pick(['#f26b3a', p.acc]) });
    s += '<rect width="' + W + '" height="' + H + '" fill="' + sky + '"/>';
    if (cov) {
      im(ctx, 'N03-may-to', W - 110, 120, 250, { a: 'cc' }); im(ctx, 'N03-may-vua', 80, 270, 190, { a: 'cc' }); im(ctx, 'N03-may-nho', 700, 72, 130, { a: 'cc' }); im(ctx, 'N03-may-to', W - 60, H - 70, 220, { a: 'cc' });
      s += sketchRing(1300, 300, 200) + photo(ctx, 0, { c: [1300, 300, 200] });
      im(ctx, 'R02-dia-cau-cong-trinh', 300, H + 6, 540);
      im(ctx, P2.balloon, 600, 150, 74, { a: 'cc', r: 6 });
      im(ctx, 'N03-may-nho', 1110, 90, 110, { a: 'cc' });
      h += textBox(ctx, { x: 640, y: 70, w: 450, h: H - 140, al: 'c', fs: 44 }, { vars: vv, cls: 'b2-r b2-rm' });
    } else {
      var por = ctx.por, cy = por ? 820 : 690, r = por ? 250 : 215;
      im(ctx, 'N03-may-to', W - 70, 120, 230, { a: 'cc' }); im(ctx, 'N03-may-vua', 70, 330, 180, { a: 'cc' }); im(ctx, 'N03-may-vua', W - 30, H - 280, 180, { a: 'cc' });
      s += sketchRing(W / 2 + 140, cy, r) + photo(ctx, 0, { c: [W / 2 + 140, cy, r] });
      im(ctx, 'R02-dia-cau-cong-trinh', 220, H + 6, por ? 470 : 420);
      im(ctx, P2.balloon, 160, cy - r - 30, 80, { a: 'cc', r: -6 });
      h += textBox(ctx, { x: 80, y: 60, w: W - 160, h: cy - r - 150, al: 'c', fs: 52 }, { vars: vv, cls: 'b2-r b2-rm', noInfo: !por });
    }
    return { art: svg(W, H, s), tx: h };
  }

  /* ---- R3. Huy chương: khung ngọc + sóng vàng, ảnh polaroid, huy chương, cúp, nốt nhạc ---- */
  /* lỗ ảnh trong F01-khung-polaroid.png (331 × 350): x 40, y 37, 247 × 232 */
  function polaroid(ctx, i, x, y, w){
    var k = w / 331, hx = x + 40 * k - 4, hy = y + 37 * k - 4, hw = 247 * k + 8, hh = 232 * k + 8;
    var sv = photo(ctx, i, { d: 'M' + n(hx) + ' ' + n(hy) + 'H' + n(hx + hw) + 'V' + n(hy + hh) + 'H' + n(hx) + 'Z', box: [hx, hy, hw, hh] });
    im(ctx, 'F01-khung-polaroid', x, y, w, { a: 'lt' });
    return sv;
  }
  function rmonHuy(ctx){
    var W = ctx.W, H = ctx.H, p = ctx.p, cov = ctx.cov, s = '', h = '', fr = rFrame(ctx), fr2 = dk(fr, .14), ins = cov ? 40 : 50, rad = cov ? 40 : 50;
    var vv = vars(p, { ink: pick(['#a8603a', p.ink]), acc: pick([p.acc, p.ink]) });
    var y1 = '#ffd54f';
    s += '<rect width="' + W + '" height="' + H + '" fill="' + fr + '"/><rect x="' + ins + '" y="' + ins + '" width="' + (W - ins * 2) + '" height="' + (H - ins * 2) + '" rx="' + rad + '" fill="#ffffff"/>';
    s += '<path d="M0 0H' + (cov ? 330 : 360) + 'C' + (cov ? 290 : 320) + ' 50 220 60 150 80C90 96 40 120 0 160Z" fill="' + fr2 + '"/><path d="M0 120C60 100 110 70 170 56C230 42 290 30 ' + (cov ? 340 : 370) + ' 0" stroke="' + y1 + '" stroke-width="7" fill="none"/>';
    s += '<path d="M' + W + ' ' + H + 'H' + (W - (cov ? 380 : 420)) + 'C' + (W - 330) + ' ' + (H - 50) + ' ' + (W - 250) + ' ' + (H - 70) + ' ' + (W - 170) + ' ' + (H - 100) + 'C' + (W - 100) + ' ' + (H - 126) + ' ' + (W - 50) + ' ' + (H - 160) + ' ' + W + ' ' + (H - 200) + 'Z" fill="' + fr2 + '"/><path d="M' + (W - (cov ? 400 : 440)) + ' ' + H + 'C' + (W - 320) + ' ' + (H - 70) + ' ' + (W - 200) + ' ' + (H - 100) + ' ' + (W - 120) + ' ' + (H - 140) + 'C' + (W - 70) + ' ' + (H - 166) + ' ' + (W - 30) + ' ' + (H - 196) + ' ' + W + ' ' + (H - 230) + '" stroke="' + y1 + '" stroke-width="7" fill="none"/>';
    im(ctx, P2.star, 92, 86, 90, { a: 'cc' });
    s += G(zigzag(70, '#4fc3c8', 6), W - 100, 90) + G(zigzag(70, '#e2503f', 6), W - 100, 116);
    notesAt(ctx, [[W - 330, H - 110, 56, 0, -10], [W - 255, H - 175, 70, 2, 8], [W - 175, H - 140, 60, 4, 0]]);
    if (cov) {
      s += G(zigzag(60, '#4fc3c8', 6), 40, H / 2 - 10) + G(zigzag(60, '#e2503f', 6), 40, H / 2 + 16);
      im(ctx, P2.medal, W - 245, 215, 120);
      s += polaroid(ctx, 0, 250, 80, 380);
      im(ctx, P2.cup, 700, H - 52, 150);
      h += textBox(ctx, { x: 760, y: 70, w: 560, h: H - 150, al: 'c', fs: 44 }, { vars: vv, cls: 'b2-r b2-rh' });
    } else {
      var por = ctx.por, pw = por ? 560 : 480, ph = pw * 350 / 331, px = (W - pw) / 2 - 30, py = H - ph - (por ? 140 : 110);
      im(ctx, P2.medal, W - 140, 250, 96);
      s += polaroid(ctx, 0, px, py, pw);
      im(ctx, P2.cup, px + pw + 70, H - 90, 150);
      h += textBox(ctx, { x: 150, y: 90, w: W - 300, h: py - 110, al: 'c', fs: 50 }, { vars: vv, cls: 'b2-r b2-rh', noInfo: !por });
    }
    return { art: svg(W, H, s), tx: h };
  }

  var L2 = { 'anh-tron': anhTron, 'khoi-song': khoiSong, 'o-gia': oGia, 'cau-vong': cauVong, 'nua-anh': nuaAnh, 'rmon-vien': rmonVien, 'rmon-may': rmonMay, 'rmon-huy': rmonHuy };
  /* bố cục dùng ảnh: số khung ảnh */
  var NANH = { 'anh-tron': 2, 'khoi-song': 3, 'o-gia': 1, 'cau-vong': 0, 'nua-anh': 2, 'rmon-vien': 0, 'rmon-may': 1, 'rmon-huy': 1 };
  window.BNLAY2 = { L: L2, NANH: NANH, render: function(lay, ctx){ ctx.imgs = []; ctx.ki = 0; var r = L2[lay](ctx); return { art: r.art, tx: ctx.imgs.join('') + r.tx }; } };
})();
