/* Phiếu học tập theo sự kiện: lõi vẽ (khung 190 x 260 mm), chuyển bản tô màu ngay trên trình duyệt. */
(function(){
  var EV = [], UID = 0, NS = 'http://www.w3.org/2000/svg', cache = {};
  function cls(el){ return ' ' + (el.getAttribute('class') || '') + ' '; }
  function walk(el){
    [].slice.call(el.children).forEach(function(c){
      var k = cls(c), tag = c.tagName.toLowerCase(), op = c.getAttribute('opacity');
      if (tag === 'defs' || tag === 'clippath' || tag === 'filter' || tag === 'image') return;
      if (/ (co|sn) /.test(k) || (op !== null && +op <= 0.6 && tag !== 'text')) { c.parentNode.removeChild(c); return; }
      if (/ (lo|keep) /.test(k)) return;
      /* nền phẳng (nền mê cung…): bản tô để trắng, không thêm viền */
      if (/ bg /.test(k)) { c.setAttribute('fill', '#fff'); c.removeAttribute('stroke'); return; }
      c.removeAttribute('opacity');
      var fill = c.getAttribute('fill'), st = c.getAttribute('stroke'), url = fill && fill.indexOf('url') === 0;
      if (tag === 'text') { c.setAttribute('fill', '#1d1d1d'); if (st && st !== 'none') c.setAttribute('stroke', '#fff'); }
      else if (tag === 'g') {
        if (st && st !== 'none') c.setAttribute('stroke', '#1d1d1d');
        if (fill && fill !== 'none' && !url) c.setAttribute('fill', '#fff');
      } else if (fill && fill !== 'none' && !url) {
        var w = /^#?(fff|ffffff)$/i.test(fill.replace('#', '')) && tag === 'rect' && +(c.getAttribute('width') || 0) > 150;
        c.setAttribute('fill', '#fff');
        if (!w) { if (!st || st === 'none') { c.setAttribute('stroke', '#1d1d1d'); c.setAttribute('stroke-width', '.45'); } else c.setAttribute('stroke', '#1d1d1d'); }
      } else if (st && st !== 'none') c.setAttribute('stroke', '#1d1d1d');
      walk(c);
    });
  }
  function line(key, s){
    if (cache[key]) return cache[key];
    var doc = new DOMParser().parseFromString('<svg xmlns="' + NS + '">' + s + '</svg>', 'image/svg+xml');
    walk(doc.documentElement);
    return (cache[key] = new XMLSerializer().serializeToString(doc.documentElement).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''));
  }
  function frame(inner){ return '<svg xmlns="' + NS + '" viewBox="0 0 190 260" width="100%" height="100%">' + inner + '</svg>'; }
  function svg(t, p, m){ var s = t.pages[p || 0]; return frame((m === 'line' ? line(t.id + p, s) : s).replace(/@@/g, ++UID)); }
  function thumb(t){ return frame(t.pages[0].replace(/@@/g, ++UID)); }
  /* Ba nhóm lọc. Chủ đề theo chương trình GDMN, Mùa, Sự kiện (sự kiện tự thêm khi có phiếu).
     Mục chưa có phiếu hiện nhãn "Sắp có". Thêm mục mới: thêm [mã, tên nút, tên đầy đủ] vào items. */
  var GROUPS = [
    { id: 'chu-de', name: 'Chủ đề', items: [['truong-mam-non', 'Trường mầm non'], ['ban-than', 'Bản thân'], ['gia-dinh', 'Gia đình'], ['nghe-nghiep', 'Nghề nghiệp'], ['dong-vat', 'Thế giới động vật'], ['thuc-vat', 'Thế giới thực vật'], ['giao-thong', 'Phương tiện giao thông'], ['nuoc-hien-tuong', 'Nước và hiện tượng tự nhiên'], ['que-huong', 'Quê hương – Đất nước – Bác Hồ']] },
    { id: 'mua', name: 'Mùa', items: [['xuan', 'Xuân', 'Mùa xuân'], ['ha', 'Hạ', 'Mùa hạ'], ['thu', 'Thu', 'Mùa thu'], ['dong', 'Đông', 'Mùa đông']] },
    { id: 'su-kien', name: 'Sự kiện', items: [] }
  ].map(function(g){ g.items = g.items.map(function(x){ return { id: x[0], name: x[1], full: x[2] || x[1], date: x[1], group: g.id, tpls: [] }; }); return g; });
  /* PSK.add({id, name, date, group}, [ {id, name, tag, steps, pages:[svg]} ]) — group mặc định 'su-kien' */
  function add(ev, tpls){
    var g = GROUPS.filter(function(x){ return x.id === (ev.group || 'su-kien'); })[0];
    var e = g.items.filter(function(x){ return x.id === ev.id; })[0];
    if (!e) { e = { id: ev.id, name: ev.name, full: ev.name, date: ev.date, group: g.id, tpls: [] }; g.items.push(e); }
    if (EV.indexOf(e) < 0) EV.push(e);
    e.tpls = e.tpls.concat(tpls);
  }
  window.PSK = { events: EV, groups: GROUPS, svg: svg, thumb: thumb, add: add };
})();
