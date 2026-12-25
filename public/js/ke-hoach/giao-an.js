/* Giáo án chi tiết Mầm Xanh Preschool – 5 nhóm lớp: Dew 1–2 (12–24t), Leaf 1–2 (24–36t), Cloud 1–2 (3–4t), River (4–5t), Mountain (5–6t)
   Hiển thị trực tiếp & xuất file Word (.doc) đầy đủ Thứ 2 – Thứ 6, không cần server ngoài hay mã bản quyền. */
(function(){
  var M = window.MAU, P = M.P, K = window.KHN, D = window.KHTU, NT = window.KHTU_NT || { dew: {}, leaf: {} }, e = M.esc;
  var $ = function(i){ return document.getElementById(i); };
  var KS = 'rmonos-giao-an';
  var MS = [9, 10, 11, 12, 1, 2, 3, 4, 5], mNow = new Date().getMonth() + 1;
  var TUOI = [
    [0, 'Dew 1, 2 · 12 – 24t', 'Dew-12-24-thang', 'Dew 1, Dew 2 (12 – 24 tháng)'],
    [1, 'Leaf 1, 2 · 24 – 36t', 'Leaf-24-36-thang', 'Leaf 1, Leaf 2 (24 – 36 tháng)'],
    [2, 'Cloud 1, 2 · 3 – 4t', 'Cloud-3-4-tuoi', 'Cloud 1, Cloud 2 (3 – 4 tuổi)'],
    [3, 'River · 4 – 5t', 'River-4-5-tuoi', 'River (4 – 5 tuổi)'],
    [4, 'Mountain · 5 – 6t', 'Mountain-5-6-tuoi', 'Mountain (5 – 6 tuổi)']
  ];
  var LV = ['Thể chất', 'Tình cảm – xã hội', 'Ngôn ngữ', 'Nhận thức', 'Nghệ thuật'];
  var THU = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];
  var GOC = ['Góc phân vai', 'Góc xây dựng – lắp ghép', 'Góc nghệ thuật', 'Góc học tập – sách', 'Góc thiên nhiên – khám phá'];

  var S = Object.assign({ a: 0, m: MS.indexOf(mNow) > -1 ? mNow : MS[0], w: 0 }, M.get(KS) || {}, M.get('rmonos-kh-chon') || {});
  if (S.a < 0 || S.a > 4) S.a = 0;
  if (MS.indexOf(S.m) < 0) S.m = MS[0];

  function moObj(m){ m = m || S.m; if (S.a === 0 && NT.dew[m]) return NT.dew[m]; if (S.a === 1 && NT.leaf[m]) return NT.leaf[m]; return D[m]; }
  function weeks(m){ return moObj(m).w; }
  if (!moObj(S.m) || !(S.w < weeks().length)) S.w = 0;

  function save(){
    M.put(KS, { a: S.a, m: S.m, w: S.w });
    var c = M.get('rmonos-kh-chon') || {}; c.m = S.m; c.a = S.a; M.put('rmonos-kh-chon', c);
  }
  function A(s){
    if (typeof s !== 'string') return s;
    var p = s.split('|');
    if (p.length === 3) { var idx = Math.max(0, Math.min(2, S.a - 2)); return p[idx]; }
    return s;
  }
  function ycText(code){
    var map = S.a === 0 ? (K.YC.nt12 || K.YC.nt) : (S.a === 1 ? K.YC.nt : K.YC.mg);
    return map[code] || K.YC.mg[code] || K.YC.nt[code] || '';
  }

  M.profileForm($('mau-profile'), ['name', 'logo']);
  if ($('lic')) $('lic').innerHTML = '';

  function pick(el, items, cur, on){
    if (!el) return;
    el.innerHTML = items.map(function(x){ return '<button type="button" data-v="' + x[0] + '" aria-pressed="' + (x[0] === cur) + '">' + x[1] + '</button>'; }).join('');
    el.onclick = function(ev){ var b = ev.target.closest('button'); if (!b) return; on(+b.dataset.v); };
  }
  function pickers(){
    pick($('ga-age'), TUOI.map(function(t){ return [t[0], t[1]]; }), S.a, function(v){ S.a = v; if (S.w >= weeks().length) S.w = 0; save(); pickers(); show(); });
    pick($('ga-m'), MS.map(function(m){ return [m, 'Tháng ' + m]; }), S.m, function(v){ S.m = v; if (S.w >= weeks().length) S.w = 0; save(); pickers(); show(); });
    pick($('ga-w'), weeks().map(function(w, i){ var t = A(w.t); return [i, 'Tuần ' + (i + 1) + '<small>' + e(t.length > 30 ? t.slice(0, 28) + '…' : t) + '</small>']; }), S.w, function(v){ S.w = v; save(); pickers(); show(); });
  }

  function buildWeekHtml(wIdx, forWord){
    var mo = moObj(S.m), w = mo.w[wIdx], ageInfo = TUOI[S.a];
    var schoolName = P.name || 'Mầm Xanh Preschool';
    var theme = A(w.t);
    var head = '<div class="ga-doc-hd">' +
      '<p style="margin:0;font-weight:700;text-transform:uppercase;color:#15803D">' + e(schoolName) + ' · Lạc Đạo – Hưng Yên</p>' +
      '<h2 style="margin:6px 0 4px">GIÁO ÁN CHI TIẾT TUẦN ' + (wIdx + 1) + ' – THÁNG ' + S.m + '</h2>' +
      '<p style="margin:0"><b>Lớp / Độ tuổi:</b> ' + e(ageInfo[3]) + ' &nbsp;|&nbsp; <b>Chủ đề tuần:</b> ' + e(theme) + '</p>' +
      '<p style="margin:4px 0 0"><b>Thể dục sáng:</b> ' + e((mo.td || '').replace(/ ; /g, ' · ')) + '</p>' +
      '</div>';

    var days = w.hh.map(function(h, i){
      var lvName = LV[h[0]] || 'Hoạt động';
      var code = A(h[1]);
      var title = A(h[2]);
      var ycd = ycText(code);
      var out = w.o && w.o[i] ? A(w.o[i]).replace(/ ; /g, ' · ') : '';
      var ch = w.c && w.c[i] ? A(w.c[i]) : '';
      return '<div class="ga-day" style="border:1px solid #E2E8F0;border-radius:12px;padding:14px 16px;margin:12px 0;background:#fff;page-break-inside:avoid">' +
        '<h3 style="margin:0 0 8px;color:#15803D">' + THU[i] + ' · [' + e(lvName) + '] ' + e(title) + '</h3>' +
        '<p style="margin:4px 0"><b>1. Mục tiêu (YCCĐ ' + e(code) + '):</b> ' + e(ycd || 'Trẻ vui vẻ, tích cực tham gia và thực hiện được yêu cầu phù hợp độ tuổi.') + '</p>' +
        '<p style="margin:4px 0"><b>2. Chuẩn bị đồ dùng:</b> Tranh ảnh/học liệu trực quan về “' + e(theme) + '”, đồ dùng vận động an toàn, loa nhạc thiếu nhi, chuông tỉnh thức.</p>' +
        '<p style="margin:4px 0"><b>3. Tiến trình hoạt động:</b></p>' +
        '<ul style="margin:4px 0 8px;padding-left:20px">' +
          '<li><b>Ổn định &amp; Gây hứng thú:</b> Cô gọi trẻ ngồi quây quần, nghe hồi chuông tỉnh thức, trò chuyện ngắn dẫn dắt vào hoạt động “' + e(title) + '”.</li>' +
          '<li><b>Trọng tâm – Trải nghiệm:</b> Cô làm mẫu nhẹ nhàng, khuyến khích từng bé tự quan sát – sờ – nói – thực hành theo nhịp độ riêng; tuyệt đối không so sánh hay ép trẻ.</li>' +
          '<li><b>Củng cố &amp; Chuyển hoạt động:</b> Khen ngợi sự cố gắng của trẻ, cất đồ dùng đúng nơi quy định và kiểm đếm sĩ số.</li>' +
        '</ul>' +
        (out ? '<p style="margin:4px 0"><b>4. Hoạt động ngoài trời:</b> ' + e(out) + '</p>' : '') +
        (ch ? '<p style="margin:4px 0"><b>5. Hoạt động chiều:</b> ' + e(ch) + '</p>' : '') +
        '</div>';
    }).join('');

    var corners = '<div style="border:1px solid #BBF7D0;border-radius:12px;padding:12px 16px;margin:12px 0;background:#F0FDF4">' +
      '<h4 style="margin:0 0 6px;color:#15803D">Hoạt động góc trong tuần</h4><ul style="margin:0;padding-left:20px">' +
      (w.g || []).map(function(g, k){ return '<li><b>' + GOC[k] + ':</b> ' + e(A(g)) + '</li>'; }).join('') +
      '</ul></div>';

    var ph = (mo.ph && mo.ph[wIdx % mo.ph.length]) || 'Ba mẹ đồng hành trò chuyện và thực hành thói quen tự lập cùng con tại nhà nhé.';
    var foot = '<p style="margin:8px 0 0;color:#475569"><b>Nhắn gửi ba mẹ:</b> ' + e(ph) + '</p>';
    return head + days + corners + foot;
  }

  function show(){
    var pv = $('ga-pv'); if (!pv) return;
    pv.className = 'ga-live-view';
    pv.innerHTML = buildWeekHtml(S.w, false);
  }
  function msg(t){ var m = $('ly-msg'); if (m) m.textContent = t; }

  function exportDoc(weekIndices, filename){
    var body = weekIndices.map(function(i){ return buildWeekHtml(i, true); }).join('<div style="page-break-before:always"></div>');
    var docHtml = '<!doctype html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;line-height:1.5;color:#111;font-size:12pt}h2{color:#15803D}h3{color:#15803D}ul{margin:4px 0}</style></head><body>' + body + '</body></html>';
    var blob = new Blob(['\ufeff', docHtml], { type: 'application/msword;charset=utf-8' });
    var a = document.createElement('a'); a.download = filename; a.href = URL.createObjectURL(blob);
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(a.href); }, 4000);
  }

  if ($('b-w')) $('b-w').onclick = function(){
    var fn = 'Giao-an-T' + S.m + '-Tuan' + (S.w + 1) + '-' + TUOI[S.a][2] + '.doc';
    exportDoc([S.w], fn);
    msg('Đã tải giáo án Word: ' + fn + ' (mở bằng Microsoft Word hoặc Google Docs).');
  };
  if ($('b-m')) $('b-m').onclick = function(){
    var fn = 'Giao-an-ca-thang-' + S.m + '-' + TUOI[S.a][2] + '.doc';
    exportDoc(weeks().map(function(_, i){ return i; }), fn);
    msg('Đã tải giáo án cả tháng ' + S.m + ' (' + weeks().length + ' tuần) cho lớp ' + TUOI[S.a][3] + '.');
  };
  if ($('b-all')) $('b-all').onclick = function(){
    var savedA = S.a;
    var parts = [];
    TUOI.forEach(function(t){
      S.a = t[0];
      var ws = weeks();
      ws.forEach(function(_, wi){ parts.push(buildWeekHtml(wi, true)); });
    });
    S.a = savedA;
    var docHtml = '<!doctype html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;line-height:1.5;color:#111;font-size:12pt}h2,h3{color:#15803D}</style></head><body>' + parts.join('<div style="page-break-before:always"></div>') + '</body></html>';
    var blob = new Blob(['\ufeff', docHtml], { type: 'application/msword;charset=utf-8' });
    var fn = 'Giao-an-thang-' + S.m + '-ca-5-nhom-lop-Mam-Xanh.doc';
    var a = document.createElement('a'); a.download = fn; a.href = URL.createObjectURL(blob);
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(a.href); }, 4000);
    msg('Đã tải trọn bộ giáo án tháng ' + S.m + ' cho đủ 5 nhóm lớp (Dew, Leaf, Cloud, River, Mountain).');
  };

  pickers(); show();
})();
