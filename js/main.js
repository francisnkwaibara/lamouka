/* Lamouka · interactions et animations au défilement */
(function () {
  'use strict';
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var desk = window.matchMedia('(min-width: 1024px)');

  /* ---------- En-tête : ombre dès qu'on défile ---------- */
  var hd = document.getElementById('hd');
  function onHd() { hd.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onHd, { passive: true });
  onHd();

  /* ---------- Menu mobile ---------- */
  var menu = document.getElementById('menu');
  var openBtn = document.querySelector('[data-menu-open]');
  var closeBtn = document.querySelector('[data-menu-close]');
  function openMenu() {
    menu.hidden = false;
    requestAnimationFrame(function () { menu.classList.add('open'); });
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }
  function closeMenu(focusBack) {
    menu.classList.remove('open');
    menu.hidden = true;
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (focusBack) openBtn.focus();
  }
  openBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', function () { closeMenu(true); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (menu.hidden) return;
    if (e.key === 'Escape') closeMenu(true);
    if (e.key === 'Tab') {
      var f = menu.querySelectorAll('a, button');
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  desk.addEventListener('change', function (m) { if (m.matches && !menu.hidden) closeMenu(false); });

  /* ---------- Compteurs, jauge et apparitions (une seule fois, à l'arrivée à l'écran) ---------- */
  function count(el) {
    var to = +el.getAttribute('data-to');
    var t0 = null, dur = 1800;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var e = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(to * e);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var counters = document.querySelectorAll('.count');
  var fills = document.querySelectorAll('.bar-fill');
  var reveals = doc.classList.contains('nosda') ? document.querySelectorAll('.rv, .rvm') : [];

  if (reduce || !('IntersectionObserver' in window)) {
    fills.forEach(function (f) { f.classList.add('on'); });
    reveals.forEach(function (r) { r.classList.add('seen'); });
  } else {
    counters.forEach(function (c) { c.textContent = '0'; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        if (el.classList.contains('count')) count(el);
        else if (el.classList.contains('bar-fill')) el.classList.add('on');
        else el.classList.add('seen');
        io.unobserve(el);
      });
    }, { threshold: 0.35 });
    counters.forEach(function (c) { io.observe(c); });
    fills.forEach(function (f) { io.observe(f); });
    reveals.forEach(function (r) { io.observe(r); });
  }

  /* ---------- Moments ---------- */
  var sec = document.getElementById('moments');
  var row = document.getElementById('mo-row');
  var track = document.getElementById('mo-track');
  var pin = sec.querySelector('.mo-pin');
  var dots = sec.querySelectorAll('.mo-dots span');
  var HD = 84;
  var dist = 0;
  var pinned = false;

  function cardStep() {
    var cards = track.children, c = null;
    for (var i = 0; i < cards.length; i++) { if (cards[i].offsetParent !== null) { c = cards[i]; break; } }
    if (!c) return 300;
    return c.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 24);
  }

  // Bureau : la section reste épinglée et le défilement vertical fait avancer la rangée.
  function layout() {
    sec.classList.remove('pinned');
    sec.style.height = '';
    track.style.transform = '';
    pinned = false;
    if (reduce || !desk.matches || window.innerHeight < 680) return;
    dist = track.scrollWidth - row.clientWidth;
    if (dist < 40) return;
    sec.classList.add('pinned');
    sec.style.height = (window.innerHeight - HD + dist) + 'px';
    pinned = true;
    onPin();
  }
  function onPin() {
    if (!pinned) return;
    var top = sec.getBoundingClientRect().top;
    var p = Math.min(Math.max((HD - top) / dist, 0), 1);
    track.style.transform = 'translate3d(' + (-p * dist).toFixed(1) + 'px,0,0)';
  }
  window.addEventListener('scroll', onPin, { passive: true });
  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(layout, 150); });
  window.addEventListener('load', layout);
  layout();

  // Flèches : une carte de plus ou de moins.
  sec.querySelectorAll('[data-mo]').forEach(function (b) {
    b.addEventListener('click', function () {
      var dir = +b.getAttribute('data-mo');
      var s = cardStep();
      if (pinned) {
        var secTop = sec.getBoundingClientRect().top + window.scrollY;
        var cur = Math.min(Math.max(window.scrollY - (secTop - HD), 0), dist);
        var next = Math.min(Math.max(Math.round(cur / s + dir) * s, 0), dist);
        window.scrollTo({ top: secTop - HD + next, behavior: reduce ? 'auto' : 'smooth' });
      } else {
        row.scrollBy({ left: dir * s, behavior: reduce ? 'auto' : 'smooth' });
      }
    });
  });

  // Mobile : les points suivent la carte visible.
  if (dots.length) {
    row.addEventListener('scroll', function () {
      var i = Math.round(row.scrollLeft / cardStep());
      dots.forEach(function (d, k) { d.classList.toggle('on', k === Math.min(i, dots.length - 1)); });
    }, { passive: true });
  }
})();
