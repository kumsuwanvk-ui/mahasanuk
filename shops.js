/* หอพักมหาสนุก: ร้านที่เปิดในห้องชั้นไหนก็ได้ และรายการความต้องการของชาวหอ
   โหลดหลัง story.js ก่อน engine.js ร้านเก็บไว้ในห้อง rooms[i].sh = {k,l} */
(root=>{
const M=root.MORE;
/* c ราคา, g รายได้ต่อวันตอนมีคนราว 14 คน, st ค่าหอ, nb ผลต่อห้องข้าง ๆ, fan ลูกค้าประจำ */
const FS={
noodle:{n:'ก๋วยเตี๋ยวเรือชามจิ๋ว',c:9000,g:3000,lv:1,st:{F:2},nb:2,fan:['som','win','pom','jon','ton'],d:'กลิ่นหอมถึงห้องข้าง ๆ'},
copy:{n:'ร้านถ่ายเอกสาร',c:12000,g:3300,lv:2,st:{W:4},nb:0,fan:['ton','ann','fah'],d:'รับเข้าเล่มตอนตีสอง'},
barber:{n:'ร้านตัดผม',c:15000,g:3800,lv:2,st:{F:2},nb:0,fan:['win','sia','gam','pom','ton'],d:'มีทรงเดียว แต่ตั้งชื่อไว้ห้าทรง'},
game:{n:'ร้านเกม',c:20000,g:4900,lv:2,st:{F:3},nb:-4,fan:['gam','ton','win'],d:'รายได้ดี แต่ห้องข้าง ๆ หนวกหู'},
drug:{n:'ร้านขายยา',c:26000,g:5600,lv:2,st:{C:3,S:3},nb:2,fan:['fah','som','kham','dao','ann'],d:'เภสัชกรใจดี ถามแพ้ยาทุกครั้ง'},
cat:{n:'คาเฟ่แมว',c:40000,g:7600,lv:3,st:{F:3,C:-2},nb:3,fan:['ploy','ann','ton','dao','lam'],d:'แมวเป็นเจ้าของ คนเป็นพนักงาน'},
spa:{n:'นวดแผนไทย',c:55000,g:9800,lv:3,st:{F:3},nb:2,fan:['fah','ann','sia','dao','kham'],d:'เสียงร้องโอ๊ยคือเสียงชม'},
gym:{n:'ฟิตเนสห้องแถว',c:75000,g:12500,lv:3,st:{F:5},nb:-3,fan:['sia','ploy','gam','jon','lam'],d:'ดัมเบลหล่นทุกสิบนาที'},
otop:{n:'ร้านของฝากประจำจังหวัด',c:90000,g:14500,lv:4,st:{F:2},nb:1,fan:['ann','jon','kham','ploy'],d:'ทุกสาขาขายไม่เหมือนกัน คนซื้อกลับไปฝากตัวเอง'},
shabu:{n:'ชาบูหม้อเดียว',c:110000,g:17000,lv:4,st:{F:3,C:-2},nb:-2,fan:['ton','gam','win','sia'],d:'หม้อเดียวจริง ๆ ทั้งร้านนั่งล้อมด้วยกัน'},
dent:{n:'คลินิกหมอฟันใจดี',c:150000,g:21000,lv:5,st:{C:4,S:3},nb:1,fan:['ann','fah','ploy','sia'],d:'หมอเล่านิทานจบพอดีตอนถอนเสร็จ'},
cowk:{n:'โคเวิร์กกิงสเปซ',c:175000,g:23500,lv:5,st:{W:8},nb:2,fan:['ton','ann','ploy','gam'],d:'ทุกคนใส่หูฟัง ไม่มีใครเปิดเพลง'},
dance:{n:'สตูดิโอเต้น',c:220000,g:29000,lv:6,st:{F:4},nb:-3,fan:['ploy','fah','lam','ton'],d:'กระจกบานใหญ่ เห็นความจริงทุกมุม'},
nurs:{n:'เนอสเซอรี่ก๊วนตัวเล็ก',c:260000,g:33500,lv:6,st:{S:5},nb:2,fan:['ann','fah','win','pom'],d:'เด็กหลับพร้อมกันวันละสิบนาที ครูก็หลับด้วย'},
cine:{n:'โรงหนังสิบสองที่นั่ง',c:330000,g:41000,lv:7,st:{F:6},nb:1,fan:['gam','ploy','dao','ton'],d:'เก้าอี้ตัวที่สิบสามเป็นของแมว'},
sky:{n:'ภัตตาคารลอยฟ้า',c:460000,g:56000,lv:8,st:{F:8},nb:3,fan:['sia','dao','ann','jon'],d:'เมนูแพงที่สุดคือไข่เจียว เพราะเจ้าของหอทอดเอง'}};
const FAN={wash:['ton','ann','fah','win'],water:['gam','pom','win'],tam:['win','lam','pom','som','dao'],cafe:['ann','ploy','sia','kham'],mart:['gam','fah','ton','ploy'],mkt:['som','dao','kham','lam'],bbq:['ton','win','pom','jon','gam'],kara:['lam','dao','ploy','som'],pool:['sia','ploy','jon','fah'],ball:['ploy','ton','jon','kham'],tram:['som','win','fah','ton'],fire:['gam','ploy','lam','dao']};
for(const k in FS)FAN[k]=FS[k].fan;
/* ขั้นสูงขึ้นได้เงินต่อขั้นมากขึ้น ชดเชยราคาที่แพงขึ้น */
const lg=l=>l*(1+.08*(l-1));
/* ขั้นสูงสุดของร้านตามระดับหอ */
const MX=10,shMax=s=>[0,2,5,5,5,6,7,8,10][s.lv];
const list=s=>s.rooms.map((r,i)=>r.sh?i:-1).filter(i=>i>=0),find=(s,k)=>s.rooms.findIndex(r=>r.sh&&r.sh.k===k),fsN=s=>list(s).length;
const open=(s,k)=>FS[k]?find(s,k)>=0:s.sh[k]?s.sh[k].l>0:s.pj[k]>0;
const fans=(s,k)=>D.T(s).filter(r=>FAN[k].includes(r.t.k)).length;
const fsG=(s,k,l)=>Math.round(FS[k].g*D.mul(s)*lg(l)*(.5+D.occ(s)/28)*(1+Math.min(.5,fans(s,k)*.06))*D.pk(s,'sh',1)*(M.vibe(s)==='f'?1.15:1)*M.shm(s));
const fsInc=s=>s.rooms.reduce((n,r)=>n+(r.sh?fsG(s,r.sh.k,r.sh.l):0),0);
const fsCost=(s,k,l=0)=>D.price(FS[k].c*D.mul(s),l),fsMax=shMax;
/* ค่าใช้จ่ายเพิ่มของแต่ละห้อง: ห้องว่าง 0, ห้องยังไม่สร้าง = ค่าสร้าง, มีคนอยู่ = ชดเชยค่าเช่า 2 วัน, -1 = ใช้ไม่ได้ */
const extra=(s,i)=>{const r=s.rooms[i];if(!r||r.sh)return-1;if(!r.b)return Math.floor(i/5)<D.floors(s)?D.roomCost(s,i):-1;if(!r.t)return 0;return D.isWed(s,r.t.id)||M.mid(r.t)?-1:D.rent(s,i)*2};
const got=(s,k)=>{const l=D.T(s).filter(r=>FAN[k].includes(r.t.k));l.forEach(r=>{r.t.h=D.cl(r.t.h+10);r.t.rel=Math.min(10,r.t.rel+1)});if(l.length)D.note(s,l.length+' คนที่อยากได้'+nameOf(k)+'ดีใจมาก สุข +10 สนิท +1')};
const fsOpen=(s,k,i)=>{if(!FS[k]||s.lv<FS[k].lv||find(s,k)>=0)return 0;const e=extra(s,i);if(e<0||!D.pay(s,fsCost(s,k)+e))return 0;const r=s.rooms[i];if(r.t){D.leave(s,i,'รับเงินชดเชยแล้วย้ายออก ให้ร้านใหม่มาแทน');D.all(s,-3)}r.b=1;r.own=0;r.late=0;r.wait=0;r.k=0;r.sh={k,l:1};D.doing(s,'up');D.say(s,FS[k].n+' เปิดที่ห้อง '+D.num(i)+' แล้ว');got(s,k);return 1};
const fsUp=(s,i)=>{const h=s.rooms[i]&&s.rooms[i].sh;if(!h||h.l>=fsMax(s)||!D.pay(s,fsCost(s,h.k,h.l)))return 0;h.l++;D.doing(s,'up');return 1};
const back=(s,i)=>{const h=s.rooms[i].sh;let n=0;for(let l=0;l<h.l;l++)n+=fsCost(s,h.k,l);return Math.round(n*.4/10)*10};
const fsClose=(s,i)=>{const h=s.rooms[i]&&s.rooms[i].sh;if(!h)return 0;const x=back(s,i);s.cash+=x;s.rooms[i].sh=null;D.say(s,FS[h.k].n+' ปิดแล้ว ห้อง '+D.num(i)+' กลับมาให้เช่า');return x};
/* ---------- ความต้องการของชาวหอ ---------- */
const nameOf=k=>(FS[k]||D.SH[k]||M.PJ[k]).n;
const ST={C:['maid','roof'],S:['cctv','guard'],F:['bed','park','lift'],W:['wifi']};
const upFor=(s,j)=>{const a=ST[j].filter(k=>s.up[k]<(D.UP[k].max||D.UMX)),o=a.filter(k=>s.lv>=(D.UP[k].lv||1)&&s.up[k]<D.upMax(s,k)).sort((x,y)=>D.price(D.UP[x].c,s.up[x])-D.price(D.UP[y].c,s.up[y]));return o[0]||a[0]||''};
const wantK=(s,t)=>Object.keys(FAN).filter(k=>FAN[k].includes(t.k)&&!open(s,k)&&!(s.bl&&s.bl.k===k)&&lvOf(s,k)<=s.lv+1);
const lvOf=(s,k)=>FS[k]?FS[k].lv:D.SH[k]?D.SH[k].lv||1:M.pjLv(s,k);
/* คืน [{y ชนิด, k, l:[ผู้เช่า], i ห้องแรก}] เรียงจากคนอยากได้มากสุด ของที่ยังเปิดไม่ได้ไปอยู่ท้าย */
const needs=s=>{const m={},x=D.stats(s),add=(y,k,t,i)=>{const q=m[y+k]=m[y+k]||{y,k,l:[],i};q.l.push(t)};
 s.rooms.forEach((r,i)=>{const t=r.t;if(!t)return;const c=D.CH[t.k];if(r.k)add('fix','',t,i);if(x[c.want[0]]<c.want[1])add('st',c.want[0],t,i);if(!D.fit(r,c))add('sty',c.like[0],t,i);for(const k of wantK(s,t))add('shop',k,t,i)});
 return Object.values(m).map(q=>({...q,lock:q.y==='shop'?Math.max(0,lvOf(s,q.k)-s.lv):q.y==='sty'?0:0})).sort((a,b)=>(a.lock?1:0)-(b.lock?1:0)||(b.y==='fix')-(a.y==='fix')||b.l.length-a.l.length)};
/* ---------- ต่อเข้ากับกติกาเดิม ---------- */
const inc0=M.inc,st0=M.st,gl0=M.gl;
M.inc=s=>inc0(s)+fsInc(s);
M.st=(s,j)=>st0(s,j)+s.rooms.reduce((n,r)=>n+(r.sh&&FS[r.sh.k].st[j]||0),0);
M.gl=(s,t)=>gl0(s,t)+Math.min(6,Object.keys(FAN).reduce((n,k)=>n+(FAN[k].includes(t.k)&&open(s,k)?1.5:0),0))-(M.ex(s)-1)*1.5;
const nb=(s,i)=>[i-1,i+1].reduce((n,j)=>n+(j>=0&&j<s.rooms.length&&(j/5|0)===(i/5|0)&&s.rooms[j].sh?FS[s.rooms[j].sh.k].nb:0),0);
const rsh=x=>x&&typeof x.k==='string'&&Object.prototype.hasOwnProperty.call(FS,x.k)?{k:x.k,l:Math.min(MX,Math.max(1,Math.floor(+x.l)||1))}:null;
Object.assign(M,{MX,shMax,FS,FAN,lg,fsN,find,fsG,fsInc,fsCost,fsMax,extra,fsOpen,fsUp,fsClose,back,got,needs,upFor,nameOf,wantK,lvOf,nb,rsh});
})(typeof window==='undefined'?globalThis:window);
