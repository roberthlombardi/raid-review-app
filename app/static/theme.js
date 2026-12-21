// Light / dark theme. Loaded in <head> before the page draws, so there is no flash.
// The choice is kept in localStorage ('rr-theme'); with none, the page follows Windows' app mode.
(function () {
  var KEY = 'rr-theme';
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  var saved = function () { var t = localStorage.getItem(KEY); return t === 'dark' || t === 'light' ? t : null; };
  var apply = function () { document.documentElement.setAttribute('data-bs-theme', saved() || (media.matches ? 'dark' : 'light')); };
  apply();
  media.addEventListener('change', apply);
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.js-theme-toggle')) return;
    var next = document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem(KEY, next);
    apply();
  });
})();
