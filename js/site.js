/* jinukchoi.com — small helpers: mobile menu, still galleries, contact form */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     Opening the .html files straight from a folder (file://) has no web
     server to turn "emptycan" into "emptycan.html", so fix links locally.
     On GitHub Pages this block does nothing.
     ------------------------------------------------------------------ */
  if (location.protocol === 'file:') {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (h === './') a.setAttribute('href', 'index.html');
      else if (/^[a-z0-9-]+$/i.test(h)) a.setAttribute('href', h + '.html');
    });
  }

  /* ---------- Mobile menu ---------- */
  var burger = document.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close Menu' : 'Open Menu');
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 800) document.body.classList.remove('menu-open');
    });
  }

  /* ---------- Home: line the poster row up with the menu ----------
     Left edge = site title, right edge = last menu link ("About").
     Only when the desktop menu is showing; the mobile layout is untouched. */
  var home = document.querySelector('main.home');
  var titleLink = document.querySelector('.site-title a');
  var lastLink = document.querySelector('.nav a:last-child');
  if (home && titleLink && lastLink) {
    var fitHome = function () {
      if (lastLink.offsetParent === null) { home.classList.remove('fit'); return; }
      var x = titleLink.getBoundingClientRect().left;
      var w = lastLink.getBoundingClientRect().right - x;
      home.style.setProperty('--home-x', x + 'px');
      home.style.setProperty('--home-w', w + 'px');
      home.classList.add('fit');
    };
    fitHome();
    window.addEventListener('resize', fitHome);
    window.addEventListener('load', fitHome);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHome);
  }

  /* ---------- Still galleries ---------- */
  document.querySelectorAll('.gallery').forEach(function (g) {
    var main = g.querySelector('.g-main');
    var slides = Array.prototype.slice.call(main.querySelectorAll('img'));
    var strip = g.querySelector('.g-thumbs');
    var track = g.querySelector('.g-track');
    var thumbs = Array.prototype.slice.call(track.querySelectorAll('img'));
    var n = slides.length, cur = 0, offset = 0;

    function load(i) {
      var img = slides[(i + n) % n];
      if (img && !img.getAttribute('src') && img.dataset.src) img.src = img.dataset.src;
    }

    function keepThumbVisible() {
      var t = thumbs[cur];
      if (!t) return;
      var left = t.offsetLeft, right = left + t.offsetWidth;
      var view = strip.clientWidth;
      var max = Math.max(0, track.scrollWidth - view);
      if (left < offset) offset = left;
      else if (right > offset + view) offset = right - view;
      offset = Math.max(0, Math.min(offset, max));
      track.style.transform = 'translateX(' + (-offset) + 'px)';
    }

    function show(i) {
      cur = (i + n) % n;
      load(cur); load(cur + 1); load(cur - 1);
      slides.forEach(function (s, k) { s.classList.toggle('on', k === cur); });
      thumbs.forEach(function (t, k) { t.classList.toggle('on', k === cur); });
      keepThumbVisible();
    }

    main.addEventListener('click', function (e) {
      show(e.target.closest('.g-prev') ? cur - 1 : cur + 1);
    });
    thumbs.forEach(function (t, k) {
      t.addEventListener('click', function () { show(k); });
    });
    main.setAttribute('tabindex', '0');
    main.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
    });
    window.addEventListener('resize', keepThumbVisible);
    window.addEventListener('load', function () { for (var i = 0; i < n; i++) load(i); });
    show(0);
  });

  /* ---------- Contact form ----------
     A static site has no server to receive form posts.
     - If the <form> has a data-endpoint (e.g. a Formspree URL), the message
       is posted there and the visitor sees a thank-you note.
     - Otherwise the visitor's own mail app opens with the message filled in.
     ------------------------------------------------------------------ */
  var form = document.querySelector('.contact-form');
  if (form) {
    var note = form.querySelector('.form-note');
    var button = form.querySelector('.send');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (name) { return (form.elements[name].value || '').trim(); };
      if (v('_gotcha')) return;                       // spam bots fill this hidden field
      var endpoint = (form.dataset.endpoint || '').trim();
      var fullName = (v('fname') + ' ' + v('lname')).trim();

      if (!endpoint) {
        var body = v('message') + '\n\n' + (fullName ? fullName + '\n' : '') + v('email');
        location.href = 'mailto:' + form.dataset.mailto +
          '?subject=' + encodeURIComponent(v('subject')) +
          '&body=' + encodeURIComponent(body);
        return;
      }

      button.disabled = true;
      note.textContent = '';
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      }).then(function (res) {
        if (!res.ok) throw new Error('send failed');
        form.reset();
        note.textContent = 'Thank you!';
      }).catch(function () {
        note.textContent = 'Sorry, the message could not be sent. Please email ' + form.dataset.mailto + ' directly.';
      }).then(function () { button.disabled = false; });
    });
  }
})();
