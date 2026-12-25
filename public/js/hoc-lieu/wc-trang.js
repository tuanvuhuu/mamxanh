/* Trang A4 màu nước (1240 × 1754): cảnh vẽ bằng SVG (wc-canh.js), chữ bằng HTML để tải ảnh/PDF giữ phông.
   WCP.nghiLe(o): thông báo nghỉ lễ   o = { k, n, rng, da, db, back, yr, logo (html), school, phone, addr }
   WCP.thuMoi(o): thư mời             o = { k, logo, school, phone, addr, tieu, kg, loi, gio, dd, ghi, ket, ky }
   WCP.fit(root): co chữ cho vừa khung */
(function(){
  var FS = "'Dancing Script', 'Lora', cursive", FT = "'Lora', Georgia, serif", FB = "'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif";
  function e(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function br(s){ return e(s).replace(/\n/g, '<br>'); }
  if (!document.getElementById('wcp-css')) {
    var st = document.createElement('style'); st.id = 'wcp-css';
    st.textContent = '' +
      '.wcp{background:#fffdf8!important;color:#2e4a56;font-family:' + FB + '}' +
      '.wcp .w-sc{position:absolute;left:0;top:0;width:1240px}' +
      '.wcp .w-b{position:absolute;box-sizing:border-box}' +
      '.wcp .w-hd{left:64px;top:40px;right:300px;display:flex;align-items:center;gap:18px}' +
      '.wcp .w-hd img{width:96px;height:96px;object-fit:contain;flex:none;background:rgba(255,255,255,.75);border-radius:50%}' +
      '.wcp .w-hd b{display:block;font-size:34px;font-weight:700;line-height:1.15;white-space:nowrap;overflow:hidden}' +
      '.wcp .w-hd small{display:block;font-size:22px;color:#5d6f76;margin-top:4px}' +
      '.wcp .w-c{left:70px;right:70px;text-align:center}' +
      '.wcp .w-one{white-space:nowrap}' +
      '.wcp .w-eb{font-size:34px;font-weight:700;letter-spacing:.24em;color:#e8695a}' +
      '.wcp .w-ti{font-family:' + FT + ';font-weight:700;line-height:1.08}' +
      '.wcp .w-sc2{font-family:' + FS + ';font-weight:700;line-height:1}' +
      '.wcp .w-card{border-radius:42px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}' +
      '.wcp .w-pill{border-radius:50px;display:flex;align-items:center;justify-content:center;font-weight:700;color:#fff}' +
      '.wcp .w-ft{left:70px;right:70px;text-align:center;font-size:22px;color:#5d6f76}' +
      '.wcp .w-cr{left:0;right:0;bottom:22px;text-align:center;font-size:15px;color:#9a8a7e}' +
      '.wcp .w-dot{display:inline-block;flex:1;border-bottom:3px dotted #c9b9ab;margin-left:14px;transform:translateY(-8px)}';
    document.head.appendChild(st);
  }
  function head(o){ return '<div class="w-b w-hd">' + (o.logo || '') + '<span style="min-width:0"><b class="w-one wfit">' + e(o.school) + '</b>' + (o.phone ? '<small>Hotline ' + e(o.phone) + '</small>' : '') + '</span></div>'; }
  function credit(){ return ''; }

  var NAME = { 'van-hoa': 'Nghỉ Ngày Văn hóa Việt Nam', 'duong-lich': 'Nghỉ Tết Dương lịch', tet: 'Nghỉ Tết Nguyên đán', 'gio-to': 'Nghỉ Giỗ Tổ Hùng Vương', '30-4': 'Nghỉ lễ 30/4 – 1/5', '2-9': 'Nghỉ lễ Quốc khánh 2/9' };
  var GR = { 'van-hoa': 'Yêu thương văn hóa Việt', 'duong-lich': 'Chúc mừng năm mới {yr}!', tet: 'Chúc mừng năm mới!', 'gio-to': 'Uống nước nhớ nguồn', '30-4': 'Kỳ nghỉ vui vẻ, an toàn!', '2-9': 'Mừng Tết Độc lập!' };
  var COL = { 'van-hoa': ['#e8604c', '#fff1c9', '#2a9d8f'], 'duong-lich': ['#e0483d', '#fff1c9', '#2a9d8f'], tet: ['#d93a2f', '#ffe9c9', '#c9871a'], 'gio-to': ['#b4452f', '#fff1c9', '#4f9a5c'], '30-4': ['#e0483d', '#fff1c9', '#2a9fcf'], '2-9': ['#d93a2f', '#fff1c9', '#2a9d8f'] };


  /* Cảnh ghép từ kho hình màu nước (img/art). Toạ độ trong khung 1240 × 880, khung thấp hơn thì bám đáy.
     bg: nền loang; a: [tên file, x, y, rộng, lật ngang] */
  var ART = {
    tet: { bg: [['#ffe6d2', 620, 420, 680, 440, .75], ['#fff1b8', 980, 200, 300, 200, .6], ['#ffd9e2', 220, 220, 300, 220, .5]], gnd: '#ffdcb8',
      a: [['T01-canh-dao-mn', -30, 40, 540], ['T02-canh-mai-mn', 760, 30, 500, 1], ['T10-den-long-mn', 488, 70, 270], ['T16-banh-chung-li-xi-mn', 10, 560, 330], ['T03-de-khan-do-mn', 890, 540, 330], ['T17-hai-be-ao-dai-mn', 330, 372, 590]] },
    'trung-thu': { bg: [['#fff0cc', 620, 420, 680, 440, .75], ['#e6dcff', 300, 240, 360, 240, .45], ['#ffe2b0', 960, 220, 320, 260, .55]], gnd: '#ffe6b8',
      a: [['Q02-trang-ram-mn', 770, 30, 450], ['Q04-canh-den-long-mn', -20, 0, 380], ['Q03-den-troi-mn', 500, 50, 220], ['Q05-tho-banh-mn', 20, 610, 310], ['Q09-dau-lan-mn', 900, 610, 320], ['Q19-hai-be-cam-den-mn', 340, 400, 560]] }
  };
  /* top, H: vị trí và chiều cao vùng tranh; cảnh 1240 × 880 thu nhỏ đều cho vừa, để chừa chỗ tên trường ở trên */
  function scene(k, top, H, o){
    var A = ART[k];
    if (!A || !window.WC) return '<div class="w-sc" style="top:' + top + 'px">' + WCS.svg(k, 1240, H, o) + '</div>';
    var C = window.WC, sc = H / 880, x0 = Math.round((1240 - 1240 * sc) / 2);
    C.seed(k.length * 7);
    var bg = A.bg.map(function(b){ return C.wash(b[1], b[2], b[3], b[4], b[0], b[5]); }).join('') +
      '<g filter="url(#wcs)"><path d="M-80 820 Q300 760 620 790 Q940 820 1320 770 L1320 870 Q620 905 -80 870 Z" fill="' + A.gnd + '" opacity=".7"/></g>';
    var h = '<svg xmlns="http://www.w3.org/2000/svg" width="1240" height="' + (top + H + 60) + '" viewBox="0 ' + (-top / sc) + ' 1240 ' + ((top + H + 60) / sc) + '" preserveAspectRatio="none" style="position:absolute;left:0;top:0"><defs>' + C.defs() + '</defs>' + bg + '</svg>';
    var im = '';
    A.a.forEach(function(x){ im += '<img src="img/art/' + x[0] + '.webp" alt="" style="position:absolute;left:' + x[1] + 'px;top:' + x[2] + 'px;width:' + x[3] + 'px;height:auto' + (x[4] ? ';transform:scaleX(-1)' : '') + '">'; });
    return '<div class="w-sc" style="top:0;height:' + (top + H) + 'px">' + h +
      '<div style="position:absolute;left:' + x0 + 'px;top:' + top + 'px;width:1240px;height:880px;transform:scale(' + sc + ');transform-origin:0 0">' + im + '</div></div>';
  }

  /* ===== Bố cục "nền trắng": 1 hình chính lớn neo góc dưới, 1–2 chi tiết nhỏ góc trên, chữ ở giữa ===== */
  function img(f, st){ return '<img src="img/art/' + f + '.webp" alt="" style="position:absolute;' + st + '">'; }
  function blobs(list){
    if (!window.WC) return '';
    var C = window.WC; C.seed(9);
    return '<svg xmlns="http://www.w3.org/2000/svg" width="1240" height="1754" style="position:absolute;left:0;top:0"><defs>' + C.defs() + '</defs>' +
      list.map(function(b){ return C.wash(b[1], b[2], b[3], b[4], b[0], b[5]); }).join('') + '</svg>';
  }
  function headC(o, top){
    return '<div class="w-b" style="left:300px;right:300px;top:' + top + 'px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center">' +
      (o.logo || '').replace('<img ', '<img style="width:112px;height:112px;object-fit:contain" ') +
      '<b class="w-one wfit" style="display:block;width:100%;font-size:34px;font-weight:700;line-height:1.15">' + e(o.school) + '</b>' +
      (o.phone ? '<small style="font-size:22px;color:#5d6f76">Hotline ' + e(o.phone) + '</small>' : '') + '</div>';
  }

  function letter(o, L){
    var t = o.n > 1 ? 'Từ ' + e(o.da) + ' ngày ' + e(o.tu) + ' đến hết ' + e(o.db) + ' ngày ' + e(o.den) : e(o.da) + ' ngày ' + e(o.tu);
    var back = String(o.back || '').replace(', ', ' ngày ');
    var P = function(x, st){ return '<p style="margin:0 0 22px;' + (st || '') + '">' + x + '</p>'; };
    var g = Object.assign({ logo: 70, ti: 300, vv: 410, body: 'left:150px;right:150px;top:500px;height:720px', sign: 'left:150px;top:1290px;width:520px', cr: 'left:150px;bottom:28px' }, L.g || {});
    /* Logo đặt ngay trên THÔNG BÁO, căn giữa theo cột tiêu đề; không đưa lên cao hơn vị trí gốc của mẫu (tránh đè tranh), thiếu chỗ thì đẩy chữ xuống */
    var ht = +((/top:\s*(\d+)px/.exec(g.head || '') || [])[1] || g.logo);
    var lh = g.lh || 146, ltop = g.ti - 24 - lh;
    if (ltop < ht) {
      var dl = Math.min(130, ht - ltop);
      g.ti += dl; g.vv += dl; ltop += dl;
      g.body = g.body.replace(/top:\s*(\d+)px/, function(_, t){ return 'top:' + (+t + dl) + 'px'; }).replace(/height:\s*(\d+)px/, function(_, h){ return 'height:' + Math.max(260, +h - dl) + 'px'; });
      if (ltop < ht) { lh = Math.max(90, lh - (ht - ltop)); ltop = g.ti - 24 - lh; }
    }
    var headPos = (g.tx || 'left:70px;right:70px') + ';top:' + ltop + 'px;height:' + lh + 'px';
    var K = L.dark ? { t: '#fff4d6', v: '#ffe2a0', b: '#fffaf0', s: '#f3dcc4' } : { t: '#2a2230', v: '#4a4050', b: '#2f2a33', s: '#6b6070' };
    return (L.bg ? '<img src="img/art/' + bgOf(L, o) + '" alt="" style="position:absolute;left:0;top:0;width:1240px;height:1754px">' : '') + blobs(L.blob || []) +
      (L.tl ? img(L.tl[0], L.tl[1]) : '') + (L.tr ? img(L.tr[0], L.tr[1]) : '') +
      (g.panel ? '<div class="w-b" style="' + g.panel + '"></div>' : '') +
      '<div class="w-b" style="' + headPos + ';display:flex;justify-content:center;align-items:flex-end;text-align:center">' +
        /* chỉ logo, to rõ; tên trường nằm trong lời thông báo và chữ ký */
        (o.logo || '').replace('<img ', '<img style="flex:none;height:' + lh + 'px;width:auto;max-width:min(100%,' + (g.lw || 430) + 'px);object-fit:contain;filter:' + (L.dark ? 'drop-shadow(0 0 2px #fff) drop-shadow(0 0 6px rgba(255,255,255,.95)) drop-shadow(0 0 18px rgba(255,255,255,.85))' : 'drop-shadow(0 0 3px rgba(255,255,255,.95)) drop-shadow(0 0 10px rgba(255,255,255,.8))') + '" ') + '</div>' +
      '<div class="w-b w-c" style="' + (g.tx ? g.tx + ';' : '') + 'top:' + g.ti + 'px;font-family:' + FT + ';font-size:84px;line-height:1.1;font-weight:600;letter-spacing:.04em;color:' + K.t + '">THÔNG BÁO</div>' +
      '<div class="w-b w-c w-one wfit" style="' + (g.tx ? g.tx + ';' : '') + 'top:' + g.vv + 'px;font-family:' + FT + ';font-size:36px;font-style:italic;font-weight:500;color:' + K.v + '">V/v: ' + e(L.vv) + '</div>' +
      '<div class="w-b wfit-h" style="' + g.body + ';font-family:' + FT + ';font-size:33px;line-height:1.5;color:' + K.b + '">' +
        P('Quý Phụ huynh kính mến,') +
        P(e(o.school) + ' xin thông báo lịch nghỉ ' + e(L.ten || o.ten || L.vv) + ' của nhà trường như sau:') +
        P('Thời gian nghỉ: <b style="color:' + L.acc + '">' + t + '</b>') +
        P('Từ ' + e(back) + ', nhà trường đón trẻ trở lại bình thường.') +
        (o.loi ? P(br(o.loi)) : P(e(L.chuc))) + '</div>' +
      (L.br ? img(L.br[0], L.br[1]) : '') +
      '<div class="w-b" style="' + g.sign + ';font-family:' + FT + ';font-size:33px;line-height:1.5;color:' + K.b + '">Thân ái,<br><b>' + e(o.school) + '</b>' +
        (o.phone ? '<div style="font-family:' + FB + ';font-size:22px;color:' + K.s + ';margin-top:10px">Hotline ' + e(o.phone) + '</div>' : '') +
        (o.addr ? '<div style="font-family:' + FB + ';font-size:22px;color:' + K.s + ';line-height:1.4">' + e(o.addr) + '</div>' : '') + '</div>';
  }
  var NEN = { bg: 'B01-nen-co-sen-ho-guom.webp', acc: '#c0392b', g: { lw: 330, logo: 150, ti: 328, vv: 446, tx: 'left:170px;right:160px', body: 'left:150px;right:140px;top:515px;height:465px', sign: 'left:640px;top:1040px;width:470px', cr: 'left:640px;top:1268px;width:400px;white-space:normal;line-height:1.35' } };
  var LAY = {

    /* Ba dịp chung nền cờ – sen – Hồ Gươm (B01, chị Hằng tạo bằng GPT): chữ trong khung, ký tên bên phải trên mặt hồ */
    '30-4': function(o){ return letter(o, Object.assign({ vv: 'Nghỉ lễ 30/4 và 1/5/' + (o.yr || ''), ten: 'Ngày Chiến thắng 30/4 và Quốc tế Lao động 1/5', chuc: 'Chúc các gia đình một kỳ nghỉ lễ thật vui cùng nhiều kỷ niệm đẹp!' }, NEN)); },
    '2-9': function(o){ return letter(o, Object.assign({ vv: 'Nghỉ lễ Quốc khánh 2/9/' + (o.yr || ''), ten: 'Quốc khánh 2/9', chuc: 'Chúc các gia đình một kỳ nghỉ lễ vui vẻ, bình an!' }, NEN)); },
    /* Thông báo nghỉ Tết: đào góc trên trái, đèn lồng nhỏ góc trên phải, hai bé áo dài lớn góc dưới phải */
    /* Thông báo dạng thư (theo mẫu chị Hằng chọn): logo giữa, THÔNG BÁO + V/v, lời thư căn trái, hình góc trên và hình chính góc dưới phải */

  };


  /* ===== Bộ nền theo dịp: mỗi nền một bản thư (L) và một bản lịch đánh dấu (C); có bản giấy trắng (-trang) ===== */
  function bgOf(L, o){ return o && o.white && !L.dark && WHITE[L.bg] ? L.bg.replace('.webp', '-trang.webp') : L.bg; }
  var WHITE = {};
  ['B01-nen-co-sen-ho-guom', 'B02-nen-tet-mai-dao', 'B03-nen-tet-mai-den', 'B04-nen-tet-o-an-quan', 'B05-nen-tet-goi-banh-chung',
   'V01-nen-vh-sen-ao-dai', 'V02-nen-vh-ban-do', 'V03-nen-vh-dam-sen', 'V04-nen-vh-lac-hong', 'V05-nen-vh-dong-ho'].forEach(function(n){ WHITE[n + '.webp'] = 1; });
  var WISH = { tet: 'Chúc các gia đình một mùa Tết đầm ấm, an khang và thật nhiều niềm vui!', 'van-hoa': 'Chúc các gia đình một ngày nghỉ đầm ấm, ý nghĩa và đáng nhớ bên con!',
    '30-4': 'Chúc các gia đình kỳ nghỉ lễ vui vẻ, an toàn và thật đáng nhớ!', '2-9': 'Chúc các gia đình kỳ nghỉ lễ vui vẻ, đầm ấm bên nhau!',
    'duong-lich': 'Chúc các gia đình năm mới bình an, đầm ấm!', 'gio-to': 'Chúc các gia đình kỳ nghỉ vui vẻ, đầm ấm bên nhau!' };
  var BASE = { 'van-hoa': function(o){ return { vv: 'Nghỉ Ngày Văn hóa Việt Nam 24/11/' + (o.yr || ''), ten: 'Ngày Văn hóa Việt Nam', chuc: 'Chúc các gia đình một ngày nghỉ đầm ấm, ý nghĩa bên con!' }; } };
  var CR = { cr: 'left:300px;right:300px;bottom:12px;text-align:center;border-radius:20px;background:rgba(255,253,248,.88);padding:4px 0' };
  function V(bg, g, c){ return { L: { bg: bg, acc: '#c0392b', g: Object.assign({}, CR, g) }, C: { bg: bg, acc: '#c0392b', cal: Object.assign({ wish: false }, CR, c) } }; }
  var VH = [
    V('V01-nen-vh-sen-ao-dai.webp', { head: 'left:560px;right:330px;top:30px', tx: 'left:230px;right:150px', ti: 250, vv: 352, body: 'left:250px;right:170px;top:435px;height:560px', sign: 'left:560px;top:1005px;width:420px' },
      { head: 'left:560px;right:330px;top:30px', inTitle: 1, cardTop: 235, card: 'left:230px;right:170px', cw: 78 }),
    V('V02-nen-vh-ban-do.webp', { head: 'left:545px;right:470px;top:40px', ls: 104, tx: 'left:550px;right:40px', ti: 420, vv: 520, body: 'left:565px;right:60px;top:600px;height:620px', sign: 'left:800px;top:1230px;width:400px' },
      { head: 'left:545px;right:470px;top:40px', ls: 104, ti: 'left:550px;right:40px', tiTop: 420, cardTop: 520, card: 'left:550px;right:40px', cw: 82, pill: 'left:600px;width:560px;top:1250px' }),
    V('V03-nen-vh-dam-sen.webp', { head: 'left:600px;right:360px;top:30px', tx: 'left:120px;right:120px', ti: 350, vv: 452, body: 'left:130px;right:130px;top:530px;height:430px', sign: 'left:560px;top:970px;width:420px' },
      { head: 'left:600px;right:360px;top:30px', ti: 'left:120px;right:120px', tiTop: 360, cardTop: 460, card: 'left:200px;right:200px', cw: 76, pill: 'left:320px;width:600px;top:1105px' }),
    V('V04-nen-vh-lac-hong.webp', { head: 'left:240px;right:240px;top:320px', row: 1, ls: 90, tx: 'left:200px;right:200px', ti: 425, vv: 520, body: 'left:240px;right:240px;top:595px;height:480px', sign: 'left:600px;top:1075px;width:420px' },
      { head: 'left:240px;right:240px;top:330px', row: 1, ls: 90, ti: 'left:200px;right:200px', tiTop: 440, cardTop: 540, card: 'left:240px;right:240px', cw: 68, pill: 'left:340px;width:560px;top:1140px' }),
    V('V05-nen-vh-dong-ho.webp', { head: 'left:590px;right:350px;top:60px', tx: 'left:220px;right:344px', ti: 500, vv: 600, body: 'left:240px;right:300px;top:680px;height:440px', sign: 'left:560px;top:1120px;width:380px' },
      { head: 'left:590px;right:350px;top:60px', inTitle: 1, cardTop: 500, card: 'left:230px;right:290px', cw: 62 }),
    V('V06-nen-vh-van-mieu.webp', { head: 'left:620px;right:340px;top:230px', tx: 'left:240px;right:60px', ti: 420, vv: 522, body: 'left:260px;right:80px;top:600px;height:500px', sign: 'left:300px;top:1110px;width:420px' },
      { head: 'left:620px;right:340px;top:230px', inTitle: 1, cardTop: 420, card: 'left:250px;right:70px', cw: 78 }),
    { L: NEN, C: NEN }
  ];
  VH.forEach(function(x, i){ x.n = ['sen áo dài', 'bản đồ', 'đầm sen', 'Lạc Hồng', 'Đông Hồ', 'Văn Miếu', 'cờ sen'][i]; });
  /* Bỏ nền Đông Hồ; xếp xen kẽ màu (đỏ – trắng – vàng – trắng – xanh – kem) để các mẫu cạnh nhau không na ná */
  VH = [0, 5, 3, 6, 2, 1].map(function(i){ return VH[i]; });

  function nghiLe(o){
    if (SETS[o.k]) return { cls: 'poster ln-po wcp', style: '', html: letter(o, Object.assign({}, (SETS[o.k][(o.v || 1) - 1] || SETS[o.k][0]).L, BASE[o.k] ? BASE[o.k](o) : {})) };
    if (LAY[o.k]) return { cls: 'poster ln-po wcp', style: '', html: LAY[o.k](o) };
    var c = COL[o.k] || COL['duong-lich'], days = o.n > 1 ? e(o.da) + '  →  ' + e(o.db) : e(o.da);
    var h = (ART[o.k] ? scene(o.k, 150, 770) : scene(o.k, 0, 900, { yr: o.yr })) + head(o) +
      '<div class="w-b w-c w-eb" style="top:952px">THÔNG BÁO</div>' +
      '<div class="w-b w-c w-ti w-one wfit" style="top:1004px;font-size:92px">' + e(NAME[o.k] || 'Thông báo nghỉ lễ') + '</div>' +
      '<div class="w-b w-card" style="left:150px;right:150px;top:1150px;height:250px;background:' + c[1] + '">' +
        '<div style="font-size:34px;font-weight:600;color:#5d6f76">' + days + '</div>' +
        '<div class="w-ti w-one wfit" style="font-size:104px;color:' + c[0] + ';max-width:900px">' + e(o.rng) + '</div></div>' +
      '<div class="w-b w-pill" style="left:230px;right:230px;top:1440px;height:86px;font-size:36px;background:' + c[2] + '"><span class="w-one wfit">Đi học trở lại: ' + e(o.back) + '</span></div>' +
      '<div class="w-b w-c w-sc2 w-one wfit" style="top:1566px;font-size:74px;color:' + c[2] + '">' + e((GR[o.k] || '').replace('{yr}', o.yr || '')) + '</div>' +
      (o.addr ? '<div class="w-b w-ft" style="top:1662px">' + e(o.addr) + '</div>' : '') + credit();
    return { cls: 'poster ln-po wcp', style: '', html: h };
  }

  function thuMoi(o){
    var h = (ART[o.k] ? scene(o.k, 140, 650) : scene(o.k, 0, 780)) + head(o) +
      '<div class="w-b w-c w-sc2" style="top:792px;font-size:146px;color:#e0483d">Thư mời</div>' +
      '<div class="w-b w-c w-ti w-one wfit" style="top:950px;font-size:42px;letter-spacing:.08em;text-transform:uppercase">' + e(o.tieu) + '</div>' +
      '<div class="w-b" style="left:150px;right:150px;top:1036px;display:flex;align-items:flex-end;font-size:32px;color:#5d6f76;white-space:nowrap">' + e(o.kg) + '<span class="w-dot"></span></div>' +
      '<div class="w-b w-c wfit-h" style="left:140px;right:140px;top:1110px;height:112px;font-size:31px;line-height:1.45">' + br(o.loi) + '</div>' +
      '<div class="w-b w-card" style="left:190px;right:190px;top:1244px;height:214px;background:#e3f5ee;gap:10px;padding:0 30px">' +
        '<div class="w-ti w-one wfit" style="font-size:46px;color:#2a9d8f;max-width:800px">' + e(o.gio) + '</div>' +
        (o.dd ? '<div class="w-one wfit" style="font-size:31px;font-weight:600;max-width:800px">' + e(o.dd) + '</div>' : '') +
        (o.ghi ? '<div class="w-one wfit" style="font-size:27px;color:#5d6f76;max-width:800px">' + e(o.ghi) + '</div>' : '') + '</div>' +
      (o.ket ? '<div class="w-b w-c w-ti w-one wfit" style="top:1490px;font-size:31px;font-style:italic;font-weight:500;color:#8a5a44">' + e(o.ket) + '</div>' : '') +
      (o.ky ? '<div class="w-b" style="right:160px;top:1560px;width:440px;text-align:center;font-size:31px;font-weight:700">' + e(o.ky) + '</div>' : '') +
      '<div class="w-b w-ft" style="top:1680px">' + e([o.addr, o.phone ? 'Hotline ' + o.phone : ''].filter(Boolean).join(' · ')) + '</div>' + credit();
    return { cls: 'poster ln-po wcp', style: '', html: h };
  }

  function fit(root){
    [].forEach.call(root.querySelectorAll('.wfit'), function(t){
      if (!t.dataset.z) t.dataset.z = parseFloat(getComputedStyle(t).fontSize); var z = +t.dataset.z; t.style.fontSize = z + 'px';
      for (var i = 0; i < 60 && t.scrollWidth > t.clientWidth + 1 && z > 14; i++) { z -= 2; t.style.fontSize = z + 'px'; }
    });
    [].forEach.call(root.querySelectorAll('.wfit-h'), function(t){
      if (!t.dataset.z) t.dataset.z = parseFloat(getComputedStyle(t).fontSize); var z = +t.dataset.z; t.style.fontSize = z + 'px';
      for (var i = 0; i < 30 && t.scrollHeight > t.clientHeight + 1 && z > 16; i++) { z -= 1; t.style.fontSize = z + 'px'; }
    });
  }

  /* ===== Bản ít chữ: lịch tháng đánh dấu ngày nghỉ (khoanh đỏ) và ngày đi học lại (vòng xanh) ===== */
  var TETC = { bg: 'B02-nen-tet-mai-dao.webp', acc: '#c0392b', cal: { top: 50, card: 'left:150px;right:190px', pill: 'left:320px;width:600px;top:1010px', cr: 'left:300px;right:300px;bottom:12px;text-align:center;border-radius:20px;background:rgba(255,253,248,.88);padding:4px 0', wish: false, ti: 'left:250px;right:260px' } };

  /* Nền Tết 2 (mai, đèn lồng góc trên trái, hai bé cầm đèn góc dưới phải): logo và tên trường đặt góc trên phải */
  var HEAD2 = 'left:760px;right:70px;top:60px';
  var TET2 = { bg: 'B03-nen-tet-mai-den.webp', acc: '#c0392b', vv: 'Nghỉ Tết Nguyên đán Đinh Mùi 2027', chuc: 'Kính chúc các gia đình năm mới an khang, hạnh phúc, các con mạnh khỏe, chăm ngoan!',
    g: { head: HEAD2, tx: 'left:260px;right:70px', ti: 285, vv: 388, body: 'left:150px;right:120px;top:480px;height:690px', sign: 'left:390px;top:1190px;width:400px', cr: 'left:300px;right:300px;bottom:12px;text-align:center;border-radius:20px;background:rgba(255,253,248,.88);padding:4px 0' } };
  var TETC2 = { bg: 'B03-nen-tet-mai-den.webp', acc: '#c0392b', cal: { top: 60, head: HEAD2, ti: 'left:330px;right:70px', tiTop: 290, cardTop: 400, card: 'left:150px;right:120px', pill: 'left:320px;width:600px;top:1100px', cr: 'left:300px;right:300px;bottom:12px;text-align:center;border-radius:20px;background:rgba(255,253,248,.88);padding:4px 0', wish: false } };
  /* Nền Tết 3 (cành mai góc trên trái, các bé chơi ô ăn quan, nồi bánh chưng): logo lệch phải, chữ giữa trang */
  var HEAD3 = 'left:520px;right:120px;top:55px';
  var TET3 = { bg: 'B04-nen-tet-o-an-quan.webp', acc: '#c0392b', vv: 'Nghỉ Tết Nguyên đán Đinh Mùi 2027', chuc: 'Kính chúc các gia đình năm mới an khang, hạnh phúc, các con mạnh khỏe, chăm ngoan!',
    g: { head: HEAD3, ti: 285, vv: 388, body: 'left:150px;right:185px;top:470px;height:560px', sign: 'left:400px;top:1060px;width:460px', cr: 'left:300px;right:300px;bottom:12px;text-align:center;border-radius:20px;background:rgba(255,253,248,.88);padding:4px 0' } };
  var TETC3 = { bg: 'B04-nen-tet-o-an-quan.webp', acc: '#c0392b', cal: { top: 55, head: HEAD3, tiTop: 285, cardTop: 385, card: 'left:200px;right:200px', pill: 'left:320px;width:600px;top:1090px', cr: 'left:300px;right:300px;bottom:12px;text-align:center;border-radius:20px;background:rgba(255,253,248,.88);padding:4px 0', wish: false } };
  /* Nền Tết 4 (cả nhà gói bánh chưng): logo góc trên phải, chữ trong khoảng trống giữa hiên nhà và cây đào */
  var HEAD4 = 'left:660px;right:70px;top:55px';
  var TET4 = { bg: 'B05-nen-tet-goi-banh-chung.webp', acc: '#c0392b', vv: 'Nghỉ Tết Nguyên đán Đinh Mùi 2027', chuc: 'Kính chúc các gia đình năm mới an khang, hạnh phúc, các con mạnh khỏe, chăm ngoan!',
    g: { head: HEAD4, ti: 300, vv: 403, body: 'left:290px;right:250px;top:485px;height:545px', sign: 'left:470px;top:1035px;width:440px', cr: 'left:300px;right:300px;bottom:12px;text-align:center;border-radius:20px;background:rgba(255,253,248,.88);padding:4px 0' } };
  var TETC4 = { bg: 'B05-nen-tet-goi-banh-chung.webp', acc: '#c0392b', cal: { top: 55, head: HEAD4, tiTop: 300, cardTop: 405, card: 'left:235px;right:235px', cw: 96, pill: 'left:330px;width:580px;top:1045px', cr: 'left:300px;right:300px;bottom:12px;text-align:center;border-radius:20px;background:rgba(255,253,248,.88);padding:4px 0', wish: false } };
  /* Nền Tết 5 (đêm giao thừa, pháo hoa) và nền Tết 6 (nền đỏ): chữ sáng; nền đêm có tấm kính mờ sau chữ */
  var CHUC = 'Kính chúc các gia đình năm mới an khang, hạnh phúc, các con mạnh khỏe, chăm ngoan!';
  var TET5 = { bg: 'B06-nen-tet-dem-phao-hoa.webp', dark: 1, acc: '#ffd45a', vv: 'Nghỉ Tết Nguyên đán Đinh Mùi 2027', chuc: CHUC,
    g: { head: 'left:240px;right:560px;top:45px', panel: 'left:235px;right:95px;top:255px;height:905px;background:rgba(14,24,70,.6);border-radius:44px', tx: 'left:235px;right:95px',
      ti: 300, vv: 403, body: 'left:280px;right:135px;top:485px;height:565px', sign: 'left:600px;top:1060px;width:440px', cr: 'left:300px;right:300px;bottom:12px;text-align:center;border-radius:20px;background:rgba(255,253,248,.88);padding:4px 0' } };
  var TETC5 = { bg: 'B06-nen-tet-dem-phao-hoa.webp', dark: 1, acc: '#c0392b', cal: { head: 'left:240px;right:560px;top:45px', ti: 'left:235px;right:95px', tiTop: 290, cardTop: 400, card: 'left:255px;right:115px', cw: 96, pill: 'left:385px;width:600px;top:1050px', cr: 'left:300px;right:300px;bottom:12px;text-align:center;border-radius:20px;background:rgba(255,253,248,.88);padding:4px 0', wish: false } };
  var TET6 = { bg: 'B07-nen-tet-do.webp', dark: 1, acc: '#ffd45a', vv: 'Nghỉ Tết Nguyên đán Đinh Mùi 2027', chuc: CHUC,
    g: { head: 'left:330px;right:330px;top:60px', tx: 'left:260px;right:200px', ti: 300, vv: 403, body: 'left:270px;right:210px;top:485px;height:600px', sign: 'left:480px;top:1110px;width:440px', cr: 'left:300px;right:300px;bottom:12px;text-align:center;border-radius:20px;background:rgba(255,253,248,.88);padding:4px 0' } };
  var TETC6 = { bg: 'B07-nen-tet-do.webp', dark: 1, acc: '#c0392b', cal: { head: 'left:330px;right:330px;top:60px', ti: 'left:260px;right:200px', tiTop: 300, cardTop: 405, card: 'left:250px;right:190px', cw: 100, pill: 'left:340px;width:600px;top:1075px', cr: 'left:300px;right:300px;bottom:12px;text-align:center;border-radius:20px;background:rgba(255,253,248,.88);padding:4px 0', wish: false } };
  /* Nền Tết 7 (cả nhà ngắm pháo hoa qua cửa kính): chữ trên tấm kính mờ ở khoảng trời bên phải */
  var TET7 = { bg: 'B08-nen-tet-phong-khach-dem.webp', dark: 1, acc: '#ffd45a', vv: 'Nghỉ Tết Nguyên đán Đinh Mùi 2027', chuc: CHUC,
    g: { head: 'left:330px;right:90px;top:55px', panel: 'left:300px;right:60px;top:35px;height:1050px;background:rgba(14,24,70,.72);border-radius:44px', tx: 'left:300px;right:60px',
      ti: 225, vv: 328, body: 'left:345px;right:100px;top:410px;height:540px', sign: 'left:660px;top:960px;width:420px', cr: 'left:300px;right:300px;bottom:12px;text-align:center;border-radius:20px;background:rgba(255,253,248,.88);padding:4px 0' } };
  var TETC7 = { bg: 'B08-nen-tet-phong-khach-dem.webp', dark: 1, acc: '#c0392b', cal: { head: 'left:330px;right:90px;top:45px', ti: 'left:300px;right:60px', tiTop: 215, cardTop: 320, card: 'left:320px;right:80px', cw: 104, pill: 'left:450px;width:600px;top:975px', cr: 'left:300px;right:300px;bottom:12px;text-align:center;border-radius:20px;background:rgba(255,253,248,.88);padding:4px 0', wish: false } };

  var TET1 = { bg: 'B02-nen-tet-mai-dao.webp', acc: '#c0392b', vv: 'Nghỉ Tết Nguyên đán Đinh Mùi 2027',
      chuc: 'Kính chúc các gia đình năm mới an khang, hạnh phúc, các con mạnh khỏe, chăm ngoan!',
      g: { logo: 50, ti: 255, vv: 358, body: 'left:150px;right:190px;top:445px;height:640px', sign: 'left:330px;top:1100px;width:600px', cr: 'left:300px;right:300px;bottom:12px;text-align:center;border-radius:20px;background:rgba(255,253,248,.88);padding:4px 0' } };
  var SETS = { 'van-hoa': VH, tet: [[TET1, TETC, 'mai đào'], [TET5, TETC5, 'đêm giao thừa'], [TET3, TETC3, 'ô ăn quan'], [TET6, TETC6, 'nền đỏ'], [TET2, TETC2, 'mai đèn lồng'], [TET7, TETC7, 'ngắm pháo hoa'], [TET4, TETC4, 'gói bánh chưng']].map(function(x){ return { L: x[0], C: x[1], n: x[2] }; }) };

  /* 30/4 và 2/9: nền chị Hằng tạo (bản đồ, Dinh Độc Lập, Lăng Bác, Cột cờ, Ga Hà Nội) + nền cờ sen; xếp xen kẽ màu */
  BASE['30-4'] = function(o){ return { vv: 'Nghỉ lễ 30/4 và 1/5/' + (o.yr || ''), ten: 'Ngày Chiến thắng 30/4 và Quốc tế Lao động 1/5', chuc: 'Chúc các gia đình một kỳ nghỉ lễ thật vui cùng nhiều kỷ niệm đẹp!' }; };
  BASE['2-9'] = function(o){ return { vv: 'Nghỉ lễ Quốc khánh 2/9/' + (o.yr || ''), ten: 'Quốc khánh 2/9', chuc: 'Chúc các gia đình một kỳ nghỉ lễ vui vẻ, bình an!' }; };
  var LE_BD = V('Q01-nen-le-ban-do-cam.webp', { head: 'left:600px;right:360px;top:60px', tx: 'left:520px;right:40px', ti: 360, vv: 460, body: 'left:540px;right:50px;top:540px;height:520px', sign: 'left:560px;top:1070px;width:360px' },
      { head: 'left:600px;right:360px;top:60px', inTitle: 1, cardTop: 340, card: 'left:520px;right:40px', cw: 82, wcw: 84, weeks: 0 });
  var LE_DL = V('Q02-nen-30-4-dinh-doc-lap.webp', { head: 'left:640px;right:340px;top:50px', tx: 'left:460px;right:40px', ti: 400, vv: 500, body: 'left:480px;right:60px;top:580px;height:440px', sign: 'left:620px;top:1030px;width:400px' },
      { head: 'left:640px;right:340px;top:50px', inTitle: 1, cardTop: 380, card: 'left:470px;right:50px', cw: 88, wcw: 88 });
  var LE_LB = V('Q03-nen-2-9-lang-bac.webp', { head: 'left:600px;right:370px;top:40px', tx: 'left:200px;right:80px', ti: 300, vv: 400, body: 'left:200px;right:280px;top:480px;height:560px', sign: 'left:640px;top:1045px;width:340px' },
      { head: 'left:600px;right:370px;top:40px', inTitle: 1, cardTop: 320, card: 'left:200px;right:280px', cw: 84, wcw: 96 });
  var LE_CC = V('Q04-nen-le-cot-co.webp', { head: 'left:700px;right:80px;top:290px', tx: 'left:650px;right:50px', ti: 460, vv: 560, body: 'left:100px;right:300px;top:800px;height:385px', sign: 'left:320px;top:1190px;width:420px' },
      { head: 'left:700px;right:80px;top:290px', ti: 'left:650px;right:50px', tiTop: 460, cardTop: 800, card: 'left:100px;right:300px', weeks: 1, wcw: 92 });
  var LE_GA = V('Q05-nen-le-ga-ha-noi.webp', { head: 'left:380px;right:130px;top:420px', row: 1, ls: 90, tx: 'left:360px;right:110px', ti: 525, vv: 625, body: 'left:380px;right:130px;top:705px;height:400px', sign: 'left:640px;top:1105px;width:400px' },
      { head: 'left:380px;right:130px;top:420px', row: 1, ls: 90, inTitle: 1, cardTop: 525, card: 'left:380px;right:130px', weeks: 1, wcw: 92 });
  var LE_RBT = V('Q07-nen-le-ruong-bac-thang.webp', { head: 'left:540px;right:450px;top:40px', panel: 'left:180px;right:60px;top:255px;height:885px;background:rgba(255,255,255,.72);border-radius:44px', tx: 'left:180px;right:60px', ti: 290, vv: 393, body: 'left:230px;right:100px;top:475px;height:520px', sign: 'left:620px;top:1010px;width:420px' },
      { head: 'left:540px;right:450px;top:40px', inTitle: 1, cardTop: 290, card: 'left:220px;right:100px', weeks: 1, wcw: 96 });
  SETS['30-4'] = [[LE_DL, 'Dinh Độc Lập'], [LE_CC, 'Cột cờ'], [LE_RBT, 'ruộng bậc thang'], [LE_BD, 'bản đồ'], [LE_GA, 'Ga Hà Nội'], [{ L: NEN, C: NEN }, 'cờ sen']].map(function(x){ return Object.assign({ n: x[1] }, x[0]); });
  var LE_BDI = V('Q06-nen-2-9-ba-dinh.webp', { head: 'left:680px;right:300px;top:40px', tx: 'left:300px;right:60px', ti: 330, vv: 432, body: 'left:370px;right:70px;top:515px;height:470px', sign: 'left:700px;top:990px;width:400px' },
      { head: 'left:680px;right:300px;top:40px', inTitle: 1, cardTop: 330, card: 'left:320px;right:70px', weeks: 1, wcw: 96 });
  SETS['2-9'] = [[LE_LB, 'Lăng Bác'], [LE_BDI, 'Ba Đình 1945'], [LE_BD, 'bản đồ'], [LE_CC, 'Cột cờ'], [LE_GA, 'Ga Hà Nội'], [LE_RBT, 'ruộng bậc thang'], [{ L: NEN, C: NEN }, 'cờ sen']].map(function(x){ return Object.assign({ n: x[1] }, x[0]); });
  /* Tết Dương lịch: dùng lại 2 nền pháo hoa của Tết, lịch dạng tuần cho gọn */
  BASE['duong-lich'] = function(o){ return { vv: 'Nghỉ Tết Dương lịch ' + (o.yr || ''), ten: 'Tết Dương lịch ' + (o.yr || ''), chuc: 'Chúc các gia đình năm mới bình an, hạnh phúc, các con mạnh khỏe, chăm ngoan!' }; };
  function wk(C){ return Object.assign({}, C, { cal: Object.assign({}, C.cal, { weeks: 1, wcw: 100 }) }); }
  SETS['duong-lich'] = [{ L: TET5, C: wk(TETC5), n: 'đêm pháo hoa' }, { L: TET7, C: wk(TETC7), n: 'ngắm pháo hoa' }];
  /* Giỗ Tổ Hùng Vương: dùng lại các nền Văn hóa hợp dịp (Lạc Hồng, đầm sen, sen áo dài, bản đồ) */
  BASE['gio-to'] = function(o){ return { vv: 'Nghỉ Giỗ Tổ Hùng Vương (10/3 âm lịch)', ten: 'Giỗ Tổ Hùng Vương', chuc: 'Chúc các gia đình kỳ nghỉ vui vẻ, đầm ấm bên nhau!' }; };
  SETS['gio-to'] = ['Lạc Hồng', 'đầm sen', 'sen áo dài', 'bản đồ'].map(function(n){ var x = VH.filter(function(v){ return v.n === n; })[0]; return { L: x.L, C: x.C, n: n }; });

  /* ===== Xếp nền theo dịp: mỗi nền dùng cho mọi dịp hợp; thứ tự xen kẽ màu để mẫu cạnh nhau không na ná ===== */
  BASE.tet = function(o){ return { vv: 'Nghỉ Tết Nguyên đán Đinh Mùi ' + (o.yr || ''), ten: 'Tết Nguyên đán Đinh Mùi ' + (o.yr || ''), chuc: CHUC }; };
  var LE_SG = V('Q08-nen-le-sai-gon.webp', { head: 'left:620px;right:340px;top:40px', tx: 'left:200px;right:60px', ti: 300, vv: 400, body: 'left:230px;right:80px;top:480px;height:490px', sign: 'left:760px;top:990px;width:400px' },
      { head: 'left:620px;right:340px;top:40px', inTitle: 1, cardTop: 300, card: 'left:220px;right:100px', weeks: 1, wcw: 96 });
  var LE_DN = V('Q09-nen-le-da-nang-hoi-an.webp', { head: 'left:440px;right:440px;top:150px', tx: 'left:280px;right:220px', ti: 350, vv: 452, body: 'left:300px;right:250px;top:535px;height:400px', sign: 'left:620px;top:950px;width:400px' },
      { head: 'left:440px;right:440px;top:150px', inTitle: 1, cardTop: 345, card: 'left:290px;right:240px', weeks: 1, wcw: 90 });
  var LE_HG = V('Q10-nen-le-ho-guom.webp', { logo: 40, ti: 215, vv: 315, body: 'left:150px;right:150px;top:390px;height:450px', sign: 'left:660px;top:845px;width:420px' },
      { inTitle: 1, top: 50, cardTop: 235, card: 'left:180px;right:180px', weeks: 1, wcw: 100 });
  var LE_OP = V('Q11-nen-le-ocean-park-2.webp', { head: 'left:200px;right:200px;top:35px', row: 1, ls: 84, ti: 140, vv: 240, body: 'left:120px;right:120px;top:310px;height:425px', sign: 'left:520px;top:745px;width:420px' },
      { inTitle: 1, top: 35, cardTop: 210, card: 'left:180px;right:180px', weeks: 1, wcw: 96 });
  var LE_EP = V('Q12-nen-le-ecopark.webp', { head: 'left:200px;right:200px;top:30px', row: 1, ls: 84, ti: 132, vv: 232, body: 'left:120px;right:120px;top:300px;height:365px', sign: 'left:480px;top:678px;width:420px' },
      { inTitle: 1, top: 30, cardTop: 200, card: 'left:260px;right:120px', weeks: 1, wcw: 92 });
  var LE_DLH = V('Q13-nen-le-du-lich-hong.webp', { logo: 60, ti: 265, vv: 367, body: 'left:280px;right:150px;top:450px;height:520px', sign: 'left:640px;top:975px;width:420px' },
      { inTitle: 1, top: 60, cardTop: 265, card: 'left:280px;right:150px', weeks: 1, wcw: 92 });
  var LE_SGP = V('Q14-nen-le-sai-gon-phao-hoa.webp', { head: 'left:440px;right:440px;top:45px', ti: 245, vv: 345, body: 'left:170px;right:170px;top:425px;height:440px', sign: 'left:640px;top:868px;width:400px' },
      { head: 'left:440px;right:440px;top:50px', inTitle: 1, cardTop: 250, card: 'left:200px;right:200px', weeks: 1, wcw: 96 });
  var LE_SB = V('Q15-nen-le-san-bay.webp', { head: 'left:560px;right:60px;top:150px', row: 1, ls: 84, panel: 'left:150px;right:70px;top:255px;height:690px;background:rgba(255,255,255,.78);border-radius:44px', tx: 'left:150px;right:70px', ti: 285, vv: 385, body: 'left:190px;right:110px;top:465px;height:380px', sign: 'left:620px;top:848px;width:400px' },
      { head: 'left:560px;right:60px;top:150px', row: 1, ls: 84, inTitle: 1, cardTop: 265, card: 'left:180px;right:90px', weeks: 1, wcw: 96 });
  var BG = {}, vh = function(n){ return VH.filter(function(v){ return v.n === n; })[0]; };
  [['sen áo dài', vh('sen áo dài')], ['Văn Miếu', vh('Văn Miếu')], ['Lạc Hồng', vh('Lạc Hồng')], ['đầm sen', vh('đầm sen')], ['bản đồ làng quê', vh('bản đồ')],
   ['cờ sen', { L: NEN, C: NEN }], ['bản đồ', LE_BD], ['Dinh Độc Lập', LE_DL], ['Lăng Bác', LE_LB], ['Ba Đình 1945', LE_BDI], ['Cột cờ', LE_CC], ['Ga Hà Nội', LE_GA],
   ['ruộng bậc thang', LE_RBT], ['Sài Gòn', LE_SG], ['Đà Nẵng – Hội An', LE_DN], ['Hồ Gươm', LE_HG], ['Ocean Park 2', LE_OP], ['Ecopark', LE_EP], ['du lịch', LE_DLH], ['Sài Gòn pháo hoa', LE_SGP], ['sân bay', LE_SB],
   ['mai đào', { L: TET1, C: TETC }], ['đêm giao thừa', { L: TET5, C: TETC5 }], ['ô ăn quan', { L: TET3, C: TETC3 }], ['nền đỏ', { L: TET6, C: TETC6 }],
   ['mai đèn lồng', { L: TET2, C: TETC2 }], ['ngắm pháo hoa', { L: TET7, C: TETC7 }], ['gói bánh chưng', { L: TET4, C: TETC4 }]
  ].forEach(function(x){ BG[x[0]] = x[1]; });
  var ORDER = {
    'van-hoa': ['sen áo dài', 'Văn Miếu', 'Lạc Hồng', 'Hồ Gươm', 'ruộng bậc thang', 'cờ sen', 'đầm sen', 'Đà Nẵng – Hội An', 'bản đồ', 'Ocean Park 2', 'bản đồ làng quê', 'Cột cờ', 'Ecopark'],
    'duong-lich': ['Sài Gòn pháo hoa', 'đêm giao thừa', 'du lịch', 'ngắm pháo hoa', 'sân bay', 'Ocean Park 2', 'Hồ Gươm', 'Ecopark', 'Sài Gòn', 'Đà Nẵng – Hội An'],
    tet: ['mai đào', 'đêm giao thừa', 'ô ăn quan', 'Sài Gòn', 'nền đỏ', 'Ocean Park 2', 'mai đèn lồng', 'ngắm pháo hoa', 'Sài Gòn pháo hoa', 'Ecopark', 'gói bánh chưng'],
    'gio-to': ['Lạc Hồng', 'cờ sen', 'đầm sen', 'ruộng bậc thang', 'Ocean Park 2', 'sen áo dài', 'Văn Miếu', 'bản đồ làng quê', 'Ecopark'],
    '30-4': ['Dinh Độc Lập', 'Sài Gòn', 'du lịch', 'bản đồ', 'Hồ Gươm', 'Cột cờ', 'ruộng bậc thang', 'cờ sen', 'sân bay', 'Ga Hà Nội', 'Sài Gòn pháo hoa', 'Ecopark', 'Đà Nẵng – Hội An', 'bản đồ làng quê', 'Ocean Park 2'],
    '2-9': ['Lăng Bác', 'Ba Đình 1945', 'Hồ Gươm', 'bản đồ', 'Cột cờ', 'Sài Gòn', 'du lịch', 'ruộng bậc thang', 'cờ sen', 'sân bay', 'Ga Hà Nội', 'Sài Gòn pháo hoa', 'Ecopark', 'Đà Nẵng – Hội An', 'bản đồ làng quê', 'Ocean Park 2']
  };
  function wk(C){ return Object.assign({}, C, { cal: Object.assign({}, C.cal, { weeks: 1, wcw: (C.cal && C.cal.wcw) || 100 }) }); }
  Object.keys(ORDER).forEach(function(k){
    SETS[k] = ORDER[k].map(function(n){ var b = BG[n]; return { L: b.L, C: k === 'duong-lich' && b.C && b.C.cal && !b.C.cal.weeks ? wk(b.C) : b.C, n: n }; });
  });
  var TT = { tet: 'Lịch nghỉ Tết Nguyên đán', 'van-hoa': 'Lịch nghỉ Ngày Văn hóa Việt Nam', '30-4': 'Lịch nghỉ lễ 30/4 – 1/5', '2-9': 'Lịch nghỉ lễ Quốc khánh 2/9', 'duong-lich': 'Lịch nghỉ Tết Dương lịch', 'gio-to': 'Lịch nghỉ Giỗ Tổ Hùng Vương' };
  function same(x, y){ return x.getFullYear() === y.getFullYear() && x.getMonth() === y.getMonth() && x.getDate() === y.getDate(); }
  function month(y, m, a, b, r, cw, acc){
    var first = new Date(y, m, 1), off = (first.getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate(), rows = Math.ceil((off + days) / 7);
    var ch = Math.round(cw * .9), fs = Math.round(cw * .4);
    var h = '<div style="font-family:' + FT + ';font-weight:700;font-size:' + Math.round(cw * .62) + 'px;color:#2a2230;margin-bottom:10px">Tháng ' + (m + 1) + '/' + y + '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(7,' + cw + 'px);font-size:' + Math.round(cw * .3) + 'px;font-weight:700;color:#6b6070;text-align:center;margin-bottom:6px">' +
      ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(function(d, i){ return '<span' + (i === 6 ? ' style="color:' + acc + '"' : '') + '>' + d + '</span>'; }).join('') + '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(7,' + cw + 'px);grid-auto-rows:' + ch + 'px;text-align:center;font-size:' + fs + 'px;font-weight:600;color:#2f2a33">';
    for (var i = 0; i < rows * 7; i++) {
      var dn = i - off + 1;
      if (dn < 1 || dn > days) { h += '<span></span>'; continue; }
      var d = new Date(y, m, dn), isOff = d >= a && d <= b, isBack = same(d, r), sun = i % 7 === 6;
      var dot = isOff ? 'background:' + acc + ';color:#fff' : isBack ? 'box-shadow:inset 0 0 0 4px #2a9d8f;color:#2a9d8f' : sun ? 'color:' + acc : '';
      h += '<span style="display:flex;align-items:center;justify-content:center"><b style="display:flex;align-items:center;justify-content:center;width:' + Math.round(ch * .82) + 'px;height:' + Math.round(ch * .82) + 'px;border-radius:50%;font-weight:' + (isOff || isBack ? 800 : 600) + ';' + dot + '">' + dn + '</b></span>';
    }
    return h + '</div>';
  }

  /* Lịch dạng tuần: chỉ các tuần có ngày nghỉ và ngày đi học lại (gọn, dùng khi nghỉ vắt 2 tháng hoặc chỗ hẹp) */
  function weeks(a, b, r, cw, acc){
    var s0 = new Date(a); s0.setDate(s0.getDate() - (s0.getDay() + 6) % 7);
    var e0 = new Date(r); e0.setDate(e0.getDate() + 6 - (e0.getDay() + 6) % 7);
    var ch = Math.round(cw * .9), fs = Math.round(cw * .4), m1 = a.getMonth(), m2 = r.getMonth();
    var h = '<div style="font-family:' + FT + ';font-weight:700;font-size:' + Math.round(cw * .58) + 'px;color:#2a2230;margin-bottom:10px">Tháng ' + (m1 + 1) + (m2 !== m1 ? ' – ' + (m2 + 1) : '') + '/' + r.getFullYear() + '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(7,' + cw + 'px);font-size:' + Math.round(cw * .3) + 'px;font-weight:700;color:#6b6070;text-align:center;margin-bottom:6px">' +
      ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(function(d, i){ return '<span' + (i === 6 ? ' style="color:' + acc + '"' : '') + '>' + d + '</span>'; }).join('') + '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(7,' + cw + 'px);grid-auto-rows:' + ch + 'px;text-align:center;font-size:' + fs + 'px;font-weight:600;color:#2f2a33">';
    for (var d = new Date(s0), i = 0; d <= e0; d.setDate(d.getDate() + 1), i++) {
      var isOff = d >= a && d <= b, isBack = same(d, r), sun = i % 7 === 6, lab = d.getDate() === 1 ? '1/' + (d.getMonth() + 1) : d.getDate();
      var dot = isOff ? 'background:' + acc + ';color:#fff' : isBack ? 'box-shadow:inset 0 0 0 4px #2a9d8f;color:#2a9d8f' : sun ? 'color:' + acc : '';
      h += '<span style="display:flex;align-items:center;justify-content:center"><b style="display:flex;align-items:center;justify-content:center;width:' + Math.round(ch * .86) + 'px;height:' + Math.round(ch * .86) + 'px;border-radius:50%;font-size:' + (d.getDate() === 1 ? Math.round(fs * .72) : fs) + 'px;font-weight:' + (isOff || isBack ? 800 : 600) + ';' + dot + '">' + lab + '</b></span>';
    }
    return h + '</div>';
  }
  function lich(o){
    var k = o.k, L = SETS[k] ? (SETS[k][(o.v || 1) - 1] || SETS[k][0]).C : (/^(30-4|2-9)$/.test(k) ? NEN : { blob: [['#e3f5ee', 180, 160, 320, 220, .55], ['#fff2c4', 1040, 1560, 380, 260, .55]], acc: '#c0392b' });
    var a = o.a, b = o.b, r = o.r, two = a.getMonth() !== b.getMonth() || a.getFullYear() !== b.getFullYear();
    var nen = L === NEN, acc = L.acc, rows = Math.ceil((((new Date(a.getFullYear(), a.getMonth(), 1).getDay() + 6) % 7) + new Date(a.getFullYear(), a.getMonth() + 1, 0).getDate()) / 7);
    var wv = two || (L.cal && L.cal.weeks);
    var cw = wv ? ((L.cal && L.cal.wcw) || 92) : (L.cal && L.cal.cw) ? L.cal.cw : nen ? (rows > 5 ? 70 : 80) : 108;
    var cal = '<div style="display:flex;justify-content:center"><div>' + (wv ? weeks(a, b, r, cw, acc) : month(a.getFullYear(), a.getMonth(), a, b, r, cw, acc)) + '</div></div>';
    var leg = '<div style="display:flex;gap:34px;justify-content:center;margin-top:18px;font-size:24px;color:#4a4050;font-weight:600">' +
      '<span><i style="display:inline-block;width:22px;height:22px;border-radius:50%;background:' + acc + ';vertical-align:-3px;margin-right:8px"></i>Nghỉ ' + o.n + ' ngày</span>' +
      '<span><i style="display:inline-block;width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 4px #2a9d8f;vertical-align:-3px;margin-right:8px"></i>Đi học trở lại</span></div>';
    var G = Object.assign(nen ? { top: 150, card: 'left:130px;right:120px', pill: 'left:560px;width:560px;top:1035px', cr: 'left:640px;top:1130px;width:420px;white-space:normal;line-height:1.35', wish: false } : { top: 70, card: 'left:150px;right:150px', pill: 'left:120px;width:600px;top:1180px', cr: 'left:130px;bottom:28px', wish: true }, L.cal || {}), top = G.top;
    /* Logo ngay trên tiêu đề, căn giữa cột tiêu đề, không cao hơn vị trí gốc; tên trường ghi trong khung lịch */
    G.cardTop = G.cardTop || top + 290; if (!G.inTitle) G.tiTop = G.tiTop || top + 180;
    var ht = +((/top:\s*(\d+)px/.exec(G.head || '') || [])[1] || top);
    var lh = G.lh || 140, at = G.inTitle ? G.cardTop : G.tiTop, ltop = at - 24 - lh;
    if (ltop < ht) {
      var dl = Math.min(110, ht - ltop); G.cardTop += dl; if (!G.inTitle) G.tiTop += dl; ltop += dl;
      if (ltop < ht) { lh = Math.max(84, lh - (ht - ltop)); ltop = at + dl - 24 - lh; }
    }
    var headPos = (G.inTitle ? G.card : (G.ti || 'left:70px;right:70px')) + ';top:' + ltop + 'px;height:' + lh + 'px';
    var ten = '<div class="w-one wfit" style="margin-top:12px;text-align:center;font-size:27px;font-weight:700;color:#2a2230">' + e(o.school) + '</div>';
    var wish = G.wish ? '' : '<div style="margin-top:16px;text-align:center;font-family:' + FT + ';font-style:italic;font-weight:500;font-size:' + (cw < 80 ? 25 : 28) + 'px;line-height:1.35;color:#8a3a2a">' + e(WISH[k] || WISH['2-9']) + '</div>';
    return (L.bg ? '<img src="img/art/' + bgOf(L, o) + '" alt="" style="position:absolute;left:0;top:0;width:1240px;height:1754px">' : '') + blobs(L.blob || []) +
      (L.tl ? img(L.tl[0], L.tl[1]) : '') + (L.tr ? img(L.tr[0], L.tr[1]) : '') +
      '<div class="w-b" style="' + headPos + ';display:flex;justify-content:center;align-items:flex-end;text-align:center">' +
        (o.logo || '').replace('<img ', '<img style="flex:none;height:' + lh + 'px;width:auto;max-width:min(100%,' + (G.lw || 430) + 'px);object-fit:contain;filter:' + (L.dark ? 'drop-shadow(0 0 2px #fff) drop-shadow(0 0 6px rgba(255,255,255,.95)) drop-shadow(0 0 18px rgba(255,255,255,.85))' : 'drop-shadow(0 0 3px rgba(255,255,255,.95)) drop-shadow(0 0 10px rgba(255,255,255,.8))') + '" ') + '</div>' +
      (G.inTitle ? '' : '<div class="w-b w-c w-one wfit" style="' + (G.ti ? G.ti + ';' : '') + 'top:' + G.tiTop + 'px;font-family:' + FT + ';font-size:68px;font-weight:700;color:' + (L.dark ? '#fff4d6;text-shadow:0 2px 12px rgba(0,0,0,.55)' : '#2a2230') + '">' + e(TT[k] || 'Lịch nghỉ lễ') + '</div>') +
      (L.br ? img(L.br[0], L.br[1]) : '') +
      '<div class="w-b" style="' + G.card + ';top:' + G.cardTop + 'px;display:flex;flex-direction:column;align-items:center;gap:18px">' +
        '<div style="align-self:stretch;background:rgba(255,255,255,.94);border-radius:36px;box-shadow:0 6px 24px rgba(60,40,30,.12);padding:26px 20px 24px">' +
          (G.inTitle ? '<div class="w-one wfit" style="text-align:center;font-family:' + FT + ';font-size:46px;font-weight:700;color:#2a2230;margin-bottom:6px">' + e(TT[k] || 'Lịch nghỉ lễ') + '</div>' : '') + cal + leg + wish + ten + '</div>' +
        '<div class="w-pill" style="flex:none;width:' + (G.pw || 560) + 'px;max-width:100%;height:76px;font-size:30px;background:#2a9d8f"><div class="w-one wfit" style="width:100%;text-align:center;padding:0 24px;box-sizing:border-box">Đi học lại: ' + e(o.back) + '</div></div></div>' +
      (!G.wish ? '' : '<div class="w-b w-sc2" style="left:130px;top:1310px;font-size:84px;line-height:1.1;color:#c9871a;white-space:nowrap">' + (k === 'tet' ? 'Chúc mừng<br>năm mới!' : 'Kỳ nghỉ<br>vui vẻ!') + '</div>');
  }
  window.WCP = { nghiLe: nghiLe, thuMoi: thuMoi, lich: function(o){ return { cls: 'poster ln-po wcp', style: '', html: lich(o) }; }, fit: fit, list: function(k){ return SETS[k] ? SETS[k].map(function(x){ return x.n; }) : null; } };
})();
