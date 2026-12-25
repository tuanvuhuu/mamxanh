/* Tải về trên điện thoại: iPhone và trình duyệt trong Zalo/Facebook không nhận kiểu tải <a download>.
   Trên điện thoại, mọi lượt tải ảnh/PDF/file sẽ mở khung xem kèm nút "Lưu vào máy" (bảng chia sẻ của máy). */
(function(){
  if (window.__taiVe) return; window.__taiVe = 1;
  var ua = navigator.userAgent || '';
  var iOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var android = /Android/.test(ua);
  var inApp = /Zalo|FBAN|FBAV|FB_IAB|Instagram|Line\/|TikTok|musical_ly/i.test(ua);
  if (!(iOS || android || inApp)) return;

  /* giữ blob URL lâu hơn để kịp đọc */
  var rv = URL.revokeObjectURL.bind(URL);
  URL.revokeObjectURL = function(u){ setTimeout(function(){ rv(u); }, 120000); };

  var css = '.tv-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(20,30,32,.72);display:flex;align-items:center;justify-content:center;padding:16px;font-family:inherit}'
    + '.tv-bx{background:#fff;border-radius:18px;max-width:440px;width:100%;max-height:92vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.3)}'
    + '.tv-hd{padding:14px 16px 6px;font-weight:700;color:#1f6f6b;font-size:16px}'
    + '.tv-im{flex:1;overflow:auto;padding:4px 16px;text-align:center;-webkit-touch-callout:default}'
    + '.tv-im img{max-width:100%;border:1px solid #e6eceb;border-radius:8px;-webkit-touch-callout:default;-webkit-user-select:auto;user-select:auto}'
    + '.tv-fi{padding:22px 10px;color:#334;font-size:15px;word-break:break-word}.tv-fi b{display:block;font-size:40px;margin-bottom:6px}'
    + '.tv-gy{padding:6px 16px 4px;font-size:13px;line-height:1.45;color:#556}'
    + '.tv-bt{display:flex;gap:8px;padding:10px 16px 16px}.tv-bt button{flex:1;border:0;border-radius:12px;padding:12px 8px;font-size:15px;font-weight:700;font-family:inherit}'
    + '.tv-ok{background:#2a9d96;color:#fff}.tv-x{background:#eef3f2;color:#335}';
  function addCss(){ if (document.getElementById('tv-css')) return; var s = document.createElement('style'); s.id = 'tv-css'; s.textContent = css; (document.head || document.documentElement).appendChild(s); }

  function show(blob, name){
    addCss();
    name = name || 'rmon-os';
    var type = blob.type || (/\.png$/i.test(name) ? 'image/png' : /\.pdf$/i.test(name) ? 'application/pdf' : 'application/octet-stream');
    if (blob.type !== type) blob = new Blob([blob], { type: type });
    var url = URL.createObjectURL(blob);
    var isImg = /^image\//.test(type), isPdf = type === 'application/pdf';
    var file = null; try { file = new File([blob], name, { type: type }); } catch (e) {}
    var canShare = !!(file && navigator.canShare && navigator.share && navigator.canShare({ files: [file] }));
    var ov = document.createElement('div'); ov.className = 'tv-ov';
    var gy = isImg
      ? (iOS ? 'Bấm <b>Lưu vào máy</b> rồi chọn <b>Lưu hình ảnh</b>. Hoặc nhấn giữ ảnh → <b>Lưu vào Ảnh</b>.' : 'Bấm <b>Lưu vào máy</b>, hoặc nhấn giữ ảnh → <b>Tải xuống hình ảnh</b>.')
      : (iOS ? 'Bấm <b>Lưu vào máy</b> rồi chọn <b>Lưu vào Tệp</b> (hoặc gửi qua Zalo).' : 'Bấm <b>Lưu vào máy</b> để lưu hoặc gửi file.');
    if (inApp) gy += '<br>Nếu chưa lưu được: bấm <b>⋯</b> góc trên → <b>Mở bằng trình duyệt</b> rồi tải lại.';
    ov.innerHTML = '<div class="tv-bx"><div class="tv-hd">' + (isImg ? 'Ảnh đã sẵn sàng' : 'File đã sẵn sàng') + '</div>'
      + '<div class="tv-im">' + (isImg ? '<img alt="">' : '<div class="tv-fi"><b>' + (isPdf ? '📄' : '📁') + '</b></div>') + '</div>'
      + '<div class="tv-gy">' + gy + '</div>'
      + '<div class="tv-bt"><button class="tv-x" type="button">Đóng</button><button class="tv-ok" type="button">Lưu vào máy</button></div></div>';
    if (isImg) ov.querySelector('img').src = url; else ov.querySelector('.tv-fi').appendChild(document.createTextNode(name));
    function close(){ ov.remove(); }
    ov.querySelector('.tv-x').onclick = close;
    ov.addEventListener('click', function(e){ if (e.target === ov) close(); });
    ov.querySelector('.tv-ok').onclick = function(){
      if (canShare) {
        navigator.share({ files: [file], title: name }).catch(function(err){ if (!err || err.name !== 'AbortError') fallback(); });
      } else fallback();
    };
    function fallback(){
      if (isImg && !inApp) { var a = document.createElement('a'); a.href = url; a.download = name; orig.call(a); return; }
      var w = window.open(url, '_blank'); if (!w) location.href = url;
    }
    document.body.appendChild(ov);
  }
  window.RMON_TAI_VE = show;

  function fromHref(href, name){
    fetch(href).then(function(r){ return r.blob(); }).then(function(b){ show(b, name); }, function(){ window.open(href, '_blank'); });
  }
  function grab(a){
    var h = a.getAttribute('href') || '';
    if (!a.hasAttribute('download') || !/^(data:|blob:)/.test(h)) return false;
    fromHref(h, a.getAttribute('download') || 'rmon-os');
    return true;
  }
  var orig = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function(){ if (grab(this)) return; return orig.apply(this, arguments); };
  var od = EventTarget.prototype.dispatchEvent;
  EventTarget.prototype.dispatchEvent = function(ev){
    if (this instanceof HTMLAnchorElement && ev && ev.type === 'click' && grab(this)) return false;
    return od.apply(this, arguments);
  };
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest && e.target.closest('a[download]');
    if (a && grab(a)) e.preventDefault();
  }, true);

  /* jsPDF: lưu qua khung trên thay vì pdf.save mặc định */
  function hookPdf(lib){
    try {
      var J = lib && lib.jsPDF; if (!J || J.__tv) return;
      var W = function(){
        var d = new (Function.prototype.bind.apply(J, [null].concat([].slice.call(arguments))))();
        var os = d.save;
        if (typeof os === 'function') d.save = function(n, o){
          if (o && o.returnPromise) return os.apply(d, arguments);
          show(d.output('blob'), /\.pdf$/i.test(n || '') ? n : (n || 'rmon-os') + '.pdf'); return d;
        };
        return d;
      };
      for (var k in J) if (Object.prototype.hasOwnProperty.call(J, k)) W[k] = J[k];
      W.prototype = J.prototype; W.__tv = 1;
      lib.jsPDF = W;
    } catch (e) {}
  }
  var cur = window.jspdf;
  if (cur) hookPdf(cur);
  else try {
    Object.defineProperty(window, 'jspdf', { configurable: true, get: function(){ if (cur) hookPdf(cur); return cur; }, set: function(v){ cur = v; hookPdf(v); setTimeout(function(){ hookPdf(cur); }, 0); } });
  } catch (e) {}
  })();
