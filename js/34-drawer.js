/* زرار ☰ + قائمة جانبية لكل أقسام النظام */
(function () {
  'use strict';
  var root = document.documentElement;
  try { // مرة واحدة: تفعيل المظهر الداكن للمستخدمين الحاليين
    if (!localStorage.getItem('gms.theme.v2')) {
      localStorage.setItem('gms.theme', 'dark');
      localStorage.setItem('gms.theme.v2', '1');
      root.setAttribute('data-theme', 'dark');
    }
  } catch (e) {}

  function init() {
    var bar = document.getElementById('tabs-bar');
    var top = document.querySelector('.topbar');
    if (!bar || !top || document.getElementById('menu-btn')) return;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'menu-btn';
    btn.className = 'icon-btn';
    btn.setAttribute('aria-label', 'الأقسام');
    btn.setAttribute('aria-controls', 'tabs-bar');
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
    top.insertBefore(btn, top.firstChild);

    var back = document.createElement('div');
    back.id = 'drawer-backdrop';
    bar.parentNode.insertBefore(back, bar);

    function set(open) {
      root.classList.toggle('drawer-open', open);
      btn.setAttribute('aria-expanded', String(open));
    }
    set(false);
    btn.addEventListener('click', function () { set(!root.classList.contains('drawer-open')); });
    back.addEventListener('click', function () { set(false); });
    // الراوتر بيستبدل أزرار التبويبات، فلازم نسمع على الشريط نفسه
    bar.addEventListener('click', function (e) { if (e.target.closest('[data-tab]')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    window.addEventListener('hashchange', function () { set(false); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
