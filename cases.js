// Add only anonymised case stories that Michael has approved for publishing.
// No names, unit numbers, IC, account numbers, bank names or rates. Empty keeps the section hidden.
// Each text field is {en, zh, ms}; the section follows the language switch.
// Shape: { result, title, situation, approach, outcome, date, image?, imageAlt? }
const pitCaseStories = [
  { // M100 export 8 Dec 2026; facts checked against the case remarks. Published on Michael's yes, 13 Dec 2026.
    result: { en: '90% approved', zh: 'Approve 90%', ms: 'Lulus 90%' },
    tab: { en: 'After a rejection', zh: '被 reject 之后', ms: 'Selepas ditolak' },
    title: {
      en: 'Second property, one rejection and a 70% cap, then two 90% approvals',
      zh: '第二间屋，一家 reject、一家只给 70%，最后两家 Bank 批 90%',
      ms: 'Rumah kedua: satu bank tolak, satu hadkan 70%, akhirnya dua bank lulus 90%'
    },
    situation: {
      en: 'A couple buying their second property at about RM 610k. Both had just taken new personal loans. One bank\'s head office rejected the application and treated the purchase as an investment; another capped the loan at 70% for that unit.',
      zh: '一对夫妻买第二间屋，价钱大约 RM 61 万。两人刚拿了新的 Personal loan。一家 Bank 的 HQ 直接 reject，认为是投资用途；另一家因为单位的关系，最多只给 70%。',
      ms: 'Pasangan yang membeli rumah kedua, kira-kira RM 610k. Kedua-duanya baru ambil personal loan. Ibu pejabat satu bank menolak dan anggap pembelian untuk pelaburan; satu bank lagi hadkan loan kepada 70% untuk unit itu.'
    },
    approach: {
      en: 'We compared how each bank treats a second property and new personal loans, then submitted to several suitable banks at the same time instead of waiting on one.',
      zh: '我们先比较每家 Bank 对第二间屋和新 Personal loan 的看法，再同时送去几家适合的 Bank，不是一家等完再等下一家。',
      ms: 'Kami bandingkan cara setiap bank melihat rumah kedua dan personal loan baru, kemudian hantar kepada beberapa bank yang sesuai serentak, bukan tunggu satu demi satu.'
    },
    outcome: {
      en: 'Two banks approved a 90% loan (about RM 550k) within two days of each other, so the couple could choose the offer that suited them.',
      zh: '两家 Bank 在两天内先后批了 90% Loan（大约 RM 55 万），夫妻可以自己选比较适合的配套。',
      ms: 'Dua bank meluluskan loan 90% (kira-kira RM 550k) dalam tempoh dua hari, jadi pasangan itu boleh pilih tawaran yang paling sesuai.'
    },
    date: { en: 'October 2026', zh: '2026 年 10 月', ms: 'Oktober 2026' },
    // headline numbers for the proof card; each is checked against the case remarks
    stats: [
      { value: '90%', label: { en: 'loan approved', zh: 'Loan 批到', ms: 'loan diluluskan' } },
      { value: '2', label: { en: 'banks said yes', zh: '家 Bank approve', ms: 'bank lulus' } },
      { value: '2', label: { en: 'days apart', zh: '天内先后批', ms: 'hari selang' } },
      { value: '1', label: { en: 'rejection turned around', zh: '次 reject 之后', ms: 'penolakan sebelum itu' } }
    ]
  },
  { // House Refinance case, approved July 2026. Figures read back from Michael's own approval
    // message in the case chat; names, bank, lawyer and address stripped. Published on his yes.
    result: { en: 'RM 225k cash out', zh: 'Cash out RM 22.5 万', ms: 'Cash out RM 225k' },
    tab: { en: 'Cash-out refinance', zh: 'Refinance 拿现金', ms: 'Refinance tunai' },
    title: {
      en: 'Refinancing an owned house to pull out RM 225,000 of working capital',
      zh: '用已经供着的屋子 Refinance，拿出 RM 22.5 万做生意周转',
      ms: 'Refinance rumah sendiri untuk keluarkan RM 225,000 modal kerja'
    },
    situation: {
      en: 'A married couple running their own trading company needed working capital. They owned a double-storey terrace in Johor with about RM 345,000 still outstanding, and the value had moved up a long way since they bought it.',
      zh: '一对夫妻自己开公司做生意，需要一笔周转金。他们在柔佛有一间双层排屋，Loan 还剩大约 RM 34.5 万，而屋价这几年已经起了不少。',
      ms: 'Pasangan yang menjalankan syarikat trading sendiri memerlukan modal kerja. Mereka memiliki rumah teres dua tingkat di Johor dengan baki pinjaman kira-kira RM 345,000, dan nilai rumah itu sudah naik banyak sejak mereka beli.'
    },
    approach: {
      en: 'We valued the property first, then worked backwards: how much the bank would lend on it, how much could come out as cash after settling the old loan, and whether the business income could carry the new instalment over a longer tenure. Legal fees and MRTA were financed in so they did not have to pay cash upfront.',
      zh: '我们先做估价，然后倒着算：Bank 最多可以给多少、还清旧 Loan 之后能拿出多少现金、生意收入能不能供得起拉长年限后的分期。律师费和 MRTA 也 finance 进去，不用先掏现金出来。',
      ms: 'Kami buat penilaian hartanah dahulu, kemudian kira ke belakang: berapa bank sanggup beri, berapa boleh keluar sebagai tunai selepas langsai loan lama, dan sama ada pendapatan perniagaan mampu tampung ansuran baharu dengan tempoh yang lebih panjang. Yuran guaman dan MRTA dimasukkan ke dalam pinjaman supaya mereka tidak perlu keluar tunai dahulu.'
    },
    outcome: {
      en: 'Approved at a total loan of about RM 598,000 over 35 years. After settling the old loan and the financed costs, RM 225,000 came out as cash for the business.',
      zh: '最后批了大约 RM 59.8 万、35 年。还清旧 Loan 和那些 finance 进去的费用之后，RM 22.5 万现金出来给生意用。',
      ms: 'Diluluskan dengan jumlah pinjaman kira-kira RM 598,000 untuk 35 tahun. Selepas langsai loan lama dan kos yang dibiayai, RM 225,000 keluar sebagai tunai untuk perniagaan.'
    },
    date: { en: 'July 2026', zh: '2026 年 7 月', ms: 'Julai 2026' },
    stats: [
      { value: 'RM 225k', label: { en: 'cash out', zh: '现金出来', ms: 'tunai keluar' } },
      { value: 'RM 345k', label: { en: 'old loan settled', zh: '旧 Loan 还清', ms: 'loan lama dilangsaikan' } },
      { value: '35', label: { en: 'year tenure', zh: '年期限', ms: 'tahun tempoh' } },
      { value: '0', label: { en: 'cash needed upfront', zh: '前期现金', ms: 'tunai di awal' } }
    ]
  },
  { // Alliance pre-approval 27 Oct 2026 vs final Letter of Offer 5 Nov 2026, same case.
    // Same loan amount, same margin, same tenure; instalment RM 9,294 -> RM 8,392.
    // Figures read back from Michael's own approval messages. Deliberately does NOT claim he
    // negotiated the rate down - nothing in the thread evidences that, so the card does not say it.
    result: { en: 'RM 902 a month apart', zh: '每月差 RM 902', ms: 'Beza RM 902 sebulan' },
    tab: { en: 'Two offers compared', zh: '对比两份 offer', ms: 'Banding dua tawaran' },
    title: {
      en: 'The first number was not the final number: RM 902 a month between pre-approval and the Letter of Offer',
      zh: '第一个数字不是最后的数字：Pre-approval 和 Letter of Offer 每月差 RM 902',
      ms: 'Nombor pertama bukan nombor akhir: beza RM 902 sebulan antara pra-kelulusan dan Surat Tawaran'
    },
    situation: {
      en: 'A buyer taking a loan of about RM 1.79 million over 30 years. The bank issued a pre-approval first, with an indicative monthly instalment of RM 9,294. Many buyers take that figure as settled and plan around it.',
      zh: '一位买家申请大约 RM 179 万、30 年的 Loan。Bank 先出 Pre-approval，上面写的月供是 RM 9,294。很多人看到这个数字就当是最后的，拿去算预算。',
      ms: 'Seorang pembeli mengambil pinjaman kira-kira RM 1.79 juta untuk 30 tahun. Bank keluarkan pra-kelulusan dahulu, dengan ansuran bulanan indikatif RM 9,294. Ramai pembeli anggap angka itu muktamad dan buat belanjawan atasnya.'
    },
    approach: {
      en: 'We treat a pre-approval as a first read, not an offer. We kept the file moving to the Letter of Offer and checked the final terms line by line against the pre-approval: loan amount, margin, tenure, instalment.',
      zh: '我们把 Pre-approval 当作第一个参考，不是 offer。案子继续跑到 Letter of Offer，再把最后的条款一行一行对回 Pre-approval：贷款额、Margin、年限、月供。',
      ms: 'Kami anggap pra-kelulusan sebagai bacaan pertama, bukan tawaran. Kami teruskan fail sehingga Surat Tawaran, kemudian semak terma akhir baris demi baris berbanding pra-kelulusan: jumlah pinjaman, margin, tempoh, ansuran.'
    },
    outcome: {
      en: 'The Letter of Offer came nine days later on the same loan amount, the same margin and the same 30-year tenure, at RM 8,392 a month. That is RM 902 a month less than the pre-approval figure, or about RM 324,000 over the full tenure if nothing changes. The buyer only knows this if someone compares the two documents.',
      zh: '九天后 Letter of Offer 出来：同样的贷款额、同样的 Margin、同样 30 年，月供 RM 8,392。比 Pre-approval 少 RM 902 一个月，照同样年限推算，整期大约 RM 32.4 万的差别。两份文件有人对过，买家才会知道。',
      ms: 'Surat Tawaran keluar sembilan hari kemudian dengan jumlah pinjaman, margin dan tempoh 30 tahun yang sama, pada RM 8,392 sebulan. Itu RM 902 sebulan kurang daripada angka pra-kelulusan, atau kira-kira RM 324,000 sepanjang tempoh jika tiada perubahan. Pembeli hanya tahu jika ada orang bandingkan kedua-dua dokumen.'
    },
    date: { en: 'November 2026', zh: '2026 年 11 月', ms: 'November 2026' },
    stats: [
      { value: 'RM 902', label: { en: 'less per month', zh: '每月差别', ms: 'kurang sebulan' } },
      { value: 'RM 324k', label: { en: 'over 30 years', zh: '整期推算差别', ms: 'sepanjang 30 tahun' } },
      { value: '9', label: { en: 'days between the two', zh: '天内两份文件', ms: 'hari antara dua dokumen' } },
      { value: '0', label: { en: 'change to loan or tenure', zh: '贷款额年限没变', ms: 'perubahan pinjaman' } }
    ]
  }
];
(function () {
  var LABELS = {
    en: { situation: 'The situation', approach: 'What we did', outcome: 'Result', date: 'Approved',
          note: 'One case does not predict another. Approval and terms are decided by the bank.' },
    zh: { situation: '原本情况', approach: '处理方式', outcome: '结果', date: '批准时间',
          note: '个别案例不代表其他申请的结果；批不批、条件怎样，由 Bank 决定。' },
    ms: { situation: 'Situasi', approach: 'Apa kami buat', outcome: 'Keputusan', date: 'Diluluskan',
          note: 'Satu kes tidak menjamin kes lain. Kelulusan dan terma ditentukan oleh bank.' }
  };
  var list = document.getElementById('case-list');
  var section = document.getElementById('real-cases');
  if (!list || !section) return;
  function lang() { var l = localStorage.getItem('pms.lang') || 'en'; return LABELS[l] ? l : 'en'; }
  function pick(v, l) { return v && typeof v === 'object' ? (v[l] || v.en) : (v || ''); }

  /* One panel, three cases, tabs on top. Three long cards stacked made the section
     a wall of text; only one story is on screen now and it moves on by itself. */
  var CYCLE = 9000;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var at = 0, timer = null, held = false, seen = true;

  function buildCard(story, l, L) {
    var article = document.createElement('article');
    article.className = 'svc-card case-card';
    if (story.image) {
      var img = document.createElement('img');
      img.src = story.image; img.alt = pick(story.imageAlt, l); img.loading = 'lazy';
      article.appendChild(img);
    }
    if (story.stats && story.stats.length) {
      var row = document.createElement('div'); row.className = 'proof-stats';
      story.stats.forEach(function (st) {
        var c = document.createElement('div'); c.className = 'proof-stat';
        var v = document.createElement('strong'); v.textContent = st.value;
        var t = document.createElement('span'); t.textContent = pick(st.label, l);
        c.appendChild(v); c.appendChild(t); row.appendChild(c);
      });
      article.appendChild(row);
    }
    var h = document.createElement('h3'); h.textContent = pick(story.title, l); article.appendChild(h);
    ['situation', 'approach', 'outcome'].forEach(function (k) {
      var p = document.createElement('p'); p.className = 'case-row case-' + k;
      var st = document.createElement('strong'); st.textContent = L[k];
      p.appendChild(st); p.appendChild(document.createTextNode(pick(story[k], l)));
      article.appendChild(p);
    });
    var d = document.createElement('p'); d.className = 'case-date';
    d.textContent = L.date + ' · ' + pick(story.date, l); article.appendChild(d);
    var note = document.createElement('p'); note.className = 'calc-note'; note.textContent = L.note;
    article.appendChild(note);
    return article;
  }

  function show(n) {
    at = (n + pitCaseStories.length) % pitCaseStories.length;
    var tabs = list.querySelectorAll('.case-tab');
    var cards = list.querySelectorAll('.case-card');
    for (var i = 0; i < cards.length; i++) {
      var on = i === at;
      cards[i].hidden = !on;
      if (tabs[i]) {
        tabs[i].classList.toggle('is-on', on);
        tabs[i].setAttribute('aria-selected', on ? 'true' : 'false');
        tabs[i].tabIndex = on ? 0 : -1;
        // restart the fill bar (CSS animates the tab's ::after; re-adding the class replays it)
        tabs[i].classList.remove('is-timing');
        if (on && !held && !reduced && seen && pitCaseStories.length > 1) {
          void tabs[i].offsetWidth;
          tabs[i].classList.add('is-timing');
        }
      }
    }
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function start() {
    stop();
    if (held || reduced || !seen || pitCaseStories.length < 2) return;
    timer = setInterval(function () { show(at + 1); }, CYCLE);
    show(at);
  }
  function hold() { held = true; stop(); show(at); }   // the reader took over

  function render() {
    var l = lang(), L = LABELS[l];
    stop();
    list.textContent = '';
    section.hidden = pitCaseStories.length === 0;
    if (!pitCaseStories.length) return;

    var strip = document.createElement('div');
    strip.className = 'case-tabs'; strip.setAttribute('role', 'tablist');
    pitCaseStories.forEach(function (story, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'case-tab'; b.setAttribute('role', 'tab');
      b.appendChild(document.createElement('i')).textContent = String(i + 1);
      b.appendChild(document.createTextNode(pick(story.tab || story.result, l)));
      b.addEventListener('click', function () { hold(); show(i); });
      strip.appendChild(b);
    });
    list.appendChild(strip);

    var stage = document.createElement('div');
    stage.className = 'case-stage';
    pitCaseStories.forEach(function (story) { stage.appendChild(buildCard(story, l, L)); });
    list.appendChild(stage);

    show(at);
    start();
  }

  // don't run the clock while the section is off screen
  if ('IntersectionObserver' in window) {
    seen = false;
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { seen = e.isIntersecting; seen ? start() : stop(); });
    }, { threshold: 0.1 }).observe(section);
  }
  // a reader hovering or tabbing into the panel is reading it
  section.addEventListener('mouseenter', function () { stop(); });
  section.addEventListener('mouseleave', function () { start(); });
  section.addEventListener('focusin', function () { hold(); });

  window.__casesRedraw = render;
  // follow the language buttons (i18n.js owns setLang; redraw after it runs)
  function hook() {
    if (typeof window.setLang !== 'function' || window.setLang.__cases) return;
    var orig = window.setLang;
    window.setLang = function () { var r = orig.apply(this, arguments); render(); return r; };
    window.setLang.__cases = true;
  }
  render(); hook();
  document.addEventListener('DOMContentLoaded', function () { hook(); render(); });
})();
