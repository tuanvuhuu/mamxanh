/* Công cụ Banner fanpage: chọn khổ, chủ đề, mẫu bố cục, bảng màu; sửa chữ; tải PNG đúng kích thước */
(function(){
  var M = window.MAU, P = M.P, A = window.BNART, $ = function(i){ return document.getElementById(i); };
  var KS = 'rmonos-banner';
  var SIZES = [
    { k: 'bia', t: 'Ảnh bìa fanpage', d: '1640 × 624', W: 1640, H: 624 },
    { k: 'vuong', t: 'Bài đăng vuông', d: '1080 × 1080', W: 1080, H: 1080 },
    { k: 'doc', t: 'Bài đăng dọc', d: '1080 × 1350', W: 1080, H: 1350 },
    { k: 'ngang', t: 'Bài đăng ngang', d: '1400 × 990', W: 1400, H: 990 }
  ];
  /* chị Hằng bỏ 6 bố cục cũ (Huy chương, Ảnh tròn, Khối sóng, Ô ưu đãi, Cầu vồng, Nửa ảnh) 30/10/2026; mã vẫn giữ trong banner-lay2.js */
  var LAYS = [['rmon-vien', 'Khung RMON'], ['rmon-may', 'Mây xanh']];
  /* 3 mẫu cũ (giua, tranh, vien) dùng hình tự vẽ bằng code: tạm ẩn, mã vẫn giữ */
  var L2 = window.BNLAY2, KA = 'rmonos-banner-anh';
  /* ảnh trường (tối đa 3), lưu riêng trong máy */
  var ANH = (M.get(KA) || []).slice(0, 3);

  /* ---------- 4 bảng màu dùng chung (bảng 1 theo dịp) ---------- */
  var PAL = {
    hong: { n: 'Hồng đào', bg: '#fff1f3', bg2: '#ffd3dc', card: '#ffffff', ink: '#c2185b', sub: '#4a2733', acc: '#ec407a', line: '#f48fb1', a1: '#f06292', a2: '#ffb74d', a3: '#4dd0c4', a4: '#ffd54f', leaf: '#66bb6a', gnd: '#ffffff', gnd2: '#f6e2e4', cap: '#a8324f', xg: '#6aa982', xr: '#e9718b' },
    mint: { n: 'Xanh mint – ngọc', bg: '#e6f8f6', bg2: '#b9ebe5', card: '#ffffff', ink: '#0f6e74', sub: '#244a4d', acc: '#16a5a8', line: '#6fd0cb', a1: '#26b5bd', a2: '#ffc93c', a3: '#ff8a65', a4: '#9ccc65', leaf: '#43a878', gnd: '#ffffff', gnd2: '#d9f0ed', cap: '#1d6b70', xg: '#3f9a7d', xr: '#f08a76' },
    kem: { n: 'Kem – nâu ấm', bg: '#fff7ea', bg2: '#ffe3bd', card: '#fffdf8', ink: '#7a3b12', sub: '#4a3326', acc: '#e07b24', line: '#f0b97a', a1: '#f29a3f', a2: '#ffd166', a3: '#e8603c', a4: '#f6a8a0', leaf: '#7cb342', gnd: '#fffaf1', gnd2: '#efe1ca', cap: '#6b3a1e', xg: '#6f8f55', xr: '#c45a3e' },
    navy: { n: 'Xanh navy – vàng', dark: 1, bg: '#2a48a0', bg2: '#1a2d6b', card: '#fff8e8', ink: '#1f2f63', sub: '#3e4766', acc: '#c98a12', line: '#e5b84a', tInk: '#ffe7a3', tSub: '#e8ecf7', tAcc: '#f2c14e', a1: '#f2c14e', a2: '#ffffff', a3: '#ef8f74', a4: '#8fd0c6', leaf: '#6fb59a', gnd: '#eef2fb', gnd2: '#c9d3ec', cap: '#1f2f63', xg: '#3f8f6b', xr: '#e0604f', moon: '#ffe08a' }
  };
  /* ---------- Chủ đề: nội dung mẫu + bảng màu truyền thống ---------- */
  var TH = [
    { k: 'khai-giang', g: 'sk', t: 'Khai giảng', ic: '🎒', p1: { n: 'Nắng tựu trường', bg: '#fff8e3', bg2: '#ffe8b0', card: '#ffffff', ink: '#1e5aa8', sub: '#3d4a5c', acc: '#e2574c', line: '#8db8ea', a1: '#4c9be8', a2: '#ffcd3c', a3: '#ef6b5b', a4: '#7bd389', leaf: '#6cc070' },
      c: { kicker: 'Chào năm học mới', title: 'Lễ khai giảng\nnăm học 2027 – 2028', sub: '', badge: '', i1: '7h30 · Chủ Nhật 05/09/2027', i2: '', i3: '' } },
    { k: 'trung-thu', g: 'sk', t: 'Trung thu', ic: '🏮', p1: { n: 'Đêm trăng xanh', dark: 1, bg: '#2aa6c4', bg2: '#137aa3', card: '#fffaf0', ink: '#0f5f80', sub: '#3c5560', acc: '#e0712c', line: '#8fd3e6', tInk: '#ffffff', tSub: '#eaf8fc', tAcc: '#ffe08a', a1: '#ffcf33', a2: '#ffffff', a3: '#e8573a', a4: '#f29b4b', leaf: '#7cc08a', gnd: '#ffffff', gnd2: '#cfeef7' },
      c: { kicker: 'Vui Tết Trung thu', title: 'Đêm hội\nTrăng rằm', sub: '', badge: '', i1: '16h00 · Thứ Tư 15/09/2027', i2: '', i3: '' } },
    { k: '20-11', g: 'sk', t: '20/11', ic: '💐', p1: { n: 'Hồng tri ân', bg: '#fff4ef', bg2: '#fcdcd2', card: '#fffdfb', ink: '#b3263f', sub: '#5a3d40', acc: '#e05a6d', line: '#f0a3ad', a1: '#ef6f86', a2: '#ffd27a', a3: '#8fc9e4', a4: '#ffb3c4', leaf: '#79b37a' },
      c: { kicker: 'Tri ân thầy cô', title: 'Mừng ngày\nNhà giáo Việt Nam 20/11', sub: '', badge: '', i1: '', i2: '', i3: '' } },
    { k: 'giang-sinh', g: 'sk', t: 'Giáng sinh', ic: '🎄', p1: { n: 'Đỏ Noel', dark: 1, bg: '#d4454c', bg2: '#a3262f', card: '#fffaf3', ink: '#b3242f', sub: '#4a3a3a', acc: '#2f8a5b', line: '#e8a2a6', tInk: '#ffffff', tSub: '#fff2ee', tAcc: '#ffe08a', a1: '#ffe08a', a2: '#ffffff', a3: '#2f8a5b', a4: '#f6c445', leaf: '#2f8a5b', gnd: '#ffffff', gnd2: '#dbe8f3', xg: '#2f8a5b', xr: '#d8343f' },
      c: { kicker: 'Merry Christmas', title: 'Giáng sinh an lành', sub: '', badge: '', i1: '9h00 · Thứ Năm 24/12/2026', i2: '', i3: '' } },
    { k: 'tet-duong-lich', g: 'sk', t: 'Tết Dương lịch', ic: '🎆', p1: { n: 'Đêm giao thừa', dark: 1, bg: '#3d2c78', bg2: '#21184d', card: '#fffaf0', ink: '#3d2c78', sub: '#4a4560', acc: '#e0507a', line: '#c7b8f0', tInk: '#ffe9a8', tSub: '#efeaff', tAcc: '#ff9fc0', a1: '#ffcf4d', a2: '#ff8fb1', a3: '#7fd6e6', a4: '#b59cff', leaf: '#7fc6a4', gnd: '#f3efff', gnd2: '#cfc5ee' },
      c: { kicker: 'Happy New Year', title: 'Chào năm mới 2027', sub: '', badge: '', i1: 'Nghỉ 01/01 – 03/01/2027', i2: '', i3: '' } },
    { k: 'tet-nguyen-dan', g: 'sk', t: 'Tết Nguyên đán', ic: '🧧', p1: { n: 'Đỏ Tết', bg: '#f9dcc8', bg2: '#f2b99b', card: '#c23a2e', ink: '#9e2a22', sub: '#6a3a2e', acc: '#c23a2e', line: '#f2c98a', cInk: '#ffe9b0', cSub: '#fff3df', cAcc: '#ffd27a', a1: '#f7a8b8', a2: '#ffcf40', a3: '#d6402f', a4: '#f6b93b', leaf: '#6f9e4f', gnd: '#fffaf3', gnd2: '#f6e1d3' },
      c: { kicker: 'Cung chúc tân xuân', title: 'Mừng xuân\nĐinh Mùi 2027', sub: '', badge: '', i1: 'Nghỉ Tết 04/02 – 10/02/2027', i2: '', i3: '' } },
    { k: 'van-hoa', g: 'sk', t: 'Ngày Văn hóa VN', ic: '🪷', p1: { n: 'Nâu cam', bg: '#fbefe2', bg2: '#f3d6b8', card: '#ffffff', ink: '#8f2a1f', sub: '#4a3326', acc: '#b8561b', line: '#e8b98a', a1: '#d9822b', a2: '#f2c14e', a3: '#2f8f83', a4: '#f4a3a0', leaf: '#4e7a3a' },
      c: { kicker: 'Tự hào bản sắc Việt', title: 'Ngày Văn hóa\nViệt Nam 24/11', sub: '', badge: '', i1: 'Nghỉ Thứ Ba 24/11/2026', i2: '', i3: '' } },
    { k: 'gio-to', g: 'sk', t: 'Giỗ Tổ Hùng Vương', ic: '🥁', p1: { n: 'Đỏ son', bg: '#f7ede4', bg2: '#ecd2bf', card: '#ffffff', ink: '#8e2a1f', sub: '#3a1a12', acc: '#4e7a3a', line: '#e0b08a', a1: '#c8372d', a2: '#f2c14e', a3: '#4e7a3a', a4: '#f4a3a0', leaf: '#4e7a3a' },
      c: { kicker: 'Uống nước nhớ nguồn', title: 'Giỗ Tổ\nHùng Vương', sub: '', badge: '', i1: 'Nghỉ 16/04 – 18/04/2027', i2: '', i3: '' } },
    { k: '30-4', g: 'sk', t: '30/4 – 1/5', ic: '🇻🇳', p1: { n: 'Đỏ cờ', bg: '#fdebe8', bg2: '#f7c9c1', card: '#ffffff', ink: '#c8211a', sub: '#2a1714', acc: '#f0b000', line: '#f2a39a', a1: '#d9251d', a2: '#f5b400', a3: '#2f8f83', a4: '#f4a3a0', leaf: '#4e7a3a' },
      c: { kicker: 'Mừng ngày thống nhất', title: 'Nghỉ lễ\n30/4 – 1/5', sub: '', badge: '', i1: 'Nghỉ 30/04 – 03/05/2027', i2: '', i3: '' } },
    { k: '2-9', g: 'sk', t: 'Quốc khánh 2/9', ic: '⭐', p1: { n: 'Đỏ vàng', bg: '#fff1e6', bg2: '#f9cfb8', card: '#ffffff', ink: '#c8211a', sub: '#33150f', acc: '#f0b000', line: '#f2a39a', a1: '#c8211a', a2: '#f0b000', a3: '#2f8f83', a4: '#f4a3a0', leaf: '#4e7a3a' },
      c: { kicker: 'Mừng Quốc khánh', title: 'Quốc khánh 2/9', sub: '', badge: '', i1: 'Nghỉ 02/09 – 05/09/2027', i2: '', i3: '' } },
    { k: '8-3', g: 'sk', t: '8/3', ic: '🌷', p1: { n: 'Hồng nhung', bg: '#fbe6ea', bg2: '#f4c6cf', card: '#fffafb', ink: '#a3123a', sub: '#5a3a44', acc: '#d63b62', line: '#eda3b5', a1: '#e8476b', a2: '#ffb3c4', a3: '#ffd27a', a4: '#c79be0', leaf: '#7aad6d' },
      c: { kicker: 'Gửi yêu thương tới mẹ và cô', title: 'Mừng ngày\nQuốc tế Phụ nữ 8/3', sub: '', badge: '', i1: '', i2: '', i3: '' } },
    { k: '1-6', g: 'sk', t: '1/6 Thiếu nhi', ic: '🎈', p1: { n: 'Cầu vồng nắng', bg: '#eaf7ff', bg2: '#c6e9fb', card: '#ffffff', ink: '#e0533a', sub: '#3a4a5a', acc: '#2a9dc8', line: '#9fd4ef', a1: '#ff8a5b', a2: '#ffd23f', a3: '#4cc3e8', a4: '#7bd389', leaf: '#5fbf6f' },
      c: { kicker: 'Ngày hội của bé', title: 'Tết Thiếu nhi 1/6', sub: '', badge: '', i1: '8h00 · Thứ Ba 01/06/2027', i2: '', i3: '' } },
    { k: 'ra-truong', g: 'sk', t: 'Lễ ra trường', ic: '🎓', p1: { n: 'Xanh học thuật', bg: '#edf2fb', bg2: '#d3e0f5', card: '#ffffff', ink: '#1e3f8a', sub: '#3a4660', acc: '#c7922c', line: '#e0c27a', a1: '#5b84d6', a2: '#f2c14e', a3: '#e86b6b', a4: '#9fd0e8', leaf: '#6bb38a', cap: '#24356e' },
      c: { kicker: 'Tạm biệt mầm non', title: 'Lễ tốt nghiệp\ncác bé lớp Lá', sub: '', badge: '', i1: '8h00 · Thứ Bảy 29/05/2027', i2: '', i3: '' } },
    { k: 'chao-he', g: 'sk', t: 'Chào hè', ic: '☀️', p1: { n: 'Biển xanh', bg: '#e3f6fd', bg2: '#bfe8f8', card: '#ffffff', ink: '#0d7fa8', sub: '#36515c', acc: '#ff8a3d', line: '#8fd3ea', a1: '#ffb238', a2: '#3cc3e0', a3: '#ff6f61', a4: '#ffb3c4', leaf: '#3fae7a', sea: '#4fc0dc' },
      c: { kicker: 'Hello Summer', title: 'Chào hè 2027', sub: '', badge: '', i1: '', i2: '', i3: '' } },
    { k: 'tuyen-sinh', g: 'ts', t: 'Tuyển sinh', ic: '🏫', p1: { n: 'Cam nắng', bg: '#fff8e8', bg2: '#ffe6b8', card: '#ffffff', ink: '#d9542f', sub: '#4a4038', acc: '#2a9db0', line: '#f6b98f', a1: '#ff9a4d', a2: '#ffd84d', a3: '#4cb8c4', a4: '#8fd17f', leaf: '#6cbf6a' },
      c: { kicker: 'Chào đón bé yêu', title: 'Tuyển sinh\nnăm học 2027 – 2028', sub: '', badge: 'Tặng 1 tuần học thử', i1: 'Nhận trẻ 18 tháng – 6 tuổi', i2: '', i3: '' } },
    { k: 'ngay-hoi', g: 'ts', t: 'Ngày hội trải nghiệm', ic: '🧸', p1: { n: 'Vườn xanh', bg: '#f0f9e8', bg2: '#d6efc2', card: '#ffffff', ink: '#2f7a3d', sub: '#3f4a3c', acc: '#e8743b', line: '#a8d48f', a1: '#f6b13d', a2: '#ef6f6c', a3: '#5bb6d6', a4: '#f4a3b5', leaf: '#5aa45a' },
      c: { kicker: 'Mời ba mẹ cùng bé ghé thăm', title: 'Ngày hội trải nghiệm', sub: '', badge: 'Miễn phí · Có quà cho bé', i1: '8h30 · Thứ Bảy 20/03/2027', i2: '', i3: '' } },
    { k: 'uu-dai', g: 'ts', t: 'Ưu đãi học phí', ic: '🎁', p1: { n: 'Đỏ cam ưu đãi', bg: '#fff3e6', bg2: '#ffdcc0', card: '#ffffff', ink: '#c2372e', sub: '#4f3c34', acc: '#e88a1a', line: '#f5b48a', a1: '#e8483b', a2: '#ffc93c', a3: '#4cb8c4', a4: '#ff9f80', leaf: '#6fae6a' },
      c: { kicker: 'Early bird', title: 'Ưu đãi học phí\nnhập học sớm', sub: '', badge: 'Giảm 10% học phí', i1: 'Đăng ký trước 30/04/2027', i2: '', i3: '' } },
    { k: 'lop-he', g: 'ts', t: 'Lớp hè', ic: '🎨', p1: { n: 'Lá non – vàng chanh', bg: '#f3fbe8', bg2: '#ddf2c4', card: '#ffffff', ink: '#2c7a4b', sub: '#3d4a3e', acc: '#f08c2e', line: '#a9d78e', a1: '#ffcb3c', a2: '#46b7d9', a3: '#ff7a6b', a4: '#f4a3b5', leaf: '#57b06a' },
      c: { kicker: 'Hè này con học gì?', title: 'Lớp hè 2027', sub: '', badge: 'Học thử miễn phí', i1: 'Khai giảng 07/06 · Bé 3 – 6 tuổi', i2: '', i3: '' } },
    { k: 'tuyen-dung', g: 'ts', t: 'Tuyển dụng giáo viên', ic: '👩‍🏫', p1: { n: 'Xanh biển', bg: '#ecf4fb', bg2: '#d2e5f5', card: '#ffffff', ink: '#1d4f8f', sub: '#3a4656', acc: '#e8743b', line: '#9fc3e6', a1: '#3d7cc9', a2: '#ffcf5a', a3: '#f28b6b', a4: '#9fd8c8', leaf: '#6bb38a' },
      c: { kicker: 'Gia nhập đại gia đình', title: 'Tuyển dụng\ngiáo viên mầm non', sub: '', badge: 'Lương 8 – 12 triệu', i1: 'Giáo viên · Bảo mẫu · Trợ giảng', i2: '', i3: '' } }
  ];
  var BY = {}; TH.forEach(function(t){ BY[t.k] = t; });
  var PKEYS = ['p1', 'hong', 'mint', 'kem', 'navy'];
  function pal(th, i){
    var b = i === 0 ? th.p1 : PAL[PKEYS[i]], p = Object.assign({}, b);
    p.cInk = p.cInk || p.ink; p.cSub = p.cSub || p.sub; p.cAcc = p.cAcc || p.acc;
    p.tInk = p.tInk || p.ink; p.tSub = p.tSub || p.sub; p.tAcc = p.tAcc || p.acc;
    p.gnd = p.gnd || '#ffffff'; p.gnd2 = p.gnd2 || BNPRIM.mix(p.bg2, '#ffffff', .45);
    p.card = p.card || '#ffffff'; p.cap = p.cap || BNPRIM.dk(p.a1, .5);
    p.xg = p.xg || BNPRIM.mix(p.leaf, '#1f5a3a', .3); p.xr = p.xr || p.a3;
    return p;
  }

  /* ---------- Trạng thái ---------- */
  var S = Object.assign({ sz: 'bia', k: 'tuyen-sinh', lay: {}, pal: {}, sua: {}, safe: true }, M.get(KS) || {});
  if (!BY[S.k]) S.k = 'tuyen-sinh';
  function save(){ M.put(KS, S); }
  function sz(){ return SIZES.filter(function(x){ return x.k === S.sz; })[0] || SIZES[0]; }
  /* danh sách bố cục theo chủ đề + khổ: nền vẽ sẵn đứng đầu; khổ ngang chỉ dùng nền vẽ sẵn (nếu chủ đề có) */
  /* chỉ dùng nền vẽ sẵn; bố cục chữ cũ chỉ còn làm dự phòng khi chủ đề chưa có nền */
  function LS(){ var nn = window.BNNEN ? window.BNNEN.lays(S.k, S.sz) : []; return nn.length ? nn : LAYS; }
  function lay(){ var l = S.lay[S.k], ls = LS(); return ls.some(function(x){ return x[0] === l; }) ? l : ls[0][0]; }
  function pi(){ return S.pal[S.k] || 0; }
  var F = ['kicker', 'title', 'sub', 'badge', 'i1', 'i2', 'i3', 'foot'];
  var DEF = { foot: '{dc} · {sdt}' };
  function fill(t){ return String(t || '').replace(/\{ten\}/g, P.name || 'Mầm Xanh Preschool').replace(/\{sdt\}/g, P.phone || '0981 000 000').replace(/\{dc\}/g, P.addr || 'Số 12 đường Hoa Sữa, Hà Nội'); }
  function val(f, k){ k = k || S.k; var s = S.sua[k]; return s && s[f] != null ? s[f] : fill(BY[k].c[f] != null ? BY[k].c[f] : DEF[f]); }

  function lum(c){ var x = c.replace('#', ''); return (parseInt(x.substr(0, 2), 16) * .299 + parseInt(x.substr(2, 2), 16) * .587 + parseInt(x.substr(4, 2), 16) * .114) / 255; }
  /* ---------- Vẽ banner ---------- */
  var e = M.esc;
  function infoLine(t){ if (!t) return ''; var i = t.indexOf(':'); return '<p>' + (i > 0 && i < 26 ? '<span>' + e(t.slice(0, i + 1)) + '</span> <b>' + e(t.slice(i + 1).trim()) + '</b>' : '<b>' + e(t) + '</b>') + '</p>'; }
  function html(k, L, pIdx, sObj, opts){
    if (L2 && L2.L[L]) {
      var th2 = BY[k], g2 = function(f){ return opts && opts.sample ? fill(th2.c[f] != null ? th2.c[f] : DEF[f]) : val(f, k); }, v = {};
      F.forEach(function(f){ v[f] = g2(f) || ''; });
      var ctx = { k: k, p: pal(th2, pIdx), W: sObj.W, H: sObj.H, cov: sObj.W > sObj.H * 1.5, por: sObj.H > sObj.W * 1.1, v: v, P: P, photos: ANH, pi: pIdx };
      var r2 = L2.render(L, ctx), out = '<div class="bn-art">' + r2.art + '</div>' + r2.tx;
      if (ctx.cov && !(opts && (opts.sample || opts.thumb))) out += '<div class="bn-safe no-print"' + (S.safe ? '' : ' hidden') + '><i class="l"></i><i class="r"></i><b>Vùng an toàn trên điện thoại · 1230 px</b></div>';
      return out;
    }
    var th = BY[k], p = pal(th, pIdx), W = sObj.W, H = sObj.H, bx = A.box(L, W, H), card = L === 'giua';
    var ink = card ? p.cInk : p.tInk, sub = card ? p.cSub : p.tSub, acc = card ? p.cAcc : p.tAcc;
    var darkTxt = card ? lum(p.card) < .5 : !!p.dark;
    var g = function(f){ return opts && opts.sample ? fill(th.c[f]) : val(f, k); };
    var cov = W > H * 1.5, base = cov ? 1.12 : (H > W * 1.1 ? 1.58 : 1.4);
    var lines = g('title').split('\n').map(function(x){ return '<span>' + e(x) + '</span>'; }).join('');
    var badge = g('badge'), i1 = g('i1'), i2 = g('i2'), i3 = g('i3');
    var s = '<div class="bn-art">' + A.scene(k, L, W, H, p) + '</div>' +
      '<div class="bn-tx al-' + bx.al + '" style="left:' + bx.x + 'px;top:' + bx.y + 'px;width:' + bx.w + 'px;height:' + bx.h + 'px;--ink:' + ink + ';--sub:' + sub + ';--acc:' + acc + ';--bdg:' + (darkTxt ? p.tAcc : acc) + ';--bdgt:' + (darkTxt ? '#2a1a14' : '#ffffff') + '">' +
      '<div class="bn-fit" style="font-size:' + Math.round(28 * base) + 'px">' +
      '<div class="bn-head"><span class="bn-logo' + (darkTxt ? ' plate' : '') + '">' + M.logo() + '</span></div>' +
      (g('kicker') ? '<p class="bn-k">' + e(g('kicker')) + '</p>' : '') +
      '<h2 class="bn-t">' + lines + '</h2>' +
      (g('sub') ? '<p class="bn-s">' + e(g('sub')) + '</p>' : '') +
      (badge ? '<p class="bn-b"><span>' + e(badge) + '</span></p>' : '') +
      ((i1 || i2 || i3) ? '<div class="bn-i">' + infoLine(i1) + infoLine(i2) + infoLine(i3) + '</div>' : '') +
      '</div></div>';
    if (cov && !(opts && opts.sample)) s += '<div class="bn-safe no-print"' + (S.safe ? '' : ' hidden') + '><i class="l"></i><i class="r"></i><b>Vùng an toàn trên điện thoại · 1230 px</b></div>';
    return s;
  }
  /* thu nhỏ chữ đến khi vừa khung */
  function fit(root){
    [].forEach.call(root.querySelectorAll('.bn-tx'), function(tx){
      var f = tx.querySelector('.bn-fit'), t = f.querySelector('.bn-t'), fs = parseFloat(f.style.fontSize), ts = 2.9, i = 0;
      /* tiêu đề dài: thu riêng tiêu đề trước (tối thiểu 1.9em), rồi mới thu cả khối */
      t.style.fontSize = ts + 'em';
      while (t.offsetWidth > tx.clientWidth && ts > 1.9) { ts *= .96; t.style.fontSize = ts.toFixed(2) + 'em'; }
      while ((f.scrollHeight > tx.clientHeight + 1 || f.scrollWidth > tx.clientWidth + 1 || t.offsetWidth > tx.clientWidth + 1) && i < 40) { fs *= .95; f.style.fontSize = fs.toFixed(1) + 'px'; i++; }
    });
    /* dải chân: co chữ cho vừa */
    [].forEach.call(root.querySelectorAll('.b2-foot'), function(ft){
      var fi = ft.querySelector('.b2-fi'), fs = parseFloat(fi.style.fontSize), i = 0;
      while ((fi.scrollHeight > ft.clientHeight - 4 || fi.scrollWidth > ft.clientWidth - 20) && i < 30) { fs *= .94; fi.style.fontSize = fs.toFixed(1) + 'px'; i++; }
    });
  }
  var po = $('poster'), wrap = $('ly-wrap');
  /* chỉnh chữ: kiểu chữ chung; cỡ chữ và vị trí lưu theo chủ đề + mẫu + khổ */
  if (!S.chu || typeof S.chu !== 'object') S.chu = {};
  if (!S.fx) S.fx = 'tron';
  function ck(){ return S.k + '|' + lay() + '|' + S.sz; }
  function ca(){ return S.chu[ck()] || {}; }
  function tf(a, dx, dy){ return 'translate(' + ((a.x || 0) + (dx || 0)) + 'px,' + ((a.y || 0) + (dy || 0)) + 'px) scale(' + (a.z || 100) / 100 + ')'; }
  function chuApply(){ var a = ca(); [].forEach.call(po.querySelectorAll('.bn-tx'), function(t){ t.style.transformOrigin = 'center top'; t.style.transform = tf(a); }); }
  var chu = CHU.panel($('bn-chu'), { drag: 1,
    get: function(){ return Object.assign({ f: S.fx }, ca()); },
    set: function(p){ if (p.f) { S.fx = p.f; delete p.f; S.chu[ck()] = Object.assign({}, ca(), p); save(); draw(); thumbs(); return; } S.chu[ck()] = Object.assign({}, ca(), p); save(); draw(); },
    reset: function(){ delete S.chu[ck()]; save(); draw(); } });
  CHU.drag(po, '.bn-tx', function(){ return sz().W; }, function(t, dx, dy){ t.style.transform = tf(ca(), dx, dy); },
    function(dx, dy){ var a = ca(); S.chu[ck()] = Object.assign({}, a, { x: (a.x || 0) + dx, y: (a.y || 0) + dy }); save(); draw(); chu.sync(); });
  M.sign(po);
  function draw(){
    var s = sz();
    po.style.width = s.W + 'px'; po.style.height = s.H + 'px';
    po.innerHTML = html(S.k, lay(), pi(), s);
    fit(po); CHU.setCls(po, S.fx); chuApply(); if (chu) chu.sync(); redrawFit();
    $('b-png').textContent = 'Tải ảnh PNG ' + s.W + ' × ' + s.H;
    swBox.parentNode.hidden = !!(window.BNNEN && window.BNNEN.is(lay()));
    $('bn-safe-row').hidden = s.k !== 'bia';
    $('bn-tip').textContent = s.k === 'bia' ? 'Ảnh bìa: giữ chữ và logo trong vùng giữa, điện thoại sẽ cắt bớt hai bên.' : 'Banner đẹp nhất khi ít chữ: một tiêu đề, một ưu đãi, một dòng thông tin. Ảnh tải về đúng ' + s.W + ' × ' + s.H + ' px.';
  }
  /* điện thoại: khung xem trước dính trên đầu nên giới hạn cao tối đa 30% màn hình, căn giữa */
  function redrawFit(){ var s = sz(), mob = window.innerWidth <= 900, k = Math.min(1, wrap.clientWidth / s.W, mob ? window.innerHeight * .3 / s.H : 9);
    po.style.transform = 'scale(' + k + ')'; po.style.marginLeft = mob ? Math.max(0, (wrap.clientWidth - s.W * k) / 2) + 'px' : ''; wrap.style.height = Math.ceil(s.H * k) + 'px'; }

  /* ---------- Giao diện bên trái ---------- */
  function pressed(box, attr, v){ [].forEach.call(box.querySelectorAll('[data-' + attr + ']'), function(b){ b.setAttribute('aria-pressed', String(b.dataset[attr] === String(v))); }); }
  var szBox = $('bn-size');
  szBox.innerHTML = SIZES.map(function(x){ var r = x.W / x.H, w = r > 1 ? 30 : Math.round(30 * r), h = r > 1 ? Math.round(30 / r) : 30; return '<button type="button" data-s="' + x.k + '"><i style="width:' + w + 'px;height:' + h + 'px"></i><span><b>' + x.t + '</b><small>' + x.d + '</small></span></button>'; }).join('');
  szBox.addEventListener('click', function(ev){ var b = ev.target.closest('button'); if (!b) return; S.sz = b.dataset.s; save(); pressed(szBox, 's', S.sz); draw(); thumbs(); redrawFit(); });
  function themes(g, el){
    var ORD = ['tuyen-sinh', 'ngay-hoi', 'uu-dai', 'lop-he', 'tuyen-dung', 'khai-giang', '2-9', 'trung-thu', '20-11', 'van-hoa', 'giang-sinh', 'tet-duong-lich', 'tet-nguyen-dan', '8-3', 'gio-to', '30-4', '1-6', 'ra-truong', 'chao-he'];
    el.innerHTML = TH.filter(function(t){ return t.g === g; }).sort(function(a, b){ var i = ORD.indexOf(a.k), j = ORD.indexOf(b.k); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j); }).map(function(t){ return '<button type="button" data-k="' + t.k + '"><span aria-hidden="true">' + t.ic + '</span> ' + t.t + '</button>'; }).join('');
    el.addEventListener('click', function(ev){ var b = ev.target.closest('button'); if (!b) return; S.k = b.dataset.k; save(); pressed($('bn-th1'), 'k', S.k); pressed($('bn-th2'), 'k', S.k); swatches(); form(); anh(); draw(); thumbs(); });
  }
  themes('sk', $('bn-th1')); themes('ts', $('bn-th2'));
  var lyBox = $('bn-lay');
  function thumbs(){
    var s = sz(), tw = 104, k = tw / s.W, th = Math.round(s.H * k);
    lyBox.innerHTML = LS().map(function(l){ return '<button type="button" data-l="' + l[0] + '"><span class="bn-thv" style="height:' + th + 'px"><span class="bn-po" style="width:' + s.W + 'px;height:' + s.H + 'px;transform:scale(' + k + ')">' + html(S.k, l[0], pi(), s, { thumb: 1 }) + '</span></span>' + l[1] + '</button>'; }).join('');
    [].forEach.call(lyBox.querySelectorAll('.bn-safe'), function(x){ x.remove(); });
    fit(lyBox); CHU.setCls(lyBox, S.fx); pressed(lyBox, 'l', lay());
  }
  lyBox.addEventListener('click', function(ev){ var b = ev.target.closest('button'); if (!b) return; S.lay[S.k] = b.dataset.l; save(); pressed(lyBox, 'l', lay()); anh(); draw(); chu.sync(); });
  var swBox = $('bn-pal');
  function swatches(){
    var th = BY[S.k];
    swBox.innerHTML = PKEYS.map(function(_, i){ var p = pal(th, i); return '<button type="button" data-p="' + i + '" title="' + e(p.n) + '" aria-label="Bảng màu ' + e(p.n) + '"><i style="background:linear-gradient(135deg,' + p.bg + ' 0 34%,' + (i === 0 && th.p1.cInk ? p.card : p.cInk) + ' 34% 67%,' + p.a1 + ' 67%)"></i></button>'; }).join('');
    pressed(swBox, 'p', pi()); $('bn-pal-n').textContent = pal(th, pi()).n;
  }
  swBox.addEventListener('click', function(ev){ var b = ev.target.closest('button'); if (!b) return; S.pal[S.k] = +b.dataset.p; save(); swatches(); draw(); thumbs(); });
  /* ---------- Ảnh trường ---------- */
  var anBox = $('bn-anh'), anFile = $('bn-anh-file'), anSlot = 0;
  function anh(){
    var need = L2 && L2.NANH[lay()];
    anBox.innerHTML = [0, 1, 2].map(function(i){
      return ANH[i] ? '<div class="sl has" data-a="' + i + '"><img src="' + ANH[i] + '" alt="Ảnh ' + (i + 1) + '"><span class="no">Ảnh ' + (i + 1) + '</span><button type="button" class="x" data-x="' + i + '" aria-label="Bỏ ảnh ' + (i + 1) + '">×</button></div>'
        : '<button type="button" class="sl" data-a="' + i + '"><b>+</b>Ảnh ' + (i + 1) + '</button>';
    }).join('');
    $('bn-anh-n').textContent = need ? 'mẫu này dùng ' + need + ' ảnh' : (need === 0 ? 'mẫu này không cần ảnh' : 'dùng cho mẫu có khung ảnh');
    $('bn-foot-f').hidden = !(L2 && L2.L[lay()] && lay() !== 'cau-vong');
  }
  anBox.addEventListener('click', function(ev){
    var x = ev.target.closest('[data-x]');
    if (x) { ANH.splice(+x.dataset.x, 1); M.put(KA, ANH); anh(); draw(); thumbs(); return; }
    var b = ev.target.closest('[data-a]'); if (!b) return;
    anSlot = Math.min(+b.dataset.a, ANH.length); anFile.value = ''; anFile.click();
  });
  /* thu ảnh về cạnh dài 1400 px, JPEG – đủ nét cho banner mà nhẹ máy */
  anFile.addEventListener('change', function(){
    var file = this.files && this.files[0]; if (!file) return;
    var rd = new FileReader();
    rd.onload = function(){
      var im = new Image();
      im.onload = function(){
        var k = Math.min(1, 1400 / Math.max(im.width, im.height)), c = document.createElement('canvas');
        c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        ANH[anSlot] = c.toDataURL('image/jpeg', .86);
        try { localStorage.setItem(KA, JSON.stringify(ANH)); } catch(e){ msg('Ảnh lớn, máy không lưu lại được; vẫn dùng được trong lần này.'); }
        anh(); draw(); thumbs();
      };
      im.src = rd.result;
    };
    rd.readAsDataURL(file);
  });
  function form(){
    F.forEach(function(f){ var el = $('bn-' + f); el.value = val(f); });
  }
  F.forEach(function(f){
    $('bn-' + f).addEventListener('input', function(){ (S.sua[S.k] = S.sua[S.k] || {})[f] = this.value; save(); draw(); });
  });
  $('bn-reset').onclick = function(){ delete S.sua[S.k]; save(); form(); draw(); thumbs(); };
  $('bn-safe').checked = S.safe;
  $('bn-safe').addEventListener('change', function(){ S.safe = this.checked; save(); var x = po.querySelector('.bn-safe'); if (x) x.hidden = !S.safe; });

  M.profileForm($('mau-profile'), ['name', 'logo', 'phone', 'addr']);
  M.on(function(){ form(); draw(); thumbs(); gate(); });
  function gate(){ $('mau-tool').classList.toggle('ly-ok', !!(P.name && P.logo)); }
  function msg(t){ $('ly-msg').textContent = t; }
  $('b-png').onclick = function(){
    if (M.need(msg)) return;
    var s = sz();
    M.gate('banner', function(){
      msg('Đang tạo ảnh…'); draw();
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(function(){ return M.canvas(po); }).then(function(cv){
        /* M.canvas chụp ở tỉ lệ 2 cho nét; thu về đúng kích thước Facebook */
        var c = document.createElement('canvas'); c.width = s.W; c.height = s.H;
        var x = c.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(cv, 0, 0, s.W, s.H);
        var a = document.createElement('a'); a.download = 'banner-' + S.k + '-' + s.W + 'x' + s.H + '.png'; a.href = c.toDataURL('image/png'); document.body.appendChild(a); a.click(); a.remove();
        msg('Đã tải ảnh ' + s.W + ' × ' + s.H + ' px. ' + (s.k === 'bia' ? 'Vào fanpage › Chỉnh sửa ảnh bìa › Tải ảnh lên.' : 'Đăng lên fanpage hoặc gửi nhóm Zalo phụ huynh.'));
      }, function(){ msg('Chưa tạo được ảnh, anh chị thử lại nhé.'); });
    });
  };

  pressed(szBox, 's', S.sz); pressed($('bn-th1'), 'k', S.k); pressed($('bn-th2'), 'k', S.k);
  swatches(); form(); anh(); draw(); thumbs(); gate();
  window.addEventListener('resize', redrawFit); if (window.ResizeObserver) new ResizeObserver(redrawFit).observe(wrap);
  if (document.fonts) document.fonts.ready.then(function(){ draw(); thumbs(); });
  window.BNDEV = { TH: TH, html: html, fit: fit, SIZES: SIZES, pal: pal };
})();
