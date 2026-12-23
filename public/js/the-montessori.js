/* Bộ thẻ Montessori dùng chung. Mỗi trang đặt window.MT_CFG = { spk, alt, ten, gia, file, nhom, link } trước khi nạp file này. */
(function(){
  var M = window.MAU, P = M.P, D = window.MTS, $ = function(i){ return document.getElementById(i); }, e = M.esc, po = $('poster');
  var C = window.MT_CFG || {}, SPK = C.spk || 'the-ba-phan', KS = 'rmonos-' + SPK, ALT = C.alt || [];
  function own(){ return M.owns(SPK) || ALT.some(function(k){ return M.owns(k); }); }
  var S = Object.assign({ g: 'tho', u: {}, pg: 0, ten: '', th: new Date().getMonth() + 1, tuoi: 4, sun: 1, ht: 'su-kien', en: 1 }, M.get(KS) || {});
  function save(){ M.put(KS, S); }
  M.profileForm($('mau-profile'), ['name', 'logo']);
  M.licenseBox($('lic'), own() && !M.owns(SPK) ? ALT.filter(function(k){ return M.owns(k); })[0] : SPK, function(){ draw(); gate(); });
  function tint(h, a){ var n = parseInt(h.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; }
  function svg(k){ return THA.svg(k); }
  var MC = { 9: ['#2a9fae', 'Trường của bé'], 10: ['#e5802f', 'Bản thân bé'], 11: ['#e0608a', 'Gia đình, cô giáo'], 12: ['#3d7fd0', 'Nghề nghiệp'], 1: ['#3f9b3a', 'Thực vật'], 2: ['#d93a32', 'Tết, mùa xuân'], 3: ['#d98a1c', 'Động vật'], 4: ['#1f8fc9', 'Nước, giao thông'], 5: ['#8a55c4', 'Quê hương, mùa hè'] };
  var PAL = ['#2a9fae', '#e5802f', '#e0608a', '#3f9b3a', '#3d7fd0', '#d98a1c', '#8a55c4', '#d93a32'];
  function sty(c){ return '--pc:' + c + ';--pb:' + tint(c, .12) + ';--pl:' + tint(c, .35); }

  /* ---------- 5 nhóm ---------- */
  var G = [
    { id: 'ba-phan', ten: 'Thẻ 3 phần', nt: 'Thẻ 3 phần', sub: '12 bộ, 285 thẻ', ic: 'meo', ul: 'Chọn bộ thẻ', one: 'Tải PDF bộ này', all: 'Tải PDF cả 12 bộ', units: D.SETS.map(function(s){ return s.ten; }),
      tip: 'Mỗi bộ 3 tờ A4: thẻ điều khiển, thẻ hình và thẻ chữ, trang hướng dẫn bài học ba giai đoạn. In giấy dày, ép plastic, cắt theo đường nét đứt. YCCĐ NN 2.2, NN 7.1, NT 4.2.' },
    { id: 'tho', ten: 'Thẻ bài thơ', nt: 'Thơ', sub: '20 bài', ic: 'hoa_sen', ul: 'Chọn bài thơ', one: 'Tải PDF thẻ này', all: 'Tải PDF cả 20 bài', per: 1, units: D.THO.map(function(x){ return x.t; }),
      tip: 'Ca dao dân gian và thơ Mầm Xanh Preschool sáng tác riêng, xếp theo chủ đề năm học. Cô đọc chậm, chỉ tay theo dòng chữ, trẻ đọc theo. YCCĐ NN 3.2, NN 4.2.' },
    { id: 'dong-dao', ten: 'Đồng dao, hát ru', nt: 'Đồng dao', sub: '13 bài', ic: 'tre_em', ul: 'Chọn bài', one: 'Tải PDF thẻ này', all: 'Tải PDF cả 13 bài', per: 1, units: D.DONG_DAO.map(function(x){ return x.t; }),
      tip: 'Đồng dao, hát ru dân gian kèm trò chơi vận động. Đọc theo nhịp, vỗ tay theo từng tiếng. YCCĐ NgT 2.3, NgT 2.6, NN 3.2.' },
    { id: 'xoan', ten: 'Xoắn lưỡi', nt: 'Xoắn lưỡi', sub: '20 câu', ic: 'mieng', ul: 'Chọn câu', one: 'Tải PDF thẻ này', all: 'Tải PDF cả 20 câu', per: 4, units: D.XOAN.map(function(x){ return x.s + ' · ' + x.x.split(' ').slice(0, 3).join(' '); }),
      tip: 'Luyện phát âm l/n, s/x, tr/ch, r/d/gi… Đọc chậm 3 lần cho rõ từng tiếng, rồi nhanh dần. Sao càng nhiều càng khó. YCCĐ NN 1.1, NN 2.6.' },
    { id: 'sinh-nhat', ten: 'Sinh nhật Montessori', nt: 'Sinh nhật Montessori', sub: 'Quanh mặt trời', ic: 'mat_troi', ul: 'Chọn phần', one: 'Tải PDF phần này', all: 'Tải PDF trọn bộ', units: window.SNM ? ['Mặt trời', '12 thẻ tháng', '4 mùa, trái đất', 'Giáo án, bài hát', 'Thư gửi bố mẹ'] : ['Mặt trời', '12 thẻ tháng', '4 mùa, trái đất', 'Hướng dẫn, lời kể'],
      tip: 'Nghi thức Sinh nhật Montessori: bé cầm trái đất đi quanh mặt trời, mỗi vòng là 1 tuổi. Thẻ tháng dọc 8 × 21 cm (4 kiểu) hoặc thẻ ngang 21 × 7,4 cm (tờ A4 dọc chia 4) (màu nước thời tiết, 4 màu mùa Montessori). Khi bày vòng, nên dùng kiểu có màu mùa (mọi kiểu đều theo màu mùa) để trẻ tự kiểm tra. Điền tên bé để in sẵn giáo án, lời kể và thư gửi bố mẹ. YCCĐ NT 4.7, TX 1.1.' }
  ];
  /* Thẻ 3 phần: tạm ẩn, chờ chị Hằng duyệt bản ảnh thật */
  var NH = C.nhom || ['tho', 'dong-dao', 'xoan', 'sinh-nhat'];
  G = NH.map(function(id){ return G.filter(function(g){ return g.id === id; })[0]; }).filter(Boolean);
  var qg = new URLSearchParams(location.search).get('g'); if (qg && NH.indexOf(qg) >= 0) S.g = qg;
  if (!G.some(function(g){ return g.id === S.g; })) S.g = G[0].id;
  function grp(){ return G.filter(function(g){ return g.id === S.g; })[0]; }
  function ui(){ return S.u[S.g] || 0; }

  /* ---------- khung trang ---------- */
  function frame(right, inner, idx, total, c){
    var ok = own();
    po.style.setProperty('--sc', c || '#2a7f88');
    return (ok ? '' : '<div class="wm no-print"><span>BẢN XEM THỬ</span></div>') +
      '<div class="mt-head"><div class="ps-logo">' + M.logo() + '</div><b>' + e(P.name || 'Mầm Xanh Preschool') + '</b><span>' + right + '</span></div>' +
      '<div class="mt-body">' + inner + '</div>' +
      '<div class="mt-foot"><span>' + M.brand('left-short') + '</span><span>' + e(C.ten || 'Bộ thẻ Montessori') + ' · Tờ ' + (idx + 1) + '/' + total + '' + '</span></div>';
  }
  function grid(cols, rows, h, cells){ return '<div class="mt-grid" style="grid-template-columns:repeat(' + cols + ',1fr);grid-template-rows:repeat(' + rows + ',' + h + 'px)">' + cells.join('') + '</div>'; }
  function pad(a, n){ a = a.slice(); while (a.length < n) a.push('<div></div>'); return a; }

  /* ---------- thẻ 3 phần ---------- */
  function lg(w){ return w.length > 11 ? ' mt-long' : ''; }
  function bpCtrl(s){ return { c: s.c, r: 'Thẻ 3 phần · ' + s.ten, h: function(){
    return '<p class="mt-sub">Tờ 1 · Thẻ điều khiển (hình và chữ)</p>' + grid(3, 3, 486, pad(s.items.map(function(it){ return '<div><div class="mt-k' + lg(it[1]) + '"><div class="mt-im">' + svg(it[0]) + '</div><div class="mt-w">' + e(it[1]) + '</div></div></div>'; }), 9)); } }; }
  function bpPic(s){ return { c: s.c, r: 'Thẻ 3 phần · ' + s.ten, h: function(){
    return '<p class="mt-sub">Tờ 2 · Thẻ hình</p>' + grid(3, 3, 398, pad(s.items.map(function(it){ return '<div><div class="mt-k"><div class="mt-im">' + svg(it[0]) + '</div></div></div>'; }), 9)) +
      '<p class="mt-sub" style="margin-top:12px">Thẻ chữ</p>' + grid(3, 3, 104, pad(s.items.map(function(it){ return '<div><div class="mt-lbk mt-w' + lg(it[1]) + '">' + e(it[1]) + '</div></div>'; }), 9)); } }; }
  function bpGuide(s){ var a = s.items[0][1], b = s.items[1][1], c = s.items[4][1], bg = tint(s.c, .1);
    return { c: s.c, r: 'Hướng dẫn cô · ' + s.ten, h: function(){
      return '<div class="mt-g" style="--bg:' + bg + '">' +
        '<h2><small>Thẻ 3 phần Montessori</small>' + e(s.ten) + '</h2>' +
        '<div class="mt-row">' + s.items.map(function(it){ return '<span>' + svg(it[0]) + e(it[1]) + '</span>'; }).join('') + '</div>' +
        '<div class="mt-box"><h4>Chuẩn bị</h4><p>In tờ 1 và tờ 2 trên giấy dày, ép plastic rồi cắt theo đường nét đứt. Cất thẻ điều khiển, thẻ hình, thẻ chữ vào 3 phong bì cùng màu viền, đặt trong một khay trên kệ Ngôn ngữ. Trải thảm, mời 1 đến 3 trẻ.</p></div>' +
        '<div><h4>Bài học ba giai đoạn</h4><div class="mt-3">' +
          '<div><b class="n">1</b><h5>Gọi tên</h5><p>Chọn 3 thẻ hình khác nhau rõ. Chỉ từng thẻ, nói chậm, rõ: <span class="mt-q">“Đây là ' + e(a) + '.”</span> Mời trẻ nói theo.</p></div>' +
          '<div><b class="n">2</b><h5>Nhận biết</h5><p><span class="mt-q">“Con chỉ cho cô ' + e(b) + '.”</span> <span class="mt-q">“Con đặt ' + e(c) + ' vào tay cô.”</span> Đổi chỗ thẻ, chơi nhiều lần. Đây là giai đoạn dài nhất.</p></div>' +
          '<div><b class="n">3</b><h5>Nhớ lại</h5><p>Khi trẻ đã chắc chắn, cô chỉ một thẻ và hỏi: <span class="mt-q">“Đây là gì?”</span> Trẻ chưa nhớ thì cô không sửa, hôm khác quay lại giai đoạn 1.</p></div>' +
        '</div></div>' +
        '<div><h4>Trò chơi ghép</h4><div class="mt-3">' +
          '<div><b class="n">★</b><h5>3–4 tuổi</h5><p>Xếp thẻ điều khiển thành cột. Trẻ tìm thẻ hình giống hệt, đặt bên cạnh.</p></div>' +
          '<div><b class="n">★★</b><h5>4–5 tuổi</h5><p>Trẻ xếp thẻ hình, đặt thẻ chữ bên dưới theo hình dạng chữ, rồi so với thẻ điều khiển để tự kiểm tra.</p></div>' +
          '<div><b class="n">★★★</b><h5>5–6 tuổi</h5><p>Trẻ đọc thẻ chữ, ghép với thẻ hình. Làm xong mới lấy thẻ điều khiển ra tự kiểm tra.</p></div>' +
        '</div></div>' +
        '<div class="mt-box"><h4>Mở rộng</h4><p>' + e(s.mo) + '</p></div>' +
        '<div class="mt-box" style="background:' + bg + ';border-color:transparent"><h4>Lưu ý theo Montessori</h4><ul><li>Cô nói ít, chậm, rõ; mỗi lần chỉ dạy 3 tên mới.</li><li>Thẻ điều khiển giúp trẻ tự phát hiện lỗi, cô không cần chỉ ra lỗi sai.</li><li>Dùng xong, trẻ cất thẻ vào đúng phong bì, đặt khay về kệ.</li></ul></div>' +
        '<div class="mt-box"><h4>Theo dõi trẻ</h4><table class="mt-tb"><tr><th style="width:30%">Tên trẻ</th><th>Gọi tên</th><th>Nhận biết</th><th>Nhớ lại</th><th>Mức ghép</th><th>Ngày</th></tr>' + '<tr><td></td><td></td><td></td><td></td><td></td><td></td></tr>'.repeat(5) + '</table></div>' +
        '</div>'; } }; }

  /* ---------- thơ, đồng dao ---------- */
  function pimg(x){ return 'img/tho/' + x.h + '.webp'; }
  function poem(x, i, song){
    var c = song ? PAL[i % PAL.length] : MC[x.m][0];
    var lines = '<div class="mt-pl">' + x.l.map(function(t){ return '<div>' + e(t) + '</div>'; }).join('') + '</div>';
    return '<div class="mt-p" style="' + sty(c) + '"><img src="' + pimg(x) + '" width="900" height="700" alt="Tranh minh hoạ bài ' + e(x.t) + '">' +
      '<span class="mt-tag">' + (song ? e(x.tg) : 'Tháng ' + x.m + ' · ' + MC[x.m][1]) + '</span><h3>' + e(x.t) + '</h3>' + lines +
      (song ? '<div class="mt-play"><b>Chơi cùng bé:</b> ' + e(x.c) + '</div>' : '<i>' + e(x.tg) + '</i>') + '</div>';
  }
  /* co chữ bài thơ cho vừa thẻ (Lexend rộng): mỗi dòng không xuống dòng, cả khối không tràn chiều cao */
  /* co cho vừa thẻ, ưu tiên chữ to: (1) chữ vừa bề ngang, (2) thiếu chỗ thì thu nhỏ tranh trước, (3) rồi mới giảm chữ */
  function fitPoems(){
    [].forEach.call(po.querySelectorAll('.mt-p'), function(card){
      var pl = card.querySelector('.mt-pl'), h = card.querySelector('h3'), im = card.querySelector('img');
      var fs = 64, iw = 760, W = card.clientWidth - 88;
      function set(){ pl.style.fontSize = fs + 'px'; h.style.fontSize = Math.min(78, Math.round(fs * 1.2)) + 'px'; im.style.width = iw + 'px'; im.style.height = Math.round(iw * 7 / 9) + 'px'; }
      function wide(){ if (pl.scrollWidth > W + 1 || h.scrollWidth > W + 1) return true; for (var k = 0; k < pl.children.length; k++) if (pl.children[k].scrollWidth > W + 1) return true; return false; }
      function tall(){ var need = 0; [].forEach.call(card.children, function(c){ need += c.offsetHeight; }); return need + 68 + 22 * (card.children.length - 1) > card.clientHeight; }
      set(); while (fs > 30 && wide()) { fs--; set(); }
      while (tall() && iw > 560) { iw -= 20; set(); }
      while (tall() && fs > 30) { fs--; set(); }
    });
    [].forEach.call(po.querySelectorAll('.mt-x .mt-w'), function(el){
      var card = el.closest('.mt-x'), fs = 58; el.style.fontSize = fs + 'px';
      while (fs > 30 && card.scrollHeight > card.clientHeight + 1) { fs--; el.style.fontSize = fs + 'px'; }
    });
  }
  function artReady(){ var S2 = window.SNM, fs = []; if (S2) S2.STYLES.forEach(function(x){ (x.art || []).forEach(function(a){ if (a !== 'cake') fs.push('img/art/' + a + '.webp'); }); }); fs.push('img/art/F07-day-co.webp');
    return Promise.all(fs.map(function(src){ return new Promise(function(ok){ var im = new Image(); im.onload = im.onerror = function(){ ok(); }; im.src = src; }); })); }
  function preload(list){ return Promise.all(list.map(function(x){ return new Promise(function(ok){ var im = new Image(); im.onload = im.onerror = function(){ ok(); }; im.src = pimg(x); }); })); }
  function xoan(x, i){
    var c = PAL[i % PAL.length], st = ''; for (var k = 1; k <= 3; k++) st += k <= x.k ? '★' : '<i>★</i>';
    return '<div class="mt-x" style="' + sty(c) + '"><div class="mt-xt"><span class="mt-xs">luyện âm ' + e(x.s) + '</span><span class="mt-xk">' + st + '</span></div>' +
      '<div class="mt-xi">' + svg(x.a) + '</div><div class="mt-w' + (x.x.length > 42 ? ' sm' : '') + '">' + e(x.x) + '</div>' +
      '<div class="mt-xf"><span>' + e(x.tg) + '</span><span>Đọc chậm 3 lần, rồi nhanh dần</span></div></div>';
  }
  function cardPages(g, list, fn, per, only){
    var out = [], rows = per === 1 ? 1 : 2, cols = per === 4 ? 2 : 1, h = Math.floor(1588 / rows);
    var idx = only == null ? list.map(function(x, i){ return i; }) : [only];
    for (var i = 0; i < idx.length; i += per) (function(ch){
      out.push({ c: '#2a7f88', r: g.ten, h: function(){ return grid(cols, rows, h, pad(ch.map(function(k){ return '<div>' + fn(list[k], k) + '</div>'; }), per)); } });
    })(idx.slice(i, i + per));
    return out;
  }

  /* ---------- vòng sinh nhật ---------- */
  function sunSvg(){
    var r = '', i;
    for (i = 0; i < 24; i++) { var a = i * Math.PI / 12, L = i % 2 ? 400 : 470, w = i % 2 ? .09 : .1, c = i % 2 ? '#fcd34d' : '#f7b733';
      r += '<polygon points="' + [[a - w, 300], [a, L], [a + w, 300]].map(function(p){ return (500 + Math.cos(p[0]) * p[1]).toFixed(1) + ',' + (500 + Math.sin(p[0]) * p[1]).toFixed(1); }).join(' ') + '" fill="' + c + '" stroke="#e8a21f" stroke-width="3" stroke-linejoin="round"/>'; }
    return '<svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">' + r +
      '<circle cx="500" cy="500" r="318" fill="#ffd84d" stroke="#e8a21f" stroke-width="5"/><circle cx="500" cy="500" r="270" fill="#ffe27a"/>' +
      '<text x="500" y="530" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="700" font-size="104" fill="#7a4b12">mặt trời</text></svg>';
  }
  function mua(i){ return D.MUA[i]; }
  function monthCard(m){ var t = D.THANG[m - 1], s = mua(t.mua);
    return '<div class="mt-m" style="--pc:' + s.c + ';--pb:' + s.bg + '"><span class="mt-n">' + e(s.t) + '</span><div class="mt-mi">' + svg(t.a) + '</div><div class="mt-w">tháng ' + m + '</div><small>' + e(t.g) + '</small></div>'; }
  function name(){ return (S.ten || '').trim(); }
  function snPages(u){
    var c = '#e8a21f';
    if (u === 0) {
      if (+S.sun !== 4) return [{ c: c, r: (window.SNM ? 'Sinh nhật Montessori' : 'Vòng sinh nhật') + ' · mặt trời', h: function(){ return '<div class="mt-sun">' + sunSvg() + '</div>'; } }];
      return [[0, 0, 'trên trái'], [1, 0, 'trên phải'], [0, 1, 'dưới trái'], [1, 1, 'dưới phải']].map(function(q, k){
        return { c: c, r: 'Mặt trời ghép 4 tờ · ' + q[2], h: function(){ return '<div class="mt-q4"><div class="mt-big" style="left:' + (-q[0] * 100) + '%;top:' + (-q[1] * 100) + '%">' + sunSvg() + '</div><em style="' + (q[0] ? 'right' : 'left') + ':12px;' + (q[1] ? 'bottom' : 'top') + ':12px">Tờ ' + (k + 1) + '/4 · góc ' + q[2] + ' · cắt sát nét đứt rồi dán</em></div>'; } };
      });
    }
    var X = window.SNM, xo = { D: D, e: e, svg: svg, logo: M.logo(), web: M.brand('left-short'), en: +S.en === 1, cap: +S.en !== 2, name: name(), th: S.th, tuoi: S.tuoi, ht: S.ht };
    if (X && u === 1) return X.monthPages(xo);
    if (X && u === 2) return X.seasonPages(xo);
    if (X && u === 3) return X.guidePages(xo);
    if (X && u === 4) return X.letterPages(xo);
    if (u === 1) return [[1, 2, 3, 4, 5, 6], [7, 8, 9, 10, 11, 12]].map(function(ms){ return { c: c, r: 'Vòng sinh nhật · thẻ tháng', h: function(){ return grid(2, 3, 529, ms.map(function(m){ return '<div>' + monthCard(m) + '</div>'; })); } }; });
    if (u === 2) return [{ c: c, r: (window.SNM ? 'Sinh nhật Montessori' : 'Vòng sinh nhật') + ' · 4 mùa, trái đất', h: function(){
      var cells = D.MUA.map(function(s){ return '<div><div class="mt-m" style="--pc:' + s.c + ';--pb:' + s.bg + '"><div class="mt-mi">' + svg(s.a) + '</div><div class="mt-w">' + e(s.t) + '</div><small>' + e(s.th) + '</small></div></div>'; });
      cells.push('<div><div class="mt-m" style="--pc:#3a93cf;--pb:#e8f3fb"><div class="mt-mi">' + svg('qua_dia_cau') + '</div><div class="mt-w">trái đất</div><small>Bé cầm khi đi vòng quanh mặt trời</small></div></div>');
      cells.push('<div><div class="mt-m" style="--pc:#e0608a;--pb:#fdeaf1"><span class="mt-n">Chúc mừng sinh nhật</span><div class="mt-bd">' + (name() ? e(name()) : '<span></span>') + '</div><small style="font-size:26px">tròn ' + e(S.tuoi) + ' tuổi</small></div></div>');
      return grid(2, 3, 529, cells); } }];
    var nm = name() || '……………', th = S.th, tu = +S.tuoi, st = '';
    for (var y = 1; y <= tu; y++) st += '<p><span class="bl">Vòng ' + y + ':</span> ' + e(nm) + ' tròn ' + y + ' tuổi. ' + (y === 1 ? 'Con biết lẫy, biết bò, tập những bước đi đầu tiên ' : 'Năm ấy con ') + '…………………………………</p>';
    return [{ c: c, r: 'Hướng dẫn cô · vòng sinh nhật', h: function(){
      return '<div class="mt-g" style="--sc:#d9822b;--bg:#fff5e3">' +
        '<div style="display:flex;gap:20px;align-items:center"><div style="flex:1"><h2><small>Nghi thức Montessori · Mừng sự sống</small>Bé đi vòng quanh mặt trời</h2></div><div style="width:110px;height:110px">' + svg('mat_troi') + '</div><div style="width:110px;height:110px">' + svg('qua_dia_cau') + '</div></div>' +
        '<p>Trái đất đi hết một vòng quanh mặt trời là một năm. Mỗi vòng bé cầm trái đất đi là một tuổi. Nghi thức giúp trẻ cảm nhận thời gian, thấy mình lớn lên và biết ơn gia đình. YCCĐ NT 4.7, TX 1.1.</p>' +
        '<div class="mt-3">' +
          '<div><b class="n">1</b><h5>Chuẩn bị</h5><p>Trước 1 tuần, xin bố mẹ mỗi năm 1 ảnh của bé và vài dòng kể về năm đó. In, ép plastic bộ thẻ.</p></div>' +
          '<div><b class="n">2</b><h5>Bày vòng</h5><p>Đặt mặt trời giữa thảm tròn. Xếp 12 thẻ tháng quanh mặt trời theo chiều kim đồng hồ, 4 thẻ mùa ở vòng ngoài.</p></div>' +
          '<div><b class="n">3</b><h5>Mở đầu</h5><p>Cả lớp ngồi quanh vòng. Bé sinh nhật cầm trái đất, đứng ở thẻ tháng sinh của mình.</p></div>' +
          '<div><b class="n">4</b><h5>Đi vòng</h5><p>Mỗi vòng, bé đi chậm quanh mặt trời. Cô kể năm đó, cho cả lớp xem ảnh. Cả lớp đếm: “Một tuổi!”</p></div>' +
          '<div><b class="n">5</b><h5>Chúc mừng</h5><p>Đủ số vòng, bé về tháng sinh. Cả lớp hát mừng, bé nói lời cảm ơn hoặc điều ước.</p></div>' +
          '<div><b class="n">6</b><h5>Lưu giữ</h5><p>Tặng bé thẻ “Chúc mừng sinh nhật”. Chụp ảnh nghi thức gửi bố mẹ.</p></div>' +
        '</div>' +
        '<div><h4>Lời kể mẫu' + (name() ? ' cho ' + e(name()) : '') + '</h4><div class="mt-story">' +
          '<p>Hôm nay là ngày rất đặc biệt của bạn <b>' + e(nm) + '</b>. Vào một ngày tháng ' + e(th) + ', cách đây ' + tu + ' năm, ' + e(nm) + ' chào đời. Bố mẹ ôm con vào lòng, hạnh phúc vô cùng.</p>' + st +
          '<p>Hôm nay ' + e(nm) + ' tròn ' + tu + ' tuổi. Cả lớp cùng hát mừng sinh nhật bạn nhé!</p></div></div>' +
        '<div class="mt-3" style="grid-template-columns:1fr 1fr">' +
          '<div class="mt-box" style="background:#fff"><h4>Câu hỏi gợi mở</h4><ul><li>Trái đất đi một vòng quanh mặt trời hết bao lâu?</li><li>' + e(nm) + ' sinh vào tháng mấy, mùa nào?</li><li>Năm sau ' + e(nm) + ' sẽ mấy tuổi?</li><li>Con nhớ điều gì khi con còn bé?</li></ul></div>' +
          '<div class="mt-box" style="background:#fff"><h4>Lưu ý</h4><ul><li>Dùng nến điện, không dùng lửa thật.</li><li>Gia đình chưa có ảnh: dùng tranh bé tự vẽ.</li><li>Giữ nghi thức trong 10 đến 15 phút.</li><li>Bé ngại thì mời một bạn thân đi cùng.</li></ul></div>' +
        '</div>' +
        '</div>'; } }];
  }

  /* ---------- trang theo nhóm ---------- */
  function unitPages(g, u){
    if (g.id === 'ba-phan') { var s = D.SETS[u]; return [bpCtrl(s), bpPic(s), bpGuide(s)]; }
    if (g.id === 'tho') return cardPages(g, D.THO, function(x, i){ return poem(x, i, false); }, 1, u);
    if (g.id === 'dong-dao') return cardPages(g, D.DONG_DAO, function(x, i){ return poem(x, i, true); }, 1, u);
    if (g.id === 'xoan') return cardPages(g, D.XOAN, xoan, 4, u);
    return snPages(u);
  }
  function allPages(g){
    if (g.id === 'tho') return cardPages(g, D.THO, function(x, i){ return poem(x, i, false); }, 1);
    if (g.id === 'dong-dao') return cardPages(g, D.DONG_DAO, function(x, i){ return poem(x, i, true); }, 1);
    if (g.id === 'xoan') return cardPages(g, D.XOAN, xoan, 4);
    var out = []; g.units.forEach(function(x, i){ out = out.concat(unitPages(g, i)); }); return out;
  }
  function viewPages(){ var g = grp(); return g.per ? allPages(g) : unitPages(g, ui()); }
  function render(p, i, n){ po.className = 'poster mt'; po.innerHTML = p.full ? (own() ? '' : '<div class="wm no-print"><span>BẢN XEM THỬ</span></div>') + p.h() : frame(e(p.r), p.h(), i, n, p.c); fitPoems(); }

  /* ---------- giao diện ---------- */
  /* icon nhóm: màu đầy đủ, mỗi nhóm một nền tròn tươi */
  var IC = {
    'ba-phan': { bg: '#e3f1fb', s: '<rect x="8" y="14" width="22" height="28" rx="4" fill="#fff" stroke="#5aa3d8" stroke-width="2.4"/><rect x="34" y="14" width="22" height="28" rx="4" fill="#fff" stroke="#5aa3d8" stroke-width="2.4"/><circle cx="19" cy="25" r="5" fill="#ffc94d"/><path d="M38 24h14M38 30h10" stroke="#5aa3d8" stroke-width="2.4" stroke-linecap="round"/><rect x="14" y="47" width="36" height="7" rx="3.5" fill="#5aa3d8"/>' },
    tho: { bg: '#ffe1d6', s: '<path d="M32 19c-6-4-14-5-22-2v28c8-3 16-2 22 2z" fill="#fff"/><path d="M32 19c6-4 14-5 22-2v28c-8-3-16-2-22 2z" fill="#fff6ef"/><path d="M10 17v28c8-3 16-2 22 2 6-4 14-5 22-2V17" fill="none" stroke="#e8735a" stroke-width="2.6" stroke-linejoin="round"/><path d="M32 19v28" stroke="#e8735a" stroke-width="2.6"/><path d="M15 25h11M15 31h11M15 37h8M38 25h11M38 31h11" stroke="#f3a48f" stroke-width="2.2" stroke-linecap="round"/><path d="M49 4l2.2 5 5.3.5-4 3.6 1.2 5.2L49 15.6l-4.7 2.7 1.2-5.2-4-3.6 5.3-.5z" fill="#ffc531"/>' },
    'dong-dao': { bg: '#fff0b8', s: '<path d="M24 44V17l24-6v27" fill="none" stroke="#e08a1e" stroke-width="3.4" stroke-linejoin="round"/><path d="M24 24l24-6" stroke="#e08a1e" stroke-width="3.4"/><ellipse cx="18" cy="45" rx="7" ry="5.6" fill="#f2672e" transform="rotate(-18 18 45)"/><ellipse cx="42" cy="39" rx="7" ry="5.6" fill="#f2672e" transform="rotate(-18 42 39)"/><circle cx="52" cy="50" r="2.6" fill="#ff9ab0"/><circle cx="10" cy="22" r="2" fill="#7cc8b0"/>' },
    xoan: { bg: '#cdf0e4', s: '<path d="M14 10h36a8 8 0 0 1 8 8v19a8 8 0 0 1-8 8H32l-10 9v-9h-8a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8z" fill="#fff" stroke="#2a9d8f" stroke-width="2.6" stroke-linejoin="round"/><circle cx="27" cy="28" r="6" fill="none" stroke="#f2672e" stroke-width="3.4"/><path d="M33 22v12" stroke="#f2672e" stroke-width="3.4" stroke-linecap="round"/><path d="M39 31c2-5 5-5 6-1s4 4 6-1" fill="none" stroke="#2a9d8f" stroke-width="2.6" stroke-linecap="round"/>' },
    'chu-cai': { bg: '#dcebff', s: '<rect x="7" y="14" width="24" height="24" rx="6" fill="#3d7fd0"/><text x="19" y="32" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="700" font-size="17" fill="#fff">a</text><rect x="33" y="26" width="24" height="24" rx="6" fill="#f2672e"/><text x="45" y="44" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="700" font-size="17" fill="#fff">b</text><path d="M13 48c4 4 10 5 15 2" fill="none" stroke="#ffc531" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="13" r="4" fill="#ffc531"/>' },
    'sinh-nhat': { bg: '#ffd9bd', s: '<circle cx="32" cy="32" r="22" fill="none" stroke="#f0a35c" stroke-width="1.8" stroke-dasharray="2.5 3.5"/><g stroke="#f7a21b" stroke-width="3" stroke-linecap="round"><path d="M32 15v4M32 45v4M15 32h4M45 32h4M20 20l2.8 2.8M41.2 41.2l2.8 2.8M44 20l-2.8 2.8M22.8 41.2L20 44"/></g><circle cx="32" cy="32" r="9" fill="#ffc531"/><circle cx="29" cy="29" r="3" fill="#ffe28a"/><circle cx="49" cy="15" r="7" fill="#4fa8e0"/><path d="M45 12c3 0 3 3 6 2s2 4 0 5M44.5 17c2 0 3 2 2 4" fill="none" stroke="#7ccf6a" stroke-width="2.4" stroke-linecap="round"/>' }
  };
  var LK = C.link || [];
  $('mt-grp').innerHTML = G.map(function(g){ return '<button type="button" data-g="' + g.id + '" style="--ib:' + (IC[g.id] || {}).bg + '"><span class="mt-ic"><svg viewBox="0 0 64 64" aria-hidden="true">' + ((IC[g.id] || {}).s || '') + '</svg></span><span>' + e(g.nt) + '</span><small>' + e(g.sub) + '</small></button>'; }).join('') +
    LK.map(function(l){ return '<a class="mt-lk" href="' + l.href + '" style="--ib:' + (IC[l.ic] || {}).bg + '"><span class="mt-ic"><svg viewBox="0 0 64 64" aria-hidden="true">' + ((IC[l.ic] || {}).s || '') + '</svg></span><span>' + e(l.nt) + '</span><small>' + e(l.sub) + '</small></a>'; }).join('');
  $('mt-grp').style.gridTemplateColumns = 'repeat(' + (G.length + LK.length) + ',minmax(0,1fr))';
  $('mt-grp').hidden = G.length + LK.length < 2;
  $('sn-th').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function(m){ return '<option value="' + m + '">Tháng ' + m + '</option>'; }).join('');
  function units(){
    var g = grp();
    $('mt-ul').textContent = g.ul;
    $('mt-units').innerHTML = g.units.map(function(t, i){ return '<button type="button" data-u="' + i + '" aria-pressed="' + (i === ui()) + '">' + e(t) + '</button>'; }).join('');
    [].forEach.call($('mt-grp').children, function(b){ b.setAttribute('aria-pressed', b.dataset.g === S.g); });
    $('mt-sn').hidden = g.id !== 'sinh-nhat';
    if ($('sn-ht-f')) $('sn-ht-f').hidden = ui() !== 1;
    if ($('sn-en-f')) $('sn-en-f').hidden = ui() !== 1;
    if ($('sn-sun-f')) $('sn-sun-f').hidden = ui() !== 0;
    $('b-one').textContent = g.one; $('b-all').textContent = g.all; $('mt-tip').textContent = g.tip;
  }
  $('mt-grp').addEventListener('click', function(ev){ var b = ev.target.closest('button[data-g]'); if (!b) return; S.g = b.dataset.g; var g = grp(); S.pg = g.per ? Math.floor(ui() / g.per) : 0; save(); units(); draw(); });
  $('mt-units').addEventListener('click', function(ev){ var b = ev.target.closest('button'); if (!b) return; S.u[S.g] = +b.dataset.u; var g = grp(); S.pg = g.per ? Math.floor(ui() / g.per) : 0; save();
    [].forEach.call($('mt-units').children, function(x){ x.setAttribute('aria-pressed', x === b); }); units(); draw(); });
  $('sn-ten').value = S.ten; $('sn-th').value = S.th; $('sn-tuoi').value = S.tuoi; $('sn-sun').value = S.sun;
  $('sn-ten').oninput = function(){ S.ten = this.value; save(); draw(); };
  $('sn-th').onchange = function(){ S.th = +this.value; save(); draw(); };
  $('sn-tuoi').onchange = function(){ S.tuoi = +this.value; save(); draw(); };
  if ($('sn-ht') && window.SNM) { $('sn-ht').innerHTML = ['Thẻ dọc 8 × 21 cm', 'Thẻ ngang 21 × 7,4 cm (4 thẻ/tờ)'].map(function(gn){ return '<optgroup label="' + gn + '">' + window.SNM.STYLES.filter(function(x){ return x.nhom === gn; }).map(function(x){ return '<option value="' + x.id + '">' + e(x.ten) + '</option>'; }).join('') + '</optgroup>'; }).join(''); $('sn-ht').value = S.ht; $('sn-ht').onchange = function(){ S.ht = this.value; S.pg = 0; save(); draw(); }; }
  if ($('sn-en')) { $('sn-en').value = String(S.en == null ? 1 : S.en); $('sn-en').onchange = function(){ S.en = +this.value; save(); draw(); }; }
  $('sn-sun').onchange = function(){ S.sun = +this.value; S.pg = 0; save(); draw(); };
  function draw(){
    var ps = viewPages(); if (S.pg >= ps.length) S.pg = 0;
    render(ps[S.pg], S.pg, ps.length);
    $('mt-pgl').textContent = 'Tờ ' + (S.pg + 1) + '/' + ps.length;
  }
  function step(d){ var n = viewPages().length, g = grp(); S.pg = (S.pg + d + n) % n;
    if (g.per) { S.u[S.g] = Math.min(S.pg * g.per, g.units.length - 1); [].forEach.call($('mt-units').children, function(x, i){ x.setAttribute('aria-pressed', i === ui()); }); }
    save(); draw(); }
  $('mt-prev').onclick = function(){ step(-1); };
  $('mt-next').onclick = function(){ step(1); };
  M.on(function(){ draw(); gate(); });
  M.fit(po, $('ly-wrap'), 1240, 1754);

  function msg(t){ $('ly-msg').textContent = t; }
  function gate(){ $('mau-tool').classList.toggle('ly-ok', !!(P.name && P.logo && own())); }
  function paid(){ if (own()) return true; msg('Đây là bản xem thử. Cô mua ' + (C.ten || 'Bộ thẻ Montessori') + ' ' + (C.gia || '') + ' và nhập mã để tải đủ các nhóm thẻ mang logo trường.'); $('lic').scrollIntoView({ behavior: 'smooth', block: 'center' }); return false; }
  function pdf(list, name){
    msg('Đang tạo PDF ' + list.length + ' trang…');
    var g = grp(), pics = g.id === 'tho' ? D.THO : g.id === 'dong-dao' ? D.DONG_DAO : [];
    return (g.id === 'sinh-nhat' ? artReady() : Promise.resolve()).then(function(){ return preload(pics); }).then(function(){ return M.pdf(po, name, 'portrait', list.map(function(p, i){ return function(){ render(p, i, list.length); }; })); })
      .then(function(){ msg('Đã tải PDF ' + list.length + ' trang.'); }, function(){ msg('Chưa tạo được PDF, cô thử lại nhé.'); })
      .then(draw);
  }
  $('b-one').onclick = function(){ if (!paid() || M.need(msg)) return; var g = grp(); pdf(unitPages(g, ui()), (C.file || 'the-montessori') + '-' + g.id + '-' + M.slug(g.units[ui()])); };
  $('b-all').onclick = function(){ if (!paid() || M.need(msg)) return; var g = grp(); pdf(allPages(g), (C.file || 'the-montessori') + '-' + g.id); };
  units(); draw(); gate();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitPoems);
})();
