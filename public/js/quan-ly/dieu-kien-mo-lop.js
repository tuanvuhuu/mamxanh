/* Kiểm tra điều kiện mở nhóm, lớp mầm non theo quy định hiện hành
   Cơ sở độc lập: Thông tư 49/2021/TT-BGDĐT, sửa đổi bởi Thông tư 51/2026/TT-BGDĐT (VBHN 07/2026, hiệu lực 15/8/2026)
   Trường mầm non: Điều lệ trường mầm non (Thông tư 52/2020/TT-BGDĐT, VBHN 09/2026) */
(function(){
  var $ = function(i){ return document.getElementById(i); };
  /* k, tên, sĩ số tối đa (độc lập), sĩ số tối đa (trường), trẻ / 1 giáo viên (0 = chỉ tính tối thiểu 2 cô) */
  var DT = [
    ['3-12', 'Nhóm trẻ 3 – 12 tháng', 12, 15, 3],
    ['13-24', 'Nhóm trẻ 13 – 24 tháng', 20, 20, 8],
    ['25-36', 'Nhóm trẻ 25 – 36 tháng', 25, 25, 10],
    ['mg34', 'Mẫu giáo 3 – 4 tuổi', 25, 25, 11],
    ['mg45', 'Mẫu giáo 4 – 5 tuổi', 30, 30, 14],
    ['mg56', 'Mẫu giáo 5 – 6 tuổi', 35, 35, 16],
    ['ghep-nt', 'Nhóm trẻ ghép', 20, 20, 0],
    ['ghep-mg', 'Lớp mẫu giáo ghép', 30, 30, 0],
    ['ghep-mn', 'Lớp mầm non ghép', 22, 0, 0]
  ];
  function dt(k){ return DT.filter(function(x){ return x[0] === k; })[0]; }
  var KS = 'rmonos-dieu-kien';
  var S = { loai: 'dl', lop: [{ k: '25-36', tre: 18, gv: 2, dt: 30, wc: 8 }, { k: 'mg45', tre: 24, gv: 2, dt: 40, wc: 10 }], choi: 15, san: 0, bep: true, bepDt: 12, tang: 2 };
  try { var o = JSON.parse(localStorage.getItem(KS) || 'null'); if (o && o.lop) S = o; } catch(e){}
  function save(){ try { localStorage.setItem(KS, JSON.stringify(S)); } catch(e){} }
  var f = $('dk');

  function opts(sel){ return DT.filter(function(x){ return S.loai === 'dl' || x[3]; }).map(function(x){ return '<option value="' + x[0] + '"' + (x[0] === sel ? ' selected' : '') + '>' + x[1] + '</option>'; }).join(''); }
  function rows(){
    $('dk-lop').innerHTML = S.lop.map(function(l, i){
      return '<div class="dk-row" data-i="' + i + '"><div class="dk-row-h"><b>Nhóm/lớp ' + (i + 1) + '</b>' + (S.lop.length > 1 ? '<button type="button" class="dk-x" data-x="' + i + '" aria-label="Xoá nhóm/lớp ' + (i + 1) + '">×</button>' : '') + '</div>' +
        '<div class="dk-f"><label class="dk-w">Độ tuổi<select data-f="k">' + opts(l.k) + '</select></label>' +
        '<label>Số trẻ<input data-f="tre" type="number" min="0" inputmode="numeric" value="' + (l.tre || '') + '"></label>' +
        '<label>Số cô<input data-f="gv" type="number" min="0" inputmode="numeric" value="' + (l.gv || '') + '"></label>' +
        '<label class="dl-only">Phòng m²<input data-f="dt" type="number" min="0" step="0.5" inputmode="decimal" value="' + (l.dt || '') + '"></label>' +
        '<label class="dl-only">Vệ sinh m²<input data-f="wc" type="number" min="0" step="0.5" inputmode="decimal" value="' + (l.wc || '') + '"></label></div></div>';
    }).join('');
  }
  $('dk-lop').addEventListener('input', function(e){ var r = e.target.closest('.dk-row'), k = e.target.dataset.f; if (!r || !k) return; S.lop[+r.dataset.i][k] = k === 'k' ? e.target.value : +e.target.value || 0; save(); calc(); });
  $('dk-lop').addEventListener('change', function(e){ if (e.target.dataset.f === 'k') { S.lop[+e.target.closest('.dk-row').dataset.i].k = e.target.value; save(); calc(); } });
  $('dk-lop').addEventListener('click', function(e){ var x = e.target.closest('[data-x]'); if (!x) return; S.lop.splice(+x.dataset.x, 1); save(); rows(); calc(); });
  $('dk-them').onclick = function(){ S.lop.push({ k: 'mg34', tre: 0, gv: 2, dt: 0, wc: 0 }); save(); rows(); calc(); var r = $('dk-lop').lastElementChild; if (r) r.querySelector('input').focus(); };
  $('dk-loai').addEventListener('click', function(e){ var b = e.target.closest('[data-l]'); if (!b) return; S.loai = b.dataset.l; if (S.loai === 'tr') S.lop.forEach(function(l){ if (l.k === 'ghep-mn') l.k = 'ghep-mg'; }); save(); ui(); });
  ['choi', 'san', 'bepDt', 'tang'].forEach(function(k){ $('dk-' + k).addEventListener('input', function(){ S[k] = +this.value || 0; save(); calc(); }); });
  $('dk-bep').addEventListener('change', function(){ S.bep = this.checked; save(); ui(); });

  function ui(){
    [].forEach.call($('dk-loai').children, function(b){ b.setAttribute('aria-pressed', b.dataset.l === S.loai); });
    f.classList.toggle('is-tr', S.loai === 'tr');
    ['choi', 'san', 'bepDt', 'tang'].forEach(function(k){ $('dk-' + k).value = S[k] || ''; });
    $('dk-bep').checked = S.bep; $('dk-bepDt').closest('label').hidden = !S.bep;
    rows(); calc();
  }

  function n(x){ return (Math.round(x * 10) / 10).toString().replace('.', ','); }
  function calc(){
    var ok = [], bad = [], warn = [], dl = S.loai === 'dl', tong = 0;
    S.lop.forEach(function(l, i){
      var d = dt(l.k), ten = 'Nhóm/lớp ' + (i + 1) + ' (' + d[1].replace('Nhóm trẻ ', '').replace('Mẫu giáo ', 'MG ') + ')', max = dl ? d[2] : d[3], tre = l.tre || 0;
      tong += tre;
      if (!tre) { warn.push(ten + ': chưa nhập số trẻ.'); return; }
      (tre <= max ? ok : bad).push(ten + ': ' + tre + ' trẻ, tối đa ' + max + ' trẻ.');
      var can = Math.max(2, d[4] ? Math.ceil(tre / d[4]) : 2);
      var tGv = ten + ': ' + (l.gv || 0) + ' cô, cần ít nhất ' + can + ' cô' + (d[4] ? ' (1 cô / ' + d[4] + ' trẻ, tối thiểu 2 cô)' : ' (tối thiểu 2 cô)') + '.';
      if (dl) ((l.gv || 0) >= can ? ok : bad).push(tGv);
      else ((l.gv || 0) >= can ? ok : warn).push(tGv + ' Mức tham khảo, trường tư thục tự xác định theo quy định.');
      if (dl) {
        var p = Math.max(24, 1.5 * tre); ((l.dt || 0) >= p ? ok : bad).push(ten + ': phòng ' + n(l.dt || 0) + ' m², cần từ ' + n(p) + ' m² (1,5 m²/trẻ, không dưới 24 m²).');
        var w = 0.4 * tre; ((l.wc || 0) >= w ? ok : bad).push(ten + ': vệ sinh ' + n(l.wc || 0) + ' m², cần từ ' + n(w) + ' m² (0,4 m²/trẻ).');
      }
      if (/^ghep/.test(l.k)) warn.push(ten + ': chỉ được ghép khi số trẻ mỗi độ tuổi chưa đạt 50% sĩ số tối đa.');
    });
    if (dl) {
      if (tong > 70) bad.push('Tổng ' + tong + ' trẻ, cơ sở độc lập tối đa 70 trẻ. Từ 70 trẻ trở lên nên làm hồ sơ thành lập trường.');
      else if (tong > 0) ok.push('Tổng ' + tong + ' trẻ, trong giới hạn 70 trẻ của cơ sở độc lập.');
      if (tong > 0 && tong <= 7) bad.push('Cơ sở quy mô tối đa 7 trẻ phải chấm dứt hoạt động trong 6 tháng kể từ 15/8/2026 (Thông tư 51/2026). Cần nâng quy mô và đủ điều kiện của cơ sở độc lập.');
      if (tong > 0) {
        var c1 = 0.5 * tong, c2 = 1.0 * tong, dat = (S.choi || 0) >= c1 || (S.san || 0) >= c2;
        (dat ? ok : bad).push('Chỗ chơi: trong nhà ' + n(S.choi || 0) + ' m² (cần ' + n(c1) + '), hoặc ngoài trời ' + n(S.san || 0) + ' m² (cần ' + n(c2) + '). Đạt một trong hai là được.');
        if (S.bep) { var b = Math.max(10, 0.3 * tong); ((S.bepDt || 0) >= b ? ok : bad).push('Bếp ' + n(S.bepDt || 0) + ' m², cần từ ' + n(b) + ' m² (0,3 m²/trẻ, không dưới 10 m²), có cửa ngăn với phòng của trẻ.'); }
      }
      if (S.tang) ((S.tang || 0) <= 3 ? ok : bad).push('Nhà ' + S.tang + ' tầng, khu nuôi dạy trẻ tối đa 3 tầng.');
    } else {
      warn.push('Diện tích phòng, sân chơi, bếp của trường áp dụng tiêu chuẩn cơ sở vật chất của Bộ Giáo dục và Đào tạo, Mầm Xanh Preschool hỗ trợ đánh giá khi làm hồ sơ.');
    }
    var all = ok.length + bad.length, out = $('out');
    if (!all) { out.innerHTML = '<p>Anh chị nhập số trẻ để xem kết quả.</p>'; out.className = 'result'; return; }
    out.className = 'result' + (bad.length ? ' warn' : '');
    out.innerHTML = '<p class="big">' + (bad.length ? 'Đạt ' + ok.length + '/' + all + ' tiêu chí' : 'Đạt cả ' + all + ' tiêu chí') + '</p>' +
      '<p class="dk-sum">' + (bad.length ? 'Còn ' + bad.length + ' điểm cần sửa trước khi xin cấp phép hoặc đón trẻ.' : 'Đủ điều kiện về sĩ số, giáo viên' + (dl ? ' và diện tích' : '') + ' theo số liệu anh chị nhập.') + '</p>' +
      (bad.length ? '<ul class="dk-l bad">' + bad.map(li).join('') + '</ul>' : '') +
      (warn.length ? '<ul class="dk-l wa">' + warn.map(li).join('') + '</ul>' : '') +
      '<details class="dk-ok"><summary>Các tiêu chí đã đạt (' + ok.length + ')</summary><ul class="dk-l ok">' + ok.map(li).join('') + '</ul></details>';
  }
  function li(t){ return '<li>' + t.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</li>'; }
  ui();
})();
