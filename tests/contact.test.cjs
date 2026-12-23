const {readFileSync}=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');

function run({search='',referrer='',fetchImpl,localData={}}={}){
  const elements={};
  function element(id){ return elements[id] ||= {value:'',checked:false,textContent:'',handlers:{},attrs:{},focus(){},addEventListener(type,handler){this.handlers[type]=handler;},setAttribute(k,v){this.attrs[k]=v;},removeAttribute(k){delete this.attrs[k];}}; }
  const button=element('button');button.dataset={lead:'MRTA / MLTA 比较'};
  const dialog=element('quick-contact');dialog.showModal=()=>{dialog.open=true};dialog.close=()=>{dialog.open=false;dialog.handlers.close()};
  const opened=[],posts=[];
  const mem=(data)=>({getItem:k=>k in data?data[k]:null,setItem:(k,v)=>{data[k]=String(v)},removeItem:k=>{delete data[k]}});
  const local={...localData};
  const windowObj={open:(...args)=>opened.push(args),sessionStorage:mem({}),localStorage:mem(local)};
  const fetchStub=fetchImpl||((url,opts)=>{posts.push({url,opts,body:JSON.parse(opts.body)});return Promise.resolve({ok:true,status:200});});
  vm.runInNewContext(readFileSync('contact.js','utf8'),{
    document:{referrer,getElementById:id=> /^quick-(contact|form|name|phone|interest|error|pdpa|website)$/.test(id) ? element(id) : null,
      querySelector:selector=>selector === '.dialog-close' ? element('close') : null,
      querySelectorAll:selector=>selector === '[data-lead]' ? [button] : []},
    window:windowObj,location:{hostname:'fuerdai-mortgage.web.app',pathname:'/',search},
    URLSearchParams,fetch:(u,o)=>{ if(fetchImpl) posts.push({url:u,opts:o,body:JSON.parse(o.body)}); return fetchStub(u,o); },
    navigator:{},Blob,Date,JSON,Promise,Object
  });
  return {element,button,dialog,opened,posts,local,windowObj,
    submit:()=>element('quick-form').handlers.submit({preventDefault(){}})};
}

(async()=>{
  // 1. routing, validation, consent, encoding, close
  let t=run({search:'?utm_source=ig',referrer:'https://l.instagram.com/'});
  t.button.handlers.click({preventDefault(){}});
  assert.equal(t.dialog.open,true);
  assert.equal(t.element('quick-interest').value,'MRTA / MLTA 比较');
  t.element('quick-name').value='   ';t.element('quick-phone').value='0123456789';t.submit();assert.equal(t.opened.length,0);
  t.element('quick-name').value='Test & 测试';t.element('quick-phone').value='123';t.submit();assert.equal(t.opened.length,0);
  assert.equal(t.element('quick-phone').attrs['aria-invalid'],'true');
  // consent box starts unticked: nothing is saved and WhatsApp does not open
  t.element('quick-phone').value='+60 12-345 6789';t.submit();
  assert.equal(t.opened.length,0);assert.equal(t.posts.length,0);
  assert.match(t.element('quick-error').textContent,/同意/);
  // ticked: saved first, then WhatsApp opens in the same click, message unchanged
  t.element('quick-pdpa').checked=true;t.submit();
  assert.equal(t.posts.length,1);assert.equal(t.opened.length,1);
  const post=t.posts[0];
  assert.equal(post.url,'https://loanconnect100.com/api/public/enquiry');
  assert.equal(post.opts.keepalive,true);assert.equal(post.opts.credentials,'omit');
  assert.match(post.opts.headers['Content-Type'],/^text\/plain/);
  assert.deepEqual({name:post.body.name,phone:post.body.phone,service:post.body.service,form:post.body.form,pdpa:post.body.pdpa_consent,utm:post.body.utm_source,ref:post.body.referrer,page:post.body.page},
    {name:'Test & 测试',phone:'+60 12-345 6789',service:'MRTA / MLTA 比较',form:'quick',pdpa:true,utm:'ig',ref:'https://l.instagram.com/',page:'/?utm_source=ig'});
  assert.ok(post.body.pdpa_version);
  assert.equal('ic' in post.body,false);
  const url=new URL(t.opened[0][0]);assert.equal(url.hostname,'wa.me');assert.equal(url.pathname,'/60187685303');
  assert.match(url.searchParams.get('text'),/^Hi Michael, 我想预约初步咨询。/);
  assert.match(url.searchParams.get('text'),/Test & 测试/);assert.match(url.searchParams.get('text'),/MRTA \/ MLTA 比较/);
  assert.equal(t.opened[0][2],'noopener');
  t.element('close').handlers.click();assert.equal(t.dialog.open,false);

  // 2. no utm: source fields are left for the server (referrer, else direct)
  t=run({});t.element('quick-name').value='A';t.element('quick-phone').value='0123456789';t.element('quick-pdpa').checked=true;t.submit();
  assert.equal(t.posts[0].body.utm_source,'');assert.equal(t.posts[0].body.referrer,'');

  // 3. saving throws: WhatsApp still opens, the enquiry waits in the browser
  t=run({fetchImpl:()=>{throw new Error('blocked')}});
  t.element('quick-name').value='A';t.element('quick-phone').value='0123456789';t.element('quick-pdpa').checked=true;t.submit();
  assert.equal(t.opened.length,1);
  assert.equal(JSON.parse(t.local.fed_pending_enquiries).length,1);

  // 4. saving is rejected by the network or the server is down: same
  for(const impl of [()=>Promise.reject(new Error('offline')),()=>Promise.resolve({ok:false,status:503}),()=>new Promise(()=>{})]){
    t=run({fetchImpl:impl});
    t.element('quick-name').value='A';t.element('quick-phone').value='0123456789';t.element('quick-pdpa').checked=true;t.submit();
    assert.equal(t.opened.length,1);
  }
  t=run({fetchImpl:()=>Promise.resolve({ok:false,status:503})});
  t.element('quick-name').value='A';t.element('quick-phone').value='0123456789';t.element('quick-pdpa').checked=true;t.submit();
  await new Promise(r=>setTimeout(r,5));
  const queued=JSON.parse(t.local.fed_pending_enquiries);
  assert.equal(queued.length,1);assert.equal(queued[0].late,true);
  // a refused (400) enquiry is not queued: resending it would be refused again
  t=run({fetchImpl:()=>Promise.resolve({ok:false,status:400})});
  t.element('quick-name').value='A';t.element('quick-phone').value='0123456789';t.element('quick-pdpa').checked=true;t.submit();
  await new Promise(r=>setTimeout(r,5));
  assert.equal(t.local.fed_pending_enquiries,undefined);

  // 5. next visit resends what was waiting, marked late, and clears the queue
  t=run({localData:{fed_pending_enquiries:JSON.stringify(queued)}});
  assert.equal(t.posts.length,1);assert.equal(t.posts[0].body.late,true);assert.equal(t.posts[0].body.queued_at,undefined);
  await new Promise(r=>setTimeout(r,5));
  assert.equal(t.local.fed_pending_enquiries,undefined);
  // older than 7 days: dropped, not sent
  t=run({localData:{fed_pending_enquiries:JSON.stringify([{...queued[0],queued_at:Date.now()-8*864e5}])}});
  assert.equal(t.posts.length,0);

  // 6. no secrets and no reading in the page code
  const src=readFileSync('contact.js','utf8')+readFileSync('index.html','utf8');
  assert.doesNotMatch(src,/api[_-]?key\s*[:=]\s*['"][A-Za-z0-9_\-]{16,}|Bearer\s+[A-Za-z0-9]|secret\s*[:=]\s*['"]/i);
  assert.equal((src.match(/loanconnect100\.com/g)||[]).length,1);
  console.log('Contact form: validation, consent, save-then-WhatsApp, source, failure and retry checks passed; nothing left the machine.');
})().catch(e=>{console.error(e);process.exit(1)});
