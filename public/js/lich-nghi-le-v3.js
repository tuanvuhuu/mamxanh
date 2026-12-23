/* Thông báo nghỉ lễ bản 3: ít chữ, chữ to, thông tin nổi, một hình minh hoạ chính thật lớn.
   Mỗi dịp 3 bố cục, xếp khác nhau giữa các dịp để phụ huynh không thấy lặp. */
(function(){
  var NAME = {
    'van-hoa': ['Nghỉ Ngày', 'Văn hóa Việt Nam'],
    'duong-lich': ['Nghỉ', 'Tết Dương lịch'],
    tet: ['Nghỉ Tết', 'Nguyên đán'],
    'gio-to': ['Nghỉ Giỗ Tổ', 'Hùng Vương'],
    '30-4': ['Nghỉ lễ', '30/4 – 1/5'],
    '2-9': ['Nghỉ lễ', 'Quốc khánh 2/9']
  };
  var COL = {
    'van-hoa': { m: '#B8561B', d: '#7A3410', t: '#FBEBDD', a: '#2F8F83', ink: '#3D2414' },
    'duong-lich': { m: '#24307E', d: '#151C55', t: '#E8EBFA', a: '#F2A91B', ink: '#1B2140' },
    tet: { m: '#C8372D', d: '#8F1E16', t: '#FDECE8', a: '#F2A91B', ink: '#3A1712' },
    'gio-to': { m: '#8E2A1F', d: '#5E1711', t: '#F7EDE4', a: '#4E7A3A', ink: '#3A1A12' },
    '30-4': { m: '#D9251D', d: '#9E140E', t: '#FDEBE8', a: '#F5B400', ink: '#2A1714' },
    '2-9': { m: '#C8211A', d: '#8A0F0A', t: '#FFF1E6', a: '#F0B000', ink: '#33150F' }
  };
  /* bố cục cho 3 mẫu a, b, c của từng dịp */
  var PLAN = {
    tet: ['color', 'hero', 'num'],
    'duong-lich': ['color', 'circle', 'split'],
    'van-hoa': ['hero', 'split', 'circle'],
    'gio-to': ['split', 'num', 'hero'],
    '30-4': ['circle', 'color', 'num'],
    '2-9': ['num', 'hero', 'color']
  };
  function hero(k, i, bg){
    var H = window.LNHERO;
    if (H && H[k] && H[k][i]) return H[k][i]({ bg: bg });
    var A = window.LNART, keys = Object.keys((A && A.art && A) ? {} : {});
    void keys;
    try { var nm = { tet: ['branch', 'lixi', 'branch'], 'duong-lich': ['fire', 'mini', 'fire'], 'van-hoa': ['lotus', 'drum', 'non'], 'gio-to': ['banh', 'temple', 'banh'], '30-4': ['flag', 'dove', 'flag'], '2-9': ['flag', 'fire', 'flag'] }[k][i]; return A.art(k, nm, { dk: !bg }); } catch (e) { return ''; }
  }
  function esc(t){ return String(t == null ? '' : t).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function head(x, light){
    return '<div class="v-head' + (light ? ' lt' : '') + '"><span class="v-lg">' + x.logo + '</span><span class="v-sc">' + esc(x.school) + '</span></div>';
  }
  function title(x, cls){ var t = NAME[x.k]; return '<div class="v-ttl ' + (cls || '') + '"><p class="v-eb">Thông báo gửi phụ huynh</p><h2><span>' + t[0] + '</span><span class="v-h2">' + t[1] + '</span></h2></div>'; }
  function data(x, cls){
    return '<div class="v-data ' + (cls || '') + '">' +
      '<div class="v-when"><small>Thời gian nghỉ</small><b>' + x.rng + '</b>' + (x.n > 1 ? '<span class="v-pill">' + x.n + ' ngày</span>' : '') + '</div>' +
      '<div class="v-back"><small>Đi học trở lại</small><b>' + x.back + '</b></div></div>';
  }
  function loi(x){ return x.loi ? '<p class="v-loi">' + esc(x.loi).replace(/\n/g, '<br>') + '</p>' : ''; }
  function foot(x, light){ return '<div class="v-foot' + (light ? ' lt' : '') + '"><span>' + (x.phone ? 'Hotline <b>' + esc(x.phone) + '</b>' : '') + '</span><span>Ban Giám hiệu ' + esc(x.school) + '</span></div>'; }

  var L = {
    /* Hình lớn trên, nội dung dưới */
    hero: function(x, i){
      return '<div class="v-top" style="background:var(--t)">' + head(x) + '<div class="v-art">' + hero(x.k, i, true) + '</div></div>' +
        '<div class="v-fit v-body">' + title(x) + data(x) + loi(x) + '</div>' + foot(x);
    },
    /* Nền màu toàn trang, chữ trắng, hình tràn góc phải dưới */
    color: function(x, i){
      return '<div class="v-bgc"></div>' + head(x, true) +
        '<div class="v-art">' + hero(x.k, i, false) + '</div>' +
        '<div class="v-fit v-body">' + title(x, 'lt') + '<div class="v-card">' + data(x) + loi(x) + '</div></div>' + foot(x, true);
    },
    /* Số ngày nghỉ khổng lồ */
    num: function(x, i){
      return head(x) + '<div class="v-art">' + hero(x.k, i, true) + '</div>' +
        '<div class="v-big"><b>' + x.n + '</b><span>ngày<br>nghỉ</span></div>' +
        '<div class="v-fit v-body">' + title(x) + data(x) + loi(x) + '</div>' + foot(x);
    },
    /* Chia đôi: cột màu có hình bên trái, chữ bên phải */
    split: function(x, i){
      return '<div class="v-col"><div class="v-art">' + hero(x.k, i, false) + '</div></div>' +
        '<div class="v-right">' + head(x) + '<div class="v-fit v-body">' + title(x) + data(x, 'stack') + loi(x) + '</div>' + foot(x) + '</div>';
    },
    /* Hình trong vòng tròn lớn ở giữa, chữ căn giữa */
    circle: function(x, i){
      return head(x) + '<div class="v-ring"><div class="v-art">' + hero(x.k, i, true) + '</div></div>' +
        '<div class="v-fit v-body">' + title(x) + data(x) + loi(x) + '</div>' + foot(x);
    }
  };

  function build(x, m){
    var i = 'abc'.indexOf(m); if (i < 0) i = 0;
    var lay = PLAN[x.k][i], c = COL[x.k];
    return { cls: 'poster ln-po v3 v-' + lay + ' v3-' + x.k, style: '--m:' + c.m + ';--d:' + c.d + ';--t:' + c.t + ';--a:' + c.a + ';--ink:' + c.ink, html: L[lay](x, i) };
  }
  /* Co chữ: tiêu đề và dòng ngày co theo bề ngang riêng; cả khối co theo chiều cao */
  function shrinkW(el){ var z = parseFloat(getComputedStyle(el).fontSize); for (var i = 0; i < 60 && el.scrollWidth > el.clientWidth + 1 && z > 20; i++) { z -= 2; el.style.fontSize = z + 'px'; } }
  function fit(root){
    var f = root.querySelector('.v-fit'); if (!f) return;
    var s = 100; f.style.setProperty('--z', 1);
    [].forEach.call(f.querySelectorAll('h2 span,.v-when b,.v-back b'), function(e){ e.style.fontSize = ''; });
    for (var n = 0; n < 30 && f.scrollHeight > f.clientHeight + 1 && s > 60; n++) { s -= 3; f.style.setProperty('--z', s / 100); }
    [].forEach.call(f.querySelectorAll('h2,.v-when b,.v-back b'), function(e){ e.style.fontSize = ''; });
    [].forEach.call(f.querySelectorAll('h2 span,.v-when b,.v-back b'), shrinkW);
  }
  window.LNV3 = { build: build, fit: fit };
})();
