(function () {
  function closeMenus() {
    document.querySelectorAll('header details').forEach(function (d) { d.open = false; });
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest('header details')) closeMenus();
  });
  document.querySelectorAll('header details a').forEach(function (a) {
    a.addEventListener('click', closeMenus);
  });
  var lastY = window.scrollY;
  window.addEventListener('scroll', function () {
    if (Math.abs(window.scrollY - lastY) > 8) {
      closeMenus();
      lastY = window.scrollY;
    }
  }, { passive: true });
})();
