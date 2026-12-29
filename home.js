/* หอพักมหาสนุก: ผลต่อเนื่องของความสัมพันธ์ โหลดหลัง year.js ก่อน engine.js
   คู่แต่งงานที่ย้ายมาอยู่ห้องเดียวกันเหลือผู้เช่าคนเดียวในระบบ: t.sp = คู่ชีวิต {k,n,d สัปดาห์ที่ย้ายมา}, t.kd = ลูก [{n,d สัปดาห์ที่เกิด}]
   s.fm = เรื่องที่รอเจ้าของหอตัดสินใจ {k,a,b,u,z}, s.nf = เวลาที่จะมีเรื่องถัดไป, เส้นความสัมพันธ์มี j=1 เมื่อเคยถามแล้ว */
(root=>{
const M=root.MORE,pick=a=>D.pick(a),day=s=>D.day(s),at=(s,id)=>D.at(s,id),per=(s,id)=>s.rooms[at(s,id)].t,add=(t,n)=>{t.h=D.cl(t.h+n)};
const nm=t=>D.nm(t),kn=k=>M.gname({pre:['น้อง','น้อง','น้อง']},{k:'',n:k.n}),pair=t=>nm(t)+(t.sp?' กับ '+nm(t.sp):'');
/* เด็กหอนี้โตไว ครบ 1 ปีในเกมก็พร้อมมีห้องของตัวเอง */
const AGE=[[12,'ทารก'],[24,'วัยหัดเดิน'],[36,'อนุบาล'],[1e9,'ประถม']],GROW=48,age=(s,k)=>day(s)-k.d,ageT=(s,k)=>AGE.find(a=>age(s,k)<a[0])[1];
const FM={
join:{n:'คู่แต่งงานขอย้ายมาอยู่ด้วยกัน',s:'อยู่ห้องเดียวกันแล้วค่าเช่าสูงขึ้น และได้ห้องว่างคืนหนึ่งห้อง'},
baby:{n:'ข่าวดี กำลังจะมีสมาชิกตัวเล็ก',s:'คนข้างห้องขอให้คุณช่วยตั้งชื่อ แต่ไม่มีใครฟังข้อเสนอของคุณ'},
fight:{n:'คู่แต่งงานทะเลาะกันหนัก',s:'ถ้าไม่มีใครช่วย อาจถึงขั้นแยกห้อง'},
part:{n:'เลิกกันแล้ว ขอย้ายห้อง',s:'อยู่ใกล้กันเกินไป เจอกันที่ลิฟต์ทุกเช้า'}};
const WHYF=['แย่งผ้าห่มกันจนผ้าห่มขาดครึ่งพอดี','คนหนึ่งบอกว่า "ไม่เป็นไร" แต่น้ำเสียงเป็นไรมาก','บีบยาสีฟันจากตรงกลาง เป็นครั้งที่ 400','เจอข้อความ "ถึงแล้วบอกนะ" จากเบอร์ที่ไม่ได้บันทึกชื่อ','ลืมวันครบรอบ แล้วแก้ตัวว่าปฏิทินหอเปลี่ยนเป็นรายสัปดาห์'];
const free=(s,k,no=-1)=>D.free(s,k).filter(i=>i!==no);
/* ย้ายผู้เช่าทั้งห้อง ของที่พังอยู่กับห้องเดิม */
const move=(s,i,j)=>{const a=s.rooms[i],b=s.rooms[j];if(!a||!b||!a.t||i===j||!b.b||b.t||b.sh||b.q<D.CH[a.t.k].q)return 0;for(const k of['t','due','own','late','wait']){b[k]=a[k]}a.t=null;a.own=a.late=a.wait=0;D.say(s,nm(b.t)+' ขนของย้ายไปห้อง '+D.num(j)+' หม้อหุงข้าวไปก่อนเพื่อน');return 1};
/* รวมห้อง: คนในห้อง j ย้ายมาอยู่กับห้อง i */
const merge=(s,i,j)=>{const a=s.rooms[i],b=s.rooms[j],t=a.t,o=b.t;if(!t||!o||t.sp||o.sp)return 0;D.earn(s,b.own);s.td.r+=b.own;const kd=(t.kd||[]).concat(o.kd||[]).slice(0,2);t.sp={k:o.k,n:o.n,d:day(s)};if(kd.length)t.kd=kd;t.rel=Math.max(t.rel,o.rel);add(t,10);
 s.rel=s.rel.filter(q=>{const x=q.a===o.id?'a':q.b===o.id?'b':'';if(!x)return q.k==='pal'||q.k==='feud'||q.a!==t.id&&q.b!==t.id;const z=x==='a'?q.b:q.a;if(z===t.id||q.k!=='pal'&&q.k!=='feud'||D.bond(s,t.id,z))return false;q[x]=t.id;return true});
 b.t=null;b.own=b.late=b.wait=0;if(s.ar&&s.ar.id===o.id)s.ar=null;D.tidy(s);return 1};
/* แยกห้อง: คู่ชีวิตย้ายไปห้องว่าง ถ้าไม่มีห้องก็ย้ายออกจากหอ */
const split=(s,i)=>{const t=s.rooms[i].t,p=t.sp;if(!p)return'';delete t.sp;add(t,-12);s.st.div=(s.st.div||0)+1;const j=free(s,p.k)[0];if(j==null){D.note(s,nm(p)+' เก็บกระเป๋าออกจากหอ เพราะไม่มีห้องว่างให้แยก');return nm(p)+' ย้ายออกจากหอไปแล้ว เหลือแปรงสีฟันไว้หนึ่งด้าม'}
 const r=s.rooms[j];r.t={id:++s.uid,k:p.k,n:p.n,h:45,rel:Math.floor(t.rel/2),left:D.rnd(...D.CH[p.k].len),tk:-1};M.born(r.t);r.due=s.t+24;r.own=r.late=r.wait=0;const q=D.link(s,t.id,r.t.id,'feud',6);q.j=1;D.note(s,nm(t)+' กับ '+nm(p)+' แยกห้องกันแล้ว');return nm(p)+' ย้ายไปอยู่ห้อง '+D.num(j)+' แบ่งของกันเรียบร้อย ยกเว้นแมวที่ยังไม่ตัดสินใจ'};
const born=(s,t)=>{const u=s.rooms.flatMap(r=>r.t&&r.t.kd||[]).map(k=>k.n);let n,z=0;do n=10+D.rnd(0,31);while(u.includes(n)&&z++<40);const k={n,d:day(s)};t.kd=(t.kd||[]).concat(k);s.st.kid=(s.st.kid||0)+1;s.yr.k++;M.log(s,'good',kn(k));return k};
/* ---------- เรื่องที่ต้องตัดสินใจ ---------- */
const valid=s=>{const f=s.fm;if(!f)return 0;const i=at(s,f.a),j=f.b?at(s,f.b):0;if(i<0||j<0||(f.k==='baby'||f.k==='fight')&&!s.rooms[i].t.sp||f.k==='baby'&&(s.rooms[i].t.kd||[]).length>1||f.k==='join'&&!(D.bond(s,f.a,f.b)||{k:''}).k.startsWith('wed')){s.fm=null;return 0}return 1};
const cost=(s,o)=>Math.round((o.c||0)*D.unit(s)/10)*10;
const view=s=>{if(!valid(s))return null;const f=s.fm,i=at(s,f.a),t=s.rooms[i].t,j=f.b?at(s,f.b):-1,u=j>=0?s.rooms[j].t:t.sp;let x,o;
 if(f.k==='join'){x=nm(t)+' กับ '+nm(u)+' อยากอยู่ห้องเดียวกัน แต่ยังตกลงไม่ได้ว่าใครต้องย้ายพัดลม';o=[{l:'อยู่ห้อง '+D.num(i)+' '+D.Q[s.rooms[i].q].n},{l:'อยู่ห้อง '+D.num(j)+' '+D.Q[s.rooms[j].q].n},{l:'แยกห้องไว้ก่อน'}]}
 else if(f.k==='baby'){x=nm(t)+' ยื่นรูปอัลตราซาวนด์ให้ดู '+nm(u)+' บอกว่าหน้าเหมือนคุณ ซึ่งฟังดูไม่ค่อยดี';o=[{l:'จัดมุมเด็กในห้องให้',c:4},{l:'เลี้ยงรับขวัญทั้งหอ',c:6},{l:'ผูกเปลไว้ใต้ต้นไม้หน้าหอ'}]}
 else if(f.k==='fight'){x=nm(t)+' กับ '+nm(u)+' '+WHYF[f.z];o=[{l:'นั่งไกล่เกลี่ยกลางโถง'},{l:'ส่งไปฮันนีมูนรอบสอง',c:6},{l:free(s,u.k).length?'ให้แยกห้องกันก่อน':'ไม่มีห้องว่างให้แยก',no:!free(s,u.k).length}]}
 else{const w=free(s,u.k).length;x=nm(u)+' ห้อง '+D.num(j)+' ขอย้ายไปไกลจาก '+nm(t)+' ห้อง '+D.num(i)+' บอกว่าได้ยินเสียงหัวเราะผ่านกำแพงแล้วเจ็บ';o=[{l:w?'ย้ายไปห้องว่างที่ไกลที่สุด':'ไม่มีห้องว่างให้ย้าย',no:!w},{l:'จัดเวลาใช้ลิฟต์ไม่ให้เจอกัน'},{l:'ขอให้ทำใจ'}]}
 return{k:f.k,t,u,i,j,x,s:FM[f.k].s,n:FM[f.k].n,o:o.map(q=>({...q,p:cost(s,q)}))}};
const done=(s,x,h=30)=>{s.fm=null;s.nf=s.t+h;D.doing(s,'soc');D.say(s,x);return x};
const fmDo=(s,j)=>{const v=view(s);if(!v||!v.o[j]||v.o[j].no||!D.pay(s,v.o[j].p))return'';const{t,u,i}=v,N=nm(t)+' กับ '+nm(u);
 if(v.k==='join'){if(j===2){D.bond(s,t.id,u.id).j=1;return done(s,N+' ยังแยกห้องกันเหมือนเดิม บอกว่าคิดถึงกันได้ถนัดกว่า')}const[a,b]=j?[v.j,v.i]:[v.i,v.j];merge(s,a,b);return done(s,N+' ย้ายมาอยู่ห้อง '+D.num(a)+' ด้วยกันแล้ว ห้อง '+D.num(b)+' ว่างพร้อมให้เช่า',40)}
 if(v.k==='baby'){const k=born(s,t),n=kn(k);if(j===0){add(t,18);t.rel=Math.min(10,t.rel+2);return done(s,n+' เกิดแล้ว! มุมเด็กสวยมาก พ่อแม่ขอนอนตรงนั้นแทน')}if(j===1){D.all(s,7);D.rep(s,20);return done(s,n+' เกิดแล้ว! ทั้งหอต่อคิวอุ้ม ความสุขทั้งหอ +7 ชื่อเสียง +20')}add(t,9);return done(s,n+' เกิดแล้ว! หลับในเปลหน้าหอ โดยมีถุงทองเฝ้าหรือใครสักคนที่คล้ายหมา')}
 if(v.k==='fight'){if(j===0){if(D.R()<.62){add(t,14);return done(s,N+' คืนดีกันแล้ว แพ้ที่ว่าใครผิด แต่ชนะที่ได้กินข้าวด้วยกัน')}add(t,-8);return done(s,'ไกล่เกลี่ยไม่สำเร็จ '+N+' หันมาโกรธคุณด้วยกัน ซึ่งนับว่าสามัคคีขึ้น',16)}if(j===1){add(t,28);return done(s,N+' กลับจากทะเลพร้อมเสื้อลายเดียวกัน และทะเลาะกันเรื่องใหม่ที่เบากว่า',50)}return done(s,split(s,i))}
 if(j===0){const b=free(s,u.k,v.j).sort((a,b)=>Math.abs(b-i)-Math.abs(a-i))[0];move(s,v.j,b);const q=D.bond(s,t.id,u.id);s.rel=s.rel.filter(x=>x!==q);add(t,8);add(u,12);return done(s,nm(u)+' ย้ายไปห้อง '+D.num(b)+' แล้ว ทั้งคู่หายใจโล่งขึ้นพร้อมกันโดยไม่รู้ตัว')}
 if(j===1){if(D.R()<.55){const q=D.bond(s,t.id,u.id);s.rel=s.rel.filter(x=>x!==q);add(t,4);add(u,6);return done(s,'ตารางลิฟต์ได้ผล '+N+' ไม่เจอกันเลยจนลืมว่าโกรธเรื่องอะไร')}add(t,-6);add(u,-6);return done(s,'ลิฟต์ค้างพอดีตอนที่ทั้งคู่อยู่ข้างใน เป็นเวลายี่สิบนาทีที่ยาวที่สุดในชีวิต')}
 add(u,-10);return done(s,nm(u)+' พยักหน้า แล้วเดินกลับห้องช้า ๆ แบบมีเพลงประกอบ')};
const miss=s=>{const v=view(s);if(!v)return;const{t,u,i}=v;if(v.k==='join'){const a=s.rooms[v.i].q>=s.rooms[v.j].q?[v.i,v.j]:[v.j,v.i];merge(s,...a);D.note(s,nm(t)+' กับ '+nm(u)+' รอคำตอบไม่ไหว ย้ายมาอยู่ห้อง '+D.num(a[0])+' ด้วยกันเอง')}
 else if(v.k==='baby'){const k=born(s,t);add(t,4);D.note(s,kn(k)+' ห้อง '+D.num(i)+' เกิดแล้ว โดยไม่รอเจ้าของหอ')}
 else if(v.k==='fight'){if(D.R()<.4)split(s,i);else{add(t,-12);D.say(s,nm(t)+' กับ '+nm(u)+' ทะเลาะกันจนเหนื่อย แล้วหลับไปคนละฝั่งเตียง')}}
 else{add(u,-14);if(D.R()<.35)D.leave(s,v.j,'ทนอยู่ใกล้คนเก่าไม่ไหว ย้ายออกไปแล้ว')}s.fm=null;s.nf=s.t+30};
/* หาเรื่องถัดไป */
const scan=s=>{const R=D.R,set=(k,a,b)=>{s.fm={k,a,b:b||0,u:s.t+20,z:D.rnd(0,WHYF.length-1)};D.say(s,FM[k].n);return 1},ok=q=>at(s,q.a)>=0&&at(s,q.b)>=0;
 const w=s.rel.find(q=>q.k==='wed'&&!q.j&&ok(q)&&!per(s,q.a).sp&&!per(s,q.b).sp);if(w)return set('join',w.a,w.b);
 const e=s.rel.find(q=>q.k==='feud'&&q.w===6&&!q.j&&ok(q));if(e){e.j=1;return set('part',e.a,e.b)}
 const l=D.T(s).map(r=>r.t).filter(t=>t.sp);if(l.length){const t=pick(l);if(t.h<42?R()<.6:R()<.1)return set('fight',t.id);if((t.kd||[]).length<2&&t.h>58&&day(s)-t.sp.d>2&&R()<.4)return set('baby',t.id)}
 const v=s.rel.filter(q=>q.k==='love'&&ok(q)&&(per(s,q.a).h+per(s,q.b).h)/2<48);if(v.length&&R()<.3){const q=pick(v);const a=per(s,q.a),b=per(s,q.b);D.link(s,q.a,q.b,'feud',6);add(a,-8);add(b,-8);D.note(s,nm(a)+' กับ '+nm(b)+' เลิกกันแล้ว เพลงเศร้าดังพร้อมกันสองห้อง')}return 0};
/* เด็กโตครบเกณฑ์แล้วมาขอเช่าห้องเอง */
const grow=s=>{for(const r of s.rooms){const t=r.t;if(!t||!t.kd)continue;for(const k of[...t.kd])if(age(s,k)>=GROW&&s.app.length<4){t.kd=t.kd.filter(x=>x!==k);s.app.push({id:++s.uid,k:'ton',n:k.n,u:s.t+48});D.note(s,kn(k)+' ลูกของ '+pair(t)+' โตพอจะมีห้องของตัวเองแล้ว ยื่นใบสมัครพร้อมลายเซ็นผู้ปกครอง')}if(!t.kd.length)delete t.kd}};
/* ---------- ต่อเข้ากับกติกาเดิม ---------- */
const o={...M};
M.gl=(s,t)=>o.gl(s,t)+(t.sp?9:0)+(t.kd?t.kd.length*3:0);
M.nb=(s,i)=>o.nb(s,i)+[i-1,i+1].reduce((n,j)=>{const r=s.rooms[j];if(!r||!r.t||!r.t.kd||(j/5|0)!==(i/5|0))return n;return n+r.t.kd.reduce((m,k)=>m+(age(s,k)<12?-3:1),0)},0);
M.prt=(s,t,x)=>o.prt(s,t,x)*(t.sp?1.45:1)*(1+(t.kd?t.kd.length*.08:0));
M.tick=s=>{o.tick(s);if(s.fm&&!valid(s))s.nf=Math.max(s.nf,s.t+6);if(s.fm){if(s.t>=s.fm.u)miss(s)}else if(s.t>=s.nf){s.nf=s.t+D.rnd(14,26);scan(s)}};
M.night=(s,d)=>{o.night(s,d);grow(s)};
M.fresh=()=>({...o.fresh(),fm:null,nf:20});
const N=(x,a=0,b=1e12,f=0)=>typeof x==='number'&&isFinite(x)?Math.min(b,Math.max(a,x)):f,I=(...a)=>Math.floor(N(...a)),own=(q,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(q,k);
M.tl=(t,x)=>{o.tl(t,x);if(x.sp&&own(D.CH,x.sp.k))t.sp={k:x.sp.k,n:M.okN(x.sp.k,x.sp.n),d:I(x.sp.d,0,1e9)};if(Array.isArray(x.kd)){const l=x.kd.filter(Boolean).slice(0,2).map(k=>({n:I(k.n,10,57,10),d:I(k.d,0,1e9)}));if(l.length)t.kd=l}return t};
M.load=(s,d)=>{o.load(s,d);const f=d.fm;s.fm=f&&own(FM,f.k)?{k:f.k,a:I(f.a),b:I(f.b),u:N(f.u),z:I(f.z,0,WHYF.length-1)}:null;s.nf=N(d.nf,0,1e12,s.t+6);valid(s)};
M.shift=(b,d)=>{o.shift(b,d);if(b.fm)b.fm.u+=d;if(b.nf!=null)b.nf+=d;for(const r of b.rooms)if(r.t){const w=Math.round(d/24);if(r.t.sp)r.t.sp.d+=w;(r.t.kd||[]).forEach(k=>k.d+=w)}};
M.BF.push('fm','nf');
Object.assign(M,{FM,fmView:view,fmDo,move,merge,split,kn,kAge:age,ageT,fmScan:scan,KGROW:GROW});
})(typeof window==='undefined'?globalThis:window);
