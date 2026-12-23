/* Lịch nghỉ lễ năm học 2026 – 2027 và thông báo nghỉ lễ mang logo trường
   Thông báo từng dịp: mỗi dịp 3 mẫu a Khối màu · b Tối giản · c Poster, bố cục riêng cho từng dịp (NTL bên dưới).
   Lịch cả năm học: giữ 3 mẫu băng rôn · khung viền · thiệp màu (hoạ tiết trong lich-nghi-le-art.js) */
(function(){
  var M = window.MAU, P = M.P, A = window.LNART, $ = function(i){ return document.getElementById(i); }, po = $('poster');
  /* tt: 1 = chính thức (đã có văn bản), 0 = dự kiến theo luật, chờ thông báo */
  var LE = [
    { k: 'van-hoa', ten: 'Ngày Văn hóa Việt Nam', ngan: 'Văn hóa VN', tu: '2026-11-24', den: '2026-11-24', tt: 1, ghi: 'Ngày lễ mới từ năm 2026, nghỉ 1 ngày, không hoán đổi ngày làm việc.',
      loi: 'Nhân Ngày Văn hóa Việt Nam, ba mẹ cùng con đọc một câu chuyện cổ tích, hát một bài dân ca hay chơi một trò chơi dân gian nhé.' },
    { k: 'duong-lich', ten: 'Tết Dương lịch 2027', ngan: 'Tết Dương lịch', tu: '2027-01-01', den: '2027-01-03', tt: 1, ghi: 'Nghỉ lễ 1 ngày 1/1 (thứ Sáu) nối với 2 ngày cuối tuần.',
      loi: 'Trong những ngày nghỉ, ba mẹ giúp con giữ nếp ăn ngủ đúng giờ, giữ ấm cơ thể và vui chơi an toàn. Chúc gia đình một năm mới bình an, hạnh phúc.' },
    { k: 'tet', ten: 'Tết Nguyên đán Đinh Mùi 2027', ngan: 'Tết Nguyên đán', tu: '2027-02-04', den: '2027-02-10', tt: 1, ghi: 'Từ 28 tháng Chạp đến hết mùng 5 tháng Giêng, 7 ngày liên tục.',
      loi: 'Ba mẹ giúp con giữ nếp sinh hoạt, ăn chín uống sôi, hạn chế bánh kẹo, nước ngọt và giữ an toàn khi đi chơi Tết. Kính chúc gia đình năm mới an khang, thịnh vượng, các con mạnh khỏe, chăm ngoan.' },
    { k: 'gio-to', ten: 'Giỗ Tổ Hùng Vương', ngan: 'Giỗ Tổ', tu: '2027-04-16', den: '2027-04-18', tt: 0, ghi: '10/3 âm lịch rơi vào thứ Sáu 16/4, nối với 2 ngày cuối tuần.',
      loi: 'Ba mẹ có thể kể cho con nghe sự tích Con Rồng cháu Tiên và cùng con tìm hiểu về các Vua Hùng nhé.' },
    { k: '30-4', ten: 'Ngày Chiến thắng 30/4 và Quốc tế Lao động 1/5', ngan: '30/4 – 1/5', tu: '2027-04-30', den: '2027-05-03', tt: 0, ghi: '1/5 trùng thứ Bảy nên nghỉ bù thứ Hai 3/5.',
      loi: 'Trong những ngày nghỉ, ba mẹ giúp con giữ nếp ăn ngủ, uống đủ nước, tránh nắng nóng và vui chơi an toàn, nhất là khi đi du lịch, tắm biển.' },
    { k: '2-9', ten: 'Quốc khánh 2/9/2027', ngan: 'Quốc khánh', tu: '2027-09-02', den: '2027-09-05', tt: 1, ghi: 'Nghỉ 2/9 và 3/9, nối với 2 ngày cuối tuần.',
      loi: 'Ba mẹ cùng con treo cờ, xem diễu hành và kể cho con nghe về ngày Tết Độc lập nhé.' }
  ];
  /* Ba mẫu thiết kế dùng chung, đổi hoạ tiết và bảng màu theo dịp */
  var MAU = [['d', 'Màu nước'], ['e', 'Lịch đánh dấu'], ['a', 'Khối màu'], ['b', 'Tối giản'], ['c', 'Poster']], MAUN = [['a', 'Băng rôn'], ['b', 'Khung viền'], ['c', 'Thiệp màu']];
  var TH = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  function d(s){ var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function iso(x){ return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2); }
  function dm(x){ return ('0' + x.getDate()).slice(-2) + '/' + ('0' + (x.getMonth() + 1)).slice(-2); }
  function dmy(x){ return dm(x) + '/' + x.getFullYear(); }
  function full(x){ return TH[x.getDay()].replace('Thứ', 'thứ') + ', ngày ' + dmy(x); }
  function soNgay(a, b){ return Math.round((b - a) / 864e5) + 1; }
  function quayLai(den, t7){ var x = new Date(den); do { x.setDate(x.getDate() + 1); } while (x.getDay() === 0 || (!t7 && x.getDay() === 6)); return x; }

  var KS = 'rmonos-lich-nghi';
  var today = iso(new Date()), first = LE.filter(function(l){ return l.den >= today; })[0] || LE[0];
  var S = Object.assign({ mode: 'tb', k: first.k, t7: false, sua: {}, mau: {} }, M.get(KS) || {});
  if (!S.mau || typeof S.mau !== 'object') S.mau = {};
  if (!LE.some(function(l){ return l.k === S.k; })) S.k = first.k;
  function save(){ M.put(KS, S); }
  function cur(){ var l = LE.filter(function(x){ return x.k === S.k; })[0], s = S.sua[l.k] || {}; return { l: l, tu: s.tu || l.tu, den: s.den || l.den, loi: s.loi != null ? s.loi : l.loi }; }
  function key(){ return S.mode === 'nam' ? 'nam' : S.k; }
  /* Mẫu màu nước theo bộ nền của từng dịp: d/e = nền 1 (thư/lịch), L2/C2… = các nền sau */
  function nens(){ return (window.WCP && WCP.list && WCP.list(S.k)) || null; }
  function mlist(){
    var ns = nens();
    if (!ns) return MAU;
    var out = [];
    ns.forEach(function(n, i){ out.push([i ? 'L' + (i + 1) : 'd', 'Thư ' + n], [i ? 'C' + (i + 1) : 'e', 'Lịch ' + n]); });
    return out.concat(MAU.slice(2));
  }
  function vOf(m){ return /^[LC]\d+$/.test(m) ? +m.slice(1) : 1; }
  function mau(){ var m = S.mau[key()]; if (S.mode === 'nam') return /^[abc]$/.test(m) ? m : 'a'; return mlist().some(function(x){ return x[0] === m; }) ? m : 'd'; }

  M.profileForm($('mau-profile'), ['name', 'logo', 'addr', 'phone']);

  /* Danh sách các dịp nghỉ */
  function list(){
    $('ln-list').innerHTML = LE.map(function(l){
      var a = d(l.tu), b = d(l.den), n = soNgay(a, b), qua = l.den < today;
      return '<button type="button" class="ln-it' + (qua ? ' qua' : '') + '" data-k="' + l.k + '" aria-pressed="' + (S.mode === 'tb' && l.k === S.k) + '">' +
        '<i>' + A.icon(l.k) + '</i><span class="ln-it-t"><b>' + M.esc(l.ngan) + '</b><span>' + (n > 1 ? a.getDate() + '/' + (a.getMonth() + 1) + ' – ' + dmy(b) : dmy(a)) + '</span><small>' + n + ' ngày · ' + (l.tt ? 'chính thức' : 'dự kiến') + '</small></span></button>';
    }).join('');
  }
  $('ln-list').addEventListener('click', function(e){ var b = e.target.closest('[data-k]'); if (!b) return; S.k = b.dataset.k; S.mode = 'tb'; save(); sync(); });
  $('ln-mode').addEventListener('click', function(e){ var b = e.target.closest('[data-m]'); if (!b) return; S.mode = b.dataset.m; save(); sync(); });
  $('ln-mau').addEventListener('click', function(e){ var b = e.target.closest('[data-mau]'); if (!b) return; S.mau[key()] = b.dataset.mau; save(); draw(); try { b.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' }); } catch (x) {} });
  $('ln-tu').addEventListener('change', function(){ edit('tu', this.value); });
  $('ln-den').addEventListener('change', function(){ edit('den', this.value); });
  $('ln-loi').addEventListener('input', function(){ edit('loi', this.value, true); });
  $('ln-t7').addEventListener('change', function(){ S.t7 = this.checked; save(); draw(); });
  $('ln-trang').addEventListener('change', function(){ S.trang = this.checked; save(); draw(); });
  $('ln-goc').onclick = function(){ delete S.sua[S.k]; save(); sync(); msg('Đã đưa về lịch chung.'); };
  function edit(f, v, soft){ var s = S.sua[S.k] = S.sua[S.k] || {}; s[f] = v; if (f === 'tu' && s.den && s.den < v) s.den = v; save(); if (!soft) sync(); else draw(); }

  function sync(){
    var c = cur();
    [].forEach.call($('ln-mode').children, function(x){ x.setAttribute('aria-pressed', x.dataset.m === S.mode); });
    $('ln-edit').hidden = S.mode !== 'tb';
    $('ln-tu').value = c.tu; $('ln-den').value = c.den; $('ln-den').min = c.tu;
    if (document.activeElement !== $('ln-loi')) $('ln-loi').value = c.loi;
    $('ln-t7').checked = S.t7; $('ln-trang').checked = !!S.trang;
    $('ln-note').textContent = c.l.ghi + (c.l.tt ? '' : ' Lịch dự kiến theo Bộ luật Lao động, anh chị kiểm tra lại khi có thông báo chính thức.');
    list(); draw();
  }

  /* ---------- Nội dung dùng chung cho các mẫu ---------- */
  var e = M.esc;
  function ten(){ return e(P.name || 'Mầm Xanh Preschool'); }
  function vars(k){ var t = A.TH[k]; return '--m:' + t.m + ';--d:' + t.d + ';--g:' + t.g + ';--s:' + t.s + ';--s2:' + t.s2 + ';--a:' + t.a + ';--ink:' + t.ink; }
  function school(cls){ return '<div class="ln-sc ' + (cls || '') + '"><p class="ln-sch">' + ten() + '</p>' + (P.addr ? '<p class="ln-addr">' + e(P.addr) + '</p>' : '') + '</div>'; }
  function logoBox(cls){ return '<div class="ln-logo ' + (cls || '') + '">' + M.logo() + '</div>'; }
  function orn(){ return '<span class="ln-orn"><i></i><b></b><i></i></span>'; }
  function title(m, h, sub){ return '<div class="ln-ttl t-' + m + '">' + (m === 'a' ? '<h2 class="ln-h"><span class="ln-flank"></span>' + h + '<span class="ln-flank"></span></h2>' : m === 'b' ? '<h2 class="ln-h">' + h + '</h2>' + orn() : '<h2 class="ln-h"><span>' + h + '</span></h2>') + '<p class="ln-sub">' + sub + '</p></div>'; }
  function sign(){ return '<div class="ln-sign"><div><b>BAN GIÁM HIỆU</b><span>' + ten() + '</span></div></div>'; }
  function foot(cls){ return '<div class="ln-foot ' + (cls || '') + '">' + '<span>' + M.brand('left') + '' + (P.phone ? ' · Hotline: <b>' + e(P.phone) + '</b>' : '') + '</span>' + M.brand('right') + '</div>'; }
  function layer(cls, html){ return '<div class="ln-l ' + cls + '">' + html + '</div>'; }
  function tagline(k){ var t = { 'van-hoa': 'Ngày Văn hóa Việt Nam', 'duong-lich': 'Chào năm mới 2027', tet: 'Xuân Đinh Mùi 2027', 'gio-to': 'Giỗ Tổ Hùng Vương', '30-4': 'Mừng 30/4 và 1/5', '2-9': 'Mừng Quốc khánh 2/9', nam: 'Năm học 2026 – 2027' }; return t[k]; }

  /* Khung trang theo mẫu: a băng rôn, b khung viền, c thiệp màu */
  function shell(k, m, inner){
    if (m === 'a') return layer('la-ban', A.ban(k)) + (k === 'duong-lich' ? '<div class="la-yr"><small>Chào năm mới</small>2027</div>' : '<div class="la-tag"><span>' + tagline(k) + '</span></div>') +
      logoBox('la-badge') + '<div class="ln-fit la-fit">' + school('ct') + inner + '</div>' + foot('la-foot') + layer('la-strip', A.strip(k));
    if (m === 'b') return layer('lb-frame', A.frame(k)) + '<div class="ln-fit lb-fit"><div class="lb-head">' + logoBox('lb-logo') + school('ct') + '</div>' + inner + '</div>' + foot('lb-foot');
    return layer('lc-bg', A.bg(k)) + '<div class="lc-tag"><span>' + tagline(k) + '</span></div><div class="lc-card"></div>' + logoBox('lc-badge') +
      '<div class="ln-fit lc-fit">' + school('ct') + inner + '</div>' + foot('lc-foot') + layer('lc-spill', A.spill(k));
  }

  /* Ô thời gian nghỉ / đi học lại */
  function boxes(m, a, b, r, n){
    var rng = n > 1 ? dm(a) + (a.getFullYear() !== b.getFullYear() ? '/' + a.getFullYear() : '') + ' – ' + dmy(b) : dmy(a);
    var txt = n > 1 ? 'Từ ' + full(a) + '<br>đến hết ' + full(b) : full(a).replace(/^t/, 'T');
    var day = '<em class="ln-n">' + n + ' ngày</em>';
    return '<div class="ln-box x-' + m + '"><div class="ln-off"><div class="ln-lab"><small>Thời gian nghỉ</small>' + (m === 'a' ? day : '') + '</div><strong>' + rng + '</strong><p>' + txt + '</p>' + (m !== 'a' ? day : '') + '</div>' +
      '<div class="ln-back"><small>Trẻ đi học trở lại</small><strong>' + dmy(r) + '</strong><p>' + TH[r.getDay()] + '</p></div></div>';
  }

  /* ================= THÔNG BÁO TỪNG DỊP · 6 dịp × 3 mẫu = 18 bố cục riêng =================
     Mỗi dịp một cách dàn chữ khác nhau; dùng chung các khối: đầu trang, khối ngày nghỉ, lời văn, chữ ký. */
  function bx(cls, pos, html){ return '<div class="' + cls + '" style="' + pos + '">' + (html || '') + '</div>'; }
  function ntData(c, st, noN){
    var cell = function(cl, lab, big, p){ return '<div class="nd-c ' + cl + '"><small>' + lab + '</small>' + big + (p ? '<p>' + p + '</p>' : '') + '</div>'; };
    var nC = noN ? '' : cell('nd-n', 'Số ngày nghỉ', '<b>' + c.n + '<i>ngày</i></b>');
    var back = cell('nd-k', 'Trẻ đi học trở lại', '<strong class="nw">' + dmy(c.r) + '</strong>', TH[c.r.getDay()]);
    if (st === 'stack') return '<div class="nd nd-stack">' + nC + (c.n > 1 ? cell('nd-r', 'Nghỉ từ', '<strong class="nw">' + dmy(c.a) + '</strong>', TH[c.a.getDay()]) + cell('nd-r', 'Đến hết', '<strong class="nw">' + dmy(c.b) + '</strong>', TH[c.b.getDay()]) : cell('nd-r', 'Ngày nghỉ', '<strong class="nw">' + dmy(c.a) + '</strong>', TH[c.a.getDay()])) + back + '</div>';
    return '<div class="nd nd-' + st + (noN ? ' nd-non' : '') + '">' + nC + cell('nd-r', 'Thời gian nghỉ', '<strong class="nw">' + c.rng + '</strong>', c.txt) + back + '</div>';
  }
  function ntBody(c){ return '<div class="nb"><p><b>Kính gửi:</b> Quý phụ huynh,</p><p>' + ten() + ' trân trọng thông báo lịch nghỉ ' + e(c.l.ten) + ' như sau:</p></div>'; }
  function ntLoi(c, q){ return c.loi ? '<p class="nl' + (q ? ' q' : '') + '">' + e(c.loi).replace(/\n/g, '<br>') + '</p>' : ''; }
  function ntEnd(){ return '<p class="nc">Mọi thắc mắc, ba mẹ vui lòng liên hệ giáo viên chủ nhiệm hoặc văn phòng nhà trường. Trân trọng!</p>'; }
  function ntSign(cl){ return '<div class="ns ' + (cl || '') + '"><small>Ban giám hiệu</small><b>' + ten() + '</b></div>'; }
  function ntHead(cl){ return '<div class="nh ' + (cl || '') + '"><span class="nh-lg">' + M.logo() + '</span><span class="nh-t"><b>' + ten() + '</b>' + (P.addr ? '<small>' + e(P.addr) + '</small>' : '') + '</span></div>'; }
  function ntFoot(cl, pos){ return bx('nf ' + (cl || ''), pos, '<span>' + M.brand('left') + '' + (P.phone ? ' · Hotline <b>' + e(P.phone) + '</b>' : '') + '</span>' + M.brand('right') + ''); }
  function fit(pos, html, f){ return '<div class="nt-fit" data-f="' + (f || 30) + '" style="' + pos + '">' + html + '</div>'; }
  function eb(t, cl){ return '<p class="eb ' + (cl || '') + '">' + t + '</p>'; }
  function art(k, nm, o, pos){ return bx('na', pos, A.art(k, nm, o)); }
  /* Thân văn bản chuẩn: kính gửi → khối ngày → lời nhắn → kết → chữ ký */
  function flow(c, st, o){ o = o || {}; return (o.pre || '') + ntBody(c) + ntData(c, st, o.noN) + ntLoi(c, o.q) + ntEnd() + (o.noSign ? '' : ntSign(o.sc)); }
  var FULL = 'left:96px;right:96px;';

  var NTL = {
    'van-hoa': {
      /* Khối màu đặt ở chân trang, trống đồng + sen nhô lên khỏi khối */
      a: function(c){ return bx('blk', 'left:0;top:1196px;width:1240px;height:558px;background:var(--m)') +
        bx('', 'left:96px;top:88px', ntHead()) + bx('', 'left:96px;top:282px', eb('Thông báo nghỉ lễ')) +
        bx('ti sh', 'left:96px;top:322px;width:1048px;font-size:108px', 'Ngày Văn hóa<br>Việt Nam') +
        bx('sb', 'left:96px;top:556px', 'Ngày lễ mới, được nghỉ từ năm 2026') +
        fit(FULL + 'top:632px;height:530px', flow(c, 'cols', { noSign: 1 })) +
        art('van-hoa', 'lotus', { dk: 1 }, 'left:690px;top:1130px;width:520px;height:520px') +
        bx('', 'left:96px;top:1286px', ntSign('dk')) + ntFoot('dk', 'left:96px;width:560px;bottom:64px;flex-direction:column;gap:6px;border:0'); },
      /* Thư tối giản: thanh dọc mảnh, nón lá nhỏ góc phải, tiêu đề 2 tông */
      b: function(c){ return bx('blk', 'left:0;top:0;width:16px;height:1754px;background:var(--m)') +
        bx('', 'left:120px;top:96px', ntHead()) + art('van-hoa', 'non', {}, 'right:72px;top:64px;width:330px;height:231px') +
        bx('', 'left:120px;top:372px', eb('Thông báo nghỉ lễ')) +
        bx('ti sh', 'left:120px;top:414px;width:1000px;font-size:120px', 'Ngày Văn hóa<br><span class="cm">Việt Nam</span>') +
        bx('blk', 'left:120px;top:676px;width:96px;height:5px;background:var(--a)') +
        fit('left:120px;right:120px;top:724px;bottom:196px', flow(c, 'list', { q: 1 })) + ntFoot('', 'left:120px;right:120px;bottom:84px'); },
      /* Poster: mặt trống đồng + sen chiếm nửa trên, số ngày khổng lồ */
      c: function(c){ return bx('blk', 'left:0;top:0;width:1240px;height:760px;background:var(--t)') +
        art('van-hoa', 'lotus', {}, 'left:470px;top:70px;width:700px;height:700px') + bx('', 'left:96px;top:88px', ntHead('w')) +
        fit(FULL + 'top:810px;bottom:176px', '<div class="nG"><b>' + c.n + '</b><div><p class="eb">Thông báo nghỉ lễ</p><h2 class="ti tf">Ngày Văn hóa Việt Nam</h2><p class="sb">' + (c.n > 1 ? 'ngày nghỉ' : 'ngày nghỉ, không hoán đổi ngày làm việc') + '</p></div></div>' + flow(c, 'cols', { noN: 1 })) +
        ntFoot('', FULL + 'bottom:80px'); }
    },
    'duong-lich': {
      /* Khối xanh đêm, số năm khổng lồ làm nền, pháo hoa hình học */
      a: function(c){ return bx('blk', 'left:0;top:0;width:1240px;height:760px;background:var(--m)', '<span class="gi" style="right:-30px;bottom:-120px;font-size:470px;color:#283560">' + c.yr + '</span>') +
        art('duong-lich', 'fire', { dk: 1 }, 'right:40px;top:60px;width:520px;height:520px') + bx('', 'left:96px;top:88px', ntHead('dk')) +
        bx('', 'left:96px;top:330px', eb('Thông báo nghỉ Tết', 'ca')) + bx('ti sh cw', 'left:96px;top:372px;width:560px;font-size:108px', 'Tết<br>Dương lịch') +
        bx('sb', 'left:96px;top:610px;color:rgba(255,255,255,.75)', 'Chào năm mới ' + c.yr) +
        fit(FULL + 'top:830px;bottom:176px', flow(c, 'tiles')) + ntFoot('', FULL + 'bottom:80px'); },
      /* Lưới Thụy Sĩ 2 cột: cột trái dữ liệu, cột phải lời văn */
      b: function(c){ return bx('blk', 'left:0;top:0;width:1240px;height:16px;background:var(--m)') +
        bx('', 'left:96px;top:112px;width:300px', ntHead('v')) + bx('blk', 'left:436px;top:112px;width:1px;height:1530px;background:rgba(0,0,0,.14)') +
        bx('', 'left:484px;top:112px', eb('Thông báo nghỉ Tết')) + bx('ti sh', 'left:484px;top:156px;width:660px;font-size:110px;color:var(--m)', 'Tết<br>Dương lịch') +
        bx('sb', 'left:484px;top:392px', 'Chào năm mới ' + c.yr) +
        fit('left:96px;top:470px;width:300px;bottom:420px', ntData(c, 'stack'), 34) + art('duong-lich', 'mini', {}, 'left:96px;bottom:150px;width:210px;height:210px') +
        fit('left:484px;right:96px;top:470px;bottom:176px', ntBody(c) + ntLoi(c, 1) + ntEnd() + ntSign(), 33) + ntFoot('', 'left:484px;right:96px;bottom:80px'); },
      /* Poster nền tối toàn trang: pháo hoa + năm mới cỡ lớn, nội dung trong thẻ trắng */
      c: function(c){ return bx('blk', 'left:0;top:0;width:1240px;height:1754px;background:var(--m)') +
        art('duong-lich', 'fire', { dk: 1 }, 'left:420px;top:40px;width:400px;height:400px') +
        bx('ti sh', 'left:60px;top:404px;width:1120px;text-align:center;font-size:260px;color:var(--a);letter-spacing:-.02em', c.yr) +
        bx('', 'left:96px;right:96px;top:676px;text-align:center', eb('Thông báo nghỉ Tết Dương lịch', 'cw')) +
        bx('blk', 'left:72px;right:72px;top:744px;bottom:130px;background:#fff;border-radius:32px') +
        bx('', 'left:136px;top:800px', ntHead()) +
        fit('left:136px;right:136px;top:940px;bottom:180px', flow(c, 'cols')) + ntFoot('dk', FULL + 'bottom:62px;border:0'); }
    },
    tet: {
      /* Cột màu đỏ son bên trái (chữ Xuân xếp dọc), nội dung bên phải */
      a: function(c){ return bx('blk', 'left:0;top:0;width:440px;height:1754px;background:var(--m)', '<span class="gi" style="left:-60px;top:560px;width:560px;height:560px">' + A.art('tet', 'branch', { dk: 1 }) + '</span>') +
        bx('', 'left:72px;top:88px;width:310px', ntHead('dk v')) +
        bx('ti cw', 'left:72px;bottom:150px;font-size:64px;line-height:1.05', 'Xuân<br>Đinh Mùi<br><span style="color:#F4C9C0">2027</span>') +
        bx('', 'left:520px;top:96px', eb('Thông báo nghỉ Tết')) + bx('ti sh', 'left:520px;top:140px;width:624px;font-size:104px', 'Nghỉ Tết<br><span class="cm">Nguyên đán</span>') +
        fit('left:520px;right:96px;top:400px;bottom:176px', flow(c, 'list', { q: 1 })) + ntFoot('', 'left:520px;right:96px;bottom:80px;flex-direction:column;gap:4px'); },
      /* Chữ xếp dọc cỡ poster: TẾT khổng lồ, cành đào góc phải */
      b: function(c){ return art('tet', 'branch', {}, 'right:40px;top:30px;width:580px;height:580px') +
        bx('', 'left:96px;top:88px', ntHead()) + bx('', 'left:96px;top:262px', eb('Thông báo nghỉ Tết')) +
        bx('ti', 'left:80px;top:350px;font-size:330px;line-height:.92;color:var(--m);letter-spacing:-.05em', 'Tết') +
        bx('ti sh', 'left:96px;top:664px;width:1048px;font-size:128px', 'Nguyên đán') +
        bx('sb', 'left:100px;top:812px;color:var(--d);font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-size:24px', 'Xuân Đinh Mùi 2027') +
        fit(FULL + 'top:880px;bottom:176px', flow(c, 'tiles')) + ntFoot('', FULL + 'bottom:80px'); },
      /* Poster: bao lì xì lớn trên nền hồng đào, ngày nghỉ cỡ khổng lồ */
      c: function(c){ return bx('blk', 'left:0;top:0;width:1240px;height:720px;background:var(--t)') +
        art('tet', 'lixi', {}, 'left:400px;top:80px;width:640px;height:640px') + bx('', 'left:96px;top:88px', ntHead('w')) +
        bx('ti sh', 'left:90px;top:744px;width:1060px;font-size:160px;color:var(--m);font-variant-numeric:tabular-nums', c.big) +
        fit(FULL + 'top:930px;bottom:176px', '<div class="nRow"><p class="eb">Thông báo nghỉ Tết</p><h2 class="ti tf">Tết Nguyên đán Đinh Mùi</h2></div>' + flow(c, 'cols')) + ntFoot('', FULL + 'bottom:80px'); }
    },
    'gio-to': {
      /* Dải màu ngang giữa trang: đền + khối ngày nghỉ chữ trắng */
      a: function(c){ return bx('', 'left:96px;top:88px', ntHead()) + bx('', 'left:96px;top:236px', eb('Thông báo nghỉ lễ')) +
        bx('ti sh', 'left:96px;top:278px;width:1048px;font-size:112px', 'Giỗ Tổ<br><span class="cm">Hùng Vương</span>') +
        fit(FULL + 'top:530px;height:120px', ntBody(c), 28) +
        bx('blk', 'left:0;top:690px;width:1240px;height:500px;background:var(--m)') +
        art('gio-to', 'temple', { dk: 1 }, 'left:640px;top:820px;width:580px;height:370px') +
        fit('left:96px;top:740px;width:560px;height:410px', ntData(c, 'g2'), 30) +
        fit(FULL + 'top:1240px;bottom:176px', ntLoi(c) + ntEnd() + ntSign(), 28) + ntFoot('', FULL + 'bottom:80px'); },
      /* Thư trang trọng căn giữa, bánh chưng nhỏ làm dấu */
      b: function(c){ return bx('', 'left:96px;right:96px;top:84px', ntHead('c')) +
        art('gio-to', 'banhS', {}, 'left:580px;top:300px;width:80px;height:80px') +
        bx('', 'left:96px;right:96px;top:412px;text-align:center', eb('Thông báo nghỉ lễ')) +
        bx('ti sh', 'left:120px;right:120px;top:454px;text-align:center;font-size:108px;color:var(--m)', 'Giỗ Tổ<br>Hùng Vương') +
        bx('sb', 'left:96px;right:96px;top:686px;text-align:center;color:var(--a);font-weight:600', 'Mùng 10 tháng 3 âm lịch') +
        fit('left:150px;right:150px;top:776px;bottom:186px', flow(c, 'cen', { sc: 'c' })) + ntFoot('c', 'left:150px;right:150px;bottom:80px'); },
      /* Poster: con số 10.3 cỡ khổng lồ bên trái, bánh chưng + đền bên phải */
      c: function(c){ return bx('blk', 'left:0;top:0;width:1240px;height:820px;background:var(--t)') +
        art('gio-to', 'banh', { nodisc: 1 }, 'right:50px;top:150px;width:620px;height:620px') + bx('', 'left:96px;top:88px', ntHead('w')) +
        bx('ti', 'left:84px;top:330px;font-size:250px;line-height:.9;color:var(--m);letter-spacing:-.05em', '10.3') +
        bx('sb', 'left:96px;top:570px;width:460px;font-weight:600;color:var(--ink)', 'Âm lịch · Ngày Giỗ Tổ<br>các Vua Hùng') +
        fit(FULL + 'top:870px;bottom:176px', '<div class="nRow"><p class="eb">Thông báo nghỉ lễ</p><h2 class="ti tf">Giỗ Tổ Hùng Vương</h2></div>' + flow(c, 'tiles')) + ntFoot('', FULL + 'bottom:80px'); }
    },
    '30-4': {
      /* Khối đỏ cắt chéo, tiêu đề chạy chéo theo mép khối */
      a: function(c){ return bx('blk', 'left:0;top:0;width:1240px;height:840px', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1240 840" width="1240" height="840"><polygon points="0,0 1240,0 1240,622 0,840" fill="' + c.t.m + '"/></svg>') +
        art('30-4', 'flag', { dk: 1 }, 'right:40px;top:30px;width:390px;height:390px') + bx('', 'left:96px;top:88px', ntHead('dk')) +
        bx('rot', 'left:110px;top:470px;width:780px', eb('Thông báo nghỉ lễ', 'ca') + '<p class="ti sh cw" style="font-size:160px;width:780px;line-height:1.05;margin-top:34px">30/4 – 1/5</p><p class="sb" style="color:rgba(255,255,255,.8);margin:12px 0 0">Ngày Chiến thắng và Quốc tế Lao động</p>') +
        fit(FULL + 'top:880px;bottom:176px', flow(c, 'cols')) + ntFoot('', FULL + 'bottom:80px'); },
      /* Chữ số làm chủ: 30/4 và 1/5 cỡ lớn xếp 2 dòng, mỗi dòng có chú thích */
      b: function(c){ return bx('', 'left:96px;top:88px', ntHead()) + art('30-4', 'dove', {}, 'right:60px;top:56px;width:330px;height:231px') +
        bx('', 'left:96px;top:300px', eb('Thông báo nghỉ lễ')) +
        bx('ti', 'left:84px;top:330px;font-size:250px;line-height:1;color:var(--m);letter-spacing:-.05em', '30/4') +
        bx('ti', 'left:84px;top:570px;font-size:250px;line-height:1;color:var(--ink);letter-spacing:-.05em', '1/5') +
        bx('lbl', 'left:700px;top:430px;width:440px', '<b>Ngày Chiến thắng</b><span>Giải phóng miền Nam, thống nhất đất nước</span>') +
        bx('lbl', 'left:700px;top:668px;width:440px', '<b>Quốc tế Lao động</b><span>Ngày của người lao động toàn thế giới</span>') +
        bx('blk', FULL + 'top:870px;height:1px;background:rgba(0,0,0,.14)') +
        fit(FULL + 'top:910px;bottom:176px', flow(c, 'tiles')) + ntFoot('', FULL + 'bottom:80px'); },
      /* Poster căn giữa: cờ + bồ câu, số ngày nghỉ to ở giữa */
      c: function(c){ return bx('blk', 'left:0;top:0;width:1240px;height:780px;background:var(--t)') +
        art('30-4', 'flag', {}, 'left:350px;top:180px;width:560px;height:560px') + bx('', 'left:96px;top:72px', ntHead('w')) +
        fit(FULL + 'top:820px;bottom:176px', '<div class="nCen"><p class="eb">Thông báo nghỉ lễ 30/4 – 1/5</p><p class="nBig"><b>' + c.n + '</b> ngày nghỉ</p></div>' + flow(c, 'cen', { noN: 1, sc: 'c' })) + ntFoot('', FULL + 'bottom:80px'); }
    },
    '2-9': {
      /* Khối đỏ, chữ 2/9 tông trầm khổng lồ làm nền, cờ trong vòng tròn vàng */
      a: function(c){ return bx('blk', 'left:0;top:0;width:1240px;height:780px;background:var(--m)', '<span class="gi" style="left:-40px;bottom:-150px;font-size:560px;color:#A82A24;letter-spacing:-.06em">2/9</span>') +
        art('2-9', 'flag', { dk: 1 }, 'right:50px;top:110px;width:520px;height:520px') + bx('', 'left:96px;top:88px', ntHead('dk')) +
        bx('', 'left:96px;top:340px', eb('Thông báo nghỉ lễ', 'ca')) + bx('ti sh cw', 'left:96px;top:382px;width:600px;font-size:118px', 'Quốc<br>khánh') +
        bx('sb', 'left:96px;top:640px;color:rgba(255,255,255,.8)', 'Mừng Tết Độc lập 2/9') +
        fit(FULL + 'top:850px;bottom:176px', flow(c, 'cols')) + ntFoot('', FULL + 'bottom:80px'); },
      /* Chia đôi: lời văn bên trái, cột màu nhạt bên phải chứa cờ và các mốc ngày */
      b: function(c){ return bx('blk', 'left:720px;top:0;width:520px;height:1754px;background:var(--t)') +
        art('2-9', 'flag', { nodisc: 1 }, 'left:770px;top:70px;width:420px;height:420px') +
        fit('left:780px;right:80px;top:540px;bottom:120px', ntData(c, 'stack'), 36) +
        bx('', 'left:96px;top:88px;width:560px', ntHead('v')) + bx('', 'left:96px;top:380px', eb('Thông báo nghỉ lễ')) +
        bx('ti sh', 'left:96px;top:422px;width:560px;font-size:132px;color:var(--m)', 'Quốc<br>khánh') +
        bx('sb', 'left:96px;top:700px', 'Mừng Tết Độc lập 2/9') +
        fit('left:96px;top:790px;width:560px;bottom:200px', ntBody(c) + ntLoi(c, 1) + ntEnd() + ntSign(), 32) + ntFoot('', 'left:96px;width:560px;bottom:70px;flex-direction:column;gap:4px'); },
      /* Tiêu đề xoay dọc theo mép trái, pháo hoa vàng tràn góc */
      c: function(c){ return art('2-9', 'fire', {}, 'right:-150px;top:-150px;width:720px;height:720px') +
        bx('vt', 'left:56px;top:1754px;width:1754px;height:250px', '<span class="ti" style="font-size:200px;color:var(--m)">Quốc khánh <span style="color:var(--ink)">2/9</span></span>') +
        bx('', 'left:360px;top:88px;width:520px', ntHead('v')) + bx('', 'left:360px;top:440px', eb('Thông báo nghỉ lễ')) +
        bx('sb', 'left:360px;top:482px;width:700px;font-size:44px;font-weight:700;color:var(--ink);line-height:1.2', 'Mừng Tết Độc lập<br>2/9/' + c.b.getFullYear()) +
        fit('left:360px;right:96px;top:640px;bottom:176px', flow(c, 'list')) + ntFoot('', 'left:360px;right:96px;bottom:80px'); }
    }
  };
  function buildNT(c, m){
    var a = d(c.tu), b = d(c.den), r = quayLai(b, S.t7), n = soNgay(a, b), k = c.l.k, t = A.NT[k];
    var dd = function(x){ return ('0' + x.getDate()).slice(-2) + '.' + ('0' + (x.getMonth() + 1)).slice(-2); };
    var x = { t: t, l: c.l, loi: c.loi, a: a, b: b, r: r, n: n, yr: String(b.getFullYear()),
      rng: n > 1 ? dm(a) + (a.getFullYear() !== b.getFullYear() ? '/' + a.getFullYear() : '') + ' – ' + dmy(b) : dmy(a),
      txt: n > 1 ? 'Từ ' + full(a) + '<br>đến hết ' + full(b) : full(a).replace(/^t/, 'T'),
      big: n > 1 ? dd(a) + ' – ' + dd(b) : dd(a) + '.' + a.getFullYear() };
    if (m === 'e' || /^C\d+$/.test(m)) return window.WCP.lich({ v: vOf(m), white: S.trang, k: k, n: n, a: a, b: b, r: r, logo: M.logo(), school: P.name || 'Mầm Xanh Preschool', back: TH[r.getDay()] + ', ' + dmy(r) });
    if (m === 'd' || /^L\d+$/.test(m)) return window.WCP.nghiLe({ v: vOf(m), white: S.trang, k: k, n: n, yr: String(b.getFullYear()), ten: c.l.ten, loi: c.loi, tu: dmy(a), den: dmy(b), logo: M.logo(), school: P.name || 'Mầm Xanh Preschool', phone: P.phone, addr: P.addr,
      rng: n > 1 ? (a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear() ? ('0' + a.getDate()).slice(-2) + ' – ' + dmy(b) : dm(a) + ' – ' + dmy(b)) : dmy(a), da: TH[a.getDay()], db: TH[b.getDay()], back: TH[r.getDay()] + ', ' + dmy(r) });
    if (window.LNV3) return window.LNV3.build({ k: k, n: n, loi: c.loi, logo: M.logo(), school: P.name || 'Mầm Xanh Preschool', phone: P.phone,
      rng: n > 1 ? dm(a) + ' – ' + dmy(b) : dmy(a), back: TH[r.getDay()] + ', ' + dmy(r) }, m);
    return { cls: 'poster ln-po nt nt-' + k + ' nt-' + m, style: '--m:' + t.m + ';--d:' + t.d + ';--a:' + t.a + ';--s2:' + t.s2 + ';--t:' + t.t + ';--ink:' + t.ink, html: NTL[k][m](x) };
  }
  /* Co chữ: mỗi vùng .nt-fit co đều cho vừa khung; tiêu đề .sh co cho vừa bề ngang */
  function fitNT(root){
    [].forEach.call(root.querySelectorAll('.nt-fit'), function(f){
      var s = +f.dataset.f || 30, nw = [].slice.call(f.querySelectorAll('.nw,.tf'));
      function over(){ return f.scrollHeight > f.clientHeight + 1 || nw.some(function(x){ return x.scrollWidth > x.clientWidth + 1; }); }
      f.style.fontSize = s + 'px';
      for (var i = 0; i < 20 && over() && s > 16; i++) { s -= 1; f.style.fontSize = s + 'px'; }
    });
    [].forEach.call(root.querySelectorAll('.sh'), function(h){
      var z = parseFloat(getComputedStyle(h).fontSize);
      for (var i = 0; i < 40 && h.scrollWidth > h.clientWidth + 1 && z > 24; i++) { z -= 3; h.style.fontSize = z + 'px'; }
    });
  }

  function build(mode, k, m){
    var c, inner;
    if (mode === 'nam') {
      inner = title(m, 'LỊCH NGHỈ LỄ, TẾT', 'Năm học 2026 – 2027') +
        '<div class="ny ny-' + m + '"><div class="ny-r ny-hd"><span>Dịp nghỉ</span><span>Thời gian nghỉ</span><span>Số ngày</span><span>Đi học lại</span></div>' +
        LE.map(function(l){ var s = S.sua[l.k] || {}, a = d(s.tu || l.tu), b = d(s.den || l.den), r = quayLai(b, S.t7), n = soNgay(a, b), t = A.TH[l.k];
          return '<div class="ny-r" style="--c:' + t.m + ';--c2:' + t.s2 + '"><span class="ny-t"><i>' + A.icon(l.k) + '</i><b>' + e(l.ten) + '</b></span><span>' + (n > 1 ? TH[a.getDay()] + ' ' + dmy(a) + '<br>đến ' + TH[b.getDay()] + ' ' + dmy(b) : TH[a.getDay()] + ' ' + dmy(a)) + '</span><span class="ny-n"><b>' + n + '</b></span><span>' + TH[r.getDay()] + '<br><b>' + dmy(r) + '</b></span></div>'; }).join('') +
        '</div><p class="ln-p ny-note">Nghỉ hè theo kế hoạch năm học của nhà trường. Các dịp nghỉ có thể điều chỉnh khi có thông báo mới, nhà trường sẽ báo lại ba mẹ trước kỳ nghỉ.</p>' + sign();
      return { cls: 'poster ln-po ln-nam m-' + m, style: vars('nam'), html: shell('nam', m, inner) };
    }
    if (mode !== 'nam') return buildNT(cur(), m);
    c = cur(); var a = d(c.tu), b = d(c.den), r = quayLai(b, S.t7), n = soNgay(a, b);
    inner = title(m, 'THÔNG BÁO', 'V/v nghỉ ' + e(c.l.ten)) +
      '<div class="ln-txt"><p class="ln-p"><b>Kính gửi:</b> Quý phụ huynh,</p><p class="ln-p">' + ten() + ' trân trọng thông báo lịch nghỉ ' + e(c.l.ten) + ' như sau:</p></div>' +
      boxes(m, a, b, r, n) +
      '<div class="ln-txt">' + (c.loi ? '<p class="ln-p ln-loi">' + e(c.loi).replace(/\n/g, '<br>') + '</p>' : '') +
      '<p class="ln-p">Mọi thắc mắc, ba mẹ vui lòng liên hệ giáo viên chủ nhiệm hoặc văn phòng nhà trường. Trân trọng!</p></div>' + sign();
    return { cls: 'poster ln-po ln-' + c.l.k + ' m-' + m, style: vars(c.l.k), html: shell(c.l.k, m, inner) };
  }

  /* Co chữ cho vừa trang A4 khi lời nhắn dài hoặc tên trường dài */
  function fitText(root){
    var f = root.querySelector('.ln-fit'); if (!f) return;
    var s = root.classList.contains('ln-nam') ? 30 : 31; f.style.fontSize = s + 'px';
    var st = [].slice.call(f.querySelectorAll('.ln-box strong,.ln-h'));
    function over(){ return f.scrollHeight > f.clientHeight + 1 || st.some(function(x){ return x.scrollWidth > x.clientWidth + 1; }); }
    for (var i = 0; i < 18 && over() && s > 17; i++) { s -= 1; f.style.fontSize = s + 'px'; }
    [].forEach.call(root.querySelectorAll('.la-tag span,.lc-tag span'), function(t){ var z = 46; t.style.fontSize = z + 'px'; while (t.scrollWidth > t.parentNode.clientWidth && z > 26) { z -= 2; t.style.fontSize = z + 'px'; } });
  }
  function paint(el, x){ el.className = x.cls; el.setAttribute('style', (el.getAttribute('style') || '').replace(/--[^;]*;?/g, '') + ';' + x.style); el.innerHTML = x.html; if (el.classList.contains('wcp')) window.WCP.fit(el); else if (el.classList.contains('v3')) window.LNV3.fit(el); else if (el.classList.contains('nt')) fitNT(el); else fitText(el); }

  /* Ô chọn mẫu: bản xem thu nhỏ của chính thông báo */
  var tmr;
  function thumbs(){
    var box = $('ln-mau'), m = mau();
    var ver = S.mode === 'nam' ? 'n2' : 't10' + S.k;
    if (!box.children.length || box.dataset.ver !== ver) {
      box.dataset.ver = ver;
      box.innerHTML = '<span class="ln-mau-l">Chọn mẫu</span>' + (S.mode === 'nam' ? MAUN : mlist()).map(function(x){ return '<button type="button" class="ln-th" data-mau="' + x[0] + '" aria-pressed="false"><i class="ln-thv"><span class="poster ln-po"></span></i><b>' + x[1] + '</b></button>'; }).join('');
    }
    [].forEach.call(box.querySelectorAll('[data-mau]'), function(bt){ bt.setAttribute('aria-pressed', bt.dataset.mau === m); });
    clearTimeout(tmr);
    tmr = setTimeout(function(){
      [].forEach.call(box.querySelectorAll('[data-mau]'), function(bt){
        var v = bt.querySelector('.poster'), w = bt.querySelector('.ln-thv').clientWidth || 90;
        paint(v, build(S.mode, S.k, bt.dataset.mau)); v.style.transform = 'scale(' + (w / 1240) + ')';
      });
    }, 120);
  }

  function draw(){
    var x = build(S.mode, S.k, mau());
    paint(po, x);
    if (refit) refit();
    thumbs();
  }

  var refit = null;
  M.on(function(){ draw(); gate(); });
  refit = M.fit(po, $('ly-wrap'), 1240, 1754);
  window.addEventListener('resize', function(){ clearTimeout(tmr); tmr = setTimeout(thumbs, 150); });
  function msg(t){ $('ly-msg').textContent = t; }
  function gate(){ $('mau-tool').classList.toggle('ly-ok', !!(P.name && P.logo)); }
  function file(){ return (S.mode === 'nam' ? 'lich-nghi-le-2026-2027' : 'thong-bao-nghi-' + S.k) + '-mau-' + mau(); }
  $('b-png').onclick = function(){ if (M.need(msg)) return; M.gate('lich-nghi-le', function(){ msg('Đang tạo ảnh…'); M.png(po, file()).then(function(){ msg('Đã tải ảnh, gửi nhóm Zalo phụ huynh được ngay.'); }, function(){ msg('Chưa tạo được ảnh, anh chị thử lại nhé.'); }); }); };
  $('b-pdf').onclick = function(){ if (M.need(msg)) return; M.gate('lich-nghi-le', function(){ msg('Đang tạo PDF…'); M.pdf(po, file(), 'portrait').then(function(){ msg('Đã tải PDF A4, in dán bảng tin được ngay.'); }, function(){ msg('Chưa tạo được PDF, anh chị thử lại nhé.'); }); }); };
  sync(); gate();
  /* Phông chữ tải xong thì vẽ lại để co chữ đúng kích thước */
  if (document.fonts) { document.fonts.ready.then(draw); if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function(){ clearTimeout(fz); fz = setTimeout(draw, 60); }); }
  var fz;
})();
