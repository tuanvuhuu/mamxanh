/* Lưu kết quả công cụ: tải ảnh PNG (html2canvas) hoặc chép chữ để gửi Zalo */
(function(){
  var bars = document.querySelectorAll('.save-bar');
  if (!bars.length) return;
  function msg(bar, t){ var m = bar.querySelector('.save-msg'); if (m) m.textContent = t; }
  function target(bar){ return document.getElementById(bar.dataset.target); }
  function ready(el){ return el && !el.hidden && el.innerText.trim().length > 0; }
  [].forEach.call(bars, function(bar){
    var title = bar.dataset.title || document.title;
    bar.innerHTML = '<button class="btn small" type="button" data-act="img">Lưu kết quả (ảnh)</button>' +
      '<button class="btn ghost small" type="button" data-act="txt">Chép kết quả gửi Mầm Xanh Preschool</button>' +
      '<span class="note save-msg" aria-live="polite"></span>';
    bar.addEventListener('click', function(e){
      var act = e.target.getAttribute && e.target.getAttribute('data-act'); if (!act) return;
      var el = target(bar);
      if (!ready(el)) { msg(bar, 'Anh chị nhập số liệu để có kết quả trước nhé.'); return; }
      if (act === 'txt') {
        var tEl = document.getElementById(bar.dataset.textTarget || '') || el, body;
        var boxes = tEl.querySelectorAll('input[type=checkbox]');
        if (boxes.length) {
          body = [].map.call(boxes, function(b){ var l = b.closest('label'); return (b.checked ? '✓ ' : '☐ ') + (l ? l.innerText.trim() : ''); }).join('\n');
        } else { body = tEl.innerText.replace(/\n{3,}/g, '\n\n').trim(); }
        var text = title + '\n' + body + '\n— ' + location.href;
        try { navigator.clipboard.writeText(text).then(function(){ msg(bar, 'Đã chép. Dán vào Zalo 0981 810 826 để Mầm Xanh Preschool tư vấn.'); }, function(){ msg(bar, 'Chưa chép được, anh chị dùng nút Lưu kết quả (ảnh).'); }); }
        catch (err) { msg(bar, 'Chưa chép được, anh chị dùng nút Lưu kết quả (ảnh).'); }
        return;
      }
      if (!window.html2canvas) { window.print(); return; }
      msg(bar, 'Đang tạo ảnh…');
      var bg = getComputedStyle(document.body).backgroundColor || '#ffffff';
      var sg = document.createElement('div');
      sg.style.cssText = 'text-align:right;margin-top:14px;font-size:12px;color:#7a6658;letter-spacing:.02em';
      sg.innerHTML = 'Tạo bởi <b style="color:#c0392b">Mầm Xanh Preschool</b> · Truy cập os.rmon.edu.vn để có thêm nhiều công cụ hữu dụng';
      el.appendChild(sg);
      var rm = function(){ if (sg.parentNode) sg.remove(); };
      window.html2canvas(el, { backgroundColor: bg, scale: 2, useCORS: true, ignoreElements: function(n){ return n.classList && n.classList.contains('save-bar'); } }).then(function(canvas){
        var a = document.createElement('a');
        a.download = (bar.dataset.file || 'ket-qua-rmon-os') + '.png';
        rm(); a.href = canvas.toDataURL('image/png');
        document.body.appendChild(a); a.click(); a.remove();
        msg(bar, 'Đã lưu ảnh. Gửi ảnh qua Zalo 0981 810 826 để Mầm Xanh Preschool tư vấn.');
      }).catch(function(){ rm(); msg(bar, 'Chưa tạo được ảnh, mở hộp in để lưu PDF.'); window.print(); });
    });
  });
})();
