/* บอทช่วยเล่นสำหรับทดสอบ: กดปุ่มจริงบนหน้าจอ ใช้เซฟแยก แล้วจดปัญหาที่เจอ เปิดจาก ตั้งค่า > บอททดสอบ หรือเติม ?bot ท้ายลิงก์ */
(()=>{
const X=D.X,$=q=>document.querySelector(q),all=(q,r=document)=>[...r.querySelectorAll(q)],esc=x=>String(x).replace(/[<>&]/g,'');
const STY=[['good','เล่นเก่ง'],['easy','เล่นสบาย ๆ'],['wild','กดมั่ว']],SPD=[['see','ดูทัน'],['fast','เร็ว'],['max','เร็วสุด']],LIM=[[10,'10 สัปดาห์'],[30,'30 สัปดาห์'],[60,'60 สัปดาห์'],[0,'ไม่หยุด']];
/* ปุ่มที่บอทห้ามกด: ล้างเซฟ รหัสเซฟ และการตั้งค่า */
const NO=new Set('reset reset1 code copy imp imp1 menu mute auto sp botm botgo'.split(' '));
/* ปุ่มที่กดแล้วหน้าจออาจเหมือนเดิมได้ตามปกติ */
const QUIET=new Set('tab room back bld close zoom pet rent stall talk prj'.split(' '));
let B=null,box=null,timer=0;
const S=()=>G.S,day=()=>D.day(S()),clock=()=>`${X.calT(X.wk(S()))} ${X.wd(S().t)}`;
const issue=(k,x)=>{const o=B.bad[k];if(o){o.n++;return}B.bad[k]={x,n:1,at:clock(),lv:S().lv,ct:S().ct,by:B.last};if(B.halt)stop('หยุดเพราะเจอปัญหา')};
const btns=(a,g,r=document)=>all(`[data-act="${a}"]`+(g==null?'':`[data-arg="${g}"]`),r).filter(e=>!e.disabled);
const shot=()=>JSON.stringify({...S(),last:0})+$('#panel').innerHTML.length+$('#dlg').innerHTML+$('#ov').hidden+$('#toast').textContent;
/* กดปุ่มจริง แล้วตรวจผลทันที */
const press=e=>{const a=e.dataset.act,g=e.dataset.arg,l=(e.getAttribute('aria-label')||e.textContent).trim().replace(/\s+/g,' ').slice(0,60),q=QUIET.has(a)?null:shot();
 B.last=l+' ['+a+(g?' '+g:'')+']';B.n++;B.acts[a]=(B.acts[a]||0)+1;
 e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));
 if(q!==null&&q===shot()){issue('dead-'+a+(g||'').split('.')[0],'กดแล้วไม่มีอะไรเกิดขึ้น: '+B.last);B.ban[a+g]=1}check()};
const hit=(a,g,r)=>{const e=btns(a,g,r)[0];if(e)press(e);return!!e};
const tab=k=>{const e=btns('tab',k,$('#nav'))[0];if(e)press(e);else issue('nav-'+k,'ไม่พบปุ่มเมนู '+k)};
const room=i=>{const e=$(`#sc [data-act=room][data-arg="${i}"]`);if(e)press(e);else issue('room','แตะห้องในฉากไม่ได้ ห้อง '+D.num(i))};
/* ปุ่มที่กติกาบอกว่าซื้อได้ ต้องกดได้บนหน้าจอด้วย */
const must=(a,g,n)=>{if(hit(a,g,$('#panel')))return true;B.ban[a+(g==null?'':g)]=1;issue('miss-'+a,`เงินพอและเปิดแล้ว แต่กดปุ่มไม่ได้: ${n}`);return false};
const check=()=>{const s=S(),h=D.hap(s);if(!Number.isFinite(s.cash)||s.cash<0)issue('cash','เงินผิดปกติ: '+s.cash);if(!Number.isFinite(s.rep)||s.rep<0)issue('rep','ชื่อเสียงผิดปกติ: '+s.rep);if(!Number.isFinite(s.gem)||s.gem<0)issue('gem','เพชรผิดปกติ: '+s.gem);
 if(!(h>=0&&h<=100))issue('hap','ความสุขเฉลี่ยผิดปกติ: '+h);if(Object.keys(s.hr).length>X.hslot(s))issue('hr','พนักงานเกินจำนวนที่จ้างได้');
 for(const q of['#panel','#dlg','#strip','#top','#toast']){const m=$(q).textContent.match(/.{0,25}(undefined|NaN|\[object|Infinity).{0,25}/);if(m)issue('txt'+q,'ข้อความเสียบนหน้าจอ: '+m[0])}
 if(s.ev)B.see.ev[s.ev.k]=1;if(s.scn)B.see.scn[s.scn.k]=1;if(s.rv.m)B.see.mv[s.rv.m.k]=1;if(s.fe)B.see.fe[s.fe.k]=1;if(s.fm)B.see.fm[s.fm.k]=1;if(s.sit)B.see.sit[s.sit.k]=1;for(const k in s.hr)B.see.hr[k]=1;for(const r of s.rooms){if(r.sh)B.see.fs[r.sh.k]=1;for(const k in s.xt)B.see.xt[k]=1;for(const k in s.shp)B.see.shp[k]=1;if(r.t){B.see.ten[r.t.k]=1;B.see.gen[X.gen(r.t)]=1}}for(const k in s.pj)if(s.pj[k])B.see.pj[k]=1};
const layout=()=>{for(const q of['#panel','#dlg','#nav']){const e=$(q);if(e.offsetParent!==null&&e.scrollWidth>e.clientWidth+1)issue('wide'+q,`เนื้อหาล้นจอด้านข้างที่ ${q} กว้าง ${innerWidth}`)}};
/* เซฟแล้วโหลดกลับมา ค่าสำคัญต้องเท่าเดิม */
const so=o=>Object.keys(o).sort().map(k=>k+o[k]).join();
const saveOk=()=>{const s=S(),o=D.load(JSON.parse(JSON.stringify(s))),f=q=>({เงิน:Math.round(q.cash),เพชร:q.gem,ระดับ:q.lv,สาขา:q.ct,ผู้เช่า:D.occ(q),ห้อง:D.built(q),ชั้น:q.fl,ต่อเติม:so(q.xt),แต่งตึก:[q.bd.sh,q.bd.pt,so(q.bd.on),so(q.bd.own)].join(' '),พนักงาน:Object.keys(q.hr).sort().join(),ร้าน:q.rooms.map(r=>r.sh?r.sh.k+r.sh.l:'').join(),สมุดสะสม:Object.keys(q.col).length});if(!o)return issue('save','โหลดเซฟไม่ได้');const a=f(s),b=f(o);for(const k in a)if(a[k]!==b[k])issue('save-'+k,`เซฟแล้วค่าเปลี่ยน ${k}: ${a[k]} เป็น ${b[k]}`)};
const newDay=()=>{const s=S(),n=day();if(n===B.day)return;B.day=n;B.ban={};B.days++;saveOk();layout();const k=s.ct+'-'+s.lv;if(!B.lv[k])B.lv[k]=B.days;B.log.push([B.days,D.CT[s.ct].n,s.lv,Math.round(s.cash),s.sum?Math.round(D.net(s.sum)):0,D.hap(s),D.occ(s)+'/'+(D.built(s)-X.fsN(s))]);if(B.log.length>400)B.log.shift();
 if(B.lim&&B.days>=B.lim)stop('ครบ '+B.lim+' สัปดาห์แล้ว')};
/* ---------- เลือกปุ่มในหน้าต่าง ---------- */
const dialog=()=>{const l=all('#dlg [data-act]').filter(e=>!e.disabled&&!NO.has(e.dataset.act)),w=B.sty==='wild';
 if(!l.length){issue('trap','หน้าต่างไม่มีปุ่มที่กดได้ ผู้เล่นจะติด: '+$('#dh').textContent);G.close();return}
 let c=l.filter(e=>e.dataset.act!=='close'&&(w||!['fire1','fsx1'].includes(e.dataset.act)));
 if(!w){const o=c.filter(e=>e.dataset.act==='open');if(o.length)return press(o[0]);c=c.filter(e=>e.dataset.act!=='go'||S().lv>3&&D.R()<.15);const f=c.filter(e=>e.dataset.act==='fsgo');if(f.length)c=[f[0]]}
 const x=l.find(e=>e.dataset.act==='close');if(!c.length||x&&D.R()<(w?.3:.04))return press(x||l[0]);
 press(!w&&D.R()<.55?c[0]:D.pick(c))};
/* ---------- วิธีเล่น ---------- */
const buys=s=>{const c=[],full=D.occ(s)+X.fsN(s)>=D.built(s)-1,add=(w,p,go,a,g,n)=>c.push({w,p,go,a,g,n}),e=s.rooms.findIndex(r=>r.b&&!r.t&&!r.sh);
 for(const k in X.FS){const i=X.find(s,k),n=X.FS[k].n;if(i>=0){const p=X.fsCost(s,k,s.rooms[i].sh.l);if(s.rooms[i].sh.l<X.fsMax(s))add(p*.7,p,()=>tab('shop'),'fsup',i,n)}else if(e>=0&&s.lv>=X.FS[k].lv){const p=X.fsCost(s,k);add(p*.8,p,()=>tab('shop'),'fs',k,n)}}
 s.rooms.forEach((r,i)=>{const n='ห้อง '+D.num(i);if(!r.b){if(Math.floor(i/5)<D.floors(s)&&full){const p=D.roomCost(s,i);add(p,p,()=>room(i),'build',i,n)}return}if(r.sh)return;const q=D.Q[r.q+1];if(q&&s.lv>=q.lv){const p=D.qc(s,r.q+1);add(p*1.1,p,()=>room(i),'q',i,n)}if(r.t&&!r.y&&s.lv>1){const k=D.CH[r.t.k].like[0],p=D.yc(s,k);add(p*1.8,p,()=>room(i),'sty',i+'.'+k,n)}});
 for(const k in D.UP)if(s.up[k]<D.upMax(s,k)&&s.lv>=(D.UP[k].lv||1)){const p=D.price(D.UP[k].c*D.mul(s),s.up[k]);add(p*(k==='lift'?.3:1),p,()=>tab(k==='maid'||k==='guard'?'hr':'dorm'),'up',k,D.UP[k].n)}
 for(const k in D.SH)if(s.lv>=(D.SH[k].lv||1)&&s.sh[k].l<X.shMax(s)){const p=D.price(D.SH[k].c*D.mul(s),s.sh[k].l);add(p*.7,p,()=>tab('shop'),'sh',k,D.SH[k].n)}
 {const go=()=>{tab('dorm');hit('bld',null,$('#panel'))};if(full&&s.fl<X.MF&&D.built(s)>=s.fl*5-2)add(X.flCost(s)*.6,X.flCost(s),go,'flr','','ต่อชั้น');for(const k in X.XT)if((s.xt[k]||0)<3&&!X.xtNo(s,k)){const p=X.xtCost(s,k);add(p*1.2,p,go,'xt',k,X.XT[k].n)}for(const k in X.DC)if(!s.bd.own[k]){const p=X.dcCost(s,k);add(p*1.8,p,go,'dec',k,X.DC[k].n)}for(const k in X.PT)if(k&&!s.bd.own['p-'+k]){const p=X.ptCost(s,k);add(p*2.5,p,go,'pt',k,X.PT[k].n)}for(const k in X.SHP)if(!s.shp[k]&&!X.shpNo(s,k)&&s.gem>=X.SHP[k].g+5)add(1e3,0,go,'shp',k,X.SHP[k].n)}
 return c.filter(b=>!B.ban[b.a+b.g]).sort((a,b)=>a.w-b.w)[0]};
const scan=function*(k,acts,p=1){if(!acts.some(a=>D.R()<p))return;tab(k);yield;for(const a of acts){let z=0;while(z++<3){const l=btns(a,null,$('#panel'));if(!l.length||D.R()>p)break;const e=D.pick(l);press(e);yield}}};
const round=function*(){const s=S,ez=B.sty==='easy';
 for(const a of['ev','lv','sit','rv','fm','fe','bigdone','arc','chat','scn'])if(hit(a,null,$('#strip')))yield;
 if(D.canLv(s())){tab('dorm');yield;if(D.canLv(s())&&must('lv',null,'เลื่อนระดับ'))yield}
 for(const a of['late','fix','stall','rent','scn','arc','fm'])for(let z=0;z<(a==='rent'?2:6)&&(!ez||D.R()<.6)&&hit(a,null,$('#bub'));z++)yield;
 yield*scan('ten',['in',...(D.occ(s())+X.fsN(s())<D.built(s())&&!s().app.length?['ad']:[])]);
 for(let z=0;z<(ez?2:5);z++){const b=buys(s());if(!b||b.p>s().cash)break;b.go();yield;if(!must(b.a,b.g,b.n))break;yield}
 const o=s().rooms.map((r,i)=>i).filter(i=>s().rooms[i].t&&s().rooms[i].t.tk!==day());for(let z=0;z<(ez?1:3)&&o.length;z++){const i=o.splice(D.rnd(0,o.length-1),1)[0];room(i);yield;for(const a of['talk','sec','spy'])if((a!=='spy'||D.R()<.3)&&hit(a,i,$('#panel')))yield}
 const c=s().cash;yield*scan('hr',['hr',...(s().lv>2&&c>5e4&&!s().mgr?['mgr']:[]),...(D.R()<.3?['train']:[])],.6);
 yield*scan('shop',['pj','fur'],.35);yield*scan('mis',['mis','wmis',...(s().big?[]:['big'])],.5);
 if(s().lv>1){const o=s();if(X.rvOn(o)&&(Object.keys(X.AT).some(k=>X.atOk(o,k))||X.rvCan(o)))yield*scan('rank',['buyrv','at'],.7);if(o.cash>X.adC(o)*8)yield*scan('rank',['ads'],.6)}
 if(D.R()<.12){tab('dorm');yield;hit(D.pick(['shrine','lot']),null,$('#panel'));yield}
 yield;
 if(D.nextCt(s())&&s().lv>3&&s().cash>=D.CT[D.nextCt(s())].c){tab('dorm');yield;hit('city',null,$('#panel'));yield}
 if(D.R()<.1){tab(D.pick(['col','rank']));yield}};
const wild=function*(){for(let z=0;z<14;z++){const l=all('[data-act]').filter(e=>!e.disabled&&!NO.has(e.dataset.act)&&!e.closest('#ov'));const a=D.pick([...new Set(l.map(e=>e.dataset.act))]);press(D.pick(l.filter(e=>e.dataset.act===a)));yield}};
/* หนึ่งจังหวะ = ปิดหน้าต่าง หรือกดหนึ่งปุ่ม หรือปล่อยเวลาเดินเมื่อทำครบรอบ */
const step=()=>{if(G.MOD){if(++B.md>40){issue('loop','หน้าต่างเด้งซ้ำไม่จบ: '+$('#dh').textContent);B.md=0;G.close();return}return dialog()}B.md=0;
 if(!B.gen){if(B.spd==='see'){if(S().t<B.next)return}else G.adv(B.next-S().t);check();newDay();if(!B.on||G.MOD)return;B.gen=(B.sty==='wild'?wild:round)()}
 if(B.gen.next().done){B.gen=null;B.next=S().t+(B.sty==='easy'?6:2)}};
const loop=()=>{if(!B||!B.on)return;const t0=performance.now(),ms={see:0,fast:12,max:70}[B.spd];
 try{if(S().ct!==B.ct){B.ct=S().ct;B.next=Math.min(B.next,S().t+2)}G.SP=B.spd==='see'?8:0;do step();while(B.on&&performance.now()-t0<ms)}catch(e){issue('bot-'+e.message,'โค้ดหยุดกลางทาง: '+e.message);B.gen=null}
 B.ms+=performance.now()-t0;paint();if(B.on)timer=setTimeout(loop,B.spd==='see'?450:B.spd==='fast'?60:20)};
const stop=x=>{B.on=0;B.why=x;clearTimeout(timer);G.SP=0;paint()};
const go=()=>{if(B.lim&&B.days>=B.lim){B.lim=0}B.on=1;B.why='';B.next=Math.min(B.next,S().t+2);loop()};
/* ---------- รายงาน ---------- */
const miss=(o,a,n)=>{const l=Object.keys(a).filter(k=>!o[k]);return`${n} ${Object.keys(a).length-l.length}/${Object.keys(a).length}`+(l.length&&l.length<=8?' ยังไม่เจอ: '+l.map(k=>a[k].n&&typeof a[k].n==='string'?a[k].n.replace(/\{.*?\}/g,'…'):k).join(', '):'')};
const cover=()=>[miss(B.see.ev,D.EV,'เหตุการณ์ป่วน'),miss(B.see.sit,D.SIT,'สถานการณ์หอ'),miss(B.see.hr,X.JB,'ตำแหน่งพนักงาน'),miss(B.see.fs,X.FS,'ร้านบนชั้น'),miss(B.see.pj,X.PJ,'โครงการใหญ่'),miss(B.see.ten,D.CH,'แบบผู้เช่า'),miss(B.see.mv,X.MV,'แผนเสี่ยเล้ง'),miss(B.see.fe,X.FE,'เทศกาล'),miss(B.see.fm,X.FM,'เรื่องครอบครัว'),miss(B.see.xt,X.XT,'ส่วนต่อเติม'),miss(B.see.shp,X.SHP,'ทรงตึก'),miss(B.see.gen,X.GN,'เพศผู้เช่า')];
const text=()=>{const l=Object.values(B.bad),nm=q=>STY.find(x=>x[0]===q)[1];return['รายงานบอททดสอบ หอพักมหาสนุก',`วิธีเล่น: ${nm(B.sty)} จอ ${innerWidth}x${innerHeight}`,`เล่นไป ${B.days} สัปดาห์ในเกม กด ${B.n} ครั้ง`,`ตอนนี้: ${D.CT[S().ct].n} ระดับ ${S().lv} เงิน ${D.fmt(S().cash)} สุข ${D.hap(S())}%`,'',`ปัญหาที่เจอ ${l.length} แบบ`,...l.map((o,i)=>`${i+1}. ${o.x} (${o.n} ครั้ง ครั้งแรก ${o.at} ${D.CT[o.ct].n} ระดับ ${o.lv} หลังกด ${o.by})`),'','สิ่งที่ได้ทดสอบ',...cover(),'','ถึงแต่ละระดับในสัปดาห์ที่',...Object.keys(B.lv).map(k=>{const[c,v]=k.split('-');return`${D.CT[c].n} ระดับ ${v}: สัปดาห์ที่ ${B.lv[k]}`}),'','จำนวนครั้งที่กดแต่ละปุ่ม',Object.entries(B.acts).sort((a,b)=>b[1]-a[1]).map(a=>a.join(' ')).join(', '),'','สัปดาห์,สาขา,ระดับ,เงิน,กำไรสัปดาห์ก่อน,สุข,ผู้เช่า',...B.log.slice(-60).map(r=>r.join(','))].join('\n')};
/* ---------- แผงควบคุม ---------- */
const css=`#bot{position:fixed;z-index:15;width:min(330px,calc(100% - 16px));background:#fff;border-radius:14px;box-shadow:0 0 0 3px var(--blue),0 7px 0 #1d2b4a3d;overflow:auto;font-size:15px;line-height:1.4}#bot header{position:sticky;top:0;background:var(--blue);color:#fff;display:flex;align-items:center;gap:8px;padding:6px 8px 6px 14px}#bot header b{flex:1;font:500 16px/1.3 Mitr,sans-serif}#bot header small{display:block;font:400 13px/1.3 Sarabun,sans-serif}#bot .in{padding:10px 12px 14px;display:grid;gap:10px}#bot label{display:grid;grid-template-columns:86px 1fr;align-items:center;gap:8px}#bot label.ck{grid-template-columns:24px 1fr}#bot input{width:20px;height:20px}#bot select{min-height:44px;border:2px solid var(--line);border-radius:9px;padding:4px 8px;font:inherit;color:inherit;background:#fff;width:100%}#bot .in>div.bb{display:grid;grid-template-columns:1fr 1fr;gap:9px}#bot ol{margin:0;padding-left:22px}#bot li{margin-bottom:6px}#bot textarea{width:100%;font:13px/1.4 monospace;border:2px solid var(--line);border-radius:9px;padding:6px}#bot p{overflow-wrap:anywhere}`;
const sel=(k,l)=>`<select data-bot="${k}">${l.map(a=>`<option value="${a[0]}"${String(B[k])===String(a[0])?' selected':''}>${a[1]}</option>`).join('')}</select>`;
const build=()=>{if(!box){const c=document.createElement('style');c.textContent=css;document.head.appendChild(c);box=document.createElement('aside');box.id='bot';box.setAttribute('aria-label','บอททดสอบ');document.body.appendChild(box);
  box.addEventListener('click',e=>{const b=e.target.closest('button[data-bot]');if(!b)return;const k=b.dataset.bot;if(k==='go')B.on?stop('พักอยู่'):go();else if(k==='fold'){B.fold=!B.fold;build()}else if(k==='rep')report();else if(k==='exit')AutoBot.exit()});
  box.addEventListener('change',e=>{const k=e.target.dataset.bot;if(!k)return;B[k]=e.target.type==='checkbox'?e.target.checked:k==='lim'?+e.target.value:e.target.value;if(k==='sty')B.gen=null;paint()});addEventListener('resize',place)}
 box.innerHTML=`<header><b>บอททดสอบ<small id="bs"></small></b><button data-bot="go" class="on" id="bg"></button><button data-bot="fold" class="b" aria-expanded="${!B.fold}">${B.fold?'เปิด':'ย่อ'}</button></header>`+(B.fold?'':`<div class="in"><label>วิธีเล่น ${sel('sty',STY)}</label><label>ความเร็ว ${sel('spd',SPD)}</label><label>หยุดเมื่อครบ ${sel('lim',LIM)}</label><label class="ck"><input type="checkbox" data-bot="halt"${B.halt?' checked':''}> หยุดทันทีเมื่อเจอปัญหา</label><p id="bl" class="mut"></p><div id="bi"></div><div class="bb"><button data-bot="rep" class="g">คัดลอกรายงาน</button><button data-bot="exit" class="w">ออกจากบอท</button></div><div id="bt"></div></div>`);kI='';paint();place()};
const place=()=>{if(!box)return;const r=$('#stage').getBoundingClientRect(),m=innerWidth<821,b=m&&!B.fold?innerHeight-$('#nav').getBoundingClientRect().top+8:innerHeight-r.bottom+(m?8:78);box.style.left=(m?8:12)+'px';box.style.bottom=b+'px';box.style.maxHeight=Math.min(m?640:560,innerHeight-b-8)+'px'};
let kI='';const paint=()=>{if(!box||!B)return;const l=Object.values(B.bad),t=$('#bs'),g=$('#bg');t.textContent=`${B.days} สัปดาห์ กด ${D.fmt(B.n)} ครั้ง ปัญหา ${l.length}`;const w=B.on?'พัก':B.n?'เล่นต่อ':'เริ่ม';if(g.textContent!==w)g.textContent=w;if(B.fold)return;$('#bl').textContent=(B.why?B.why+' ':'')+(B.last?'ล่าสุดกด '+B.last:'กดเริ่มเพื่อให้บอทเล่น เซฟจริงของคุณไม่ถูกแตะ');
 const h=l.length?`<h3>ปัญหาที่เจอ</h3><ol>${l.slice(0,12).map(o=>`<li>${esc(o.x)} <span class="mut">${o.n} ครั้ง ${o.at}</span></li>`).join('')}</ol>`:B.n?'<p class="good"><b>ยังไม่เจอปัญหา</b></p>':'';if(h!==kI){kI=h;$('#bi').innerHTML=h}};
const report=async()=>{const x=text(),b=box.querySelector('[data-bot=rep]');$('#bt').innerHTML='<textarea readonly rows="7" aria-label="รายงานบอท"></textarea>';const a=$('#bt textarea');a.value=x;try{await navigator.clipboard.writeText(x);b.textContent='คัดลอกแล้ว'}catch(e){a.focus();a.select();b.textContent='เลือกไว้แล้ว กดคัดลอก'}setTimeout(()=>{if(b.isConnected)b.textContent='คัดลอกรายงาน'},2500)};
addEventListener('error',e=>{if(B&&e.message&&!/ResizeObserver/.test(e.message))issue('js-'+e.message,'โค้ดผิดพลาด: '+e.message+' '+String(e.filename||'').split('/').pop()+':'+e.lineno)});
addEventListener('unhandledrejection',e=>{if(B)issue('pr-'+e.reason,'โค้ดผิดพลาด: '+e.reason)});
window.AutoBot={get data(){return B},text,open(){const s=S();B={on:0,sty:'good',spd:'fast',lim:30,halt:false,fold:innerWidth<821,n:0,days:0,day:D.day(s),bad:{},ban:{},acts:{},log:[],lv:{},see:{ev:{},sit:{},scn:{},hr:{},fs:{},pj:{},ten:{},gen:{},mv:{},fe:{},fm:{},xt:{},shp:{}},gen:null,next:s.t,ct:s.ct,last:'',why:'',md:0,ms:0};G.SP=0;build()},go,stop,exit(){if(B)stop('');B=null;if(box){box.remove();box=null}G.mode(0)}};
if(/[?&]bot\b/.test(location.search))G.act.botm();
})();