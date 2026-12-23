/* Banner – mẫu NỀN VẼ SẴN (màu nước, chị Hằng tạo 30/10/2026).
   12 nền ngang (img/bn/nen-XX.webp) dùng cho mọi khổ: ảnh bìa dùng nguyên nền; bài vuông/dọc/ngang
   dùng nền giữa + hai mảng trang trí hai bên (nen-XX-l/-r.webp, đã làm mờ mép trong) đặt ở đáy.
   5 nền tuyển sinh lấy từ chứng nhận (img/bn/ts-XX.webp, đã bỏ khung ảnh) chỉ dùng khổ ngang 1400 × 990. */
(function(){
  var L2 = window.BNLAY2, M = window.MAU; if (!L2) return;
  var e = function(t){ return M.esc(t); };
  function n(x){ return Math.round(x); }
  var DARK = { ink: '#ffffff', ink2: '#ffe08a', k: '#ffe08a', pill: '#ffe08a', pillt: '#a3202b', ft: '#ffffff', ftt: '#a3202b', sch: '#ffffff', dark: 1 };
  /* c: màu chữ; z: vùng chữ theo chiều ngang trên ảnh bìa [trái, phải]; y: vùng chữ theo chiều dọc [trên, dưới] */
  var BG = {
    n01: { t: 'Sách vở nắng vàng', c: { ink: '#1f5fa8', ink2: '#e2574c', k: '#f08a24', pill: '#2fae8f', ft: '#1f5fa8' }, z: [.27, .73], y: [.06, .76] },
    n02: { t: 'Trường xinh đồi xanh', c: { ink: '#2b7a5c', ink2: '#e8743b', k: '#e8743b', pill: '#f0a33a', ft: '#2b7a5c' }, z: [.27, .73], y: [.06, .74] },
    n03: { t: 'Giáng sinh đỏ', c: DARK, z: [.32, .72], y: [.08, .76] },
    n04: { t: 'Ông già Noel', c: { ink: '#a3262f', ink2: '#c2572b', k: '#a3262f', pill: '#a3262f', ft: '#a3262f', glow: 1 }, z: [.40, .86], y: [.10, .60] },
    n05: { t: 'Tuyết trắng', c: { ink: '#2a5a8c', ink2: '#c8343f', k: '#c8343f', pill: '#c8343f', ft: '#2a5a8c', glow: 1 }, z: [.28, .74], y: [.06, .62] },
    n06: { t: 'Trời xanh sách vở', c: { ink: '#1f5f99', ink2: '#e07a3a', k: '#e07a3a', pill: '#e07a3a', ft: '#1f5f99', glow: 1 }, z: [.30, .76], y: [.06, .74] },
    n07: { t: 'Bảng phấn nắng', c: { ink: '#2f6b4f', ink2: '#e0703a', k: '#e0703a', pill: '#2f6b4f', ft: '#e0703a' }, z: [.24, .76], y: [.06, .76] },
    n08: { t: 'Sách và hoa', c: { ink: '#1f5f99', ink2: '#d9663a', k: '#d9663a', pill: '#d9663a', ft: '#1f5f99', glow: 1 }, z: [.25, .75], y: [.06, .74] },
    n09: { t: 'Cô và trò', c: { ink: '#c2416a', ink2: '#8a4a5a', k: '#e0607e', pill: '#e0607e', ft: '#c2416a' }, z: [.38, .84], y: [.08, .76] },
    n10: { t: 'Trung thu sum vầy', c: { ink: '#c2572b', ink2: '#8a5a2b', k: '#e07a3a', pill: '#e07a3a', ft: '#c2572b' }, z: [.40, .74], y: [.06, .74] },
    n11: { t: 'Bé rước đèn', c: { ink: '#b8452a', ink2: '#2a6f7a', k: '#d9663a', pill: '#d9663a', ft: '#b8452a', glow: 1 }, z: [.27, .68], y: [.05, .58] },
    n12: { t: 'Múa lân đêm rằm', c: DARK, z: [.34, .76], y: [.08, .78] }
  };
  /* nền tuyển sinh từ chứng nhận (1400 × 990): b = vùng chữ [x, y, w, h], f = dải chân [x, y, w] */
  var TS = {
    ts01: { t: 'Bay vào tương lai', c: { ink: '#1f6f78', ink2: '#e8803a', k: '#f0913a', pill: '#f0913a', ft: '#1f6f78' }, b: [470, 100, 860, 700], f: [540, 832, 720] },
    ts03: { t: 'Đồ dùng học tập', c: { ink: '#f07a2a', ink2: '#2f6fc0', k: '#2f86d6', pill: '#2f86d6', ft: '#f07a2a' }, b: [240, 80, 920, 730], f: [340, 840, 720] },
    ts07: { t: 'Mây xanh dương', c: { ink: '#1565c0', ink2: '#e5574b', k: '#e5574b', pill: '#f2a51e', pillt: '#163f8f', ft: '#1565c0' }, b: [320, 100, 800, 680], f: [440, 806, 640] },
    ts08: { t: 'Phi công và địa cầu', c: { ink: '#1f7f88', ink2: '#f07a35', k: '#f07a35', pill: '#2a8f99', ft: '#f07a35' }, b: [460, 90, 880, 720], f: [540, 836, 720] },
    ts10: { t: 'Khủng long nhí', c: { ink: '#f07a2a', ink2: '#24406e', k: '#24406e', pill: '#24406e', ft: '#f07a2a' }, b: [300, 90, 800, 700], f: [340, 820, 720] }
  };
  var TH = {
    'khai-giang': ['n01', 'n02', 'n07', 'n06', 'n08'], 'trung-thu': ['n11', 'n10', 'n12'], '20-11': ['n09', 'n07', 'n06'],
    'giang-sinh': ['n03', 'n05', 'n04'], 'tet-duong-lich': [], '8-3': ['n09'], '1-6': ['n01', 'n02'],
    'ra-truong': ['n06', 'n08', 'n07'], 'chao-he': ['n06', 'n08'], 'tuyen-sinh': ['n01', 'n02', 'n06', 'n07', 'n08'],
    'ngay-hoi': ['n02', 'n01'], 'uu-dai': ['n01', 'n07'], 'lop-he': ['n01', 'n06'], 'tuyen-dung': ['n07', 'n02']
  };
  var TS_TH = { 'tuyen-sinh': 1, 'ngay-hoi': 1, 'uu-dai': 1, 'lop-he': 1 };

  var ICK = '<svg class="b2-ic" viewBox="0 0 24 24" width="1em" height="1em"><circle cx="12" cy="12" r="12" fill="currentColor"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var IPIN = '<svg class="b2-ic" viewBox="0 0 24 24" width="1em" height="1em"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" fill="currentColor"/><circle cx="12" cy="9" r="2.6" fill="var(--ftbg,#fff)"/></svg>';
  var ITEL = '<svg class="b2-ic" viewBox="0 0 24 24" width="1em" height="1em"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" fill="currentColor"/></svg>';

  function text(ctx, x, y, w, h, c, fs, up){
    var v = ctx.v, P = ctx.P, lines = String(v.title || '').split('\n').filter(function(s){ return s.trim(); });
    var info = [v.i1, v.i2, v.i3].filter(Boolean);
    var s = '<div class="bn-tx b2 nn al-c' + (c.dark ? ' dk' : '') + (c.glow ? ' gl' : '') + (up ? ' up' : '') + '" style="left:' + n(x) + 'px;top:' + n(y) + 'px;width:' + n(w) + 'px;height:' + n(h) + 'px;--ink:' + c.ink + ';--ink2:' + c.ink2 + ';--k:' + c.k + ';--pill:' + c.pill + ';--pillt:' + (c.pillt || '#fff') + ';--sch:' + (c.sch || c.ink) + '">' +
      '<div class="bn-fit" style="font-size:' + n(fs) + 'px">' +
      '<div class="nn-head"><span class="bn-logo' + (c.dark ? ' plate' : '') + '">' + M.logo() + '</span><span class="nn-sch">' + e(P.name || 'Mầm Xanh Preschool') + '</span></div>' +
      (v.kicker ? '<p class="bn-k">' + e(v.kicker) + '</p>' : '') +
      '<h2 class="bn-t">' + lines.map(function(t){ return '<span>' + e(t) + '</span>'; }).join('') + '</h2>' +
      (v.sub ? '<p class="bn-s">' + e(v.sub) + '</p>' : '') +
      (v.badge ? '<p class="bn-b"><span>' + e(v.badge) + '</span></p>' : '') +
      (info.length ? '<div class="nn-i">' + info.map(function(t){ return '<p>' + ICK + '<span>' + e(t) + '</span></p>'; }).join('') + '</div>' : '');
    return s + '</div></div>';
  }
  function foot(ctx, x, y, w, h, c){
    var t = ctx.v.foot; if (!t) return '';
    var parts = t.split(/\s+[·|]\s+|\n/).filter(Boolean);
    var bg = c.ft, col = c.ftt || '#fff';
    return '<div class="b2-foot c nn-ft" style="left:' + n(x) + 'px;top:' + n(y) + 'px;width:' + n(w) + 'px;height:' + n(h) + 'px;color:' + col + ';background:' + bg + ';--ftbg:' + bg + '"><div class="b2-fi" style="font-size:' + n(h * .4) + 'px">' +
      parts.map(function(q){ var tel = /\d{4}\s?\d{3}|hotline|zalo|đt/i.test(q) && !/đường|số \d/i.test(q); return '<span>' + (tel ? ITEL : IPIN) + e(q) + '</span>'; }).join('') + '</div></div>';
  }
  function img(src, x, y, w, h){ return '<img class="nn-im" src="' + src + '" alt="" style="left:' + n(x) + 'px;top:' + n(y) + 'px;width:' + n(w) + 'px;height:' + n(h) + 'px">'; }

  /* nền ngang 12 mẫu */
  function wide(id){
    return function(ctx){
      var b = BG[id], W = ctx.W, H = ctx.H, c = b.c, R = 2.63, src = 'img/bn/nen-' + id.slice(1) + '.webp', art, tx;
      if (ctx.cov) {
        /* ảnh bìa: nền giữ nguyên, phủ kín khung */
        var iw = Math.max(W, H * R), ih = iw / R;
        art = img(src, (W - iw) / 2, (H - ih) / 2, iw, ih);
        var x0 = W * b.z[0], x1 = W * b.z[1], y0 = H * b.y[0], y1 = H * b.y[1];
        tx = text(ctx, x0, y0, x1 - x0, y1 - y0, c, 27) + foot(ctx, x0 + (x1 - x0) * .06, H * .81, (x1 - x0) * .88, H * .1, c);
      } else if (W > H * 1.2) {
        /* bài ngang: tranh rộng 120% khung, neo đáy, phía trên nối nền giữa; chữ ở khoảng trống giữa tranh */
        var iw2 = W * 1.2, ih2 = iw2 / R, iy2 = H - ih2, fh2 = H * .062;
        art = img('img/bn/nen-' + id.slice(1) + '-c.webp', 0, 0, W, H) + img('img/bn/nen-' + id.slice(1) + '-f.webp', (W - iw2) / 2, iy2, iw2, ih2);
        var ix2 = (W - iw2) / 2, yb = iy2 + ih2 * b.y[1], xa = Math.max(W * .05, ix2 + iw2 * b.z[0] - W * .04), xb = Math.min(W * .95, ix2 + iw2 * b.z[1] + W * .04), fw2 = Math.min(W * .6, Math.max(xb - xa, W * .5));
        tx = text(ctx, xa, H * .05, xb - xa, yb - H * .05 - fh2 * .4, c, 44) + foot(ctx, Math.max(W * .03, Math.min(W * .97 - fw2, (xa + xb) / 2 - fw2 / 2)), yb + fh2 * .2, fw2, fh2, c);
      } else {
        /* bài đăng: nền giữa phủ kín + hai mảng trang trí đặt ở đáy hai bên */
        var cw = W * .6, ch = cw / 1.157;
        art = img('img/bn/nen-' + id.slice(1) + '-c.webp', 0, 0, W, H) +
          img('img/bn/nen-' + id.slice(1) + '-l.webp', 0, H - ch, cw, ch) + img('img/bn/nen-' + id.slice(1) + '-r.webp', W - cw, H - ch, cw, ch);
        var ty = H * .05, tb = H - ch * .8, fh = H * .058;
        tx = text(ctx, W * .1, ty, W * .8, tb - ty, c, ctx.por ? 40 : 36) + foot(ctx, W * .07, H - fh - H * .035, W * .86, fh, c);
      }
      return { art: art, tx: tx };
    };
  }
  /* nền tuyển sinh từ chứng nhận: chỉ khổ ngang 1400 × 990 */
  function ts(id){
    return function(ctx){
      var t = TS[id], kx = ctx.W / 1400, ky = ctx.H / 990, c = t.c;
      return { art: img('img/bn/ts-' + id.slice(2) + '.webp', 0, 0, ctx.W, ctx.H),
        tx: text(ctx, t.b[0] * kx, t.b[1] * ky, t.b[2] * kx, t.b[3] * ky, c, 44, 1) + foot(ctx, t.f[0] * kx, t.f[1] * ky, t.f[2] * kx, 62 * ky, c) };
    };
  }
  Object.keys(BG).forEach(function(id){ L2.L['nen-' + id] = wide(id); L2.NANH['nen-' + id] = 0; });
  Object.keys(TS).forEach(function(id){ L2.L['nen-' + id] = ts(id); L2.NANH['nen-' + id] = 0; });


  /* nền DỌC lấy từ Thông báo nghỉ lễ (img/art, 1024 × 1448): dùng cho bài vuông và bài dọc.
     x, y: vùng chữ theo tỉ lệ trên ảnh; cảnh chính ở đáy ảnh nên ảnh neo đáy */
  var R1 = { ink: '#b3261e', ink2: '#2f6b3a', k: '#c8372d', pill: '#c8372d', ft: '#b3261e' },
      R2 = { ink: '#c8372d', ink2: '#7a3410', k: '#d9822b', pill: '#d9822b', ft: '#c8372d' },
      RG = { ink: '#c8211a', ink2: '#1f4f8f', k: '#c8211a', pill: '#c8211a', ft: '#c8211a', glow: 1 },
      VH = { ink: '#8f2a1f', ink2: '#2f6b3a', k: '#b8561b', pill: '#b8561b', ft: '#8f2a1f' },
      DK2 = { ink: '#ffffff', ink2: '#ffe08a', k: '#ffe08a', pill: '#ffd45a', pillt: '#8f1e16', ft: '#ffd45a', ftt: '#8f1e16', sch: '#ffffff', dark: 1 };
  var PB = {
    B01: { f: 'B01-nen-co-sen-ho-guom', t: 'Cờ đỏ sen hồng', c: RG, x: [.12, .88], y: [.12, .64] },
    B02: { f: 'B02-nen-tet-mai-dao', t: 'Mai đào ngày Tết', c: R1, x: [.10, .78], y: [.12, .60] },
    B03: { f: 'B03-nen-tet-mai-den', t: 'Mai vàng đèn đỏ', c: R1, x: [.10, .86], y: [.14, .66] },
    B04: { f: 'B04-nen-tet-o-an-quan', t: 'Ô ăn quan ngày Tết', c: R1, x: [.10, .90], y: [.10, .58] },
    B05: { f: 'B05-nen-tet-goi-banh-chung', t: 'Gói bánh chưng', c: R1, x: [.22, .92], y: [.08, .54] },
    B06: { f: 'B06-nen-tet-dem-phao-hoa', t: 'Đêm pháo hoa', c: DK2, x: [.30, .95], y: [.10, .54] },
    B07: { f: 'B07-nen-tet-do', t: 'Tết đỏ', c: DK2, x: [.22, .92], y: [.12, .64] },
    B08: { f: 'B08-nen-tet-phong-khach-dem', t: 'Giao thừa ấm áp', c: DK2, x: [.28, .95], y: [.05, .44] },
    Q01: { f: 'Q01-nen-le-ban-do-cam', t: 'Bản đồ Việt Nam', c: RG, x: [.44, .95], y: [.08, .60] },
    Q02: { f: 'Q02-nen-30-4-dinh-doc-lap', t: 'Dinh Độc Lập', c: RG, x: [.08, .92], y: [.08, .52] },
    Q03: { f: 'Q03-nen-2-9-lang-bac', t: 'Lăng Bác', c: RG, x: [.08, .86], y: [.08, .50] },
    Q04: { f: 'Q04-nen-le-cot-co', t: 'Cột cờ Hà Nội', c: RG, x: [.36, .95], y: [.10, .60] },
    Q05: { f: 'Q05-nen-le-ga-ha-noi', t: 'Ga Hà Nội', c: RG, x: [.08, .92], y: [.06, .42] },
    Q07: { f: 'Q07-nen-le-ruong-bac-thang', t: 'Ruộng bậc thang', c: RG, x: [.08, .90], y: [.10, .44] },
    Q08: { f: 'Q08-nen-le-sai-gon', t: 'Sài Gòn', c: RG, x: [.08, .92], y: [.10, .50] },
    Q09: { f: 'Q09-nen-le-da-nang-hoi-an', t: 'Đà Nẵng – Hội An', c: RG, x: [.08, .92], y: [.12, .50] },
    Q10: { f: 'Q10-nen-le-ho-guom', t: 'Hồ Gươm', c: RG, x: [.08, .92], y: [.10, .46] },
    Q13: { f: 'Q13-nen-le-du-lich-hong', t: 'Du lịch biển', c: RG, x: [.08, .92], y: [.10, .42] },
    Q14: { f: 'Q14-nen-le-sai-gon-phao-hoa', t: 'Pháo hoa thành phố', c: RG, x: [.08, .92], y: [.12, .50] },
    Q15: { f: 'Q15-nen-le-san-bay', t: 'Đi du lịch', c: RG, x: [.08, .92], y: [.06, .40] },
    V01: { f: 'V01-nen-vh-sen-ao-dai', t: 'Sen và áo dài', c: VH, x: [.14, .82], y: [.14, .66] },
    V02: { f: 'V02-nen-vh-ban-do', t: 'Bản đồ quê hương', c: VH, x: [.42, .92], y: [.12, .64] },
    V03: { f: 'V03-nen-vh-dam-sen', t: 'Đầm sen', c: VH, x: [.10, .90], y: [.10, .54] },
    V04: { f: 'V04-nen-vh-lac-hong', t: 'Con Lạc cháu Hồng', c: VH, x: [.14, .86], y: [.18, .62] },
    V05: { f: 'V05-nen-vh-dong-ho', t: 'Tranh Đông Hồ', c: VH, x: [.14, .86], y: [.14, .64] },
    V06: { f: 'V06-nen-vh-van-mieu', t: 'Văn Miếu', c: VH, x: [.10, .90], y: [.20, .70] }
  };
  var PTH = {
    'tet-nguyen-dan': ['B02', 'B03', 'B04', 'B05', 'B07', 'B06', 'B08'], 'tet-duong-lich': ['Q14', 'B06'],
    'van-hoa': ['V01', 'V03', 'V02', 'V04', 'V05', 'V06'], 'gio-to': ['V04', 'V05', 'V06', 'Q07'],
    '30-4': ['Q02', 'Q01', 'Q08', 'Q10', 'Q04', 'Q09', 'Q05', 'Q13', 'Q15'], '2-9': ['Q03', 'B01', 'Q04', 'Q01', 'Q10', 'Q05', 'Q07']
  };
  function tall(id){
    return function(ctx){
      var b = PB[id], W = ctx.W, H = ctx.H, c = b.c, R = 1448 / 1024;
      var iw = Math.max(W, H / R), ih = iw * R, ix = (W - iw) / 2, iy = Math.min(0, Math.max(H - ih, H * (ctx.por ? .6 : .5) - ih * b.y[1]));
      var art = img('img/art/' + b.f + '.webp', ix, iy, iw, ih);
      var x0 = ix + iw * b.x[0], x1 = ix + iw * b.x[1], y0 = Math.max(H * .04, iy + ih * b.y[0]), y1 = iy + ih * b.y[1];
      var fh = H * .056, fw = Math.max(x1 - x0, W * .72), tx = text(ctx, x0, y0, x1 - x0, y1 - y0 - fh * 1.5, c, ctx.por ? 40 : 36) + foot(ctx, Math.max(W * .05, Math.min(W * .95 - fw, (x0 + x1) / 2 - fw / 2)), y1 - fh, fw, fh, c);
      return { art: art, tx: tx };
    };
  }
  /* khổ ngang (ảnh bìa, bài ngang): tách tranh làm hai mảng trái – phải (mép trong làm mờ), giữa là nền màu của tranh để đặt chữ */
  function split(id){
    return function(ctx){
      var b = PB[id], W = ctx.W, H = ctx.H, c = b.c, R = 1448 / 1024, cov = ctx.cov;
      var ih = H * (cov ? 1.18 : 1.06), iw = ih / R, pw = iw * .62, iy = H - ih;
      var art = img('img/bn/le-' + id + '-c.webp', 0, iy, W, ih) + img('img/bn/le-' + id + '-l.webp', 0, iy, pw, ih) + img('img/bn/le-' + id + '-r.webp', W - pw, iy, pw, ih);
      var m = pw * (cov ? .72 : .66), fh = H * (cov ? .1 : .062), x0 = m, x1 = W - m, fw = Math.min(x1 - x0, W * (cov ? .5 : .62));
      var tx = text(ctx, x0, H * .06, x1 - x0, H * (cov ? .7 : .74), c, cov ? 27 : 38) + foot(ctx, W / 2 - fw / 2, H * (cov ? .82 : .86), fw, fh, c);
      return { art: art, tx: tx };
    };
  }
  Object.keys(PB).forEach(function(id){ var t = tall(id), w = split(id); L2.L['nen-' + id] = function(ctx){ return ctx.W > ctx.H * 1.2 ? w(ctx) : t(ctx); }; L2.NANH['nen-' + id] = 0; });
  window.BNNEN = {
    lays: function(k, sz){
      var a = (sz === 'ngang' && TS_TH[k] ? Object.keys(TS).map(function(id){ return ['nen-' + id, TS[id].t]; }) : []);
      var p = (PTH[k] || []).map(function(id){ return ['nen-' + id, PB[id].t]; });
      return a.concat(p, (TH[k] || []).map(function(id){ return ['nen-' + id, BG[id].t]; }));
    },
    is: function(l){ return /^nen-/.test(l); }
  };
})();
