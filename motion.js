/* 富二贷 motion + click sound (13 Dec 2026).
   Sound is made in the browser (Web Audio): no files, nothing downloaded, no cost.
   It plays only after a visitor clicks, and the speaker button in the top bar turns it off.
   Everything here is decoration: if this file fails, the page still works. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;
  if (!reduce) root.classList.add('fx');

  /* ── sound ── */
  var KEY = 'fed.sound';
  var soundOn = localStorage.getItem(KEY) !== 'off';
  var ctx = null;
  function audio() {
    if (!ctx) { var A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ctx = new A(); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  // a short, soft wooden "tok"; kind: 'tap' for buttons, 'tab' for tabs, 'go' for WhatsApp
  function play(kind) {
    if (!soundOn) return;
    var c = audio(); if (!c) return;
    var t = c.currentTime, o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
    var p = kind === 'go' ? [660, 990] : kind === 'tab' ? [520, 420] : [440, 300];
    o.type = 'sine';
    o.frequency.setValueAtTime(p[0], t);
    o.frequency.exponentialRampToValueAtTime(p[1], t + 0.09);
    f.type = 'lowpass'; f.frequency.value = 2400;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(kind === 'go' ? 0.16 : 0.11, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (kind === 'go' ? 0.22 : 0.12));
    o.connect(f); f.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + 0.25);
    if (kind === 'go') { // a second, higher note so WhatsApp feels like a small "ding-ding"
      var o2 = c.createOscillator(), g2 = c.createGain();
      o2.type = 'sine'; o2.frequency.setValueAtTime(1320, t + 0.07);
      g2.gain.setValueAtTime(0.0001, t + 0.07);
      g2.gain.exponentialRampToValueAtTime(0.08, t + 0.08);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      o2.connect(g2); g2.connect(c.destination); o2.start(t + 0.07); o2.stop(t + 0.32);
    }
  }

  /* speaker toggle in the top bar */
  function addToggle() {
    var host = document.querySelector('.lang-switch');
    if (!host || document.getElementById('fx-sound')) return;
    var b = document.createElement('button');
    b.id = 'fx-sound'; b.type = 'button'; b.className = 'fx-sound';
    function paint() {
      b.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
      b.setAttribute('aria-label', soundOn ? 'Click sound on' : 'Click sound off');
      b.title = soundOn ? 'Sound on' : 'Sound off';
      b.innerHTML = soundOn
        ? '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zm-2.5-8.5v2.1a7 7 0 0 1 0 12.8v2.1a9 9 0 0 0 0-17z"/></svg>'
        : '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4zm12.6 3 2.7-2.7-1.4-1.4-2.7 2.7-2.7-2.7-1.4 1.4 2.7 2.7-2.7 2.7 1.4 1.4 2.7-2.7 2.7 2.7 1.4-1.4z"/></svg>';
    }
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      soundOn = !soundOn; localStorage.setItem(KEY, soundOn ? 'on' : 'off'); paint();
      if (soundOn) play('tap');
    });
    paint();
    host.parentNode.insertBefore(b, host.nextSibling);
  }

  /* ── press feedback: ripple + sound ── */
  document.addEventListener('pointerdown', function (e) {
    var el = e.target.closest && e.target.closest('.btn, .nav-cta, .tab-btn, .lang-btn, .journey-links a, .svc-ask, .svc-card a, .contact-dock a, summary');
    if (!el || el.id === 'fx-sound') return;
    var href = el.getAttribute('href') || '';
    play(/wa\.me/.test(href) ? 'go' : el.classList.contains('tab-btn') ? 'tab' : 'tap');
    if (reduce || el.tagName === 'SUMMARY') return;
    var r = el.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2.2;
    var dot = document.createElement('span');
    dot.className = 'fx-ripple';
    dot.style.width = dot.style.height = s + 'px';
    dot.style.left = (e.clientX - r.left - s / 2) + 'px';
    dot.style.top = (e.clientY - r.top - s / 2) + 'px';
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.style.overflow = 'hidden';
    el.appendChild(dot);
    setTimeout(function () { dot.remove(); }, 650);
  }, { passive: true });

  if (reduce) { document.addEventListener('DOMContentLoaded', addToggle); if (document.readyState !== 'loading') addToggle(); return; }

  /* ── scroll reveal for cards and headings the old code doesn't cover ── */
  function setupReveal() {
    var sel = '.block-head, .block-title, .svc-card, .proof-card, .compare-shell, .calc-card, .team-card, .faq details, .trust-row, .flow-row, .svc-flow-step, #community .wrap > div, .consult-band .wrap > *';
    var items = [].slice.call(document.querySelectorAll(sel)).filter(function (el) { return !el.closest('.reveal'); });
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, sibs = el.parentNode ? [].slice.call(el.parentNode.children) : [];
        el.style.transitionDelay = Math.min(sibs.indexOf(el), 6) * 60 + 'ms';
        el.classList.add('fx-in'); io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { el.classList.add('fx-up'); io.observe(el); });
    // tab panels that open later: show their contents straight away when the tab opens
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.tab-btn, [onclick*="showHome"], .journey-links a')) return;
      setTimeout(function () {
        document.querySelectorAll('[data-tab-panel]:not([hidden]) .fx-up:not(.fx-in)').forEach(function (el) {
          var r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('fx-in');
        });
      }, 60);
    });
  }

  /* ── hero entrance + soft parallax on the glow ── */
  function hero() {
    var h = document.querySelector('section.hero'); if (!h) return;
    h.classList.add('fx-hero');
    // setTimeout, not requestAnimationFrame: a background tab must still show the hero
    setTimeout(function () { h.classList.add('fx-hero-in'); }, 30);
    var ticking = false;
    addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var y = Math.min(scrollY, 900);
        h.style.setProperty('--fx-y', (y * 0.18).toFixed(1) + 'px');
        ticking = false;
      });
    }, { passive: true });
  }

  /* ── count-up when the calculator's monthly results change ── */
  function countUp() {
    var els = document.querySelectorAll('.calc-result-value');
    if (!('MutationObserver' in window)) return;
    els.forEach(function (el) {
      var busy = false;
      new MutationObserver(function () {
        if (busy) return;
        var txt = el.textContent, m = txt.match(/([\d,]+(?:\.\d+)?)/); if (!m) return;
        var end = parseFloat(m[1].replace(/,/g, '')), start = parseFloat(el.dataset.fxLast || end);
        el.dataset.fxLast = end; if (start === end) return;
        var t0 = performance.now(), dur = 420, dec = (m[1].split('.')[1] || '').length;
        function fmt(v) { return v.toLocaleString('en-MY', { minimumFractionDigits: dec, maximumFractionDigits: dec }); }
        (function step(now) {
          var k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          busy = true; el.textContent = txt.replace(m[1], fmt(start + (end - start) * e)); busy = false;
          if (k < 1) requestAnimationFrame(step); else { busy = true; el.textContent = txt; busy = false; }
        })(t0);
      }).observe(el, { childList: true, characterData: true, subtree: true });
    });
  }

  function init() { addToggle(); setupReveal(); hero(); countUp(); }
  document.addEventListener('DOMContentLoaded', init);
  if (document.readyState !== 'loading') init();
})();
