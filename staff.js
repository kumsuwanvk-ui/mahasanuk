/* หอพักมหาสนุก: จ้างพนักงาน 13 ตำแหน่ง ผู้สมัครสุ่มทุกวัน
   โหลดหลัง shops.js ก่อน engine.js เก็บใน s.hr = {ตำแหน่ง:{n ชื่อ, q นิสัย, l ขั้น, x วันทำงาน, z วันที่งีบ, tr วันที่อบรม}} */
(root=>{
const M=root.MORE,pc=x=>Math.round(x*100);
/* w ค่าจ้างฐานต่อวัน, f(p) คำอธิบายผลตามฝีมือ p, t คำพูดประจำวัน */
const JB={
clerk:{n:'เสมียน',lv:1,w:300,d:'ทวงค่าเช่าคนจ่ายช้าให้เอง ไม่มีใครโกรธ',f:p=>'ทวงสำเร็จวันละ '+pc(Math.min(1,.3*p))+'%',t:['ทวงค่าเช่าด้วยกลอนแปด คนค้างจ่ายซึ้งจนโอนเกิน','จัดแฟ้มตามสี ตอนนี้หาอะไรไม่เจอแต่สวยมาก']},
tech:{n:'ช่างซ่อม',lv:1,w:350,d:'ซ่อมของพังในห้องให้เอง ไม่คิดค่าอะไหล่',f:p=>'ซ่อมสำเร็จวันละ '+pc(Math.min(1,.3*p))+'%',t:['ซ่อมก๊อกเสร็จ เหลือน็อตสามตัว ไม่มีใครกล้าถาม','เคาะแอร์ทีเดียวหาย บอกว่าเป็นวิชาลับ']},
gard:{n:'คนสวน',lv:1,w:250,d:'ปลูกต้นไม้รอบตึก หอน่าอยู่ขึ้น',f:p=>'สิ่งอำนวยความสะดวก +'+Math.round(5*p)+' ความสะอาด +'+Math.round(3*p),t:['ตั้งชื่อต้นไม้ครบทุกต้น ต้นชื่อสมหมายงอนไม่ยอมออกดอก','ตัดพุ่มไม้เป็นรูปหมา ถุงทองเห่าใส่ทั้งวัน']},
acct:{n:'บัญชี',lv:2,w:700,d:'ลดค่าใช้จ่าย ขอคืนภาษี และบอกว่าควรซื้ออะไรต่อ',f:p=>'ค่าใช้จ่ายทั้งหอ −'+pc(.18*p)+'% คืนภาษี '+(2*p).toFixed(1)+'% ของรายได้',t:['เจอเงินหายไป 3 บาท นอนไม่หลับทั้งคืน','ถามว่าอาหารแมวเบิกเป็นค่าที่ปรึกษาได้ไหม']},
law:{n:'นิติบุคคล',lv:2,w:650,d:'ไกล่เกลี่ยคนทะเลาะกันทันที และดูแลเรื่องต่อสัญญา',f:p=>'โอกาสต่อสัญญา +'+pc(.12*p)+'% ความปลอดภัย +'+Math.round(4*p),t:['ติดประกาศห้ามติดประกาศ ติดครบทุกชั้นแล้ว','เรียกประชุมลูกบ้านเรื่องประชุมบ่อยเกินไป']},
it:{n:'ช่างไอที',lv:2,w:500,d:'ดูแลเน็ตทั้งตึก',f:p=>'Wi-Fi +'+Math.round(11*p),t:['แก้เน็ตล่มด้วยการปิดแล้วเปิดใหม่ ทั้งหอปรบมือ','ตั้งชื่อ Wi-Fi ว่า "ค่าเช่าครบหรือยัง"']},
pr:{n:'แอดมินเพจหอ',lv:2,w:600,d:'โพสต์รูปหอทุกสัปดาห์ คนมาขอเช่าเร็วขึ้น',f:p=>'คนมาเร็วขึ้น '+pc(.3*p)+'% ชื่อเสียงเพิ่มทุกสัปดาห์',t:['โพสต์รูปส้มจี๊ดนอน คนกดใจมากกว่ารูปห้องสิบเท่า','ตอบคอมเมนต์เสี่ยเล้งไปว่า "สู้ ๆ นะคะ"']},
cook:{n:'แม่ครัว',lv:2,w:700,d:'ทำข้าวเช้าแจกทั้งหอ ทุกคนสุขขึ้น',f:p=>'ทุกคนสุข +'+(4*p).toFixed(1),t:['ทำข้าวต้มหม้อใหญ่ หมดก่อนเจ้าของหอตื่น','ถามว่าเผ็ดไหม ไม่มีใครตอบได้ ทุกคนกำลังหาน้ำ']},
spy:{n:'นักสืบประจำหอ',lv:2,w:550,d:'หาเบาะแสความลับทุกคืน ไม่มีใครจับได้',f:p=>'ได้เบาะแสคืนละ '+pc(Math.min(1,.55*p))+'%',t:['ปลอมตัวเป็นกระถางต้นไม้ มีคนมารดน้ำสองรอบ','สรุปคดีรองเท้าหาย คนร้ายคือถุงทองคนเดิม']},
seer:{n:'หมอดูประจำหอ',lv:2,w:450,d:'บางคืนดวงดี บางคืนได้เลขเด็ด บางคืนได้แต่ฟัง',f:p=>'คืนที่แม่น '+pc(Math.min(1,.5*p))+'%',t:['ทำนายว่าวันนี้จะมีคนมาขอยืมน้ำปลา แม่นอีกแล้ว','ดูลายมือเจ้าของหอแล้วขอดูสลิปแทน']},
shopm:{n:'ผู้จัดการร้าน',lv:3,w:1200,d:'ดูแลร้านชั้นล่างและร้านบนชั้น',f:p=>'ทุกร้านได้เงิน +'+pc(.12*p)+'%',t:['จัดโปรซื้อหนึ่งแถมหนึ่งใจ คนมาขอแลกใจเป็นไข่ต้ม','ยืนยิ้มหน้าร้านจนลูกค้าเกรงใจต้องซื้อ']},
fun:{n:'นักจัดกิจกรรม',lv:3,w:900,d:'ชวนผู้เช่าทำกิจกรรมทุกคืน สนิทกับหอเร็วขึ้น',f:p=>'คืนละ '+Math.round(4*p)+' คน สุข +6 สนิท +1',t:['จัดแข่งเป่ากบระดับหอ มีคนซ้อมมาทั้งเดือน','ชวนเต้นแอโรบิก มีคนมาคนเดียว แต่เต้นแทนทุกคน']},
driver:{n:'คนขับรถรับส่ง',lv:3,w:1000,d:'รับส่งถึงสถานีทุกเช้า ห้องจึงเก็บค่าเช่าได้สูงขึ้น',f:p=>'ค่าเช่าทุกห้อง +'+pc(.07*p)+'%',t:['ขับช้าแต่ถึงก่อน เพราะรู้จักทุกซอย','เปิดเพลงลูกทุ่ง ทั้งรถร้องตามจนเลยป้าย']}};
/* m ฝีมือ, w ค่าจ้าง */
const TR={
hard:{n:'ขยันเกินเบอร์',d:'ฝีมือ +25% แต่ค่าตัวแพง',m:1.25,w:1.3},
cheap:{n:'ค่าตัวถูก',d:'ค่าจ้างถูกลง 40% ฝีมือ −15%',m:.85,w:.6},
nap:{n:'เก่งแต่แอบงีบ',d:'ฝีมือ +30% บางวันหลับทั้งวัน',m:1.3,w:1},
chat:{n:'ขี้คุย',d:'คุยกับผู้เช่าทุกคืน 2 คนสนิทกับหอขึ้น',m:.9,w:.95},
neat:{n:'เจ้าระเบียบ',d:'ความสะอาด +2',m:1.05,w:1.1},
luck:{n:'มือขึ้น',d:'บางคืนเก็บเพชรได้หน้าหอ',m:1,w:1.15},
scary:{n:'หน้าดุใจดี',d:'ความปลอดภัย +3',m:1,w:1.05},
sing:{n:'ร้องเพลงทั้งวัน',d:'ทุกคนสุข +1',m:.95,w:1},
old:{n:'ทำมาสามสิบปี',d:'เริ่มที่ขั้น 3',m:1,w:1.05},
young:{n:'เด็กฝึกงาน',d:'ค่าจ้างถูกมาก เรียนรู้เร็วสองเท่า',m:.7,w:.4}};
/* ชื่อ, ทรงผม, สีผม, สีผิว, หญิง */
const NM=[['พี่ต้อม','short','#2b2020','#d99a6c',0],['น้าโหน่ง','messy','#3a2a20','#c98a5b',0],['คุณชัย','slick','#22201f','#efbd94',0],['ลุงเปี๊ยก','bald','#8b8580','#c98a5b',0],['พี่เก่ง','short','#4b2f1c','#f2c39b',0],['น้องบอย','messy','#6b3a1d','#f6d2b3',0],['อาแปะตี๋','bald','#d8d4cc','#f2c39b',0],['คุณหนุ่ย','slick','#4b2f1c','#d99a6c',0],['พี่เอก','short','#1e1a1a','#b87a4c',0],['น้องแบงค์','messy','#2b2020','#e8b48a',0],
['คุณแอน','bob','#4a2b20','#f7d3b5',1],['พี่นุช','bun','#2a1c1c','#f4cba8',1],['น้องฝน','long','#3b1b3f','#fbdcc4',1],['ป้าสมศรี','bun','#cfcac2','#d99a6c',1],['พี่จุ๋ม','big','#3b1b3f','#e8b48a',1],['น้องแก้ว','bob','#1e1a1a','#e8b48a',1],['พี่ตุ๊กตา','long','#8a4a2b','#f2c39b',1],['เจ๊หมวย','big','#22201f','#f6d2b3',1],['น้องมะลิ','bun','#6b3a1d','#c98a5b',1],['คุณหญิง','bob','#8a4a2b','#efbd94',1]];
const KJ=Object.keys(JB),KT=Object.keys(TR),own=(o,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(o,k),I=(x,a,b,f=a)=>typeof x==='number'&&isFinite(x)?Math.min(b,Math.max(a,Math.floor(x))):f;
const rnd=x=>{x=Math.imul(x^x>>>15,2246822519);x=Math.imul(x^x>>>13,3266489917);return(x^x>>>16)>>>0};
const slot=s=>[2,5,8,11,12,13,13,13][s.lv-1],cntH=s=>KJ.filter(k=>s.hr[k]).length,hired=s=>KJ.filter(k=>s.hr[k]);
const napping=(s,k)=>!!s.hr[k]&&s.hr[k].z===D.day(s);
/* ฝีมือ: 0 = ไม่มีคนหรือกำลังงีบ */
const pw=(s,k)=>{const h=s.hr[k];return!h||napping(s,k)?0:TR[h.q].m*(1+.1*(h.l-1))};
const wage=(s,k,h)=>Math.round(JB[k].w*TR[h.q].w*(1+.12*(h.l-1))*[.8,1.3,2.6,5,7,9,12,15][s.lv-1]*D.mul(s)/10)*10;
const hw=s=>hired(s).reduce((n,k)=>n+wage(s,k,s.hr[k]),0),fee=(s,k,h)=>wage(s,k,h)*2;
/* ผู้สมัคร 3 คนต่อตำแหน่ง เปลี่ยนใหม่ทุกวัน ไม่ซ้ำชื่อกับคนที่จ้างแล้ว */
const cand=(s,k)=>{const used=hired(s).map(j=>s.hr[j].n),qs=[],l=[];let x=rnd(D.day(s)*7919+KJ.indexOf(k)*104729+s.ct*1299709+s.uid0*31+1);while(l.length<3){x=rnd(x+0x9e3779b9);let n=x%NM.length;while(used.includes(n))n=(n+1)%NM.length;used.push(n);x=rnd(x+77);let q=x%KT.length;while(qs.includes(q))q=(q+1)%KT.length;qs.push(q);l.push({n,q:KT[q],l:KT[q]==='old'?3:1,x:0,z:-1,tr:-1})}return l};
const hire=(s,k,j)=>{if(!JB[k]||s.lv<JB[k].lv||s.hr[k]||cntH(s)>=slot(s))return 0;const h=cand(s,k)[j];if(!h||!D.pay(s,fee(s,k,h)))return 0;s.hr[k]=h;D.doing(s,'up');D.say(s,NM[h.n][0]+' เริ่มงานตำแหน่ง'+JB[k].n+' วันแรกมาก่อนเวลาสองชั่วโมง');return 1};
const fire=(s,k)=>{const h=s.hr[k];if(!h)return 0;delete s.hr[k];D.say(s,NM[h.n][0]+' เก็บแก้วน้ำประจำตัวกลับบ้าน ขอบคุณที่ช่วยกันมา');return 1};
const trC=(s,k)=>wage(s,k,s.hr[k])*2,need=h=>h.l*3;
const grow=(s,k,n)=>{const h=s.hr[k];if(h.l>4)return 0;h.x+=n;let up=0;while(h.l<5&&h.x>=need(h)){h.x-=need(h);h.l++;up=1}if(h.l>4)h.x=0;if(up)D.note(s,NM[h.n][0]+' ('+JB[k].n+') เก่งขึ้นเป็นขั้น '+h.l);return up};
const train=(s,k)=>{const h=s.hr[k];if(!h||h.l>4||h.tr===D.day(s)||!D.pay(s,trC(s,k)))return 0;h.tr=D.day(s);grow(s,k,3);return 1};
/* บัญชีแนะนำของที่คืนทุนเร็วที่สุด */
const tip=s=>{const l=[],add=(y,k,n,c,g)=>{if(g>0&&c>0)l.push({y,k,n,c,g,d:c/g})};
 for(const k in D.SH){const h=s.sh[k];if(s.lv>=(D.SH[k].lv||1)&&h.l<M.fsMax(s)){const a=D.shopG(s,k);h.l++;const b=D.shopG(s,k);h.l--;add('sh',k,D.SH[k].n+' ขั้น '+(h.l+1),D.price(D.SH[k].c*D.mul(s),h.l),(b-(h.l?a:0))*8)}}
 for(const k in M.FS){const i=M.find(s,k),h=i<0?0:s.rooms[i].sh.l;if(s.lv>=M.FS[k].lv&&h<M.fsMax(s)&&(h||s.rooms.some(r=>r.b&&!r.t&&!r.sh)))add('fs',k,M.FS[k].n+' ขั้น '+(h+1),M.fsCost(s,k,h),M.fsG(s,k,h+1)-(h?M.fsG(s,k,h):0))}
 for(const k in M.PJ){if(!s.bl&&s.pj[k]<3&&s.lv>=M.pjLv(s,k)){const a=M.pjInc(s,k),c=M.pjCost(s,k);s.pj[k]++;const b=M.pjInc(s,k);s.pj[k]--;add('pj',k,M.PJ[k].n+' ขั้น '+(s.pj[k]+1),c,b-a)}}
 return l.sort((a,b)=>a.d-b.d)[0]||null};
/* ทุกชั่วโมงในเกม: เสมียน ช่าง นิติ */
const hour=s=>{const c=pw(s,'clerk')*.3,t=pw(s,'tech')*.3;
 if(c)s.rooms.forEach((r,i)=>{if(r.t&&r.late&&D.R()<c){r.late=0;r.wait=0;D.collect(s,i)}});
 if(t)s.rooms.forEach(r=>{if(r.k&&D.R()<t){r.k=0;if(r.t)r.t.h=D.cl(r.t.h+5)}});
 if(pw(s,'law')&&s.scn&&s.scn.k==='feud'){const a=D.at(s,s.scn.a),b=D.at(s,s.scn.b);s.scn=null;s.ns=s.t+D.rnd(5,9);if(a>=0&&b>=0){for(const i of[a,b])s.rooms[i].t.h=D.cl(s.rooms[i].t.h+4);D.say(s,NM[s.hr.law.n][0]+' นั่งไกล่เกลี่ยห้อง '+D.num(a)+' กับ '+D.num(b)+' จนกอดกันได้')}}};
const some=(s,n,f)=>{const l=D.T(s).slice();while(n-->0&&l.length)f(l.splice(Math.floor(D.R()*l.length),1)[0].t)};
const nightly=s=>{const d=D.day(s),R=D.R,close=t=>{t.rel=Math.min(10,t.rel+1);t.h=D.cl(t.h+6)};let p;
 if((p=pw(s,'acct'))&&s.sum){const x=Math.round((s.sum.r+s.sum.s)*.02*p/10)*10;if(x){D.earn(s,x);D.say(s,'ฝ่ายบัญชีขอคืนภาษีได้ '+D.fmt(x)+' บาท')}}
 if(p=pw(s,'pr'))D.rep(s,[0,3,6,14,30,36,42,48,55][s.lv]*p);
 if(p=pw(s,'fun'))some(s,Math.round(4*p),close);
 if((p=pw(s,'spy'))&&R()<.55*p){const l=D.T(s).filter(r=>r.t.sec&&!r.t.sr&&r.t.cl<3);if(l.length){const r=l.sort((a,b)=>b.t.cl-a.t.cl)[0],n=D.nm(r.t),x=M.clue(s,r.t);if(x)D.note(s,'นักสืบรายงานเรื่อง '+n+' ได้เบาะแส '+r.t.cl+'/3')}}
 if((p=pw(s,'seer'))&&R()<.5*p){const z=D.rnd(0,3);if(!z&&s.hint==null){s.hint=s.lot.w%10;D.note(s,'หมอดูฝันเห็นเลขท้ายหวยซอย น่าจะเป็น '+s.hint)}else if(z===1){s.gem++;D.say(s,'หมอดูให้ขุดใต้กระถาง เจอเพชร 1 เม็ด')}else if(z===2){const x=Math.round(D.unit(s)*3/10)*10;D.earn(s,x);D.say(s,'หมอดูว่าสัปดาห์นี้มีลาภ แล้วก็มีจริง ได้ '+D.fmt(x)+' บาท')}else{D.all(s,3);D.say(s,'หมอดูทำนายดีให้ทุกห้อง สุขทั้งหอ +3')}}
 for(const k of hired(s)){const h=s.hr[k];if(!napping(s,k)){if(h.q==='chat')some(s,2,t=>{t.rel=Math.min(10,t.rel+1)});if(h.q==='luck'&&R()<.15){s.gem++;D.say(s,NM[h.n][0]+' เก็บเพชรได้หน้าหอ แล้วเอามาคืนเจ้าของหอ')}}grow(s,k,h.q==='young'?2:1);if(h.q==='nap'&&R()<.22){h.z=d;D.say(s,NM[h.n][0]+' ('+JB[k].n+') แอบงีบในห้องเก็บของ สัปดาห์นี้ไม่มีผลงาน')}}
 const l=hired(s);if(l.length&&s.ch&&s.ch.m.length>1&&R()<.6){const k=l[Math.floor(R()*l.length)],h=s.hr[k],q=JB[k].t[D.rnd(0,1)];s.ch.m.splice(s.ch.m.length-1,0,{k:'som',n:0,r:0,j:k,w:h.n,x:'รายงานตัวครับ สัปดาห์นี้'.replace('ครับ',NM[h.n][4]?'ค่ะ':'ครับ')+q})}};
/* ---------- ต่อเข้ากับกติกาเดิม ---------- */
const o={...M},tr=(s,q)=>hired(s).filter(k=>s.hr[k].q===q&&!napping(s,k)).length;
M.st=(s,j)=>o.st(s,j)+(j==='F'?5*pw(s,'gard'):j==='C'?3*pw(s,'gard')+2*tr(s,'neat'):j==='W'?11*pw(s,'it'):4*pw(s,'law')+3*tr(s,'scary'));
M.gl=(s,t)=>o.gl(s,t)+4*pw(s,'cook')+tr(s,'sing');
M.sp=s=>o.sp(s)*(1-Math.min(.4,.18*pw(s,'acct')));
M.ren=s=>o.ren(s)*(1+.07*pw(s,'driver'));
M.tick=s=>{const h=Math.floor(s.t);if(s.hh==null||s.hh>h)s.hh=h;for(let n=Math.min(6,h-s.hh);n>0;n--)hour(s);s.hh=h;o.tick(s)};
M.night=(s,d)=>{o.night(s,d);nightly(s)};
M.fresh=()=>({...o.fresh(),hr:{},hh:8,uid0:Math.floor(Math.random()*1e6)});
M.load=(s,d)=>{o.load(s,d);s.hr={};for(const k of KJ){const h=d.hr&&own(d.hr,k)?d.hr[k]:null;if(h&&own(TR,h.q))s.hr[k]={n:I(h.n,0,NM.length-1),q:h.q,l:I(h.l,1,5),x:I(h.x,0,20),z:I(h.z,-1,1e9),tr:I(h.tr,-1,1e9)}}s.uid0=I(d.uid0,0,1e6,s.uid0);s.hh=Math.floor(s.t);
 const a=s.ch&&s.ch.m,b=d.ch&&d.ch.m;if(a&&Array.isArray(b)&&a.length===b.length)a.forEach((m,i)=>{if(own(JB,b[i].j)){m.j=b[i].j;m.w=I(b[i].w,0,NM.length-1)}})};
M.BF.push('hr');
Object.assign(M,{JB,TR,NM,hslot:slot,hcnt:cntH,napping,pw,wage,hw,hfee:fee,cand,hire,fire,trC,hneed:need,train,tip,
 shm:s=>1+.12*pw(s,'shopm'),adv:s=>1-Math.min(.5,.3*pw(s,'pr')*.77),rnw:s=>.12*pw(s,'law')});
})(typeof window==='undefined'?globalThis:window);
