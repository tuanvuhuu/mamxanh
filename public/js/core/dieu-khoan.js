/* Thời hạn và điều khoản sử dụng mã kích hoạt: dùng chung cho trang thanh toán (hiện ngay khi nhận tiền)
   và tin nhắn gửi khách ở trang quản lý mã. sps: danh sách mã sản phẩm của mã kích hoạt. */
(function(){
  function dk(sps){
    sps = [].concat(sps || []);
    var laKH = sps.some(function(k){ return /^(ke-hoach|giao-an)/.test(k); }),
        laEx = sps.some(function(k){ return k === 'theo-doi-hoc-phi' || k === 'khung-luong'; });
    var han = (laEx ? 'Mã có 3 lượt tải file. File đã tải về dùng lâu dài.' : 'Mã dùng 1 năm kể từ ngày kích hoạt. File đã tải về dùng lâu dài.') +
      '';
    var dung = 'Anh chị mở os.rmon.edu.vn, vào công cụ đã mua, tải logo trường, nhập mã và số điện thoại để mở khóa. Logo và tên trường được khóa theo mã, mọi file tải về mang tên và logo của trường.' +
      (sps.indexOf('giao-an-ngay') > -1 || sps.indexOf('giao-an-thang') > -1 ? ' Trên trang Giáo án chi tiết có nút "Tải cả tháng · cả 3 độ tuổi" để tải trọn bộ một lần.' : '');
    var khoan = [
      'Bản quyền thuộc Mầm Xanh Preschool, cấp phép sử dụng nội bộ cho trường đã mua.',
      'Mỗi mã dùng trên tối đa 3 thiết bị (mỗi trình duyệt trên điện thoại, máy tính tính là 1 thiết bị; dùng chế độ ẩn danh cũng tính là thiết bị mới).',
      'Anh chị vui lòng không chia sẻ mã, sao chép, bán lại tài liệu để giữ mã không bị khóa.'
    ];
    var lh = 'Cần hỗ trợ anh chị nhắn Zalo 0981 810 826 hoặc 0386 918 591.';
    return {
      dung: dung, han: han, khoan: khoan, lh: lh,
      text: '🔓 CÁCH DÙNG\nVào os.rmon.edu.vn › công cụ đã mua › tải logo trường › nhập mã và SĐT.' +
        (sps.indexOf('giao-an-ngay') > -1 || sps.indexOf('giao-an-thang') > -1 ? '\nGiáo án: bấm "Tải cả tháng · cả 3 độ tuổi".' : '') +
        '\n\n⏳ THỜI HẠN\n' + (laEx ? '3 lượt tải file' : '1 năm từ ngày kích hoạt') + ', file đã tải dùng lâu dài.' + '' +
        '\n\n📌 ĐIỀU KHOẢN\n• Bản quyền Mầm Xanh Preschool, cấp phép nội bộ cho trường đã mua.\n• Tối đa 3 thiết bị (mỗi trình duyệt tính 1 thiết bị).\n• Anh chị vui lòng không chia sẻ mã, sao chép, bán lại tài liệu để giữ mã không bị khóa.' +
        '\n\n📞 Hỗ trợ Zalo: 0981 810 826 · 0386 918 591\nTrân trọng! 💚',
      html: '<div class="dk-box"><b>Thời hạn</b><p>' + han + '</p><b>Điều khoản sử dụng</b><ul>' + khoan.map(function(x){ return '<li>' + x + '</li>'; }).join('') + '</ul><p>' + lh + '</p></div>'
    };
  }
  window.RMON_DK = dk;
})();
