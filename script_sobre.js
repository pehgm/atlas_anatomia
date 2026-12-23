(function () {
  var people = document.querySelectorAll('.person');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('js');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.2 });
  people.forEach(function (p) { io.observe(p); });
})();

(function () {
  var exploreBtn = document.getElementById('exploreBtn');
  var exploreDialog = document.getElementById('exploreDialog');
  var exploreClose = document.getElementById('exploreClose');
  if (!exploreBtn || !exploreDialog) return;

  exploreBtn.addEventListener('click', function () {
    exploreDialog.showModal();
  });

  if (exploreClose) {
    exploreClose.addEventListener('click', function () {
      exploreDialog.close();
    });
  }

  // Fallback de light-dismiss para navegadores sem suporte a closedby="any"
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    exploreDialog.addEventListener('click', function (event) {
      if (event.target !== exploreDialog) return;
      var rect = exploreDialog.getBoundingClientRect();
      var inside = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );
      if (!inside) exploreDialog.close();
    });
  }
})();