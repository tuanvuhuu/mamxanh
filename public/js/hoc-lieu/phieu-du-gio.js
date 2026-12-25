/* Phiếu dự giờ, đánh giá hoạt động của giáo viên mầm non: chấm 10 tiêu chí × 2 điểm, tự xếp loại, in A4 có logo */
(function(){
  var M = window.MAU, P = M.P, $ = function(i){ return document.getElementById(i); }, po = $('poster');
  var TC = [
    ['Chuẩn bị', [
      'Kế hoạch hoạt động rõ mục tiêu, phù hợp độ tuổi và yêu cầu cần đạt',
      'Đồ dùng, học liệu đủ, đẹp, an toàn; không gian bố trí hợp lý'] ],
    ['Nội dung', [
      'Nội dung chính xác, đúng trọng tâm, gần gũi với trẻ',
      'Tích hợp các lĩnh vực hợp lý, không dàn trải'] ],
    ['Phương pháp, tổ chức', [
      'Trẻ được trực tiếp trải nghiệm, khám phá, thực hành',
      'Câu hỏi gợi mở, khuyến khích trẻ suy nghĩ và diễn đạt',
      'Các phần chuyển tiếp nhịp nhàng, đúng thời lượng'] ],
    ['Tác phong giáo viên', [
      'Ngôn ngữ chuẩn, truyền cảm; bao quát lớp, quan tâm từng trẻ'] ],
    ['Hiệu quả trên trẻ', [
      'Trẻ hứng thú, tích cực tham gia',
      'Trẻ đạt mục tiêu đề ra, nề nếp tốt'] ]
  ];
  var ITEMS = []; TC.forEach(function(g){ g[1].forEach(function(t){ ITEMS.push(t); }); });
  var BUOC = [0, 0.5, 1, 1.5, 2];
  function today(){ var d = new Date(); return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear(); }
  var KS = 'rmonos-du-gio';
  var S = Object.assign({ gv: '', lop: '', hd: '', ngay: today(), nguoi: '', diem: [], uu: '', ton: '', trang: false }, M.get(KS) || {});
  function save(){ M.put(KS, S); }
  function n(x){ return String(x).replace('.', ','); }
  function tong(){ return S.diem.reduce(function(a, b){ return a + (+b || 0); }, 0); }
  function du(){ return ITEMS.every(function(_, i){ return S.diem[i] != null && S.diem[i] !== ''; }); }
  function loai(t){ return t >= 17 ? 'Tốt' : t >= 14 ? 'Khá' : t >= 10 ? 'Đạt' : 'Chưa đạt'; }

  M.profileForm($('mau-profile'), ['name', 'logo']);
  ['gv', 'lop', 'hd', 'ngay', 'nguoi', 'uu', 'ton'].forEach(function(k){ var el = $('dg-' + k); el.value = S[k] || ''; el.addEventListener('input', function(){ S[k] = this.value; save(); draw(); }); });

  /* Bảng chấm */
  var i0 = 0;
  $('dg-tc').innerHTML = TC.map(function(g){
    return '<div class="dg-g"><p class="dg-gh">' + g[0] + '</p>' + g[1].map(function(t){ var i = i0++;
      return '<div class="dg-it"><span class="dg-t"><b>' + (i + 1) + '.</b> ' + t + '</span><span class="dg-b" role="group" aria-label="Điểm tiêu chí ' + (i + 1) + '" data-i="' + i + '">' +
        BUOC.map(function(v){ return '<button type="button" data-v="' + v + '" aria-pressed="' + (S.diem[i] === v) + '">' + n(v) + '</button>'; }).join('') + '</span></div>'; }).join('') + '</div>';
  }).join('');
  $('dg-tc').addEventListener('click', function(e){ var b = e.target.closest('[data-v]'); if (!b) return; var g = b.parentNode, i = +g.dataset.i, v = +b.dataset.v;
    S.diem[i] = S.diem[i] === v ? null : v; save(); [].forEach.call(g.children, function(x){ x.setAttribute('aria-pressed', +x.dataset.v === S.diem[i]); }); sum(); draw(); });
  $('dg-xoa').onclick = function(){ S.diem = []; S.uu = ''; S.ton = ''; $('dg-uu').value = ''; $('dg-ton').value = ''; save(); [].forEach.call($('dg-tc').querySelectorAll('[data-v]'), function(x){ x.setAttribute('aria-pressed', 'false'); }); sum(); draw(); };
  $('dg-trang').checked = S.trang; $('dg-trang').addEventListener('change', function(){ S.trang = this.checked; save(); draw(); });

  function sum(){
    var t = tong(), c = S.diem.filter(function(x){ return x != null && x !== ''; }).length;
    $('dg-sum').innerHTML = '<b>' + n(t) + '<small>/20</small></b><span>' + (du() ? 'Xếp loại <em>' + loai(t) + '</em>' : 'Đã chấm ' + c + '/10 tiêu chí') + '</span>';
  }

  function draw(){
    var e = M.esc, tr = S.trang, t = tong();
    function v(x){ return tr ? '' : e(x || ''); }
    var rows = '', k = 0;
    TC.forEach(function(g){
      rows += '<tr class="pg-g"><td colspan="3">' + g[0] + '</td></tr>';
      g[1].forEach(function(it){ var d = S.diem[k]; rows += '<tr><td class="c">' + (k + 1) + '</td><td>' + it + '</td><td class="c pg-d">' + (tr || d == null ? '' : n(d)) + '</td></tr>'; k++; });
    });
    po.innerHTML = '<div class="pg-head"><div class="ps-logo">' + M.logo() + '</div><div class="pg-ht"><p>' + e(P.name || 'Mầm Xanh Preschool') + '</p><h2>PHIẾU DỰ GIỜ</h2><span>Đánh giá hoạt động của giáo viên</span></div></div>' +
      '<table class="pg-info"><tr><td>Giáo viên: <b>' + v(S.gv) + '</b></td><td>Lớp: <b>' + v(S.lop) + '</b></td></tr>' +
      '<tr><td colspan="2">Hoạt động: <b>' + v(S.hd) + '</b></td></tr>' +
      '<tr><td>Ngày dự: <b>' + v(S.ngay) + '</b></td><td>Người dự: <b>' + v(S.nguoi) + '</b></td></tr></table>' +
      '<table class="pg-tb"><thead><tr><th class="c">TT</th><th>Tiêu chí</th><th class="c">Điểm<br><small>(tối đa 2)</small></th></tr></thead><tbody>' + rows +
      '<tr class="pg-tot"><td colspan="2">Tổng điểm <small>· Tốt: 17 – 20 · Khá: 14 – dưới 17 · Đạt: 10 – dưới 14 · Chưa đạt: dưới 10</small></td><td class="c">' + (tr || !t ? '' : n(t)) + '</td></tr></tbody></table>' +
      '<p class="pg-xl">Xếp loại: ' + ['Tốt', 'Khá', 'Đạt', 'Chưa đạt'].map(function(x){ return '<span class="' + (!tr && du() && loai(t) === x ? 'on' : '') + '">' + (!tr && du() && loai(t) === x ? '☑' : '☐') + ' ' + x + '</span>'; }).join('') + '</p>' +
      '<div class="pg-nx"><b>Ưu điểm</b><div class="pg-ln">' + v(S.uu).replace(/\n/g, '<br>') + '</div></div>' +
      '<div class="pg-nx"><b>Cần điều chỉnh</b><div class="pg-ln">' + v(S.ton).replace(/\n/g, '<br>') + '</div></div>' +
      '<div class="pg-sign"><div><b>Giáo viên</b><small>(ký, ghi rõ họ tên)</small></div><div><b>Người dự giờ</b><small>(ký, ghi rõ họ tên)</small></div></div>' +
      '<div class="ps-foot"><span>' + M.brand('left') + ' · Tiêu chí gợi ý, trường tự điều chỉnh</span>' + M.brand('right') + '</div>';
  }

  M.on(function(){ draw(); gate(); });
  M.fit(po, $('ly-wrap'), 1240, 1754);
  function msg(t){ $('ly-msg').textContent = t; }
  function gate(){ $('mau-tool').classList.toggle('ly-ok', !!(P.name && P.logo)); }
  function file(){ return S.trang ? 'phieu-du-gio-trang' : 'phieu-du-gio-' + M.slug(S.gv || 'giao-vien'); }
  $('b-pdf').onclick = function(){ if (M.need(msg)) return; M.gate('phieu-du-gio', function(){ msg('Đang tạo PDF…'); M.pdf(po, file(), 'portrait').then(function(){ msg(S.trang ? 'Đã tải phiếu trắng, in ra mang theo khi dự giờ.' : 'Đã tải phiếu, lưu hồ sơ chuyên môn hoặc gửi giáo viên.'); }, function(){ msg('Chưa tạo được PDF, anh chị thử lại nhé.'); }); }); };
  $('b-png').onclick = function(){ if (M.need(msg)) return; M.gate('phieu-du-gio', function(){ msg('Đang tạo ảnh…'); M.png(po, file()).then(function(){ msg('Đã tải ảnh phiếu.'); }, function(){ msg('Chưa tạo được ảnh, anh chị thử lại nhé.'); }); }); };
  sum(); draw(); gate();
})();
