(function () {
  var toggle = document.getElementById('theme-toggle');
  var root = document.documentElement;

  toggle.addEventListener('click', function () {
    var isDark = root.getAttribute('data-theme') === 'dark';
    if (isDark) {
      root.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    } else {
      root.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
  });
})();

(function () {
  var hero = document.querySelector('.hero');
  var spacer = document.querySelector('.hero-spacer');
  var heroInner = document.querySelector('.hero-inner');
  if (!hero || !spacer || !heroInner) return;

  var maxHeight = 0;
  var ticking = false;

  function computeMaxHeight() {
    maxHeight = window.innerHeight * 0.6;
    // The spacer reserves the full scroll distance the shrink animation
    // consumes; it stays constant so scrolling and shrinking don't compound.
    spacer.style.height = maxHeight + 'px';
  }

  function update() {
    var y = window.scrollY || window.pageYOffset;
    var progress = maxHeight > 0 ? Math.min(Math.max(y / maxHeight, 0), 1) : 0;
    var height = maxHeight * (1 - progress);
    hero.style.height = height + 'px';
    // Scale the name, subtitle, gaps, and icons down in sync with the
    // shrinking photo, instead of just clipping them as the box shrinks.
    heroInner.style.transform = 'scale(' + (1 - progress) + ')';
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }

  computeMaxHeight();
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () {
    computeMaxHeight();
    update();
  });
})();
