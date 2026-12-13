const test=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {runInNewContext}=require('node:vm');
const html=readFileSync('index.html','utf8');
function harness(initial='zh'){
  const fields={},nodes=[{nodeValue:html.match(/<p class="calc-note">(示例利率[^<]+)/)[1]}],domReady=[];
  function el(id){return fields[id]||=( {value:'',textContent:'',validity:{valid:true},handlers:{},
    setAttribute(){},addEventListener(k,v){this.handlers[k]=v;},dispatchEvent(){} });}
  const values={'amount':600000,'a-rate':4.3,'a-years':30,'b-rate':3.9,'b-years':30};
  for(const [k,v] of Object.entries(values)) el('compare-'+k).value=String(v);
  const panel={querySelectorAll(){return [];}};
  const document={readyState:'loading',documentElement:{lang:'zh-CN'},
    getElementById(id){return id==='prot-chart'?null:el(id);},
    querySelectorAll(sel){return sel.includes('#compare')?[panel]:[];},
    createTreeWalker(){let i=0;return {nextNode:()=>nodes[i++]};},
    addEventListener(k,v){if(k==='DOMContentLoaded') domReady.push(v);}};
  const window={goToContact(){},showHome(){}};
  const ctx={document,window,NodeFilter:{SHOW_TEXT:4},Event:function(){},
    localStorage:{getItem(){return initial;},setItem(){}}};
  for(const f of ['i18n.js','comparison.js']) runInNewContext(readFileSync(f,'utf8'),ctx);
  domReady.forEach(cb=>cb());
  return {window,el,warning:nodes[0],field(name,value){const n=el('compare-'+name);n.value=String(value);n.handlers.input();}};
}
test('saved language, manual switches, input recalculation and consultation summary follow locale without changing money',()=>{
 const h=harness('en'); const out=id=>h.el('compare-'+id).textContent;
 assert.equal(out('a-monthly'),'RM 2,969.23'); assert.equal(out('b-monthly'),'RM 2,830.01');
 assert.match(out('difference'),/Option B.*RM 139\.22/); assert.match(out('cost'),/excluding fees/i);
 assert.match(h.warning.nodeValue,/not bank quotes/i);
 h.field('b-years',35); assert.match(out('cost'),/longer repayment term/);
 h.el('compare-share').handlers.click();
 assert.match(h.el('svc-msg').value,/not a bank quote[\s\S]*longer repayment term/);
 h.window.setLang('ms'); assert.match(out('difference'),/Pilihan B/); assert.match(out('cost'),/tidak termasuk fi/);
 assert.match(h.warning.nodeValue,/bukan sebut harga bank/);
 h.window.setLang('zh'); assert.match(out('difference'),/方案 B/); assert.match(out('cost'),/方案 B 延长/);
 h.el('compare-reset').handlers.click(); assert.doesNotMatch(out('cost'),/方案 B 延长/);
});
test('tie, invalid and blank values and higher B costs remain clear in the chosen language',()=>{
 const h=harness('ms'); const out=id=>h.el('compare-'+id).textContent;
 h.field('b-rate',4.3); assert.match(out('difference'),/sama/); assert.match(out('cost'),/sama/);
 h.field('b-years',''); assert.match(out('difference'),/Masukkan/); assert.equal(out('cost'),''); assert.equal(out('a-monthly'),'—');
 assert.equal(h.el('compare-share').disabled,true);
 h.field('b-years',4.5); assert.match(out('difference'),/tahun penuh/);
 h.field('b-years',30); h.field('b-rate',6); assert.match(out('difference'),/lebih tinggi/); assert.match(out('cost'),/meningkat/);
 assert.equal(h.el('compare-share').disabled,false);
});
test('public footer contains the company and real contact, but no internal placeholder',()=>{
 assert.doesNotMatch(html,/待填写|data-needs-fill="1"/);
 assert.match(html,/富二贷 · Michael Liang/); // 13 Dec 2026: Michael moved the site to his own brand, company name removed at his request
 assert.match(html,/mailto:pit\.mortgage\.michael@gmail\.com/);
});
