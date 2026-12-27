/* jinukchoi.com — small helpers: mobile menu, layout width, stills grid + full-screen view */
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

  /* ---------- Trailer / Full Film ----------
     One video frame; the links above it swap the video. The video that was playing stops,
     and the other one is only loaded when it is asked for.
     Adding #film to the address (e.g. /emptycan#film) opens the page with the film selected. */
  document.querySelectorAll('.vtabs').forEach(function (tabs) {
    var embed = tabs.parentNode.querySelector('.embed');
    var links = Array.prototype.slice.call(tabs.querySelectorAll('a[data-src]'));
    if (!embed || !links.length) return;
    var show = function (a) {
      if (a.getAttribute('aria-current') === 'true') return;
      links.forEach(function (l) {
        if (l === a) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
      });
      /* a fresh frame instead of changing the old one, so the browser's Back button
         still leaves the page in one step */
      var old = embed.querySelector('iframe');
      var frame = old.cloneNode(false);
      frame.setAttribute('src', a.getAttribute('data-src'));
      frame.setAttribute('title', a.getAttribute('data-title'));
      embed.style.aspectRatio = a.getAttribute('data-ratio');
      embed.replaceChild(frame, old);
    };
    var fromAddress = function () {
      var key = location.hash.replace('#', '');
      var hit = links.filter(function (l) { return l.getAttribute('data-key') === key; })[0];
      if (hit) show(hit);
    };
    links.forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;   /* open in a new tab as usual */
        e.preventDefault();
        show(a);
        var key = a.getAttribute('data-key');
        if (window.history && history.replaceState) {
          history.replaceState(null, '', key ? '#' + key : location.pathname + location.search);
        }
      });
    });
    fromAddress();
    window.addEventListener('hashchange', fromAddress);
  });

  /* ---------- Home posters: a short clip plays while the mouse is on a poster ----------
     Only on devices with a mouse. The clip is fetched the first time its poster is pointed at.
     (It plays even when "animation effects" are turned off on the computer, because it only
     starts when the visitor points at a poster.) */
  var mq = function (q) { return window.matchMedia && window.matchMedia(q).matches; };
  if (mq('(hover: hover) and (pointer: fine)')) {
    document.querySelectorAll('a[data-clip]').forEach(function (a) {
      var v = null, inside = false, timer = 0;
      var start = function () {
        inside = true;
        clearTimeout(timer);
        if (!v) {
          v = document.createElement('video');
          v.className = 'peek';
          v.muted = true; v.loop = true; v.playsInline = true;
          v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
          v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
          v.addEventListener('playing', function () { if (inside) v.classList.add('on'); });
          v.src = a.getAttribute('data-clip');
          a.appendChild(v);
        }
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      };
      var stop = function () {
        inside = false;
        if (!v) return;
        v.classList.remove('on');
        v.pause();
        /* back to the first frame once the fade-out is over */
        timer = setTimeout(function () { try { v.currentTime = 0; } catch (e) {} }, 350);
      };
      a.addEventListener('mouseenter', start);
      a.addEventListener('mouseleave', stop);
      a.addEventListener('focus', start);
      a.addEventListener('blur', stop);
      window.addEventListener('pagehide', stop);
    });
  }

  /* ---------- Phones: soft edge under the menu once the page is scrolled ---------- */
  var root = document.documentElement;
  var markScrolled = function () {
    var y = window.pageYOffset || root.scrollTop || 0;
    if (y > 4) root.classList.add('scrolled'); else root.classList.remove('scrolled');
  };
  window.addEventListener('scroll', markScrolled, { passive: true });
  markScrolled();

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

  /* ---------- Line the page content up with the menu ----------
     Left edge = site title, right edge = last menu link ("About").
     Only when the desktop menu is showing; the mobile layout is untouched. */
  var main = document.querySelector('main');
  var titleLink = document.querySelector('.site-title a');
  var lastLink = document.querySelector('.nav a:last-child');
  if (main && titleLink && lastLink) {
    var fit = function () {
      if (lastLink.offsetParent === null) { main.classList.remove('fit'); return; }
      var x = titleLink.getBoundingClientRect().left;
      var w = lastLink.getBoundingClientRect().right - x;
      main.style.setProperty('--fit-x', x + 'px');
      main.style.setProperty('--fit-w', w + 'px');
      main.classList.add('fit');
    };
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('load', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  }

  /* ---------- Justified text that adapts to the screen width ----------
     Long text is justified by the stylesheet. On a narrow screen a justified line can end up
     with very wide gaps between words. After every layout change, each paragraph is measured:
     if any gap between two words is wider than 0.75 of the letter size, that paragraph is shown
     left-aligned instead (class "ragged"); otherwise it stays justified. */
  var longText = document.querySelectorAll('.b.text.long p');
  if (longText.length && document.createRange) {
    var tuneJustify = function () {
      Array.prototype.forEach.call(longText, function (p) {
        p.classList.remove('ragged');
        var cs = getComputedStyle(p);
        if (cs.textAlign !== 'justify') return;
        var limit = parseFloat(cs.fontSize) * 0.75;
        var range = document.createRange();
        var walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, null);
        var node, tooWide = false;
        while (!tooWide && (node = walker.nextNode())) {
          var t = node.data;
          for (var i = 0; i < t.length; i++) {
            if (t.charCodeAt(i) !== 32) continue;
            range.setStart(node, i);
            range.setEnd(node, i + 1);
            var rects = range.getClientRects();
            if (rects.length === 1 && rects[0].width > limit) { tooWide = true; break; }
          }
        }
        if (tooWide) p.classList.add('ragged');
      });
    };
    var tuneTimer;
    var tuneSoon = function () { clearTimeout(tuneTimer); tuneTimer = setTimeout(tuneJustify, 80); };
    tuneJustify();
    window.addEventListener('resize', tuneSoon);
    window.addEventListener('load', tuneJustify);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(tuneJustify);
  }

  /* ---------- Full-screen view of a still ----------
     One shared overlay for all galleries. open(list of image URLs, index, callback)
     shows a still large; arrows / arrow keys / swipe move through the stills,
     Esc, the X or a click on the dark area closes it. ---------- */
  var lightbox = (function () {
    var el, img, count, list = [], idx = 0, onMove = null, lastFocus = null, sx = null;
    function build() {
      el = document.createElement('div');
      el.className = 'lightbox';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      el.setAttribute('aria-label', 'Still, full screen');
      el.innerHTML = '<img alt="">' +
        '<button class="lb-close" type="button" aria-label="Close"></button>' +
        '<button class="lb-prev" type="button" aria-label="Previous"></button>' +
        '<button class="lb-next" type="button" aria-label="Next"></button>' +
        '<div class="lb-count" aria-live="polite"></div>';
      document.body.appendChild(el);
      img = el.querySelector('img');
      count = el.querySelector('.lb-count');
      el.addEventListener('click', function (e) {
        if (e.target.closest('.lb-prev')) go(idx - 1);
        else if (e.target.closest('.lb-next') || e.target === img) go(idx + 1);
        else close();
      });
      el.addEventListener('touchstart', function (e) { sx = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
      el.addEventListener('touchend', function (e) {
        if (sx === null) return;
        var dx = e.changedTouches[0].clientX - sx;
        sx = null;
        if (Math.abs(dx) > 40) { e.preventDefault(); go(dx < 0 ? idx + 1 : idx - 1); }
      });
      document.addEventListener('keydown', function (e) {
        if (!el.classList.contains('open')) return;
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowLeft') go(idx - 1);
        else if (e.key === 'ArrowRight') go(idx + 1);
        else if (e.key === 'Tab') { e.preventDefault(); el.querySelector('.lb-close').focus(); }
      });
    }
    function go(i) {
      var n = list.length;
      idx = (i + n) % n;
      img.src = list[idx].src;
      img.alt = list[idx].alt || '';
      count.textContent = (idx + 1) + ' / ' + n;
      el.querySelector('.lb-prev').style.display = el.querySelector('.lb-next').style.display = n > 1 ? '' : 'none';
      if (n > 1) {                         /* fetch the neighbours ahead, so moving on is instant */
        new Image().src = list[(idx + 1) % n].src;
        new Image().src = list[(idx + n - 1) % n].src;
      }
      if (onMove) {
        var back = onMove(idx);            /* may name the element to return to when closing */
        if (back && back.focus) lastFocus = back;
      }
    }
    function open(items, i, cb) {
      if (!el) build();
      list = items; onMove = cb || null;
      lastFocus = document.activeElement;
      go(i);
      el.classList.add('open');
      document.documentElement.classList.add('lb-lock');
      void el.offsetWidth;                 /* apply the styles so the button can take focus */
      el.querySelector('.lb-close').focus();
    }
    function close() {
      el.classList.remove('open');
      document.documentElement.classList.remove('lb-lock');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    return { open: open };
  })();

  /* ---------- Stills grid: a click on a still opens it full screen ----------
     Each cell is a plain link to the large still, so it still works without JavaScript. */
  document.querySelectorAll('.g-grid').forEach(function (grid) {
    var cells = Array.prototype.slice.call(grid.querySelectorAll('a.g-cell'));
    var items = cells.map(function (a) {
      var im = a.querySelector('img');
      return { src: a.getAttribute('href'), alt: im ? im.alt : '' };
    });
    cells.forEach(function (a, i) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;   /* open in a new tab as usual */
        e.preventDefault();
        lightbox.open(items, i);
      });
    });
  });

  /* ---------- Stills row that slides sideways ----------
     Swipe / trackpad work by themselves. This adds: the arrows and "1 / 9" under the row,
     dragging with the mouse, a click on the still that peeks in (slides to it) and a click
     on the still in front (opens it full screen). */
  document.querySelectorAll('.g-strip').forEach(function (strip) {
    var cells = Array.prototype.slice.call(strip.querySelectorAll('a.g-cell'));
    var n = cells.length;
    if (!n) return;
    var items = cells.map(function (a) {
      var im = a.querySelector('img');
      return { src: a.getAttribute('href'), alt: im ? im.alt : '' };
    });
    var maxScroll = function () { return strip.scrollWidth - strip.clientWidth; };
    var posOf = function (i) { return Math.min(cells[i].offsetLeft, maxScroll()); };
    var current = function () {
      var x = strip.scrollLeft, best = 0, d = Infinity;
      if (x >= maxScroll() - 2) return n - 1;
      cells.forEach(function (c, i) {
        var dd = Math.abs(c.offsetLeft - x);
        if (dd < d) { d = dd; best = i; }
      });
      return best;
    };
    var goTo = function (i, instantly) {
      i = Math.max(0, Math.min(n - 1, i));
      strip.scrollTo({ left: posOf(i), behavior: instantly ? 'auto' : 'smooth' });
    };

    /* arrows and counter */
    var nav = document.createElement('p');
    nav.className = 'g-nav sqsrte-small';
    nav.innerHTML = '<button class="g-prev" type="button" aria-label="Previous still">\u2190</button>' +
      '<span class="g-count" aria-live="polite"></span>' +
      '<button class="g-next" type="button" aria-label="Next still">\u2192</button>';
    strip.parentNode.insertBefore(nav, strip.nextSibling);
    var prev = nav.querySelector('.g-prev'), next = nav.querySelector('.g-next'), count = nav.querySelector('.g-count');
    var update = function () {
      var i = current();
      count.textContent = (i + 1) + ' / ' + n;
      prev.disabled = i === 0;
      next.disabled = i === n - 1;
    };
    prev.addEventListener('click', function () { goTo(current() - 1); });
    next.addEventListener('click', function () { goTo(current() + 1); });
    var ticking = false;
    strip.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; update(); });
    }, { passive: true });
    window.addEventListener('resize', update);
    update();

    /* dragging with the mouse */
    var down = null, moved = false, snapTimer = 0;
    strip.addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      down = { x: e.clientX, left: strip.scrollLeft, i: current() };
      moved = false;
    });
    window.addEventListener('mousemove', function (e) {
      if (!down) return;
      var dx = e.clientX - down.x;
      if (!moved && Math.abs(dx) < 6) return;
      if (!moved) { moved = true; clearTimeout(snapTimer); strip.classList.add('dragging'); }
      strip.scrollLeft = down.left - dx;
      e.preventDefault();
    });
    window.addEventListener('mouseup', function (e) {
      if (!down) return;
      var dx = e.clientX - down.x, start = down.i;
      down = null;
      if (!moved) return;
      /* settle on the next / previous still when dragged far enough, else on the nearest one */
      var target = Math.abs(dx) > 50 ? start + (dx < 0 ? 1 : -1) * Math.max(1, Math.round(Math.abs(dx) / cells[0].offsetWidth)) : current();
      goTo(target);
      snapTimer = setTimeout(function () { strip.classList.remove('dragging'); }, 450);
    });
    strip.addEventListener('dragstart', function (e) { e.preventDefault(); });

    /* clicks */
    cells.forEach(function (a, i) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;   /* open in a new tab as usual */
        e.preventDefault();
        if (moved) { moved = false; return; }                          /* that was a drag, not a click */
        var r = a.getBoundingClientRect(), s = strip.getBoundingClientRect();
        var shown = Math.min(r.right, s.right) - Math.max(r.left, s.left);
        if (shown < r.width * 0.9) goTo(i);                             /* the still that peeks in: slide to it */
        else lightbox.open(items, i, function (k) { goTo(k, true); return cells[k]; });  /* the still in front: full screen */
      });
    });

    /* the stills further along are fetched once the page itself is in */
    var eager = function () {
      strip.querySelectorAll('img[loading="lazy"]').forEach(function (im) { im.loading = 'eager'; });
    };
    if (document.readyState === 'complete') eager(); else window.addEventListener('load', eager);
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
