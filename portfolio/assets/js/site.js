/* site.js: mobile nav toggle and publication filters. No dependencies. */
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Publication topic filter (publications.html)
  var buttons = document.querySelectorAll('.filter-btn');
  if (!buttons.length) return;
  var pubs = document.querySelectorAll('.pub[data-topic]');
  var groups = document.querySelectorAll('.pub-group');
  var count = document.getElementById('pub-count');

  function apply(topic) {
    var shown = 0;
    pubs.forEach(function (p) {
      var match = topic === 'all' || p.getAttribute('data-topic').split(' ').indexOf(topic) !== -1;
      p.hidden = !match;
      if (match) shown++;
    });
    groups.forEach(function (g) {
      g.hidden = !g.querySelector('.pub[data-topic]:not([hidden])');
    });
    if (count) count.textContent = shown + (shown === 1 ? ' paper' : ' papers');
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      buttons.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      apply(b.getAttribute('data-filter'));
    });
  });
  apply('all');
})();
