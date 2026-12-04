/* Brad & Jenna Davis+3 — site interactions */
(function () {
  'use strict';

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
      if (caption) caption.textContent = 'Music video coming soon';
    });
  }

  /* Demo forms — front-end only until connected to a form service (e.g. Formspree) */
  document.querySelectorAll('form[data-demo-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = form.querySelector('.form-status');
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (status) {
        status.textContent = 'Thanks! This form is a preview and isn’t connected yet — it needs a form service such as Formspree before messages are delivered.';
      }
    });
  });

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

  /* Footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
