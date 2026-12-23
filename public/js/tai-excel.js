/* Mầm Xanh Preschool · tạo file Excel bản quyền: giải mã mẫu, gắn logo mờ nền (watermark), tên trường, đầu trang in, khoá trang tính */
(function(){
  var URL0 = 'https://itqpoqksprebkwuyprxr.supabase.co/rest/v1/rpc/', AK = 'sb_publishable_YEFpX7r1GEzsaenztqQsWw_PHw2uQXM';
  function rpc(fn, b){ return fetch(URL0 + fn, { method: 'POST', headers: { apikey: AK, 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(function(r){ return r.json(); }); }
  function load(src){ return new Promise(function(ok, no){ if (window.JSZip) return ok(); var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function b64(s){ var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function xe(t){ return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  /* băm mật khẩu khoá trang tính kiểu Excel */
  function pwHash(pw){ var h = 0; for (var i = pw.length - 1; i >= 0; i--) { h = ((h >> 14) & 1) | ((h << 1) & 0x7fff); h ^= pw.charCodeAt(i); } h = ((h >> 14) & 1) | ((h << 1) & 0x7fff); h ^= pw.length; h ^= 0xCE4B; return h.toString(16).toUpperCase(); }

  /* ảnh nền: logo trường to, mờ + tên trường + dòng bản quyền, lặp khắp trang tính */
  function watermark(logo, name, ma){
    return new Promise(function(ok){
      var img = new Image();
      img.onload = function(){
        var W = 1400, H = 900, c = document.createElement('canvas'); c.width = W; c.height = H;
        var g = c.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H);
        g.globalAlpha = 0.09;
        var k = Math.min(620 / img.width, 420 / img.height), w = img.width * k, h = img.height * k;
        g.drawImage(img, (W - w) / 2, (H - h) / 2 - 60, w, h);
        g.globalAlpha = 0.13; g.fillStyle = '#6b4423'; g.textAlign = 'center';
        g.font = 'bold 46px Arial'; g.fillText(name.toUpperCase(), W / 2, H / 2 + h / 2 + 10);
        g.font = '26px Arial'; g.fillText('© Mầm Xanh Preschool · Bản cấp phép sử dụng nội bộ ' + name + ' · mã ' + ma, W / 2, H / 2 + h / 2 + 56);
        c.toBlob(function(b){ b.arrayBuffer().then(function(a){ ok(new Uint8Array(a)); }); }, 'image/png');
      };
      img.src = logo;
    });
  }

  /* đặt logo vừa khung 3:2, nền trong suốt */
  function fitLogo(logo){
    return new Promise(function(ok){
      var img = new Image();
      img.onload = function(){
        var W = 360, H = 240, c = document.createElement('canvas'); c.width = W; c.height = H;
        var k = Math.min((W - 16) / img.width, (H - 16) / img.height), w = img.width * k, h = img.height * k;
        c.getContext('2d').drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
        c.toBlob(function(b){ b.arrayBuffer().then(function(x){ ok(new Uint8Array(x)); }); }, 'image/png');
      };
      img.src = logo;
    });
  }
  function build(sp, fileName, info){
    return Promise.all([
      load('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'),
      fetch('files/' + sp + '.bin?v=4').then(function(r){ return r.arrayBuffer(); }),
      crypto.subtle.importKey('raw', b64(info.khoa), 'AES-GCM', false, ['decrypt'])
    ]).then(function(a){
      var buf = new Uint8Array(a[1]);
      return crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, a[2], buf.slice(12));
    }).then(function(plain){
      return Promise.all([JSZip.loadAsync(plain), watermark(info.logo, info.truong, info.ma), fitLogo(info.logo)]);
    }).then(function(a){
      var z = a[0], png = a[1], name = info.truong, pw = pwHash('RMONOS-' + info.ma);
      function ent(t){ return t.replace(/[^\x00-\x7f]/g, function(ch){ return '&#' + ch.charCodeAt(0) + ';'; }); }
      function rep(t){
        [['Số liệu mẫu: Mầm Xanh Preschool', '© Mầm Xanh Preschool · Bản cấp phép sử dụng nội bộ ' + xe(name)], ['Mầm Xanh Preschool', xe(name)]].forEach(function(p){
          t = t.split(p[0]).join(p[1]).split(ent(p[0])).join(p[1]);
        });
        return t;
      }
      z.file('xl/media/rmonos-wm.png', png);
      /* logo trường thay ô 'LOGO TRƯỜNG' ở phiếu báo phụ huynh, phiếu lương */
      z.forEach(function(path){ if (/^xl\/media\/image\d+\.png$/.test(path)) z.file(path, a[2]); });
      var jobs = [];
      /* loại tệp png */
      jobs.push(z.file('[Content_Types].xml').async('string').then(function(x){
        if (!/Extension="png"/i.test(x)) x = x.replace('<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">', '$&<Default Extension="png" ContentType="image/png"/>');
        z.file('[Content_Types].xml', x);
      }));
      /* tên trường: thay số liệu mẫu */
      var ss = z.file('xl/sharedStrings.xml');
      if (ss) jobs.push(ss.async('string').then(function(x){
        x = rep(x);
        z.file('xl/sharedStrings.xml', x);
      }));
      /* thông tin tệp */
      var core = z.file('docProps/core.xml');
      if (core) jobs.push(core.async('string').then(function(x){
        var DC = ' xmlns:dc="http://purl.org/dc/elements/1.1/"';
        x = x.replace(/<dc:(creator|title|description)\b[^>]*>[^<]*<\/dc:\1>/g, '');
        x = x.replace('</cp:coreProperties>', '<dc:creator' + DC + '>' + xe(name) + '</dc:creator><dc:title' + DC + '>' + xe(fileName + ' · ' + name) + '</dc:title><dc:description' + DC + '>' + xe('© Mầm Xanh Preschool · Bản cấp phép sử dụng nội bộ ' + name + ' · mã ' + info.ma) + '</dc:description></cp:coreProperties>');
        z.file('docProps/core.xml', x);
      }));
      /* từng trang tính: nền watermark, đầu/chân trang in, khoá */
      z.forEach(function(path){
        var m = path.match(/^xl\/worksheets\/(sheet\d+)\.xml$/); if (!m) return;
        var rels = 'xl/worksheets/_rels/' + m[1] + '.xml.rels';
        jobs.push(Promise.all([z.file(path).async('string'), z.file(rels) ? z.file(rels).async('string') : Promise.resolve(null)]).then(function(r){
          var x = rep(r[0]), rl = r[1];
          if (!rl) rl = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"></Relationships>';
          rl = rl.replace('</Relationships>', '<Relationship Id="rIdRmonWm" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/rmonos-wm.png"/></Relationships>');
          z.file(rels, rl);
          if (!/xmlns:r=/.test(x.slice(0, 600))) x = x.replace('<worksheet ', '<worksheet xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" ');
          /* khoá: thêm mật khẩu, sheet chưa khoá thì khoá luôn */
          if (/<sheetProtection\b/.test(x)) x = x.replace(/<sheetProtection\b/, '<sheetProtection password="' + pw + '"');
          else x = x.replace(/(<\/sheetData>(?:<sheetCalcPr[^>]*\/>)?)/, '$1<sheetProtection password="' + pw + '" sheet="1" objects="1" scenarios="1" formatColumns="0" formatRows="0"/>');
          /* đầu trang và chân trang khi in */
          var hf = '<headerFooter><oddHeader>&amp;L&amp;"Arial,Bold"' + xe(name) + '&amp;R&amp;"Arial,Italic"Bản quyền · ' + xe(info.ma) + '</oddHeader><oddFooter>&amp;L' + xe(name) + ' · Mầm Xanh Preschool&amp;RTrang &amp;P/&amp;N</oddFooter></headerFooter>';
          x = x.replace(/<headerFooter[\s\S]*?<\/headerFooter>|<headerFooter\/>/, '');
          if (/<pageSetup\b[^>]*\/>/.test(x)) x = x.replace(/(<pageSetup\b[^>]*\/>)/, '$1' + hf);
          else x = x.replace(/(<pageMargins\b[^>]*\/>)/, '$1' + hf);
          /* nền: đứng sau drawing/legacyDrawing, trước oleObjects/tableParts/extLst */
          var pic = '<picture r:id="rIdRmonWm"/>';
          var at = x.search(/<(oleObjects|controls|webPublishItems|tableParts|extLst)\b/);
          x = at > -1 ? x.slice(0, at) + pic + x.slice(at) : x.replace('</worksheet>', pic + '</worksheet>');
          z.file(path, x);
        }));
      });
      return Promise.all(jobs).then(function(){ return z.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }); });
    });
  }

  window.RMONXL = {
    download: function(sp, fileName, ma, sdt){
      var arg = { p_ma: ma, p_sdt: sdt, p_san_pham: sp };
      return rpc('os_khoa_file_2', arg).then(function(info){
        return info && info.ok === undefined && !info.loi ? rpc('os_khoa_file', arg) : info;
      }).then(function(info){
        if (!info || !info.ok) throw new Error((info && info.loi) || 'Chưa mở được file.');
        if (window.MAU && MAU.han) MAU.han(true);
        return build(sp, fileName, info).then(function(blob){
          var slug = (info.truong || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
          var a = document.createElement('a'); a.download = fileName + '-' + slug + '.xlsx'; a.href = URL.createObjectURL(blob);
          document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(a.href); }, 5000);
          return info;
        });
      });
    }
  };
})();
