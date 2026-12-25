/* Bộ trang trí lớp (trang-tri-lop.html): 6 loại ấn phẩm A4 từ một danh sách lớp.
   Trạng thái lưu ở localStorage 'rmonos-trang-tri-lop'. Minh hoạ ở trang-tri-lop-art.js (TTART). */
(function(){
  var M = window.MAU, P = M.P, A = window.TTART, $ = function(i){ return document.getElementById(i); }, po = $('poster'), e = M.esc;
  M.shortSign = true; /* nhãn, thẻ cắt nhỏ: chữ ký ngắn */
  M.sign(po);
  var KS = 'rmonos-trang-tri-lop';
  var DS = ['Nguyễn Minh An - 12/03/2022', 'Trần Bảo Ngọc - 05/07/2022', 'Lê Gia Huy - 23/01/2022', 'Phạm Khánh Linh - 30/09/2022', 'Hoàng Đức Minh - 14/11/2022', 'Vũ Ngọc Bảo Anh - 02/05/2022', 'Đỗ Tuấn Kiệt - 19/08/2022', 'Bùi Thảo Vy - 07/12/2022', 'Ngô Hải Đăng - 25/03/2022', 'Đặng Mai Chi - 11/06/2022', 'Phan Nhật Nam - 16/10/2022', 'Trịnh Tuệ Nhi - 28/02/2022'].join('\n');
  var GIO = ['7:00 – 8:00', '8:00 – 8:30', '8:30 – 9:15', '9:15 – 10:15', '10:30 – 11:30', '11:30 – 14:00', '14:30 – 16:00', '16:00 – 17:00'];
  var HD = A.DAY.map(function(x){ return x[0]; });
  var DEF = { lop: 'Lớp Chồi 2', co: 'Cô Nguyễn Thu Hà, cô Lê Mai Anh', ds: DS, th: 'rung', pal: 0, loai: 0, pg: 0, gio: GIO.slice(), hd: HD.slice(), nq: A.RULES.map(function(r){ return r[0]; }), nqs: A.RULES.map(function(r){ return r[1]; }) };
  var S = Object.assign({}, DEF, M.get(KS) || {});
  ['gio', 'hd', 'nq', 'nqs'].forEach(function(k){ if (!Array.isArray(S[k]) || S[k].length !== DEF[k].length) S[k] = DEF[k].slice(); });
  if (!A.THEMES.some(function(t){ return t.k === S.th; })) S.th = 'rung';
  S.pal = Math.max(0, Math.min(A.PALS.length - 1, +S.pal || 0)); S.loai = Math.max(0, Math.min(5, +S.loai || 0));
  function save(){ M.put(KS, S); }

  /* ---------- dữ liệu lớp ---------- */
  function kids(){
    return S.ds.split('\n').map(function(x){ return x.trim(); }).filter(Boolean).map(function(x){
      var m = x.match(/^(.*?)[\s,;:–—-]*\(?\s*(\d{1,2})\s*[\/.\-]\s*(\d{1,2})(?:\s*[\/.\-]\s*(\d{2,4}))?\s*\)?\s*$/), d = null, mo = null, ten = x;
      if (m && m[1].trim() && +m[3] >= 1 && +m[3] <= 12 && +m[2] >= 1 && +m[2] <= 31) { ten = m[1].trim(); d = +m[2]; mo = +m[3]; }
      return { ten: ten.replace(/[\s,;:–—-]+$/, ''), d: d, m: mo };
    });
  }
  function lopFull(){ var l = (S.lop || '').trim() || 'Lớp Chồi 2'; return /^lớp\s/i.test(l) ? l.charAt(0).toUpperCase() + l.slice(1) : 'Lớp ' + l; }
  function school(){ return P.name || 'Mầm Xanh Preschool'; }
  function pal(){ return A.PALS[S.pal]; }
  function tints(p){ return [p.a, p.b, p.c, p.leaf]; }

  /* ---------- 6 loại ấn phẩm ---------- */
  var TY = [
    { k: 'nhan-ten', t: 'Nhãn tên bé', s: 'Tủ đồ, khăn, cốc', W: 1240, H: 1754, n: function(){ return Math.max(1, Math.ceil(kids().length / 12)); }, f: labels, tip: 'Mỗi bé một hình riêng để bé tự nhận ra đồ của mình. In giấy decal hoặc ép plastic, cắt theo nét đứt.' },
    { k: 'cua-lop', t: 'Bảng tên cửa lớp', s: 'A4 ngang', W: 1754, H: 1240, n: function(){ return 1; }, f: door, tip: 'In A4 ngang, ép plastic, dán ngoài cửa lớp.' },
    { k: 'diem-danh', t: 'Bảng điểm danh', s: 'Bé đến lớp', W: 1240, H: 1754, n: function(){ return Math.max(1, Math.ceil(kids().length / 20)); }, f: attend, tip: 'Bé dán hình hoặc tô ngôi sao vào ô tròn khi đến lớp. Ép plastic để dùng bút xoá được cả tuần.' },
    { k: 'sinh-nhat', t: 'Sinh nhật của lớp', s: '12 tháng', W: 1754, H: 1240, n: function(){ return 1; }, f: birth, tip: 'Bé có ngày sinh trong danh sách được xếp sẵn vào tháng. Dòng trống để cô điền tay.' },
    { k: 'noi-quy', t: 'Nội quy lớp', s: 'Bằng hình', W: 1240, H: 1754, n: function(){ return 1; }, f: rules, tip: 'Sửa lời nội quy ở cột bên trái. Treo ngang tầm mắt bé.' },
    { k: 'thoi-gian-bieu', t: 'Thời gian biểu', s: 'Một ngày của bé', W: 1240, H: 1754, n: function(){ return 1; }, f: timeline, tip: 'Sửa giờ theo lịch của lớp ở cột bên trái.' }
  ];
  function vars(p){ return '--bg:' + p.bg + ';--a:' + p.a + ';--a2:' + p.a2 + ';--b:' + p.b + ';--soft:' + p.soft + ';--ink:' + p.ink + ';--sub:' + p.sub + ';--cut:' + A.mix(p.a, '#9a8f86', .45) + ';--ring:' + A.lt(p.a, .45); }
  function head(top, big){ return '<div class="tt-hd" style="top:' + top + 'px"><span class="tt-logo">' + M.logo() + '</span><p class="tt-sch">' + e(school()) + '</p>' + (big || '') + '</div>'; }
  function bg(t, o){ return '<div class="tt-bg">' + A.bg(S.th, t.W, t.H, pal(), o) + '</div>'; }

  function labels(t, pg){
    var p = pal(), ks = kids(), list = ks.slice(pg * 12, pg * 12 + 12), tc = tints(p), h = '';
    for (var i = 0; i < 12; i++) {
      var g = pg * 12 + i, kd = list[i], c = tc[g % tc.length];
      h += '<div class="tt-lb" style="--t:' + A.lt(c, .72) + ';--t2:' + A.lt(c, .55) + '"><div class="tt-lb-in"><div class="tt-lb-ic">' + A.icon(S.th, g, 146) + '</div><div class="tt-lb-tx">' +
        (kd ? '<p class="tt-lb-n" data-fit="54" data-min="32" data-wrap="1">' + e(kd.ten) + '</p>' : '<span class="tt-blank"></span>') +
        '<p class="tt-lb-c"><b></b>' + e(lopFull()) + '</p></div></div></div>';
    }
    return bg(t, { mode: 'top', k: .5, nob: true }) +
      '<div class="tt-hd" style="top:42px;gap:6px"><span class="tt-logo">' + M.logo() + '</span><p class="tt-sch">' + e(school()) + ' · ' + e(lopFull()) + '</p></div>' +
      '<p class="tt-cut">✂ Cắt theo nét đứt · dán tủ đồ, móc khăn, cốc uống nước của bé</p>' +
      '<div class="tt-lbs">' + h + '</div>';
  }
  function door(t){
    var co = (S.co || '').trim();
    return bg(t, { mode: 'rich' }) +
      '<div class="tt-door"><span class="tt-logo">' + M.logo() + '</span><p class="tt-sch">' + e(school()) + '</p>' +
      '<p class="tt-k">Chào mừng các bé đến với</p><p class="tt-big" data-fit="190" data-min="90">' + e(lopFull()) + '</p>' +
      '<div class="tt-orn"><i></i><b></b><i></i></div>' +
      (co ? '<p class="tt-gv">Giáo viên</p><p class="tt-co" data-fit="42" data-min="24">' + e(co) + '</p>' : '') + '</div>';
  }
  function attend(t, pg){
    var p = pal(), ks = kids(), list = ks.slice(pg * 20, pg * 20 + 20), rows = Math.max(list.length, 12);
    if (!ks.length) list = [];
    var top = 440, bottom = 1754 - 200, avail = bottom - top - 66, rh = Math.min(92, Math.floor(avail / Math.max(rows, 8))), fs = Math.round(Math.min(34, rh * .42)), ics = Math.round(rh * .82), ss = Math.round(rh * .62);
    var days = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'], h = '<table><colgroup><col style="width:' + (rh + 14) + 'px"><col><col span="5" style="width:118px"></colgroup><thead><tr><th></th><th class="nm">Tên bé</th>' + days.map(function(d){ return '<th>' + d + '</th>'; }).join('') + '</tr></thead><tbody>';
    for (var i = 0; i < rows; i++) {
      var kd = list[i], g = pg * 20 + i;
      h += '<tr style="height:' + rh + 'px"><td class="ic">' + A.icon(S.th, g, ics) + '</td><td class="nm"><span data-fit="' + fs + '" data-min="16">' + (kd ? e(kd.ten) : '') + '</span></td>' + days.map(function(){ return '<td class="st"><i></i></td>'; }).join('') + '</tr>';
    }
    h += '</tbody></table>';
    return bg(t, { mode: 'frame', k: .55, band: 100 }) +
      head(40, '<p class="tt-k" style="margin-top:6px">Hôm nay bé đi học</p><p class="tt-t">Bé đến lớp</p>') +
      '<div class="tt-week" style="top:' + (top - 62) + 'px"><p>' + e(lopFull()) + '</p><p>Tuần<span></span></p></div>' +
      '<div class="tt-att" style="top:' + top + 'px;--fs:' + fs + 'px;--ics:' + ics + 'px;--ss:' + ss + 'px;--soft:' + p.soft + '">' + h + '</div>' +
      '<p class="tt-note" style="top:' + (top + 66 + rh * rows + 22) + 'px">Đến lớp, bé dán một hình thật xinh vào ô của mình nhé!</p>';
  }
  function birth(t){
    var p = pal(), ks = kids(), tc = tints(p), h = '';
    for (var m = 1; m <= 12; m++) {
      var c = tc[(m - 1) % tc.length], bs = ks.filter(function(k){ return k.m === m; }).sort(function(a, b){ return a.d - b.d; });
      var li = bs.map(function(k){ return '<li><em>' + k.d + '</em><span>' + e(k.ten) + '</span></li>'; }).join('');
      for (var j = bs.length; j < 6; j++) li += '<li class="bl"></li>';
      h += '<div class="tt-mo" style="--t:' + A.lt(c, .6) + ';--tc:' + A.dk(c, .08) + '"><div class="tt-mo-h"><span class="bl">' + A.balloon(c) + '</span><b>Tháng ' + m + '</b></div><ul data-fit="24" data-min="15" data-h="1">' + li + '</ul></div>';
    }
    return bg(t, { mode: 'frame', k: .5, band: 90, bunting: 46 }) +
      '<div class="tt-hd" style="top:66px;gap:6px"><span class="tt-logo">' + M.logo() + '</span><p class="tt-sch">' + e(school()) + ' · ' + e(lopFull()) + '</p><p class="tt-t" style="font-size:76px;margin-top:4px">Sinh nhật của lớp</p></div>' +
      '<div class="tt-bd">' + h + '</div>';
  }
  function rules(t){
    var p = pal(), tc = tints(p), h = '';
    for (var i = 0; i < 6; i++) {
      var c = tc[i % tc.length];
      h += '<div class="tt-ru" style="--t:' + A.lt(c, .7) + ';--tc:' + A.dk(c, .05) + '"><span class="no">' + (i + 1) + '</span><div class="art">' + A.rule(i, p) + '</div><h4 data-fit="38" data-min="24">' + e(S.nq[i] || '') + '</h4><p data-fit="23" data-min="16">' + e(S.nqs[i] || '') + '</p></div>';
    }
    return bg(t, { mode: 'frame', k: .7, band: 120 }) +
      head(46, '<p class="tt-k" style="margin-top:4px">Bé ngoan mỗi ngày</p><p class="tt-t">Nội quy lớp mình</p><p class="tt-s">' + e(lopFull()) + '</p>') +
      '<div class="tt-rules">' + h + '</div>';
  }
  function timeline(t){
    var p = pal(), tc = tints(p), h = '';
    for (var i = 0; i < 8; i++) {
      var c = tc[i % tc.length];
      h += '<div class="tt-dr" style="--t:' + A.lt(c, .6) + ';--tc:' + A.dk(c, .06) + '"><span class="tm" data-fit="29" data-min="18">' + e(S.gio[i] || '') + '</span><span class="ic">' + A.day(i, p) + '</span><span class="lb" data-fit="42" data-min="24">' + e(S.hd[i] || '') + '</span></div>';
    }
    return bg(t, { mode: 'frame', k: .7, band: 120 }) +
      head(46, '<p class="tt-k" style="margin-top:4px">Thời gian biểu</p><p class="tt-t">Một ngày của bé</p><p class="tt-s">' + e(lopFull()) + '</p>') +
      '<div class="tt-day">' + h + '</div>';
  }

  /* chữ tự thu nhỏ cho vừa ô */
  function fitText(root){
    [].forEach.call(root.querySelectorAll('[data-fit]'), function(el){
      var mx = +el.dataset.fit, mn = +el.dataset.min || mx * .5, fs = mx;
      el.style.fontSize = fs + 'px';
      function over(){ return el.scrollWidth > el.clientWidth + 1 || (el.dataset.h && el.scrollHeight > el.clientHeight + 1); }
      while (fs > mn && over()) { fs -= 1; el.style.fontSize = fs + 'px'; }
      /* tên quá dài: cho xuống 2 dòng rồi thu lại theo chiều cao */
      if (el.dataset.wrap && over()) { el.style.whiteSpace = 'normal'; el.dataset.h = 1; fs = Math.round(mx * .8); el.style.fontSize = fs + 'px'; while (fs > mn && over()) { fs -= 1; el.style.fontSize = fs + 'px'; } }
    });
  }
  function paint(el, ti, pg){
    var t = TY[ti];
    el.className = 'poster tt tt-' + t.k;
    el.style.cssText = 'width:' + t.W + 'px;height:' + t.H + 'px;' + vars(pal()) + (el === po ? ';transform:' + (po.style.transform || 'none') : '');
    el.innerHTML = t.f(t, pg || 0);
    fitText(el);
  }

  /* ---------- bản xem ---------- */
  var wrap = $('ly-wrap'), stage = $('tt-stage');
  function refit(){
    var t = TY[S.loai], aw = stage.clientWidth || 600, mob = window.innerWidth <= 900;
    var mh = mob ? window.innerHeight * .46 : Math.max(420, window.innerHeight - 230);
    var k = Math.min(aw / t.W, mh / t.H, 1);
    po.style.transform = 'scale(' + k + ')';
    wrap.style.width = Math.floor(t.W * k) + 'px'; wrap.style.height = Math.floor(t.H * k) + 'px';
  }
  window.addEventListener('resize', refit); if (window.ResizeObserver) new ResizeObserver(refit).observe(stage);
  function pages(){ return TY[S.loai].n(); }
  function draw(){
    var n = pages(); if (S.pg >= n) S.pg = n - 1; if (S.pg < 0) S.pg = 0;
    paint(po, S.loai, S.pg); refit();
    $('tt-tip').textContent = TY[S.loai].tip;
    $('tt-pager').hidden = n < 2; $('tt-pg-n').textContent = 'Trang ' + (S.pg + 1) + '/' + n; $('tt-prev').disabled = S.pg === 0; $('tt-next').disabled = S.pg >= n - 1;
    $('tt-x-nq').hidden = S.loai !== 4; $('tt-x-tgb').hidden = S.loai !== 5;
    var ks = kids(), nb = ks.filter(function(k){ return k.m; }).length;
    $('tt-ds-n').textContent = ks.length ? ks.length + ' bé' + (nb ? ', ' + nb + ' có ngày sinh' : '') : '';
    $('b-pdf').textContent = 'Tải PDF ' + TY[S.loai].t.toLowerCase() + (n > 1 ? ' (' + n + ' trang)' : '');
  }

  /* ---------- bảng điều khiển ---------- */
  var ty = $('tt-types');
  ty.innerHTML = TY.map(function(t, i){ return '<button type="button" data-i="' + i + '" aria-pressed="' + (i === S.loai) + '"><span class="tt-thv"><span class="tt-thb"><span class="poster tt"></span></span></span>' + t.t + '<small>' + t.s + '</small></button>'; }).join('');
  ty.addEventListener('click', function(ev){ var b = ev.target.closest('button'); if (!b) return; S.loai = +b.dataset.i; S.pg = 0; save(); [].forEach.call(ty.children, function(x){ x.setAttribute('aria-pressed', x === b); }); draw(); });
  var thT = 0;
  function thumbs(){
    clearTimeout(thT);
    thT = setTimeout(function(){
      [].forEach.call(ty.children, function(b, i){
        var t = TY[i], box = b.querySelector('.tt-thb'), el = box.firstChild, hh = b.querySelector('.tt-thv').clientHeight || 90, k = Math.min((hh - 6) / t.H, ((b.clientWidth || 110) - 14) / t.W);
        paint(el, i, 0); el.style.transform = 'scale(' + k + ')';
        box.style.width = Math.round(t.W * k) + 'px'; box.style.height = Math.round(t.H * k) + 'px';
      });
    }, 160);
  }
  var thp = $('tt-th');
  thp.innerHTML = A.THEMES.map(function(t){ return '<button type="button" data-k="' + t.k + '" aria-pressed="' + (t.k === S.th) + '">' + t.t + '</button>'; }).join('');
  thp.addEventListener('click', function(ev){ var b = ev.target.closest('button'); if (!b) return; S.th = b.dataset.k; save(); [].forEach.call(thp.children, function(x){ x.setAttribute('aria-pressed', x === b); }); draw(); thumbs(); });
  var pp = $('tt-pal');
  pp.innerHTML = A.PALS.map(function(p, i){ return '<button type="button" data-i="' + i + '" aria-pressed="' + (i === S.pal) + '" title="' + p.t + '" aria-label="Bảng màu ' + p.t + '"><i style="background:linear-gradient(135deg,' + p.a + ' 0 50%,' + p.b + ' 50% 100%)"></i></button>'; }).join('');
  function paln(){ $('tt-pal-n').textContent = A.PALS[S.pal].t; }
  pp.addEventListener('click', function(ev){ var b = ev.target.closest('button'); if (!b) return; S.pal = +b.dataset.i; save(); [].forEach.call(pp.children, function(x){ x.setAttribute('aria-pressed', x === b); }); paln(); draw(); thumbs(); });
  var tI = 0;
  ['lop', 'co', 'ds'].forEach(function(k){ var el = $('tt-' + k); el.value = S[k]; el.addEventListener('input', function(){ S[k] = el.value; save(); clearTimeout(tI); tI = setTimeout(function(){ draw(); thumbs(); }, 120); }); });
  function rowsNq(){
    $('tt-nq').innerHTML = S.nq.map(function(x, i){ return '<span class="tt-n">' + (i + 1) + '</span><input data-a="nq" data-i="' + i + '" maxlength="30" value="' + e(x) + '" aria-label="Nội quy ' + (i + 1) + '"><span></span><input data-a="nqs" data-i="' + i + '" maxlength="40" value="' + e(S.nqs[i]) + '" aria-label="Lời nhắc ' + (i + 1) + '" style="font-size:.8rem;color:var(--muted)">'; }).join('');
  }
  function rowsGio(){
    var g = $('tt-gio'); g.className = 'tt-rows gio';
    g.innerHTML = S.gio.map(function(x, i){ return '<input data-a="gio" data-i="' + i + '" maxlength="18" value="' + e(x) + '" aria-label="Giờ ' + (i + 1) + '"><input data-a="hd" data-i="' + i + '" maxlength="28" value="' + e(S.hd[i]) + '" aria-label="Hoạt động ' + (i + 1) + '">'; }).join('');
  }
  document.querySelector('.ed-side').addEventListener('input', function(ev){ var a = ev.target.dataset && ev.target.dataset.a; if (!a) return; S[a][+ev.target.dataset.i] = ev.target.value; save(); clearTimeout(tI); tI = setTimeout(function(){ draw(); thumbs(); }, 120); });
  $('tt-gio-reset').onclick = function(){ S.gio = GIO.slice(); S.hd = HD.slice(); save(); rowsGio(); draw(); thumbs(); };
  $('tt-prev').onclick = function(){ S.pg--; draw(); };
  $('tt-next').onclick = function(){ S.pg++; draw(); };
  rowsNq(); rowsGio(); paln();

  M.profileForm($('mau-profile'), ['name', 'logo']);
  M.on(function(){ draw(); thumbs(); gate(); });
  function gate(){ $('mau-tool').classList.toggle('ly-ok', !!(P.name && P.logo)); }
  function msg(x){ $('ly-msg').textContent = x; }

  /* ---------- xuất file: mỗi trang đúng chiều giấy ---------- */
  var JSPDF = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
  function slug(){ return M.slug(lopFull()); }
  function makePdf(list, name){
    return M.load(JSPDF).then(function(){
      var pdf = null, j = 0;
      function next(){
        if (j >= list.length) { pdf.save(name + '.pdf'); return; }
        var it = list[j], t = TY[it[0]];
        paint(po, it[0], it[1]); po.style.transform = 'none';
        return M.canvas(po).then(function(cv){
          var land = t.W > t.H, o = land ? 'landscape' : 'portrait', pw = land ? 297 : 210, ph = land ? 210 : 297;
          if (!pdf) pdf = new window.jspdf.jsPDF({ orientation: o, unit: 'mm', format: 'a4' }); else pdf.addPage('a4', o);
          pdf.addImage(cv.toDataURL('image/jpeg', .92), 'JPEG', 0, 0, pw, ph);
          j++; msg('Đang tạo PDF… ' + j + '/' + list.length + ' trang'); return next();
        });
      }
      return next();
    }).finally(draw);
  }
  function listFor(i){ var a = [], n = TY[i].n(); for (var g = 0; g < n; g++) a.push([i, g]); return a; }
  $('b-pdf').onclick = function(){
    if (M.need(msg)) return;
    M.gate('trang-tri-lop', function(){
      var l = listFor(S.loai); msg('Đang tạo PDF…');
      makePdf(l, TY[S.loai].k + '-' + slug()).then(function(){ msg('Đã tải PDF ' + l.length + ' trang A4, sẵn sàng in.'); }, function(){ msg('Chưa tạo được PDF, anh chị thử lại nhé.'); });
    });
  };
  $('b-all').onclick = function(){
    if (M.need(msg)) return;
    M.gate('trang-tri-lop', function(){
      var l = []; TY.forEach(function(t, i){ l = l.concat(listFor(i)); }); msg('Đang tạo PDF cả bộ…');
      makePdf(l, 'bo-trang-tri-' + slug()).then(function(){ msg('Đã tải cả bộ ' + l.length + ' trang A4.'); }, function(){ msg('Chưa tạo được PDF, anh chị thử lại nhé.'); });
    });
  };
  $('b-png').onclick = function(){
    if (M.need(msg)) return;
    M.gate('trang-tri-lop', function(){ msg('Đang tạo ảnh…'); M.png(po, TY[S.loai].k + '-' + slug() + (pages() > 1 ? '-trang-' + (S.pg + 1) : '')).then(function(){ msg('Đã tải ảnh trang này.'); }, function(){ msg('Chưa tạo được ảnh, anh chị thử lại nhé.'); }); });
  };

  draw(); gate(); thumbs();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ draw(); thumbs(); });
})();
