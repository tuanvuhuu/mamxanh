/* Bộ vẽ phiếu dùng chung cho phieu-chu-cai.html (kind 'chu') và phieu-toan.html (kind 'toan').
   Cần nạp trước: mau-chung.js, the-hinh-art.js, phieu-bai-tap-art.js, phieu-bai-tap-data.js. */
window.PBV = function(kind, SPK, tenGoi, ALT, gia){
  ALT = ALT || ['phieu-bai-tap']; gia = gia || '99.000đ';
  var M = window.MAU, P = M.P, X = window.PBT, e = M.esc, CHU_MODE = kind === 'chu';
  var $ = function(i){ return document.getElementById(i); }, po = $('poster');
  var KS = 'rmonos-' + SPK;
  var old = M.get('rmonos-phieu-bai-tap') || {};
  var S = Object.assign({ chu: 'a', toan: 'dem-noi-5', ten: old.ten || '', lop: old.lop || '', ngay: '', tuoi: old.tuoi || 5, sd: {} }, M.get(KS) || {});
  if (!S.sd) S.sd = {};
  function save(){ M.put(KS, S); }
  function own(){ return M.owns(SPK) || ALT.some(function(k){ return M.owns(k); }); }
  var DARK = '#2a1c15', INK = '#3d2b22';
  /* Bảng màu tươi (không xỉn) */
  var PAL = ['#ff8a1f', '#ff4d8d', '#8a5cf6', '#2f8cf0', '#10b3a3', '#3cb44b', '#f04438'];
  function tint(hex, k){ var v = parseInt(hex.slice(1), 16); function c(x){ return Math.round(x + (255 - x) * (1 - k)); } return 'rgb(' + c(v >> 16) + ',' + c(v >> 8 & 255) + ',' + c(v & 255) + ')'; }

  /* ---------- Ngẫu nhiên có hạt giống ---------- */
  function hash(s){ var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(a){ return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var R;
  function ri(a, b){ return a + Math.floor(R() * (b - a + 1)); }
  function shuf(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a){ return a[Math.floor(R() * a.length)]; }
  function range(a, b){ var o = []; for (var i = a; i <= b; i++) o.push(i); return o; }

  /* ---------- Nét chữ in thường một tầng ---------- */
  function startOf(st){ if (st.indexOf('dot:') === 0) return st.slice(4).split(',').map(Number); var m = st.match(/M\s*(-?[\d.]+)[\s,]+(-?[\d.]+)/); return [+m[1], +m[2]]; }
  function strokes(list, col, sw, dash){
    return list.map(function(st){
      if (st.indexOf('dot:') === 0) { var q = st.slice(4).split(','); return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + (dash ? 4.4 : sw * .62) + '" fill="' + col + '" stroke="none"/>'; }
      return '<path d="' + st + '"/>';
    }).join('');
  }
  function gEls(ch, mode, col){
    var g = X.G[ch], dash = mode === 'trace', sw = mode === 'trace' ? 4.4 : mode === 'model' ? 8 : 9;
    var o = '<g fill="none" stroke="' + col + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="7 6.5"' : '') + '>' + strokes(g.s, col, sw, dash) + '</g>';
    var used = [];
    if (mode === 'model') g.s.forEach(function(st, k){ var p = startOf(st); used.forEach(function(u){ if (Math.abs(u[0] - p[0]) < 15 && Math.abs(u[1] - p[1]) < 15) p = [u[0] + 17, p[1]]; }); used.push(p); o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="#fff" stroke="' + col + '" stroke-width="2.6"/><text x="' + p[0] + '" y="' + (p[1] + 3.8) + '" font-size="11" font-weight="700" text-anchor="middle" fill="' + col + '" font-family="Arial,sans-serif">' + (k + 1) + '</text>'; });
    return o;
  }
  function glyph(ch, xh, mode, col){
    var g = X.G[ch], s = xh / 50, w = g.w + 16;
    return '<svg width="' + (w * s).toFixed(1) + '" height="' + (164 * s).toFixed(1) + '" viewBox="-8 -112 ' + w + ' 164" style="display:block">' + gEls(ch, mode, col) + '</svg>';
  }
  var TONE = /[̣̀́̃̉]/;
  function baseOf(c){ return c.normalize('NFD').replace(/[̣̀́̃̉]/g, '').normalize('NFC').toLowerCase(); }
  function word(text, xh, hl, hlCol){
    var x = 0, inner = '';
    text.split('').forEach(function(c){
      if (c === ' ') { x += 30; return; }
      var b = baseOf(c), g = X.G[b]; if (!g) return;
      var tm = (c.normalize('NFD').match(TONE) || [])[0], col = hl && b === hl ? hlCol : DARK, list = g.s.slice();
      if (tm && b === 'i') list = list.filter(function(st){ return st.indexOf('dot:') !== 0; });
      var cx = b === 'ơ' ? 25 : b === 'ư' ? 24 : b === 'i' ? 10 : g.w / 2, ty = 'ăâêô'.indexOf(b) > -1 ? -82 : -60, t = '';
      if (tm === '́') t = 'M' + (cx - 4) + ' ' + ty + ' L' + (cx + 5) + ' ' + (ty - 12);
      if (tm === '̀') t = 'M' + (cx - 5) + ' ' + (ty - 12) + ' L' + (cx + 4) + ' ' + ty;
      if (tm === '̉') t = 'M' + (cx - 5) + ' ' + (ty - 11) + ' C' + (cx - 3) + ' ' + (ty - 16) + ' ' + (cx + 6) + ' ' + (ty - 15) + ' ' + (cx + 5) + ' ' + (ty - 9) + ' C' + (cx + 4) + ' ' + (ty - 6) + ' ' + cx + ' ' + (ty - 6) + ' ' + cx + ' ' + (ty - 1);
      if (tm === '̃') t = 'M' + (cx - 9) + ' ' + (ty - 4) + ' Q' + (cx - 5) + ' ' + (ty - 11) + ' ' + cx + ' ' + (ty - 5) + ' Q' + (cx + 5) + ' ' + ty + ' ' + (cx + 9) + ' ' + (ty - 7);
      if (tm === '̣') list.push('dot:' + cx + ',16'); else if (t) list.push(t);
      inner += '<g transform="translate(' + x + ' 0)" fill="none" stroke="' + col + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">' + strokes(list, col, 9) + '</g>';
      x += g.w + 10;
    });
    var w = x - 10 + 16, s = xh / 50;
    return '<svg width="' + (w * s).toFixed(1) + '" height="' + (164 * s).toFixed(1) + '" viewBox="-8 -112 ' + w + ' 164" style="display:block">' + inner + '</svg>';
  }

  /* ---------- Hình ---------- */
  /* Hình màu (kho THA, khung 200) */
  function cpic(k, px){ return THA.svg(X.CA[k] || k).replace('<svg ', '<svg width="' + px + '" height="' + px + '" style="display:block;flex:none" '); }
  function cg(k, x, y, size){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + (size / 200) + ')" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">' + (THA.A[X.CA[k] || k] || '') + '</g>'; }
  /* Hình nét đen để bé tô màu (khung 100) */
  function lpic(id, px, sw){ return '<svg width="' + px + '" height="' + px + '" viewBox="0 0 100 100" style="display:block;flex:none"><g fill="#fff" stroke="' + DARK + '" stroke-width="' + (sw || 3) + '" stroke-linejoin="round" stroke-linecap="round">' + X.PIC[id][1] + '</g></svg>'; }
  function shapeEl(t, rot){
    var a = rot ? ' transform="rotate(' + rot + ' 50 50)"' : '';
    if (t === 'tron') return '<circle cx="50" cy="50" r="40"/>';
    if (t === 'vuong') return '<rect x="15" y="15" width="70" height="70" rx="4"' + a + '/>';
    if (t === 'tamgiac') return '<path d="M50 12 L90 84 L10 84 Z"' + a + '/>';
    return '<rect x="5" y="29" width="90" height="42" rx="4"' + a + '/>';
  }
  function shape(t, px, o){
    o = o || {};
    return '<svg width="' + px + '" height="' + px + '" viewBox="0 0 100 100" style="display:block;flex:none;overflow:visible"><g fill="' + (o.fill || '#fff') + '" stroke="' + (o.dash ? o.dash : INK) + '" stroke-width="' + (o.sw || 4.5) + '" stroke-linejoin="round"' + (o.dash ? ' stroke-dasharray="8 7"' : '') + '>' + shapeEl(t, o.rot) + '</g></svg>';
  }
  var SH = { tron: ['Hình tròn', '#f04438', 'đỏ'], vuong: ['Hình vuông', '#ffc61a', 'vàng'], tamgiac: ['Hình tam giác', '#3cb44b', 'xanh lá'], chunhat: ['Hình chữ nhật', '#2f8cf0', 'xanh dương'] };
  var SHC = ['#f04438', '#ffc61a', '#3cb44b', '#2f8cf0', '#ff4d8d', '#8a5cf6', '#ff8a1f'];
  /* Hình màu để đếm: quả, con vật, xe, đồ chơi */
  var CNT = ['tao', 'cam', 'dau_tay', 'ca_chua', 'ca_rot', 'xoai', 'pb_le', 'pb_oi', 'ca_vang', 'vit', 'ga', 'con_ong', 'buom', 'bo_rua', 'oc', 'con_ech', 'tho', 'cua',
    'o_to', 'xe_buyt', 'xe_dap', 'qua_bong', 'bong_bay', 'hoa_cuc', 'pb_sao', 'pb_nam', 'pb_no', 'que_kem', 'pb_hop'];
  /* Hình nét để bé tô (bài tô đúng số lượng) */
  var LINE = ['tao', 'ca', 'bong', 'sao', 'hoa', 'ong', 'oc', 'la', 'vit', 'nam', 'le', 'ga', 'xoai', 'oi', 'keo', 'nen'];
  var DOT = '<i class="pb-dot"></i>';
  function hasFam(label, fam){ var b = label.split('').map(baseOf).join(''); for (var i = 0; i < fam.length; i++) if (b.indexOf(fam[i]) > -1) return true; return false; }
  /* Xếp n hình theo lưới gọn: tối đa `cols` mỗi hàng, hàng sau dồn trái (5 + 2) */
  function grid(ids, n, px, cols, gap, fn){
    cols = cols || Math.min(n, 5); var o = '';
    for (var i = 0; i < n; i++) o += (fn || cpic)(typeof ids === 'string' ? ids : ids[i], px, 3.2);
    return '<div class="pb-gr" style="grid-template-columns:repeat(' + cols + ',' + px + 'px);gap:' + (gap || 8) + 'px ' + (gap || 8) + 'px">' + o + '</div>';
  }
  function num(v, small){ return '<div class="pb-num' + (small ? ' s' : '') + '" style="--n:' + SOFT[(v - 1) % SOFT.length] + '">' + v + '</div>'; }
  function exv(c){ return '--e:' + c + ';--eb:' + tint(c, .1) + ';--el:' + tint(c, .34); }
  function ex(no, c, q, body, cls, st){ return '<div class="pb-ex' + (cls ? ' ' + cls : '') + '" style="' + exv(c) + (st ? ';' + st : '') + '"><p class="pb-q"><i>' + no + '</i><span>' + q + '</span></p>' + body + '</div>'; }

  /* ---------- Phiếu chữ cái (làm quen: chữ in kiểu chữ đọc Lexend, gọn 3 bài) ---------- */
  var SOFT = ['#ef7d57', '#e2618d', '#7d6ad8', '#3f8fd8', '#1fa596', '#4ba24c', '#e09a1b'];
  function hlw(w, ch){ return w.split('').map(function(c){ return baseOf(c) === ch ? '<b>' + e(c) + '</b>' : e(c); }).join(''); }
  function sec(no, q, body, cls){ return '<div class="pc-sec' + (cls ? ' ' + cls : '') + '"><p class="pc-q"><i>' + no + '</i><span>' + q + '</span></p>' + body + '</div>'; }
  function chuSheet(ch){
    var idx = X.CHU.map(function(c){ return c[0]; }).indexOf(ch), cfg = X.CHU[idx], col = SOFT[idx % SOFT.length];
    var key = cfg[2][0], kw = X.PIC[key][0], C = '<em>' + e(ch) + '</em>';
    /* 1. Đọc và tô màu chữ rỗng */
    var hero = '<div class="pc-hr"><div class="pc-big">' + [ch.toUpperCase(), ch].map(function(t){ return '<span class="pc-l"><b aria-hidden="true">' + e(t) + '</b><i>' + e(t) + '</i></span>'; }).join('') + '</div>' +
      '<div class="pc-key">' + cpic(key, 210) + '<p class="pc-w">' + hlw(kw, ch) + '</p></div></div>';
    /* 2. Tìm và khoanh */
    var nh = X.NHAM[ch].split(''), cells = [];
    for (var i = 0; i < 6; i++) cells.push(ch);
    for (i = 0; i < 10; i++) cells.push(nh[Math.floor(R() * nh.length)]);
    cells = shuf(cells);
    var tim = '<div class="pc-row">' + cells.map(function(c){ return '<span>' + e(c) + '</span>'; }).join('') + '</div>';
    /* 3. Tô màu hình có chữ */
    var fam = X.HO[ch] || ch, ok = shuf(cfg[2]).slice(0, Math.min(2, cfg[2].length));
    var bad = shuf(Object.keys(X.PIC).filter(function(k){ return !hasFam(X.PIC[k][0], fam) && cfg[2].indexOf(k) < 0; })).slice(0, 4 - ok.length);
    var pics = '<div class="pc-pics">' + shuf(ok.concat(bad)).map(function(k){ return '<div class="pc-pic">' + lpic(k, 230, 2.4) + '<span>' + e(X.PIC[k][0]) + '</span></div>'; }).join('') + '</div>';
    var rule = cfg[1] === 'dau' ? 'có tiếng bắt đầu bằng chữ ' : 'có chữ ';
    var body =
      sec(1, 'Bé đọc to và tô màu chữ ' + C + '.', hero) +
      sec(2, 'Bé tìm và khoanh tròn chữ ' + C + '.', tim) +
      sec(3, 'Bé tô màu những hình ' + rule + C + '.', pics, 'grow');
    var chip = '<span class="pb-chip pc-chip"><span>' + e(ch) + '</span><span class="up">' + e(ch.toUpperCase()) + '</span></span>';
    return { title: 'Bé làm quen chữ', chip: chip, plain: 'Chữ ' + ch, body: '<div class="pc-body" style="--cl:' + tint(col, .3) + ';--cb:' + tint(col, .1) + '">' + body + '</div>', col: col, bub: 'Cùng đọc chữ ' + ch + ' với tớ nhé!',
      tip: '<b>Ba mẹ cùng bé:</b> đọc to tên từng hình, nhấn mạnh âm <b>' + e(ch) + '</b>; khen bé khi bé tìm đúng.', yc: 'NN 5.1 · NN 7.2 · TC 4.1' };
  }

  /* ---------- Phiếu toán ---------- */
  function rows(h){ return '<div class="pb-rows">' + h + '</div>'; }
  function opts3(n){ var op = [n]; while (op.length < 3) { var v = n + pick([-2, -1, 1, 2]); if (v >= 1 && v <= 10 && op.indexOf(v) < 0) op.push(v); } return op.sort(function(a, b){ return a - b; }); }
  var TOAN = [
    ['dem-noi-5', 'Đếm và nối số 1 – 5', 'Đếm, nối 1 – 5', 'NT 3.4 · NT 4.4', 'cho bé chỉ tay vào từng hình khi đếm, đếm xong nói “tất cả là…”.', 'Bé đếm cùng tớ nhé!', function(c){
      var ns = shuf([1, 2, 3, 4, 5]), rs = shuf(ns), ids = shuf(CNT).slice(0, 5);
      return ex(1, c[0], 'Bé đếm số hình trong mỗi ô rồi nối với số đúng.', rows(ns.map(function(n, i){ return '<div class="pb-mr"><div class="pb-grp">' + grid(ids[i], n, 118, 5, 10) + '</div>' + DOT + '<span class="pb-gap"></span>' + DOT + num(rs[i]) + '</div>'; }).join('')), 'fill');
    }],
    ['dem-noi-10', 'Đếm và nối số 6 – 10', 'Đếm, nối 6 – 10', 'NT 3.4 · NT 4.4', 'cho bé đếm theo hàng từ trái sang phải, đếm xong đặt số tương ứng.', 'Đếm thật chậm nhé!', function(c){
      var ns = shuf([6, 7, 8, 9, 10]), rs = shuf(ns), ids = shuf(CNT).slice(0, 5);
      return ex(1, c[0], 'Bé đếm số hình trong mỗi ô rồi nối với số đúng.', rows(ns.map(function(n, i){ return '<div class="pb-mr"><div class="pb-grp">' + grid(ids[i], n, 92, 5, 10) + '</div>' + DOT + '<span class="pb-gap" style="flex-basis:110px"></span>' + DOT + num(rs[i]) + '</div>'; }).join('')), 'fill');
    }],
    ['dem-khoanh', 'Đếm và khoanh số đúng', 'Đếm, khoanh số', 'NT 4.4', 'hỏi bé: “Có mấy quả táo? Số nào chỉ số táo?”.', 'Có mấy hình nhỉ?', function(c){
      var hi = S.tuoi === 4 ? 6 : 10, ns = shuf(range(1, hi)).slice(0, 5), ids = shuf(CNT).slice(0, 5);
      return ex(1, c[0], 'Bé đếm rồi khoanh tròn số đúng với số hình.', rows(ns.map(function(n, i){
        return '<div class="pb-mr"><div class="pb-grp">' + grid(ids[i], n, n > 5 ? 90 : 112, 5, 10) + '</div><div class="pb-opts">' + opts3(n).map(function(v){ return num(v, 1); }).join('') + '</div></div>';
      }).join('')), 'fill');
    }],
    ['dem-to', 'Tô màu đúng số lượng', 'Tô đúng số lượng', 'NT 4.4 · TC 4.1', 'để bé đếm to từng hình khi tô, tô đủ thì dừng lại.', 'Tô đủ thì dừng nhé!', function(c){
      var hi = S.tuoi === 4 ? 5 : 9, lo = S.tuoi === 4 ? 1 : 3, ns = shuf(range(lo, hi)).slice(0, 5), ids = shuf(LINE).slice(0, 5), tot = S.tuoi === 4 ? 6 : 10;
      return ex(1, c[0], 'Bé nhìn số, tô màu đúng bằng số hình đó.', rows(ns.map(function(n, i){ return '<div class="pb-mr">' + num(n) + '<div class="pb-grp">' + grid(ids[i], tot, tot > 6 ? 94 : 112, tot > 6 ? 5 : 6, 12, lpic) + '</div></div>'; }).join('')), 'fill');
    }],
    ['nhieu-it', 'Nhiều hơn, ít hơn', 'Nhiều hơn, ít hơn', 'NT 4.1 · NT 4.4', 'cho bé xếp tương ứng 1 – 1 bằng đồ thật để thấy nhóm nào thừa ra.', 'Nhóm nào nhiều hơn?', function(c){
      var hi = S.tuoi === 4 ? 5 : 8, ids = shuf(CNT);
      function row(i){ var a = ri(1, hi), b; do { b = ri(1, hi); } while (Math.abs(a - b) < (S.tuoi === 4 ? 2 : 1)); return '<div class="pb-mr"><div class="pb-grp">' + grid(ids[i * 2], a, 96, 4, 10) + '</div><div class="pb-grp">' + grid(ids[i * 2 + 1], b, 96, 4, 10) + '</div></div>'; }
      return ex(1, c[0], 'Bé khoanh tròn nhóm có <em>nhiều hơn</em>.', rows(row(0) + row(1)), 'fill') +
        ex(2, c[1], 'Bé khoanh tròn nhóm có <em>ít hơn</em>.', rows(row(2) + row(3)), 'fill');
    }],
    ['tuong-ung', 'Nối tương ứng 1 – 1', 'Nối 1 – 1', 'NT 4.1 · NT 4.4', 'hỏi bé: “Có đủ hoa cho mỗi bạn ong không? Thừa mấy?”.', 'Bạn nào cũng có quà!', function(c){
      var pairs = shuf([['con_ong', 'hoa_cuc'], ['meo', 'ca_vang'], ['em_be', 'qua_bong'], ['gau', 'tao'], ['tho', 'ca_rot']]).slice(0, 3);
      return ex(1, c[0], 'Bé nối mỗi hình ở trên với một hình ở dưới. Khoanh tròn hình còn thừa.', rows(pairs.map(function(p){
        var a = S.tuoi === 4 ? ri(3, 4) : ri(4, 6), b = a + pick([-1, 1, 2]);
        function it(id, dotFirst){ return '<div class="it">' + (dotFirst ? DOT : '') + cpic(id, 100) + (dotFirst ? '' : DOT) + '</div>'; }
        var top = '', bot = ''; for (var i = 0; i < a; i++) top += it(p[0], 0); for (i = 0; i < b; i++) bot += it(p[1], 1);
        return '<div class="pb-mr"><div class="pb-grp pb-tu"><div class="ln">' + top + '</div><div class="ln">' + bot + '</div></div></div>';
      }).join('')), 'fill');
    }],
    ['hinh-hoc', 'Tô màu theo hình', 'Tô màu theo hình', 'NT 3.4 · NT 4.2', 'hỏi bé: “Hình này có mấy cạnh, có lăn được không?”.', 'Tô theo màu hình nhé!', function(c){
      var sc = pick(SCENES);
      var svg = '<svg width="1070" height="700" viewBox="0 20 1080 710" style="display:block;max-width:100%"><path d="M10 720 H1070" stroke="#b9a79c" stroke-width="3"/><g fill="#fff" stroke="' + DARK + '" stroke-width="5" stroke-linejoin="round">' + sc.map(function el(o){
        var t = o[0], x = o[1], y = o[2], w = o[3], h = o[4];
        if (t === 'line') return '<path d="M' + o.slice(1, 3).join(' ') + (o.length > 5 ? ' Q' + o.slice(3, 7).join(' ') : ' L' + o.slice(3, 5).join(' ')) + '" fill="none" stroke-width="3"/>';
        if (o[5]) return '<g transform="rotate(' + o[5] + ' ' + (x + w / 2) + ' ' + (y + h / 2) + ')">' + el([t, x, y, w, h]) + '</g>';
        if (t === 'tron') return '<ellipse cx="' + (x + w / 2) + '" cy="' + (y + h / 2) + '" rx="' + w / 2 + '" ry="' + h / 2 + '"/>';
        if (t === 'tamgiac') return '<path d="M' + (x + w / 2) + ' ' + y + ' L' + (x + w) + ' ' + (y + h) + ' L' + x + ' ' + (y + h) + ' Z"/>';
        return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>';
      }).join('') + '</g></svg>';
      var leg = '<div class="pb-leg">' + Object.keys(SH).map(function(k){ return '<span>' + shape(k, 32, { sw: 7, fill: SH[k][1] }) + SH[k][0] + ' tô <i style="background:' + SH[k][1] + '"></i>' + SH[k][2] + '</span>'; }).join('') + '</div>';
      var bars = '<div class="pb-bars">' + Object.keys(SH).map(function(k){ var sq = ''; for (var i = 0; i < 10; i++) sq += '<i></i>'; return '<div class="pb-bar">' + shape(k, 46, { sw: 6, fill: SH[k][1] }) + '<s>' + sq + '</s></div>'; }).join('') + '</div>';
      return ex(1, c[0], 'Bé tô màu bức tranh theo hình.', leg + '<div class="pb-pan" style="padding:4px 0;flex:1;display:grid;place-items:center">' + svg + '</div>', 'fill') +
        ex(2, c[1], 'Bé đếm mỗi loại hình, tô màu số ô bằng số hình đếm được.', bars);
    }],
    ['hinh-giong', 'Tìm hình giống hình mẫu', 'Hình giống mẫu', 'NT 3.4 · NT 4.2', 'cho bé tìm đồ vật trong nhà có dạng tròn, vuông, tam giác, chữ nhật.', 'Hình nào giống nhau?', function(c){
      var ts = shuf(Object.keys(SH)).concat([pick(Object.keys(SH))]);
      return ex(1, c[0], 'Bé khoanh tròn những hình giống hình mẫu ở ô bên trái.', rows(ts.map(function(t, j){
        var n = ri(2, 3), op = [];
        for (var i = 0; i < 6; i++) { var tt = i < n ? t : pick(Object.keys(SH).filter(function(x){ return x !== t; })); op.push([tt, ri(62, 92), S.tuoi === 5 && tt !== 'tron' ? pick([0, 0, 20, 45, -30]) : 0, pick(SHC)]); }
        var sc = SHC[(j + 2) % SHC.length];
        return '<div class="pb-mr"><div class="pb-cell" style="width:124px;height:124px;background:#fff;border:3px solid var(--e);border-radius:26px">' + shape(t, 88, { fill: sc }) + '</div><div class="pb-sep"></div><div class="pb-grp" style="justify-content:space-around;gap:6px">' +
          shuf(op).map(function(o){ return '<div class="pb-cell" style="width:104px;height:104px">' + shape(o[0], o[1], { rot: o[2], fill: o[3] }) + '</div>'; }).join('') + '</div></div>';
      }).join('')), 'fill');
    }],
    ['quy-luat', 'Vẽ tiếp theo quy luật', 'Vẽ tiếp quy luật', 'NT 3.5', 'đọc to quy luật cùng bé: “tròn, vuông, tròn, vuông…”, rồi hỏi “tiếp theo là gì?”.', 'Cái gì tiếp theo nhỉ?', function(c){
      var pats = S.tuoi === 4 ? ['AB', 'AB', 'AAB', 'ABB', 'AB'] : ['AB', 'AAB', 'ABB', 'ABC', 'AABB'];
      return ex(1, c[0], 'Bé nhìn quy luật, vẽ tiếp hình vào ô trống' + (S.tuoi === 4 ? ' (tô theo nét đứt)' : '') + '.', rows(pats.map(function(pt){
        var ty = shuf(Object.keys(SH)), seq = [];
        for (var i = 0; i < 10; i++) seq.push(ty['ABC'.indexOf(pt[i % pt.length])]);
        return '<div class="pb-mr"><div class="pb-grp" style="gap:8px;padding:10px">' + seq.map(function(t, i){ var em = i >= 7; return '<div class="pb-cell' + (em ? ' e' : '') + '">' + (em ? (S.tuoi === 4 ? shape(t, 76, { dash: '#a8968b' }) : '') : shape(t, 76, { fill: SH[t][1] })) + '</div>'; }).join('') + '</div></div>';
      }).join('')), 'fill');
    }],
    ['quy-luat-chon', 'Hình nào tiếp theo?', 'Chọn hình tiếp theo', 'NT 3.5', 'cùng bé xếp quy luật bằng đồ chơi, cúc áo, thìa đũa trong nhà.', 'Đoán xem nào!', function(c){
      var pats = S.tuoi === 4 ? ['AB', 'AB', 'AAB', 'ABB', 'AB'] : ['AB', 'ABB', 'AAB', 'ABC', 'AABB'];
      return ex(1, c[0], 'Bé khoanh tròn hình đúng cho ô có dấu hỏi.', rows(pats.map(function(pt){
        var ids = shuf(CNT).slice(0, 3), seq = [];
        for (var i = 0; i < 7; i++) seq.push(ids['ABC'.indexOf(pt[i % pt.length])]);
        var ans = seq[6], op = shuf([ans].concat(shuf(CNT.filter(function(x){ return x !== ans; })).slice(0, 2)));
        if (pt.length > 1) { var other = ids['ABC'.indexOf(pt[(pt.indexOf(pt[6 % pt.length]) + 1) % pt.length])]; if (other !== ans && op.indexOf(other) < 0) op[op.indexOf(ans) === 0 ? 1 : 0] = other; }
        return '<div class="pb-mr"><div class="pb-grp" style="justify-content:flex-start;gap:6px;padding:8px 12px"><div class="pb-pat">' + seq.slice(0, 6).map(function(id){ return '<div class="pb-cell" style="width:86px;height:86px">' + cpic(id, 84) + '</div>'; }).join('') + '<div class="pb-q2">?</div></div></div><div class="pb-opts">' +
          shuf(op).map(function(id){ return '<div class="pb-cell" style="width:94px;height:94px;background:#fff;border:3px solid var(--el);border-radius:20px">' + cpic(id, 78) + '</div>'; }).join('') + '</div></div>';
      }).join('')), 'fill');
    }],
    ['vi-tri', 'Vị trí trong không gian', 'Định hướng không gian', 'NT 4.6', 'chơi cùng bé: “Con đặt gấu lên trên ghế, đặt bóng xuống dưới bàn”.', 'Trên, dưới, trái, phải!', function(c){
      var on = shuf(['tao', 'cai_coc', 'hoa_cuc', 'pb_le', 'quyen_sach', 'am_nuoc']).slice(0, 2), un = shuf(['qua_bong', 'meo', 'pb_dep', 'pb_ro', 'cho']).slice(0, 2);
      var t1 = '<svg width="1070" height="300" viewBox="0 0 1080 302" style="display:block;max-width:100%"><g stroke="' + INK + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M296 160 V292 M784 160 V292" fill="none" stroke="#a0673f" stroke-width="16"/><path d="M296 160 V292 M784 160 V292" fill="none" stroke-width="4" opacity="0"/><rect x="236" y="136" width="608" height="28" rx="8" fill="#c48a4e"/></g>' +
        cg(on[0], 330, 4, 136) + cg(on[1], 614, 4, 136) + cg(un[0], 380, 176, 120) + cg(un[1], 580, 176, 120) + '<path d="M40 296 H1040" stroke="#7cc45a" stroke-width="6" stroke-linecap="round"/></svg>';
      var lr = [0, 1].map(function(){ var p = shuf(CNT).slice(0, 2); return '<div class="pb-mr" style="justify-content:center;gap:56px">' +
        '<div style="display:flex;flex-direction:column;align-items:center;gap:6px">' + cpic(p[0], 112) + '<i class="pb-ring"></i></div>' +
        '<div class="pb-cell" style="width:132px;height:132px;background:#fff;border:3px solid var(--el);border-radius:28px">' + cpic('gau', 112) + '</div>' +
        '<div style="display:flex;flex-direction:column;align-items:center;gap:6px">' + cpic(p[1], 112) + '<i class="pb-ring"></i></div></div>'; }).join('');
      var ins = ri(3, 4), out = ri(1, 3), ducks = '', posIn = shuf([[300, 520], [420, 470], [560, 540], [660, 480], [450, 600], [700, 590]]).slice(0, ins), posOut = shuf([[70, 440], [880, 440], [80, 640], [880, 640], [170, 700]]).slice(0, out);
      posIn.concat(posOut).forEach(function(p){ ducks += cg('vit', p[0] - 46, p[1] - 50, 96); });
      var t3 = '<div style="display:flex;align-items:center;gap:16px"><svg width="900" height="300" viewBox="0 400 960 330" style="display:block;flex:none"><ellipse cx="490" cy="560" rx="320" ry="132" fill="#a8ddff" stroke="' + INK + '" stroke-width="5"/><path d="M290 610 q20 -10 40 0 M640 480 q20 -10 40 0 M350 480 q20 -10 40 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>' + ducks + '</svg>' +
        '<div style="display:flex;flex-direction:column;gap:8px;align-items:center"><b style="font-size:19px;font-weight:600">Ngoài hồ</b>' + [1, 2, 3].map(function(v){ return '<div class="pb-num s" style="--n:' + SOFT[v + 1] + ';width:62px;height:62px;font-size:36px;border-width:4px">' + v + '</div>'; }).join('') + '</div></div>';
      return ex(1, c[0], 'Bé khoanh tròn đồ vật ở <em>trên</em> bàn, gạch chéo đồ vật ở <em>dưới</em> bàn.', '<div class="pb-pan" style="padding:4px 0">' + t1 + '</div>') +
        ex(2, c[1], 'Bé khoanh tròn hình bên <em>trái</em> bạn gấu, tô màu vòng tròn dưới hình bên <em>phải</em>.', '<div class="pb-rows" style="gap:6px">' + lr + '</div>', 'fill') +
        ex(3, c[2], 'Bé khoanh tròn vịt ở <em>trong</em> hồ. Khoanh số vịt ở <em>ngoài</em> hồ.', '<div class="pb-pan" style="padding:0 6px">' + t3 + '</div>');
    }]
  ];
  var SCENES = [
    [['chunhat', 410, 350, 30, 90], ['chunhat', 70, 560, 30, 160], ['tron', 20, 420, 130, 130], ['vuong', 230, 480, 240, 240], ['tamgiac', 205, 330, 290, 150], ['chunhat', 320, 600, 60, 120], ['vuong', 255, 520, 56, 56], ['vuong', 389, 520, 56, 56],
     ['chunhat', 583, 650, 24, 70], ['tamgiac', 540, 500, 110, 150], ['chunhat', 700, 580, 22, 140], ['chunhat', 810, 580, 22, 140], ['chunhat', 920, 580, 22, 140], ['chunhat', 680, 630, 300, 24], ['tron', 860, 50, 130, 130],
     ['line', 605, 200, 560, 260, 540, 330], ['vuong', 560, 110, 90, 90, 45], ['tamgiac', 545, 250, 30, 26], ['tamgiac', 525, 300, 30, 26], ['line', 730, 322, 760, 420], ['line', 797, 354, 765, 420], ['tron', 700, 250, 60, 72], ['tron', 770, 290, 54, 64]],
    [['tamgiac', 20, 420, 300, 300], ['tamgiac', 220, 480, 240, 240], ['tron', 880, 50, 110, 110], ['chunhat', 650, 450, 34, 80], ['vuong', 470, 400, 130, 130], ['vuong', 500, 425, 70, 70], ['chunhat', 470, 530, 250, 120], ['chunhat', 740, 530, 270, 120],
     ['vuong', 770, 555, 60, 60], ['vuong', 900, 555, 60, 60], ['tron', 490, 630, 80, 80], ['tron', 610, 630, 80, 80], ['tron', 760, 630, 80, 80], ['tron', 920, 630, 80, 80], ['tron', 690, 370, 46, 46], ['tron', 730, 316, 56, 56],
     ['line', 420, 90, 600, 112, 800, 100], ['tamgiac', 455, 96, 46, 40, 180], ['tamgiac', 545, 106, 46, 40, 180], ['tamgiac', 635, 108, 46, 40, 180], ['tamgiac', 725, 103, 46, 40, 180]]
  ];

  /* ---------- Khung trang ---------- */
  var MAS = ['meo', 'cho', 'tho', 'gau', 'vit', 'con_ech', 'voi', 'khi', 'su_tu', 'ga', 'lon', 'con_ong', 'huou_cao_co', 'rua'];
  function face(k, c){
    var m = k === 0 ? '<path d="M20 40 Q35 58 50 40 Z" fill="#fff"/>' : k === 1 ? '<path d="M22 42 Q35 52 48 42" fill="none"/>' : '<path d="M24 45 H46" fill="none"/>';
    return '<svg width="62" height="62" viewBox="0 0 70 70" style="display:block"><g stroke="' + c + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><circle cx="35" cy="35" r="31" fill="#fff"/><circle cx="24" cy="28" r="3.2" fill="' + c + '" stroke="none"/><circle cx="46" cy="28" r="3.2" fill="' + c + '" stroke="none"/>' + m + '</g></svg>';
  }
  function cur(){ return CHU_MODE ? S.chu : S.toan; }
  function make(id){
    if (CHU_MODE) { R = rng(hash(id + ':' + (S.sd[id] || 0) + ':0')); return chuSheet(id); }
    R = rng(hash(id + ':' + (S.sd[id] || 0) + ':' + S.tuoi));
    var t = TOAN.filter(function(x){ return x[0] === id; })[0] || TOAN[0], k = TOAN.indexOf(t), col = SOFT[k % SOFT.length];
    var cs = [col, col, col];
    return { title: e(t[1]), chip: '', plain: t[1], body: t[6](cs), col: col, bub: t[5], tip: '<b>Ba mẹ cùng bé:</b> ' + e(t[4]), yc: t[3] };
  }
  function draw(id){
    id = id || cur();
    var d = make(id), mk = MAS[hash(id) % MAS.length];
    function f(v, w){ return '<b style="--w:' + w + 'px">' + e(v || '') + '</b>'; }
    var cf = [[-40, 150, 120], [380, -50, 90], [700, 190, 60], [930, -30, 140], [560, 30, 26], [250, 220, 34]].map(function(q){ return '<i class="cf" style="left:' + q[0] + 'px;top:' + q[1] + 'px;width:' + q[2] + 'px;height:' + q[2] + 'px"></i>'; }).join('');
    po.innerHTML = '<div class="pb-pg" style="--c:' + d.col + '">' + (own() ? '' : '<div class="wm no-print"><span>BẢN XEM THỬ</span></div>') +
      '<div class="pb-hd">' + cf + '<div class="pb-lg">' + M.logo() + '</div><div class="pb-tt"><p class="pb-sch">' + e(P.name || 'Mầm Xanh Preschool') + '</p><h2 class="pb-h">' + d.title + d.chip + '</h2>' +
      '<div class="pb-who"><span>Bé:' + f(S.ten, 270) + '</span><span>Lớp:' + f(S.lop, 90) + '</span><span>Ngày:' + f(S.ngay, 120) + '</span></div></div>' +
      '<div class="pb-mas"><div class="pb-bub">' + e(d.bub) + '</div>' + cpic(mk, 168) + '</div></div>' +
      '<div class="pb-body">' + d.body + '</div>' +
      '<div class="pb-ev"><div class="pb-evl"><b>Bé tự đánh giá</b><span>Bé tô màu một mặt cười</span></div><div class="pb-fc">' +
        [['Rất giỏi', '#3cb44b'], ['Giỏi', '#ff8a1f'], ['Cố lên', '#ff4d8d']].map(function(x, i){ return '<div>' + face(i, x[1]) + x[0] + '</div>'; }).join('') + '</div><p class="pb-tip">' + d.tip + '</p></div>' +
      '<div class="pb-ft"><span>' + M.brand('left') + '</span><span>YCCĐ: <b>' + d.yc + '</b></span></div></div>';
    if (id === cur()) $('pb-cur').innerHTML = e(d.plain) + ' <span>· A4 dọc · ' + (CHU_MODE ? 'bộ 29 chữ cái' : 'bộ ' + TOAN.length + ' phiếu toán') + '</span>';
  }

  /* ---------- Chọn phiếu ---------- */
  var list = $(CHU_MODE ? 'pb-chu' : 'pb-toan');
  list.innerHTML = CHU_MODE ? X.CHU.map(function(c){ return '<button type="button" data-v="' + c[0] + '" aria-label="Chữ ' + c[0] + '">' + c[0] + '</button>'; }).join('')
    : TOAN.map(function(t){ return '<button type="button" data-v="' + t[0] + '">' + e(t[2]) + '<small>' + t[3] + '</small></button>'; }).join('');
  function sync(){ [].forEach.call(list.children, function(b){ b.setAttribute('aria-pressed', b.dataset.v === cur()); }); }
  list.addEventListener('click', function(ev){ var b = ev.target.closest('button'); if (!b) return; S[CHU_MODE ? 'chu' : 'toan'] = b.dataset.v; save(); sync(); draw(); });
  [['pb-ten', 'ten'], ['pb-lop', 'lop'], ['pb-ngay', 'ngay']].forEach(function(f){ var el = $(f[0]); el.value = S[f[1]] || ''; el.addEventListener('input', function(){ S[f[1]] = this.value; save(); draw(); }); });
  var tu = $('pb-tuoi'); if (tu) { tu.value = S.tuoi; tu.onchange = function(){ S.tuoi = +this.value; save(); draw(); }; }
  $('b-new').onclick = function(){ var id = cur(); S.sd[id] = (S.sd[id] || 0) + 1; save(); draw(); msg('Đã đổi đề mới cho phiếu này.'); };
  $('b-all').textContent = CHU_MODE ? 'Tải cả bộ 29 chữ (PDF)' : 'Tải cả bộ ' + TOAN.length + ' phiếu (PDF)';

  M.profileForm($('mau-profile'), ['name', 'logo']);
  /* Khách đã mua gói cũ (phiếu lẻ, phiếu gộp, thẻ Montessori) vẫn được dùng */
  M.licenseBox($('lic'), own() && !M.owns(SPK) ? ALT.filter(function(k){ return M.owns(k); })[0] : SPK, function(){ draw(); gate(); });
  M.on(function(){ draw(); gate(); });
  M.fit(po, $('ly-wrap'), 1240, 1754);
  function msg(t){ $('ly-msg').textContent = t; }
  function gate(){ $('mau-tool').classList.toggle('ly-ok', !!(P.name && P.logo && own())); }
  function paid(){ if (own()) return true; msg('Đây là bản xem thử. Cô mua ' + tenGoi + ' ' + gia + ' và nhập mã để tải phiếu mang logo trường.'); $('lic').scrollIntoView({ behavior: 'smooth', block: 'center' }); return false; }
  function nameFile(){ return (S.ten ? M.slug(S.ten) + '-' : '') + M.slug(P.name); }
  $('b-one').onclick = function(){
    if (!paid() || M.need(msg)) return;
    var id = cur(); msg('Đang tạo PDF…');
    M.pdf(po, 'phieu-' + (CHU_MODE ? 'chu-' + M.slug(id) : id) + '-' + nameFile(), 'portrait', [function(){ draw(id); }])
      .then(function(){ msg('Đã tải phiếu A4, in cho bé làm.'); }, function(){ msg('Chưa tạo được PDF, cô thử lại nhé.'); });
  };
  $('b-all').onclick = function(){
    if (!paid() || M.need(msg)) return;
    var ids = CHU_MODE ? X.CHU.map(function(c){ return c[0]; }) : TOAN.map(function(t){ return t[0]; });
    msg('Đang tạo PDF ' + ids.length + ' trang, cô chờ khoảng 1 phút…');
    M.pdf(po, 'bo-phieu-' + (CHU_MODE ? 'chu-cai' : 'toan') + '-' + nameFile(), 'portrait', ids.map(function(id, i){ return function(){ draw(id); msg('Đang tạo trang ' + (i + 1) + '/' + ids.length + '…'); }; }))
      .then(function(){ draw(); msg('Đã tải bộ ' + ids.length + ' phiếu A4.'); }, function(){ draw(); msg('Chưa tạo được PDF, cô thử lại nhé.'); });
  };
  sync(); draw(); gate();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ draw(); });
  return { draw: draw, ids: function(){ return CHU_MODE ? X.CHU.map(function(c){ return c[0]; }) : TOAN.map(function(t){ return t[0]; }); } };
};
