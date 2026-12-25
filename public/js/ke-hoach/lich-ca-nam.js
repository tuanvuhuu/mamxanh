/* Lịch vận hành cả năm mang logo trường: sửa trực tiếp trên lịch, tải ảnh PNG hoặc PDF A4 ngang */
(function(){
  var P = document.getElementById('poster'); if (!P || !window.LICH) return;
  var $ = function(id){ return document.getElementById(id); };
  var KEY = 'rmonos-lich-ca-nam';
  var ORDER = [9,10,11,12,1,2,3,4,5,6,7,8];
  var KY = function(m){ return m >= 9 || m === 1 ? 'k1' : m <= 5 ? 'k2' : 'he'; };
  var st = { name:'', year:'', logo:'', tasks:{} };
  try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o) st = Object.assign(st, o); } catch(e){}
  var MP = window.MAU && window.MAU.P;
  if (MP) { if (!st.name && MP.name) st.name = MP.name; if (!st.logo && MP.logo && !MP.logoMau) st.logo = MP.logo; }
  var MAU_LG = (window.MAU && window.MAU.logoMau) || 'logo-su-tu-be.svg';
  function share(){ if (MP) { MP.name = st.name; MP.logo = st.logo; window.MAU.save(); } }
  function save(){ try { localStorage.setItem(KEY, JSON.stringify(st)); } catch(e){ try { var c = Object.assign({}, st, {logo:''}); localStorage.setItem(KEY, JSON.stringify(c)); } catch(e2){} } }
  function esc(t){ return String(t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  /* năm học: mặc định năm học đang chạy */
  var now = new Date(), y0 = now.getMonth() >= 6 ? now.getFullYear() : now.getFullYear() - 1;
  var sel = $('ly-year');
  [y0, y0 + 1].forEach(function(y){ var o = document.createElement('option'); o.value = y; o.textContent = y + ' – ' + (y + 1); sel.appendChild(o); });
  if (st.year && sel.querySelector('option[value="' + st.year + '"]')) sel.value = st.year; else st.year = sel.value;
  $('ly-name').value = st.name;

  function tasks(m){ return st.tasks[m] || window.LICH[m]; }
  function draw(){
    var y = +st.year;
    var logo = '<img src="' + (st.logo || MAU_LG) + '" alt="Logo trường">';
    P.innerHTML =
      '<div class="ps-head"><div class="ps-logo">' + logo + '</div>' +
      '<div class="ps-title"><p>Lịch vận hành năm học ' + y + ' – ' + (y + 1) + '</p><h3>' + (st.name ? esc(st.name) : 'Mầm Xanh Preschool') + '</h3></div>' +
      '<ul class="ps-key"><li class="k1">Học kỳ I</li><li class="k2">Học kỳ II</li><li class="he">Hè</li></ul></div>' +
      '<div class="ps-grid">' + ORDER.map(function(m){
        var yy = m >= 9 ? y : y + 1;
        return '<div class="ps-m ' + KY(m) + '"><div class="ps-mh"><b>' + (m < 10 ? '0' : '') + m + '</b><span>Tháng ' + m + '<br>' + yy + '</span></div>' +
          '<ul contenteditable="true" spellcheck="false" data-m="' + m + '">' + tasks(m).map(function(t){ return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div>' +
      '<div class="ps-foot"><span><span class="os-web">Truy cập os.rmon.edu.vn để có thêm nhiều công cụ hữu dụng</span> · Mỗi tháng làm đúng việc, cả năm vận hành nhẹ nhàng.</span>' + (window.MAU && MAU.brand ? MAU.brand('right') : '<span class="os-mark os-logo"><img src="logo/logo.png" alt="RMON"><b>OS</b></span>') + '</div>';
    fit();
  }
  /* sửa trực tiếp */
  P.addEventListener('input', function(e){
    var ul = e.target.closest && e.target.closest('ul[data-m]'); if (!ul) return;
    if (!ul.querySelector('li')) { ul.innerHTML = '<li><br></li>'; }
    st.tasks[ul.dataset.m] = [].map.call(ul.querySelectorAll('li'), function(li){ return li.innerText.trim(); }).filter(Boolean);
    save();
  });
  P.addEventListener('paste', function(e){ if (!e.target.closest('ul[data-m]')) return; e.preventDefault(); var t = (e.clipboardData || window.clipboardData).getData('text'); document.execCommand('insertText', false, t); });

  /* thu nhỏ lịch cho vừa màn hình, giữ kích thước gốc để xuất file nét */
  var W = 1400, H = 990;
  function fit(){ var w = $('ly-wrap').clientWidth, k = Math.min(1, w / W); P.style.transform = 'scale(' + k + ')'; $('ly-wrap').style.height = Math.ceil(H * k) + 'px'; }
  window.addEventListener('resize', fit);

  $('ly-name').addEventListener('input', function(){ st.name = this.value.trim(); save(); share(); P.querySelector('.ps-title h3').textContent = st.name || 'Mầm Xanh Preschool'; gate(); });
  sel.addEventListener('change', function(){ st.year = sel.value; save(); draw(); });
  $('ly-logo').addEventListener('change', function(){
    var f = this.files && this.files[0]; if (!f) return;
    if (!/^image\//.test(f.type)) { msg('File logo cần là ảnh PNG hoặc JPG.'); return; }
    var r = new FileReader();
    r.onload = function(){
      var img = new Image();
      img.onload = function(){ /* thu ảnh về tối đa 600px cho nhẹ */
        var k = Math.min(1, 600 / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        st.logo = c.toDataURL('image/png'); save(); share(); draw(); gate();
      };
      img.src = r.result;
    };
    r.readAsDataURL(f);
  });
  $('ly-reset').addEventListener('click', function(){ st.tasks = {}; save(); draw(); msg('Đã khôi phục lịch gốc.'); });

  function msg(t){ $('ly-msg').textContent = t; }
  function gate(){
    $('ly-logo-txt').textContent = st.logo ? 'Đã có logo · bấm để đổi' : 'Đang dùng logo mẫu · bấm để tải logo trường';
    $('ly-wrap').closest('.tool').classList.toggle('ly-ok', !!st.name);
  }
  function need(){
    if (!st.name) { msg('Anh chị điền tên trường trước nhé.'); $('ly-name').focus(); return true; }
    return false;
  }
  function file(){ return 'lich-van-hanh-' + (st.name || 'truong').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + st.year; }
  function load(src){ return new Promise(function(ok, no){ var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function shot(){
    var box = document.createElement('div'); box.className = 'ly-shot';
    var c = P.cloneNode(true); c.style.transform = 'none'; c.removeAttribute('id');
    [].forEach.call(c.querySelectorAll('[contenteditable]'), function(u){ u.removeAttribute('contenteditable'); });
    box.appendChild(c); document.body.appendChild(box);
    if (!st.logo && window.MAU) [].forEach.call(c.querySelectorAll('.ps-logo img'), function(u){ u.setAttribute('src', window.MAU.logoTai()); });
    var go = window.html2canvas ? Promise.resolve() : load('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
    return go.then(function(){ return (document.fonts ? document.fonts.ready : Promise.resolve()); })
      .then(function(){ return window.html2canvas(c, { scale: 2, backgroundColor: '#ffffff', useCORS: true }); })
      .finally(function(){ box.remove(); });
  }
  $('ly-png').addEventListener('click', function(){
    if (need()) return; G(function(){ msg('Đang tạo ảnh…');
    shot().then(function(cv){ var a = document.createElement('a'); a.download = file() + '.png'; a.href = cv.toDataURL('image/png'); document.body.appendChild(a); a.click(); a.remove(); msg('Đã tải ảnh lịch. In khổ A4 ngang hoặc A3 để treo phòng họp.'); })
      .catch(function(){ msg('Chưa tạo được ảnh, anh chị thử lại hoặc dùng máy tính nhé.'); }); });
  });
  $('ly-pdf').addEventListener('click', function(){
    if (need()) return; G(function(){ msg('Đang tạo PDF…');
    var go = window.jspdf ? Promise.resolve() : load('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
    go.then(shot).then(function(cv){
      var pdf = new window.jspdf.jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
      var pw = 297, ph = 210, k = Math.min(pw / cv.width, ph / cv.height), w = cv.width * k, h = cv.height * k;
      pdf.addImage(cv.toDataURL('image/jpeg', 0.95), 'JPEG', (pw - w) / 2, (ph - h) / 2, w, h);
      pdf.save(file() + '.pdf'); msg('Đã tải PDF A4 ngang, sẵn sàng để in.');
    }).catch(function(){ msg('Chưa tạo được PDF, anh chị thử tải ảnh nhé.'); }); });
  });
  function G(cb){ if (window.MAU) window.MAU.gate('lich-van-hanh', cb); else cb(); }

  draw(); gate();
})();
