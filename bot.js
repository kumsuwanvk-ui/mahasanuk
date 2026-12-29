/* บอทวัดสมดุล: วาง story.js, shops.js, staff.js, cities.js, people.js, war.js, year.js, home.js, build.js, engine.js ก่อน แล้วเรียก dormBot(จำนวนสัปดาห์ในเกม, 'good' | 'lazy' | 'random') */
(typeof window==='undefined'?globalThis:window).dormBot=(days,style='good')=>{const s=D.fresh(),h={},log=[],g=style==='good',lz=style==='lazy',gap=lz?6:1;let low=1e9,ev=0,neg=0,left=0,prev=0;
for(let q=0;q<days*24/gap;q++){D.step(s,gap);low=Math.min(low,s.cash);if(!isFinite(s.cash)||s.cash<0)throw Error('cash '+s.cash);
 s.rooms.forEach((r,i)=>{if(r.late)D.chase(s,i,g&&D.R()<.3);if(!lz&&r.own&&!r.wait)D.collect(s,i);if(r.k&&!lz)D.repair(s,i);if(r.t&&g&&D.R()<.3)D.talk(s,i)});
 if(!lz)for(const k in D.SH)D.shopGet(s,k);
 if(s.ev){ev++;if(D.EV[s.ev.k].k==='b')neg++;const n=D.EV[s.ev.k].o.length;let j=g?0:D.rnd(0,n-1),z=0;while(!D.evDo(s,j)&&z++<9)j=(j+1)%n;if(s.ev)throw Error('stuck '+s.ev.k)}
 if(s.scn){D.scDo(s,D.rnd(0,1))||D.scDo(s,1)}
 {const X=D.X;if(s.ar&&!X.arcFin(s))X.arcDo(s,D.rnd(0,1))||X.arcDo(s,0)||X.arcDo(s,1);if(s.ch&&s.ch.r<0&&!lz)for(let j=D.rnd(0,2),z=0;z<3&&!X.chDo(s,(j+z)%3);z++);if(!lz)s.rooms.forEach((r,i)=>{if(r.t&&r.t.cl===3)X.secDo(s,i,D.rnd(0,2))||X.secDo(s,i,1)});for(const k in X.PJ)if(s.up.lift)X.pjBuy(s,k)}
 {const X=D.X;if(s.rv.m&&!lz)X.rvDo(s,D.rnd(0,2))||X.rvDo(s,2);if(g){for(const k in X.AT)if(X.atOk(s,k))X.atDo(s,k);X.rvBuy(s)}if(s.fe&&s.fe.r<0)X.feDo(s,D.rnd(0,2))||X.feDo(s,2);if(s.fm)X.fmDo(s,D.rnd(0,2))}
 if(!lz)for(const k in D.X.JB){const X=D.X,j=D.rnd(0,2);if(!s.hr[k]&&s.lv>=X.JB[k].lv&&s.cash>X.hfee(s,k,X.cand(s,k)[j])*4)X.hire(s,k,j)}
 if(D.nextCt(s)&&D.openCt(s)){h['ct'+s.ct]=D.day(s)}
 for(const a of[...s.app])D.accept(s,a.id);
 if(D.levelUp(s))h[(s.ct?'c'+s.ct:'')+'lv'+s.lv]=D.day(s);
 if(lz&&D.R()<.6)continue;
 for(let z=0;z<4;z++){const c=[];const full=D.occ(s)+D.X.fsN(s)>=D.built(s)-1;for(const k in D.X.FS){const X=D.X,i=X.find(s,k),e=s.rooms.findIndex(r=>r.b&&!r.t&&!r.sh);if(i>=0){if(s.rooms[i].sh.l<X.fsMax(s))c.push([X.fsCost(s,k,s.rooms[i].sh.l)*.7,()=>X.fsUp(s,i)])}else if(e>=0&&s.lv>=X.FS[k].lv)c.push([X.fsCost(s,k)*.8,()=>X.fsOpen(s,k,e)])}
  s.rooms.forEach((r,i)=>{if(!r.b&&Math.floor(i/5)<D.floors(s)&&full)c.push([D.roomCost(s,i),()=>D.buyRoom(s,i)]);const n=D.Q[r.q+1];if(r.b&&!r.sh&&n&&s.lv>=n.lv)c.push([D.qc(s,r.q+1)*1.1,()=>D.buyQ(s,i)]);if(r.t&&!r.y&&s.lv>1)c.push([D.yc(s,D.CH[r.t.k].like[0])*1.8,()=>D.buySty(s,i,D.CH[r.t.k].like[0])])});
  for(const k in D.UP)if(s.up[k]<D.upMax(s,k)&&s.lv>=(D.UP[k].lv||1))c.push([D.price(D.UP[k].c*D.mul(s),s.up[k])*(k==='lift'?.3:1),()=>D.buyUp(s,k)]);
  for(const k in D.SH)if(s.lv>=(D.SH[k].lv||1)&&s.sh[k].l<D.X.shMax(s))c.push([D.price(D.SH[k].c*D.mul(s),s.sh[k].l)*.7,()=>D.buySh(s,k)]);
  {const X=D.X;if(full&&s.fl<X.MF&&s.rooms.filter(r=>r.b).length>=s.fl*5-2)c.push([X.flCost(s)*.6,()=>X.flBuy(s)]);for(const k in X.XT)if((s.xt[k]||0)<3&&!X.xtNo(s,k))c.push([X.xtCost(s,k)*1.2,()=>X.xtDo(s,k)]);for(const k in X.DC)if(!s.bd.own[k])c.push([X.dcCost(s,k)*1.8,()=>X.dcDo(s,k)])}
  if(!c.length)break;const x=style==='random'?D.pick(c):c.sort((a,b)=>a[0]-b[0])[0];if(!x[1]())break}
 if(q%Math.round(24/gap*5)===0)log.push([D.day(s),Math.round(D.est(s)/1000)+'k',D.occ(s)+'/'+D.built(s),D.hap(s)+'%',Math.round(s.rep)].join(' '))}
return{style,h,low:Math.round(low),ev,neg,cash:Math.round(s.cash),col:Object.keys(s.col).length,wed:s.st.wed||0,soc:s.st.soc||0,rel:s.rel.map(q=>q.k).join(' '),log}};
