/* Khung chung cho các mẫu tặng của Mầm Xanh Preschool:
   hồ sơ trường dùng chung (tên, logo, địa chỉ, hotline), thu nhỏ bản xem, xuất PNG/PDF,
   cổng nhận số Zalo trước khi tải và gửi thông tin khách về máy chủ. */
(function(){
  var LEAD = { url: 'https://itqpoqksprebkwuyprxr.supabase.co/rest/v1/os_khach', key: 'sb_publishable_YEFpX7r1GEzsaenztqQsWw_PHw2uQXM' };
  var KP = 'rmonos-truong', KZ = 'rmonos-zalo';
  function get(k){ try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch(e){ return null; } }
  function put(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  function esc(t){ return String(t == null ? '' : t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function load(src){ return new Promise(function(ok, no){ if (document.querySelector('script[src="' + src + '"]')) { var t = setInterval(function(){ if (window.html2canvas && /html2canvas/.test(src) || window.jspdf && /jspdf/.test(src) || window.docx && /docx/.test(src)) { clearInterval(t); ok(); } }, 100); setTimeout(function(){ clearInterval(t); ok(); }, 15000); return; } var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  var LIB = {
    h2c: 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
    pdf: 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
  };

  /* Logo mẫu Sư Tử Bé: khách chưa tải logo thì file tải xuống tự mang logo này, không bao giờ để trống (chị Hằng chốt 17/11/2026).
     Logo mẫu không lưu vào máy khách, không dùng để mở công cụ, không làm logo mờ cấp phép. */
  /* Bản xem hiện logo minh hoạ Sư Tử Bé; file tải xuống (ảnh, PDF, Word) tự đổi sang logo RMON Ready for future (chị Hằng chốt 17/11/2026) */
  var LOGO_TAI = 'logo/logo.png';
  function logoTai(){ return coLogo() ? P.logo : LOGO_TAI; }
  var LOGO_MAU = 'logo/logo.png';
  var P = Object.assign({ name: '', logo: '', addr: '', phone: '', mail: '' }, get(KP) || {});
  if (P.logo === LOGO_MAU) P.logo = '';
  function macDinh(){ P.logoMau = !P.logo || P.logo === LOGO_MAU; if (P.logoMau) P.logo = LOGO_MAU; }
  macDinh();
  function coLogo(){ return !!P.logo && !P.logoMau; }
  var subs = [];
  function saveP(){ if (P.logo !== LOGO_MAU) P.logoMau = false; macDinh(); put(KP, Object.assign({}, P, { logo: P.logoMau ? '' : P.logo, logoMau: undefined })); subs.forEach(function(f){ f(P); }); }

  /* ---------- Hồ sơ trường ---------- */
  function profileForm(el, fields){
    fields = fields || ['name', 'logo'];
    var L = { name: ['Tên trường', 'Mầm Xanh Preschool', 1], addr: ['Địa chỉ', 'Số nhà, đường, phường, tỉnh', 0], phone: ['Hotline', '09xx xxx xxx', 0], mail: ['Email hoặc website', 'mamnon@...', 0] };
    el.className = 'ly-form mau-form';
    el.innerHTML = fields.map(function(f){
      if (f === 'logo') return '<div class="field"><span class="lbl">Logo trường <b class="req">*</b></span><label class="ly-up" for="mau-logo"><span id="mau-logo-txt"></span><small>PNG, JPG · máy tự xoá nền trắng</small></label><input id="mau-logo" type="file" accept="image/*" hidden></div>';
      var d = L[f]; return '<div class="field"><label for="mau-' + f + '">' + d[0] + (d[2] ? ' <b class="req">*</b>' : '') + '</label><input id="mau-' + f + '" type="text" placeholder="' + d[1] + '" maxlength="90" value="' + esc(P[f]) + '"></div>';
    }).join('');
    fields.forEach(function(f){
      if (f === 'logo') return;
      el.querySelector('#mau-' + f).addEventListener('input', function(){ if (P.locked && (f === 'name')) return; P[f] = this.value.trim(); saveP(); });
    });
    var lt = el.querySelector('#mau-logo-txt');
    function lbl(){ if (lt) lt.textContent = coLogo() ? 'Đã có logo · bấm để đổi' : 'Đang dùng logo mẫu · bấm để tải logo trường'; }
    lbl(); subs.push(lbl); lamNenCu();
    var fi = el.querySelector('#mau-logo');
    if (fi) fi.addEventListener('change', function(){
      var f = this.files && this.files[0]; if (!f || P.locked) return;
      if (!/^image\//.test(f.type)) { alert('File logo cần là ảnh PNG hoặc JPG.'); return; }
      var r = new FileReader();
      r.onload = function(){ var img = new Image(); img.onload = function(){
        var k = Math.min(1, 600 / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        try { c = xoaNen(c); } catch (e) {}
        shrink(c.toDataURL('image/png'), function(d){ P.logo = d; P.nen = 2; saveP(); });
      }; img.src = r.result; };
      r.readAsDataURL(f);
    });
  }

  /* Xoá nền logo: nền đồng màu nối với mép ảnh (trắng hoặc màu) thành trong suốt, viền mềm; cắt sát chữ/hình */
  function xoaNen(c){
    var x = c.getContext('2d'), w = c.width, h = c.height, D = x.getImageData(0, 0, w, h), a = D.data, n = w * h, i, k;
    var bd = [], tr = 0;
    for (i = 0; i < w; i++) { bd.push(i, (h - 1) * w + i); } for (i = 0; i < h; i++) { bd.push(i * w, i * w + w - 1); }
    var sr = 0, sg = 0, sb = 0, op = 0;
    bd.forEach(function(p){ k = p * 4; if (a[k + 3] < 40) tr++; else { sr += a[k]; sg += a[k + 1]; sb += a[k + 2]; op++; } });
    if (op && tr < bd.length * .3) {
      var R = sr / op, G = sg / op, B = sb / op, near = 0;
      function dist(p){ var q = p * 4; return Math.sqrt(Math.pow(a[q] - R, 2) + Math.pow(a[q + 1] - G, 2) + Math.pow(a[q + 2] - B, 2)); }
      bd.forEach(function(p){ if (a[p * 4 + 3] >= 40 && dist(p) < 45) near++; });
      if (near > op * .7) {
        var T1 = 48, T2 = 120, seen = new Uint8Array(n), st = [];
        bd.forEach(function(p){ if (!seen[p] && dist(p) < T1) { seen[p] = 1; st.push(p); } });
        while (st.length) {
          var p = st.pop(); a[p * 4 + 3] = 0;
          var px = p % w, nb = [px > 0 ? p - 1 : -1, px < w - 1 ? p + 1 : -1, p - w, p + w];
          for (var j = 0; j < 4; j++) { var q = nb[j]; if (q < 0 || q >= n || seen[q]) continue; seen[q] = 1;
            var dq = dist(q); if (dq < T1) st.push(q); else if (dq < T2) a[q * 4 + 3] = Math.min(a[q * 4 + 3], Math.round(255 * (dq - T1) / (T2 - T1))); }
        }
      }
    }
    var x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (i = 0; i < n; i++) if (a[i * 4 + 3] > 24) { var cx = i % w, cy = (i / w) | 0; if (cx < x0) x0 = cx; if (cx > x1) x1 = cx; if (cy < y0) y0 = cy; if (cy > y1) y1 = cy; }
    x.putImageData(D, 0, 0);
    if (x1 < 0) return c;
    var pd = 4; x0 = Math.max(0, x0 - pd); y0 = Math.max(0, y0 - pd); x1 = Math.min(w - 1, x1 + pd); y1 = Math.min(h - 1, y1 + pd);
    var o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1;
    o.getContext('2d').drawImage(c, x0, y0, o.width, o.height, 0, 0, o.width, o.height);
    return o;
  }
  /* logo cũ đã lưu (trước khi có xoá nền): xử lý một lần */
  function lamNenCu(){
    if (!coLogo() || P.nen === 2) return;
    var img = new Image(); img.onload = function(){
      var c = document.createElement('canvas'); c.width = img.width; c.height = img.height; c.getContext('2d').drawImage(img, 0, 0);
      try { var o = xoaNen(c); P.logo = o.toDataURL('image/png'); } catch (e) {}
      P.nen = 2; saveP();
    }; img.src = P.logo;
  }
  function shrink(src, cb){
    var img = new Image();
    img.onload = function(){
      var sizes = [600, 480, 360, 280, 200], out = src;
      for (var i = 0; i < sizes.length; i++) {
        var k = Math.min(1, sizes[i] / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        out = c.toDataURL('image/png');
        if (out.length < 400000) break;
      }
      cb(out);
    };
    img.src = src;
  }
  function logoHtml(cls){ return coLogo() ? '<img class="' + (cls || '') + '" src="' + P.logo + '" alt="Logo trường">' : '<img class="ph-sample ' + (cls || '') + '" src="' + LOGO_MAU + '" alt="Logo mẫu Mầm Xanh Preschool">'; }

  /* ---------- Chữ ký trên mọi ấn phẩm ----------
     Góc dưới trái: tên website nhỏ (mọi file).
     Góc dưới phải: logo Mầm Xanh Preschool trên file MIỄN PHÍ; thành viên RMON Plus/Pro được bỏ logo (kiểu CapCut).
     File trả phí (trang có licenseBox) không có logo Mầm Xanh Preschool. */
  var paidPage = false;
  var LONG = 'Mầm Xanh Preschool · Lạc Đạo – Hưng Yên';
  /* file lớn cả trang A4: câu đầy đủ; học liệu cắt nhỏ (thẻ, nhãn): chỉ tên website */
  /* Tài liệu chuyên môn: khi trường đã có tên + logo, dòng chân trang là dòng cấp phép; tài liệu của cô có thêm logo mờ giữa trang
     (phiếu, thẻ, tô màu, tạo hình cho trẻ chỉ có dòng chữ, không logo mờ để trẻ không bị rối mắt) */
  var TRANG = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
  var NB_WM = ['ke-hoach-hoc-tap', 'ke-hoach-tuan', 'ke-hoach-nam-hoc', 'giao-an-khoa-hoc', 'kich-ban-su-kien', 'phieu-du-gio', 'tro-choi'];
  var NB_LINE = ['phieu-bai-tap', 'phieu-chu-cai', 'phieu-toan', 'phieu-su-kien', 'the-hoc', 'the-ngon-ngu', 'the-van-hoa', 'the-ba-phan', 'the-toan', 'to-mau', 'tao-hinh'];
  function noiBo(){ return (NB_WM.indexOf(TRANG) > -1 || NB_LINE.indexOf(TRANG) > -1) && P.name && coLogo(); }
  function capPhep(){ return '© Mầm Xanh Preschool · Bản cấp phép sử dụng nội bộ ' + esc(P.name); }
  function web(short){ return '<span class="os-mark os-web">' + (noiBo() ? capPhep() : short ? 'Mầm Xanh Preschool' : LONG) + '</span>'; }
  function capPhepTxt(){ return P.name && coLogo() ? '© Mầm Xanh Preschool · Bản cấp phép sử dụng nội bộ ' + P.name : ''; }
  /* logo mờ nằm sau chữ cho file Word (đặt trong Header để lặp mọi trang); lỗi thì bỏ qua */
  function docxWm(D, im){
    try {
      if (!im || !P.name || !D.HorizontalPositionAlign) return null;
      var c = document.createElement('canvas'), k = 600 / Math.max(im.width, im.height); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      var x = c.getContext('2d'); x.globalAlpha = 0.08; x.drawImage(im, 0, 0, c.width, c.height);
      var b = atob(c.toDataURL('image/png').split(',')[1]), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
      var h = 340, w = Math.round(c.width / c.height * h); if (w > 440) { w = 440; h = Math.round(c.height / c.width * w); }
      return new D.Paragraph({ children: [new D.ImageRun({ data: a, transformation: { width: w, height: h }, floating: { behindDocument: true,
        horizontalPosition: { relative: D.HorizontalPositionRelativeFrom.PAGE, align: D.HorizontalPositionAlign.CENTER },
        verticalPosition: { relative: D.VerticalPositionRelativeFrom.PAGE, align: D.VerticalPositionAlign.CENTER } } })] });
    } catch (e) { return null; }
  }
  function wmLogo(c){ if (NB_WM.indexOf(TRANG) < 0 || !noiBo() || c.querySelector('.wm-logo')) return; var d = document.createElement('div'); d.className = 'wm-logo'; d.innerHTML = '<img src="' + P.logo + '" alt="">'; if (getComputedStyle(c).position === 'static') c.style.position = 'relative'; c.appendChild(d); }
  function osLogo(){ return paidPage || laTV() ? '<span class="os-mark"></span>' : '<span class="os-mark os-logo"><img src="logo/logo.png" alt="RMON"><b>OS</b></span>'; }
  function brand(side){ return side === 'right' ? osLogo() : web(side === 'left-short'); }
  function signOne(po){
    if (window.MAU_NO_SIGN) return; /* trang không gắn chữ ký Mầm Xanh Preschool (vd. Lịch nghỉ lễ) */
    if (!po || po.querySelector('.os-mark')) return;
    if (getComputedStyle(po).position === 'static') po.style.position = 'relative';
    var w = po.offsetWidth || 800, d = document.createElement('div');
    d.className = 'os-sign'; d.innerHTML = web(window.MAU && MAU.shortSign) + osLogo();
    d.style.fontSize = Math.max(10, Math.round(w * 0.012)) + 'px';
    po.appendChild(d);
  }
  function sign(po){
    signOne(po);
    if (po && window.MutationObserver && !po._osSign) { po._osSign = 1; new MutationObserver(function(){ signOne(po); }).observe(po, { childList: true }); }
  }

  /* ---------- Thu nhỏ bản xem ---------- */
  function fit(poster, wrap, W, H){
    sign(poster);
    function go(){ var k = Math.min(1, wrap.clientWidth / W); poster.style.transform = 'scale(' + k + ')'; wrap.style.height = Math.ceil(H * k) + 'px'; }
    window.addEventListener('resize', go); if (window.ResizeObserver) new ResizeObserver(go).observe(wrap); go(); return go;
  }

  /* ---------- Cổng tải file (đã mở khoá chạy trực tiếp trên trình duyệt) ---------- */
  function gate(m, cb){ cb(); }
  function send(){ /* local-only: không gửi dữ liệu ra ngoài */ }

  /* ---------- Xuất file ---------- */
  function clone(poster){
    var box = document.createElement('div'); box.className = 'ly-shot';
    var c = poster.cloneNode(true); c.style.transform = 'none'; c.removeAttribute('id');
    [].forEach.call(c.querySelectorAll('[contenteditable]'), function(u){ u.removeAttribute('contenteditable'); });
    [].forEach.call(c.querySelectorAll('.no-print'), function(u){ u.remove(); });
    box.appendChild(c); document.body.appendChild(box); signOne(c); wmLogo(c);
    [].forEach.call(c.querySelectorAll('img'), function(u){ if (u.getAttribute('src') === LOGO_MAU) u.setAttribute('src', LOGO_TAI); });
    return { el: c, done: function(){ box.remove(); } };
  }
  function canvas(poster){
    var cl = clone(poster);
    return load(LIB.h2c).then(function(){ return document.fonts ? document.fonts.ready : 0; })
      .then(function(){ return window.html2canvas(cl.el, { scale: 2, backgroundColor: '#ffffff', useCORS: true }); })
      .finally(cl.done);
  }
  function slug(t){ return (t || 'truong').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function savePng(poster, name){
    return canvas(poster).then(function(cv){ var a = document.createElement('a'); a.download = name + '.png'; a.href = cv.toDataURL('image/png'); document.body.appendChild(a); a.click(); a.remove(); });
  }
  /* pages: mảng hàm chuẩn bị từng trang (đổi nội dung bản xem) rồi chụp; mặc định 1 trang */
  function savePdf(poster, name, orient, pages){
    pages = pages || [function(){}];
    return load(LIB.pdf).then(function(){
      var pdf = new window.jspdf.jsPDF({ orientation: orient || 'landscape', unit: 'mm', format: 'a4' });
      var pw = orient === 'portrait' ? 210 : 297, ph = orient === 'portrait' ? 297 : 210;
      var i = 0;
      function next(){
        if (i >= pages.length) { pdf.save(name + '.pdf'); return; }
        pages[i]();
        return canvas(poster).then(function(cv){
          if (i) pdf.addPage();
          var k = Math.min(pw / cv.width, ph / cv.height), w = cv.width * k, h = cv.height * k;
          pdf.addImage(cv.toDataURL('image/jpeg', 0.93), 'JPEG', (pw - w) / 2, (ph - h) / 2, w, h);
          i++; return next();
        });
      }
      return next();
    });
  }
  function need(){ return false; }

  /* contenteditable: dán chữ thường, Enter tạo đoạn mới */
  document.addEventListener('paste', function(e){
    if (!e.target.closest || !e.target.closest('[contenteditable]')) return;
    e.preventDefault(); document.execCommand('insertText', false, (e.clipboardData || window.clipboardData).getData('text'));
  });

  /* ---------- Gói trả phí: mã kích hoạt, khóa logo ---------- */
  var KL = 'rmonos-ban-quyen', M_CHON = 0;
  var SP = { 'phieu-su-kien': ['Phiếu học tập theo chủ đề, mùa và sự kiện', '99.000đ'], 'tao-hinh-nang-cao': ['Tạo hình nâng cao', '99.000đ'], 'ke-hoach-thang': ['Kế hoạch tháng và tuần', '99.000đ/tháng'], 'chung-nhan': ['Chứng nhận cho bé có ảnh', '99.000đ'], 'ke-hoach-tuan': ['Kế hoạch tuần', '99.000đ'], 'giao-an-thang': ['Giáo án chi tiết 1 tháng', '199.000đ/tháng'], 'giao-an-ngay': ['Combo giáo án năm trọn gói', '1.990.000đ'], 'theo-doi-hoc-phi': ['Bảng tính học phí tự động', '999.000đ'], 'khung-luong': ['Bảng tính lương tự động', '680.000đ'], 'nhan-xet-be': ['Phiếu nhận xét bé', '99.000đ'], 'the-hoc': ['Bộ thẻ học theo chủ đề', '99.000đ'], 'kich-ban-mc': ['Kịch bản MC sự kiện', '99.000đ'], 'phieu-bai-tap': ['Phiếu bé làm quen chữ cái và toán', '99.000đ'], 'phieu-chu-cai': ['Phiếu bé làm quen chữ cái', '99.000đ'], 'phieu-toan': ['Phiếu bé làm quen với toán', '99.000đ'], 'the-ba-phan': ['Bộ thẻ Montessori', '199.000đ'], 'the-ngon-ngu': ['Bộ Thẻ Ngôn Ngữ', '199.000đ'], 'the-toan': ['Bộ Thẻ Toán', '99.000đ'], 'the-van-hoa': ['Sinh nhật Montessori', '99.000đ'], 'thanh-vien-gv': ['RMON Plus 1 năm', '299.000đ'], 'thanh-vien-vang': ['RMON Pro 1 năm', '599.000đ'] };
  /* Thẻ thành viên 1 năm (sửa danh sách tại đây):
     RMON Plus 299K mở mọi công cụ giá dưới 100K; RMON Pro 599K mở mọi công cụ của giáo viên (và cả công cụ dưới 100K) */
  /* Bộ chuyên môn (KH_SP: kế hoạch tháng, tuần, giáo án) bán riêng, KHÔNG nằm trong RMON Plus/Pro (chốt 09/11/2026) */
  var KH_SP = ['ke-hoach-thang', 'ke-hoach-tuan', 'giao-an-thang', 'giao-an-ngay'];
  var GV_SP = ['phieu-su-kien', 'tao-hinh-nang-cao', 'chung-nhan', 'nhan-xet-be', 'the-hoc', 'kich-ban-mc', 'phieu-bai-tap', 'phieu-chu-cai', 'phieu-toan', 'the-ba-phan', 'the-ngon-ngu', 'the-toan', 'the-van-hoa'];
  function gia(sp){ return +(((SP[sp] || [])[1] || '').replace(/\D/g, '')) || 0; }
  function duoi100(sp){ var g = gia(sp); return g > 0 && g < 100000 && !/^thanh-vien/.test(sp) && KH_SP.indexOf(sp) < 0; }
  var GOI = { 'thanh-vien-vang': { ten: 'RMON Pro', mo: function(sp){ return GV_SP.indexOf(sp) > -1 || duoi100(sp); } },
              'thanh-vien-gv':   { ten: 'RMON Plus', mo: duoi100 } };
  var TV = 'thanh-vien-gv';
  /* Hạn dùng (chốt 02/11/2026): công cụ mở bằng mã và thẻ thành viên dùng 1 năm kể từ ngày kích hoạt;
     file Excel khách tự dùng (FILE_SP) mua đứt, tính theo lượt tải. File đã tải về luôn dùng được. */
  var FILE_SP = ['theo-doi-hoc-phi', 'khung-luong'];
  function lic(){ return get(KL); }
  function hetHan(l){ l = l || lic(); var h = l && (l.het || l.tv_het); return h ? new Date(h) : null; }
  function conHan(l){ var h = hetHan(l); return !h || h > new Date(); }
  function ngay(d){ return d.toLocaleDateString('vi-VN'); }
  function goiCua(l){ l = l || lic(); if (!(l && l.san_pham)) return ''; return ['thanh-vien-vang', 'thanh-vien-gv'].filter(function(k){ return l.san_pham.indexOf(k) > -1; })[0] || ''; }
  function laTV(l){ l = l || lic(); var g = goiCua(l); return g && conHan(l) ? g : ''; }
  /* Gói gồm gói (chốt 08/11/2026): mã Kế hoạch tháng mở cả Kế hoạch tuần; combo giáo án năm mở KH tháng, tuần, giáo án tháng */
  var KEM = { 'ke-hoach-thang': ['ke-hoach-tuan'], 'giao-an-ngay': ['ke-hoach-thang', 'ke-hoach-tuan', 'giao-an-thang'] };
  function coSp(l, sp){ return l.san_pham.indexOf(sp) > -1 || Object.keys(KEM).some(function(k){ return l.san_pham.indexOf(k) > -1 && KEM[k].indexOf(sp) > -1; }); }
  function owns(){ return true; }
  /* mã có gói này (hoặc thẻ thành viên mở gói này) nhưng đã hết hạn */
  function quaHan(sp){ var l = lic(); if (!(l && l.san_pham) || conHan(l)) return false; var g = goiCua(l); return coSp(l, sp) || !!(g && GOI[g].mo(sp)); }
  /* ---------- Bộ chuyên môn mở theo tháng (chốt 09/11/2026) ----------
     - Kế hoạch tháng mới phát hành ngày 25 của tháng trước (tháng 9 mở 25/8).
     - Mã Kế hoạch tháng và tuần (99K) và Giáo án tháng (199K): mỗi lần mua mở 1 tháng, vẫn dùng 1 mã chính;
       mua tháng sau thì nhập mã mới vào ô "Thêm tháng", tháng đó được cộng vào mã chính (bảng os_ma_thang).
     - Combo giáo án năm (giao-an-ngay): 1 mã mở mọi tháng của năm học, tháng nào phát hành thì tải được tháng đó.
     - Kế hoạch tuần đi cùng Kế hoạch tháng. Mã cũ bán trước 09/11/2026 được giữ quyền cả năm (đánh dấu ca-nam). */
  var NAM_HOC = 2026, THANG_NH = [9, 10, 11, 12, 1, 2, 3, 4, 5];
  function phatHanh(m){ return new Date(m >= 8 ? NAM_HOC : NAM_HOC + 1, m - 2, 25); }
  function thangMoi(){ var now = new Date(), r = THANG_NH[0]; THANG_NH.forEach(function(m){ if (phatHanh(m) <= now) r = m; }); return r; }
  /* Tháng đã có bản mới (soạn theo chương trình mới, chị Hằng đã duyệt). Soạn xong tháng nào thì thêm số tháng vào đây:
     tháng đó tự hiện ra và tự mở tải từ ngày 25 tháng trước. Tháng 11, 12 mở sẵn (chốt 11/11/2026). */
  var THANG_MOI = { kh: [9, 10, 11, 12, 1, 2, 3, 4, 5], ga: [9, 10, 11, 12, 1, 2, 3, 4, 5] };
  function thangHien(){ return [9, 10, 11, 12, 1, 2, 3, 4, 5]; }
  function gocKH(sp){ return sp === 'ke-hoach-tuan' ? 'ke-hoach-thang' : sp; }
  function laTheoThang(sp){ return gocKH(sp) === 'ke-hoach-thang' || sp === 'giao-an-thang'; }
  function coCombo(l){ return l && l.san_pham && l.san_pham.indexOf('giao-an-ngay') > -1; }
  function dsThang(sp){ var l = lic(); return l && l.thang ? l.thang[gocKH(sp)] : null; }
  /* '' = được tải; 'chua-mua'; 'chua-ph' = tháng chưa phát hành; 'cho' = đang hỏi máy chủ; 'ngoai' = mã chưa mở tháng này */
  function moThang(sp, m){
    var l = lic();
    if (!owns(sp)) return 'chua-mua';
    if (KH_SP.indexOf(sp) < 0 || coCombo(l) || !laTheoThang(sp)) return '';
    if (sp === 'ke-hoach-tuan' && l.san_pham.indexOf('ke-hoach-tuan') > -1) return '';
    var t = dsThang(sp);
    if (t === 'ca-nam') return '';
    if (!t) { layThang(sp); return 'cho'; }
    return t.indexOf(m) > -1 ? '' : 'ngoai';
  }
  function ngayPH(m){ var d = phatHanh(m); return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear(); }
  function loiThang(){ return ''; }
  var dangLay = {};
  function layThang(sp, them){
    var l = lic(), g = gocKH(sp); if (!(l && l.ma) || (dangLay[g] && !them)) return Promise.resolve();
    dangLay[g] = 1;
    var body = { p_ma: l.ma, p_sdt: l.sdt, p_sp: g, p_thang: thangMoi() };
    var call = them ? rpc('os_thang_them', Object.assign(body, { p_ma_moi: them.ma, p_thang: them.m })) : rpc('os_thang', body);
    return call.then(function(r){
      dangLay[g] = 0; var x = lic(); if (!x) return r;
      if (r && r.ok) { x.thang = x.thang || {}; x.thang[g] = r.thang; put(KL, x); subs.forEach(function(f){ f(P); }); }
      return r;
    }, function(){ dangLay[g] = 0; return { ok: false, loi: 'Mất mạng, anh chị thử lại nhé.' }; });
  }
  function goiMo(sp){ return duoi100(sp) ? 'thanh-vien-gv' : GV_SP.indexOf(sp) > -1 ? 'thanh-vien-vang' : ''; }
  /* Hạn dùng của mã: hỏi máy chủ khi kích hoạt và mỗi ngày một lần */
  function tvHan(force){
    var l = lic(); if (!(l && l.ma)) return Promise.resolve();
    /* mã đã hết hạn thì hỏi lại mỗi lần mở trang, để chị gia hạn xong là khách dùng được ngay */
    if (!force && l.tv_xem && Date.now() - l.tv_xem < 864e5 && conHan(l)) return Promise.resolve();
    var a = rpc('os_han', { p_ma: l.ma, p_sdt: l.sdt }).then(function(r){ var x = lic(); if (!x || !r || !r.ok) return; x.het = r.het_han; x.luot = { toi_da: r.luot_toi_da, da_tai: r.da_tai || {} }; put(KL, x); }, function(){});
    var b = goiCua(l) ? rpc('os_tv_han', { p_ma: l.ma, p_sdt: l.sdt }).then(function(r){ var x = lic(); if (!x || !r || !r.ok) return; x.tv_het = r.het_han; put(KL, x); }, function(){}) : Promise.resolve();
    return Promise.all([a, b]).then(function(){ var x = lic(); if (x) { x.tv_xem = Date.now(); put(KL, x); } subs.forEach(function(f){ f(P); }); });
  }
  /* Số điện thoại: khách hay gõ thừa số 0 (00971…), đầu +84 hoặc thiếu số 0 đầu */
  function chuanSdt(v){ var s = String(v || '').replace(/\D/g, ''); if (/^84\d{9}$/.test(s)) s = '0' + s.slice(2); else if (/^00+\d{9}$/.test(s)) s = '0' + s.replace(/^0+/, ''); else if (/^[1-9]\d{8}$/.test(s)) s = '0' + s; return s; }
  function rpc(fn, body){
    return fetch(LEAD.url.replace('/os_khach', '/rpc/' + fn), { method: 'POST', headers: { apikey: LEAD.key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function(r){ return r.json(); });
  }
  /* Thiết bị: mỗi trình duyệt một mã nhận diện; mỗi mã kích hoạt dùng tối đa 3 thiết bị (máy chủ đếm) */
  function tbId(){ var t = get('rmonos-tb'); if (t && t.id) return t.id; var id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'tb-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12); put('rmonos-tb', { id: id }); return id; }
  function tbTen(){ var u = navigator.userAgent, h = /iPhone|iPad/.test(u) ? 'iPhone/iPad' : /Android/.test(u) ? 'Android' : /Mac/.test(u) ? 'Mac' : /Windows/.test(u) ? 'Windows' : 'Máy khác', b = /Zalo/i.test(u) ? 'Zalo' : /FBAN|FBAV/.test(u) ? 'Facebook' : /Edg\//.test(u) ? 'Edge' : /CriOS|Chrome/.test(u) ? 'Chrome' : /Safari/.test(u) ? 'Safari' : /Firefox/.test(u) ? 'Firefox' : 'Trình duyệt'; return h + ' · ' + b; }
  /* ok(true) khi thiết bị hợp lệ; máy chủ chưa có hàm (chưa chạy SQL) hay mất mạng thì cho qua */
  function tbDangKy(ma, sdt){
    return rpc('os_thiet_bi', { p_ma: ma, p_sdt: sdt, p_tb: tbId(), p_ten: tbTen() }).then(function(r){
      if (r && r.ok === false && r.loi) return r.loi;
      return null;
    }, function(){ return null; });
  }
  /* Khi đã có nội bộ: dùng đúng tên trường, logo đã gắn với mã, không cho đổi */
  function applyLic(){ var l = lic(); if (!l) return; P.name = l.truong; P.logo = l.logo; P.locked = l.ma; macDinh(); subs.forEach(function(f){ f(P); }); }
  function licenseBox(el){ if (el) el.innerHTML = ""; return; }
  function _oldLicenseBox(el, sp, onOk){
    paidPage = true;
    var info = SP[sp] || [sp, ''];
    function render(){
      var l = lic();
      if (owns(sp)) {
        var laFile = FILE_SP.indexOf(sp) > -1 && l.san_pham.indexOf(sp) > -1, h = hetHan(l), han = '';
        if (laFile) { var lt = l.luot || {}, toi = lt.toi_da || 3, da = (lt.da_tai || {})[sp] || 0; han = 'Đã tải ' + da + '/' + toi + ' lượt · '; }
        else if (h) han = 'Dùng đến ' + ngay(h) + ' · ';
        el.className = 'lic-box ok';
        var thang = '';
        if (KH_SP.indexOf(sp) > -1 && coCombo(l)) thang = 'Combo năm trọn gói: mở cả năm học · ';
        else if (laTheoThang(sp) && !(sp === 'ke-hoach-tuan' && l.san_pham.indexOf('ke-hoach-tuan') > -1)) {
          var ds = dsThang(sp); if (!ds) layThang(sp);
          thang = ds === 'ca-nam' ? 'Mở cả năm học · ' : ds ? 'Đang mở tháng ' + ds.join(', ') + ' · ' : '';
        }
        el.innerHTML = '<b>' + (l.san_pham.indexOf(sp) < 0 && laTV(l) ? GOI[laTV(l)].ten + ' · ' : 'Cấp phép cho ') + esc(l.truong) + '</b><span>' + thang + han + 'Mã ' + esc(l.ma) + ' · mọi file tải về mang tên và logo của trường.</span>' + (window.RMON_NHOM ? window.RMON_NHOM.nho() : '');
        if (laTheoThang(sp) && !coCombo(l) && dsThang(sp) !== 'ca-nam') {
          var fm = document.createElement('form'); fm.className = 'lic-form'; fm.noValidate = true;
          fm.innerHTML = '<input placeholder="Thêm tháng: nhập mã mới RM-…" autocomplete="off"><button class="btn small" type="submit">Thêm tháng</button><p class="lic-msg" aria-live="polite"></p>';
          fm.addEventListener('submit', function(e){
            e.preventDefault(); var mm = fm.querySelector('.lic-msg'), mo = fm.querySelector('input').value.trim();
            if (!mo) { mm.textContent = 'Anh chị nhập mã mới vừa nhận nhé.'; return; }
            var m = M_CHON || thangMoi();
            mm.textContent = 'Đang thêm tháng ' + m + '…';
            layThang(sp, { ma: mo, m: m }).then(function(r){ mm.textContent = r && r.ok ? 'Đã thêm tháng ' + m + ' vào mã ' + l.ma + '.' : (r && r.loi) || 'Chưa thêm được, anh chị thử lại nhé.'; if (r && r.ok) render(); });
          });
          el.appendChild(fm);
        }
        var pf = document.getElementById('mau-profile'); if (pf) pf.hidden = true;
        return;
      }
      if (quaHan(sp)) {
        var g0 = l.san_pham.indexOf(sp) > -1 ? sp : goiCua(l);
        el.className = 'lic-box';
        el.innerHTML = '<div><b>Mã ' + esc(l.ma) + ' đã hết hạn ngày ' + ngay(hetHan(l)) + '</b><span>Các file anh chị đã tải về vẫn dùng bình thường. Gia hạn thêm 1 năm để tạo file mới mang logo ' + esc(l.truong) + '.</span></div>' +
          '<a class="btn cta small" href="van-hoa-quy-trinh.html#' + g0 + '">Gia hạn ' + ((SP[g0] || [])[1] || '') + '/năm</a>' +
          '<a class="btn ghost small" href="https://zalo.me/0981810826" target="_blank" rel="noopener">Nhắn Zalo Mầm Xanh Preschool</a>';
        if (window.RMTD) window.RMTD.ghi('het_han', sp);
        var pf2 = document.getElementById('mau-profile'); if (pf2) pf2.hidden = true;
        return;
      }
      el.className = 'lic-box';
      el.innerHTML = '<div><b>Bản xem trực tiếp</b><span>Gói <b>' + info[0] + ' ' + info[1] + '</b>: chuyển khoản, Mầm Xanh Preschool gửi mã về số điện thoại của anh chị. Nhập mã để tải file đầy đủ mang logo trường.</span></div>' +
        '<a class="btn cta small" href="van-hoa-quy-trinh.html#' + sp + '">Mua gói ' + info[1] + '</a>' +
        (goiMo(sp) === 'thanh-vien-gv' ? '<a class="btn ghost small" href="van-hoa-quy-trinh.html#thanh-vien-gv">RMON Plus 299K/năm: mở mọi công cụ dưới 100K</a>' : goiMo(sp) ? '<a class="btn ghost small" href="van-hoa-quy-trinh.html#thanh-vien-vang">RMON Pro 599K/năm: mở mọi công cụ giáo viên</a>' : '') +
        '<form class="lic-form" novalidate><input id="lic-ma" placeholder="Mã kích hoạt RM-…" autocomplete="off"><input id="lic-sdt" type="tel" inputmode="numeric" placeholder="Số điện thoại đã đăng ký"><button class="btn small" type="submit">Kích hoạt</button><p class="lic-msg" aria-live="polite"></p></form>';
      var pre = get('rmonos-ma-cho'); if (pre) { el.querySelector('#lic-ma').value = pre.ma || ''; el.querySelector('#lic-sdt').value = pre.sdt || ''; }
      var tl = get('rmonos-tb-loi'); if (tl && tl.loi) { el.querySelector('.lic-msg').textContent = tl.loi; try { localStorage.removeItem('rmonos-tb-loi'); } catch (e) {} }
      el.querySelector('form').addEventListener('submit', function(e){
        e.preventDefault();
        var m = el.querySelector('.lic-msg'), ma = el.querySelector('#lic-ma').value.replace(/\s/g, '').toUpperCase(), sdt = chuanSdt(el.querySelector('#lic-sdt').value);
        if (!ma || !/^0\d{9}$/.test(sdt)) { m.textContent = 'Anh chị nhập mã và số điện thoại 10 số nhé.'; return; }
        function done(r){
          m.textContent = 'Đang kiểm tra thiết bị…';
          tbDangKy(r.ma, sdt).then(function(loi){ if (loi) { m.textContent = loi; return; } luu(r); });
        }
        function luu(r){
          var old = lic(), sps = [];
          if (old && old.ma === r.ma) sps = old.san_pham || [];
          r.san_pham.forEach(function(x){ if (sps.indexOf(x) < 0) sps.push(x); });
          put(KL, { ma: r.ma, sdt: sdt, san_pham: sps, truong: r.truong, logo: r.logo });
          applyLic(); render(); if (window.RMTD) window.RMTD.ghi('kich_hoat', sp); if (onOk) onOk();
          tvHan(true).then(render);
        }
        function fail(){ m.textContent = 'Mất mạng, anh chị thử lại nhé.'; }
        function ask(ok){
          var box = document.createElement('div'); box.className = 'gate';
          box.innerHTML = '<div class="gate-card lic-ask"><p class="eyebrow">Xác nhận nội bộ</p><h3>Tài liệu này sẽ mang tên trường anh chị</h3>' +
            '<div class="lic-prev"><span class="lp-logo"><img src="' + P.logo + '" alt=""></span><b>' + esc(P.name) + '</b></div>' +
            '<p class="gate-sub">Logo và tên trường sẽ được gắn cùng mã này, để mọi tài liệu tải về luôn là của riêng trường mình. Sau khi kích hoạt sẽ không đổi được nữa, anh chị kiểm tra lại giúp Mầm Xanh Preschool một chút nhé.</p>' +
            '<div class="toolbar"><button class="btn cta" type="button" data-ok>Đúng rồi, kích hoạt</button><button class="btn ghost" type="button" data-no>Để tôi sửa lại</button></div></div>';
          document.body.appendChild(box);
          box.addEventListener('click', function(e){
            if (e.target.closest('[data-ok]')) { box.remove(); ok(); }
            else if (e.target.closest('[data-no]') || e.target === box) box.remove();
          });
        }

        m.textContent = 'Đang kiểm tra…';
        /* Mã đã kích hoạt trước đó (máy khác, trình duyệt khác): mở lại ngay với logo, tên trường đã khóa */
        rpc('os_kich_hoat', { p_ma: ma, p_sdt: sdt, p_truong: '', p_logo: '' }).then(function(r){
          if (r && r.ok) { done(r); return; }
          if (!r || !/tên trường và logo/.test(r.loi || '')) { m.textContent = (r && r.loi) || 'Chưa kích hoạt được, anh chị thử lại nhé.'; return; }
          /* Mã mới: cần tên trường và logo để khóa vào mã */
          if (!P.name || !coLogo()) { m.textContent = 'Anh chị điền tên trường và tải logo của trường ở bên dưới giúp Mầm Xanh Preschool nhé, để tài liệu mang đúng dấu ấn của trường mình.'; return; }
          m.textContent = '';
          ask(function(){ m.textContent = 'Đang kích hoạt…'; shrink(P.logo, function(lg){ P.logo = lg; rpc('os_kich_hoat', { p_ma: ma, p_sdt: sdt, p_truong: P.name, p_logo: lg }).then(function(x){
            if (!x || !x.ok) { m.textContent = (x && x.loi) || 'Chưa kích hoạt được, anh chị thử lại nhé.'; return; }
            done(x);
          }, fail); }); });
        }, fail);
      });
    }
    render(); subs.push(render); return { refresh: render };
  }
  if (lic()) { applyLic(); setTimeout(function(){ tvHan(false); }, 1500);
    /* kiểm tra thiết bị mỗi lần mở trang: thiết bị bị gỡ thì phải kích hoạt lại */
    setTimeout(function(){ var l = lic(); if (!l) return; tbDangKy(l.ma, l.sdt).then(function(loi){ if (!loi) return; try { localStorage.removeItem(KL); } catch (e) {} put('rmonos-tb-loi', { loi: loi }); location.reload(); }); }, 2500); }

  window.MAU = { P: P, esc: esc, capPhep: capPhepTxt, docxWm: docxWm, on: function(f){ subs.push(f); }, save: saveP, profileForm: profileForm, logo: logoHtml, logoMau: LOGO_MAU, logoTai: logoTai, coLogo: coLogo, fit: fit,
    gate: gate, need: need, owns: owns, moThang: moThang, loiThang: loiThang, phatHanh: phatHanh, thangHien: thangHien, ngayPH: ngayPH, chonThang: function(m){ M_CHON = m; }, KH_SP: KH_SP, quaHan: quaHan, han: tvHan, paid: function(){ return paidPage; }, laTV: laTV, GOI: GOI, GV_SP: GV_SP, licenseBox: licenseBox, tb: tbId, SP: SP, png: savePng, pdf: savePdf, canvas: canvas, sign: sign, brand: brand, slug: slug, load: load, get: get, put: put };
})();
