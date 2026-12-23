/* Nhóm Zalo hỗ trợ khách đã mua (chị Hằng chốt 13/11/2026): khách nhận mã tự động,
   kèm nút vào nhóm để được hướng dẫn khi lúng túng và nghe báo công cụ mới.
   Có link mời nhóm (dạng https://zalo.me/g/...) thì dán vào LINK. Để trống: nút mở Zalo Mầm Xanh Preschool 1-1. */
(function(){
  var LINK = 'https://zalo.me/g/kkizsrema9zmhhkwmxqe';
  var DU_PHONG = 'https://zalo.me/0981810826';
  function nut(nho){
    var txt = LINK ? 'Vào nhóm Zalo hỗ trợ khách hàng' : 'Nhắn Zalo Mầm Xanh Preschool để được hướng dẫn';
    return '<a class="btn ' + (nho ? 'ghost small' : 'ghost') + ' nhom-zalo-btn" href="' + (LINK || DU_PHONG) + '" target="_blank" rel="noopener" data-nhom>' + txt + '</a>';
  }
  window.RMON_NHOM = {
    link: LINK,
    /* Sau khi trả tiền: khối lời mời đầy đủ */
    mua: function(){
      return '<div class="nhom-zalo"><b>Lần đầu dùng chưa quen? Mầm Xanh Preschool hỗ trợ tận nơi</b>' +
        '<span>' + (LINK ? 'Vào nhóm Zalo khách hàng Mầm Xanh Preschool: Mầm Xanh Preschool hướng dẫn kích hoạt, cách dùng từng công cụ, trả lời trong ngày và báo công cụ mới.' : 'Nhắn Zalo Mầm Xanh Preschool: Mầm Xanh Preschool hướng dẫn kích hoạt và cách dùng công cụ, trả lời trong ngày.') + '</span>' + nut(false) + '</div>';
    },
    /* Trong ô bản quyền đã kích hoạt: nút nhỏ */
    nho: function(){ return nut(true); }
  };
  document.addEventListener('click', function(e){
    if (e.target.closest && e.target.closest('[data-nhom]') && window.RMTD) window.RMTD.ghi('vao_nhom', location.pathname.replace(/^\/|\.html$/g, '') || 'trang-chu');
  });
})();
