/* Bộ chỉnh chữ dùng chung (Thư mời, Banner, Chứng nhận) – 30/10/2026
   CHU.panel(el, o): vẽ bảng chọn 6 kiểu chữ + cỡ chữ + lên/xuống + đặt lại.
     o.get() → { f, z, y }  ·  o.set(patch)  ·  o.reset()  ·  o.mau: thêm lựa chọn "Theo mẫu"  ·  o.drag: hiện mẹo kéo chữ
   CHU.cls(f): tên lớp kiểu chữ đặt lên khung (fx-<kiểu>)
   CHU.drag(po, sel, W, onMove, onEnd): kéo khối chữ trên bản xem (đã thu nhỏ) */
(function(){
  var STY = [['tron', 'Tròn vui'], ['thanh', 'Thanh lịch'], ['tay', 'Viết tay'], ['hd', 'Hiện đại'], ['codien', 'Cổ điển'], ['ngo', 'Ngộ nghĩnh']];
  function cls(f){ return f && f !== 'mau' ? 'fx-' + f : ''; }
  function setCls(node, f){ if (!node) return; node.className = node.className.replace(/\bfx-[a-z]+\b/g, '').trim(); var c = cls(f); if (c) node.classList.add(c); }
  function panel(el, o){
    var list = (o.mau ? [['mau', 'Theo mẫu']] : []).concat(STY);
    el.innerHTML = '<div class="chu-box"><p class="chu-l">Kiểu chữ</p><div class="chu-f">' +
      list.map(function(x){ return '<button type="button" data-f="' + x[0] + '"><b class="chu-pv fx-' + x[0] + '">Aa</b>' + x[1] + '</button>'; }).join('') + '</div>' +
      '<div class="chu-r"><label>Cỡ chữ <span data-v="z"></span></label><input type="range" data-r="z" min="70" max="140" step="5"></div>' +
      '<div class="chu-r"><label>Lên – xuống <span data-v="y"></span></label><input type="range" data-r="y" min="-300" max="300" step="10"></div>' +
      '<div class="chu-row"><button type="button" class="chu-b" data-m="-40">▲ Lên</button><button type="button" class="chu-b" data-m="40">▼ Xuống</button><button type="button" class="chu-b chu-reset">Đặt lại</button></div>' +
      (o.drag ? '<p class="chu-tip">Mẹo: chạm và kéo khối chữ trên mẫu để dời tới chỗ trống.</p>' : '') + '</div>';
    function q(s){ return el.querySelector(s); }
    function sync(){
      var a = o.get() || {}, f = a.f || (o.mau ? 'mau' : 'tron');
      [].forEach.call(el.querySelectorAll('[data-f]'), function(b){ b.setAttribute('aria-pressed', b.dataset.f === f); });
      q('[data-r="z"]').value = a.z || 100; q('[data-v="z"]').textContent = (a.z || 100) + '%';
      q('[data-r="y"]').value = a.y || 0; q('[data-v="y"]').textContent = a.y ? (a.y < 0 ? 'lên ' + -a.y : 'xuống ' + a.y) : 'giữa';
    }
    el.addEventListener('click', function(e){
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.f) o.set({ f: b.dataset.f });
      else if (b.dataset.m) o.set({ y: Math.max(-300, Math.min(300, ((o.get() || {}).y || 0) + +b.dataset.m)) });
      else if (b.classList.contains('chu-reset')) o.reset();
      sync();
    });
    el.addEventListener('input', function(e){ var r = e.target.dataset.r; if (!r) return; var p = {}; p[r] = +e.target.value; o.set(p); sync(); });
    sync();
    return { sync: sync };
  }
  /* kéo chữ: sel là khối chữ; W là bề rộng thật của mẫu (px) để quy đổi khi bản xem bị thu nhỏ */
  function drag(po, sel, W, onMove, onEnd){
    var d = null;
    po.addEventListener('pointerdown', function(e){ var t = e.target.closest(sel); if (!t || e.target.closest('[contenteditable]')) return; e.preventDefault(); d = { sx: e.clientX, sy: e.clientY, k: po.getBoundingClientRect().width / W(), t: t }; t.setPointerCapture && t.setPointerCapture(e.pointerId); });
    po.addEventListener('pointermove', function(e){ if (!d) return; d.dx = (e.clientX - d.sx) / d.k; d.dy = (e.clientY - d.sy) / d.k; onMove(d.t, d.dx, d.dy); });
    function end(){ if (!d) return; if (d.dx != null) onEnd(Math.round(d.dx), Math.round(d.dy)); d = null; }
    po.addEventListener('pointerup', end); po.addEventListener('pointercancel', end);
  }
  window.CHU = { STY: STY, cls: cls, setCls: setCls, panel: panel, drag: drag };
})();
