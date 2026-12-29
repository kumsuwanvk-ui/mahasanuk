/* หอพักมหาสนุก: ซื้อชั้นเพิ่มได้ตลอด ทรงตึก สี ของแต่งตึก และส่วนต่อเติมข้างตึก โหลดหลัง home.js ก่อน engine.js
   s.fl = จำนวนชั้นห้องพัก (ไม่นับชั้นร้านค้า), s.xt = {ส่วนต่อเติม: ขั้น}, s.bd = {sh ทรง, pt สี, on ของที่โชว์อยู่, own ของที่ซื้อแล้ว}
   ทั้งสามแยกตามสาขา ส่วน s.shp = ทรงที่ซื้อแล้ว ใช้ร่วมกันทุกสาขา */
(root=>{
const M=root.MORE,own=(q,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(q,k);
/* ---------- ชั้น ---------- */
const MF=15,F0=[0,2,4,6,6,8,10,10,10];/* F0 = ชั้นที่ระดับหอแจกให้ฟรีสะสม */
const FC=[0,0,2e4,28e3,6e4,8e4,26e4,32e4,52e4,64e4,12e5,17e5,24e5,34e5,48e5],LIFT=4;/* ตั้งแต่ชั้น 6 ขึ้นไปต้องมีลิฟต์ */
const flCost=s=>s.fl<MF?Math.round(FC[s.fl]*D.mul(s)/10)*10:0;
const addFl=(s,n)=>{if(s.fl>=MF)return 0;const f=s.fl++;for(const j of[1,3].slice(0,n))s.rooms[f*5+j].b=1;return 1};
const flBuy=s=>{if(s.fl>=MF||!D.pay(s,flCost(s)))return 0;addFl(s,2);D.doing(s,'up');D.say(s,'ต่อตึกถึงชั้น '+(s.fl+1)+' แล้ว ช่างบอกว่าวิวดี แต่ขอไม่มองลงไป');return 1};
/* เลื่อนระดับ: ได้ชั้นฟรีเหมือนเดิม ถ้าตึกเต็มแล้วได้เพชรแทน */
const lvFl=s=>{let n=0,g=0;for(let i=F0[s.lv]-F0[s.lv-1];i>0;i--)addFl(s,1)?n++:g+=5;s.gem+=g;return{n,g}};
const steep=(s,i)=>Math.floor(i/5)>=LIFT&&!s.up.lift;
/* ---------- ทรงตึก (จ่ายเป็นเพชร ซื้อครั้งเดียวใช้ได้ทุกสาขา) ---------- */
const SHP={
std:{n:'ตึกแถวดั้งเดิม',g:0,b:0,d:'ทรงที่ช่างทั้งซอยสร้างเป็น'},
mod:{n:'โมเดิร์นกระจกเฉียง',g:12,b:10,d:'หลังคาเฉียงกระจกทั้งแผ่น นกยังงงว่าทางไหน'},
cat:{n:'ตึกแมวส้ม',g:18,b:14,d:'มีหู มีหาง มีอุ้งเท้า และไม่สนใจใคร'},
euro:{n:'วิลล่าโรมัน',g:45,b:17,d:'เสาเยอะจนต้องเดินอ้อม โดมไว้เก็บเสียงร้องเพลง'},
thai:{n:'เรือนไทยหลังคาทอง',g:70,b:20,d:'หลังคาซ้อนชั้น ช่อฟ้าชี้ตรงไปทางร้านส้มตำ'},
pot:{n:'หม้อหุงข้าวยักษ์',g:80,b:21,d:'ของที่ระลึกจากเสี่ยเล้ง เปิดฝาแล้วหอมทั้งซอย',w:1},
fort:{n:'ปราสาทเจ้าหญิง',g:120,b:25,d:'หอคอยคู่พร้อมธง มังกรขอเช่าแล้วแต่ห้องไม่พอ'}};
const shpNo=(s,k)=>SHP[k].w&&M.rvWon(s)<1?'ซื้อหอเสี่ยเล้ง 1 แห่งก่อน':'';
const shpDo=(s,k)=>{if(!own(SHP,k)||s.bd.sh===k)return 0;if(!s.shp[k]){if(shpNo(s,k)||s.gem<SHP[k].g)return 0;s.gem-=SHP[k].g;s.shp[k]=1;D.doing(s,'up');D.say(s,'เปลี่ยนตึกเป็นทรง'+SHP[k].n+' ไปรษณีย์หาบ้านไม่เจอสองวัน')}s.bd.sh=k;return 1};
/* ---------- สีตึก c = [ผนังหน้า, ผนังข้าง, ขอบชั้น] ---------- */
const PT={
'':{n:'สีตามระดับหอ',b:0,p:0},
mint:{n:'มินต์นมสด',b:6,p:6e3,c:['#a8e6cf','#6fc3a4','#ffffff']},
rose:{n:'ชมพูลูกกวาด',b:6,p:6e3,c:['#ffb3cf','#e5829f','#fff3f7']},
sky:{n:'ฟ้าทะเลใส',b:6,p:6e3,c:['#8fd3ff','#559fd8','#ffffff']},
sun:{n:'ส้มพระอาทิตย์ตก',b:8,p:12e3,c:['#ff9a5a','#d9633f','#ffe08a']},
leaf:{n:'เขียวป่าฝน',b:8,p:12e3,c:['#5aa06a','#37734a','#f3e6bd']},
navy:{n:'กรมท่าขอบทอง',b:11,p:4e4,c:['#2f4a86','#1f3260','#ffcf4a']},
noir:{n:'ดำทองโรงแรมห้าดาว',b:14,p:12e4,c:['#3a3842','#24232b','#e8b83a']}};
const ptCost=(s,k)=>Math.round(PT[k].p*D.mul(s)/10)*10;
const ptDo=(s,k)=>{if(!own(PT,k)||s.bd.pt===k)return 0;if(k&&!s.bd.own['p-'+k]){if(!D.pay(s,ptCost(s,k)))return 0;s.bd.own['p-'+k]=1;D.doing(s,'up')}s.bd.pt=k;return 1};
/* ---------- ของแต่งตึก เปิดปิดได้หลังซื้อ ---------- */
const DC={
flag:{n:'ธงราวดาดฟ้า',b:4,p:3e3,d:'ปลิวทุกวัน แม้วันที่ไม่มีลม'},
awn:{n:'กันสาดลายทาง',b:6,p:9e3,d:'คลุมหน้าร้านทั้งแถวและหน้าต่างข้างตึก'},
lamp:{n:'เสาไฟย้อนยุค',b:6,p:15e3,d:'สว่างพอให้เห็นว่าใครแอบทิ้งขยะ'},
vine:{n:'สวนห้อยทุกชั้น',b:9,p:3e4,d:'ไม้เลื้อยห้อยลงมาทั้งตึก กิ้งก่าย้ายเข้าฟรี'},
rug:{n:'พรมแดงหน้าหอ',b:7,p:45e3,d:'เดินไปซื้อลูกชิ้นแบบดารา'},
lite:{n:'ไฟเส้นรอบตึก',b:12,p:9e4,d:'กลางคืนเห็นจากสามซอย'},
neon:{n:'ป้ายหอนีออน',b:13,p:15e4,d:'ป้ายชื่อหอเรืองแสง แมลงเม่ารักมาก'}};
const dcCost=(s,k)=>Math.round(DC[k].p*D.mul(s)/10)*10;
const dcDo=(s,k)=>{if(!own(DC,k))return 0;const b=s.bd;if(!b.own[k]){if(!D.pay(s,dcCost(s,k)))return 0;b.own[k]=1;b.on[k]=1;D.doing(s,'up');return 1}if(b.on[k])delete b.on[k];else b.on[k]=1;return 1};
/* ความสวย 0-100: ค่าเช่าสูงสุด +6% คนมาขอเช่าเร็วขึ้นสูงสุด 25% ชื่อเสียงสูงสุด +20 ต่อสัปดาห์ */
const nice=s=>s.bd?Math.min(100,SHP[s.bd.sh].b+PT[s.bd.pt].b+Object.keys(s.bd.on).reduce((n,k)=>n+DC[k].b,0)):0;
const niceFx=v=>({r:v*.06,a:v*.25,p:Math.round(v/5)});
/* ---------- ส่วนต่อเติมข้างตึก 3 ขั้น: x ฝั่ง (-1 ซ้าย, 1 ขวา), r แถวชั้นที่เกาะ ---------- */
const XT={
green:{n:'สวนลอยฟ้า',x:-1,r:1,c:6e3,st:{C:3,F:2},d:'ปลูกผักไว้กิน แต่ตั๊กแตนกินก่อน'},
kitch:{n:'ครัวกลาง',x:-1,r:2,c:12e3,st:{F:5},h:1,d:'ใครหุงข้าวกินได้ทั้งชั้น ใครล้างจานยังไม่มีข้อสรุป'},
read:{n:'ห้องอ่านหนังสือ',x:-1,r:3,c:2e4,st:{W:7},d:'เงียบจนได้ยินเสียงคนแกะถุงขนม'},
nurse:{n:'ห้องพยาบาล',x:-1,r:4,c:35e3,st:{S:5,C:2},d:'พาราหนึ่งแผง กับกำลังใจไม่จำกัด'},
view:{n:'ระเบียงชมวิว',x:1,r:4,c:6e4,rp:1,h:1,d:'พื้นกระจก คนกล้าเดินมีสามคน'},
meet:{n:'ห้องประชุมให้เช่า',x:1,r:5,c:12e4,g:[0,2e4,6e4,15e4],d:'ประชุมหนึ่งชั่วโมง เรื่องจริงห้านาที'},
obs:{n:'หอดูดาว',x:-1,r:7,c:26e4,h:2,rp:1,d:'เห็นดาวเสาร์ชัด และเห็นห้องฝั่งตรงข้ามชัดกว่า'},
drone:{n:'ลานโดรนส่งของ',x:1,r:8,c:5e5,g:[0,7e4,2e5,48e4],st:{W:2},d:'พัสดุมาถึงก่อนกดสั่ง'}};
const XC=[1,2.5,6],RS=[0,3,6,14,24,30,36,42,50];
const xtCost=(s,k)=>Math.round(XT[k].c*XC[s.xt[k]||0]*D.mul(s)/10)*10,xtNo=(s,k)=>s.fl<XT[k].r?'ต้องมีชั้น '+(XT[k].r+1):'';
const xtDo=(s,k)=>{if(!own(XT,k)||(s.xt[k]||0)>2||xtNo(s,k)||!D.pay(s,xtCost(s,k)))return 0;s.xt[k]=(s.xt[k]||0)+1;D.doing(s,'up');D.say(s,'ต่อเติม'+XT[k].n+' ขั้น '+s.xt[k]+' เสร็จแล้ว ช่างลืมค้อนไว้หนึ่งอัน');return 1};
/* ผลของขั้น l เป็นรายการ [ชื่อ, ค่า] ใช้เทียบก่อนกับหลังบนหน้าจอ */
const xtFx=(s,k,l)=>{const u=XT[k],o=[];for(const j in u.st||{})o.push([D.STATN[j],u.st[j]*l]);if(u.h)o.push(['ความสุขทุกห้อง',u.h*l]);if(u.g)o.push(['รายได้ต่อสัปดาห์',Math.round(u.g[l]*D.mul(s))]);if(u.rp)o.push(['ชื่อเสียงต่อสัปดาห์',RS[s.lv]*u.rp*l]);return o};
const each=(s,f)=>s.xt?Object.keys(s.xt).reduce((n,k)=>n+f(XT[k],s.xt[k]),0):0;
/* ---------- ห้อง 5 ระดับ ต่างกันอย่างไร ---------- */
const QD=[['ผนังปูนเปลือย','พัดลมเพดาน','ฟูกวางพื้น'],['ทาสีใหม่','แอร์','เตียงเดี่ยว'],['ผนังไม้ครึ่งบาน','หน้าต่างกว้าง','เตียงคู่และทีวี'],['กระจกสูงจรดพื้น','โคมระย้า','ขอบทองและโซฟา'],['วิวเมืองเต็มผนัง','เสาหินอ่อน','พรมแดงและเพดานทอง']];
/* ค่าของห้อง i ถ้าเป็นระดับ q */
const roomAt=(s,i,q)=>{const r=s.rooms[i],o=r.q;r.q=q;const x={rent:r.t?D.rent(s,i):Math.round(D.Q[q].rent*D.mul(s)*D.bonus(s)/10)*10,hap:r.t?Math.round(D.goal(s,i)):q*3,util:Math.round([0,350,1100,2400,4200][q]*D.mul(s)),who:D.KEYS.filter(k=>D.CH[k].q<=q&&(D.CH[k].ci==null||D.CH[k].ci===s.ct)).length};r.q=o;return x};
/* ---------- ต่อเข้ากับกติกาเดิม ---------- */
const o={...M};
M.st=(s,j)=>o.st(s,j)+each(s,(u,l)=>(u.st&&u.st[j]||0)*l);
M.gl=(s,t)=>o.gl(s,t)+each(s,(u,l)=>(u.h||0)*l);
M.nb=(s,i)=>o.nb(s,i)-(steep(s,i)?7:0);
M.inc=s=>o.inc(s)+each(s,(u,l)=>u.g?Math.round(u.g[l]*D.mul(s)):0);
M.bo=s=>o.bo(s)+nice(s)*.0006;
M.adv=s=>o.adv(s)*(1-nice(s)*.0025);
M.night=(s,d)=>{o.night(s,d);const r=niceFx(nice(s)).p+each(s,(u,l)=>u.rp?RS[s.lv]*u.rp*l:0);if(r)D.rep(s,r)};
M.fresh=()=>({...o.fresh(),fl:2,xt:{},bd:{sh:'std',pt:'',on:{},own:{}},shp:{std:1}});
M.load=(s,d)=>{o.load(s,d);const I=(x,a,b,f)=>typeof x==='number'&&isFinite(x)?Math.floor(Math.min(b,Math.max(a,x))):f;
 /* เซฟเก่าไม่มี fl ใช้จำนวนชั้นตามระดับเดิม และไม่ให้ต่ำกว่าห้องที่สร้างไว้แล้ว */
 s.fl=Math.max(I(d.fl,2,MF,F0[s.lv]),...s.rooms.map((r,i)=>r.b?Math.floor(i/5)+1:0));
 s.xt={};for(const k in XT)if(d.xt&&d.xt[k])s.xt[k]=I(d.xt[k],1,3,1);
 s.shp={std:1};for(const k in SHP)if(d.shp&&d.shp[k])s.shp[k]=1;
 const b=d.bd&&typeof d.bd==='object'?d.bd:{},q={sh:own(SHP,b.sh)&&s.shp[b.sh]?b.sh:'std',pt:'',on:{},own:{}};
 for(const k in PT)if(k&&b.own&&b.own['p-'+k])q.own['p-'+k]=1;for(const k in DC)if(b.own&&b.own[k]){q.own[k]=1;if(b.on&&b.on[k])q.on[k]=1}
 if(b.pt&&own(PT,b.pt)&&q.own['p-'+b.pt])q.pt=b.pt;s.bd=q};
M.BF.push('fl','xt','bd');
Object.assign(M,{MF,LIFT,flCost,flBuy,lvFl,steep,SHP,shpNo,shpDo,PT,ptCost,ptDo,DC,dcCost,dcDo,nice,niceFx,XT,xtCost,xtNo,xtDo,xtFx,QD,roomAt});
})(typeof window==='undefined'?globalThis:window);
