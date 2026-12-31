/* Brad & Jenna Davis+3 — MODERN concept interactions */
(function () {
  'use strict';

  /* Old #booking links (from before the section became Contact Us) jump to #contact.
     Runs before the Hold On pop-up code below, so a #booking landing counts as a
     section landing and the pop-up stays closed, just like any other #section link.
     The address bar is updated with replaceState, which keeps the old #booking entry
     out of the Back button history. */
  (function () {
    function aliasBookingHash() {
      if (window.location.hash.toLowerCase() !== '#booking') return;
      var target = document.getElementById('contact');
      if (!target) {
        /* Store and Resources have no Contact Us section; their old #booking links go to the homepage's. */
        if (/\/(store|resources)\.html$/.test(window.location.pathname)) {
          window.location.replace('index.html#contact');
        }
        return;
      }
      if (window.history && window.history.replaceState) {
        try {
          window.history.replaceState(null, '', window.location.pathname + window.location.search + '#contact');
        } catch (err) {
          window.location.hash = 'contact';
        }
      } else {
        window.location.hash = 'contact';
      }
      target.scrollIntoView();
    }
    aliasBookingHash();
    window.addEventListener('hashchange', aliasBookingHash);
  })();

  /* Header: solid background once the page is scrolled */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile menu */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('siteNav');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('nav-open', open);
  }
  toggle.addEventListener('click', function () {
    setMenu(!nav.classList.contains('is-open'));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a') && nav.classList.contains('is-open')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });

  /* Reveal on scroll */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* Highlight the nav link for the section in view */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-list a'));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (a) {
            a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }
  function clearNavInHero() {
    if (window.scrollY < window.innerHeight * 0.4) {
      navLinks.forEach(function (a) { a.classList.remove('is-active'); });
    }
  }
  clearNavInHero();
  window.addEventListener('scroll', clearNavInHero, { passive: true });

  /* Placeholder links (social, listen) — no destination yet */
  document.querySelectorAll('a[data-placeholder]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); });
  });

  /* Video play button — placeholder until the real embed is added */
  var playBtn = document.querySelector('[data-video-play]');
  if (playBtn) {
    playBtn.addEventListener('click', function () {
      var caption = document.querySelector('.video-caption');
      if (caption) caption.textContent = 'Premieres January 29 at 8:00 PM Central';
    });
  }

  /* Newsletter — Kit signup. Submits in the background (fetch) so visitors stay on the page.
     If the background request fails, falls back to a normal form post to Kit. */
  var newsletterForm = document.querySelector('form.newsletter-form[action*="kit.com"]');
  if (newsletterForm && window.fetch && window.FormData) {
    var nlButton = newsletterForm.querySelector('button[type="submit"]');
    var nlStatus = newsletterForm.querySelector('.newsletter-status');
    var nlSuccess = newsletterForm.parentNode.querySelector('.newsletter-success');
    var nlButtonHTML = nlButton ? nlButton.innerHTML : '';

    function nlSetStatus(msg, isError) {
      if (!nlStatus) return;
      nlStatus.textContent = msg || '';
      nlStatus.classList.toggle('is-error', !!isError);
    }
    function nlSending(on) {
      if (!nlButton) return;
      nlButton.disabled = on;
      nlButton.innerHTML = on ? 'Sending\u2026' : nlButtonHTML;
    }

    newsletterForm.addEventListener('submit', function (e) {
      if (!newsletterForm.checkValidity()) {
        e.preventDefault();
        newsletterForm.reportValidity();
        return;
      }
      e.preventDefault();
      if (nlButton && nlButton.disabled) return;
      nlSetStatus('');
      nlSending(true);

      var controller = window.AbortController ? new AbortController() : null;
      var timer = controller ? setTimeout(function () { controller.abort(); }, 15000) : null;

      fetch(newsletterForm.action, {
        method: 'POST',
        body: new FormData(newsletterForm),
        headers: { 'Accept': 'application/json' },
        signal: controller ? controller.signal : undefined
      }).then(function (res) {
        return res.json().then(function (data) { return { ok: res.ok, data: data || {} }; },
                               function () { return { ok: res.ok, data: {} }; });
      }).then(function (r) {
        if (timer) clearTimeout(timer);
        var data = r.data;
        if (r.ok && data.status === 'success') {
          newsletterForm.hidden = true;
          if (nlSuccess) {
            nlSuccess.hidden = false;
            nlSuccess.focus({ preventScroll: true });
          }
          return;
        }
        // Kit's bot check: send the visitor to Kit's verification page.
        if (data.status === 'quarantined' && data.url) {
          window.location.href = data.url;
          return;
        }
        nlSending(false);
        var fields = data.errors && data.errors.fields;
        if (fields && fields.indexOf('email_address') !== -1) {
          nlSetStatus('Please enter a valid email address.', true);
        } else {
          nlSetStatus('Sorry, something went wrong. Please try again in a moment.', true);
        }
      }).catch(function () {
        if (timer) clearTimeout(timer);
        // Network error or unreadable response: do a normal form post instead.
        HTMLFormElement.prototype.submit.call(newsletterForm);
      });
    });
  }

  /* Optional hero background video — pause on mobile / reduced motion */
  var hero = document.querySelector('.hero');
  var heroVideo = hero && hero.querySelector('video');
  if (heroVideo) {
    var mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var mqMobile = window.matchMedia('(max-width: 1023px)');
    function syncHeroVideo() {
      if (mqMotion.matches || mqMobile.matches) {
        heroVideo.pause();
      } else {
        var play = heroVideo.play();
        if (play && play.catch) play.catch(function () {});
      }
    }
    syncHeroVideo();
    if (mqMotion.addEventListener) {
      mqMotion.addEventListener('change', syncHeroVideo);
      mqMobile.addEventListener('change', syncHeroVideo);
    }
  }


  /* Hold On landing pop-up
     Toggle: set data-enabled="false" on #holdOnPopup (see README).
     Status follows the is-out-now class on #hold-on.
     Shown once per browser session via sessionStorage. */
  var POPUP_STORAGE_KEY = 'davisPlus3.modern.holdOnPopup.seen';
  var POPUP_DELAY_MS = 1250;
  var popupRoot = document.getElementById('holdOnPopup');
  if (popupRoot) {
    var popupDialog = popupRoot.querySelector('.single-popup-dialog');
    var holdOnSection = document.getElementById('hold-on');
    var popupOpen = false;
    var popupTimer = null;
    var lastFocus = null;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (holdOnSection && holdOnSection.classList.contains('is-out-now')) {
      popupRoot.classList.add('is-out-now');
    }

    function popupEnabled() {
      return popupRoot.getAttribute('data-enabled') !== 'false';
    }

    function alreadySeen() {
      try { return sessionStorage.getItem(POPUP_STORAGE_KEY) === '1'; }
      catch (err) { return false; }
    }

    function markSeen() {
      try { sessionStorage.setItem(POPUP_STORAGE_KEY, '1'); }
      catch (err) { /* private mode may block storage */ }
    }

    if (typeof popupRoot.inert === 'boolean') popupRoot.inert = true;

    function getFocusable() {
      return Array.prototype.slice.call(
        popupDialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) {
        return !el.hasAttribute('disabled');
      });
    }

    function openPopup() {
      if (popupOpen || !popupEnabled()) return;
      if (nav && nav.classList.contains('is-open')) setMenu(false);
      lastFocus = document.activeElement;
      popupOpen = true;
      popupRoot.classList.add('is-open');
      popupRoot.setAttribute('aria-hidden', 'false');
      document.body.classList.add('popup-open');
      if (typeof popupRoot.inert === 'boolean') popupRoot.inert = false;
      markSeen();
      window.setTimeout(function () {
        var focusables = getFocusable();
        var closeBtn = popupRoot.querySelector('.single-popup-close');
        (closeBtn || focusables[0] || popupDialog).focus();
      }, reduceMotion.matches ? 0 : 80);
    }

    function closePopup(after) {
      if (!popupOpen) {
        if (after) after();
        return;
      }
      popupOpen = false;
      popupRoot.classList.remove('is-open');
      popupRoot.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('popup-open');
      if (typeof popupRoot.inert === 'boolean') popupRoot.inert = true;
      function finish() {
        if (lastFocus && typeof lastFocus.focus === 'function') {
          try { lastFocus.focus(); } catch (err) { /* element may be gone */ }
        }
        if (after) after();
      }
      if (reduceMotion.matches) {
        finish();
      } else {
        window.setTimeout(finish, 400);
      }
    }

    popupRoot.addEventListener('click', function (e) {
      if (e.target.closest('[data-popup-close]')) {
        e.preventDefault();
        closePopup();
      }
    });

    var learnMore = popupRoot.querySelector('[data-popup-learn]');
    if (learnMore) {
      learnMore.addEventListener('click', function (e) {
        e.preventDefault();
        closePopup(function () {
          var target = document.getElementById('hold-on');
          if (target) {
            target.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
          }
        });
      });
    }

    document.addEventListener('keydown', function (e) {
      if (!popupOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closePopup();
        return;
      }
      if (e.key !== 'Tab') return;
      var focusables = getFocusable();
      if (!focusables.length) {
        e.preventDefault();
        popupDialog.focus();
        return;
      }
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    /* Only on a plain homepage landing: skip when the URL opens a section (e.g. #about). */
    var landedOnSection = window.location.hash && window.location.hash !== '#';
    if (popupEnabled() && !alreadySeen() && !landedOnSection) {
      popupTimer = window.setTimeout(openPopup, reduceMotion.matches ? 400 : POPUP_DELAY_MS);
      /* If they jump to a section before it appears, don't interrupt them. */
      window.addEventListener('hashchange', function () {
        if (!popupOpen && popupTimer) { window.clearTimeout(popupTimer); popupTimer = null; }
      });
    }
  }

  /* Footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
