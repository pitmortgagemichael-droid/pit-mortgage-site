// Add only anonymised case stories that Michael has approved for publishing.
// No names, unit numbers, IC, account numbers, bank names or rates. Empty keeps the section hidden.
// Each text field is {en, zh, ms}; the section follows the language switch.
// Shape: { result, title, situation, approach, outcome, date, image?, imageAlt? }
const pitCaseStories = [
  { // M100 export 8 Dec 2026; facts checked against the case remarks. Published on Michael's yes, 13 Dec 2026.
    result: { en: '90% approved', zh: 'Approve 90%', ms: 'Lulus 90%' },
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
  function render() {
    var l = lang(), L = LABELS[l];
    list.textContent = '';
    pitCaseStories.forEach(function (story) {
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
      if (story.result) { var b = document.createElement('p'); b.className = 'case-result'; b.textContent = pick(story.result, l); article.appendChild(b); }
      var h = document.createElement('h3'); h.textContent = pick(story.title, l); article.appendChild(h);
      ['situation', 'approach', 'outcome'].forEach(function (k) {
        var p = document.createElement('p'); p.className = 'case-row case-' + k;
        var s = document.createElement('strong'); s.textContent = L[k];
        p.appendChild(s); p.appendChild(document.createTextNode(pick(story[k], l)));
        article.appendChild(p);
      });
      var d = document.createElement('p'); d.className = 'case-date'; d.textContent = L.date + ' · ' + pick(story.date, l); article.appendChild(d);
      var note = document.createElement('p'); note.className = 'calc-note'; note.textContent = L.note; article.appendChild(note);
      list.appendChild(article);
    });
    section.hidden = pitCaseStories.length === 0;
  }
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
