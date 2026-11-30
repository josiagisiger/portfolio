// Shared behaviour for every page: small interactions and motion.
// Everything here is an enhancement; the pages work and read fine without it.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var de = document.documentElement.lang === 'de';
  var all = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  // Age from date of birth
  all('[data-born]').forEach(function (el) {
    var b = new Date(el.dataset.born), n = new Date();
    var age = n.getFullYear() - b.getFullYear();
    if (n.getMonth() < b.getMonth() || (n.getMonth() === b.getMonth() && n.getDate() < b.getDate())) age--;
    el.textContent = age;
  });

  // Keep the current section when switching language
  all('.lang a').forEach(function (a) {
    a.addEventListener('click', function () { a.hash = location.hash; });
  });

  // Back-to-top button, using the same icon sprite as the page
  var use = document.querySelector('use');
  var sprite = use ? use.getAttribute('href').split('#')[0] : '';
  var toTop = document.createElement('button');
  toTop.type = 'button';
  toTop.className = 'to-top';
  toTop.setAttribute('aria-label', de ? 'Nach oben' : 'Back to top');
  toTop.innerHTML = '<svg class="icon" aria-hidden="true"><use href="' + sprite + '#arrow-up"/></svg>';
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
  document.body.appendChild(toTop);

  // Header shadow and nav highlight follow the scroll position
  var head = document.querySelector('.site-head');
  var navLinks = all('.site-head nav a[href^="#"]');
  function setActive(link) {
    navLinks.forEach(function (a) {
      a.classList.toggle('active', a === link);
      if (a === link) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }
  function onScroll() {
    var y = window.scrollY;
    if (head) head.classList.toggle('scrolled', y > 8);
    toTop.classList.toggle('show', y > 900);
    if (y < 200) setActive(null);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window && navLinks.length) {
    var linkFor = {};
    navLinks.forEach(function (a) {
      var section = document.getElementById(a.getAttribute('href').slice(1));
      if (section) linkFor[section.id] = a;
    });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) setActive(linkFor[e.target.id]); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(linkFor).forEach(function (id) { spy.observe(document.getElementById(id)); });
  }

  // Content slides in as it scrolls into view. Only things that start below
  // the fold are hidden, so nothing flashes and nothing stays hidden if this fails.
  if (!reduce && 'IntersectionObserver' in window) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        el.classList.add('in');
        reveal.unobserve(el);
        el.addEventListener('transitionend', function done(ev) {
          if (ev.target !== el || ev.propertyName !== 'opacity') return;
          el.classList.remove('reveal', 'in');
          el.style.removeProperty('--d');
          el.removeEventListener('transitionend', done);
        });
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    all('.block > h2, .split > header, .group-head, .rows > li, .project-list > li, .certs details, ' +
        '.skills > div, .outside > div, .prose, .filters, .page-body .split, .next').forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      var index = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty('--d', Math.min(index, 5) * 70 + 'ms');
      el.classList.add('reveal');
      reveal.observe(el);
    });
  }

  // Smooth open and close for the folding sections
  function setOpen(d, open) {
    var body = d.querySelector('summary').nextElementSibling;
    if (reduce || !body || !body.animate) { d.open = open; return; }
    var from = d.open ? body.getBoundingClientRect().height : 0;
    if (d._anim) d._anim.cancel();
    if (open) { d.classList.remove('closing'); d.open = true; } else { d.classList.add('closing'); }
    var to = open ? body.scrollHeight : 0;
    body.style.overflow = 'hidden';
    d._anim = body.animate(
      [{ height: from + 'px', opacity: open ? 0 : 1 }, { height: to + 'px', opacity: open ? 1 : 0 }],
      { duration: open ? 320 : 240, easing: 'cubic-bezier(.2, .7, .2, 1)' }
    );
    d._anim.onfinish = function () {
      d._anim = null;
      body.style.overflow = '';
      if (!open) { d.open = false; d.classList.remove('closing'); }
    };
  }
  var folds = all('.certs details, details.peek');
  folds.forEach(function (d) {
    d.querySelector('summary').addEventListener('click', function (e) {
      e.preventDefault();
      setOpen(d, !d.open || d.classList.contains('closing'));
    });
  });

  // "Open all" for the certificates
  var toggleAll = document.querySelector('[data-toggle-all]');
  if (toggleAll) {
    var certs = all('.certs details');
    var allOpen = function () { return certs.every(function (d) { return d.open && !d.classList.contains('closing'); }); };
    var label = function () { toggleAll.textContent = allOpen() ? toggleAll.dataset.close : toggleAll.dataset.open; };
    toggleAll.hidden = false;
    toggleAll.addEventListener('click', function () {
      var open = !allOpen();
      certs.forEach(function (d) { setOpen(d, open); });
      toggleAll.textContent = open ? toggleAll.dataset.close : toggleAll.dataset.open;
    });
    certs.forEach(function (d) { d.addEventListener('toggle', label); });
  }

  // Timeline filter
  var bar = document.querySelector('.filters');
  if (bar) {
    var rows = all('.timeline > li');
    rows.forEach(function (li) {
      var tag = li.querySelector('.tag');
      var m = tag && tag.className.match(/tag-(\w+)/);
      li.dataset.kind = m ? m[1] : '';
    });
    var markFirst = function () {
      all('.timeline').forEach(function (ol) {
        var shown = Array.prototype.filter.call(ol.children, function (li) { return !li.hidden; });
        Array.prototype.forEach.call(ol.children, function (li) { li.classList.toggle('first', li === shown[0]); });
        ol.hidden = !shown.length;
        var lbl = ol.previousElementSibling;
        if (lbl && lbl.classList.contains('tl-label')) lbl.hidden = !shown.length;
      });
    };
    bar.hidden = false;
    bar.addEventListener('click', function (e) {
      var button = e.target.closest('button[data-filter]');
      if (!button) return;
      var f = button.dataset.filter;
      all('button', bar).forEach(function (b) { b.setAttribute('aria-pressed', b === button ? 'true' : 'false'); });
      rows.forEach(function (li) {
        var show = f === 'all' || li.dataset.kind === f;
        if (show && li.hidden) {
          li.hidden = false;
          if (!reduce && li.animate) {
            li.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
              { duration: 300, easing: 'ease-out' });
          }
        } else if (!show) {
          li.hidden = true;
        }
      });
      markFirst();
    });
    markFirst();
  }
})();
