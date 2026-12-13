const assert = require('node:assert/strict');
const test = require('node:test');
const { readFileSync, existsSync } = require('node:fs');
const html = readFileSync('index.html','utf8');
const css = readFileSync('professional.css','utf8');
const i18n = readFileSync('i18n.js','utf8');
test('mortgage-first first screen with portrait, direct WhatsApp, and calculator', () => {
 const h = html.match(/<section class="hero">[\s\S]*?<\/section>/)[0];
 assert.match(h, /买房或转贷，/); assert.match(h, /assets\/original-2.jpg/);
 assert.match(h, /class="btn btn-primary" href="https:\/\/wa.me\/60174648113\?text=[^"]+"[^>]*>\s*<svg/);
 assert.doesNotMatch(h.match(/<a class="btn btn-primary"[^>]*>/)[0], /data-lead/);
 assert.match(h, /href="#compare"/); assert.ok(existsSync('assets/original-2.jpg'));
});
test('all three languages and core tools stay accessible', () => {
 for (const l of ['zh','en','ms']) assert.match(html,new RegExp('data-lang="'+l+'"'));
 assert.match(i18n, /"买房或转贷，":\{en:[^\n]+ms:/);
 assert.match(html,/data-tab="protection"/); assert.match(html,/data-tab="compare"/);
 assert.match(css,/\.hero-ctas \.btn\s*\{[^}]*min-height: ?44px/);
});
test('public canonical stays unchanged and sticky contact is a direct link', () => {
 assert.match(html, /rel="canonical" href="https:\/\/fuerdai-mortgage.web.app\//);
 assert.match(html, /class="contact-dock"[^\n]*href="https:\/\/wa.me\/60174648113/);
});
test('nav, hero, and dock open the exact public number without invoking a form', () => {
 const links = [...html.matchAll(/<a class="(?:nav-cta|btn btn-primary)" href="(https:\/\/wa\.me\/[^"]+)"[^>]*>/g)];
 assert.equal(links.length, 3);
 for (const link of links) {
   assert.equal(new URL(link[1]).pathname,'/60174648113');
   assert.doesNotMatch(link[0], /data-lead|onclick/);
   assert.match(link[0], /rel="noopener"/);
 }
 assert.match(html, /<dialog id="quick-contact"/);
 assert.match(html, /href="professional\.css\?v=20261203-landing"/);
 assert.match(html, /src="i18n\.js\?v=20261213-en3"/);
});
test('switching to English and BM translates the headline and sticky CTA, then restores Chinese', () => {
 const vm = require('node:vm');
 const text = input => ({nodeValue:input});
 const nodes = [text('买房或转贷，'),text('先把房贷算清楚。'),text('WhatsApp 咨询 ↗'),text('算月供')];
 const profiles = [{nodes:nodes.slice(0,2)},{nodes:nodes.slice(2)}].map(x=>({...x,querySelectorAll(){return [];}}));
 const document = {readyState:'complete',documentElement:{},createTreeWalker(el){let i=0;return {nextNode:()=>el.nodes[i++]};},
   querySelectorAll(selector){return selector.includes('.contact-dock') ? profiles : [];},addEventListener(){}};
 const window={};
 vm.runInNewContext(i18n,{window,document,localStorage:{getItem(){return 'zh';},setItem(){}},NodeFilter:{SHOW_TEXT:4}});
 window.setLang('en');
 assert.deepEqual(nodes.map(n=>n.nodeValue),['Buying or refinancing?','Start with the loan numbers.','Chat on WhatsApp ↗','Calculator']);
 assert.equal(document.documentElement.lang,'en-MY');
 window.setLang('ms');
 assert.deepEqual(nodes.map(n=>n.nodeValue),['Nak beli rumah atau refinance?','Kira pinjaman dulu.','Chat di WhatsApp ↗','Kalkulator']);
 assert.equal(document.documentElement.lang,'ms-MY');
 window.setLang('zh');
 assert.deepEqual(nodes.map(n=>n.nodeValue),['买房或 Refinance，','先把 Loan 算清楚。','WhatsApp 咨询 ↗','算月供']);
});
