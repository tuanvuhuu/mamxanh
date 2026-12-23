/* Theo dõi học phí & in phiếu báo VietQR – chạy 100% trên trình duyệt, lưu localStorage */
(function(){
  var KEY = 'rmonos-tuition-v1';
  var DEFAULTS = {
    thang: new Date().toISOString().slice(0, 7),
    rows: [
      { id: 1, ten: 'Nguyễn Gia Bảo', lop: 'Mầm 1', hocPhi: 3200000, tienAn: 1100000, giamTru: 0, daNop: 4300000 },
      { id: 2, ten: 'Trần Bảo Ngọc', lop: 'Chồi 1', hocPhi: 3200000, tienAn: 1100000, giamTru: 300000, daNop: 0 },
      { id: 3, ten: 'Lê Minh Khang', lop: 'Lá 2', hocPhi: 3500000, tienAn: 1100000, giamTru: 0, daNop: 2000000 },
      { id: 4, ten: 'Phạm Thảo Vy', lop: 'Nhà trẻ', hocPhi: 3600000, tienAn: 1050000, giamTru: 0, daNop: 0 }
    ]
  };

  function load(){
    try {
      var d = JSON.parse(localStorage.getItem(KEY) || 'null');
      return d && Array.isArray(d.rows) ? d : JSON.parse(JSON.stringify(DEFAULTS));
    } catch(e){ return JSON.parse(JSON.stringify(DEFAULTS)); }
  }
  function save(d){ try { localStorage.setItem(KEY, JSON.stringify(d)); } catch(e){} }
  function fmt(n){ return Math.round(Number(n) || 0).toLocaleString('vi-VN') + 'đ'; }
  function esc(t){ return String(t == null ? '' : t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function calc(r){
    var phaiThu = Math.max(0, (Number(r.hocPhi) || 0) + (Number(r.tienAn) || 0) - (Number(r.giamTru) || 0));
    var conThieu = Math.max(0, phaiThu - (Number(r.daNop) || 0));
    return { phaiThu: phaiThu, conThieu: conThieu };
  }

  window.initHocPhiApp = function(rootEl, getBankInfo){
    if (!rootEl) return;
    var st = load();

    function render(){
      var tongPhai = 0, tongDa = 0, tongThieu = 0;
      var rowsHtml = st.rows.map(function(r, idx){
        var c = calc(r);
        tongPhai += c.phaiThu;
        tongDa += (Number(r.daNop) || 0);
        tongThieu += c.conThieu;
        var done = c.conThieu === 0;
        return '<tr data-id="' + r.id + '">' +
          '<td>' + (idx + 1) + '</td>' +
          '<td><input class="app-in" data-k="ten" value="' + esc(r.ten) + '"></td>' +
          '<td><input class="app-in sm" data-k="lop" value="' + esc(r.lop) + '"></td>' +
          '<td><input class="app-in num" type="number" step="50000" data-k="hocPhi" value="' + r.hocPhi + '"></td>' +
          '<td><input class="app-in num" type="number" step="50000" data-k="tienAn" value="' + r.tienAn + '"></td>' +
          '<td><input class="app-in num" type="number" step="50000" data-k="giamTru" value="' + r.giamTru + '"></td>' +
          '<td class="num">' + fmt(c.phaiThu) + '</td>' +
          '<td><input class="app-in num" type="number" step="100000" data-k="daNop" value="' + r.daNop + '"></td>' +
          '<td class="num strong ' + (done ? 'ok' : 'warn') + '">' + (done ? 'Đã đủ' : fmt(c.conThieu)) + '</td>' +
          '<td class="act">' +
            '<button type="button" class="btn light small js-qr" data-id="' + r.id + '">Phiếu &amp; QR</button> ' +
            '<button type="button" class="btn light small js-paid" data-id="' + r.id + '" title="Đánh dấu đã thu đủ">✓</button> ' +
            '<button type="button" class="btn light small js-del" data-id="' + r.id + '" aria-label="Xóa">×</button>' +
          '</td></tr>';
      }).join('');

      var tyLe = tongPhai > 0 ? Math.round((tongDa / tongPhai) * 100) : 0;
      rootEl.innerHTML =
        '<div class="app-box">' +
          '<div class="app-kpis">' +
            '<div class="app-kpi"><span>Tổng phải thu</span><b>' + fmt(tongPhai) + '</b></div>' +
            '<div class="app-kpi"><span>Đã thu (' + tyLe + '%)</span><b>' + fmt(tongDa) + '</b></div>' +
            '<div class="app-kpi accent"><span>Còn phải thu</span><b>' + fmt(tongThieu) + '</b></div>' +
          '</div>' +
          '<div class="app-cfg">' +
            '<label>Kỳ học phí <input type="month" id="hp-thang" value="' + esc(st.thang) + '"></label>' +
            '<button type="button" class="btn small" id="hp-add">+ Thêm học sinh</button>' +
            '<button type="button" class="btn cta small" id="hp-csv">Xuất Excel (.csv)</button>' +
            '<button type="button" class="btn light small" id="hp-reset">Khôi phục mẫu</button>' +
          '</div>' +
          '<div class="app-table-wrap"><table class="app-table">' +
            '<thead><tr><th>#</th><th>Họ tên bé</th><th>Lớp</th><th>Học phí</th><th>Tiền ăn</th><th>Giảm trừ</th><th>Phải thu</th><th>Đã nộp</th><th>Còn thiếu</th><th>Thao tác</th></tr></thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table></div>' +
          '<div id="hp-slip-area"></div>' +
        '</div>';

      rootEl.querySelector('#hp-thang').onchange = function(){ st.thang = this.value; save(st); };
      rootEl.querySelector('#hp-add').onclick = function(){
        st.rows.push({ id: Date.now(), ten: 'Bé mới', lop: 'Mầm 1', hocPhi: 3200000, tienAn: 1100000, giamTru: 0, daNop: 0 });
        save(st); render();
      };
      rootEl.querySelector('#hp-reset').onclick = function(){
        st = JSON.parse(JSON.stringify(DEFAULTS)); save(st); render();
      };
      rootEl.querySelector('#hp-csv').onclick = function(){
        var lines = [['STT','Ho ten be','Lop','Hoc phi','Tien an','Giam tru','Phai thu','Da nop','Con thieu']];
        st.rows.forEach(function(r, i){
          var c = calc(r);
          lines.push([i+1, r.ten, r.lop, r.hocPhi, r.tienAn, r.giamTru, c.phaiThu, r.daNop, c.conThieu]);
        });
        var csv = '\uFEFF' + lines.map(function(row){ return row.map(function(v){ return '"' + String(v).replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n');
        var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'hoc-phi-' + (st.thang || 'mam-non') + '.csv';
        document.body.appendChild(a); a.click(); a.remove();
      };

      rootEl.querySelectorAll('.app-in').forEach(function(inp){
        inp.addEventListener('change', function(){
          var id = Number(this.closest('tr').dataset.id), k = this.dataset.k;
          var row = st.rows.find(function(x){ return x.id === id; });
          if (!row) return;
          row[k] = this.type === 'number' ? Number(this.value) || 0 : this.value.trim();
          save(st); render();
        });
      });

      rootEl.querySelectorAll('.js-paid').forEach(function(btn){
        btn.onclick = function(){
          var id = Number(this.dataset.id);
          var row = st.rows.find(function(x){ return x.id === id; });
          if (!row) return;
          row.daNop = calc(row).phaiThu;
          save(st); render();
        };
      });

      rootEl.querySelectorAll('.js-del').forEach(function(btn){
        btn.onclick = function(){
          var id = Number(this.dataset.id);
          st.rows = st.rows.filter(function(x){ return x.id !== id; });
          save(st); render();
        };
      });

      rootEl.querySelectorAll('.js-qr').forEach(function(btn){
        btn.onclick = function(){
          var id = Number(this.dataset.id);
          var r = st.rows.find(function(x){ return x.id === id; });
          if (!r) return;
          var c = calc(r);
          var P = (window.MAU && window.MAU.P) || {};
          var H = typeof getBankInfo === 'function' ? (getBankInfo() || {}) : {};
          var amount = c.conThieu > 0 ? c.conThieu : c.phaiThu;
          var addInfo = 'HP ' + r.ten + ' ' + r.lop + ' ' + st.thang;
          var bankCode = (H.nganhang || '').split(' - ')[0].trim();
          var qrHtml = (bankCode && H.stk)
            ? '<img src="https://img.vietqr.io/image/' + encodeURIComponent(bankCode) + '-' + encodeURIComponent(H.stk) + '-compact2.png?amount=' + amount + '&addInfo=' + encodeURIComponent(addInfo) + '&accountName=' + encodeURIComponent(H.chutk || '') + '" alt="Mã QR chuyển khoản" style="width:180px;border-radius:12px;border:1px solid var(--line)">'
            : '<p class="note">Điền Ngân hàng &amp; Số tài khoản ở khung trên để tự động hiện mã VietQR.</p>';
          var slip = rootEl.querySelector('#hp-slip-area');
          slip.innerHTML =
            '<div class="app-slip">' +
              '<div class="app-slip-hd"><div>' + (P.logo ? '<img src="' + P.logo + '" alt="Logo" style="height:40px">' : '') +
              '<b>' + esc(P.name || 'Mầm Xanh Preschool') + '</b></div><span>THÔNG BÁO HỌC PHÍ ' + esc(st.thang) + '</span></div>' +
              '<p>Học sinh: <b>' + esc(r.ten) + '</b> · Lớp: <b>' + esc(r.lop) + '</b></p>' +
              '<div class="app-slip-body">' +
                '<div class="app-slip-grid">' +
                  '<span>Học phí:</span><b>' + fmt(r.hocPhi) + '</b>' +
                  '<span>Tiền ăn / bán trú:</span><b>' + fmt(r.tienAn) + '</b>' +
                  '<span>Giảm trừ:</span><b>-' + fmt(r.giamTru) + '</b>' +
                  '<span>Đã nộp:</span><b>' + fmt(r.daNop) + '</b>' +
                  '<span class="total">CẦN THANH TOÁN:</span><b class="total">' + fmt(c.conThieu) + '</b>' +
                '</div>' +
                '<div class="app-slip-qr">' + qrHtml + '</div>' +
              '</div>' +
              '<div class="cta-row"><button type="button" class="btn small" onclick="window.print()">In thông báo</button>' +
              '<button type="button" class="btn light small" id="hp-close-slip">Đóng</button></div>' +
            '</div>';
          slip.querySelector('#hp-close-slip').onclick = function(){ slip.innerHTML = ''; };
          slip.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        };
      });
    }

    render();
  };
})();
