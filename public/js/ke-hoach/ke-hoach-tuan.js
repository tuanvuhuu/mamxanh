/* Kế hoạch tuần theo chương trình mới (nằm trong gói Kế hoạch tháng và tuần Nội bộ) */
(function(){
  var M = window.MAU, P = M.P, K = window.KHN, T = window.KHT, D = window.KHTU, e = M.esc;
  var $ = function(i){ return document.getElementById(i); }, po = $('poster');
  var SPK = 'ke-hoach-tuan', KS = 'rmonos-ke-hoach-tuan', W = 1754, H = 1240;
  var CT = 'Chương trình GDMN thí điểm 2026 – 2027 (QĐ 388/QĐ-BGDĐT)';
  var LV = [['Thể chất', '#3E9B6C'], ['Tình cảm – xã hội', '#E07A5F'], ['Ngôn ngữ', '#C9973E'], ['Nhận thức', '#4A919E'], ['Nghệ thuật', '#D97757']];
  var GOC = ['Góc phân vai', 'Góc xây dựng – lắp ghép', 'Góc nghệ thuật', 'Góc học tập – sách', 'Góc thiên nhiên – khám phá'];
  var THU = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];
  var MS = [9, 10, 11, 12, 1, 2, 3, 4, 5], mNow = new Date().getMonth() + 1;
  var S = Object.assign({ a: 0, m: MS.indexOf(mNow) > -1 ? mNow : MS[0], w: 0, lop: '', html: {}, dt: {} }, M.get(KS) || {}, M.get('rmonos-kh-chon') || {});
  if (S.a < 0 || S.a > 4) S.a = 0;
  if (!S.html) S.html = {}; if (!S.dt) S.dt = {}; if (MS.indexOf(S.m) < 0) S.m = MS[0];
  var NT = window.KHTU_NT || { dew: {}, leaf: {} };
  function moObj(m){ m = m || S.m; if (S.a === 0 && NT.dew[m]) return NT.dew[m]; if (S.a === 1 && NT.leaf[m]) return NT.leaf[m]; return D[m]; }
  if (!moObj(S.m) || S.w >= moObj(S.m).w.length) S.w = 0;
  function save(){ M.put(KS, S); M.put('rmonos-kh-chon', { m: S.m, a: S.a, lop: S.lop }); M.chonThang(S.m); }
  M.chonThang(S.m);

  M.profileForm($('mau-profile'), ['name', 'logo']);
  if ($('lic')) $('lic').innerHTML = '';

  /* ---------- Dữ liệu theo độ tuổi (Mầm Xanh Preschool: 5 nhóm lớp) ---------- */
  function A(s){
    if (typeof s !== 'string') return s;
    var p = s.split('|');
    if (p.length === 3) { var idx = Math.max(0, Math.min(2, S.a - 2)); return p[idx]; }
    return s;
  }
  function age(){ return K.AGES[S.a] || K.AGES[0]; }
  function plan(m){ return age().plan.filter(function(p){ return p.m === (m || S.m); })[0]; }
  function weeks(m){ return moObj(m).w; }
  function wk(i){ return weeks()[i == null ? S.w : i]; }
  function key(i){ return S.a + '-' + S.m + '-' + (i == null ? S.w : i); }
  function ngan(t){ return t.length > 30 ? t.slice(0, 28) + '…' : t; }
  function ycMap(){ return S.a === 0 ? (K.YC.nt12 || K.YC.nt) : (S.a === 1 ? K.YC.nt : K.YC.mg); }

  /* Ngày trong năm học 2026 – 2027: tuần thứ n tính từ thứ Hai đầu tiên của tháng; tháng 2 bỏ tuần nghỉ Tết (8 – 12/2/2027) */
  function monday(m, i){
    var y = m >= 9 ? 2026 : 2027, d = new Date(y, m - 1, 1);
    while (d.getDay() !== 1) d.setDate(d.getDate() + 1);
    var list = []; for (var k = 0; k < 5; k++) { var x = new Date(d); x.setDate(d.getDate() + 7 * k); list.push(x); }
    if (m === 2) list = list.filter(function(x){ return x.getDate() !== 8; });
    return list[i];
  }
  function dm(d){ return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2); }
  function dayOf(i, k){ var d = monday(S.m, i); d = new Date(d); d.setDate(d.getDate() + k); return d; }
  function range(i){ var a = dayOf(i, 0), b = dayOf(i, 4); return 'Từ ' + dm(a) + ' đến ' + dm(b) + '/' + b.getFullYear(); }

  /* ---------- Chọn độ tuổi, tháng, tuần ---------- */
  function pick(el, items, cur, on){
    el.innerHTML = items.map(function(x){ return '<button type="button" data-v="' + x[0] + '" aria-pressed="' + (x[0] === cur) + '">' + x[1] + '</button>'; }).join('');
    el.onclick = function(ev){ var b = ev.target.closest('button'); if (!b) return; on(+b.dataset.v); };
  }
  function pickers(){
    pick($('kt-age'), [
      [0, 'Dew 1, 2<small>12 – 24 tháng</small>'],
      [1, 'Leaf 1, 2<small>24 – 36 tháng</small>'],
      [2, 'Cloud 1, 2<small>3 – 4 tuổi</small>'],
      [3, 'River<small>4 – 5 tuổi</small>'],
      [4, 'Mountain<small>5 – 6 tuổi</small>']
    ], S.a, function(v){ S.a = v; if (S.w >= weeks().length) S.w = 0; save(); pickers(); draw(); });
    pick($('kt-m'), MS.map(function(m){ return [m, 'Tháng ' + m]; }), S.m, function(v){ S.m = v; if (S.w >= weeks().length) S.w = 0; save(); pickers(); draw(); });
    pick($('kt-w'), weeks().map(function(w, i){ return [i, 'Tuần ' + (i + 1) + '<small>' + e(ngan(A(w.t))) + '</small>']; }), S.w, function(v){ S.w = v; save(); pickers(); draw(); });
  }
  $('kt-lop').value = S.lop; $('kt-lop').oninput = function(){ S.lop = this.value; save(); draw(); };

  /* ---------- Bảng kế hoạch ---------- */
  function yShort(c){ var map = ycMap(); var t = map[c] || K.YC.mg[c] || K.YC.nt[c] || ''; t = t.split(':')[0]; return t.length > 120 ? t.slice(0, 118).replace(/\s\S*$/, '') + '…' : t; }
  function lines(s, first){ return A(s).split(' ; ').map(function(x, j){ return '<div' + (j === 0 && first ? ' class="' + first + '"' : j > 0 ? ' class="kt-sm"' : '') + '>' + e(x) + '</div>'; }).join(''); }
  function table(i){
    var w = wk(i), mo = moObj(S.m), ph = (mo.ph || (T[S.m] && T[S.m].ph) || ['Ba mẹ đồng hành trò chuyện cùng con mỗi ngày nhé.']), ns = A(w.ns || '');
    var head = '<thead><tr><th class="kt-c0"></th>' + THU.map(function(t, k){ return '<th>' + t + '<small>' + dm(dayOf(i, k)) + '</small></th>'; }).join('') + '</tr></thead>';
    function wide(lbl, html, cls, tone){ return '<tr class="' + (cls || 'kt-wide') + ' ' + (tone || 'rt-s') + '"><th>' + lbl + '</th><td colspan="5" contenteditable="true">' + html + '</td></tr>'; }
    var hh = '<tr class="kt-hh"><th>Hoạt động học</th>' + w.hh.map(function(h){
      var c = LV[h[0]][1], code = A(h[1]);
      return '<td style="--c:' + c + '" contenteditable="true"><span class="kt-lv">' + LV[h[0]][0] + '</span><div class="kt-nm">' + e(A(h[2])) + '</div><div class="kt-yc">YCCĐ ' + e(code) + '</div><div class="kt-yd">' + e(yShort(code)) + '</div></td>';
    }).join('') + '</tr>';
    var nt = '<tr class="rt-o"><th>Hoạt động ngoài trời</th>' + w.o.map(function(o){ return '<td contenteditable="true">' + lines(o, 'kt-qs') + '</td>'; }).join('') + '</tr>';
    var ch = '<tr class="rt-c"><th>Hoạt động chiều</th>' + w.c.map(function(c){ return '<td contenteditable="true">' + e(A(c)) + '</td>'; }).join('') + '</tr>';
    var goc = '<div class="kt-goc">' + w.g.map(function(g, k){ return '<div><b>' + GOC[k] + '</b>' + e(A(g)) + '</div>'; }).join('') + '</div>';
    var td = mo.td.split(' ; ').map(e).join(' · ') + (ns ? '<div><b>Tập kết hợp bài hát:</b> ' + e(ns) + '</div>' : '');
    var dt = w.dt.map(function(x){ return '<div>' + e(A(x)) + '</div>'; }).join('');
    var vs = '<div>Trẻ tự vệ sinh cá nhân, chải tóc, sửa sang quần áo · Trò chuyện cuối ngày: hôm nay con thích điều gì, con đã làm được gì?</div><div><b>Trao đổi với phụ huynh:</b> ' + e(ph[i % ph.length]) + '</div>';
    var dg = '<div><b>Sĩ số:</b> …… / …… trẻ · <b>Chuyên cần:</b> ……% · <b>Trẻ đạt yêu cầu của tuần:</b> …… / …… trẻ</div><div><b>Hoạt động trẻ hứng thú:</b> ……………………………… · <b>Trẻ cần quan tâm:</b> ………………………………</div><div><b>Điều chỉnh tuần sau:</b> ……………………………………………………………………</div>';
    return '<table class="kt-t"><colgroup><col class="kt-c0"><col><col><col><col><col></colgroup>' + head + '<tbody>' +
      wide('Đón trẻ, trò chuyện', dt) + wide('Thể dục sáng', td) + hh + nt + wide('Hoạt động góc', goc, '', 'rt-o') + ch +
      wide('Vệ sinh, trả trẻ', vs, '', 'rt-c') + wide('Đánh giá cuối tuần', dg, 'kt-dg', 'rt-d') + '</tbody></table>';
  }
  function header(i, sub){
    var w = wk(i), p = plan(), own = true;
    return (P.logo ? '<div class="wm-logo"><img src="' + P.logo + '" alt=""></div>' : '') + '<div class="wm-tag"><span>Lưu hành nội bộ · ' + e(P.name || 'Mầm Xanh Preschool') + '</span></div>' +
      '<div class="ps-head"><div class="ps-logo">' + M.logo() + '</div><div class="ps-title"><p>' + (sub || 'Kế hoạch giáo dục tuần') + ' · Tháng ' + S.m + ' · ' + e(S.lop || 'Lớp ……') + ' · ' + e(age().ten) + '</p>' +
      '<h3>Chủ đề: ' + e(p.cd) + ' · Nhánh: ' + e(A(w.t)) + '</h3>' +
      '<div class="kt-sub"><span>' + e(P.name || 'Mầm Xanh Preschool') + '</span><span contenteditable="true" data-dt="' + key(i) + '">' + e(S.dt[key(i)] || range(i)) + '</span></div></div>' +
      '<div class="kt-badge"><small>Tuần</small><b>' + (i + 1) + '</b><small>/ ' + weeks().length + '</small></div></div>';
  }
  function foot(){ return '<div class="ps-foot"><span>' + M.brand('left') + ' · YCCĐ: yêu cầu cần đạt cuối tuổi MG' + '' + '</span></div>'; }
  function page1(i){ return header(i) + '<div class="kt-body" data-k="' + key(i) + '">' + (S.html[key(i)] || table(i)) + '</div>' + foot(); }

  /* Trang 2 của PDF: yêu cầu cần đạt của tuần (lấy theo mã đang có trên bảng, kể cả mã cô tự sửa) */
  function codesOf(i){
    var box = document.createElement('div'); box.innerHTML = S.html[key(i)] || table(i);
    var out = [];
    [].forEach.call(box.querySelectorAll('tr.kt-hh td'), function(td){
      var nm = td.querySelector('.kt-nm'), yc = td.textContent.match(/(NgT|TC|TX|NN|NT)\s?\d+\.\d+/g) || [];
      yc.forEach(function(c){ c = c.replace(/^(NgT|TC|TX|NN|NT)\s?/, '$1 '); var map = ycMap(); if (map[c] || K.YC.mg[c] || K.YC.nt[c]) out.push([c, nm ? nm.textContent : '']); });
    });
    return out;
  }
  function lvOf(c){ var p = c.split(' ')[0]; return ['TC', 'TX', 'NN', 'NT', 'NgT'].indexOf(p); }
  function page2(i){
    var cs = codesOf(i), used = cs.map(function(x){ return x[0]; }), focus = [].concat.apply([], plan().yc), map = ycMap();
    return header(i, 'Yêu cầu cần đạt của tuần') +
      '<table class="kt-yt"><thead><tr><th>Mã</th><th>Yêu cầu cần đạt (Chương trình GDMN thí điểm)</th><th>Hoạt động học trong tuần</th><th class="kt-n">Số trẻ đạt</th><th class="kt-n">Chưa đạt</th></tr></thead><tbody>' +
      cs.map(function(x){ var l = lvOf(x[0]); return '<tr style="--c:' + LV[l][1] + '"><td>' + x[0] + '</td><td>' + e(map[x[0]] || K.YC.mg[x[0]] || K.YC.nt[x[0]] || '') + '</td><td>' + e(x[1]) + '</td><td class="kt-n"></td><td class="kt-n"></td></tr>'; }).join('') + '</tbody></table>' +
      '<div class="kt-fo"><b>Yêu cầu cần đạt trọng tâm của tháng ' + S.m + ' (' + e(age().ten) + '):</b><br>' + focus.map(function(c){ return '<span class="' + (used.indexOf(c) > -1 ? 'on' : '') + '">' + c + '</span>'; }).join('') +
      '<br><small>Ô màu xanh: đã có hoạt động học trong tuần này. Các yêu cầu còn lại được lồng ghép ở các tuần khác và hoạt động góc, ngoài trời.</small></div>' +
      '<div class="kt-nx"><b>Nhận xét của giáo viên sau tuần</b><i></i><i></i><i></i><b>Ý kiến của tổ chuyên môn, ban giám hiệu</b><i></i><i></i></div>' + foot();
  }

  /* Trang 3: học liệu của tuần (thơ RMON sáng tác, bài hát, công cụ dùng ngay trên Mầm Xanh Preschool) */
  function hlBody(w){
    var h = w.hl; if (!h) return '';
    var tho = h.tho ? '<div class="hl-tho"><p class="hl-k">Bài thơ</p><h4>' + e(h.tho[0]) + '</h4><p class="hl-tg">' + (h.tho[2] && h.tho[2] !== 'Mầm Xanh Preschool' ? 'Tác giả: ' + e(h.tho[2]) : 'Sáng tác: Mầm Xanh Preschool') + '</p>' + (h.tho[1] ? h.tho[1].split('|').map(function(l){ return '<p>' + e(l) + '</p>'; }).join('') : '<p class="hl-tg">Thơ trong chương trình giáo dục mầm non · lời thơ theo tài liệu của trường</p>') + '</div>' : '';
    return '<div class="hl-g">' + tho + '<div class="hl-r">' +
      (h.hat ? '<div><p class="hl-k">Bài hát của tuần</p><p>' + e(A(h.hat)) + '</p></div>' : '') +
      (h.cd ? '<div><p class="hl-k">Câu đố</p><p class="hl-cd">' + h.cd[0].split('|').map(e).join('<br>') + '</p><p class="hl-da">Đáp án: ' + e(h.cd[1]) + '<br>' + (h.cd[2] && h.cd[2] !== 'Mầm Xanh Preschool' ? e(h.cd[2]) : 'Sáng tác: Mầm Xanh Preschool') + '</p></div>' : '') +
      (h.cb ? '<div><p class="hl-k">Chuẩn bị đồ dùng cho tuần</p><p>' + e(h.cb) + '</p></div>' : '') +
      (h.os ? '<div><p class="hl-k">Dùng ngay trên Mầm Xanh Preschool</p><ul>' + h.os.map(function(x){ return '<li>' + e(x) + '</li>'; }).join('') + '</ul></div>' : '') +
      '</div></div>';
  }
  function page3(i){ return header(i, 'Học liệu của tuần') + '<div class="kt-hl">' + hlBody(wk(i)) + '</div>' + foot(); }
  function draw(){ po.className = 'poster kt'; po.innerHTML = page1(S.w); var hb = $('kt-hl-box'); if (hb) { var x = hlBody(wk()); hb.hidden = !x; hb.innerHTML = x ? '<h3>Học liệu tuần ' + (S.w + 1) + '</h3>' + x : ''; } }
  po.addEventListener('input', function(ev){
    var d = ev.target.closest('[data-dt]'); if (d) { S.dt[d.dataset.dt] = d.textContent; save(); return; }
    var b = po.querySelector('.kt-body'); if (b) { S.html[b.dataset.k] = b.innerHTML; save(); }
  });
  $('b-reset').onclick = function(){ delete S.html[key()]; delete S.dt[key()]; save(); draw(); msg('Đã khôi phục gợi ý của tuần này.'); };
  M.on(function(){ draw(); gate(); });
  M.fit(po, $('ly-wrap'), W, H);
  function msg(t){ $('ly-msg').textContent = t; }
  function gate(){ $('mau-tool').classList.toggle('ly-ok', !!(P.name && P.logo && M.owns(SPK))); }
  function paid(){ M.chonThang(S.m); if (M.owns(SPK)) { var lt = M.loiThang(SPK, S.m); if (!lt) return true; msg(lt); return false; } msg(' Cô sử dụng Kế hoạch tháng và tuần Nội bộ và bấm để tải file mang logo trường.'); $('lic').scrollIntoView({ behavior: 'smooth', block: 'center' }); return false; }
  function file(all){ return 'ke-hoach-tuan-' + (all ? 'thang-' + S.m : 't' + S.m + '-tuan-' + (S.w + 1)) + '-' + M.slug(age().ten.replace(/^.*?(\d)/, '$1')); }

  /* ---------- PDF ---------- */
  function pdfPages(list){
    var f = [];
    list.forEach(function(i){
      f.push(function(){ po.className = 'poster kt'; po.innerHTML = page1(i); });
      f.push(function(){ po.className = 'poster kt kt2'; po.innerHTML = page2(i); });
      if (wk(i).hl) f.push(function(){ po.className = 'poster kt kt3'; po.innerHTML = page3(i); });
    });
    return f;
  }
  function runPdf(list, done){
    msg('Đang tạo PDF' + (list.length > 1 ? ' ' + list.length * 2 + ' trang, cô chờ chút nhé' : '') + '…');
    M.pdf(po, file(list.length > 1), 'landscape', pdfPages(list)).then(function(){ draw(); msg(done); }, function(){ draw(); msg('Chưa tạo được PDF, cô thử lại nhé.'); });
  }
  $('b-pdf').onclick = function(){ if (!paid() || M.need(msg)) return; runPdf([S.w], 'Đã tải PDF A4 ngang: kế hoạch tuần và trang yêu cầu cần đạt.'); };
  $('b-all').onclick = function(){ if (!paid() || M.need(msg)) return; runPdf(weeks().map(function(_, i){ return i; }), 'Đã tải kế hoạch ' + weeks().length + ' tuần của tháng ' + S.m + '.'); };

  /* ---------- Word (.docx) ---------- */
  $('b-doc').onclick = function(){
    if (!paid() || M.need(msg)) return;
    msg('Đang tạo file Word…');
    M.load('https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js').then(word).then(function(){ msg('Đã tải file Word, mở bằng Word hoặc Google Docs để sửa tiếp.'); })
      .catch(function(err){ console.error(err); msg('Chưa tạo được file Word, cô thử tải PDF nhé.'); });
  };
  function cellLines(el){
    var out = [];
    [].forEach.call(el.childNodes, function(n){
      if (n.nodeType === 3) { if (n.textContent.trim()) out.push([n.textContent.trim(), 0]); return; }
      if (n.classList && n.classList.contains('kt-goc')) { [].forEach.call(n.children, function(g){ var b = g.querySelector('b'); out.push([(b ? b.textContent + ': ' : '') + g.textContent.replace(b ? b.textContent : '', '').trim(), 0]); }); return; }
      var t = (n.innerText || n.textContent || '').trim(); if (!t) return;
      out.push([t, n.classList && (n.classList.contains('kt-lv') || n.classList.contains('kt-nm')) ? 1 : n.classList && n.classList.contains('kt-yc') ? 2 : 0]);
    });
    return out;
  }
  function word(){
    var Dx = window.docx, F = 'Times New Roman';
    function r(t, o){ return new Dx.TextRun(Object.assign({ text: t, font: F, size: 22 }, o || {})); }
    function p(ch, o){ return new Dx.Paragraph(Object.assign({ children: ch, spacing: { after: 40 } }, o || {})); }
    var tb = po.querySelector('.kt-t'), rows = [];
    var widths = [1900, 2580, 2580, 2580, 2580, 2580];
    [].forEach.call(tb.rows, function(tr, ri){
      var cells = [];
      [].forEach.call(tr.cells, function(c, ci){
        var span = +(c.getAttribute('colspan') || 1), head = ri === 0 || c.tagName === 'TH';
        var ps = ri === 0 ? [p([r((c.innerText || c.textContent).replace(/\n+/g, ' '), { bold: true, color: 'FFFFFF' })], { alignment: Dx.AlignmentType.CENTER })]
          : c.tagName === 'TH' ? [p([r(c.textContent, { bold: true, color: '1D5F66' })])]
          : cellLines(c).map(function(x){ return p([r(x[0], x[1] === 1 ? { bold: true } : x[1] === 2 ? { color: 'B85F17', bold: true, size: 20 } : {})]); });
        if (!ps.length) ps = [p([])];
        cells.push(new Dx.TableCell({ children: ps, columnSpan: span > 1 ? span : undefined, width: { size: span > 1 ? 2580 * span : widths[ci], type: Dx.WidthType.DXA },
          shading: head ? { fill: ri === 0 ? (ci === 0 ? 'FFFFFF' : '4AB1BB') : 'E4F4F6', type: Dx.ShadingType.CLEAR, color: 'auto' } : undefined, margins: { top: 60, bottom: 60, left: 90, right: 90 } }));
      });
      rows.push(new Dx.TableRow({ children: cells, cantSplit: true }));
    });
    var w = wk(), title = 'KẾ HOẠCH GIÁO DỤC TUẦN ' + (S.w + 1) + ' · THÁNG ' + S.m;
    function faded(im){ var c = document.createElement('canvas'), s = 600 / Math.max(im.width, im.height); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
      var x = c.getContext('2d'); x.globalAlpha = 0.08; x.drawImage(im, 0, 0, c.width, c.height);
      var b = atob(c.toDataURL('image/png').split(',')[1]), a = new Uint8Array(b.length); for (var k = 0; k < b.length; k++) a[k] = b.charCodeAt(k); return { d: a, w: c.width, h: c.height }; }
    return new Promise(function(ok){ var im = new Image(); im.onload = function(){ ok(im); }; im.onerror = function(){ ok(null); }; im.src = P.logo; }).then(function(im){
      var top = [], hdr = [];
      if (im && Dx.HorizontalPositionAlign && Dx.Header) try { var fd = faded(im), hh = 380, ww = Math.round(fd.w / fd.h * hh); if (ww > 520) { ww = 520; hh = Math.round(fd.h / fd.w * ww); }
        hdr.push(new Dx.Paragraph({ children: [new Dx.ImageRun({ data: fd.d, transformation: { width: ww, height: hh }, floating: { behindDocument: true,
          horizontalPosition: { relative: Dx.HorizontalPositionRelativeFrom.PAGE, align: Dx.HorizontalPositionAlign.CENTER },
          verticalPosition: { relative: Dx.VerticalPositionRelativeFrom.PAGE, align: Dx.VerticalPositionAlign.CENTER } } })] })); } catch (er) { hdr = []; }
      if (im) {
        var bin = atob(P.logo.split(',')[1]), u8 = new Uint8Array(bin.length); for (var k = 0; k < bin.length; k++) u8[k] = bin.charCodeAt(k);
        var h = 50, wd = Math.round(im.width / im.height * h); if (wd > 120) { wd = 120; h = Math.round(im.height / im.width * wd); }
        top.push(p([new Dx.ImageRun({ data: u8, transformation: { width: wd, height: h } }), r('   ' + P.name.toUpperCase(), { bold: true, size: 26, color: '4AB1BB', font: 'Arial' })]));
      }
      top.push(p([r(title, { bold: true, size: 30, color: 'B85F17' })], { alignment: Dx.AlignmentType.CENTER, spacing: { before: 80, after: 40 } }));
      top.push(p([r('Chủ đề: ' + plan().cd + ' · Nhánh: ' + A(w.t), { bold: true, size: 24 })], { alignment: Dx.AlignmentType.CENTER }));
      top.push(p([r((S.lop || 'Lớp ……') + ' · ' + age().ten + ' · ' + (S.dt[key()] || range(S.w)), { size: 22 })], { alignment: Dx.AlignmentType.CENTER, spacing: { after: 120 } }));
      function mk(hd){ return new Dx.Document({ sections: [{ properties: { page: { size: { orientation: Dx.PageOrientation.LANDSCAPE, width: 11906, height: 16838 }, margin: { top: 700, bottom: 700, left: 700, right: 700 } } },
        headers: hd.length ? { default: new Dx.Header({ children: hd }) } : undefined,
        footers: { default: new Dx.Footer({ children: [p([r('Mầm Xanh Preschool · Lạc Đạo – Hưng Yên · ', { size: 16, color: '15803D', bold: true, font: 'Arial' }), r('Theo ' + CT, { size: 16, color: '777777', font: 'Arial' })], { alignment: Dx.AlignmentType.CENTER })] }) },
        children: top.concat([new Dx.Table({ width: { size: 14800, type: Dx.WidthType.DXA }, columnWidths: widths, rows: rows })]) }] }); }
      var doc; try { doc = mk(hdr); } catch (er) { doc = mk([]); }
      return Dx.Packer.toBlob(doc).catch(function(){ return Dx.Packer.toBlob(mk([])); });
    }).then(function(blob){ var a = document.createElement('a'); a.download = file() + '.docx'; a.href = URL.createObjectURL(blob); document.body.appendChild(a); a.click(); a.remove(); });
  }

  pickers(); draw(); gate();
  /* Thanh Zoom & Toàn màn hình cho bảng kế hoạch tuần */
  (function initZoom(){
    var zb = $('kt-zoom-bar'), wrap = $('ly-wrap'), zv = $('z-val');
    if (!zb || !wrap || !po) return;
    var mode = 'fit', pct = 100;
    function applyZoom(){
      if (mode === 'fit') {
        wrap.classList.remove('is-zoomed');
        var k = Math.min(1, wrap.clientWidth / W);
        po.style.transform = 'scale(' + k + ')';
        wrap.style.height = Math.ceil(H * k) + 'px';
        zv.textContent = Math.round(k * 100) + '%';
      } else {
        wrap.classList.add('is-zoomed');
        var z = pct / 100;
        po.style.transform = 'scale(' + z + ')';
        wrap.style.height = Math.min(Math.ceil(H * z) + 12, Math.round(window.innerHeight * 0.8)) + 'px';
        zv.textContent = pct + '%';
      }
    }
    $('z-fit').onclick = function(){ mode = 'fit'; applyZoom(); };
    $('z-100').onclick = function(){ mode = 'custom'; pct = 100; applyZoom(); };
    $('z-in').onclick = function(){
      if (mode === 'fit') pct = Math.round(Math.min(1, wrap.clientWidth / W) * 100);
      mode = 'custom'; pct = Math.min(180, pct + 15); applyZoom();
    };
    $('z-out').onclick = function(){
      if (mode === 'fit') pct = Math.round(Math.min(1, wrap.clientWidth / W) * 100);
      mode = 'custom'; pct = Math.max(45, pct - 15); applyZoom();
    };
    $('z-fs').onclick = function(){
      var ov = document.createElement('div'); ov.className = 'kt-fs-ov';
      ov.innerHTML = '<div class="kt-fs-top"><b>Kế hoạch tuần · ' + e(age().ten) + ' · Tháng ' + S.m + ' – Tuần ' + (S.w + 1) + '</b><button type="button" class="btn cta small" id="kt-fs-x">Đóng (Esc)</button></div>' +
        '<div class="kt-fs-body"></div>';
      var clone = po.cloneNode(true);
      clone.removeAttribute('id');
      clone.style.transform = 'none';
      ov.querySelector('.kt-fs-body').appendChild(clone);
      function close(){ ov.remove(); document.removeEventListener('keydown', onKey); }
      function onKey(ev){ if (ev.key === 'Escape') close(); }
      ov.querySelector('#kt-fs-x').onclick = close;
      ov.addEventListener('click', function(ev){ if (ev.target === ov) close(); });
      document.addEventListener('keydown', onKey);
      document.body.appendChild(ov);
    };
    window.addEventListener('resize', function(){ if (mode === 'fit') applyZoom(); });
    setTimeout(applyZoom, 80);
  })();
  /* nhúng trong trang kế hoạch tháng: báo chiều cao cho khung cha */
  if (document.documentElement.classList.contains('nhung') && window.parent !== window) {
    var cao = function(){ window.parent.postMessage({ khTuanCao: document.documentElement.scrollHeight }, location.origin); };
    if (window.ResizeObserver) new ResizeObserver(cao).observe(document.body); window.addEventListener('load', cao); cao();
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
})();
