/* Cộng tác viên Mầm Xanh Preschool: đăng ký (chờ duyệt), đăng nhập bằng số điện thoại + mã PIN, xem đơn và hoa hồng */
(function(){
  var API = 'https://itqpoqksprebkwuyprxr.supabase.co/rest/v1/rpc/', KEY = 'sb_publishable_YEFpX7r1GEzsaenztqQsWw_PHw2uQXM', KS = 'rmonos-ctv-dn';
  var $ = function(i){ return document.getElementById(i); };
  function rpc(fn, b){ return fetch(API + fn, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(function(r){ return r.json(); }); }
  function esc(t){ return String(t == null ? '' : t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function sdtOk(s){ s = String(s || '').replace(/\D/g, ''); if (s.indexOf('84') === 0) s = '0' + s.slice(2); return /^0\d{9}$/.test(s) ? s : ''; }
  function tien(n){ return (Math.round(+n || 0)).toLocaleString('vi-VN') + 'đ'; }
  function khongDau(s){ return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toUpperCase().replace(/[^A-Z ]/g, '').replace(/\s+/g, ' ').trim(); }
  function get(){ try { return JSON.parse(sessionStorage.getItem(KS) || 'null'); } catch(e){ return null; } }
  function put(v){ try { v ? sessionStorage.setItem(KS, JSON.stringify(v)) : sessionStorage.removeItem(KS); } catch(e){} }

  /* Tabs */
  function tab(t){ [].forEach.call($('ctv-tabs').children, function(b){ b.setAttribute('aria-pressed', b.dataset.t === t); }); $('ctv-dk').hidden = t !== 'dk'; $('ctv-dn').hidden = t !== 'dn'; }
  $('ctv-tabs').addEventListener('click', function(e){ var b = e.target.closest('[data-t]'); if (b) tab(b.dataset.t); });

  /* Đăng ký */
  $('dk-ten').addEventListener('input', function(){ if (!$('dk-chu').dataset.sua) $('dk-chu').value = khongDau(this.value); });
  $('dk-chu').addEventListener('input', function(){ this.dataset.sua = 1; this.value = khongDau(this.value); });
  $('ctv-dk').addEventListener('submit', function(e){
    e.preventDefault();
    var m = $('dk-msg'), v = {
      p_ho_ten: $('dk-ten').value.trim(), p_sdt: sdtOk($('dk-sdt').value), p_pin: $('dk-pin').value.trim(),
      p_ngan_hang: $('dk-nh').value, p_stk: $('dk-stk').value.replace(/\s/g, ''), p_chu_tk: khongDau($('dk-chu').value),
      p_cccd: $('dk-cccd').value.replace(/\D/g, ''), p_mst: $('dk-mst').value.replace(/\D/g, ''), p_noi_lam: $('dk-noi').value.trim()
    };
    if (v.p_ho_ten.length < 4) return say('Cô nhập họ và tên đầy đủ nhé.', 'dk-ten');
    if (!v.p_sdt) return say('Số điện thoại cần đủ 10 số.', 'dk-sdt');
    if (!/^\d{4,6}$/.test(v.p_pin)) return say('Mã PIN gồm 4 đến 6 chữ số, cô nhớ để xem hoa hồng sau này.', 'dk-pin');
    if (!v.p_ngan_hang) return say('Cô chọn ngân hàng nhận hoa hồng.', 'dk-nh');
    if (!/^\d{6,19}$/.test(v.p_stk)) return say('Số tài khoản chưa đúng.', 'dk-stk');
    if (v.p_chu_tk.length < 4) return say('Cô nhập tên chủ tài khoản (in hoa, không dấu).', 'dk-chu');
    if (!/^\d{12}$/.test(v.p_cccd)) return say('Số CCCD gồm 12 chữ số, dùng để lập chứng từ chi hoa hồng.', 'dk-cccd');
    if (!$('dk-ok').checked) return say('Cô đọc và đồng ý quy định cộng tác viên nhé.', 'dk-ok');
    m.textContent = 'Đang gửi…';
    rpc('os_ctv_dk', v).then(function(r){
      if (r && r.can_the) { m.innerHTML = esc(String(r.loi).replace('Thẻ Xanh hoặc Thẻ Vàng', 'gói RMON Plus hoặc RMON Pro').replace('mua thẻ', 'sử dụng')) + ' <a href="giao-vien.html#the-thanh-vien">Xem gói Plus, Pro</a>'; return; }
      if (!r || !r.ok) return say((r && (r.loi || r.message)) || 'Chưa gửi được, cô thử lại nhé.');
      $('ctv-dk').innerHTML = '<div class="ctv-done"><span aria-hidden="true">🎉</span><h3>Mầm Xanh Preschool đã nhận đăng ký của cô</h3><p>Mầm Xanh Preschool sẽ duyệt trong 1 – 2 ngày làm việc và nhắn Zalo số ' + esc(v.p_sdt) + '. Sau khi duyệt, cô vào mục <b>Đã là CTV</b>, nhập số điện thoại và mã PIN để lấy link riêng.</p></div>';
    }, function(){ say('Mất mạng, cô thử lại nhé.'); });
    function say(t, id){ m.textContent = t; if (id) { var el = $(id); if (el) el.focus(); } return false; }
  });

  /* Đăng nhập và bảng hoa hồng */
  $('ctv-dn').addEventListener('submit', function(e){
    e.preventDefault();
    var s = sdtOk($('dn-sdt').value), p = $('dn-pin').value.trim();
    if (!s || !/^\d{4,6}$/.test(p)) { $('dn-msg').textContent = 'Cô nhập số điện thoại và mã PIN đã đăng ký.'; return; }
    $('dn-msg').textContent = 'Đang mở…'; load({ sdt: s, pin: p });
  });
  function load(a){
    rpc('os_ctv_xem', { p_sdt: a.sdt, p_pin: a.pin }).then(function(r){
      if (!r || !r.ok) { $('dn-msg').textContent = (r && r.loi) || 'Chưa mở được, cô thử lại nhé.'; put(null); return; }
      put(a); $('dn-msg').textContent = ''; show(r, a);
    }, function(){ $('dn-msg').textContent = 'Mất mạng, cô thử lại nhé.'; });
  }
  var TEN = window.RMOS_SP_TEN || {};
  function show(r, a){
    var box = $('ctv-bang'); $('ctv-dn').hidden = true; $('ctv-tabs').hidden = true; box.hidden = false;
    if (r.trang_thai !== 'duyet') {
      box.innerHTML = '<div class="ctv-done"><span aria-hidden="true">' + (r.trang_thai === 'khoa' ? '🔒' : '⏳') + '</span><h3>' + (r.trang_thai === 'khoa' ? 'Mã cộng tác viên đang tạm khóa' : 'Đăng ký đang chờ Mầm Xanh Preschool duyệt') + '</h3><p>' + (r.trang_thai === 'khoa' ? 'Cô nhắn Zalo 0981 810 826 để Mầm Xanh Preschool hỗ trợ.' : 'Mầm Xanh Preschool sẽ nhắn Zalo khi duyệt xong, thường trong 1 – 2 ngày làm việc.') + '</p><button class="btn ghost small" type="button" data-out>Thoát</button></div>';
      box.querySelector('[data-out]').onclick = out; return;
    }
    var link = 'https://os.rmon.edu.vn/?ctv=' + r.ma, don = r.don || [];
    box.innerHTML =
      '<div class="ctv-hi"><div><p class="eyebrow">Xin chào</p><h3>' + esc(r.ho_ten) + '</h3><span>Mã CTV <b>' + esc(r.ma) + '</b></span></div><button class="btn ghost small" type="button" data-out>Thoát</button></div>' +
      '<div class="ctv-sum"><div><small>Tháng này</small><b>' + tien(r.thang_nay) + '</b></div><div><small>Chờ chi</small><b>' + tien(r.cho_chi) + '</b></div><div><small>Đã nhận</small><b>' + tien(r.da_chi) + '</b></div></div>' +
      '<div class="ctv-link"><label for="ctv-url">Link của cô</label><input id="ctv-url" readonly value="' + esc(link) + '"><div class="ctv-btns">' + (navigator.share ? '<button class="btn cta small" type="button" data-a="share">Chia sẻ</button>' : '') + '<button class="btn small" type="button" data-a="copy">Chép link</button></div><p class="ctv-note" id="ctv-cp" aria-live="polite">Khách mở link này rồi mua trong 30 ngày là đơn tính cho cô. Khách cũng có thể nhập mã <b>' + esc(r.ma) + '</b> ở trang Thanh toán.</p></div>' +
      '<h4 class="ctv-h">Đơn qua link của cô</h4>' +
      (don.length ? '<div class="ctv-tb"><table><thead><tr><th>Đơn</th><th class="r">Hoa hồng</th></tr></thead><tbody>' + don.map(function(d){
        var tt = d.trang_thai === 'da_chi' ? '<span class="ok">Đã chi ' + esc(d.ky ? 'T' + (+d.ky.slice(5)) + '/' + d.ky.slice(0, 4) : '') + '</span>' : d.trang_thai === 'cho_chi' ? '<span class="wa">Chờ chi</span>' : d.trang_thai === 'huy' ? '<span class="no">Không tính</span>' : '<span class="mu">Chờ khách thanh toán</span>';
        return '<tr><td>' + esc(TEN[d.san_pham] || d.san_pham) + '<small>' + esc(new Date(d.luc).toLocaleDateString('vi-VN')) + ' · ' + tien(d.so_tien) + ' · ' + d.ty_le + '%</small></td><td class="r"><b>' + tien(d.hoa_hong) + '</b><small>' + tt + '</small></td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="ctv-empty">Chưa có đơn. Cô gửi link cho đồng nghiệp, các nhóm Zalo giáo viên mầm non nhé.</p>') +
      (r.tv_het ? '<p class="ctv-bank">Thẻ thành viên dùng đến ' + new Date(r.tv_het).toLocaleDateString('vi-VN') + (new Date(r.tv_het) < new Date() ? ' (đã hết hạn, link tạm không tính đơn mới, cô gia hạn để tiếp tục nhé)' : '') + '.</p>' : '') +
      '<p class="ctv-bank">Nhận hoa hồng: ' + esc(r.ngan_hang) + ' · ' + esc(r.stk) + ' · ' + esc(r.chu_tk) + '. Cần đổi tài khoản, cô nhắn Zalo 0981 810 826.</p>';
    box.querySelector('[data-out]').onclick = out;
    box.querySelector('.ctv-btns').addEventListener('click', function(e){
      var b = e.target.closest('[data-a]'); if (!b) return;
      var txt = 'Bộ công cụ cho giáo viên mầm non: kế hoạch theo chương trình mới, giáo án, chứng nhận cho bé, tranh tô màu… nhiều món miễn phí, in có logo trường. Cô xem trực tiếp nhé: ' + link;
      if (b.dataset.a === 'share') navigator.share({ title: 'Mầm Xanh Preschool', text: txt.replace(/ https:.*$/, ''), url: link }).catch(function(){});
      else try { navigator.clipboard.writeText(txt).then(function(){ $('ctv-cp').textContent = 'Đã chép lời mời và link, cô dán vào Zalo, Facebook nhé.'; }); } catch(x){}
    });
  }
  function out(){ put(null); location.reload(); }
  var a = get(); if (a) load(a);
  if (/#(da-la-ctv|dn)/.test(location.hash) || a) tab('dn'); else tab('dk');
})();
