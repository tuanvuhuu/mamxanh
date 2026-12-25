/* Đưa kết quả tới đúng chỗ khách đang xem sau mỗi lần bấm */
(function(){
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function navH(){ var n = document.querySelector('.nav'); return n ? n.getBoundingClientRect().height : 0; }
  function visible(el){
    var r = el.getBoundingClientRect(), top = navH() + 8, bottom = window.innerHeight;
    return r.top >= top - 4 && r.top < bottom - 80;
  }
  function show(el){
    if (!el || el.hidden) return;
    if (visible(el)) return;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  function later(fn){ setTimeout(fn, 60); }

  /* Menu trên điện thoại kéo ngang: đưa mục đang xem vào giữa tầm nhìn */
  var nv = document.querySelector('.nav nav'), cur = nv && nv.querySelector('[aria-current="page"]');
  if (nv && cur && nv.scrollWidth > nv.clientWidth) nv.scrollLeft = Math.max(0, cur.offsetLeft - nv.offsetLeft - (nv.clientWidth - cur.offsetWidth) / 2);

  /* 10 mẫu tin nhắn: chọn tình huống thì cuộn tới khung tin nhắn */
  var tp = document.getElementById('tp');
  if (tp) tp.addEventListener('change', function(e){
    if (e.target && e.target.name === 'tpl') later(function(){ show(document.getElementById('tpl-out')); });
  });

  /* Lịch vận hành: bấm tháng thì cuộn tới việc của tháng đó */
  var months = document.querySelector('.months');
  if (months) months.addEventListener('click', function(e){
    if (e.target.closest('button')) later(function(){ show(document.getElementById('mout')); });
  });

  /* Khám sức khỏe tài chính: trả lời xong câu nào thì đưa tới câu chưa trả lời kế tiếp, đủ 10 câu thì đưa tới kết quả */
  var quiz = document.getElementById('quiz');
  if (quiz) {
    var qs = [].slice.call(quiz.querySelectorAll('fieldset.q'));
    function mark(){
      var next = null;
      qs.forEach(function(q){
        var done = !!q.querySelector('input:checked');
        q.classList.toggle('answered', done);
        q.classList.remove('next');
        if (!done && !next) next = q;
      });
      if (next) next.classList.add('next');
      return next;
    }
    mark();
    quiz.addEventListener('change', function(e){
      var cur = e.target.closest('fieldset.q');
      var next = mark();
      later(function(){
        if (!next) { show(document.getElementById('out')); return; }
        var after = cur && qs.indexOf(next) > qs.indexOf(cur);
        if (after) show(next);
      });
    });
  }

  /* Tính hòa vốn: kết quả tự tính khi gõ, hiện nút nổi để nhảy tới kết quả khi nó nằm ngoài màn hình */
  var bk = document.getElementById('bk'), out = bk && document.getElementById('out');
  if (bk && out && 'IntersectionObserver' in window) {
    var peek = document.createElement('button');
    peek.type = 'button'; peek.className = 'peek'; peek.hidden = true;
    peek.innerHTML = '<b></b><span>Xem kết quả ↓</span>';
    document.body.appendChild(peek);
    var outVisible = true, touched = false;
    function refresh(){
      var big = out.querySelector('.big');
      peek.querySelector('b').textContent = big ? big.textContent : 'Kết quả';
      peek.hidden = outVisible || !touched;
    }
    new IntersectionObserver(function(es){ outVisible = es[0].isIntersecting; refresh(); }, { threshold: 0.25 }).observe(out);
    bk.addEventListener('input', function(){ touched = true; later(refresh); });
    peek.addEventListener('click', function(){ out.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); });
  }

  /* Thanh toán: trên điện thoại, chọn sản phẩm xong thì đưa tới bước nhập số điện thoại */
  var pay = document.getElementById('payform');
  if (pay) pay.addEventListener('change', function(e){
    if (e.target.name === 'sp' && window.innerWidth <= 860) later(function(){ show(pay.querySelector('h3:nth-of-type(2)')); });
  });
})();

/* Nút quay lại ở đầu mọi trang công cụ (trang có dòng nhãn nhỏ dẫn về trang mục) */
(function(){
  var eb = document.querySelector('.hero .eyebrow'), home = eb && eb.querySelector('a[href]');
  if (!eb || !home || document.querySelector('.back-btn')) return;
  var st = document.createElement('style');
  st.textContent = '.back-btn{display:inline-flex;align-self:flex-start;width:max-content;align-items:center;gap:6px;margin:0 0 10px;padding:7px 14px 7px 10px;border:1.5px solid var(--line,#d7e3e1);border-radius:999px;background:var(--surface,#fff);color:var(--ink,#10292e);font:600 .88rem var(--body,inherit);text-decoration:none;cursor:pointer}' +
    '.back-btn:hover{border-color:var(--mint,#2a9d8f)}.back-btn svg{width:16px;height:16px}';
  document.head.appendChild(st);
  var b = document.createElement('a');
  b.className = 'back-btn'; b.href = home.getAttribute('href');
  b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Quay lại';
  b.addEventListener('click', function(e){
    var ref = document.referrer;
    if (ref && ref.indexOf(location.host) > -1 && history.length > 1) { e.preventDefault(); history.back(); }
  });
  eb.parentNode.insertBefore(b, eb);
})();

/* === Menu + Submenu dropdown & Icon thẻ tự động cho Mầm Xanh Preschool === */
(function(){
  var ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    coin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M14.5 9.5a2.5 2.5 0 0 0-5 0c0 1.5 2.5 2 2.5 2s2.5.5 2.5 2a2.5 2.5 0 0 1-5 0"/><line x1="12" y1="6" x2="12" y2="18"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
    utensils: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>',
    msg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
    flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/></svg>'
  };

  function iconFor(href){
    if (/van-hoa/.test(href)) return ['heart', 'ic-warm'];
    if (/ke-hoach-nam|ke-hoach-hoc/.test(href)) return ['cal', 'ic-green'];
    if (/ke-hoach-tuan/.test(href)) return ['cal', 'ic-green'];
    if (/giao-an-khoa/.test(href)) return ['flask', 'ic-teal'];
    if (/giao-an/.test(href)) return ['book', 'ic-green'];
    if (/luong|hoc-phi|hoa-von|tai-chinh/.test(href)) return ['coin', 'ic-warm'];
    if (/checklist|ho-so|dieu-kien|du-gio/.test(href)) return ['check', 'ic-green'];
    if (/thuc-don/.test(href)) return ['utensils', 'ic-warm'];
    if (/tin-nhan/.test(href)) return ['msg', 'ic-teal'];
    if (/khen|chung-nhan/.test(href)) return ['star', 'ic-warm'];
    if (/to-mau|tao-hinh|banner|trang-tri/.test(href)) return ['palette', 'ic-warm'];
    if (/the-|tro-choi|phieu-/.test(href)) return ['grid', 'ic-green'];
    return ['doc', 'ic-green'];
  }

  /* 1. Gắn icon cho toàn bộ thẻ .mx-tool */
  document.querySelectorAll('.mx-tool').forEach(function(card){
    if (card.querySelector('.mx-ic')) return;
    var info = iconFor(card.getAttribute('href') || '');
    var ic = document.createElement('span');
    ic.className = 'mx-ic ' + info[1];
    ic.setAttribute('aria-hidden', 'true');
    ic.innerHTML = ICONS[info[0]];
    card.insertBefore(ic, card.firstChild);
  });

  /* 2. Xây dựng Menu + Submenu thống nhất */
  var nav = document.querySelector('.nav nav');
  if (!nav) return;
  var curFile = (location.pathname.split('/').pop() || 'index.html');
  if (curFile.indexOf('.') < 0) curFile += '.html';

  var MENU = [
    { label: 'Trang chủ', href: 'index.html', icon: 'home', match: ['index.html'] },
    { label: 'Văn hoá & Quy trình', href: 'van-hoa-quy-trinh.html', icon: 'heart', match: ['van-hoa-quy-trinh.html'] },
    { label: 'Chuyên môn', href: 'ke-hoach-tuan.html', icon: 'book',
      match: ['ke-hoach-nam-hoc.html','ke-hoach-hoc-tap.html','ke-hoach-tuan.html','giao-an.html','giao-an-khoa-hoc.html','phieu-du-gio.html','nhan-xet-be.html'],
      sub: [
        ['ke-hoach-nam-hoc.html', 'Kế hoạch năm học', 'Khung 9 tháng · 5 nhóm lớp'],
        ['ke-hoach-tuan.html', 'Kế hoạch tuần (5 lớp)', 'Dew · Leaf · Cloud · River · Mountain'],
        ['giao-an.html', 'Giáo án chi tiết T2–T6', 'Xem & tải file Word theo tuần/tháng'],
        ['giao-an-khoa-hoc.html', '10 Giáo án khoa học vui', 'Khám phá & thí nghiệm cho bé'],
        ['phieu-du-gio.html', 'Phiếu dự giờ giáo viên', 'Chấm điểm & góp ý tiết dạy'],
        ['nhan-xet-be.html', 'Phiếu nhận xét bé', 'Nhận xét theo tháng & độ tuổi']
      ]
    },
    { label: 'Quản lý', href: 'quan-ly.html', icon: 'coin',
      match: ['quan-ly.html','bang-tinh-luong.html','theo-doi-hoc-phi.html','hoa-von.html','suc-khoe-tai-chinh.html','lich-van-hanh.html','lich-nghi-le.html','ho-so-nhom-lop.html','checklist-mo-truong.html','dieu-kien-mo-lop.html','thuc-don.html'],
      sub: [
        ['bang-tinh-luong.html', 'Bảng tính lương tự động', 'Tính lương, BH, phiếu lương & CSV'],
        ['theo-doi-hoc-phi.html', 'Theo dõi học phí & QR', 'Thu học phí, tiền ăn & phiếu báo'],
        ['hoa-von.html', 'Tính điểm hòa vốn', 'Ước tính số trẻ & chi phí'],
        ['suc-khoe-tai-chinh.html', 'Sức khỏe tài chính', '10 câu kiểm tra dòng tiền'],
        ['lich-van-hanh.html', 'Lịch vận hành 12 tháng', 'Đầu việc quản lý theo tháng'],
        ['lich-nghi-le.html', 'Lịch nghỉ lễ năm học', 'Thông báo nghỉ có logo trường'],
        ['ho-so-nhom-lop.html', 'Checklist hồ sơ nhóm lớp', '40 đầu mục hồ sơ chuẩn'],
        ['checklist-mo-truong.html', 'Checklist mở trường', '30 việc chuẩn bị cơ sở'],
        ['dieu-kien-mo-lop.html', 'Điều kiện mở lớp', 'Tra cứu diện tích & sĩ số'],
        ['thuc-don.html', 'Thực đơn tuần bán trú', 'Lên thực đơn 5 ngày có logo']
      ]
    },
    { label: 'Kho công cụ', href: 'qua-tang.html', icon: 'grid', wide: true,
      match: ['qua-tang.html','giay-tieu-de.html','thu-moi.html','mau-tin-nhan.html','giay-khen.html','chung-nhan.html','kich-ban-su-kien.html','banner.html','phieu-chu-cai.html','phieu-toan.html','phieu-bai-tap.html','phieu-su-kien.html','to-mau.html','tao-hinh.html','the-hoc.html','the-ngon-ngu.html','the-van-hoa.html','tro-choi.html','trang-tri-lop.html'],
      sub: [
        ['giay-tieu-de.html', 'Giấy tiêu đề mang logo', 'Xuất Word / PDF / Ảnh'],
        ['thu-moi.html', 'Thư mời phụ huynh', 'Thiệp màu nước có logo'],
        ['mau-tin-nhan.html', '10 mẫu tin nhắn Zalo', 'Chép nhanh gửi ba mẹ'],
        ['giay-khen.html', 'Giấy khen cho bé', 'In hàng loạt cả lớp'],
        ['chung-nhan.html', 'Chứng nhận có ảnh bé', 'Lễ tốt nghiệp & khen thưởng'],
        ['kich-ban-su-kien.html', 'Kịch bản MC sự kiện', 'Lời dẫn lễ hội quanh năm'],
        ['banner.html', 'Banner & Ảnh bìa', 'Tuyển sinh & sự kiện'],
        ['phieu-chu-cai.html', 'Phiếu chữ cái A4', '29 chữ cái tiếng Việt'],
        ['phieu-toan.html', 'Phiếu làm quen toán', 'Đếm, so sánh, hình học'],
        ['phieu-bai-tap.html', 'Phiếu bài tập chủ đề', 'Luyện tập theo tháng'],
        ['phieu-su-kien.html', 'Phiếu sự kiện lễ hội', 'Trung thu, Noel, Tết, 8/3'],
        ['to-mau.html', 'Tranh tô màu cho bé', 'Nét rõ dễ tô'],
        ['tao-hinh.html', 'Phiếu tạo hình cắt dán', 'Thủ công theo mùa'],
        ['the-hoc.html', 'Bộ thẻ học chủ đề', 'Thẻ hình từ vựng'],
        ['the-ngon-ngu.html', 'Bộ thẻ Ngôn ngữ', 'Thẻ 3 phần & đồng dao'],
        ['the-van-hoa.html', 'Thẻ Văn hóa & Sinh nhật', 'Vòng tròn mặt trời'],
        ['tro-choi.html', 'Kho trò chơi lớp học', 'Vận động & tỉnh thức'],
        ['trang-tri-lop.html', 'Nhãn góc & Trang trí', 'Bảng tên góc chơi']
      ]
    }
  ];

  nav.className = 'mx-nav';
  nav.innerHTML = MENU.map(function(m){
    var active = m.match.indexOf(curFile) > -1;
    if (!m.sub) {
      return '<a class="mx-ni" href="' + m.href + '"' + (active ? ' aria-current="page"' : '') + '><span class="mx-ni-ic">' + ICONS[m.icon] + '</span><span>' + m.label + '</span></a>';
    }
    var subHtml = m.sub.map(function(s){
      var ic = iconFor(s[0]);
      var sc = curFile === s[0] ? ' class="on"' : '';
      return '<a href="' + s[0] + '"' + sc + '><span class="mx-sub-ic ' + ic[1] + '">' + ICONS[ic[0]] + '</span><span><b>' + s[1] + '</b><small>' + s[2] + '</small></span></a>';
    }).join('');
    return '<div class="mx-dd' + (m.wide ? ' wide' : '') + '">' +
      '<button type="button" class="mx-ni mx-dd-btn"' + (active ? ' aria-current="page"' : '') + ' aria-expanded="false">' +
        '<span class="mx-ni-ic">' + ICONS[m.icon] + '</span><span>' + m.label + '</span><span class="mx-caret">▾</span>' +
      '</button>' +
      '<div class="mx-sub"><div class="mx-sub-hd"><a href="' + m.href + '">Xem tất cả ' + m.label + ' →</a></div><div class="mx-sub-grid">' + subHtml + '</div></div>' +
    '</div>';
  }).join('');

  /* Đóng/mở submenu khi click (mobile & desktop) */
  nav.querySelectorAll('.mx-dd-btn').forEach(function(btn){
    btn.addEventListener('click', function(e){
      e.stopPropagation();
      var dd = btn.closest('.mx-dd');
      var wasOpen = dd.classList.contains('open');
      nav.querySelectorAll('.mx-dd.open').forEach(function(x){
        x.classList.remove('open');
        x.querySelector('.mx-dd-btn').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        dd.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
  document.addEventListener('click', function(){
    nav.querySelectorAll('.mx-dd.open').forEach(function(x){
      x.classList.remove('open');
      x.querySelector('.mx-dd-btn').setAttribute('aria-expanded', 'false');
    });
  });
})();
