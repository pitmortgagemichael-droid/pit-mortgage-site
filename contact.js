(function () {
  'use strict';
  const dialog = document.getElementById('quick-contact');
  const form = document.getElementById('quick-form');
  const name = document.getElementById('quick-name');
  const phone = document.getElementById('quick-phone');
  const interest = document.getElementById('quick-interest');
  const error = document.getElementById('quick-error');
  const pdpa = document.getElementById('quick-pdpa');
  const trap = document.getElementById('quick-website');
  let opener;
  function validPhone(value) {
    return /^[+\d\s()-]+$/.test(value) && /^\d{8,15}$/.test(value.replace(/\D/g, ''));
  }
  document.querySelectorAll('[data-lead]').forEach(button => {
    button.addEventListener('click', event => {
      event.preventDefault();
      opener = button;
      // 有些按钮的项目（估价协助、律师转介）不在下拉选单里；没有就补上，否则会变成空白。
      if (interest.options && typeof document.createElement === 'function' &&
          ![].some.call(interest.options, o => o.value === button.dataset.lead)) {
        const extra = document.createElement('option');
        extra.textContent = button.dataset.lead;
        interest.appendChild(extra);
      }
      interest.value = button.dataset.lead;
      error.textContent = '';
      phone.removeAttribute('aria-invalid');
      if (typeof dialog.showModal !== 'function') {
        window.showHome('#contact');
        window.goToContact(button.dataset.lead);
        return;
      }
      dialog.showModal();
      name.focus();
    });
  });
  document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { if (opener) opener.focus(); });
  phone.addEventListener('input', () => { phone.removeAttribute('aria-invalid'); error.textContent = ''; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!name.value.trim()) { error.textContent = '请填写你的称呼。'; name.focus(); return; }
    if (!validPhone(phone.value.trim())) {
      phone.setAttribute('aria-invalid', 'true');
      error.textContent = '请填写有效联系电话（8–15位数字，可包含国家区号）。';
      phone.focus(); return;
    }
    if (pdpa && !pdpa.checked) { error.textContent = '请先勾选同意栏，才能发送。Please tick the consent box first.'; pdpa.focus(); return; }
    error.textContent = '';
    const message = ['Hi Michael, 我想预约初步咨询。', '', '称呼：' + name.value.trim(), '联系电话：' + phone.value.trim(), '咨询项目：' + interest.value].join('\n');
    if (window.saveLead) window.saveLead({
      name: name.value.trim(), phone: phone.value.trim(), service: interest.value,
      form: 'quick', pdpa_consent: !!(pdpa && pdpa.checked), website: trap ? trap.value : ''
    });
    window.open('https://wa.me/60187685303?text=' + encodeURIComponent(message), '_blank', 'noopener');
    error.textContent = '请在 WhatsApp 内确认并发送，Michael 才会收到。若未打开，请检查浏览器是否拦截了新窗口。';
  });
})();

/* ─────────────────────────────────────────────────────────────
   分页导航 — 把一页到底的长滚动拆成几个分页，手机上不用一直滑。
   注意：Google Ads 的金融服务政策要求公司身份与地址「不需点击即可见」，
   所以 footer 的法律资讯刻意放在分页之外，永远显示。
   ───────────────────────────────────────────────────────────── */
(function () {
  var bar = document.getElementById('tabbar');
  if (!bar) return;
  var btns = [].slice.call(bar.querySelectorAll('.tab-btn'));
  var panels = [].slice.call(document.querySelectorAll('[data-tab-panel]'));

  // 分页栏还能往哪边滑，就在那一边显示渐隐和箭头（样式在 brand.css）。
  var strip = bar.querySelector('.tabbar-inner');
  function markOverflow() {
    if (!strip) return;
    var max = strip.scrollWidth - strip.clientWidth;
    bar.classList.toggle('more-right', max > 4 && strip.scrollLeft < max - 4);
    bar.classList.toggle('more-left', strip.scrollLeft > 4);
  }
  if (strip) {
    strip.addEventListener('scroll', markOverflow, { passive: true });
    window.addEventListener('resize', markOverflow);
    window.addEventListener('load', markOverflow);
    markOverflow();
  }

  // 联系表格不属于任何分页：它固定在每个分页的底部。要去「联系我」就留在当前分页，滑到表格。
  function toContact(smooth) {
    var el = document.getElementById('contact');
    if (!el) return;
    var head = document.querySelector('header.nav');
    var offset = (head ? head.getBoundingClientRect().height : 70) + bar.getBoundingClientRect().height + 8;
    var top = Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - offset);
    try { window.scrollTo({ top: top, behavior: smooth ? 'smooth' : 'auto' }); } catch (e) { window.scrollTo(0, top); }
  }

  function activate(name, scroll, writeHash) {
    if (name === 'contact') {
      if (!btns.some(function (b) { return b.classList.contains('is-active'); })) activate('compare', false, false);
      if (writeHash) { try { history.replaceState(null, '', '#contact'); } catch (e) {} }
      if (scroll) toContact(true);
      return;
    }
    if (!btns.some(function (b) { return b.dataset.tab === name; })) name = 'compare';
    btns.forEach(function (b) {
      var on = b.dataset.tab === name;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    panels.forEach(function (p) { p.hidden = p.dataset.tabPanel !== name; });
    // 选中的那颗要整颗露出来，不被边缘的渐隐盖住（只滑分页栏本身，不动整个页面）。
    var on = btns.filter(function (b) { return b.dataset.tab === name; })[0];
    if (strip && on && strip.scrollWidth > strip.clientWidth) {
      var want = on.offsetLeft - (strip.clientWidth - on.offsetWidth) / 2;
      try { strip.scrollTo({ left: Math.max(0, want), behavior: 'smooth' }); } catch (e) { strip.scrollLeft = Math.max(0, want); }
    }
    /* Only stamp the URL when the visitor actually pressed a tab. The page used to write
       #compare on every load, so the address in a saved tab or on the Home Screen carried an
       anchor to the calculator and Safari jumped there on the next open (15 Dec 2026). */
    if (writeHash) { try { history.replaceState(null, '', '#' + name); } catch (e) {} }
    if (scroll) {
      // Measure the opened panel, not the tab bar: the bar is sticky, so once you have scrolled
      // down it reports its stuck position and the page never scrolled back up (13 Dec 2026).
      var panel = panels.filter(function (p) { return !p.hidden; })[0];
      var head = document.querySelector('header.nav');
      var offset = (head ? head.getBoundingClientRect().height : 70) + bar.getBoundingClientRect().height + 8;
      var top = (panel || bar).getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('.tab-btn');
    if (b) activate(b.dataset.tab, true, true);
  });
  // the header links and any in-page anchor should switch tabs, not jump
  window.showHome = function (hash) {
    var home = document.getElementById('page-home');
    if (home) home.style.display = '';
    ['svc-loan', 'svc-refinance', 'svc-lppsa', 'svc-mlta'].forEach(function (p) {
      var el = document.getElementById('page-' + p);
      if (el) el.style.display = 'none';
    });
    var name = (hash || '').replace('#', '');
    if (name === 'content') name = 'trust';
    activate(name || 'compare', true, true);
  };
  // Plain in-page links (#compare, #protection, #contact, header links...) point at panels that
  // may be hidden; open the tab instead of letting the browser jump nowhere (13 Dec 2026).
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || a.hasAttribute('data-lead')) return;
    var name = a.getAttribute('href').slice(1);
    if (name === 'content') name = 'trust';
    if (name !== 'contact' && !btns.some(function (b) { return b.dataset.tab === name; })) return;
    e.preventDefault();
    window.showHome('#' + name);
  });
  // don't let the browser drop us back where we left off; the page decides where it starts
  if ('scrollRestoration' in history) { try { history.scrollRestoration = 'manual'; } catch (e) {} }

  var initial = (location.hash || '').replace('#', '');
  // #compare is the default tab, so a hash saying so was almost certainly left by the old
  // stamping bug, not by a shared link. Clear it and start at the top; a real anchor
  // (#protection, #trust, #contact, ...) is left alone and still opens its tab.
  if (initial === 'compare') {
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    initial = '';
  }
  activate(initial === 'content' ? 'trust' : initial, false, false);
  // 带 #contact 的链接：页面排好之后滑到表格。
  if (initial === 'contact') window.addEventListener('load', function () {
    // 计算器和图片排好后页面会变高，所以多对几次位置；访客自己一动就停。
    var stop = false;
    ['wheel', 'touchstart', 'keydown'].forEach(function (ev) {
      window.addEventListener(ev, function () { stop = true; }, { passive: true, once: true });
    });
    toContact(false);
    [300, 900, 1800, 3000].forEach(function (ms) { setTimeout(function () { if (!stop) toContact(false); }, ms); });
  });
  if (!initial) {
    window.scrollTo(0, 0);
    // Safari positions the page after this script runs, so claim the top again on load
    window.addEventListener('load', function () {
      if (!location.hash) window.scrollTo(0, 0);
    });
  }
})();

/* 隐私政策与使用条款 — 马来西亚 PDPA 2010 要求收集个人资料前先给通知。
   表单会收集姓名、电话、地区与收入，所以这份通知是必要的，不只是广告平台的要求。 */
(function () {
  var dlg = document.getElementById('legal-dialog');
  if (!dlg) return;
  var TXT = {
    privacy: {
      h: '隐私政策 Privacy Notice',
      b: '<p>本通知依据马来西亚《2010年个人资料保护法令》(PDPA 2010) 提供。</p>' +
         '<h3>谁在收集</h3><p>富二贷 · Michael Liang。</p>' +
         '<h3>我们收集什么</h3><p>当你填写咨询表单并勾选同意后，我们会保存你主动提供的：姓名、联络电话、所在地区、月收入（选填）、你想咨询的项目与留言内容，以及你是从哪个平台或链接来到本站。我们不会在表单收集身份证号码或任何文件。</p>' +
         '<h3>为什么收集</h3><p>仅用于回复你的咨询、评估适合的贷款或保障方案，以及在你同意下代你向银行或保险公司提交申请。</p>' +
         '<h3>会给谁</h3><p>在处理你的申请所必要的范围内，可能提供给你所申请的银行、金融机构或保险公司。我们不会把你的资料出售或租予第三方作营销用途。</p>' +
         '<h3>储存与安全</h3><p>按下表单按钮时，资料会先保存到我们的客户管理系统，再打开 WhatsApp；即使你没有在 WhatsApp 按发送，我们也可能依这些资料联系你。资料保存在受密码保护的系统中，只有处理你个案的人员可以存取。保存期限为处理需要及法律要求的期间。</p>' +
         '<h3>你的权利</h3><p>你可以随时要求查阅、更正或删除你的个人资料，或撤回同意。请通过 WhatsApp 或电邮 <a href="mailto:pit.mortgage.michael@gmail.com">pit.mortgage.michael@gmail.com</a> 联系我们。</p>' +
         '<h3>本网站的工具</h3><p>页面上的计算器完全在你的浏览器内运算，输入的数字不会自动传送给我们，除非你按下发送按钮。</p>'
    },
    terms: {
      h: '使用条款 Terms of Use',
      b: '<h3>资讯性质</h3><p>本网站的内容、计算器与图表仅供一般参考与教育用途，不构成贷款批准、利率承诺、保险投保建议或任何投资建议。</p>' +
         '<h3>估算的局限</h3><p>所有计算结果均依你输入的数字推算，采用标准摊还公式，不含银行的个别政策、手续费、保险成本或信用评估。实际可贷额度、利率与批准结果，完全由各银行与保险公司决定。</p>' +
         '<h3>保险说明</h3><p>MRTA 与 MLTA 的图表为走势示意，不代表任何特定保单的保额表、现金价值或赔付金额。请以保险公司的产品披露文件 (PDS) 与保单条款为准。</p>' +
         '<h3>费用</h3><p>我们不向客户收取任何前期咨询费用。</p>' +
         '<h3>外部链接</h3><p>本站可能链接至银行或保险公司的公开资料页面，仅供查阅，不表示本站与该机构存在代理或合作关系。</p>'
    }
  };
  window.openLegal = function (key) {
    var t = TXT[key]; if (!t) return;
    document.getElementById('legal-h').textContent = t.h;
    document.getElementById('legal-body').innerHTML = t.b;
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  };
})();

/* ─────────────────────────────────────────────────────────────
   咨询表格 → Loan Connect（23 Dec 2026）
   两个表格按下按钮时，先把资料送进 Loan Connect 成为一个 lead，再打开 WhatsApp。
   客户就算没在 WhatsApp 按发送，Michael 也知道他来过。

   三条不能改的规矩：
   1. 绝不等服务器回复才开 WhatsApp。window.open 必须留在点击事件里同步执行，
      否则手机浏览器会当成弹窗拦掉。存得慢、存失败，WhatsApp 都照开。
   2. 这里没有任何密钥。接口只收不回（只回 ok），访客读不到任何客户资料。
   3. 来源只看 utm_source → referrer → direct，由服务器判断，这里只负责带过去。
   ───────────────────────────────────────────────────────────── */
(function () {
  var PDPA_VERSION = '2026-12-23';
  var QUEUE_KEY = 'fed_pending_enquiries';
  var SRC_KEY = 'fed_landing';
  var host = (typeof location !== 'undefined' && location.hostname) || '';
  // 本机预览连本机的测试版 Loan Connect；其他一律连正式站。刻意不接受网址参数改接口，
  // 否则别人可以做一条链接，把访客填的资料导去别的地方。
  var API = (host === 'localhost' || host === '127.0.0.1')
    ? 'http://127.0.0.1:8123/api/public/enquiry'
    : 'https://loanconnect100.com/api/public/enquiry';

  function store(kind) { try { return window[kind]; } catch (e) { return null; } }

  // 第一次进站时记下来源，之后切换分页、打开表格都用同一份。
  function landing() {
    var ss = store('sessionStorage');
    var utm = '';
    try { utm = new URLSearchParams(location.search).get('utm_source') || ''; } catch (e) {}
    // 带 utm_source 的链接永远算数：同一个分页里后来才点进来的广告链接，要盖过先前的记录。
    if (!utm) {
      try {
        var saved = ss && ss.getItem(SRC_KEY);
        if (saved) return JSON.parse(saved);
      } catch (e) {}
    }
    var first = { utm_source: utm.slice(0, 60), referrer: '', page: '' };
    try {
      first.referrer = (document.referrer || '').slice(0, 300);
      first.page = (location.pathname + location.search).slice(0, 300);
    } catch (e) {}
    try { if (ss) ss.setItem(SRC_KEY, JSON.stringify(first)); } catch (e) {}
    return first;
  }
  var LANDING = landing();

  function readQueue() {
    try { return JSON.parse(store('localStorage').getItem(QUEUE_KEY) || '[]'); } catch (e) { return []; }
  }
  function writeQueue(list) {
    try {
      var ls = store('localStorage');
      if (list.length) ls.setItem(QUEUE_KEY, JSON.stringify(list.slice(-3))); else ls.removeItem(QUEUE_KEY);
    } catch (e) {}
  }
  // 没存进去的，留在访客自己的浏览器里，下次进站补送一次；超过 7 天就丢掉。
  function remember(payload) {
    var copy = {}; Object.keys(payload).forEach(function (k) { copy[k] = payload[k]; });
    copy.late = true; copy.queued_at = Date.now();
    var list = readQueue(); list.push(copy); writeQueue(list);
  }

  function send(payload, onFail) {
    var body = JSON.stringify(payload);
    try {
      // text/plain 是「简单请求」，不需要预检，所以页面马上跳去 WhatsApp 也送得出去。
      fetch(API, {
        method: 'POST', mode: 'cors', credentials: 'omit', keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: body
      }).then(function (res) {
        // 4xx 是资料本身被拒，重送也一样；只有限流和服务器错误才值得补送。
        if (!res.ok && (res.status === 429 || res.status >= 500) && onFail) onFail();
      }).catch(function () { if (onFail) onFail(); });
      return true;
    } catch (e) {
      try {
        if (navigator.sendBeacon && navigator.sendBeacon(API, new Blob([body], { type: 'text/plain;charset=UTF-8' }))) return true;
      } catch (e2) {}
      if (onFail) onFail();
      return false;
    }
  }

  window.saveLead = function (data) {
    try {
      if (!data || data.pdpa_consent !== true) return false;   // 没同意就不存
      var payload = {
        name: data.name || '', phone: data.phone || '', area: data.area || '',
        income: data.income || '', service: data.service || '', message: data.message || '',
        form: data.form || '', website: data.website || '',
        pdpa_consent: true, pdpa_version: PDPA_VERSION,
        utm_source: LANDING.utm_source, referrer: LANDING.referrer, page: LANDING.page
      };
      return send(payload, function () { remember(payload); });
    } catch (e) { return false; }                               // 无论如何不能挡住 WhatsApp
  };

  // 补送上次没存成功的。
  try {
    var waiting = readQueue().filter(function (p) { return p && Date.now() - (p.queued_at || 0) < 7 * 864e5; });
    writeQueue([]);
    waiting.forEach(function (p) {
      var again = p; delete again.queued_at;
      send(again, function () { remember(again); });
    });
  } catch (e) {}
})();

/* ─────────────────────────────────────────────────────────────
   办理流程的房子 — 每个步骤滚进视线，房子就盖高一层。
   用线条画，不用金币或钞票：持牌顾问的网站不该长得像致富广告，
   而且「钱从天上掉下来」这类画面在广告审核里本来就会被当成结果承诺。
   ───────────────────────────────────────────────────────────── */
(function () {
  var fig = document.querySelector('.build');
  if (!fig) return;
  // measure each stroke so the draw-on reveals at its own natural length
  fig.querySelectorAll('path, rect, circle').forEach(function (el) {
    var len = 340;
    try { if (el.getTotalLength) len = Math.ceil(el.getTotalLength()); } catch (e) {}
    if (el.tagName === 'rect') len = (el.width.baseVal.value + el.height.baseVal.value) * 2;
    if (el.tagName === 'circle') len = Math.ceil(2 * Math.PI * el.r.baseVal.value);
    el.style.setProperty('--len', len);
  });

  var rows = [].slice.call(document.querySelectorAll('.flow-row[data-build]'));
  var CAP = {
    1: ['咨询与评估', 'Consultation'], 2: ['方案规划', 'Planning'],
    3: ['文件提交', 'Submission'],     4: ['审核跟进', 'Under review'],
    5: ['批准完成 · 交钥匙', 'Approved — keys in hand']
  };
  var stage = 0;
  function setStage(n) {
    if (n === stage) return;
    stage = n;
    fig.dataset.stage = n;
    var c = CAP[n];
    if (c) {
      fig.querySelector('.bc-zh').textContent = c[0];
      fig.querySelector('.bc-en').textContent = c[1];
    }
    rows.forEach(function (r) { r.classList.toggle('pending', +r.dataset.build > n); });
  }
  fig.dataset.stage = '0';
  rows.forEach(function (r) { r.classList.add('pending'); });

  /* The house used to rise with the scroll, which meant that on a phone all five
     rows were on screen at once and it jumped straight to the end. demo.js runs
     it on its own clock now, in step with the WhatsApp updates beside it. */
  window.__buildSetStage = setStage;
})();
