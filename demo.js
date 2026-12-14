/* ─────────────────────────────────────────────────────────────────────────────
   Two things on this site now play by themselves, because both answer a question
   a visitor would otherwise have to be told:

   1. wa-film  — "how will I know where my case is?"  The house builds, the stage
                 caption changes and Michael's actual WhatsApp update for that
                 stage types itself out. Five stages, then it loops.
   2. demo-save — "why does the calculator matter?"  The same 0.4% cut, run at
                 three loan sizes, numbers rolling, so the shape of the answer
                 (bigger loan, bigger gap) is visible before anyone types.

   Both are labelled 示例 / Sample in the markup. Neither is a quote, and the
   film is not a real client thread.
   ───────────────────────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function lang() {
    var l = document.documentElement.lang;
    return l === 'en-MY' ? 'en' : l === 'ms-MY' ? 'ms' : 'zh';
  }

  /* Only run while the thing is actually on screen: a loop ticking inside a
     hidden tab burns battery on a phone for nobody. */
  function whenVisible(el, onIn, onOut) {
    if (!('IntersectionObserver' in window)) { onIn(); return; }
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.isIntersecting ? onIn() : onOut(); });
    }, { threshold: 0.12 }).observe(el);
  }

  /* ── 1. the case-progress film ─────────────────────────────────────────── */
  (function () {
    var film = document.getElementById('wa-film');
    var bubble = document.getElementById('wa-bubble');
    var typing = document.getElementById('wa-typing');
    var rail = document.getElementById('wa-rail');
    var stepTag = document.getElementById('wa-step');
    if (!film || !bubble) return;

    // What he actually sends at each stage. Short, specific, no promise of approval.
    var SCRIPT = [
      { zh: '收到你的资料了 ✅ 我先看 DSR 和你的预算，今天内回你。',
        en: 'Got your details ✅ I’ll look at your DSR and budget and come back to you today.',
        ms: 'Dah terima maklumat anda ✅ Saya semak DSR dan bajet anda, balas hari ini.' },
      { zh: '比较了 4 间 Bank，有 2 间的利率和条件最适合你，等下发给你看。',
        en: 'Compared 4 banks. Two fit your rate and terms best — sending them over shortly.',
        ms: 'Dah banding 4 bank. Dua paling sesuai dengan kadar dan syarat anda — saya hantar sekejap lagi.' },
      { zh: '文件齐了，刚刚通过 Loan Connect 提交进去 📤 有编号可以查。',
        en: 'Documents complete. Just submitted through Loan Connect 📤 there’s a reference you can check.',
        ms: 'Dokumen lengkap. Baru hantar melalui Loan Connect 📤 ada rujukan untuk disemak.' },
      { zh: 'Bank 那边在审，今天进到估价这一关。有消息我马上讲。',
        en: 'The bank is reviewing it — it reached valuation today. I’ll tell you the moment I hear.',
        ms: 'Bank sedang semak — hari ini sampai peringkat penilaian. Saya maklum sebaik ada berita.' },
      { zh: '批了 🎉 条款我整理好发你，确认 OK 我们就约签。',
        en: 'Approved 🎉 I’ll send the terms written up — once you’re happy we arrange the signing.',
        ms: 'Diluluskan 🎉 Saya hantar terma yang dah disusun — kalau anda setuju kita aturkan tandatangan.' }
    ];

    // What the Loan Connect record looks like at each stage. The point of
    // showing it is that the message below is a by-product of a real record,
    // not a text he remembered to send.
    var SYS = [
      { docs: '0 / 5', zh: '新案件',    en: 'New case',      ms: 'Kes baharu' },
      { docs: '2 / 5', zh: '比较方案',  en: 'Comparing',     ms: 'Membanding' },
      { docs: '5 / 5', zh: '已提交',    en: 'Submitted',     ms: 'Dihantar'   },
      { docs: '5 / 5', zh: '银行审核中', en: 'Bank review',   ms: 'Semakan bank' },
      { docs: '5 / 5', zh: '已批准',    en: 'Approved',      ms: 'Diluluskan' }
    ];
    var stateEl = document.getElementById('lc-state');
    var docsEl  = document.getElementById('lc-docs');

    for (var i = 0; i < SCRIPT.length; i++) {
      var d = document.createElement('i');
      d.className = 'wa-pip';
      rail.appendChild(d);
    }
    var pips = rail.querySelectorAll('.wa-pip');

    /* Two separate timers on purpose. The old code kept both in one list and
       wiped the list whenever the card scrolled out of view, so a stage that
       was still mid-type lost the timeout that would have written its text —
       the number said 02 while the bubble still showed 01. Pausing now stops
       the advance only; the sentence being typed is always allowed to land. */
    var at = -1, advTimer = null, typeTimer = null, running = false;

    function paint(n) {
      at = n;
      var L = lang();
      var line = SCRIPT[n][L] || SCRIPT[n].zh;
      stepTag.textContent = '0' + (n + 1) + ' / 05';
      stateEl.textContent = SYS[n][L] || SYS[n].zh;
      stateEl.classList.toggle('done', n === SCRIPT.length - 1);
      docsEl.textContent = SYS[n].docs;
      for (var j = 0; j < pips.length; j++) pips[j].classList.toggle('on', j <= n);
      if (window.__buildSetStage) window.__buildSetStage(n + 1);

      clearTimeout(typeTimer);
      if (reduced) { typing.classList.remove('on'); bubble.textContent = line; bubble.classList.add('in'); return; }

      bubble.classList.remove('in');
      typing.classList.add('on');
      typeTimer = setTimeout(function () {
        typing.classList.remove('on');
        bubble.textContent = line;
        bubble.classList.add('in');
      }, 820);
    }

    function step() {
      if (!running) return;
      paint((at + 1) % SCRIPT.length);
      advTimer = setTimeout(step, 3600);
    }

    // A language switch mid-stage would otherwise strand the bubble in the
    // language it happened to be in when the button was pressed.
    window.__demoRedraw = function () { if (at >= 0) paint(at); };

    whenVisible(film,
      function () { if (!running) { running = true; clearTimeout(advTimer); step(); } },
      function () { running = false; clearTimeout(advTimer); });
  })();

  /* ── 2. the savings ticker ─────────────────────────────────────────────── */
  (function () {
    var band = document.getElementById('demo-save');
    if (!band) return;
    var elAmt = document.getElementById('demo-amount');
    var elMon = document.getElementById('demo-monthly');
    var elInt = document.getElementById('demo-interest');
    var dots = document.getElementById('demo-dots');
    var tryBtn = document.getElementById('demo-try');

    var FROM = 4.3, TO = 3.9, YEARS = 30;
    var SIZES = [500000, 750000, 1000000];

    // Same formula the calculator uses, so the sample can never drift from it.
    function monthly(amount, rate, years) {
      var m = years * 12, r = rate / 1200;
      return r === 0 ? amount / m : amount * r / -Math.expm1(-m * Math.log1p(r));
    }
    function rm(n, dp) {
      return 'RM ' + n.toLocaleString('en-MY', { minimumFractionDigits: dp || 0, maximumFractionDigits: dp || 0 });
    }

    for (var i = 0; i < SIZES.length; i++) dots.appendChild(document.createElement('i'));
    var pips = dots.querySelectorAll('i');

    var at = 0, timer = null, raf = null, running = false;

    /* Roll to the number rather than snapping: the movement is the whole point,
       it is what shows that the figure depends on the amount. */
    function roll(el, to, dp) {
      // From wherever it currently is, not from zero: dropping to RM 0 between
      // scenarios reads as an error for a second, every single cycle.
      var from = typeof el.__val === 'number' ? el.__val : 0;
      var t0 = performance.now(), ms = reduced ? 0 : 760;
      cancelAnimationFrame(el.__raf);
      el.__val = to;
      if (!ms) { el.textContent = rm(to, dp); return; }
      (function tick(now) {
        var p = Math.min(1, (now - t0) / ms);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = rm(from + (to - from) * e, dp);
        if (p < 1) el.__raf = requestAnimationFrame(tick);
      })(t0);
    }

    function show(n) {
      at = n;
      var amount = SIZES[n];
      var a = monthly(amount, FROM, YEARS), b = monthly(amount, TO, YEARS);
      var perMonth = a - b;
      var overTerm = perMonth * YEARS * 12;

      elAmt.textContent = rm(amount);
      roll(elMon, perMonth, 0);
      roll(elInt, overTerm, 0);
      for (var j = 0; j < pips.length; j++) pips[j].classList.toggle('on', j === n);
      band.classList.remove('flash'); void band.offsetWidth; band.classList.add('flash');
    }

    function step() { if (!running) return; show((at + 1) % SIZES.length); timer = setTimeout(step, 4200); }

    // Clicking it hands the sample to the real calculator — the point of the
    // band is to get someone to use the thing, not just watch it.
    tryBtn.addEventListener('click', function () {
      var set = function (id, v) {
        var el = document.getElementById(id);
        if (!el) return;
        el.value = v;
        el.dispatchEvent(new Event('input', { bubbles: true }));
      };
      set('compare-amount', SIZES[at]);
      set('compare-a-rate', FROM); set('compare-a-years', YEARS);
      set('compare-b-rate', TO);   set('compare-b-years', YEARS);
      var shell = document.querySelector('.compare-shell');
      if (shell) shell.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    });

    show(0);
    whenVisible(band,
      function () { if (!running) { running = true; clearTimeout(timer); timer = setTimeout(step, 4200); } },
      function () { running = false; clearTimeout(timer); });
  })();
})();
