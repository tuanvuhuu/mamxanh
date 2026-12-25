/* Thư mời phụ huynh – bản nền vẽ sẵn (30/10/2026).
   Nền: Thông báo nghỉ lễ (img/art, A4 dọc), Chứng nhận (img/bn/ts-XX, A4 ngang, đã bỏ khung ảnh),
   Banner màu nước (img/bn/nen-XX, đặt khổ A4 ngang, tranh neo đáy).
   TMN.list(k) → danh sách mẫu của dịp; TMN.render(id, o) → { W, H, html }; TMN.fit(po) co chữ cho vừa khung. */
(function(){
  var e = function(t){ return window.MAU.esc(t); };
  function n(x){ return Math.round(x); }
  /* màu: ink chữ chính, acc chữ "Thư mời" và giờ, k màu tiêu đề, dark = nền tối (chữ trắng) */
  var RED = { ink: '#4a2420', acc: '#c8372d', k: '#a3262f', ln: '#e9b4a8' },
      REDG = { ink: '#3a2a22', acc: '#c8211a', k: '#b3261e', ln: '#f0b8ad', glow: 1 },
      DK = { ink: '#ffffff', acc: '#ffd45a', k: '#ffffff', ln: '#ffd45a', dark: 1 },
      VH = { ink: '#4a2c1c', acc: '#b8561b', k: '#8f2a1f', ln: '#e3c095' },
      TEAL = { ink: '#2c3e44', acc: '#e8803a', k: '#1f6f78', ln: '#9fd3d6' },
      BLUE = { ink: '#2c3446', acc: '#e8803a', k: '#1f4f9a', ln: '#a9c6ec' },
      NAVY = { ink: '#2c3446', acc: '#c9952f', k: '#1f3a68', ln: '#e3c98a' },
      ORG = { ink: '#3b2a22', acc: '#2f86d6', k: '#e8702a', ln: '#f6c98f' },
      PINK = { ink: '#4a2c36', acc: '#d9577a', k: '#b8365e', ln: '#f3b6c6' },
      GRN = { ink: '#2f3a2c', acc: '#e0703a', k: '#2f6b4f', ln: '#b9d8a8' },
      XMAS = { ink: '#2a3a52', acc: '#c8343f', k: '#b3242f', ln: '#e8a2a6', glow: 1 },
      MOON = { ink: '#4a3020', acc: '#c2572b', k: '#b8452a', ln: '#f0c08a', glow: 1 };
  /* d: dọc 1240 × 1754 · n: ngang 1754 × 1240. z = vùng chữ [x, y, w, h] theo tỉ lệ khung */
  var D = {
    B02: { t: 'Mai đào ngày Tết', o: 'd', bg: 'img/art/B02-nen-tet-mai-dao.webp', c: RED, z: [.1, .09, .7, .56] },
    B03: { t: 'Mai vàng đèn đỏ', o: 'd', bg: 'img/art/B03-nen-tet-mai-den.webp', c: RED, z: [.12, .07, .76, .64] },
    B04: { t: 'Ô ăn quan', o: 'd', bg: 'img/art/B04-nen-tet-o-an-quan.webp', c: RED, z: [.1, .06, .8, .58] },
    B05: { t: 'Gói bánh chưng', o: 'd', bg: 'img/art/B05-nen-tet-goi-banh-chung.webp', c: RED, z: [.22, .07, .7, .47] },
    B07: { t: 'Tết đỏ', o: 'd', bg: 'img/art/B07-nen-tet-do.webp', c: DK, z: [.2, .08, .74, .58] },
    B06: { t: 'Đêm pháo hoa', o: 'd', bg: 'img/art/B06-nen-tet-dem-phao-hoa.webp', c: DK, z: [.27, .05, .69, .5] },
    B08: { t: 'Giao thừa ấm áp', o: 'd', bg: 'img/art/B08-nen-tet-phong-khach-dem.webp', c: DK, z: [.29, .03, .68, .42] },
    V01: { t: 'Sen và áo dài', o: 'd', bg: 'img/art/V01-nen-vh-sen-ao-dai.webp', c: VH, z: [.13, .1, .7, .58] },
    V03: { t: 'Đầm sen', o: 'd', bg: 'img/art/V03-nen-vh-dam-sen.webp', c: VH, z: [.08, .06, .84, .48] },
    V06: { t: 'Văn Miếu', o: 'd', bg: 'img/art/V06-nen-vh-van-mieu.webp', c: VH, z: [.12, .25, .76, .45] },
    ts01: { t: 'Bay vào tương lai', o: 'd', bg: 'img/tm/ts01.webp', c: TEAL, z: [0.080, 0.115, 0.840, 0.689] },
    ts02: { t: 'Hồng navy', o: 'd', bg: 'img/tm/ts02.webp', c: NAVY, z: [0.089, 0.115, 0.823, 0.701] },
    ts03: { t: 'Đồ dùng học tập', o: 'd', bg: 'img/tm/ts03.webp', c: ORG, z: [0.108, 0.127, 0.823, 0.735] },
    ts04: { t: 'Bé tốt nghiệp', o: 'd', bg: 'img/tm/ts04.webp', c: NAVY, z: [0.080, 0.149, 0.840, 0.655] },
    ts05: { t: 'Khinh khí cầu', o: 'd', bg: 'img/tm/ts05.webp', c: NAVY, z: [0.200, 0.060, 0.700, 0.660] },
    ts06: { t: 'Bé học trò', o: 'd', bg: 'img/tm/ts06.webp', c: BLUE, z: [0.080, 0.138, 0.840, 0.666] },
    ts07: { t: 'Mây xanh dương', o: 'd', bg: 'img/tm/ts07.webp', c: BLUE, z: [0.080, 0.206, 0.840, 0.598] },
    ts08: { t: 'Phi công và địa cầu', o: 'd', bg: 'img/tm/ts08.webp', c: TEAL, z: [0.080, 0.172, 0.840, 0.666] },
    ts09: { t: 'Hành trình mới', o: 'd', bg: 'img/tm/ts09.webp', c: NAVY, z: [0.197, 0.184, 0.726, 0.655] },
    ts10: { t: 'Khủng long nhí', o: 'd', bg: 'img/tm/ts10.webp', c: ORG, z: [0.080, 0.149, 0.840, 0.632] },
    n01: { t: 'Sách vở nắng vàng', o: 'd', bg: 'img/tm/n01.webp', c: BLUE, z: [0.080, 0.035, 0.840, 0.632] },
    n02: { t: 'Trường xinh đồi xanh', o: 'd', bg: 'img/tm/n02.webp', c: GRN, z: [0.080, 0.035, 0.840, 0.644] },
    n03: { t: 'Giáng sinh đỏ', o: 'd', bg: 'img/tm/n03.webp', c: DK, z: [0.080, 0.035, 0.840, 0.609] },
    n04: { t: 'Ông già Noel', o: 'd', bg: 'img/tm/n04.webp', c: XMAS, z: [0.080, 0.035, 0.840, 0.632] },
    n05: { t: 'Tuyết trắng', o: 'd', bg: 'img/tm/n05.webp', c: XMAS, z: [0.080, 0.035, 0.840, 0.621] },
    n06: { t: 'Trời xanh sách vở', o: 'd', bg: 'img/tm/n06.webp', c: BLUE, z: [0.080, 0.035, 0.840, 0.632] },
    n07: { t: 'Bảng phấn nắng', o: 'd', bg: 'img/tm/n07.webp', c: GRN, z: [0.080, 0.035, 0.840, 0.621] },
    n09: { t: 'Cô và trò', o: 'd', bg: 'img/tm/n09.webp', c: PINK, z: [0.080, 0.035, 0.840, 0.644] },
    n10: { t: 'Trung thu sum vầy', o: 'd', bg: 'img/tm/n10.webp', c: MOON, z: [0.080, 0.035, 0.840, 0.632] },
    n11: { t: 'Bé rước đèn', o: 'd', bg: 'img/tm/n11.webp', c: MOON, z: [0.080, 0.035, 0.840, 0.609] },
    n12: { t: 'Múa lân đêm rằm', o: 'd', bg: 'img/tm/n12.webp', c: DK, z: [0.080, 0.035, 0.840, 0.621] }
  };
  var BY = {
    '20-11': ['V06', 'ts03', 'ts06', 'n09', 'V01', 'n07'],
    'hop-ph': ['ts03', 'ts06', 'ts01', 'V06', 'ts08', 'n07'],
    'giang-sinh': ['n03', 'n05', 'n04'],
    'tet': ['B02', 'B03', 'B04', 'B05', 'B07', 'B06', 'B08'],
    '8-3': ['n09', 'V01', 'V03'],
    'tot-nghiep': ['ts04', 'ts02', 'ts05', 'ts07', 'ts09', 'ts01', 'ts08'],
    '1-6': ['ts10', 'ts03', 'n01', 'n02'],
    'khai-giang': ['ts01', 'ts08', 'ts03', 'ts06', 'n01', 'n02', 'n06'],
    'trung-thu': ['n11', 'n10', 'n12']
  };

  function bg(d, W, H){
    if (d.o !== 'w') return '<img class="tmn-bg" src="' + d.bg + '" alt="" style="width:' + W + 'px;height:' + H + 'px">';
    /* tranh banner (tỉ lệ 2,63): rộng 120% khung, neo đáy, mép trên mờ dần vào dải màu giữa */
    var iw = W * 1.2, ih = iw / 2.63;
    return '<img class="tmn-bg" src="img/bn/nen-' + d.id + '-c.webp" alt="" style="width:' + W + 'px;height:' + H + 'px">' +
      '<img class="tmn-bg" src="img/bn/nen-' + d.id + '-f.webp" alt="" style="left:' + n((W - iw) / 2) + 'px;top:' + n(H - ih) + 'px;width:' + n(iw) + 'px;height:' + n(ih) + 'px">';
  }
  function render(id, o){
    var d = D[id] || D.ts01, por = d.o === 'd', W = por ? 1240 : 1754, H = por ? 1754 : 1240, c = d.c, z = d.z, a = o.adj || {};
    var x = W * z[0] + (a.x || 0), y = H * z[1] + (a.y || 0), w = W * z[2], h = H * z[3];
    /* ô chữ không vượt mép giấy */
    x = Math.max(10, Math.min(W - w - 10, x));
    if (d.o === 'w') { h = H * .72; x = Math.max(W * .06, x - W * .05); w = Math.min(W * .94 - x, w + W * .1); }
    var info = (o.gio ? '<b class="tmn-gio">' + e(o.gio) + '</b>' : '') + (o.dd ? '<span class="tmn-dd">' + e(o.dd) + '</span>' : '') + (o.ghi ? '<small class="tmn-ghi">' + e(o.ghi) + '</small>' : '');
    var foot = [o.addr, o.phone ? 'Hotline ' + o.phone : ''].filter(Boolean).join(' · ');
    var html = bg(d, W, H) +
      '<div class="tmn chu-mv' + (c.dark ? ' dk' : '') + (c.glow ? ' gl' : '') + '" style="left:' + n(x) + 'px;top:' + n(y) + 'px;width:' + n(w) + 'px;height:' + n(h) + 'px;--ink:' + c.ink + ';--acc:' + c.acc + ';--k:' + c.k + ';--ln:' + c.ln + '">' +
      '<div class="tmn-in" data-z="' + (a.z || 100) + '" style="font-size:' + (por ? 64 : 56) + 'px">' +
        '<div class="tmn-head"><span class="tmn-logo">' + o.logo + '</span><span class="tmn-sch">' + e(o.school) + '</span></div>' +
        '<p class="tmn-tm">Thư mời</p>' +
        '<h2 class="tmn-ti">' + e(o.tieu) + '</h2>' +
        (o.kg ? '<p class="tmn-kg"><span>' + e(o.kg) + '</span><i></i></p>' : '') +
        (o.loi ? '<p class="tmn-loi">' + e(o.loi) + '</p>' : '') +
        (info ? '<div class="tmn-card">' + info + '</div>' : '') +
        (o.ket ? '<p class="tmn-ket">' + e(o.ket) + '</p>' : '') +
        (o.ky ? '<p class="tmn-ky">' + e(o.ky) + '</p>' : '') +
        (foot ? '<p class="tmn-ft">' + e(foot) + '</p>' : '') +
      '</div></div>';
    return { W: W, H: H, html: html };
  }
  /* chữ to vừa khít khung (không còn khoảng trắng thừa), rồi nhân với cỡ chữ người dùng chọn */
  function fit(po){
    [].forEach.call(po.querySelectorAll('.tmn'), function(b){
      var f = b.querySelector('.tmn-in'), fs = parseFloat(f.style.fontSize), i = 0;
      while ((f.scrollHeight > b.clientHeight + 1 || f.scrollWidth > b.clientWidth + 1) && i < 80) { fs *= .97; f.style.fontSize = fs.toFixed(1) + 'px'; i++; }
      var zz = (+f.dataset.z || 100) / 100; if (zz !== 1) f.style.fontSize = (fs * zz).toFixed(1) + 'px';
    });
  }
  window.TMN = { render: render, fit: fit, list: function(k){ return (BY[k] || BY['khai-giang']).map(function(id){ return [id, D[id].t, 'dọc', D[id].bg]; }); } };
})();
