/* Xếp nhóm Sự kiện theo năm học (nạp SAU mọi file sự kiện). Sự kiện mới: thêm mã vào danh sách. */
(function(){
  var ORDER = ['khai-giang', 'trung-thu', '20-10', 'halloween', '20-11', 'giang-sinh', 'tet-duong-lich', 'tet-nguyen-dan', '8-3', 'gio-to', '30-4', '1-6', 'moi-truong'];
  var g = (window.PSK && PSK.groups || []).filter(function(x){ return x.id === 'su-kien'; })[0];
  if (!g) return;
  function k(it){ var i = ORDER.indexOf(it.id); return i < 0 ? 999 : i; }
  g.items.sort(function(a, b){ return k(a) - k(b); });
})();
