/* Tạo hình: chia mẫu MIỄN PHÍ và gói "Tạo hình nâng cao" Nội bộ (mở bằng mã, sản phẩm 'tao-hinh-nang-cao').
   Quy tắc của chị Hằng (30/10/2026): trong mỗi sự kiện, mỗi DẠNG mẫu (phong bì, hộp quà, thư, rối, dây treo, mặt nạ,
   lì xì…) chỉ để 3 mẫu miễn phí; từ mẫu thứ 4 cùng dạng trở đi đưa vào gói Nội bộ bằng cách thêm id vào PAID dưới đây.
   Khi thêm mẫu mới cho trang Tạo hình, nhớ xem dạng đó đã đủ 3 mẫu miễn phí chưa.
   Trang tao-hinh.html: mặc định chỉ hiện mẫu miễn phí; tao-hinh.html?goi=nang-cao hiện các mẫu Nội bộ. */
(function(){
  var PAID = {
    'halloween': ['bang-dau-doi', 'day-ma-trang', 'day-bi-ngo-mat-cuoi'],
    '20-11': ['con-ve-co-giao'],
    'giang-sinh': [
      /* thư gửi ông già Noel: miễn phí thu-noel-chon-qua, thu-noel-mat-rau, thu-noel-rau-dai */
      'thu-noel-nen-navy', 'thu-noel-day-den', 'thu-noel-phong-bi', 'thu-noel-nen-xanh', 'thu-noel-chu-to', 'thu-noel-doodle', 'thu-noel-cham-bi',
      /* phong bì: miễn phí ông Noel, người tuyết, tuần lộc */
      'phong-bi-chu-lun', 'phong-bi-banh-gung', 'phong-bi-tram-thu', 'phong-bi-dem-noel', 'phong-bi-ong-khoi',
      /* hộp quà: miễn phí hop-qua-gap, hop-goi-noel, hop-vuong-6-hinh */
      'hop-kim-tu-thap', 'hop-vuong-ong-noel', 'hop-qua-ho-ho-ho', 'hop-canh-hoa', 'hop-ngoi-nha', 'hop-keo-tam-giac',
      /* rối: miễn phí rối que, rối ngón tay, rối miệng mở */
      'roi-ngon-tay-chu-lun', 'noel-ket-ong-khoi',
      /* đồ chơi giấy cử động, cuộn: miễn phí ống giấy, người tuyết lắc lư, nón chân lò xo */
      'bup-be-dan-anh', 'ban-noel-lac-lu', 'noel-quat-cuon-non',
      /* dây treo: miễn phí đồ treo cây thông, dây cờ, dây bông tuyết */
      'day-nhan-vat-noel'],
    'tet': ['li-xi-mini']
  };
  var nc = /[?&]goi=nang-cao\b/.test(location.search);
  THD.nangCao = nc;
  THD.them = {};
  THD.events.forEach(function(e){
    var p = PAID[e.id] || [];
    var co = e.tpls.filter(function(t){ return p.indexOf(t.id) > -1; });
    THD.them[e.id] = co.length;
    e.tpls = nc ? co : e.tpls.filter(function(t){ return p.indexOf(t.id) < 0; });
  });
  if (nc) for (var i = THD.events.length - 1; i >= 0; i--) if (!THD.events[i].tpls.length) THD.events.splice(i, 1);
})();
