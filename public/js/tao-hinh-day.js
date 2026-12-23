/* Dây treo: trang 1 là hình mẫu dây đã treo, các trang sau mỗi trang một hình khổ A4 (in nhiều bản), cuối là bản nhỏ tiết kiệm giấy.
   Ô hình (mm, theo khung 190 x 235 của trang gốc): [x, y, rộng, cao] cho từng trang gốc. */
(function(){
  var L = THD.lib, T = L.T, UID = 0;
  var CELLS = {"halloween/day-treo-bi-ngo-ma":[[[12.4,5.4,70.2,70.7],[109.2,9.9,66.5,63.2],[14.2,83.9,66.5,63.2],[107.4,79.4,70.2,73.7],[12.4,153.4,70.2,66.7],[109.2,157.9,66.5,63.2]]],"halloween/day-co-duoi-nheo":[[[4.1,2.1,89.9,107.9],[96.1,2.1,89.9,107.9],[4.1,111.1,89.9,107.9],[96.1,111.1,89.9,107.9]],[[4.1,2.1,89.9,107.9],[96.1,2.1,89.9,107.9],[4.1,111.1,89.9,107.9],[96.1,111.1,89.9,107.9]]],"halloween/day-ma-trang":[[[2,6,62,68],[64,6,62,68],[126,6,62,68],[2,78,62,68],[64,78,62,68],[126,78,62,68],[2,150,62,68],[64,150,62,68],[126,150,62,68]]],"halloween/day-bi-ngo-mat-cuoi":[[[0.9,14.7,58.7,52.0],[67.4,14.7,55.2,52.0],[130.4,14.7,55.2,52.0],[0.9,86.7,58.7,52.0],[67.4,79.2,55.2,59.5],[130.4,86.7,55.2,52.0],[0.9,158.7,58.7,52.0],[67.4,158.7,55.2,52.0],[130.4,151.2,55.2,59.5]]],"halloween/day-chu-happy-halloween":[[[0.9,14.7,58.7,52.0],[67.4,14.7,55.2,52.0],[130.4,14.7,55.2,52.0],[0.9,86.7,58.7,52.0],[67.4,86.7,55.2,52.0],[127.4,101.6,61.2,35.0],[8.9,164.6,47.4,47.5],[80.2,161.6,35.5,51.2],[134.9,166.9,46.2,46.2]],[[0.9,14.7,58.7,52.0],[67.4,14.7,55.2,52.0],[130.4,14.7,55.2,52.0],[0.9,86.7,58.7,52.0],[67.4,86.7,55.2,52.0],[130.4,86.7,55.2,52.0],[0.9,158.7,58.7,52.0],[67.4,158.7,55.2,52.0],[130.4,158.7,55.2,52.0]]],"giang-sinh/day-co-duoi-nheo":[[[5.1,3.1,55.9,101.9],[67.1,3.1,55.9,101.9],[129.1,3.1,55.9,101.9],[5.1,111.1,55.9,101.9],[67.1,111.1,55.9,101.9],[129.1,111.1,55.9,101.9]],[[5.1,3.1,55.9,101.9],[67.1,3.1,55.9,101.9],[129.1,3.1,55.9,101.9],[5.1,111.1,55.9,101.9],[67.1,111.1,55.9,101.9],[129.1,111.1,55.9,101.9]]],"giang-sinh/day-bong-tuyet":[[[23.1,9.6,53.9,63.4],[113.7,9.4,52.5,61.2],[23.7,81.4,52.5,67.2],[113.1,81.7,53.9,60.5],[23.1,153.6,53.9,63.4],[113.7,153.4,52.5,61.2]]],"giang-sinh/day-nhan-vat-noel":[[[30.1,4.9,48.0,71.7],[117.6,6.7,44.9,63.9],[23.7,81.4,52.5,67.2],[119.2,82.9,41.5,60.0],[28.0,150.0,52.0,66.0],[119.1,147.6,41.9,67.0]]],"tet/day-co-tet":[[[5.6,5.1,56.9,97.4],[66.6,5.1,56.9,97.4],[127.6,5.1,56.9,97.4],[5.6,109.1,56.9,97.4],[66.6,109.1,56.9,97.4],[127.6,109.1,56.9,97.4]]],"tet/day-chu-chuc-mung":[[[0.4,3.1,62.5,105.9],[66.1,3.1,57.9,105.9],[127.1,3.1,57.9,105.9],[0.4,109.0,62.5,106.0],[66.1,109.0,57.9,106.0],[127.1,109.0,57.9,106.0]],[[0.4,3.1,62.5,105.9],[66.1,3.1,57.9,105.9],[127.1,3.1,57.9,105.9],[0.4,109.0,62.5,106.0],[66.1,109.0,57.9,106.0],[127.1,109.0,57.9,106.0]],[[0.4,3.1,62.5,105.9],[66.1,3.1,57.9,105.9],[127.1,3.1,57.9,105.9],[0.4,109.0,62.5,106.0],[66.1,109.0,57.9,106.0],[127.1,109.0,57.9,106.0]]],"20-11/day-co-hinh":[[[4.1,3.1,59.9,100.9],[66.1,3.1,59.9,100.9],[128.1,3.1,59.9,100.9],[4.1,107.1,59.9,100.9],[66.1,107.1,59.9,100.9],[128.1,107.1,59.9,100.9]],[[4.1,3.1,59.9,100.9],[66.1,3.1,59.9,100.9],[128.1,3.1,59.9,100.9],[4.1,107.1,59.9,100.9],[66.1,107.1,59.9,100.9],[128.1,107.1,59.9,100.9]]],"20-11/day-chu-20-11":[[[0.4,3.1,47.1,103.4],[47.5,3.1,47.1,103.4],[97.4,3.1,43.9,103.4],[144.1,3.1,43.9,103.4],[4.1,109.1,43.9,103.4],[50.7,109.1,43.9,103.4],[97.4,109.1,43.9,103.4],[144.1,109.1,43.9,103.4]],[[1.4,3.1,46.5,103.4],[50.7,3.1,43.9,103.4],[97.4,3.1,43.9,103.4],[144.1,3.1,43.9,103.4],[4.1,109.1,43.9,103.4],[50.7,109.1,43.9,103.4],[97.4,109.1,43.9,103.4],[144.1,109.1,43.9,103.4]],[[1.4,3.1,46.5,103.4],[50.7,3.1,43.9,103.4],[97.4,3.1,43.9,103.4],[144.1,3.1,43.9,103.4],[4.1,109.1,43.9,103.4],[50.7,109.1,43.9,103.4],[97.4,109.1,43.9,103.4],[144.1,109.1,43.9,103.4]],[[1.4,3.1,46.5,103.4],[50.7,3.1,43.9,103.4],[97.4,3.1,43.9,103.4],[144.1,3.1,43.9,103.4],[4.1,109.1,43.9,103.4],[50.7,109.1,43.9,103.4],[97.4,109.1,46.1,103.4],[143.5,109.1,46.1,103.4]]]};
  /* Đo vị trí từng hình trên trang gốc (một lần cho mỗi trang/kiểu in), để mỗi ô chỉ giữ đúng hình của mình */
  var MEAS = {};
  function measure(fn, page, k, id){
    var key = page + '|' + (k.c ? 'c' : 'l') + '|' + (fn.__mid || (fn.__mid = ++UID));
    if (MEAS[key]) return MEAS[key];
    var html = fn(k, id), box = document.createElement('div');
    box.style.cssText = 'position:fixed;left:-99999px;top:0;width:1900px;height:2350px;visibility:hidden';
    box.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 235" width="1900" height="2350">' + html + '</svg>';
    document.body.appendChild(box);
    var sv = box.firstChild, R0 = sv.getBoundingClientRect(), items = [];
    [].forEach.call(sv.children, function(el){
      var tag = el.tagName.toLowerCase(), r = el.getBoundingClientRect();
      var keep = tag === 'defs' || tag === 'clippath' || tag === 'pattern' || tag === 'lineargradient' || tag === 'radialgradient' || tag === 'style';
      items.push({ h: el.outerHTML, all: keep, x: (r.left - R0.left) / 10, y: (r.top - R0.top) / 10, w: r.width / 10, ht: r.height / 10 });
    });
    box.remove();
    return (MEAS[key] = items);
  }
  function pick(items, c, pad){
    var x0 = c[0] - pad, y0 = c[1] - pad, x1 = c[0] + c[2] + pad, y1 = c[1] + c[3] + pad;
    return items.filter(function(it){
      if (it.all) return true;
      if (!it.w && !it.ht) return false;
      var cx = it.x + it.w / 2, cy = it.y + it.ht / 2;
      return cx >= x0 && cx <= x1 && cy >= y0 && cy <= y1 && it.w <= c[2] * 1.25 + 6 && it.ht <= c[3] * 1.25 + 6;
    }).map(function(it){ return it.h; }).join('');
  }
  function cellSvg(fn, page, c, k, id, x, y, w, h, pad, mid){
    pad = pad == null ? 1.2 : pad;
    var vx = c[0] - pad, vy = c[1] - pad, vw = c[2] + 2 * pad, vh = c[3] + 2 * pad;
    var inner = (typeof document !== 'undefined' && document.body) ? pick(measure(fn, page, k, id), c, pad) : fn(k, id);
    return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="' + vx + ' ' + vy + ' ' + vw + ' ' + vh + '" preserveAspectRatio="' + (mid ? 'xMidYMid' : 'xMidYMin') + ' meet" overflow="visible">' + inner + '</svg>';
  }
  /* dây chữ 20/11: lưới đều 4 x 2 lá cờ mỗi trang */
  (function(){ var g = []; for (var i = 0; i < 8; i++) g.push([5 + (i % 4) * 46.67, 4 + Math.floor(i / 4) * 106, 42, 102]); CELLS['20-11/day-chu-20-11'] = [g, g, g, g]; })();
  function setup(tpl, cells){
    var orig = tpl.pages.slice(), list = [];
    cells.forEach(function(pg, pi){ pg.forEach(function(c){ list.push([pi, c]); }); });
    /* trang mẫu treo: các dây treo chéo, hình phóng to kín trang, ít chữ (chị Hằng, 28/10/2026) */
    function preview(k, id){
      var n = list.length, per = Math.min(5, Math.max(3, Math.ceil(Math.sqrt(n)))), rows = Math.ceil(n / per), s = '', kc = k.c ? '#8a5a2b' : '#1d1d1d';
      s += T(95, 7.5, 5.2, 'Mẫu dây treo', { f: k.c ? '#2a7f88' : '#1d1d1d', w: 800 });
      var top = 13, H = 198 - top, rowH = H / rows, drop = Math.min(16, rowH * .22), sag = 4;
      for (var r = 0; r < rows; r++) {
        var items = list.slice(r * per, (r + 1) * per), m = items.length, y0 = top + r * rowH + 2;
        var ax = 5, bx = 185, ay = y0 + (r % 2 ? drop : 0), by = y0 + (r % 2 ? 0 : drop);  /* dây chéo, xen kẽ hướng cho vui mắt */
        var pt = function(t){ return [ax + (bx - ax) * t, ay + (by - ay) * t + sag * Math.sin(Math.PI * t)]; };
        var d = '';
        for (var q = 0; q <= 30; q++) { var p = pt(q / 30); d += (q ? 'L' : 'M') + n2(p[0]) + ' ' + n2(p[1]); }
        s += '<path d="' + d + '" fill="none" stroke="' + kc + '" stroke-width="1" stroke-linecap="round"/>';
        s += '<circle cx="' + ax + '" cy="' + n2(ay) + '" r="1.8" fill="' + kc + '"/><circle cx="' + bx + '" cy="' + n2(by) + '" r="1.8" fill="' + kc + '"/>';
        var gap = (bx - ax) / per, cw = gap * .94, ch = Math.min(rowH - drop - 5, cw * 1.4);
        var off = (per - m) / 2;
        items.forEach(function(it, i){
          var p = pt((i + off + .5) / per);
          s += cellSvg(orig[it[0]], it[0], it[1], k, id, n2(p[0] - cw / 2), n2(p[1] - 1), n2(cw), n2(ch), .4, true);
          s += '<circle cx="' + n2(p[0]) + '" cy="' + n2(p[1]) + '" r=".9" fill="' + (k.c ? '#e5802f' : '#1d1d1d') + '"/>';
        });
      }
      s += '<rect x="14" y="201" width="162" height="17" rx="8.5" fill="' + (k.c ? '#2a7f88' : '#fff') + '" stroke="' + (k.c ? 'none' : '#1d1d1d') + '" stroke-width=".5"/>';
      s += T(95, 208, 3.7, 'Truy cập os.rmon.edu.vn để sử dụng trọn bộ tài nguyên phong phú', { f: k.c ? '#fff' : '#1d1d1d', w: 800 });
      s += T(95, 214.2, 3, 'Các trang sau: mỗi trang 1 hình, in, tô, cắt rồi xỏ dây', { f: k.c ? '#e6f6f7' : '#555', w: 600 });
      return s;
    }
    function n2(v){ return Math.round(v * 10) / 10; }
    var big = list.map(function(it){ return function(k, id){
      var c = it[1];
      if (c[2] > c[3] * 2.2) return '<g transform="rotate(90 95 109)">' + cellSvg(orig[it[0]], it[0], c, k, id, -16, 18, 222, 186, 1.2, true) + '</g>' + T(95, 220, 3.4, 'Hình xoay ngang để in to vừa trang A4', { f: '#777', w: 600 });
      return cellSvg(orig[it[0]], it[0], c, k, id, 1, 0, 188, 224, 1.2, true); }; });  /* hình chiếm gần trọn trang để cắt treo */
    var oldSub = tpl.sub || orig.map(function(_, i){ return 'Trang ' + (i + 1); });
    tpl.pages = [preview].concat(big);
    tpl.series = true;
    tpl.sub = ['Mẫu treo'].concat(big.map(function(_, i){ return 'Hình ' + (i + 1); }));
    tpl.tag = 'Dây treo · ' + tpl.pages.length + ' trang';
    void oldSub;
  }
  THD.events.forEach(function(e){ e.tpls.forEach(function(t){ var c = CELLS[e.id + '/' + t.id]; if (c) setup(t, c); }); });
})();
