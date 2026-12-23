/* Phiếu nhận xét bé gửi phụ huynh (Mầm Xanh Preschool, gói 99K, mã nhan-xet-be) */
(function(){
  var M = window.MAU, P = M.P, D = window.NXB, e = M.esc, $ = function(i){ return document.getElementById(i); }, po = $('poster');
  var SPK = 'nhan-xet-be', KS = 'rmonos-nhan-xet-be', A = D.AREAS, now = new Date();
  var LV = { 3: 'Tốt', 2: 'Khá', 1: 'Cần cố gắng', 0: 'Chưa chọn' };

  /* Dữ liệu mẫu: mức đa dạng để bản xem trước có đủ Tốt, Khá, Cần cố gắng */
  function sampleR(){
    var R = {};
    D.MAU.forEach(function(n, i){
      var r = {};
      A.forEach(function(a, j){ r[a.k] = ((i * 7 + j * 3) % 11 === 0) ? 1 : ((i + j * 2) % 4 === 0 ? 2 : 3); });
      R[n] = { r: r, note: '', seed: 0, ed: {} };
    });
    R[D.MAU[0]].note = 'Thứ Sáu này lớp mình đi dã ngoại, ba mẹ chuẩn bị cho con mũ và bình nước nhé.';
    A.forEach(function(a){ R[D.MAU[0]].r[a.k] = 3; }); R[D.MAU[0]].r.nn = 2; R[D.MAU[0]].r.an = 1;
    return R;
  }
  var S = M.get(KS);
  if (!S || !S.ds) S = { ky: 'tuan', tuan: Math.min(5, Math.ceil(now.getDate() / 7)), thang: now.getMonth() + 1, lop: 'Lớp Chồi 2', co: 'Nguyễn Thu Hà', ds: D.MAU.slice(), R: sampleR(), cur: 0, code: false, view: 'be' };
  function save(){ M.put(KS, S); }

  M.profileForm($('mau-profile'), ['name', 'logo']);
  M.licenseBox($('lic'), SPK, function(){ draw(); gate(); });

  /* ---------- Tên ---------- */
  function full(n){ return n.replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+/g, ' ').trim(); }
  function goi(n){ var m = n.match(/\(([^)]+)\)/); if (m && m[1].trim()) return m[1].trim(); var w = full(n).split(' '); return w[w.length - 1] || n; }
  function chip(n){
    var g = goi(n);
    var dup = S.ds.filter(function(x){ return goi(x) === g; }).length > 1;
    if (!dup || /\(/.test(n)) return g;
    var w = full(n).split(' '); return w.slice(-2).join(' ');
  }
  function rec(n){ if (!S.R[n]) S.R[n] = { r: {}, note: '', seed: 0, ed: {} }; return S.R[n]; }
  function done(n){ var r = rec(n).r; return A.every(function(a){ return r[a.k]; }); }

  /* ---------- Sinh lời ---------- */
  function pick(arr, i){ var n = arr.length; return arr[((i % n) + n) % n]; }
  function fill(t, n){
    var tuan = S.ky === 'tuan';
    return t.replace(/\{ten\}/g, goi(n)).replace(/\{Ky\}/g, tuan ? 'Tuần này' : 'Tháng này').replace(/\{ky\}/g, tuan ? 'tuần này' : 'tháng này')
      .replace(/\{kq\}/g, tuan ? 'tuần qua' : 'tháng qua').replace(/\{kt\}/g, tuan ? 'tuần' : 'tháng');
  }
  function idx(n){ var i = S.ds.indexOf(n); return i < 0 ? 0 : i; }
  function line(n, j){
    var a = A[j], R = rec(n), L = R.r[a.k];
    if (!L) return null;
    if (R.ed[a.k]) return { c: '', t: R.ed[a.k] };
    var s = pick(D.BANK[a.k][L], idx(n) + j * 2 + R.seed);
    return { c: s[0], t: fill(s[1], n) };
  }
  function mo(n){ return fill(pick(D.MO, idx(n) + rec(n).seed), n); }
  function ket(n){ return fill(pick(D.KET, idx(n) * 2 + rec(n).seed), n); }
  function nha(n){
    var R = rec(n), i = idx(n) + R.seed, ks = [];
    [1, 2].forEach(function(L){ A.forEach(function(a){ if (R.r[a.k] === L && ks.length < 3) ks.push(a.k); }); });
    if (!ks.length) return [fill(pick(D.NHA_TOT, i), n), fill(pick(D.NHA_TOT, i + 1), n)];
    return ks.map(function(k, x){ return fill(pick(D.NHA[k], i + x), n); });
  }
  function kyTxt(up){ var t = (S.ky === 'tuan' ? 'Tuần ' + S.tuan + ' · tháng ' : 'Tháng ') + S.thang + '/' + nam(); return up ? t.toUpperCase() : t; }
  function nam(){ var y = now.getFullYear(), m = now.getMonth() + 1; if (S.thang >= 8 && m < 8) return y - 1; if (S.thang < 8 && m >= 8) return y + 1; return y; }

  /* ---------- Vẽ ---------- */
  function star(c){ return '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="' + c + '"/></svg>'; }
  function badge(L){ var c = { 3: '#3f8f4f', 2: '#2a6aa3', 1: '#e5802f', 0: '#b9c8ca' }[L]; var st = ''; for (var i = 0; i < 3; i++) st += star(i < (L || 0) ? c : '#d6e2e3'); return '<span class="nx-lv l' + L + '">' + (L === 1 ? star(c) : st) + LV[L] + '</span>'; }
  var ART = '<svg viewBox="0 0 170 150"><circle cx="112" cy="54" r="34" fill="#ffc96b"/><g stroke="#ffc96b" stroke-width="7" stroke-linecap="round"><path d="M112 6v8M112 94v8M64 54h8M152 54h8M78 20l6 6M140 82l6 6M146 20l-6 6"/></g><circle cx="102" cy="50" r="3.5" fill="#7a4a2e"/><circle cx="122" cy="50" r="3.5" fill="#7a4a2e"/><path d="M102 63q10 9 20 0" stroke="#7a4a2e" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="96" cy="60" r="4" fill="#f6a96b" opacity=".6"/><circle cx="128" cy="60" r="4" fill="#f6a96b" opacity=".6"/><path d="M14 128a22 22 0 0 1 30-26 28 28 0 0 1 52 8 18 18 0 0 1 4 36H22a16 16 0 0 1-8-18z" fill="#e4f4f6"/><path d="M14 128a22 22 0 0 1 30-26 28 28 0 0 1 52 8 18 18 0 0 1 4 36H22a16 16 0 0 1-8-18z" fill="none" stroke="#4ab1bb" stroke-width="3"/></svg>';

  function head(sub, title, small){
    return '<div class="nx-hd"><div class="nx-logo">' + M.logo() + '</div><div class="nx-tt"><p class="nx-ey">' + e(sub) + '</p><h3>' + (small ? '<small>' + e(small) + '</small>' : '') + e(title) + '</h3><span>' + e(S.lop || 'Lớp') + ' · ' + e(P.name || 'Mầm Xanh Preschool') + '</span></div><div class="nx-art">' + ART + '</div></div>';
  }
  function foot(){ return '<div class="ps-foot"><span>' + M.brand('left') + ' · 5 lĩnh vực phát triển' + '</span></div>'; }
  function wm(){ return M.owns(SPK) ? '' : '<div class="wm no-print"><span>BẢN XEM THỬ</span></div>'; }

  function phieu(n){
    var R = rec(n), good = [], up = [];
    A.forEach(function(a){ if (R.r[a.k] === 3) good.push(a.ten); if (R.r[a.k] === 1) up.push(a.ten); });
    var hl = '';
    if (good.length) hl += '<div><b>Điểm sáng của con:</b>' + (good.length === A.length ? '<span class="g">' + star('#3f8f4f') + 'Tốt cả 8 mặt</span>' : good.map(function(x){ return '<span class="g">' + star('#3f8f4f') + e(x) + '</span>'; }).join('')) + '</div>';
    if (up.length) hl += '<div><b>Cùng con cố gắng:</b>' + up.map(function(x){ return '<span class="o">' + e(x) + '</span>'; }).join('') + '</div>';
    var cards = A.map(function(a, j){
      var l = line(n, j), L = R.r[a.k] || 0;
      return '<div class="nx-c" style="--c:' + a.c + ';--s:' + a.s + '"><div class="nx-ch"><i>' + a.ic + '</i><b>' + e(a.ten) + '</b>' + badge(L) + '</div>' +
        (l ? '<p contenteditable="true" data-k="' + a.k + '">' + e(l.t) + '</p>' + (S.code && l.c ? '<small>Yêu cầu cần đạt ' + e(l.c) + '</small>' : '') : '<p class="nx-empty">Cô bấm chọn mức để có lời nhận xét.</p>') + '</div>';
    }).join('');
    return wm() + head('Phiếu nhận xét ' + kyTxt(true), full(n), 'Bé') +
      '<p class="nx-mo">' + e(mo(n)) + '</p>' + (hl ? '<div class="nx-hl">' + hl + '</div>' : '') +
      '<div class="nx-grid">' + cards + '</div>' +
      '<div class="nx-nha"><b>' + star('#e5802f') + 'Ba mẹ đồng hành cùng con ở nhà</b><ul>' + nha(n).map(function(x){ return '<li>' + e(x) + '</li>'; }).join('') + '</ul></div>' +
      (R.note ? '<div class="nx-note"><b>Cô nhắn riêng</b><p>' + e(R.note) + '</p></div>' : '') +
      '<div class="nx-ket"><p>' + e(ket(n)) + '</p><div class="nx-sig"><span>Giáo viên chủ nhiệm</span><b>' + e(S.co ? 'Cô ' + S.co : 'Cô giáo') + '</b></div></div>' + foot();
  }
  function tong(){
    var n = S.ds.length, cnt = A.map(function(){ return { 3: 0, 2: 0, 1: 0 }; });
    var rows = S.ds.map(function(k, i){
      var R = rec(k);
      return '<tr><td>' + (i + 1) + '</td><td class="n">' + e(full(k)) + '</td>' + A.map(function(a, j){ var L = R.r[a.k] || 0; if (L) cnt[j][L]++; return '<td><span class="nx-d l' + L + '">' + ({ 3: 'T', 2: 'K', 1: 'C', 0: '·' })[L] + '</span></td>'; }).join('') + '<td class="g">' + e(R.note || '') + '</td></tr>';
    }).join('');
    var tf = Math.max(13, Math.min(26, Math.floor(1240 / Math.max(n, 1) / 2.1)));
    return wm() + head('Tổng hợp nhận xét ' + kyTxt(true), 'Bảng theo dõi cả lớp', '') +
      '<div class="nx-lg"><span><span class="nx-d l3">T</span> Tốt</span><span><span class="nx-d l2">K</span> Khá</span><span><span class="nx-d l1">C</span> Cần cố gắng</span><span>· Đã nhận xét ' + S.ds.filter(done).length + '/' + n + ' bé</span></div>' +
      '<table class="nx-tb" style="--tf:' + tf + 'px"><colgroup><col style="width:50px"><col>' + A.map(function(){ return '<col style="width:74px">'; }).join('') + '<col style="width:190px"></colgroup><thead><tr><th>TT</th><th>Họ và tên</th>' + A.map(function(a){ return '<th>' + a.ic + e(a.ten.replace('Tình cảm – xã hội', 'TC–XH')) + '</th>'; }).join('') + '<th>Cô ghi chú</th></tr></thead><tbody>' + rows + '</tbody>' +
      '<tfoot><tr><td colspan="2">Số bé <b class="t3">Tốt</b> <b class="t2">Khá</b> <b class="t1">Cần cố gắng</b></td>' + cnt.map(function(c){ return '<td><b class="t3">' + c[3] + '</b><b class="t2">' + c[2] + '</b><b class="t1">' + c[1] + '</b></td>'; }).join('') + '<td></td></tr></tfoot></table>' +
      '<div style="margin-top:auto"></div>' + foot();
  }
  function shrink(){
    var f = 25; po.style.setProperty('--f', f + 'px');
    function over(){ var ft = po.querySelector('.ps-foot'); return ft && ft.offsetTop + ft.offsetHeight > po.clientHeight - 20; }
    while (over() && f > 16) { f -= 1; po.style.setProperty('--f', f + 'px'); }
  }
  function cur(){ return S.ds[S.cur]; }
  function draw(view, n){
    view = view || S.view; n = n || cur();
    if (!n) { po.innerHTML = wm() + head('Phiếu nhận xét', 'Dán danh sách lớp để bắt đầu', '') + foot(); return; }
    po.innerHTML = view === 'lop' ? tong() : phieu(n);
    shrink();
  }

  /* ---------- Bảng điều khiển ---------- */
  function pressed(el, v){ [].forEach.call(el.querySelectorAll('button'), function(b){ b.setAttribute('aria-pressed', b.dataset.v === String(v)); }); }
  function side(){
    var n = cur(), R = n ? rec(n) : null, k = S.ds.filter(done).length;
    $('nx-ds-n').textContent = S.ds.length + ' bé';
    $('nx-prog').textContent = 'Đã nhận xét ' + k + '/' + S.ds.length;
    $('nx-bar').style.width = (S.ds.length ? k / S.ds.length * 100 : 0) + '%';
    $('nx-kids').innerHTML = S.ds.map(function(x, i){ return '<li><button type="button" data-i="' + i + '" title="' + e(full(x)) + '" class="' + (done(x) ? 'ok' : '') + '" aria-current="' + (i === S.cur) + '">' + e(chip(x)) + '</button></li>'; }).join('');
    $('nx-name').textContent = n ? full(n) + (goi(n) !== full(n).split(' ').pop() ? ' (' + goi(n) + ')' : '') : 'Chưa có bé';
    $('nx-rates').innerHTML = A.map(function(a){
      var L = R ? R.r[a.k] : 0;
      return '<div class="nx-r" data-k="' + a.k + '"><span class="nx-r-l">' + a.ic + e(a.ten) + '</span><span class="nx-seg">' + [3, 2, 1].map(function(v){ return '<button type="button" data-v="' + v + '" aria-pressed="' + (L === v) + '">' + (v === 1 ? 'Cố gắng' : LV[v]) + '</button>'; }).join('') + '</span></div>';
    }).join('');
    $('nx-note').value = R ? R.note : '';
    $('nx-ky').querySelectorAll('button').forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.v === S.ky); });
    $('nx-tuan').hidden = S.ky !== 'tuan';
  }
  function all(){ save(); side(); draw(); }

  $('nx-ds').value = S.ds.join('\n');
  $('nx-lop').value = S.lop; $('nx-co').value = S.co; $('nx-tuan').value = S.tuan; $('nx-thang').value = S.thang; $('nx-code').checked = !!S.code;
  $('nx-lop').oninput = function(){ S.lop = this.value.trim(); save(); draw(); };
  $('nx-co').oninput = function(){ S.co = this.value.trim(); save(); draw(); };
  $('nx-tuan').onchange = function(){ S.tuan = +this.value; all(); };
  $('nx-thang').onchange = function(){ S.thang = +this.value; all(); };
  $('nx-code').onchange = function(){ S.code = this.checked; all(); };
  $('nx-ky').addEventListener('click', function(ev){ var b = ev.target.closest('button'); if (!b) return; S.ky = b.dataset.v; all(); });
  $('nx-view').addEventListener('click', function(ev){ var b = ev.target.closest('button'); if (!b) return; S.view = b.dataset.v; pressed($('nx-view'), S.view); save(); draw(); });
  pressed($('nx-view'), S.view);
  $('nx-ds-ok').onclick = function(){
    var seen = {}, ds = $('nx-ds').value.split(/\n/).map(function(x){ return x.replace(/^\s*\d+[.)\-\s]+/, '').replace(/\s+/g, ' ').trim(); }).filter(function(x){ if (!x || seen[x]) return false; seen[x] = 1; return true; });
    if (!ds.length) { msg('Cô dán danh sách tên, mỗi dòng 1 bé nhé.'); return; }
    S.ds = ds; S.cur = Math.min(S.cur, ds.length - 1); $('nx-ds').value = ds.join('\n'); $('nx-ds-box').open = false;
    all(); msg('Đã cập nhật ' + ds.length + ' bé.');
  };
  $('nx-kids').addEventListener('click', function(ev){ var b = ev.target.closest('[data-i]'); if (!b) return; S.cur = +b.dataset.i; S.view = 'be'; pressed($('nx-view'), 'be'); all(); });
  function go(d){ if (!S.ds.length) return; S.cur = (S.cur + d + S.ds.length) % S.ds.length; S.view = 'be'; pressed($('nx-view'), 'be'); all(); }
  $('nx-prev').onclick = function(){ go(-1); };
  $('nx-next').onclick = function(){ go(1); };
  $('nx-go').onclick = function(){
    var i = S.ds.findIndex(function(x, j){ return j > S.cur && !done(x); });
    if (i < 0) i = S.ds.findIndex(function(x){ return !done(x); });
    if (i < 0) { go(1); msg('Cô đã nhận xét đủ cả lớp. Bấm PDF cả lớp để lưu nhé.'); return; }
    S.cur = i; S.view = 'be'; pressed($('nx-view'), 'be'); all();
  };
  $('nx-rates').addEventListener('click', function(ev){
    var b = ev.target.closest('button'), r = ev.target.closest('.nx-r'); if (!b || !r || !cur()) return;
    var R = rec(cur()); R.r[r.dataset.k] = +b.dataset.v; delete R.ed[r.dataset.k]; all();
  });
  $('nx-all3').onclick = function(){ if (!cur()) return; var R = rec(cur()); A.forEach(function(a){ R.r[a.k] = 3; }); R.ed = {}; all(); };
  $('nx-reroll').onclick = function(){ if (!cur()) return; var R = rec(cur()); R.seed = (R.seed || 0) + 1; R.ed = {}; all(); msg('Đã đổi sang bộ câu khác.'); };
  $('nx-note').oninput = function(){ if (!cur()) return; rec(cur()).note = this.value.trim(); save(); draw(); };
  po.addEventListener('input', function(ev){ var k = ev.target.dataset && ev.target.dataset.k; if (!k || !cur()) return; rec(cur()).ed[k] = ev.target.innerText.trim(); save(); });
  po.addEventListener('keydown', function(ev){ if (ev.key === 'Enter' && ev.target.dataset && ev.target.dataset.k) ev.preventDefault(); });
  po.addEventListener('focusout', function(){ shrink(); });

  /* ---------- Xuất ---------- */
  M.on(function(){ draw(); gate(); });
  M.fit(po, $('ly-wrap'), 1240, 1754);
  function msg(t){ $('ly-msg').textContent = t; }
  function gate(){ $('mau-tool').classList.toggle('ly-ok', !!(P.name && P.logo && M.owns(SPK))); }
  function paid(){ if (M.owns(SPK)) return true; msg('Đây là bản xem thử. Cô mua gói Phiếu nhận xét bé 99.000đ và nhập mã để tải phiếu mang logo trường.'); $('lic').scrollIntoView({ behavior: 'smooth', block: 'center' }); return false; }
  function txt(n){
    var R = rec(n), out = ['PHIẾU NHẬN XÉT ' + kyTxt(true), 'Bé ' + full(n) + ' · ' + (S.lop || 'Lớp') + ' · ' + (P.name || ''), '', mo(n), ''];
    A.forEach(function(a, j){ var l = line(n, j); if (l) out.push('▸ ' + a.ten + ' (' + LV[R.r[a.k]] + '): ' + l.t); });
    out.push('', 'Ba mẹ đồng hành cùng con ở nhà:'); nha(n).forEach(function(x){ out.push('• ' + x); });
    if (R.note) out.push('', 'Cô nhắn riêng: ' + R.note);
    out.push('', ket(n), (S.co ? 'Cô ' + S.co : 'Cô giáo chủ nhiệm'));
    return out.join('\n');
  }
  function copy(t){
    function old(){ var a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); var ok = false; try { ok = document.execCommand('copy'); } catch(x){} a.remove(); return ok; }
    try { return navigator.clipboard.writeText(t).then(function(){ return true; }, old); } catch(x){ return Promise.resolve(old()); }
  }
  function file(n){ return 'nhan-xet-' + M.slug(full(n)) + '-' + M.slug(kyTxt()); }
  $('b-copy').onclick = function(){
    if (!cur()) return; if (!paid()) return;
    if (!done(cur())) { msg('Bé này còn mục chưa chọn mức. Cô chọn đủ 8 mục nhé.'); return; }
    copy(txt(cur())).then(function(ok){ msg(ok === false ? 'Máy chưa cho chép, cô thử lại nhé.' : 'Đã chép lời nhận xét của ' + goi(cur()) + '. Mở Zalo nhóm lớp hoặc tin nhắn ba mẹ và dán.'); });
  };
  $('b-png').onclick = function(){
    if (!cur() || !paid() || M.need(msg)) return;
    if (S.view === 'be' && !done(cur())) { msg('Bé này còn mục chưa chọn mức. Cô chọn đủ 8 mục nhé.'); return; }
    msg('Đang tạo ảnh…');
    M.png(po, S.view === 'lop' ? 'tong-hop-nhan-xet-' + M.slug(kyTxt()) : file(cur())).then(function(){ shrink(); msg(S.view === 'lop' ? 'Đã tải bảng tổng hợp.' : 'Đã tải phiếu của ' + goi(cur()) + '. Gửi ba mẹ qua Zalo nhé.'); }, function(){ msg('Chưa tạo được ảnh, cô thử lại nhé.'); });
  };
  $('b-pdf').onclick = function(){
    if (!S.ds.length || !paid() || M.need(msg)) return;
    var ds = S.ds.filter(done);
    if (!ds.length) { msg('Chưa có bé nào được chọn đủ 8 mục.'); return; }
    msg('Đang tạo PDF ' + (ds.length + 1) + ' trang…');
    var pages = [function(){ draw('lop'); }].concat(ds.map(function(n){ return function(){ draw('be', n); }; }));
    M.pdf(po, 'nhan-xet-ca-lop-' + M.slug(kyTxt()), 'portrait', pages).then(function(){ draw(); msg('Đã tải PDF: 1 trang tổng hợp và ' + ds.length + ' phiếu của bé.' + (ds.length < S.ds.length ? ' Còn ' + (S.ds.length - ds.length) + ' bé chưa đủ mục nên chưa có trong file.' : '')); }, function(){ draw(); msg('Chưa tạo được PDF, cô thử lại nhé.'); });
  };
  side(); draw(); gate();
})();
