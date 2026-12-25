/* Mầm Xanh Preschool · tạo file "Tính học phí tự động" riêng cho từng trường, ngay trên trình duyệt:
   mở khoá file mẫu bằng mã đã mua, điền tên trường + tài khoản nhận tiền, đổi bộ màu,
   gắn logo, tạo mã VietQR của tài khoản trường, vẽ chữ chìm logo trên nền trang tính. */
(function(){
  var URL0 = 'https://itqpoqksprebkwuyprxr.supabase.co/rest/v1/rpc/', AK = 'sb_publishable_YEFpX7r1GEzsaenztqQsWw_PHw2uQXM';
  var SPK = 'theo-doi-hoc-phi', VER = 9;
  var BANKS = [['Vietcombank', '970436'], ['VietinBank', '970415'], ['BIDV', '970418'], ['Agribank', '970405'],
    ['Techcombank', '970407'], ['MB Bank', '970422'], ['ACB', '970416'], ['VPBank', '970432'], ['TPBank', '970423'],
    ['Sacombank', '970403'], ['VIB', '970441'], ['HDBank', '970437'], ['SHB', '970443'], ['OCB', '970448'], ['MSB', '970426'],
    ['SeABank', '970440'], ['LPBank', '970449'], ['Eximbank', '970431'], ['Nam A Bank', '970428'], ['Bac A Bank', '970409'],
    ['ABBANK', '970425'], ['PVcomBank', '970412'], ['Kienlongbank', '970452'], ['NCB', '970419']];
  /* 6 bộ màu: [tên, đậm, nhấn, nhạt]; file mẫu dựng bằng bộ 1 */
  var THEMES = [['Cam nắng', '7A4320', 'F28C28', 'FFF1E0'], ['Xanh mint', '14635B', '1FB5A3', 'E2F6F2'], ['Xanh biển', '1B4C7E', '2C8DE0', 'E3EFFC'],
    ['Hồng đào', '8A2D58', 'EC6699', 'FDE6EF'], ['Xanh lá', '2D672F', '4FAE3E', 'E6F4E1'],
    ['Đỏ truyền thống', '8E1616', 'D62B22', 'FDECE8']];
  var LIB = { zip: 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',
              qr: 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js' };

  function rpc(fn, b){ return fetch(URL0 + fn, { method: 'POST', headers: { apikey: AK, 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(function(r){ return r.json(); }); }
  function load(src, test){ return new Promise(function(ok, no){ if (test()) return ok(); var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function(){ no(new Error('Chưa tải được thư viện, anh chị kiểm tra mạng nhé.')); }; document.head.appendChild(s); }); }
  function b64(s){ var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  /* chữ đưa vào XML của Excel: thoát ký tự đặc biệt, chữ có dấu viết dạng &#...; như file mẫu */
  function xml(t){
    t = String(t == null ? '' : t).replace(/"/g, '”').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    var out = ''; for (var ch of t) { var c = ch.codePointAt(0); out += c > 127 ? '&#' + c + ';' : ch; } return out;
  }
  function ent(t){ var out = ''; for (var ch of t) { var c = ch.codePointAt(0); out += c > 127 ? '&#' + c + ';' : ch; } return out; }
  function khongDau(t){ return String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D'); }
  function slug(t){ return khongDau(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function blobBytes(c){ return new Promise(function(ok){ c.toBlob(function(b){ b.arrayBuffer().then(function(a){ ok(new Uint8Array(a)); }); }, 'image/png'); }); }
  function img(src){ return new Promise(function(ok, no){ var i = new Image(); i.onload = function(){ ok(i); }; i.onerror = function(){ no(new Error('Chưa đọc được logo của trường.')); }; i.src = src; }); }

  /* ---------- ảnh ---------- */
  function contain(g, im, x, y, w, h){ var k = Math.min(w / im.width, h / im.height), dw = im.width * k, dh = im.height * k; g.drawImage(im, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh); }
  function logoSquare(im){ var c = document.createElement('canvas'); c.width = c.height = 400; contain(c.getContext('2d'), im, 8, 8, 384, 384); return blobBytes(c); }
  function nenTrang(im, name){            /* nền trang tính: 1 logo to mờ + tên trường */
    var W = 2400, H = 1500, c = document.createElement('canvas'); c.width = W; c.height = H;
    var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
    g.globalAlpha = 0.13; contain(g, im, 760 - 220, 520 - 220, 440, 440);
    g.globalAlpha = 1; g.fillStyle = 'rgba(120,110,100,0.16)'; g.textAlign = 'center'; g.font = 'bold 40px Arial';
    g.fillText(name.toUpperCase(), 760, 520 + 220 + 60);
    g.font = '26px Arial'; g.fillText('© Mầm Xanh Preschool · Bản cấp phép sử dụng nội bộ ' + name, 760, 520 + 220 + 106);
    return blobBytes(c);
  }
  function lopMo(im, name){               /* lớp mờ giữa thông báo học phí */
    var W = 900, H = 560, c = document.createElement('canvas'); c.width = W; c.height = H;
    var g = c.getContext('2d'); g.globalAlpha = 0.09; contain(g, im, 300, 50, 300, 300);
    g.globalAlpha = 1; g.fillStyle = 'rgba(90,80,70,0.13)'; g.textAlign = 'center'; g.font = 'bold 38px Arial';
    g.fillText(name.toUpperCase(), W / 2, 418);
    return blobBytes(c);
  }
  /* VietQR tĩnh của tài khoản trường (chuẩn NAPAS, có CRC16) */
  function tlv(t, v){ return t + String(v.length).padStart(2, '0') + v; }
  function crc16(s){ var c = 0xFFFF; for (var i = 0; i < s.length; i++) { c ^= s.charCodeAt(i) << 8; for (var j = 0; j < 8; j++) c = (c & 0x8000) ? ((c << 1) ^ 0x1021) & 0xFFFF : (c << 1) & 0xFFFF; } return c.toString(16).toUpperCase().padStart(4, '0'); }
  function vietqr(bin, stk){
    var acc = tlv('00', 'A000000727') + tlv('01', tlv('00', bin) + tlv('01', stk)) + tlv('02', 'QRIBFTTA');
    var p = tlv('00', '01') + tlv('01', '11') + tlv('38', acc) + tlv('53', '704') + tlv('58', 'VN') + '6304';
    return p + crc16(p);
  }
  function qrPng(text){
    var q = window.qrcode(0, 'M'); q.addData(text); q.make();
    var n = q.getModuleCount(), px = 10, qz = 3, c = document.createElement('canvas'); c.width = c.height = (n + 2 * qz) * px;
    var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#141414';
    for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) if (q.isDark(r, k)) g.fillRect((k + qz) * px, (r + qz) * px, px, px);
    return blobBytes(c);
  }

  /* ---------- dựng file ---------- */
  function build(info, o){
    var name = String(info.truong || '').trim(), T0 = THEMES[0], T = THEMES[(+o.mau || 1) - 1] || T0;
    var bin = (BANKS.filter(function(b){ return b[0] === o.nganhang; })[0] || [])[1];
    if (!bin) return Promise.reject(new Error('Anh chị chọn ngân hàng nhận tiền nhé.'));
    var thay = [[ent('Mầm Xanh Preschool'), xml(name)], [ent('MẦM NON SƯ TỬ BÉ'), xml(name.toUpperCase())],
      ['@@DIACHI@@', xml(o.diachi)], ['@@HOTLINE@@', xml(o.hotline)], ['@@NGANHANG@@', xml(o.nganhang)],
      ['@@STK@@', xml(o.stk)], ['@@CHUTK@@', xml(o.chutk)], ['@@MA@@', xml(info.ma)]];
    function rep(x){
      thay.forEach(function(p){ x = x.split(p[0]).join(p[1]); });
      if (T !== T0) for (var i = 1; i < 4; i++) x = x.replace(new RegExp('rgb="(00|FF)' + T0[i] + '"', 'gi'), 'rgb="$1' + T[i] + '"');
      return x;
    }
    return Promise.all([
      load(LIB.zip, function(){ return !!window.JSZip; }), load(LIB.qr, function(){ return !!window.qrcode; }),
      fetch('files/' + SPK + '.bin?v=' + VER).then(function(r){ if (!r.ok) throw new Error('Chưa tải được file mẫu.'); return r.arrayBuffer(); }),
      crypto.subtle.importKey('raw', b64(info.khoa), 'AES-GCM', false, ['decrypt']), img(info.logo)
    ]).then(function(a){
      var buf = new Uint8Array(a[2]), im = a[4];
      return crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, a[3], buf.slice(12)).then(function(plain){
        return Promise.all([JSZip.loadAsync(plain), logoSquare(im), nenTrang(im, name), lopMo(im, name), qrPng(vietqr(bin, o.stk))]);
      });
    }).then(function(a){
      var z = a[0], jobs = [];
      z.forEach(function(p){ if (/^xl\/media\/image\d+\.png$/.test(p)) z.file(p, a[1]); });
      z.file('xl/media/wm_bg.png', a[2]); z.file('xl/media/wm_ov.png', a[3]); z.file('xl/media/qr_tk.png', a[4]);
      z.forEach(function(p, f){
        if (/^(xl\/worksheets\/sheet\d+|xl\/styles|docProps\/core|xl\/workbook)\.xml$/.test(p))
          jobs.push(f.async('string').then(function(x){ z.file(p, rep(x)); }));
      });
      return Promise.all(jobs).then(function(){ return z.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 }, mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }); });
    });
  }

  window.RMONHP = {
    BANKS: BANKS, THEMES: THEMES, khongDau: khongDau,
    download: function(ma, sdt, o){
      /* mỗi mã tải 3 lần (os_khoa_file_2); máy chủ chưa có hàm mới thì dùng hàm cũ */
      var arg = { p_ma: ma, p_sdt: sdt, p_san_pham: SPK };
      return rpc('os_khoa_file_2', arg).then(function(info){
        return info && info.ok === undefined && !info.loi ? rpc('os_khoa_file', arg) : info;
      }).then(function(info){
        if (!info || !info.ok) throw new Error((info && info.loi) || 'Chưa mở được file.');
        if (window.MAU && MAU.han) MAU.han(true);
        return build(info, o).then(function(blob){
          var a = document.createElement('a'); a.download = 'Tinh-hoc-phi-tu-dong-' + slug(info.truong) + '.xlsx'; a.href = URL.createObjectURL(blob);
          document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(a.href); }, 5000);
          return info;
        });
      });
    }
  };
})();
