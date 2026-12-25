document.querySelectorAll('[data-copy]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var msg = document.getElementById(btn.id + '-msg');
    var text = btn.getAttribute('data-copy');
    var isLink = /^https?:/.test(text);
    var shown = btn.getAttribute('data-show') || '0949 260 488';
    var say = function (t) { if (msg) msg.textContent = t; };
    var ok = isLink ? 'Đã chép link: ' + text + '. Dán vào Zalo hoặc Facebook để gửi.' : 'Đã chép số ' + shown + '. Mở Zalo và dán vào ô tìm kiếm.';
    var fail = isLink ? 'Link: ' + text : 'Số Zalo: ' + shown;
    try {
      navigator.clipboard.writeText(text).then(function () { say(ok); }).catch(function () { say(fail); });
    } catch (e) { say(fail); }
  });
});
