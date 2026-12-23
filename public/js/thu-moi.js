/* Công cụ Thư mời phụ huynh: nền vẽ sẵn theo dịp (thu-moi-nen.js), chữ sửa được, tải ảnh hoặc PDF A4 */
(function(){
  var M = window.MAU, P = M.P, $ = function(i){ return document.getElementById(i); }, po = $('poster');
  var KG = 'Kính gửi: Quý phụ huynh bé', KY = 'Ban Giám hiệu';
  var TM = [
    { k: '20-11', ten: 'Ngày Nhà giáo 20/11', ngay: '20/11', tieu: 'Lễ kỷ niệm Ngày Nhà giáo Việt Nam', loi: '{ten} trân trọng kính mời ba mẹ đến dự buổi lễ tri ân thầy cô và xem các con biểu diễn văn nghệ.', gio: '8h30 · Thứ Sáu, 20/11/2026', dd: 'Hội trường {ten}', ghi: '', ket: 'Sự có mặt của ba mẹ là niềm vui lớn của cô và các con.' },
    { k: 'hop-ph', ten: 'Họp phụ huynh', ngay: 'Học kỳ I', tieu: 'Họp phụ huynh học kỳ I', loi: '{ten} trân trọng kính mời ba mẹ đến dự buổi họp phụ huynh để cùng nhà trường trao đổi về sự tiến bộ của con.', gio: '8h00 · Chủ Nhật, 13/12/2026', dd: 'Phòng học lớp ........', ghi: 'Ba mẹ vui lòng đến đúng giờ để buổi họp đầy đủ nội dung', ket: 'Rất mong ba mẹ thu xếp thời gian tham dự.' },
    { k: 'giang-sinh', ten: 'Giáng sinh', ngay: '24/12', tieu: 'Ngày hội Giáng sinh an lành', loi: '{ten} trân trọng kính mời ba mẹ cùng bé đến chung vui trong ngày hội ấm áp, nhiều quà và tiếng cười.', gio: '9h00 · Thứ Năm, 24/12/2026', dd: 'Sân trường {ten}', ghi: 'Trang phục gợi ý: đỏ – xanh – trắng', ket: 'Sự có mặt của ba mẹ là món quà ý nghĩa nhất với con.' },
    { k: 'tet', ten: 'Ngày hội Tết', ngay: 'Trước Tết', tieu: 'Ngày hội Xuân yêu thương', loi: '{ten} trân trọng kính mời ba mẹ cùng bé đến gói bánh chưng, xin chữ, chơi trò chơi dân gian và đón Tết cùng cô và các bạn.', gio: '8h00 · Thứ Bảy, 30/01/2027', dd: 'Sân trường {ten}', ghi: 'Bé mặc áo dài truyền thống', ket: 'Cùng con đón một cái Tết thật đầm ấm!' },
    { k: '8-3', ten: 'Quốc tế Phụ nữ 8/3', ngay: '08/3', tieu: 'Mừng ngày Quốc tế Phụ nữ 8/3', kg: 'Kính gửi: Mẹ của bé', loi: 'Nhân ngày 8/3, {ten} trân trọng kính mời mẹ đến lớp nhận món quà nhỏ và tiết mục văn nghệ các con dành tặng mẹ.', gio: '15h30 · Thứ Hai, 08/03/2027', dd: 'Lớp học của bé', ghi: '', ket: 'Chúc các mẹ luôn xinh đẹp và hạnh phúc!' },
    { k: 'tot-nghiep', ten: 'Lễ tốt nghiệp', ngay: 'Lớp Lá', tieu: 'Lễ tốt nghiệp các bé lớp Lá', loi: '{ten} trân trọng kính mời ba mẹ đến dự lễ tốt nghiệp, cùng con khép lại những năm tháng mầm non thật đáng nhớ.', gio: '8h00 · Thứ Bảy, 29/05/2027', dd: 'Hội trường {ten}', ghi: 'Mời ba mẹ đến trước 15 phút để ổn định chỗ ngồi', ket: 'Hành trang yêu thương để con vững bước vào lớp Một.' },
    { k: '1-6', ten: 'Tết Thiếu nhi 1/6', ngay: '01/6', tieu: 'Ngày hội Tết Thiếu nhi 1/6', loi: '{ten} trân trọng kính mời ba mẹ cùng bé đến chung vui ngày hội với trò chơi, quà tặng và thật nhiều tiếng cười.', gio: '8h00 · Thứ Ba, 01/06/2027', dd: 'Sân trường {ten}', ghi: 'Bé mặc trang phục thoải mái, đi giày thể thao', ket: 'Cùng con tạo nên một ngày thật vui!' },
    { k: 'khai-giang', ten: 'Khai giảng', ngay: '05/9', tieu: 'Lễ khai giảng năm học 2027 – 2028', loi: '{ten} trân trọng kính mời ba mẹ cùng bé đến dự lễ khai giảng, chào đón năm học mới thật nhiều niềm vui.', gio: '7h30 · Chủ Nhật, 05/09/2027', dd: 'Sân trường {ten}', ghi: 'Bé mặc đồng phục của trường', ket: 'Chúc các con một năm học mới vui khỏe, chăm ngoan!' },
    { k: 'trung-thu', ten: 'Trung thu', ngay: 'Rằm tháng 8', tieu: 'Đêm hội Trăng rằm', loi: '{ten} trân trọng kính mời ba mẹ cùng bé đến rước đèn, phá cỗ và xem múa lân trong đêm hội Trung thu.', gio: '16h00 · Thứ Tư, 15/09/2027', dd: 'Sân trường {ten}', ghi: 'Bé mang theo chiếc đèn lồng yêu thích', ket: 'Cùng con đón một mùa trăng thật ấm áp!' }
  ];
  var F = ['tieu', 'kg', 'loi', 'gio', 'dd', 'ghi', 'ket', 'ky'];
  var KS = 'rmonos-thu-moi';
  var S = Object.assign({ k: TM[0].k, sua: {} }, M.get(KS) || {});
  if (!TM.some(function(t){ return t.k === S.k; })) S.k = TM[0].k;
  if (!S.sua || typeof S.sua !== 'object') S.sua = {};
  function save(){ M.put(KS, S); }
  function goc(t, f){ return f === 'kg' ? (t.kg || KG) : f === 'ky' ? KY : t[f]; }
  function val(f){ var t = cur(), s = S.sua[t.k] || {}; return s[f] != null ? s[f] : goc(t, f); }
  function cur(){ return TM.filter(function(t){ return t.k === S.k; })[0]; }
  function ten(){ return P.name || 'Mầm Xanh Preschool'; }
  function fill(s){ return String(s || '').replace(/\{ten\}/g, ten()); }

  M.profileForm($('mau-profile'), ['name', 'logo', 'addr', 'phone']);

  function list(){
    $('tm-list').innerHTML = TM.map(function(t){ return '<button type="button" class="ln-it" data-k="' + t.k + '" aria-pressed="' + (t.k === S.k) + '"><span class="ln-it-t"><b>' + M.esc(t.ten) + '</b><small>' + M.esc(t.ngay) + '</small></span></button>'; }).join('');
  }
  function form(){ F.forEach(function(f){ var el = $('tm-' + f); if (document.activeElement !== el) el.value = fill(val(f)); }); }
  $('tm-list').addEventListener('click', function(e){ var b = e.target.closest('[data-k]'); if (!b) return; S.k = b.dataset.k; save(); list(); form(); draw(); });
  F.forEach(function(f){ $('tm-' + f).addEventListener('input', function(){ var s = S.sua[S.k] = S.sua[S.k] || {}; s[f] = this.value; save(); clearTimeout(tt); tt = setTimeout(draw, 200); }); });
  var tt;
  $('tm-goc').onclick = function(){ delete S.sua[S.k]; save(); form(); draw(); msg('Đã đưa về mẫu gợi ý.'); };

  /* mẫu nền theo dịp */
  if (!S.nen || typeof S.nen !== 'object') S.nen = {};
  function nen(){ var l = TMN.list(S.k), v = S.nen[S.k]; return l.some(function(x){ return x[0] === v; }) ? v : l[0][0]; }
  function nens(){
    $('tm-nen').innerHTML = TMN.list(S.k).map(function(x){ return '<button type="button" data-n="' + x[0] + '" aria-pressed="' + (x[0] === nen()) + '"><span style="background-image:url(' + x[3] + ')"></span>' + M.esc(x[1]) + '</button>'; }).join('');
  }
  $('tm-nen').addEventListener('click', function(e){ var b = e.target.closest('[data-n]'); if (!b) return; S.nen[S.k] = b.dataset.n; save(); nens(); draw(); });
  $('tm-list').addEventListener('click', function(){ nens(); });
  /* chỉnh chữ: kiểu chữ (chung), cỡ chữ và vị trí lưu theo dịp + mẫu nền */
  if (!S.adj || typeof S.adj !== 'object') S.adj = {};
  if (!S.font) S.font = 'tron';
  function ak(){ return S.k + '|' + nen(); }
  function adj(){ return S.adj[ak()] || {}; }
  var chu = CHU.panel($('tm-chu'), { drag: 1,
    get: function(){ return Object.assign({ f: S.font }, adj()); },
    set: function(p){ if (p.f) { S.font = p.f; delete p.f; } S.adj[ak()] = Object.assign({}, adj(), p); save(); draw(); },
    reset: function(){ delete S.adj[ak()]; save(); draw(); msg('Đã đặt lại vị trí và cỡ chữ.'); } });
  $('tm-nen').addEventListener('click', function(){ chu.sync(); });
  $('tm-list').addEventListener('click', function(){ chu.sync(); });
  CHU.drag(po, '.tmn', function(){ return PW; }, function(t, dx, dy){ t.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'; },
    function(dx, dy){ var a = adj(); S.adj[ak()] = Object.assign({}, a, { x: (a.x || 0) + dx, y: Math.max(-600, Math.min(600, (a.y || 0) + dy)) }); save(); draw(); chu.sync(); });
  var PW = 1240, PH = 1754;
  function draw(){
    var x = TMN.render(nen(), { adj: Object.assign({ f: S.font }, adj()), logo: M.logo(), school: ten(), phone: P.phone, addr: P.addr,
      tieu: fill(val('tieu')), kg: fill(val('kg')), loi: fill(val('loi')), gio: fill(val('gio')), dd: fill(val('dd')), ghi: fill(val('ghi')), ket: fill(val('ket')), ky: fill(val('ky')) });
    PW = x.W; PH = x.H;
    po.className = 'poster ln-po tmn-po ' + CHU.cls(S.font); po.style.width = PW + 'px'; po.style.height = PH + 'px'; po.innerHTML = x.html;
    $('mau-tool').classList.toggle('ngang', PW > PH);
    TMN.fit(po); refit();
  }
  M.sign(po);
  var wrap = $('ly-wrap');
  function refit(){ var mob = window.innerWidth <= 900, k = Math.min(1, wrap.clientWidth / PW, mob ? window.innerHeight * .34 / PH : 9); po.style.transform = 'scale(' + k + ')'; po.style.marginLeft = mob ? Math.max(0, (wrap.clientWidth - PW * k) / 2) + 'px' : ''; wrap.style.height = Math.ceil(PH * k) + 'px'; }
  window.addEventListener('resize', refit); if (window.ResizeObserver) new ResizeObserver(refit).observe(wrap);
  M.on(function(){ form(); draw(); gate(); });
  function msg(t){ $('ly-msg').textContent = t; }
  function gate(){ $('mau-tool').classList.toggle('ly-ok', !!(P.name && P.logo)); }
  function file(){ return 'thu-moi-' + S.k; }
  $('b-png').onclick = function(){ if (M.need(msg)) return; M.gate('thu-moi', function(){ msg('Đang tạo ảnh…'); M.png(po, file()).then(function(){ msg('Đã tải ảnh, gửi nhóm Zalo phụ huynh được ngay.'); }, function(){ msg('Chưa tạo được ảnh, anh chị thử lại nhé.'); }); }); };
  $('b-pdf').onclick = function(){ if (M.need(msg)) return; M.gate('thu-moi', function(){ msg('Đang tạo PDF…'); M.pdf(po, file(), PW > PH ? 'landscape' : 'portrait').then(function(){ msg('Đã tải PDF A4, in phát cho phụ huynh được ngay.'); }, function(){ msg('Chưa tạo được PDF, anh chị thử lại nhé.'); }); }); };
  list(); nens(); form(); draw(); gate();
  if (document.fonts) { document.fonts.ready.then(draw); if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function(){ clearTimeout(fz); fz = setTimeout(draw, 60); }); }
  var fz;
})();
