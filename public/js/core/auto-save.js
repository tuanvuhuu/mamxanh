/* Tự động lưu & khôi phục dữ liệu nhập liệu theo từng trang vào localStorage */
(function(){
  var PAGE = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') || 'index';
  if (PAGE === 'bang-tinh-luong' || PAGE === 'thanh-toan') return;
  var KEY = 'rmonos-autosave:' + PAGE;

  function skip(el){
    if (!el || el.type === 'file' || el.type === 'password' || el.type === 'hidden') return true;
    if (el.closest('#bl-app, #hp-app, #mau-profile, #payform, .gate, .gt-card')) return true;
    return false;
  }

  function load(){
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; }
    catch(e){ return {}; }
  }
  function save(d){
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch(e){}
  }

  function keyOf(el, idx){
    if (el.id) return 'id:' + el.id;
    if (el.name && el.type === 'radio') return 'radio:' + el.name;
    if (el.name) return 'name:' + el.name + ':' + idx;
    return 'idx:' + el.tagName + ':' + idx;
  }

  function collect(){
    var d = {};
    var els = document.querySelectorAll('input, select, textarea');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (skip(el)) continue;
      var k = keyOf(el, i);
      if (el.type === 'checkbox') d[k] = !!el.checked;
      else if (el.type === 'radio') { if (el.checked) d[k] = el.value; }
      else d[k] = el.value;
    }
    var eds = document.querySelectorAll('[contenteditable="true"], [contenteditable=""]');
    for (var j = 0; j < eds.length; j++) {
      var ed = eds[j];
      if (skip(ed)) continue;
      d['ce:' + (ed.id || ed.className || j)] = ed.innerHTML;
    }
    save(d);
  }

  function restore(){
    var d = load();
    if (!d || !Object.keys(d).length) return;
    var els = document.querySelectorAll('input, select, textarea');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (skip(el)) continue;
      var k = keyOf(el, i);
      if (!(k in d)) continue;
      if (el.type === 'checkbox') {
        if (el.checked !== !!d[k]) {
          el.checked = !!d[k];
          el.dispatchEvent(new Event('change', { bubbles: true }));
        }
      } else if (el.type === 'radio') {
        if (el.value === d[k] && !el.checked) {
          el.checked = true;
          el.dispatchEvent(new Event('change', { bubbles: true }));
        }
      } else if (el.value !== d[k]) {
        el.value = d[k];
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
    var eds = document.querySelectorAll('[contenteditable="true"], [contenteditable=""]');
    for (var j = 0; j < eds.length; j++) {
      var ed = eds[j];
      if (skip(ed)) continue;
      var ek = 'ce:' + (ed.id || ed.className || j);
      if (ek in d && d[ek]) ed.innerHTML = d[ek];
    }
  }

  var timer = null;
  function scheduleSave(){
    clearTimeout(timer);
    timer = setTimeout(collect, 180);
  }

  function init(){
    setTimeout(restore, 120);
    document.addEventListener('input', function(e){ if (!skip(e.target)) scheduleSave(); }, true);
    document.addEventListener('change', function(e){ if (!skip(e.target)) scheduleSave(); }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
