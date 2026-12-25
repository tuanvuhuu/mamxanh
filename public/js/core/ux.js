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
