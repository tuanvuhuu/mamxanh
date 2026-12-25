/* Bảng tính lương tự động mầm non – chạy 100% trên trình duyệt, lưu localStorage */
(function(){
  var KEY = 'rmonos-payroll-v1';
  var DEFAULTS = {
    thang: new Date().toISOString().slice(0, 7),
    congChuan: 26,
    tyLeBH: 10.5,
    rows: [
      { id: 1, ten: 'Nguyễn Thị Lan', chucVu: 'Giáo viên chính', luongCB: 8500000, phuCap: 1200000, cong: 26, thuong: 500000, phat: 0 },
      { id: 2, ten: 'Trần Minh Anh', chucVu: 'Giáo viên phụ', luongCB: 7000000, phuCap: 900000, cong: 25, thuong: 300000, phat: 0 },
      { id: 3, ten: 'Lê Thu Hà', chucVu: 'Bảo mẫu', luongCB: 6200000, phuCap: 700000, cong: 26, thuong: 200000, phat: 0 },
      { id: 4, ten: 'Phạm Thị Mai', chucVu: 'Cấp dưỡng / Bếp', luongCB: 6500000, phuCap: 800000, cong: 24, thuong: 200000, phat: 100000 }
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

  function calc(r, st){
    var cc = Math.max(1, Number(st.congChuan) || 26);
    var luongCong = (Number(r.luongCB) || 0) * ((Number(r.cong) || 0) / cc);
    var tongThuNhap = luongCong + (Number(r.phuCap) || 0) + (Number(r.thuong) || 0);
    var bh = (Number(r.luongCB) || 0) * ((Number(st.tyLeBH) || 0) / 100);
    var thucLinh = Math.max(0, tongThuNhap - bh - (Number(r.phat) || 0));
    return { luongCong: Math.round(luongCong), tongThuNhap: Math.round(tongThuNhap), bh: Math.round(bh), thucLinh: Math.round(thucLinh) };
  }

  window.initBangLuongApp = function(rootEl){
    if (!rootEl) return;
    var st = load();

    function render(){
      var tongQuy = 0, tongBH = 0;
      var rowsHtml = st.rows.map(function(r, idx){
        var c = calc(r, st);
        tongQuy += c.thucLinh;
        tongBH += c.bh;
        return '<tr data-id="' + r.id + '">' +
          '<td>' + (idx + 1) + '</td>' +
          '<td><input class="app-in" data-k="ten" value="' + esc(r.ten) + '"></td>' +
          '<td><input class="app-in" data-k="chucVu" value="' + esc(r.chucVu) + '"></td>' +
          '<td><input class="app-in num" type="number" step="100000" data-k="luongCB" value="' + r.luongCB + '"></td>' +
          '<td><input class="app-in num" type="number" step="50000" data-k="phuCap" value="' + r.phuCap + '"></td>' +
          '<td><input class="app-in num sm" type="number" step="0.5" min="0" max="31" data-k="cong" value="' + r.cong + '"></td>' +
          '<td><input class="app-in num" type="number" step="50000" data-k="thuong" value="' + r.thuong + '"></td>' +
          '<td><input class="app-in num" type="number" step="50000" data-k="phat" value="' + r.phat + '"></td>' +
          '<td class="num">' + fmt(c.bh) + '</td>' +
          '<td class="num strong">' + fmt(c.thucLinh) + '</td>' +
          '<td class="act"><button type="button" class="btn light small js-slip" data-id="' + r.id + '">Phiếu</button> ' +
          '<button type="button" class="btn light small js-del" data-id="' + r.id + '" aria-label="Xóa">×</button></td>' +
          '</tr>';
      }).join('');

      rootEl.innerHTML =
        '<div class="app-box">' +
          '<div class="app-kpis">' +
            '<div class="app-kpi"><span>Nhân sự</span><b>' + st.rows.length + ' người</b></div>' +
            '<div class="app-kpi"><span>Tổng BH (' + st.tyLeBH + '%)</span><b>' + fmt(tongBH) + '</b></div>' +
            '<div class="app-kpi accent"><span>Tổng quỹ thực lĩnh</span><b>' + fmt(tongQuy) + '</b></div>' +
          '</div>' +
          '<div class="app-cfg">' +
            '<label>Tháng lương <input type="month" id="bl-thang" value="' + esc(st.thang) + '"></label>' +
            '<label>Ngày công chuẩn <input type="number" id="bl-cc" min="1" max="31" value="' + st.congChuan + '"></label>' +
            '<label>Tỷ lệ BH (%) <input type="number" id="bl-bh" step="0.5" min="0" max="35" value="' + st.tyLeBH + '"></label>' +
            '<button type="button" class="btn small" id="bl-add">+ Thêm nhân sự</button>' +
            '<button type="button" class="btn cta small" id="bl-csv">Xuất Excel (.csv)</button>' +
            '<button type="button" class="btn light small" id="bl-reset">Khôi phục mẫu</button>' +
          '</div>' +
          '<div class="app-table-wrap"><table class="app-table">' +
            '<thead><tr><th>#</th><th>Họ tên</th><th>Chức vụ</th><th>Lương CB</th><th>Phụ cấp</th><th>Công</th><th>Thưởng</th><th>Khấu trừ</th><th>Bảo hiểm</th><th>Thực lĩnh</th><th>Thao tác</th></tr></thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table></div>' +
          '<div id="bl-slip-area"></div>' +
        '</div>';

      rootEl.querySelector('#bl-thang').onchange = function(){ st.thang = this.value; save(st); };
      rootEl.querySelector('#bl-cc').onchange = function(){ st.congChuan = Number(this.value) || 26; save(st); render(); };
      rootEl.querySelector('#bl-bh').onchange = function(){ st.tyLeBH = Number(this.value) || 0; save(st); render(); };
      rootEl.querySelector('#bl-add').onclick = function(){
        st.rows.push({ id: Date.now(), ten: 'Nhân sự mới', chucVu: 'Giáo viên', luongCB: 7000000, phuCap: 800000, cong: st.congChuan, thuong: 0, phat: 0 });
        save(st); render();
      };
      rootEl.querySelector('#bl-reset').onclick = function(){
        st = JSON.parse(JSON.stringify(DEFAULTS)); save(st); render();
      };
      rootEl.querySelector('#bl-csv').onclick = function(){
        var lines = [['STT','Ho ten','Chuc vu','Luong co ban','Phu cap','Ngay cong','Thuong','Khau tru','Bao hiem','Thuc linh']];
        st.rows.forEach(function(r, i){
          var c = calc(r, st);
          lines.push([i+1, r.ten, r.chucVu, r.luongCB, r.phuCap, r.cong, r.thuong, r.phat, c.bh, c.thucLinh]);
        });
        var csv = '\uFEFF' + lines.map(function(row){ return row.map(function(v){ return '"' + String(v).replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n');
        var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'bang-luong-' + (st.thang || 'mam-non') + '.csv';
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

      rootEl.querySelectorAll('.js-del').forEach(function(btn){
        btn.onclick = function(){
          var id = Number(this.dataset.id);
          st.rows = st.rows.filter(function(x){ return x.id !== id; });
          save(st); render();
        };
      });

      rootEl.querySelectorAll('.js-slip').forEach(function(btn){
        btn.onclick = function(){
          var id = Number(this.dataset.id);
          var r = st.rows.find(function(x){ return x.id === id; });
          if (!r) return;
          var c = calc(r, st);
          var P = (window.MAU && window.MAU.P) || {};
          var slip = rootEl.querySelector('#bl-slip-area');
          slip.innerHTML =
            '<div class="app-slip">' +
              '<div class="app-slip-hd"><div>' + (P.logo ? '<img src="' + P.logo + '" alt="Logo" style="height:40px">' : '') +
              '<b>' + esc(P.name || 'Mầm Xanh Preschool') + '</b></div><span>PHIẾU LƯƠNG THÁNG ' + esc(st.thang) + '</span></div>' +
              '<p>Họ và tên: <b>' + esc(r.ten) + '</b> · Chức vụ: <b>' + esc(r.chucVu) + '</b></p>' +
              '<div class="app-slip-grid">' +
                '<span>Lương theo công (' + r.cong + '/' + st.congChuan + ' ngày):</span><b>' + fmt(c.luongCong) + '</b>' +
                '<span>Phụ cấp:</span><b>' + fmt(r.phuCap) + '</b>' +
                '<span>Thưởng:</span><b>' + fmt(r.thuong) + '</b>' +
                '<span>Bảo hiểm (' + st.tyLeBH + '%):</span><b>-' + fmt(c.bh) + '</b>' +
                '<span>Khấu trừ khác:</span><b>-' + fmt(r.phat) + '</b>' +
                '<span class="total">THỰC LĨNH:</span><b class="total">' + fmt(c.thucLinh) + '</b>' +
              '</div>' +
              '<div class="cta-row"><button type="button" class="btn small" onclick="window.print()">In phiếu lương</button>' +
              '<button type="button" class="btn light small" id="bl-close-slip">Đóng</button></div>' +
            '</div>';
          slip.querySelector('#bl-close-slip').onclick = function(){ slip.innerHTML = ''; };
          slip.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        };
      });
    }

    render();
  };
})();
