/* หอพักมหาสนุก: กติกาเงิน เวลา และผู้เช่าทั้งหมดอยู่ไฟล์นี้ ไม่แตะหน้าจอเลย
   1 นาทีจริง = 1 ชั่วโมงในเกม, 1 วันในเกม = 1 รอบบิล */
(root=>{
const R=Math.random,pick=a=>a[Math.floor(R()*a.length)],rnd=(a,b)=>a+Math.floor(R()*(b-a+1)),cl=(x,a=0,b=100)=>Math.min(b,Math.max(a,x));
const fmt=n=>Math.round(n).toLocaleString('en-US');
const RAR=['ธรรมดา','หายาก','พิเศษ','ตำนาน'];
const STATN={C:'ความสะอาด',S:'ความปลอดภัย',F:'สิ่งอำนวยความสะดวก',W:'Wi-Fi'};
const Q=[{n:'ห้องพัดลม',rent:2000,cost:0},{n:'ห้องแอร์',rent:3200,cost:7000,lv:2},{n:'ห้อง VIP',rent:5500,cost:22000,lv:3}];
const STY={min:{n:'มินิมอล',c:2500},game:{n:'เกมเมอร์',c:3500},jap:{n:'ญี่ปุ่น',c:3500},vin:{n:'วินเทจ',c:3000},lux:{n:'หรูหรา',c:8000}};
/* m ตัวคูณค่าเช่า, pun โอกาสจ่ายตรงเวลา, q ห้องขั้นต่ำ, want [ค่าที่สนใจ, ขั้นต่ำ] */
const CH={
ton:{n:['น้องต้น','น้องนัท','น้องใบเตย','น้องฟิล์ม'],job:'นักศึกษา',r:0,m:1,pun:1,len:[4,7],q:0,want:['W',46],like:['min','game'],ab:'จ่ายค่าเช่าตรงเวลาทุกครั้ง',say:['พี่ครับ Wi-Fi ช้าจนอาจารย์นึกว่าผมค้างไปแล้ว','ผมส่งงานตอน 23:59 เพราะเคารพเดดไลน์ครับ','มาม่ารสหมูสับถือเป็นผักได้ไหมครับพี่'],st:['ต้มมาม่าในกาน้ำร้อน เลยถูกแต่งตั้งเป็นเชฟประจำชั้น','สอบผ่านวิชาที่ลงมาแล้วสามรอบ อาจารย์ก็โล่งใจ','รับปริญญา แล้วขอถ่ายรูปกับเจ้าของหอก่อนพ่อแม่']},
som:{n:['ลุงสมชาย','ลุงประเสริฐ','ลุงมานพ'],job:'พ่อค้าลูกชิ้น',r:0,m:.9,pun:.93,len:[9,15],q:0,want:['S',55],like:['vin','jap'],ab:'แจกลูกชิ้นเพื่อนบ้าน ห้องติดกันสุขขึ้น และอยู่นาน',say:['ลูกชิ้นไม้นี้ให้ฟรี ไม้ต่อไปก็ฟรี ลุงขายไม่เป็น','ลุงขายมา 30 ปี น้ำจิ้มยังสูตรเดิม ขวดก็เดิม','ห้องข้าง ๆ ผอมไป ลุงเอาลูกชิ้นไปแขวนหน้าประตูให้แล้ว'],st:['เฉลยสูตรน้ำจิ้มลับ คือซื้อจากตลาด','ลูกค้าประจำต่อแถวยาวถึงหน้าหอ คิดว่าแจกของ','ตั้งชื่อลูกชิ้นรสใหม่ตามชื่อหอของคุณ']},
gam:{n:['น้องเกม','น้องบอส','น้องแรงค์'],job:'เกมเมอร์',r:0,m:1.2,pun:.85,len:[4,8],q:0,want:['W',62],like:['game','min'],ab:'จ่ายแพงกว่าปกติ แต่กินไฟเพิ่มรอบละ 250 บาท',say:['แป๊บนะพี่ ตานี้ตาสุดท้าย (พูดมาตั้งแต่เมื่อวาน)','ผมไม่ได้ตะโกน ผมกำลังสื่อสารกับทีม','แสงแดดคือไอเทมอะไรครับ'],st:['ชนะแข่งในซอย ได้ถ้วยเป็นถังน้ำแข็ง','ออกจากห้องครั้งแรกในสองสัปดาห์ เพื่อไปซื้อเก้าอี้','ได้เข้าทีมอาชีพ ขอใช้ชื่อทีมว่า มหาสนุก']},
win:{n:['พี่วินเอก','พี่วินโชค','พี่วินศักดิ์'],job:'วินมอเตอร์ไซค์',r:0,m:.95,pun:.88,len:[6,10],q:0,want:['F',50],like:['vin','game'],ab:'รู้จักทุกคนในซอย ความปลอดภัย +3 ต่อคน',say:['ซอยนี้ทางลัดผมเยอะ บางเส้นลัดจนอ้อม','ใครเข้าใครออกหอ ผมรู้หมด ยกเว้นกุญแจตัวเองอยู่ไหน','เดี๋ยวผมไปส่ง สองนาทีถึง (ไม่ได้บอกว่าถึงไหน)'],st:['ขับไปส่งนักศึกษาทันสอบ แล้วเผลอเข้าไปสอบด้วย','จับคนร้ายได้ เพราะเขาเรียกวินหนี','ได้รับเลือกเป็นหัวหน้าวิน เสื้อกั๊กเบอร์หนึ่ง']},
ann:{n:['คุณแอน','คุณมิ้นต์','คุณแพรว'],job:'พนักงานบริษัท',r:1,m:1.15,pun:.97,len:[6,10],q:1,want:['C',66],like:['min','jap'],ab:'ถ้าหอสะอาดเกิน 70 จะจ่ายเพิ่มอีก 15%',say:['ฝุ่นบนราวบันไดชั้นสาม วันนี้มีเจ็ดเม็ดค่ะ','ขอประชุมสั้น ๆ เรื่องถังขยะ มีสไลด์ 40 หน้าค่ะ','เลิกงานตรงเวลาค่ะ ตรงกับเวลาเริ่มงานวันถัดไป'],st:['ทำตารางเวรล้างจานให้ทั้งชั้น มีกราฟด้วย','ได้เลื่อนตำแหน่ง แลกกับการประชุมเพิ่มสามเท่า','ลาออกมาเปิดร้านต้นไม้ แล้วยังพักที่นี่เหมือนเดิม']},
fah:{n:['พยาบาลฟ้า','พยาบาลนุ่น','พยาบาลอาย'],job:'พยาบาลเวรดึก',r:1,m:1.1,pun:.98,len:[7,11],q:1,want:['S',66],like:['jap','min'],ab:'ดูแลสุขอนามัยทั้งหอ ความสะอาด +3 ต่อคน',say:['เพิ่งเลิกเวรค่ะ นี่เช้าหรือเย็นคะ','ใครปวดหัวมาหาได้ค่ะ ใครทำให้ปวดหัวก็มาด้วย','กาแฟแก้วนี้คือเพื่อนสนิทของหนู'],st:['ปฐมพยาบาลตุ๊กแกชั้นสอง ตอนนี้มันเรียกหาทุกคืน','หลับในลิฟต์ ขึ้นลงอยู่ 14 รอบ','ได้รางวัลพยาบาลดีเด่น ขอบคุณเจ้าของหอที่ห้ามคาราโอเกะ']},
pom:{n:['ช่างป้อม','ช่างหนุ่ย','ช่างเบิร์ด'],job:'ช่างซ่อมสารพัด',r:1,m:1,pun:.9,len:[7,12],q:0,want:['F',55],like:['vin','lux'],ab:'ซ่อมของเสียในห้องต่าง ๆ ให้ฟรี',say:['เทปพันสายไฟแก้ได้ทุกอย่าง ยกเว้นหนี้','เสียงดังแบบนี้ปกติครับ ถ้าเงียบเมื่อไหร่ค่อยวิ่ง','เหลือนอตสามตัว แปลว่าผมทำให้มันเบาลง'],st:['ซ่อมพัดลมจนกลายเป็นเครื่องปั่นน้ำผลไม้','ประดิษฐ์กริ่งประตูที่ร้องเป็นเสียงเจ้าของหอ','เปิดร้านซ่อมของตัวเอง ป้ายร้านเอียงแต่จงใจ']},
ploy:{n:['น้องพลอย','น้องมินนี่','น้องเจด้า'],job:'อินฟลูเอนเซอร์',r:2,m:1.35,pun:.9,len:[4,7],q:1,want:['C',72],like:['lux','min'],ab:'รีวิวหอให้ ได้ชื่อเสียงเพิ่ม 8 ทุกรอบบิล',say:['พี่คะ ขอแสงตรงบันไดหนีไฟหน่อยค่ะ','หอนี้มีมุมถ่ายรูปสามมุม หนูถ่ายไปเก้าร้อยรูป','ขอโทษนะคะ ช่วยเดินผ่านอีกทีได้ไหม เมื่อกี้หลุดโฟกัส'],st:['คลิปรีวิวราวตากผ้าของหอ มีคนดูล้านครั้ง','ทะเลาะกับไฟวงแหวน แล้วคืนดีกันออกสื่อ','ปักหมุดหอของคุณเป็นที่ที่ชอบที่สุดในประเทศ']},
dao:{n:['เจ๊ดาว','แม่หมอจันทร์','เจ๊มณี'],job:'หมอดูประจำซอย',r:2,m:1.25,pun:.92,len:[6,10],q:1,want:['F',62],like:['vin','lux'],ab:'ใบ้หวยแม่นขึ้น และพรจากศาลแรงขึ้นครึ่งเท่า',say:['ไพ่บอกว่าวันนี้จะมีคนมาทวงของ อ๋อ ค่าเช่านี่เอง','ดวงเธอดีมาก แต่ท่อน้ำเธอดวงไม่ดี','เลขเด็ดน่ะมี แต่เทวดาให้ใบ้เป็นท่าเต้น'],st:['ทำนายว่าไฟจะดับ แล้วเดินสะดุดปลั๊กเอง','ดูดวงให้หมาในซอย มันพยักหน้าทุกข้อ','ออกรายการทีวี แต่ทำนายวันออกอากาศผิด']},
sia:{n:['เสี่ยใหญ่','เสี่ยกำพล','เฮียเล้ง'],job:'นักธุรกิจร้อยล้าน',r:3,m:1.9,pun:.96,len:[8,12],q:2,want:['S',78],like:['lux','jap'],ab:'ชวนพวกพ้องมาด้วย โอกาสเจอผู้เช่าหายากเพิ่มขึ้นมาก',say:['ผมชอบที่นี่ มันทำให้นึกถึงตอนผมมีแค่สิบล้าน','ลิฟต์ช้าไปหน่อย ผมซื้อบริษัทลิฟต์ให้เอาไหม','ผมต่อราคาไข่เจียวได้ห้าบาท นี่แหละเคล็ดลับธุรกิจ'],st:['หนีบอดี้การ์ดไปกินส้มตำหน้าหอทุกเย็น','เฉลยว่าเคยเป็นเด็กหอเหมือนกัน ห้องพัดลม ชั้นสอง','เสนอซื้อหอ คุณไม่ขาย เสี่ยยิ้มแล้วขอต่อสัญญา']}};
const KEYS=Object.keys(CH);
const UP={
wifi:{n:'Wi-Fi ทั้งตึก',d:'Wi-Fi +14 นักศึกษาและเกมเมอร์มาบ่อยขึ้น',c:3000},
maid:{n:'แม่บ้าน',d:'ความสะอาด +9 มีค่าจ้างทุกรอบบิล',c:2500},
cctv:{n:'กล้องวงจรปิด',d:'ความปลอดภัย +5 ลดความเสียหายจากขโมย',c:3000},
guard:{n:'รปภ.',d:'ความปลอดภัย +7 มีค่าจ้างทุกรอบบิล',c:4500},
bed:{n:'เตียงและที่นอนดี',d:'สิ่งอำนวยความสะดวก +6',c:3500},
roof:{n:'หลังคากันรั่ว',d:'ลดค่าเสียหายเวลาฝนตกหนัก และความสะอาด +2',c:2500},
park:{n:'ที่จอดรถ',d:'สิ่งอำนวยความสะดวก +5 คนมีเงินสนใจมากขึ้น',c:5000,lv:2},
lift:{n:'ลิฟต์',d:'ใช้ปลดล็อกชั้น 6-7 และสิ่งอำนวยความสะดวก +8',c:45000,lv:2,max:1}};
const SH={
wash:{n:'เครื่องซักผ้าหยอดเหรียญ',c:4000,g:150},
water:{n:'ตู้น้ำหยอดเหรียญ',c:2500,g:70},
tam:{n:'รถเข็นส้มตำป้าแป๋ว',c:12000,g:300,lv:2},
cafe:{n:'ร้านกาแฟโบราณ',c:22000,g:520,lv:2},
mart:{n:'ร้านชำสะดวกซื้อ',c:48000,g:1000,lv:3}};
const upMax=(s,k)=>UP[k].max||(s.lv<2?2:s.lv<3?4:5),price=(c,n)=>Math.round(c*1.45**n/50)*50;
const FUR=[['ชุดเด็กหอดั้งเดิม',['พัดลมสามใบพัด','เสื่อน้ำมันลายหินอ่อน','เก้าอี้พลาสติกแดง','ตู้ผ้าใบซิปพัง']],['ชุดตัวตึงคืนนี้',['เก้าอี้เกมมิ่งมือสอง','โต๊ะคอมไฟเจ็ดสี','หูฟังตัดเสียงแม่เรียก','ตู้เย็นจิ๋วใส่น้ำแดง']],['ชุดบ้านยายใจดี',['ตู้กับข้าวไม้สัก','ทีวีจอตู้ลายไม้','โซฟาคลุมผ้าลูกไม้','นาฬิกาลูกตุ้ม']],['ชุดเศรษฐีใหม่',['เตียงหลุยส์ปิดทอง','โคมไฟระย้า','โต๊ะหินอ่อนแท้ 80%','ตู้ปลามังกร']]];
const LV=[null,{n:'หอพักมือใหม่'},{n:'เจ้าของหอพักมืออาชีพ',req:s=>[['รายได้ต่อรอบ '+fmt(20000),est(s),20000],['ผู้เช่า 8 คน',occ(s),8],['ความสุขเฉลี่ย 50%',hap(s),50]],get:'ต่อตึกชั้น 4-5, ห้องแอร์, ที่จอดรถ, ร้านส้มตำและกาแฟ'},
{n:'เจ้าของอพาร์ตเมนต์',req:s=>[['ชื่อเสียง 500',s.rep,500],['ผู้เช่า 17 คน',occ(s),17],['ความสุขเฉลี่ย 60%',hap(s),60],['ติดลิฟต์แล้ว',s.up.lift,1]],get:'ต่อตึกชั้น 6-7, ห้อง VIP, ร้านชำ และจ้างผู้จัดการได้'},
{n:'เจ้าของอสังหาริมทรัพย์',req:s=>[['ชื่อเสียง 2,500',s.rep,2500],['ผู้เช่า 28 คน',occ(s),28],['รายได้ต่อรอบ '+fmt(170000),est(s),170000],['ความสุขเฉลี่ย 75%',hap(s),75]],get:'ค่าเช่า +10% ทั้งตึก และตึกทาสีทอง'}];
const WISH=[{n:'น้ำแดงเปิดฝา',c:300,d:'เหตุการณ์ดีเกิดบ่อยขึ้น 1 วัน'},{n:'พวงมาลัยเจ็ดสี',c:500,d:'ทุกห้องสุขขึ้น 1 วัน'},{n:'ไข่ต้ม 99 ฟอง',c:900,d:'ค่าเช่า +10% 1 วัน'}];
/* ---------- ค่าต่าง ๆ ของหอ ---------- */
const T=s=>s.rooms.filter(r=>r.t),occ=s=>T(s).length,cnt=(s,k)=>T(s).filter(r=>r.t.k===k).length,built=s=>s.rooms.filter(r=>r.b).length,num=i=>(Math.floor(i/5)+2)*100+i%5+1,day=s=>Math.floor(s.t/24)+1;
const wish=(s,i)=>s.wish&&s.wish.i===i&&s.t<s.wish.u?(cnt(s,'dao')?1.5:1):0;
const stats=s=>({C:cl(64+s.up.maid*9+s.up.roof*2-occ(s)*1.35+Math.min(9,cnt(s,'fah')*3)+s.fx.C),S:cl(54+s.up.cctv*5+s.up.guard*7-occ(s)*.8+Math.min(9,cnt(s,'win')*3)+(s.dog?5:0)+s.fx.S),F:cl(46-occ(s)*.7+s.up.bed*6+s.up.park*5+s.up.lift*8+Object.keys(SH).filter(k=>s.sh[k].l).length*3),W:cl(38+s.up.wifi*14-occ(s)*1)});
const base=s=>{const x=stats(s);return .3*x.C+.25*x.S+.25*x.F+.2*x.W};
const fit=(r,c)=>r.y&&c.like.includes(r.y);
const near=(s,i)=>[i-1,i+1].some(j=>j>=0&&j<30&&Math.floor(i/5)===Math.floor(j/5)&&s.rooms[j].t&&s.rooms[j].t.k==='som');
const goal=(s,i,x=stats(s),b=base(s))=>{const r=s.rooms[i],c=CH[r.t.k];return cl(b*.6+13+r.q*3+(fit(r,c)?8:r.y?3:0)+(x[c.want[0]]>=c.want[1]?6:-9)+(near(s,i)?4:0)+(s.cat?3:0)+wish(s,1)*7-(r.k?16:0)+r.t.rel*.6)};
const hap=s=>{const a=T(s);return a.length?Math.round(a.reduce((n,r)=>n+r.t.h,0)/a.length):0};
const sets=s=>({com:KEYS.filter(k=>!CH[k].r).every(k=>s.col[k]),rare:KEYS.filter(k=>CH[k].r===1).every(k=>s.col[k]),top:KEYS.filter(k=>CH[k].r>1).every(k=>s.col[k]),fur:FUR.map((f,i)=>f[1].every((x,j)=>s.fur[i*4+j]))});
const week=()=>Math.floor((Date.now()/864e5+3)/7),star=()=>KEYS[week()%KEYS.length];
const bonus=s=>{const z=sets(s);return 1+(z.com?.05:0)+(z.top?.1:0)+z.fur.filter(Boolean).length*.05+Object.keys(s.fur).length*.005+(s.lv>3?.1:0)+wish(s,2)*.1+(fest()?.05:0)};
const rent=(s,i)=>{const r=s.rooms[i],t=r.t,c=CH[t.k];return Math.round(Q[r.q].rent*c.m*(.82+t.h/300)*(fit(r,c)?1.15:1)*(t.k==='ann'&&stats(s).C>=70?1.15:1)*(t.k===star()?1.2:1)*bonus(s)/10)*10};
const shopG=(s,k)=>Math.round(SH[k].g*s.sh[k].l*(.5+occ(s)/28)*(1+wish(s,2)*.1));
const est=s=>s.rooms.reduce((n,r,i)=>n+(r.t?rent(s,i):0),0)+Object.keys(SH).reduce((n,k)=>n+shopG(s,k)*8,0);
const costs=s=>({util:occ(s)*130+s.rooms.reduce((n,r)=>n+(r.t?[0,350,1100][r.q]:0),0)+cnt(s,'gam')*250,fix:built(s)*70*s.lv,staff:s.up.maid*200*s.lv+s.up.guard*300*s.lv+(s.mgr?1500:0)});
const spend=s=>{const c=costs(s);return c.util+c.fix+c.staff},unit=s=>Math.max(300,est(s)*.03);
const pay=(s,c)=>{if(!(c>=0)||s.cash<c)return false;s.cash-=c;return true},earn=(s,n)=>{s.cash+=n;s.tot+=n},rep=(s,n)=>{s.rep=Math.max(0,s.rep+(n>0&&sets(s).rare?n*1.1:n))};
const say=(s,x)=>{s.news.unshift({x,t:s.t});s.news.length=Math.min(s.news.length,14)};
const doing=(s,k,n=1)=>{s.st[k]=(s.st[k]||0)+n;s.dq[k]=(s.dq[k]||0)+n;s.wq[k]=(s.wq[k]||0)+n};
/* ---------- ปฏิทินจริง ---------- */
const dkey=(d=new Date())=>d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate();
const fest=(d=new Date())=>{const m=d.getMonth()+1,x=d.getDate();return m===12&&x>=20||m===1&&x<=7?'ปีใหม่':m===4&&x>=10&&x<=18?'สงกรานต์':m===11&&x>=10?'ลอยกระทง':''};
const LOGIN=[['1,000 บาท',s=>earn(s,1000)],['2 เพชร',s=>s.gem+=2],['2,500 บาท',s=>earn(s,2500)],['ชื่อเสียง 20',s=>rep(s,20)],['3 เพชร',s=>s.gem+=3],['6,000 บาท',s=>earn(s,6000)],['เฟอร์นิเจอร์สุ่ม 1 ชิ้น และ 5 เพชร',s=>{s.gem+=5;const l=[...Array(16).keys()].filter(i=>!s.fur[i]);if(l.length)s.fur[pick(l)]=1}]];
const newDay=s=>{const k=dkey();if(s.dk===k)return;if(s.dk>k)return;const y=new Date();y.setDate(y.getDate()-1);s.ln=s.dk===dkey(y)||!s.dk?s.ln+1:1;s.dk=k;s.lg=0;s.dq={};s.dg={};if(s.wk!==week()){s.wk=week();s.wq={};s.wg={}}};
const MIS=[['เก็บค่าเช่า 5 ครั้ง','rent',5,'500 บาท + 1 เพชร',s=>{earn(s,500);s.gem++}],['อัปเกรดอะไรก็ได้ 2 อย่าง','up',2,'800 บาท',s=>earn(s,800)],['รับผู้เช่าใหม่ 1 คน','in',1,'1 เพชร',s=>s.gem++],['คุยกับผู้เช่า 3 คน','talk',3,'ชื่อเสียง 10',s=>rep(s,10)],['เก็บเงินร้านค้า 4 ครั้ง','shop',4,'1,000 บาท',s=>earn(s,1000)]];
const WMIS=[['เก็บค่าเช่า 60 ครั้ง','rent',60,'5 เพชร',s=>s.gem+=5],['จัดการเหตุการณ์ 12 ครั้ง','ev',12,'ชื่อเสียง 60',s=>rep(s,60)],['แต่งห้อง 3 ห้อง','style',3,'4 เพชร',s=>s.gem+=4]];
const ACH=[['เปิดหอวันแรก','เก็บค่าเช่าครั้งแรก',s=>s.st.rent>0,10],['เต็มสองชั้นแรก','ผู้เช่า 10 คน',s=>occ(s)>=10,30],['ตึกเริ่มสูง','ถึงระดับ 2',s=>s.lv>1,50],['มีลิฟต์กับเขาแล้ว','ถึงระดับ 3',s=>s.lv>2,100],['หอในตำนาน','ถึงระดับ 4',s=>s.lv>3,300],['ปากเก่ง','คุยกับผู้เช่า 50 ครั้ง',s=>s.st.talk>=50,40],['รู้จักทุกคน','สะสมผู้เช่าครบ 10 แบบ',s=>Object.keys(s.col).length>=10,120],['นักดับไฟ','จัดการเหตุการณ์ 30 ครั้ง',s=>s.st.ev>=30,60],['เจ้ามือร้องไห้','ถูกหวย 1 ครั้ง',s=>s.st.lot>0,50],['เศรษฐีเงินล้าน','หาเงินรวม 1,000,000 บาท',s=>s.tot>=1e6,100],['ครอบครัวสี่ขา','มีทั้งหมาและแมว',s=>s.dog&&s.cat,30],['บ้านครบชุด','เฟอร์นิเจอร์ครบ 1 ชุด',s=>sets(s).fur.some(Boolean),80]];
/* ---------- เหตุการณ์: ชนิด p ดี n กลาง b ร้าย, o = ตัวเลือก [ข้อความ, ค่าใช้จ่ายเป็นกี่หน่วย, ผล] ---------- */
const all=(s,n)=>T(s).forEach(r=>r.t.h=cl(r.t.h+n)),one=(s,e,n)=>{const r=s.rooms[e.i];if(r&&r.t)r.t.h=cl(r.t.h+n)},win=(s,m)=>{const x=Math.round(unit(s)*m/50)*50;earn(s,x);return fmt(x)+' บาท'};
const EV={
coin:{k:'p',n:'เจอเงินในเครื่องซักผ้า',x:'เหรียญเต็มกำมือ พร้อมถุงเท้าข้างเดียวที่ไม่มีใครยอมรับ',o:[['เก็บเข้ากระปุกหอ',0,s=>'ได้ '+win(s,2.5)+' ส่วนถุงเท้ายังตามหาเจ้าของ'],['ประกาศหาเจ้าของ',0,s=>{all(s,4);rep(s,12);return'ไม่มีใครมารับ แต่ทุกคนไว้ใจคุณมากขึ้น ชื่อเสียง +12'}]]},
infl:{k:'p',n:'อินฟลูเอนเซอร์มาถ่ายคลิป',x:'"หอนี้ให้ฟีลเหมือนบ้านเพื่อนที่แม่ใจดีค่ะ"',o:[['พาทัวร์เอง',0,s=>{const a=stats(s).C>=65;rep(s,a?35:10);return a?'หอสะอาดจนคลิปดัง ชื่อเสียง +35':'กล้องจับได้ว่ามีหยากไย่ ชื่อเสียง +10'}],['จ้างแม่บ้านเก็บด่วนก่อน',1.5,s=>{rep(s,45);return'ทุกมุมเงาวับ ชื่อเสียง +45'}]]},
temple:{k:'p',n:'งานวัดหลังซอย',x:'ชิงช้าสวรรค์ หมอลำ และสาวน้อยตกน้ำ คนเดินผ่านหน้าหอทั้งคืน',o:[['ตั้งโต๊ะขายน้ำ',.5,s=>'ขายดีมาก ได้ '+win(s,3.5)],['พาทั้งหอไปเที่ยว',1,s=>{all(s,12);return'ทุกคนได้ตุ๊กตากลับมาคนละตัว ความสุข +12'}],['ยืนดูไฟชิงช้าจากระเบียง',0,s=>{all(s,4);return'โรแมนติกดี จนยุงมา ความสุข +4'}]]},
durian:{k:'p',n:'ป้าข้างบ้านฝากทุเรียน',x:'หมอนทองสามลูก กลิ่นไปถึงชั้นบนก่อนป้าเดินถึงประตู',o:[['เปิดโต๊ะกินด้วยกัน',0,s=>{all(s,8);return'ครึ่งหอรักคุณ อีกครึ่งย้ายไปนอนระเบียง ความสุข +8'}],['ขายต่อหน้าหอ',0,s=>'ได้ '+win(s,2)+' และผึ้งหนึ่งฝูง']]},
fresh:{k:'p',n:'มหาวิทยาลัยเปิดเทอม',x:'รถกระบะขนหมอนและตุ๊กตามาจอดหน้าหอสองคัน',o:[['แจกใบปลิวหน้ามอ',.5,s=>{spawn(s);spawn(s);return'มีคนสนใจเช่าเพิ่ม 2 คน'}],['รอเฉย ๆ เท่ ๆ',0,s=>{spawn(s);return'ความเท่ดึงดูดมาได้ 1 คน'}]]},
review:{k:'p',n:'ผู้เช่าเก่าเขียนรีวิว',x:'"ห้าดาว หักคะแนนไม่ลง เจ้าของหอยืนมองอยู่"',o:[['ขอบคุณและใส่กรอบ',0,s=>{rep(s,20);return'ชื่อเสียง +20'}],['แบ่งปันส่วนลดฉลอง',1,s=>{rep(s,15);all(s,7);return'ชื่อเสียง +15 ความสุข +7'}]]},
dog:{k:'p',n:'หมาประจำซอยมานอนหน้าหอ',x:'ตัวสีน้ำตาล หูพับข้างหนึ่ง ทำหน้าเหมือนจ่ายค่าเช่าแล้ว',if:s=>!s.dog,o:[['รับเลี้ยง ตั้งชื่อถุงทอง',.5,s=>{s.dog=1;return'ถุงทองเป็น รปภ. กะหลับ ความปลอดภัย +5 ถาวร'}],['ให้ข้าวแล้วปล่อยไป',0,s=>{all(s,3);return'มันเดินวนรอบหอแล้วกลับมานอนที่เดิม ความสุข +3'}]]},
uncle:{k:'p',n:'ลุงข้างห้องถูกหวย',x:'ลุงเลี้ยงหมูกระทะทั้งหอ และขอยืมเตาคุณ',o:[['ให้ยืมเตา',0,s=>{all(s,9);return'กลิ่นหมูกระทะติดม่านไปสามวัน ความสุข +9'}],['ขอเก็บค่าสถานที่',0,s=>'ลุงจ่ายให้ '+win(s,2)+' พร้อมสายตาเสียดาย']]},
cat:{k:'n',n:'ห้อง {r} แอบเลี้ยงแมว',x:'{p}ยืนยันว่าเป็นหมอนข้างที่ร้องเหมียวได้',if:s=>!s.cat&&occ(s),o:[['ให้เป็นแมวประจำหอ',.5,(s,e)=>{s.cat=1;one(s,e,15);return'ส้มจี๊ดรับตำแหน่งผู้จัดการฝ่ายนอน ทุกห้องสุข +3 ถาวร'}],['ทำเป็นไม่เห็นหาง',0,(s,e)=>{one(s,e,10);return'แมวกับคุณสบตากัน แล้วต่างคนต่างเดินจากไป'}],['ปรับตามกฎหอ',0,(s,e)=>{one(s,e,-14);return'ได้ค่าปรับ '+win(s,1)+' และรอยข่วนหนึ่งเส้น'}]]},
cart:{k:'n',n:'รถเข็นลูกชิ้นขอจอดหน้าหอ',x:'พี่คนขายบอกว่าจะบีบแตรเป็นทำนองเพราะ ๆ เท่านั้น',o:[['ให้จอดฟรี',0,s=>{all(s,6);return'ทั้งหออิ่ม ความสุข +6'}],['เก็บค่าที่',0,s=>'ได้ '+win(s,1.8)+' จ่ายเป็นเหรียญกับลูกชิ้นปลา']]},
kara:{k:'n',n:'งานแต่งท้ายซอยเปิดคาราโอเกะ',x:'เพลงเดียวกัน รอบที่เจ็ด คนร้องก็คนเดิม',o:[['ไปร่วมร้องด้วย',.7,s=>{all(s,7);rep(s,8);return'คุณได้ไมค์ แล้วไม่คืน ความสุข +7 ชื่อเสียง +8'}],['แจกที่อุดหู',.4,s=>{all(s,3);return'เงียบสงบ จนไม่มีใครได้ยินคุณเรียกเก็บค่าเช่า'}],['ปล่อยไป',0,s=>{all(s,-4);return'ทุกคนร้องเพลงนั้นได้หมดแล้ว ความสุข -4'}]]},
parcel:{k:'n',n:'พัสดุกองท่วมหน้าหอ',x:'97 กล่อง เป็นของห้องเดียวไปแล้ว 60',o:[['ทำชั้นวางพัสดุ',1,s=>{all(s,7);return'หาของเจอแล้ว รวมถึงของที่สั่งเมื่อปีก่อน ความสุข +7'}],['ให้หาเอาเอง',0,s=>{all(s,-3);return'มีคนเปิดผิดกล่อง ตอนนี้ทุกคนรู้ว่าใครสั่งวิก'}]]},
gecko:{k:'n',n:'ตุ๊กแกยักษ์บนฝ้าชั้น 2',x:'มันร้องเจ็ดครั้งพอดี ทั้งหอหยิบกระดาษมาจดเลข',o:[['ให้อยู่ต่อ',0,s=>{s.hint=s.lot.w%10;return'เจ๊ข้างบ้านตีเลขให้ หลักหน่วยน่าจะเป็น '+s.hint}],['เชิญออกอย่างสุภาพ',.5,s=>{all(s,4);return'มันมองคุณแบบผิดหวัง ความสุข +4'}]]},
plug:{k:'n',n:'ห้อง {r} ต่อปลั๊กพ่วงเจ็ดชั้น',x:'{p}เรียกมันว่างานศิลปะจัดวาง',if:s=>occ(s),o:[['เดินปลั๊กให้ใหม่',.8,(s,e)=>{one(s,e,14);return'ปลอดภัยแล้ว และห้องนั้นรักคุณมาก'}],['ยึดปลั๊กพ่วง',0,(s,e)=>{one(s,e,-10);rep(s,5);return'ชื่อเสียงเรื่องความปลอดภัย +5 แต่เจ้าของห้องงอน'}]]},
monk:{k:'n',n:'พระธุดงค์ปักกลดหลังหอ',x:'ท่านขอแค่น้ำเปล่า แต่ทั้งหอเตรียมเลขมาถาม',o:[['ถวายอาหารเช้า',.5,s=>{all(s,8);rep(s,8);return'ใจฟูกันทั้งหอ ความสุข +8 ชื่อเสียง +8'}],['กราบแล้วเก็บเลขมาฝาก',0,s=>{s.hint=s.lot.w%10;return'ท่านบอกให้มีสติ ทุกคนตีเป็นเลข '+s.hint}]]},
party:{k:'b',n:'ปาร์ตี้ห้อง {r}',x:'{p}บอกว่าเปิดเพลงเบาแล้ว แก้วน้ำห้องข้าง ๆ ยังสั่นอยู่',if:s=>occ(s)>2,o:[['ขึ้นไปเคาะประตู',0,(s,e)=>{all(s,3);one(s,e,-12);return'เงียบทันที ห้องอื่นขอบคุณ เจ้าของงานงอน'}],['ย้ายปาร์ตี้ไปดาดฟ้า',.8,s=>{all(s,7);return'กลายเป็นปาร์ตี้ทั้งหอ ความสุข +7'}],['ปิดไฟแกล้งหลับ',0,s=>{all(s,-7);return'ทุกคนรู้ว่าคุณยังไม่หลับ ความสุข -7'}]]},
air:{k:'b',n:'แอร์กับพัดลมเสียทั้งชั้น!',x:'ผู้เช่าเริ่มเข้าไปนั่งในตู้เย็นของร้านชำ',o:[['ซ่อมทันที',1.8,s=>{all(s,2);return'เย็นฉ่ำในหนึ่งชั่วโมง ความสุข +2'}],['รอช่างคิวถูก',.7,s=>{all(s,-5);return'ช่างบอกใกล้ถึงแล้ว ตั้งแต่เมื่อวาน ความสุข -5'}],['แจกพัดกระดาษ',0,s=>{all(s,-9);return'พัดมีโฆษณาหอคู่แข่ง ความสุข -9'}]]},
rain:{k:'b',n:'ฝนตกหนัก น้ำรั่ว',x:'ถังรองน้ำเรียงกันจนเล่นเป็นเพลงได้',o:[['ซ่อมหลังคา',0,s=>{const c=Math.min(s.cash,Math.round(unit(s)*(2.2-s.up.roof*.4)));s.cash-=c;return'จ่ายไป '+fmt(c)+' บาท ยิ่งอัปเกรดหลังคา ยิ่งเสียน้อยลง'}],['ถังน้ำก็สวยดี',0,s=>{s.fx.C=Math.max(-15,s.fx.C-7);all(s,-5);return'ห้องชื้น ความสะอาดลดลงชั่วคราว'}]]},
thief:{k:'b',n:'รองเท้าหายยกชั้น',x:'เหลือไว้ข้างเดียวทุกคู่ คนร้ายมีรสนิยมแปลก',o:[['เปิดกล้องไล่จับ',.3,s=>{const g=s.up.cctv+s.up.guard+(s.dog?1:0);if(g>=2){rep(s,15);all(s,4);return s.dog?'ถุงทองขุดไว้หลังหอทั้งหมด คดีปิด ชื่อเสียง +15':'จับได้คาถุงปุ๋ย ชื่อเสียง +15'}all(s,-5);return'ภาพมืดเกินไป เห็นแต่เงาแมว ความสุข -5'}],['ซื้อรองเท้าแตะแจก',1.2,s=>{all(s,6);return'ทั้งหอใส่สีเดียวกัน ดูเหมือนทีมกีฬา ความสุข +6'}],['บอกให้เดินเท้าเปล่า',0,s=>{all(s,-8);return'สุขภาพดีแต่ไม่มีใครขอบคุณ ความสุข -8'}]]},
black:{k:'b',n:'ไฟดับทั้งซอย',x:'หม้อแปลงระเบิดดังปุ้ง กระรอกยืนมองจากเสาไฟ',o:[['เช่าเครื่องปั่นไฟ',1.5,s=>{all(s,5);rep(s,10);return'หอเดียวในซอยที่สว่าง ชื่อเสียง +10'}],['จุดเทียนเล่าเรื่องผี',0,s=>{const g=R()<.55;all(s,g?6:-6);return g?'สนุกจนไม่มีใครกล้าเข้าห้องน้ำคนเดียว ความสุข +6':'เล่าเก่งเกินไป มีคนนอนไม่หลับ ความสุข -6'}]]},
pipe:{k:'b',n:'ท่อตันชั้น 2',x:'ช่างดึงออกมาได้วิกผม ช้อน และตุ๊กตาเป็ดหนึ่งครอบครัว',o:[['เรียกรถดูด',1.4,s=>{all(s,2);return'ไหลลื่นแล้ว เป็ดได้รับการช่วยเหลือครบ'}],['ลงมือเอง',0,s=>{if(cnt(s,'pom')||R()<.45){rep(s,8);return'สำเร็จ! ชื่อเสียงเจ้าของหอสู้ชีวิต +8'}s.fx.C=Math.max(-15,s.fx.C-8);return'ตอนนี้ตันสองจุด ความสะอาดลดลงชั่วคราว'}]]}};
const evNew=s=>{const rec=s.eh.slice(0,7),lastBad=s.eh[0]&&EV[s.eh[0]].k==='b',r=R()*100,g=40+wish(s,0)*20,k=r<g?'p':r<g+35||lastBad?'n':'b';let l=Object.keys(EV).filter(x=>EV[x].k===k&&!rec.includes(x)&&(!EV[x].if||EV[x].if(s)));if(!l.length)l=Object.keys(EV).filter(x=>EV[x].k!=='b'&&!s.eh.slice(0,4).includes(x)&&(!EV[x].if||EV[x].if(s)));const x=pick(l),o=s.rooms.map((q,i)=>q.t?i:-1).filter(i=>i>=0);s.ev={k:x,i:o.length?pick(o):0};s.eh=[x,...s.eh].slice(0,10)};
const evCost=(s,o)=>Math.round(o[1]*unit(s)/50)*50;
const evText=(s,x)=>{const r=s.rooms[s.ev.i];return x.replace('{r}',num(s.ev.i)).replace('{p}',r&&r.t?nm(r.t)+' ':'ผู้เช่า ')};
const evDo=(s,j)=>{const e=s.ev;if(!e)return'';const o=EV[e.k].o[j];if(!o||!pay(s,evCost(s,o)))return'';const tx=o[2](s,e);s.ev=null;s.nx=s.t+rnd(6,10);doing(s,'ev');say(s,evTextR(s,e)+' จบแล้ว: '+tx);return tx};
const evTextR=(s,e)=>EV[e.k].n.replace('{r}',num(e.i));
/* ---------- ผู้เช่า ---------- */
const nm=t=>CH[t.k].n[t.n]||CH[t.k].n[0];
const spawn=(s,force)=>{if(s.app.length>=4)s.app.shift();const sia=cnt(s,'sia'),W=[60,(s.lv>1?26:9)+s.up.park*2,s.lv>1?8+s.up.park+sia*6:0,s.lv>2?3+sia*3:0];const l=KEYS.map(k=>{const c=CH[k];let w=W[c.r]/KEYS.filter(x=>CH[x].r===c.r).length;if((k==='ton'||k==='gam')&&c.r===0)w*=1+s.up.wifi*.12;if(k===star())w*=2;if(!s.col[k])w*=1.6;if(c.q&&s.lv<=c.q)w=0;return[k,w]});let x=R()*l.reduce((n,a)=>n+a[1],0),k=force;if(!k)for(const a of l){x-=a[1];if(x<=0){k=a[0];break}}k=k||'ton';const n=CH[k].n.map((_,i)=>i),used=T(s).filter(r=>r.t.k===k).map(r=>r.t.n).concat(s.app.filter(a=>a.k===k).map(a=>a.n)),f=n.filter(i=>!used.includes(i));s.app.push({id:++s.uid,k,n:pick(f.length?f:n),u:s.t+22})};
const free=(s,k)=>s.rooms.map((r,i)=>i).filter(i=>{const r=s.rooms[i];return r.b&&!r.t&&r.q>=CH[k].q}).sort((a,b)=>(fit(s.rooms[b],CH[k])?1:0)-(fit(s.rooms[a],CH[k])?1:0)||s.rooms[a].q-s.rooms[b].q||a-b);
const accept=(s,id,i)=>{const a=s.app.find(x=>x.id===id);if(!a)return-1;if(i==null)i=free(s,a.k)[0];const r=s.rooms[i];if(!r||!r.b||r.t||r.q<CH[a.k].q)return-1;const c=CH[a.k];r.t={k:a.k,n:a.n,h:cl(base(s)+8,45,90),rel:0,left:rnd(...c.len),tk:-1};r.due=s.t+24;r.own=0;r.late=0;s.app=s.app.filter(x=>x!==a);const first=!s.col[a.k];s.col[a.k]=Math.max(1,s.col[a.k]||0);if(first)s.gem+=1+c.r;doing(s,'in');say(s,nm(r.t)+' ย้ายเข้าห้อง '+num(i)+' พร้อมพัดลมหนึ่งตัวและความหวัง');return i};
const leave=(s,i,why)=>{const r=s.rooms[i];if(!r.t)return;earn(s,r.own);say(s,nm(r.t)+' ห้อง '+num(i)+' '+why);r.t=null;r.own=0;r.late=0};
const collect=(s,i)=>{const r=s.rooms[i];if(!r.own||r.late)return 0;const x=r.own;earn(s,x);r.own=0;doing(s,'rent');return x};
const chase=(s,i,soft)=>{const r=s.rooms[i];if(!r.t||!r.late)return'';r.late=0;if(soft){r.t.rel=Math.min(10,r.t.rel+1.5);r.t.h=cl(r.t.h+8);r.due=Math.min(r.due,s.t+6);r.own=Math.round(r.own*.85);r.wait=s.t+6;return nm(r.t)+' ซึ้งใจมาก ขอจ่าย 85% ในอีก 6 ชั่วโมง'}r.t.h=cl(r.t.h-8);const x=collect(s,i);return nm(r.t)+' ควักเงินจากกระปุกหมู จ่าย '+fmt(x)+' บาท'};
const talk=(s,i)=>{const r=s.rooms[i],t=r.t;if(!t||t.tk===day(s))return null;t.tk=day(s);const c=CH[t.k],a=Math.floor(t.rel/3);t.rel=Math.min(10,t.rel+1);t.h=cl(t.h+4);doing(s,'talk');const b=Math.floor(t.rel/3);if(b>a&&b<=3){const n=Math.max(s.col[t.k]||1,b+1),nw=n>(s.col[t.k]||1);s.col[t.k]=n;if(nw)s.gem+=2;return{x:c.st[b-1],story:b,gem:nw}}return{x:pick(c.say)}};
const fixCost=s=>cnt(s,'pom')?0:Math.round(unit(s)*.35/50)*50;
const GOSSIP=['ห้อง {r} กินมาม่าทุกวัน วันนี้ใส่ไข่ แปลว่าเงินเดือนออก','ห้อง {r} เปิดเพลงยันตีสาม เพลงเดียวด้วย','มีคนเห็น{p}คุยกับตู้น้ำหน้าหอ ตู้น้ำเริ่มตอบ','ห้อง {r} ตากผ้าทีเดียว 14 ตัว สีดำล้วน','{p}ซื้อต้นไม้มาเพิ่มอีกแล้ว ประตูห้องเริ่มเปิดไม่ออก','ห้อง {r} สั่งของมาส่งเจ็ดรอบ ไรเดอร์จำชื่อได้แล้ว','{p}ซ้อมเต้นหน้ากระจก กระจกขอย้ายห้อง','ห้อง {r} แอบใช้หม้อหุงข้าวต้มสุกี้ ทั้งชั้นได้กลิ่นและยังไม่มีใครถูกชวน','{p}ลืมกุญแจห้องรอบที่สาม รอบนี้ลืมไว้ในตู้เย็น','เห็นเงาบนดาดฟ้า สรุปเป็น{p}ออกไปรับ Wi-Fi'];
/* ---------- เดินเวลา ---------- */
const drawLot=s=>{const w=s.lot.w,b=s.lot.b;let x='หวยซอยออก '+String(w).padStart(2,'0');if(b){const n=b.n===w?40:b.n%10===w%10||Math.floor(b.n/10)===Math.floor(w/10)?3:0;if(n){earn(s,b.c*n);x+=' คุณถูก'+(n>3?'ตรง ๆ':'หนึ่งหลัก')+' ได้ '+fmt(b.c*n)+' บาท';doing(s,'lot')}else x+=' คุณซื้อ '+String(b.n).padStart(2,'0')+' ใกล้มาก ถ้านับว่าเป็นตัวเลขเหมือนกัน'}if(b)s.pop.push(x);say(s,x);s.lot={w:rnd(0,99),d:s.lot.d+3,b:null};s.hint=null};
const step=(s,dh)=>{const n=Math.max(1,Math.ceil(dh/.25)),d=dh/n;for(let q=0;q<n;q++){const d0=day(s);s.t+=d;const x=stats(s),b=base(s);
 s.rooms.forEach((r,i)=>{if(!r.t)return;const t=r.t;t.h+=(goal(s,i,x,b)-t.h)*(1-Math.exp(-d/14));
  if(r.wait&&s.t>=r.wait)r.wait=0;
  if(s.t>=r.due){r.due+=24;if(r.own>=rent(s,i)*1.9)return;r.own+=rent(s,i);const c=CH[t.k];if(R()>c.pun)r.late=1;rep(s,(t.h>=80?4:t.h>=58?2:t.h<35?-1:0)+(t.k==='ploy'?8:0));t.left--;
   if(t.left<=0){if(R()<(t.h>=48?.55+t.h/400:t.h/130)){t.left=rnd(...c.len);say(s,nm(t)+' ต่อสัญญาห้อง '+num(i)+' อีก '+t.left+' รอบ')}else return leave(s,i,t.h>=48?'ครบสัญญาแล้วย้ายไปเริ่มชีวิตบทใหม่ กอดลาแม่บ้านทุกคน':'ไม่ต่อสัญญา เก็บของเงียบ ๆ แต่ลืมหม้อหุงข้าว')}}
  if(t.h<26&&!r.k&&R()<d*.03)leave(s,i,'ทนไม่ไหว ย้ายออกไปแล้ว')});
 for(const k in SH){const h=s.sh[k];if(h.l&&s.t>=h.u){h.u=s.t+3;h.own=Math.min(h.own+shopG(s,k),shopG(s,k)*4)}}
 s.fx.C+=(0-s.fx.C)*d/30;s.fx.S+=(0-s.fx.S)*d/30;
 if(s.t>=s.na){s.na=s.t+rnd(25,50)/10/(1+Math.min(1.2,s.rep/1500));if(s.app.length<3)spawn(s)}
 s.app=s.app.filter(a=>s.t<a.u);
 if(s.t>=s.nk){s.nk=s.t+rnd(4,8);const l=s.rooms.filter(r=>r.t&&!r.k);if(l.length&&s.rooms.filter(r=>r.k).length<3)pick(l).k=rnd(1,4)}
 if(s.t>=s.nn){s.nn=s.t+rnd(2,4);const o=s.rooms.map((r,i)=>i).filter(i=>s.rooms[i].t);if(o.length){const i=pick(o);say(s,pick(GOSSIP).replace('{r}',num(i)).replace('{p}',nm(s.rooms[i].t)+' '))}}
 if(!s.ev&&s.t>=s.nx)evNew(s);
 if(s.t>=s.lot.d*24-8)drawLot(s);
 if(s.mgr){s.rooms.forEach((r,i)=>{if(r.own&&!r.late&&!r.wait)collect(s,i)});for(const k in SH)if(s.sh[k].own)shopGet(s,k)}
 if(day(s)!==d0){const c=Math.min(s.cash,spend(s));s.cash-=c;say(s,'จ่ายค่าน้ำไฟ ซ่อมบำรุง และพนักงาน '+fmt(c)+' บาท')}}};
const shopGet=(s,k)=>{const x=s.sh[k].own;if(!x)return 0;earn(s,x);s.sh[k].own=0;doing(s,'shop');return x};
/* ออฟไลน์: ผู้ดูแลเก็บแทนได้ 25% ของกำไร สูงสุด 8 ชั่วโมงจริง เวลาในเกมไม่เดิน จึงไม่มีเรื่องร้ายตอนไม่อยู่ */
const offline=(s,now=Date.now())=>{const ms=now-s.last;s.last=now;if(!(ms>9e4))return null;const h=Math.min(8,ms/36e5),x=Math.round(Math.max(0,est(s)-spend(s))*h*60/24*.25);s.cash+=x;s.tot+=x;return{h,x,full:ms>=288e5}};
/* ---------- ซื้อของ ---------- */
const floors=s=>Math.min(3,s.lv),roomCost=(s,i)=>Math.round((i<20?7000:13000)*1.05**(built(s)-(i<20?10:20))/100)*100;
const buyRoom=(s,i)=>{if(s.rooms[i].b||Math.floor(i/10)>=floors(s)||!pay(s,roomCost(s,i)))return 0;s.rooms[i].b=1;doing(s,'up');say(s,'สร้างห้อง '+num(i)+' เสร็จแล้ว ปูนยังไม่แห้งก็มีคนมาถาม');return 1};
const buyQ=(s,i)=>{const r=s.rooms[i],q=Q[r.q+1];if(!r.b||!q||s.lv<q.lv||!pay(s,q.cost))return 0;r.q++;if(r.t)r.t.h=cl(r.t.h+10);doing(s,'up');return 1};
const buySty=(s,i,k)=>{const r=s.rooms[i];if(!r.b||r.y===k||!STY[k]||!pay(s,STY[k].c))return 0;r.y=k;doing(s,'style');doing(s,'up');return 1};
const buyUp=(s,k)=>{const u=UP[k];if(s.lv<(u.lv||1)||s.up[k]>=upMax(s,k)||!pay(s,price(u.c,s.up[k])))return 0;s.up[k]++;doing(s,'up');return 1};
const buySh=(s,k)=>{const u=SH[k],h=s.sh[k];if(s.lv<(u.lv||1)||h.l>=(s.lv<2?2:5)||!pay(s,price(u.c,h.l)))return 0;if(!h.l)h.u=s.t+1;h.l++;doing(s,'up');return 1};
const repair=(s,i)=>{const r=s.rooms[i];if(!r.k||!pay(s,fixCost(s)))return 0;r.k=0;if(r.t)r.t.h=cl(r.t.h+5);return 1};
const canLv=s=>LV[s.lv+1]&&LV[s.lv+1].req(s).every(q=>q[1]>=q[2]);
const levelUp=s=>{if(!canLv(s))return 0;s.lv++;s.gem+=5;if(s.lv<4)for(let i=0;i<2;i++)s.rooms[(s.lv-1)*10+i*5+(i?-1:4)].b=1;say(s,'เลื่อนระดับเป็น '+LV[s.lv].n+' ทั้งซอยรู้แล้ว');return 1};
const pray=(s,i)=>{if(s.pd===day(s)||!pay(s,WISH[i].c*s.lv))return 0;s.pd=day(s);s.wish={i,u:s.t+24};return 1};
const lotBuy=(s,n)=>{const c=500*s.lv;if(s.lot.b||!(n>=0&&n<=99)||!pay(s,c))return 0;s.lot.b={n,c};return 1};
const daily=s=>{let x=dkey();const l=[];while(l.length<3){x=(x*7919+17)%100003;const i=x%16;if(!l.includes(i))l.push(i)}return l};
const furCost=i=>i<4?{c:3500}:i<8?{c:9000}:i<12?{g:6}:{g:10};
const buyFur=(s,i)=>{const p=furCost(i);if(s.fur[i]||!daily(s).includes(i))return 0;if(p.g){if(s.gem<p.g)return 0;s.gem-=p.g}else if(!pay(s,p.c))return 0;s.fur[i]=1;return 1};
const score=s=>Math.round(s.rep*2+occ(s)*20+hap(s)*3+s.lv*200+ACH.reduce((n,a,i)=>n+(s.ach[i]?a[3]:0),0));
const checkAch=s=>ACH.filter((a,i)=>!s.ach[i]&&a[2](s)&&(s.ach[i]=1,s.gem+=2,1)).map(a=>a[0]);
/* ---------- เซฟ ---------- */
const fresh=()=>{const s={v:1,t:8,cash:6000,gem:3,rep:20,lv:1,tot:0,uid:9,rooms:Array.from({length:30},(_,i)=>({b:i<10?1:0,q:0,y:'',t:null,due:0,own:0,late:0,wait:0,k:0})),up:{},sh:{},fx:{C:0,S:0},app:[],news:[],col:{},fur:{},ach:{},st:{},dq:{},dg:{},wq:{},wg:{},dk:0,wk:week(),lg:0,ln:0,ev:null,eh:[],nx:10,na:11,nk:12.5,nn:9,pd:0,wish:null,lot:{w:rnd(0,99),d:3,b:null},hint:null,pop:[],dog:0,cat:0,mgr:0,tut:0,last:Date.now()};for(const k in UP)s.up[k]=0;for(const k in SH)s.sh[k]={l:0,u:0,own:0};s.sh.wash={l:1,u:9,own:180};
 [['ton',1],['som',3],['gam',6],['win',8]].forEach(([k,i],j)=>{s.rooms[i].t={k,n:0,h:62,rel:0,left:rnd(5,8),tk:-1};s.col[k]=1;s.rooms[i].due=s.t+[24,5,11,3][j];if(j<2)s.rooms[i].own=2000});s.rooms[1].due=s.t+20;s.app=[{id:1,k:'ton',n:1,u:40},{id:2,k:'pom',n:0,u:40}];newDay(s);say(s,'หอเปิดแล้ว ป้าข้างบ้านมายืนดูตั้งแต่ตีห้า');return s};
const load=d=>{const s=fresh(),N=(x,a=0,b=1e12,f=0)=>typeof x==='number'&&isFinite(x)?cl(x,a,b):f,I=(...a)=>Math.floor(N(...a)),own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);if(!d||d.v!==1||!Array.isArray(d.rooms))return null;
 for(const k of['t','cash','gem','rep','tot','uid','nx','na','nk','nn','last'])s[k]=N(d[k],0,1e15,s[k]);s.lv=I(d.lv,1,4,1);
 s.rooms=s.rooms.map((r,i)=>{const x=d.rooms[i]||{},t=x.t;return{b:x.b?1:0,q:I(x.q,0,2),y:own(STY,x.y)?x.y:'',due:N(x.due,0,1e12,s.t+24),own:N(x.own),late:x.late?1:0,wait:N(x.wait),k:I(x.k,0,4),t:t&&own(CH,t.k)?{k:t.k,n:I(t.n,0,CH[t.k].n.length-1),h:N(t.h,0,100,60),rel:N(t.rel,0,10),left:I(t.left,0,99,5),tk:I(t.tk,-1,1e9)}:null}});
 for(const k in UP)s.up[k]=I(d.up&&d.up[k],0,UP[k].max||5);for(const k in SH){const h=d.sh&&d.sh[k]||{};s.sh[k]={l:I(h.l,0,5),u:N(h.u),own:N(h.own)}}
 s.fx={C:N(d.fx&&d.fx.C,-30,30),S:N(d.fx&&d.fx.S,-30,30)};s.app=(d.app||[]).filter(a=>a&&own(CH,a.k)).slice(0,4).map(a=>({id:I(a.id),k:a.k,n:I(a.n,0,CH[a.k].n.length-1),u:N(a.u)}));
 s.news=(d.news||[]).slice(0,14).map(x=>({x:String(x.x).replace(/[<>&]/g,''),t:N(x.t)}));s.col={};for(const k in CH)if(d.col&&d.col[k])s.col[k]=I(d.col[k],1,4,1);
 for(const k of['fur','ach','dg','wg'])for(let i=0;i<16;i++)if(d[k]&&d[k][i])s[k][i]=1;for(const k of['st','dq','wq']){s[k]={};for(const j of['rent','up','in','talk','shop','ev','style','lot'])if(d[k]&&d[k][j])s[k][j]=I(d[k][j])}
 for(const k of['dk','wk','lg','ln','pd','tut'])s[k]=I(d[k],0,1e9,s[k]);for(const k of['dog','cat','mgr'])s[k]=d[k]?1:0;
 s.ev=d.ev&&own(EV,d.ev.k)?{k:d.ev.k,i:I(d.ev.i,0,29)}:null;s.eh=(d.eh||[]).filter(k=>own(EV,k)).slice(0,10);s.wish=d.wish&&WISH[d.wish.i]?{i:I(d.wish.i,0,2),u:N(d.wish.u)}:null;
 if(d.lot)s.lot={w:I(d.lot.w,0,99),d:I(d.lot.d,1,1e9,day(s)+3),b:d.lot.b?{n:I(d.lot.b.n,0,99),c:N(d.lot.b.c,0,1e5)}:null};s.hint=d.hint==null?null:I(d.hint,0,9);newDay(s);return s};
root.D={R,pick,rnd,cl,fmt,RAR,STATN,Q,STY,CH,KEYS,UP,SH,FUR,LV,WISH,LOGIN,MIS,WMIS,ACH,EV,upMax,price,T,occ,cnt,built,num,day,wish,stats,base,fit,goal,hap,sets,star,bonus,rent,shopG,est,costs,spend,unit,pay,earn,rep,say,doing,dkey,fest,newDay,evNew,evCost,evText,evDo,nm,spawn,free,accept,leave,collect,chase,talk,fixCost,step,shopGet,offline,floors,roomCost,buyRoom,buyQ,buySty,buyUp,buySh,repair,canLv,levelUp,pray,lotBuy,daily,furCost,buyFur,score,checkAch,fresh,load};
})(typeof window==='undefined'?globalThis:window);
