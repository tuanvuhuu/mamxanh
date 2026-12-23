/* Chia sẻ nhận quà: mỗi khách có link riêng, bạn bè mở link và để lại số Zalo được tính 1 lượt.
   Đủ 10 lượt: chọn 1 công cụ 99K, Mầm Xanh Preschool gửi mã kích hoạt qua Zalo. */
(function(){
  var API = 'https://itqpoqksprebkwuyprxr.supabase.co/rest/v1/rpc/', KEY = 'sb_publishable_YEFpX7r1GEzsaenztqQsWw_PHw2uQXM';
  var CAN = 10, KTU = 'rmonos-gt-tu', KME = 'rmonos-gt', KZ = 'rmonos-zalo';
  var QUA = [['ke-hoach-thang', 'Kế hoạch tháng (chương trình mới)'], ['chung-nhan', 'Chứng nhận cho bé có ảnh']];
  var TRANG = { 'ke-hoach-thang': 'ke-hoach-hoc-tap.html', 'chung-nhan': 'chung-nhan.html' }, TOI_DA = 3;
  function tenQua(k){ var q = QUA.filter(function(x){ return x[0] === k; })[0]; return q ? q[1] : k; }
  /* Mở công cụ được tặng: mã và số điện thoại điền sẵn vào ô kích hoạt */
  function moQua(ma, sdt, qua){ put('rmonos-ma-cho', { ma: ma, sdt: sdt }); location.href = TRANG[qua] || 'qua-tang.html'; }
  function get(k){ try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch(e){ return null; } }
  function put(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  function rpc(fn, b){ return fetch(API + fn, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(function(r){ return r.json(); }); }
  function sdtOk(s){ s = String(s || '').replace(/\D/g, ''); if (s.indexOf('84') === 0) s = '0' + s.slice(2); return /^0\d{9}$/.test(s) ? s : ''; }
  function link(ma){ return 'https://os.rmon.edu.vn/qua-tang?gt=' + ma; }
  function loi(ma){ return 'Mình đang dùng bộ công cụ miễn phí cho trường mầm non của Mầm Xanh Preschool: kế hoạch năm học theo chương trình mới, giấy khen, thực đơn có logo trường, khám sức khỏe tài chính… Bạn vào dùng thử nhé: ' + link(ma); }

  /* 1. Người được giới thiệu: giữ mã người giới thiệu, xoá khỏi địa chỉ để không chia sẻ nhầm link của người khác */
  try {
    var u = new URL(location.href), g = (u.searchParams.get('gt') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (g) {
      var me = get(KME);
      if (!get(KTU) && !(me && me.ma === g)) put(KTU, { ma: g, luc: Date.now() });
      u.searchParams.delete('gt'); history.replaceState(null, '', u.pathname + u.search + u.hash);
    }
  } catch(e){}

  /* Link cộng tác viên ?ctv=MÃ: nhớ 30 ngày, link mở sau cùng được tính */
  var KCTV = 'rmonos-ctv';
  try {
    var uc = new URL(location.href), cv = (uc.searchParams.get('ctv') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cv) { put(KCTV, { ma: cv, luc: Date.now() }); uc.searchParams.delete('ctv'); history.replaceState(null, '', uc.pathname + uc.search + uc.hash); }
  } catch(e){}
  function ctv(){ var c = get(KCTV); return c && c.ma && Date.now() - c.luc < 30 * 864e5 ? c.ma : ''; }

  /* Gọi khi khách vừa để lại số Zalo lần đầu (cổng tải file hoặc ô lấy link) */
  function ban(sdt){
    var t = get(KTU); if (!t || !t.ma || t.xong) return Promise.resolve();
    return rpc('os_gt_ghi', { p_ma: t.ma, p_sdt: sdt }).then(function(){ t.xong = 1; put(KTU, t); }, function(){});
  }

  /* 2. Bảng chia sẻ */
  function esc(t){ return String(t == null ? '' : t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function open(){
    var box = document.createElement('div'); box.className = 'gate gt-box';
    box.innerHTML = '<div class="gate-card gt-card" role="dialog" aria-modal="true" aria-labelledby="gt-h"><button type="button" class="gate-x" aria-label="Đóng">×</button>' +
      '<p class="eyebrow">🎁 Chia sẻ để nhận quà</p><h3 id="gt-h">' + CAN + ' chia sẻ, tặng 1 voucher 99K</h3><div class="gt-body"></div></div>';
    document.body.appendChild(box);
    var body = box.querySelector('.gt-body');
    function close(){ box.remove(); document.removeEventListener('keydown', esc1); }
    function esc1(e){ if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', esc1);
    box.querySelector('.gate-x').onclick = close;
    box.addEventListener('click', function(e){ if (e.target === box) close(); });

    function ask(){
      var z = get(KZ);
      body.innerHTML = '<p class="gate-sub">Mỗi người bạn mở link của anh chị và để lại số Zalo được tính 1 lượt. Đủ ' + CAN + ' lượt, anh chị chọn 1 quà: <b>Kế hoạch tháng</b> hoặc <b>Chứng nhận cho bé có ảnh</b> (99.000đ).</p>' +
        '<form class="gt-form" novalidate><label for="gt-sdt">Số Zalo của anh chị</label><input id="gt-sdt" type="tel" inputmode="numeric" placeholder="09xx xxx xxx" autocomplete="tel" value="' + esc(z && z.sdt || '') + '">' +
        '<p class="gate-err" aria-live="polite"></p><button class="btn cta" type="submit">Lấy link của tôi</button></form>';
      var inp = body.querySelector('input'); setTimeout(function(){ inp.focus(); }, 50);
      body.querySelector('form').addEventListener('submit', function(e){
        e.preventDefault();
        var s = sdtOk(inp.value), err = body.querySelector('.gate-err');
        if (!s) { err.textContent = 'Anh chị nhập đúng số điện thoại 10 số nhé.'; inp.focus(); return; }
        var moi = !(z && z.sdt === s);
        if (moi) put(KZ, { sdt: s, vai_tro: (z && z.vai_tro) || '' });
        err.textContent = 'Đang tạo link…';
        (moi ? ban(s) : Promise.resolve()).then(function(){ return rpc('os_gt_lay', { p_sdt: s }); }).then(function(r){
          if (!r || !r.ok) { err.textContent = (r && r.loi) || 'Chưa tạo được link, anh chị thử lại nhé.'; return; }
          put(KME, { sdt: s, ma: r.ma }); show(r);
        }, function(){ err.textContent = 'Mất mạng, anh chị thử lại nhé.'; });
      });
    }

    function show(r){
      var me = get(KME), so = r.so || 0, nhan = r.da_nhan || 0, can = CAN * (nhan + 1), con = Math.max(0, can - so);
      var pct = Math.min(100, Math.round((so - CAN * nhan) / CAN * 100));
      var het = nhan >= TOI_DA, du = !het && so >= can;
      var ds = (r.qua || []).map(function(q){ return q.ma
        ? '<div class="gt-gift-row"><span><b>' + esc(tenQua(q.qua)) + '</b><small>Mã ' + esc(q.ma) + '</small></span><button class="btn small" type="button" data-mo="' + esc(q.ma) + '" data-qua="' + esc(q.qua) + '">Mở dùng</button></div>'
        : '<div class="gt-gift-row"><span><b>' + esc(tenQua(q.qua)) + '</b><small>Mầm Xanh Preschool đang gửi mã qua Zalo</small></span></div>'; }).join('');
      body.innerHTML =
        '<div class="gt-prog"><div class="gt-bar"><i style="width:' + Math.max(pct, 3) + '%"></i></div><p><b>' + (so - CAN * nhan) + '/' + CAN + '</b> người' + (het ? ' · anh chị đã nhận đủ ' + TOI_DA + ' quà, cảm ơn anh chị!' : du ? ' · đủ rồi, mời anh chị nhận quà!' : ' · còn ' + con + ' người nữa') + '</p></div>' + (ds ? '<div class="gt-gifts"><p class="gt-gifts-h">Quà của anh chị</p>' + ds + '</div>' : '') +
        (du ? '<form class="gt-claim"><p class="gate-sub">Chọn quà anh chị muốn nhận:</p>' + QUA.map(function(q, i){ return '<label class="gt-opt"><input type="radio" name="qua" value="' + q[0] + '"' + (i ? '' : ' checked') + '>' + q[1] + ' <small>99.000đ</small></label>'; }).join('') +
          '<button class="btn cta" type="submit">Nhận quà</button><p class="gate-err" aria-live="polite"></p></form>' : '') +
        '<div class="gt-link"><input readonly value="' + esc(link(me.ma)) + '" aria-label="Link chia sẻ của anh chị"></div>' +
        '<div class="gt-btns">' + (navigator.share ? '<button class="btn cta small" type="button" data-a="share">Chia sẻ qua Zalo, Messenger…</button>' : '') +
        '<button class="btn small" type="button" data-a="copy">Chép lời mời và link</button>' +
        '<a class="btn ghost small" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(link(me.ma)) + '">Đăng Facebook</a></div>' +
        '<p class="gt-msg" aria-live="polite"></p>' +
        '<p class="gt-fine">Mỗi số Zalo chỉ được tính 1 lần, người đã có link riêng không tính. Số ' + esc(me.sdt.replace(/(\d{4})(\d{3})(\d{3})/, '$1 $2 $3')) + ' · <button type="button" class="gt-lnk" data-a="doi">đổi số</button> · <button type="button" class="gt-lnk" data-a="lai">cập nhật</button></p>';
      var msg = body.querySelector('.gt-msg');
      body.querySelectorAll('[data-mo]').forEach(function(b){ b.onclick = function(){ moQua(b.dataset.mo, me.sdt, b.dataset.qua); }; });
      body.querySelector('.gt-btns').addEventListener('click', function(e){
        var a = e.target.closest('[data-a]'); if (!a) return;
        if (a.dataset.a === 'share') navigator.share({ title: 'Công cụ miễn phí cho trường mầm non', text: loi(me.ma).replace(/ https:.*$/, ''), url: link(me.ma) }).catch(function(){});
        if (a.dataset.a === 'copy') { try { navigator.clipboard.writeText(loi(me.ma)).then(function(){ msg.textContent = 'Đã chép. Dán vào Zalo, nhóm Facebook để gửi bạn bè.'; }, function(){ msg.textContent = 'Anh chị giữ ngón tay vào ô link để chép nhé.'; }); } catch(x){ msg.textContent = 'Anh chị giữ ngón tay vào ô link để chép nhé.'; } }
      });
      body.querySelector('.gt-fine').addEventListener('click', function(e){
        var a = e.target.closest('[data-a]'); if (!a) return;
        if (a.dataset.a === 'doi') { put(KME, null); ask(); }
        if (a.dataset.a === 'lai') { msg.textContent = 'Đang cập nhật…'; rpc('os_gt_lay', { p_sdt: me.sdt }).then(function(x){ if (x && x.ok) show(x); else msg.textContent = 'Chưa cập nhật được.'; }, function(){ msg.textContent = 'Mất mạng, anh chị thử lại nhé.'; }); }
      });
      var cf = body.querySelector('.gt-claim');
      if (cf) cf.addEventListener('submit', function(e){
        e.preventDefault();
        var qv = cf.querySelector('input:checked').value, err = cf.querySelector('.gate-err');
        err.textContent = 'Đang ghi nhận…';
        rpc('os_gt_nhan', { p_sdt: me.sdt, p_qua: qv }).then(function(x){
          if (!x || !x.ok) { err.textContent = (x && x.loi) || 'Chưa ghi nhận được, anh chị thử lại nhé.'; return; }
          var ten = tenQua(qv);
          if (x.ma) {
            put('rmonos-ma-cho', { ma: x.ma, sdt: me.sdt });
            body.innerHTML = '<div class="gt-ok"><span aria-hidden="true">🎉</span><h4>Quà đã về: ' + esc(ten) + '</h4>' +
              '<div class="gt-code"><small>Mã kích hoạt</small><b>' + esc(x.ma) + '</b><small>Số điện thoại: ' + esc(me.sdt) + '</small></div>' +
              '<p class="gate-sub">Bấm nút dưới, tải logo trường, mã và số điện thoại đã điền sẵn, bấm <b>Kích hoạt</b> là tải được file đầy đủ mang logo trường mình.</p>' +
              '<button class="btn cta" type="button" data-mo1>Mở ' + esc(ten.replace(/ \(.*\)$/, '')) + ' ngay</button><button class="btn ghost small" type="button" data-back>Chia sẻ tiếp để nhận thêm quà</button></div>';
            body.querySelector('[data-mo1]').onclick = function(){ moQua(x.ma, me.sdt, qv); };
          } else {
            body.innerHTML = '<div class="gt-ok"><span aria-hidden="true">🎉</span><h4>Mầm Xanh Preschool đã ghi nhận quà của anh chị</h4><p class="gate-sub"><b>' + esc(ten) + '</b>. Mầm Xanh Preschool gửi mã kích hoạt qua Zalo số ' + esc(me.sdt) + ' trong ngày. Muốn nhận nhanh, anh chị nhắn Mầm Xanh Preschool nhé.</p>' +
              '<a class="btn cta" href="https://zalo.me/0981810826" target="_blank" rel="noopener">Nhắn Zalo Mầm Xanh Preschool</a><button class="btn ghost small" type="button" data-back>Chia sẻ tiếp để nhận thêm quà</button></div>';
          }
          body.querySelector('[data-back]').onclick = function(){ rpc('os_gt_lay', { p_sdt: me.sdt }).then(function(y){ if (y && y.ok) show(y); }); };
        }, function(){ err.textContent = 'Mất mạng, anh chị thử lại nhé.'; });
      });
    }

    var me = get(KME);
    if (me && me.ma) {
      body.innerHTML = '<p class="gate-sub">Đang tải…</p>';
      rpc('os_gt_lay', { p_sdt: me.sdt }).then(function(r){ if (r && r.ok) { put(KME, { sdt: me.sdt, ma: r.ma }); show(r); } else ask(); }, function(){ body.innerHTML = '<p class="gate-sub">Mất mạng, anh chị thử lại sau nhé.</p>'; });
    } else ask();
  }

  /* 3. Nút nổi trên mọi trang (trừ trang nội bộ) + nút trong trang */
  document.addEventListener('click', function(e){ if (e.target.closest('[data-gt-open]')) { e.preventDefault(); open(); } });
  if (!/quan-ly-ma|cong-tac-vien/.test(location.pathname)) {
    var fab = document.createElement('button');
    fab.type = 'button'; fab.className = 'gt-fab'; fab.setAttribute('data-gt-open', '');
    fab.innerHTML = '<span aria-hidden="true">🎁</span><b>Chia sẻ nhận quà</b>';
    document.body.appendChild(fab);
    /* Trang đã có khung mời chia sẻ: ẩn nút nổi khi khung đang hiện để không che nhau */
    var strips = document.querySelectorAll('.gt-strip');
    if (strips.length && 'IntersectionObserver' in window) {
      var seen = new Set();
      var io = new IntersectionObserver(function(es){ es.forEach(function(x){ x.isIntersecting ? seen.add(x.target) : seen.delete(x.target); }); fab.classList.toggle('off', seen.size > 0); });
      strips.forEach(function(el){ io.observe(el); });
    }
  }

  window.RMGT = { ban: ban, open: open, ctv: ctv };
})();
