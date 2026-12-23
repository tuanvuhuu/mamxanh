/* Chứng nhận cuối năm – 5 mẫu dùng hình vẽ thật trong img/art (vẽ bằng AI, chị Hằng duyệt 29/10/2026).
   Khổ 1400 × 990 (A4 ngang). Mỗi mẫu trả về lớp trang trí (svg nền + ảnh), màu chữ đặt trong banner CSS .s-<mã>. */
(function(){
  var W = 1400, H = 990;
  var AM = {"S01-dia-cau-xanh-cam":[427,321],"S02-khinh-khi-cau-xanh-cam":[366,435],"S04-goc-la-xanh-cam":[418,391],"S07-may-bay-giay-xanh-cam":[411,318],"S08-may-khinh-khi-cau-xanh-cam":[428,309],"S09-vong-nguyet-que-xanh-cam":[380,374],"S06-con-dau-xanh-cam":[271,335],"P01-may-bay-giay-mn":[338,237],"P02-khinh-khi-cau-mu-mn":[353,451],"P03-qua-dia-cau-mn":[401,356],"P04-chu-oh-the-places":[410,392],"P05-be-phong-may-bay-mn":[388,379],"P10-duong-bay-vang":[293,207],"G01-mu-tot-nghiep-mn":[413,321],"G03-vong-nguyet-que-mn":[394,362],"G04-sach-mu-mn":[425,360],"G05-cu-meo-mn":[376,346],"G06-bo-hoa-mn":[395,394],"G07-bong-bay-mn":[361,376],"R01b-be-phi-cong-ao-trang":[1000,779],"R02-dia-cau-cong-trinh":[1400,928],"N03-may-to":[639,398],"N03-may-vua":[444,288],"N03-may-nho":[291,188],"N04-not-nhac-1":[267,291],"N04-not-nhac-2":[340,310],"N04-not-nhac-3":[256,309],"N04-not-nhac-4":[261,313],"N04-not-nhac-5":[326,283],"N04-not-nhac-6":[260,289],"F07-day-co":[435,171],"K10-be-tot-nghiep":[257,386],"C18-mu-tung":[403,349],"F04-cup":[700,677],"F03-huy-chuong":[567,700],"C17-bang-tot-nghiep":[369,273],"C15-chum-bong-bay":[356,368],"F10-sao-lap-lanh":[233,258]};
  /* đặt hình: a = điểm neo 'lt' trái-trên, 'cc' giữa, 'cb' giữa-đáy, 'rb' phải-đáy…; o.r xoay, o.fx lật ngang, o.fy lật dọc */
  function im(nm, x, y, w, a, o){
    o = o || {}; a = a || 'cc'; var z = AM[nm]; if (!z) return '';
    var h = w * z[1] / z[0];
    var l = a[0] === 'c' ? x - w / 2 : a[0] === 'l' ? x : x - w, t = a[1] === 'b' ? y - h : a[1] === 'c' ? y - h / 2 : y;
    var tf = (o.fx ? ' scaleX(-1)' : '') + (o.fy ? ' scaleY(-1)' : '') + (o.r ? ' rotate(' + o.r + 'deg)' : '');
    return '<img class="cn2-im" src="img/art/' + nm + '.webp" alt="" style="left:' + Math.round(l) + 'px;top:' + Math.round(t) + 'px;width:' + Math.round(w) + 'px;height:' + Math.round(h) + 'px' + (tf ? ';transform:' + tf.trim() : '') + '">';
  }
  function svg(s){ return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" style="left:0;top:0">' + s + '</svg>'; }

  var D = {};
  /* Nguyên tắc (chị Hằng duyệt 29/10/2026): mỗi chứng nhận chỉ 1 hình chính làm điểm nhấn + 1 hình phụ nhỏ ở góc;
     ảnh bé luôn là thứ nổi bật nhất, icon đính kèm ảnh chỉ nhỏ; không dồn cả bộ hình lên một ấn phẩm. */

  /* 1. RMON Tương lai: cột chữ trái, ảnh bé lớn bên phải trên khối xanh nhạt; góc: lá (trên trái), địa cầu (dưới phải) */
  D.rmontuonglai = function(){
    return svg('<rect width="1400" height="990" fill="#fffaf3"/>' +
      '<path d="M840 0H1400V990H880C800 860 900 720 840 580C780 440 890 300 830 160C810 100 846 40 840 0Z" fill="#e3f5f5"/>' +
      '<rect x="22" y="22" width="1356" height="946" rx="20" fill="none" stroke="#46b9c4" stroke-width="3"/>') +
      im('S04-goc-la-xanh-cam', 30, 30, 190, 'lt') +
      im('S01-dia-cau-xanh-cam', 1352, 952, 230, 'rb');
  };
  /* 2. Hành trình mới: chữ giữa; hình chính bé phóng máy bay (dưới trái); góc phụ: chữ "Oh, the places" (trên phải) */
  D.hanhtrinh = function(){
    return svg('<rect width="1400" height="990" fill="#fdf8ee"/>' +
      '<rect x="24" y="24" width="1352" height="942" rx="10" fill="none" stroke="#c9a24a" stroke-width="2.5"/><rect x="34" y="34" width="1332" height="922" rx="6" fill="none" stroke="#c9a24a" stroke-width="1" opacity=".6"/>') +
      im('P05-be-phong-may-bay-mn', 44, 944, 262, 'lb') +
      im('P04-chu-oh-the-places', 1330, 64, 210, 'rt');
  };
  /* 3. Tốt nghiệp màu nước: chữ giữa; hình chính bó hoa (dưới phải); góc phụ: mũ tốt nghiệp (trên trái) */
  D.totnghiepmn = function(){
    return svg('<rect width="1400" height="990" fill="#ffffff"/><circle cx="1400" cy="990" r="360" fill="#fdeef1"/><circle cx="0" cy="0" r="230" fill="#eef2f8"/>' +
      '<rect x="24" y="24" width="1352" height="942" rx="20" fill="none" stroke="#24406e" stroke-width="2"/>') +
      im('G01-mu-tot-nghiep-mn', 64, 64, 190, 'lt', { r: -8 }) +
      im('G06-bo-hoa-mn', 1340, 944, 280, 'rb');
  };
  /* 4. RMON Bay cao 3D: nửa trái bầu trời có ảnh bé lớn; bé phi công bay ở góc trên; 2 nốt nhạc nhỏ góc phải */
  D.rmonbay3d = function(){
    return svg('<rect width="1400" height="990" fill="#6ccfd8"/><rect x="18" y="18" width="1364" height="954" rx="26" fill="#ffffff"/>' +
      '<path d="M18 44Q18 18 44 18H560C620 150 520 270 600 410C660 530 560 720 630 972H44Q18 972 18 946Z" fill="#c4eff7"/>') +
      im('R01b-be-phi-cong-ao-trang', 50, 40, 270, 'lt', { r: -4 }) +
      im('R02-dia-cau-cong-trinh', 22, 972, 430, 'lb') +
      im('N03-may-nho', 540, 900, 120, 'cc') +
      im('N04-not-nhac-1', 1250, 80, 46, 'cc', { r: -10 }) + im('N04-not-nhac-3', 1316, 110, 52, 'cc', { r: 8 });
  };
  /* 5. Bé tốt nghiệp vui: dây cờ trên đỉnh, đồi cỏ; hình chính bé tốt nghiệp (dưới trái); góc phụ: cúp (dưới phải) */
  D.betnvui = function(){
    return svg('<rect width="1400" height="990" fill="#fffbea"/>' +
      '<path d="M0 990V926C200 884 380 936 560 912C760 884 980 944 1160 910C1260 892 1340 902 1400 912V990Z" fill="#d5efc4"/><path d="M0 990V958C260 930 520 968 760 950C1000 932 1220 962 1400 948V990Z" fill="#bfe5a8"/>') +
      im('F07-day-co', -20, 14, 360, 'lt') + im('F07-day-co', 340, 6, 360, 'lt') + im('F07-day-co', 700, 6, 360, 'lt', { fx: 1 }) + im('F07-day-co', 1060, 14, 360, 'lt', { fx: 1 }) +
      im('K10-be-tot-nghiep', 90, 966, 230, 'lb') +
      im('F04-cup', 1300, 958, 150, 'rb');
  };
  /* NỀN VẼ SẴN (chị Hằng tạo bằng ChatGPT): web chỉ đặt ảnh bé vào khung tròn và điền chữ lên vùng trống */
  /* Mỗi nền: tâm và bán kính lòng khung ảnh (khổ 1400 × 990), vùng chữ (padding), màu chữ, lớp phủ (hình đè lên mép ảnh) */
  var NEN = {
    nen01: { bg: 'nen-01-bay-vao-tuong-lai', ov: 'nen-01-lop-tren', ovd: 452, x: 367, y: 450, r: 223,
      pad: '150px 110px 64px 640px', foot: 'padding-left:120px', sign: '74%', font: 'serif', size: 70,
      v: '--t:#2a8f99;--n:#2a8f99;--a:#e39a3b;--k:#3e3a33;--line:#e8c27a' },
    nen02: { bg: 'nen-02-tot-nghiep-hong-navy', ov: 'nen-02-tot-nghiep-hong-navy-lop-tren', ovd: 363, x: 1086, y: 482, r: 178,
      pad: '96px 500px 70px 150px', foot: 'padding-right:120px', sign: '34%', font: 'serif', size: 70,
      v: '--t:#24406e;--n:#24406e;--a:#24406e;--k:#3a2f33;--line:#d9b66a', dh: 'color:#f3d79a' },
    nen03: { bg: 'nen-03-do-dung-hoc-tap', x: 1088, y: 482, r: 228,
      pad: '96px 570px 70px 310px', foot: 'font-size:18px',  sign: '41%', font: 'round', size: 64,
      v: '--t:#f07a2a;--n:#2f86d6;--a:#2f86d6;--k:#3b2a22;--line:#f6c75a' }
  };
  /* nền không vẽ sẵn khung ảnh: web tự vẽ viền ảnh (ring) */
  NEN.nen04 = { bg: 'nen-04-be-tot-nghiep-navy', x: 335, y: 470, r: 180,
    ring: '0 0 0 9px #fff,0 0 0 13px #e8b64a,0 0 0 17px #fff,0 0 0 20px #1f3a68,0 16px 34px rgba(31,58,104,.18)',
    pad: '92px 390px 70px 570px', foot: 'margin-left:-400px;width:calc(100% + 400px);padding:0', sign: '56%', font: 'serif', size: 62,
    v: '--t:#1f3a68;--n:#1f3a68;--a:#e8a93a;--k:#2f3340;--line:#e8b64a' };
  NEN.nen05 = { bg: 'nen-05-khinh-khi-cau-tot-nghiep', ov: 'nen-05-khinh-khi-cau-tot-nghiep-lop-tren', ovd: 319, x: 242, y: 542, r: 156,
    pad: '96px 370px 70px 500px', foot: 'margin-left:-380px;width:calc(100% + 380px);padding:0', sign: '55%', font: 'serif', size: 62,
    v: '--t:#1f3a68;--n:#1f3a68;--a:#e8a93a;--k:#2f3340;--line:#e8b64a' };
  NEN.nen06 = { bg: 'nen-06-be-hoc-tro', x: 1088, y: 500, r: 172,
    ring: '0 0 0 9px #fff,0 0 0 13px #f2b632,0 0 0 17px #fff,0 0 0 20px #2f86d6,0 16px 34px rgba(31,79,154,.16)',
    pad: '92px 500px 70px 380px', foot: 'padding-left:20px', sign: '46%', font: 'round', size: 64,
    v: '--t:#1f4f9a;--n:#2a8fbf;--a:#1f4f9a;--k:#2f3340;--line:#f2b632', dh: 'color:#ffd25a' };
  NEN.nen07 = { bg: 'nen-07-xanh-duong-tot-nghiep', ov: 'nen-07-xanh-duong-tot-nghiep-lop-tren', ovd: 428, x: 1115, y: 490, r: 210,
    pad: '96px 505px 84px 455px', foot: 'padding:0', sign: '49%', font: 'round', size: 58,
    v: '--t:#1565c0;--n:#1565c0;--a:#1565c0;--k:#2f3340;--line:#f2c230', dh: 'color:#ffd84d' };
  NEN.nen08 = { bg: 'nen-08-phi-cong-dia-cau', ov: 'nen-08-phi-cong-dia-cau-lop-tren', ovd: 436, x: 376, y: 515, r: 214,
    pad: '110px 190px 76px 690px', foot: '', sign: '67%', font: 'round', size: 70,
    v: '--t:#2a8f99;--n:#2a8f99;--a:#f07a35;--k:#3e3a33;--line:#f2b07a' };
  /* nen09: ảnh nằm trong dòng chữ (không đặt tuyệt đối) – flow: true */
  NEN.nen09 = { bg: 'nen-09-oh-the-places', flow: 1, d: 250,
    ring: '0 0 0 8px #fff,0 0 0 11px #d9a43a,0 0 0 15px #fff,0 0 0 17px #24406e,0 14px 30px rgba(36,64,110,.16)',
    pad: '70px 320px 66px 440px', foot: '', sign: '55%', font: 'serif', size: 60,
    v: '--t:#24406e;--n:#24406e;--a:#d9a43a;--k:#2f3340;--line:#d9a43a' };
  NEN.khunglong2 = { bg: 'nen-10-khung-long', flow: 1, d: 250,
    ring: '0 0 0 8px #fff,0 0 0 11px #f29a3a,0 0 0 15px #fff,0 0 0 17px #24406e,0 14px 30px rgba(36,64,110,.14)',
    pad: '70px 430px 66px 370px', foot: '', sign: '48%', font: 'round', size: 62,
    v: '--t:#f07a2a;--n:#24406e;--a:#f07a2a;--k:#2f3340;--line:#f2b84b' };
  Object.keys(NEN).forEach(function(k){ D[k] = function(){ return '<img class="cn2-bg" src="img/cn/' + NEN[k].bg + '.webp" alt="">'; }; });
  /* CSS sinh từ bảng NEN */
  (function(){
    var css = '.cn2-bg{position:absolute;left:0;top:0;width:1400px;height:990px;display:block}.cn-over{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:3;pointer-events:none}';
    Object.keys(NEN).forEach(function(k){ var c = NEN[k], s = '.s-' + k, d = c.r * 2;
      css += s + '{' + c.v + ';padding:' + c.pad + '}' +
        s + ' .gk-title{font-size:' + c.size + 'px;margin-top:6px;font-family:' + (c.font === 'serif' ? '"Playfair Display",serif;letter-spacing:.12em' : '"Baloo 2",var(--display);letter-spacing:.06em') + '}' +
        (c.flow ? s + ' .cn-row{gap:34px}' + s + ' .cn-photo{width:' + c.d + 'px;height:' + c.d + 'px}' : s + ' .cn-row{position:static}' + s + ' .cn-photo{position:absolute;left:' + (c.x - c.r) + 'px;top:' + (c.y - c.r) + 'px;width:' + d + 'px;height:' + d + 'px}') +
        s + ' .cn-ph{box-shadow:' + (c.ring || 'none') + ';background:#f4f6f6}' + s + ' .cn-badge{display:none}' +
        (c.foot ? s + ' .gk-foot{' + c.foot + '}' : '') + s + ' .gk-sign{min-width:220px}' + s + ' .gk-foot p{white-space:nowrap}' + (c.dh ? s + ' .gk-dh{' + c.dh + '}' : '') +
        '.poster.gk:has(' + s + ') .os-sign{left:' + c.sign + '}';
    });
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  })();
  /* icon nhỏ gắn góc ảnh bé (thay ngôi sao mặc định) */
  var BADGE = { rmontuonglai: 'S02-khinh-khi-cau-xanh-cam', hanhtrinh: 'P01-may-bay-giay-mn', totnghiepmn: 'G01-mu-tot-nghiep-mn', betnvui: 'F03-huy-chuong' };
  var LIST = [
    ['nen04', 'Bé tốt nghiệp navy', '#1f3a68'],
    ['nen01', 'Bay vào tương lai', '#46b9c4'],
    ['nen02', 'Tốt nghiệp hồng navy', '#24406e'],
    ['nen03', 'Đồ dùng học tập', '#f6a23a'],
    ['nen05', 'Khinh khí cầu tốt nghiệp', '#5b8fc9'],
    ['nen06', 'Bé học trò', '#2f86d6'],
    ['nen07', 'Xanh dương tốt nghiệp', '#1565c0'],
    ['nen08', 'Phi công và địa cầu', '#2a8f99'],
    ['nen09', 'Hành trình mới', '#24406e'],
    ['khunglong2', 'Khủng long nhí', '#f29a3a'],
    ['rmonbay3d', 'Phi công nhí 3D', '#6ccfd8'],
    ['betnvui', 'Bé tốt nghiệp vui', '#f2b84b']
  ];
  window.CN2 = { LIST: LIST, deco: function(st){ return D[st] ? D[st]() : null; }, wreath: function(st){ var c = NEN[st]; if (c) return c.ov ? '<img class="cn-over" src="img/cn/' + c.ov + '.webp" alt="" style="width:' + c.ovd + 'px;height:' + c.ovd + 'px">' : ''; var n = BADGE[st]; return n ? '<img class="cn-wreath" src="img/art/' + n + '.webp" alt="">' : ''; } };
})();
