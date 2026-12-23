/* Giáo án chi tiết theo tháng (199K/tháng, combo năm giao-an-ngay)
   File Word đã soạn sẵn, mã hóa trong files/giao-an/<tháng>-<tuần>-<độ tuổi>.bin.
   Khách có quyền thì máy chủ trả khóa (os_khoa_giao_an), trình duyệt giải mã rồi gắn logo, tên trường của mã. */
(function(){
  var M = window.MAU, P = M.P, D = window.KHTU, e = M.esc;
  var $ = function(i){ return document.getElementById(i); };
  var SPK = 'giao-an-thang', KS = 'rmonos-giao-an';
  var URL0 = 'https://itqpoqksprebkwuyprxr.supabase.co/rest/v1/rpc/', AK = 'sb_publishable_YEFpX7r1GEzsaenztqQsWw_PHw2uQXM';
  var MS = M.thangHien('ga'), mNow = new Date().getMonth() + 1;
  var TUOI = [[1, '3 – 4 tuổi', 'Mam-3-4-tuoi'], [2, '4 – 5 tuổi', 'Choi-4-5-tuoi'], [3, '5 – 6 tuổi', 'La-5-6-tuoi']];
  var S = Object.assign({ a: 2, m: MS.indexOf(mNow) > -1 ? mNow : MS[0], w: 0 }, M.get(KS) || {}, M.get('rmonos-kh-chon') || {});
  if (MS.indexOf(S.m) < 0) S.m = MS[0]; if (!D[S.m] || !(S.w < D[S.m].w.length)) S.w = 0;
  function save(){ M.put(KS, { a: S.a, m: S.m, w: S.w }); var c = M.get('rmonos-kh-chon') || {}; c.m = S.m; c.a = S.a; M.put('rmonos-kh-chon', c); M.chonThang(S.m); }
  M.chonThang(S.m);
  M.profileForm($('mau-profile'), ['name', 'logo']);
  M.licenseBox($('lic'), SPK, function(){});

  function A(s){ if (typeof s !== 'string') return s; var p = s.split('|'); return p.length === 3 ? p[S.a - 1] : s; }
  function weeks(){ return D[S.m].w; }
  function pick(el, items, cur, on){
    el.innerHTML = items.map(function(x){ return '<button type="button" data-v="' + x[0] + '" aria-pressed="' + (x[0] === cur) + '">' + x[1] + '</button>'; }).join('');
    el.onclick = function(ev){ var b = ev.target.closest('button'); if (!b) return; on(+b.dataset.v); };
  }
  function pickers(){
    pick($('ga-age'), TUOI, S.a, function(v){ S.a = v; save(); pickers(); show(); });
    pick($('ga-m'), MS.map(function(m){ return [m, 'Tháng ' + m]; }), S.m, function(v){ S.m = v; if (S.w >= weeks().length) S.w = 0; save(); pickers(); show(); });
    pick($('ga-w'), weeks().map(function(w, i){ var t = A(w.t); return [i, 'Tuần ' + (i + 1) + '<small>' + e(t.length > 30 ? t.slice(0, 28) + '…' : t) + '</small>']; }), S.w, function(v){ S.w = v; save(); pickers(); show(); });
  }
  function base(w, a){ return S.m + '-' + (w + 1) + '-' + (a || S.a); }
  function show(){
    var b = base(S.w), cap = ['Kế hoạch tuần', 'Giáo án Thứ 2 · trang 1', 'Giáo án Thứ 2 · trang 2'];
    $('ga-pv').innerHTML = cap.map(function(c, k){ return '<figure><img loading="lazy" src="xem-thu/giao-an/' + b + '-' + (k + 1) + '.jpg?v=1" alt="' + c + ' (bản xem thử)"><figcaption>' + c + '</figcaption></figure>'; }).join('');
  }
  $('ga-pv').addEventListener('click', function(ev){
    var im = ev.target.closest('img'); if (!im) return;
    var z = document.createElement('div'); z.className = 'ga-zoom'; z.innerHTML = '<img src="' + im.src + '" alt="">';
    z.onclick = function(){ z.remove(); }; document.body.appendChild(z);
  });
  function msg(t){ $('ly-msg').textContent = t; }

  /* ---------- Quyền tải ---------- */
  function paid(){
    M.chonThang(S.m);
    if (!M.owns(SPK)) { msg('Đây là bản xem thử. Anh chị mua giáo án tháng ' + S.m + ' (199.000đ) hoặc combo năm, nhập mã để tải file Word mang logo trường.'); $('lic').scrollIntoView({ behavior: 'smooth', block: 'center' }); return false; }
    var lt = M.loiThang(SPK, S.m); if (lt) { msg(lt); return false; }
    if (!P.name || !P.logo) { msg('Anh chị tải logo trường lên trước nhé.'); return false; }
    return true;
  }
  function rpc(fn, b){ return fetch(URL0 + fn, { method: 'POST', headers: { apikey: AK, 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(function(r){ return r.json(); }); }
  function b64(s){ var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function xe(t){ return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function img(src){ return new Promise(function(ok, no){ var i = new Image(); i.onload = function(){ ok(i); }; i.onerror = function(){ no(new Error('Chưa đọc được logo của trường.')); }; i.src = src; }); }
  function png(im, alpha){
    var c = document.createElement('canvas'); c.width = c.height = 600;
    var g = c.getContext('2d'), k = Math.min(580 / im.width, 580 / im.height), w = im.width * k, h = im.height * k;
    g.globalAlpha = alpha; g.drawImage(im, (600 - w) / 2, (600 - h) / 2, w, h);
    return new Promise(function(ok){ c.toBlob(function(b){ b.arrayBuffer().then(function(a){ ok(new Uint8Array(a)); }); }, 'image/png'); });
  }
  var khoa = {};
  function layKhoa(){
    if (khoa[S.m]) return Promise.resolve(khoa[S.m]);
    var l = M.get('rmonos-ban-quyen') || {};
    return rpc('os_khoa_giao_an', { p_ma: l.ma, p_sdt: l.sdt, p_thang: S.m, p_tb: M.tb() }).then(function(r){
      /* máy chủ chưa có bản kiểm tra thiết bị: gọi bản cũ */
      if (r && r.code === 'PGRST202') return rpc('os_khoa_giao_an', { p_ma: l.ma, p_sdt: l.sdt, p_thang: S.m });
      return r;
    }).then(function(r){
      if (!r || !r.ok) throw new Error((r && (r.loi || r.message)) || 'Chưa mở được giáo án.');
      return crypto.subtle.importKey('raw', b64(r.khoa), 'AES-GCM', false, ['decrypt']).then(function(k){ khoa[S.m] = k; return k; });
    });
  }
  /* một tuần: giải mã, thay logo mẫu và chữ "Mầm Xanh Preschool" bằng logo, tên trường của mã */
  function motTuan(w, key, logo, wm, a){
    return fetch('files/giao-an/' + base(w, a) + '.bin?v=1').then(function(r){ if (!r.ok) throw new Error('Chưa có file tuần ' + (w + 1) + '.'); return r.arrayBuffer(); })
      .then(function(a){ var u = new Uint8Array(a); return crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.slice(0, 12) }, key, u.slice(12)); })
      .then(function(plain){ return JSZip.loadAsync(plain); })
      .then(function(z){
        var ten = P.name, jobs = [];
        z.file('word/media/rmon-logo.png', logo); z.file('word/media/rmon-wm.png', wm);
        z.forEach(function(p){
          if (!/^word\/(document|header\d*|footer\d*)\.xml$/.test(p)) return;
          jobs.push(z.file(p).async('string').then(function(x){
            x = x.split('MẦM NON SƯ TỬ BÉ').join(xe(ten.toUpperCase())).split('Mầm Xanh Preschool').join(xe(ten));
            z.file(p, x);
          }));
        });
        var core = z.file('docProps/core.xml');
        if (core) jobs.push(core.async('string').then(function(x){
          x = x.replace(/<dc:creator>[^<]*<\/dc:creator>/, '<dc:creator>' + xe(ten) + '</dc:creator>');
          z.file('docProps/core.xml', x);
        }));
        return Promise.all(jobs).then(function(){ return z.generateAsync({ type: 'uint8array' }); });
      });
  }
  function tenFile(w, a){ return 'Giao-an-T' + S.m + '-Tuan' + (w + 1) + '-' + TUOI[(a || S.a) - 1][2] + '-' + M.slug(P.name); }
  function luu(blob, name){ var a = document.createElement('a'); a.download = name; a.href = URL.createObjectURL(blob); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(a.href); }, 5000); }
  /* list: các tuần; ages: các độ tuổi (mặc định độ tuổi đang chọn) */
  function tai(list, ages){
    ages = ages || [S.a]; var nhieu = list.length * ages.length > 1;
    msg('Đang chuẩn bị file' + (ages.length > 1 ? ' cả tháng, 3 độ tuổi' : list.length > 1 ? ' cả tháng' : '') + '…');
    var key;
    return M.load('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js').then(layKhoa).then(function(k){ key = k; return img(P.logo); })
      .then(function(im){ return Promise.all([png(im, 1), png(im, 0.08)]); })
      .then(function(ims){
        var out = [], chain = Promise.resolve();
        ages.forEach(function(a){ list.forEach(function(w){ chain = chain.then(function(){ msg('Đang chuẩn bị ' + TUOI[a - 1][1] + ', tuần ' + (w + 1) + '…'); return motTuan(w, key, ims[0], ims[1], a).then(function(u){ out.push([(ages.length > 1 ? TUOI[a - 1][2] + '/' : '') + tenFile(w, a) + '.docx', u]); }); }); }); });
        return chain.then(function(){ return out; });
      })
      .then(function(out){
        var MIME = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        if (out.length === 1) { luu(new Blob([out[0][1]], { type: MIME }), out[0][0]); return; }
        var z = new JSZip(); out.forEach(function(f){ z.file(f[0], f[1]); });
        return z.generateAsync({ type: 'blob' }).then(function(b){ luu(b, 'Giao-an-thang-' + S.m + '-' + (ages.length > 1 ? 'ca-3-do-tuoi' : TUOI[S.a - 1][2]) + '-' + M.slug(P.name) + '.zip'); });
      })
      .then(function(){ msg(nhieu ? 'Đã tải giáo án tháng ' + S.m + ': file nén gồm ' + list.length * ages.length + ' file Word' + (ages.length > 1 ? ', chia thư mục theo độ tuổi.' : '.') : 'Đã tải file Word, mở bằng Word hoặc Google Docs để sửa tiếp.'); if (window.RMTD) window.RMTD.ghi('tai', 'giao-an-' + base(list[0])); })
      .catch(function(err){ console.error(err); msg(err && err.message ? err.message : 'Chưa tải được, anh chị thử lại nhé.'); });
  }
  $('b-w').onclick = function(){ if (!paid() || M.need(msg)) return; tai([S.w]); };
  $('b-m').onclick = function(){ if (!paid() || M.need(msg)) return; tai(weeks().map(function(_, i){ return i; })); };
  $('b-all').onclick = function(){ if (!paid() || M.need(msg)) return; tai(weeks().map(function(_, i){ return i; }), [1, 2, 3]); };

  pickers(); show();
})();
