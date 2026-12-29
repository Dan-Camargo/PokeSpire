/* Robô que joga jornadas inteiras, para medir dificuldade. Uso: node tests/bot.js [jornadas por inicial] [desafio] */
const {fork}=require("child_process"),os=require("os");
function play(g,st,seed,asc){
 g.SIM=true;g.runNew({st,seed,asc});let G=g.G,why="";
 const clone=()=>{const b=g.B,p=b.p,e=b.ev;b.ev=[];const o=JSON.stringify([g.G,b]);b.ev=e;return o};
 const load=o=>{const[a,b]=JSON.parse(o);g.G=a;g.B=b;b.p=g.mkP({s:b.p.s,blk:b.p.blk})};
 const val=()=>{const B=g.B,G=g.G,p=B.p.s,z=k=>p[k]||0;if(B.over=="win")return 1e5+G.hp*10;if(B.over=="lose")return-1e6;
  let inc=0,v=0,tot=0;for(const e of g.alive()){const it=g.intentOf(e);if(it.kind=="atk")inc+=it.dmg*it.hits;tot+=e.hp;
   const dot=["bu","pz","ls"].reduce((a,k)=>{const n=e.s[k]||0;return a+n*(n+1)/2*(k=="ls"?1.3:1)},0);
   v-=e.hp+6+e.blk*.6-Math.min(e.hp,dot*.75);v+=Math.min(4,e.s.vu||0)*3+Math.min(4,e.s.wk||0)*2-(e.s.str||0)*4+(e.s.sl?8:0)}
  tot+=B.queue.reduce((a,k)=>a+(g.E[k]?g.E[k].hp:150),0);v-=B.queue.length*45;const f=Math.min(1.6,tot/60);
  const net=Math.max(0,inc-B.p.blk);if(net>=G.hp)v-=4000;v-=net*1.7;v+=Math.min(B.p.blk,inc)*.05+Math.max(0,B.p.blk-inc)*(z("barr")?.6:.08);
  v+=G.hp*1.5+f*(z("str")*7+z("dex")*5+z("th")*4+z("mt")*6+z("pStr")*18+z("pDraw")*13+z("pEn")*16+z("pPois")*13+z("pBurn")*4+z("fBody")*4+z("barr")*12+z("rg")*3)+z("focus")*7+z("solar")*.8*g.alive().length+B.nextEn*4-B.rch*5+B.hand.length*1.2-(z("vu")*3+z("wk")*3+(z("sl")>1?8:0));
  for(const c of B.disc)if(c.id=="confusao")v-=1.5;return v};
 const battle=()=>{let guard=0;while(!g.B.over&&guard++<400){
   const pots=()=>{const B=g.B;let inc=0;g.alive().forEach(e=>{const it=g.intentOf(e);if(it.kind=="atk")inc+=it.dmg*it.hits});
    for(let i=0;i<3;i++){const k=g.G.potions[i];if(!k||g.POT[k].auto||g.POT[k].o)continue;const big=B.k!="fight";
     if((k=="potion"||k=="super")?g.G.hp<g.G.max*.4:k=="pokedoll"?(B.k=="fight"&&g.G.hp<g.G.max*.25):(big&&B.turn>=2)||inc-B.p.blk>g.G.hp*.5){g.G.potions[i]=null;g.POT[k].f();if(B.over)return}}};
   pots();if(g.B.over)break;
   for(;;){const base=clone(),v0=val();let best=null,bv=v0+.01;const H=g.B.hand.length,seen=new Set();
    for(let i=0;i<H;i++){const c=g.B.hand[i];if(g.whyNot(c))continue;const key=c.id+(c.up?1:0);if(seen.has(key))continue;seen.add(key);
     const ts=g.tgtOf(g.st(c))=="enemy"?g.alive().map(e=>e.id):[null];
     for(const t of ts){g.playCard(i,t);const v=val();if(v>bv){bv=v;best=[i,t]}load(base)}}
    if(!best)break;g.playCard(best[0],best[1]);if(g.B.over)break}
   if(!g.B.over)g.endTurn()}
  G=g.G;if(guard>=400)throw Error("batalha sem fim "+seed)};
 const rate=c=>{const s=g.st(c);return({common:4,rare:7,epic:10})[s.r]+(c.up?2:0)+(s.t=="grass"||s.t=="fire"||s.t=="water"?.5:0)-(["rest","focusenergy","metronome","substitute","toxic","recover","skullbash","burnup"].includes(c.id)?3:0)};
 const up=n=>{for(let i=0;i<n;i++){const L=G.deck.filter(g.canUp);if(!L.length)return;L.sort((a,b)=>rate(b)-rate(a));L[0].up=true}};
 const rmWorst=()=>{const L=[...G.deck].sort((a,b)=>({x:0})[g.C[a.id].k]===0?-1:(g.C[a.id].s?0:1)-(g.C[b.id].s?0:1)||(a.up?1:0)-(b.up?1:0));G.deck.splice(G.deck.indexOf(L[0]),1)};
 const fight=(t,ev)=>{const hp0=G.hp;if(ev)g.battleStart(ev[0],ev[1]);else g.startNodeBattle(t);const who=g.B.trk||g.B.es.map(e=>e.key).join("+");battle();G=g.G;
  const rec={t,act:G.act,who,lost:hp0-G.hp,turns:g.B.turn};LOG.push(rec);
  if(g.B.over=="lose"){why=`${G.act+1}:${who}`;return false}
  g.battleWon();G=g.G;const w=G.rew;if(w.pot)g.gainPot(w.pot);
  if(w.cards.length){const b=[...w.cards].sort((a,b)=>rate(b)-rate(a))[0];if(rate(b)>=(G.deck.length>17?7:4))g.gainCard(b)}
  if(w.boss&&w.boss.length)g.gainRel(w.boss[0]);return true};
 const LOG=[];
 for(;;){
  if(G.row>=g.ROWS-1){if(G.act==2){G.mewtwo=0;const s=g.finish(true);return{win:1,floor:30,LOG,score:s.score,deck:G.deck.length}}g.evolve();G=g.G}
  const opts=g.reach(),hr=G.hp/G.max,nx=opts.map(i=>({i,t:G.mp[G.row+1][i].t}));
  const w={fight:hr>.4?5:2,elite:hr>.65?6+G.act*.5:-5,event:4,mart:G.gold>80?7:2,center:hr<.55?9:3,chest:5,boss:5};
  nx.sort((a,b)=>w[b.t]-w[a.t]);const t=g.enterNode(nx[0].i);G=g.G;
  if(t=="fight"||t=="elite"||t=="boss"){if(!fight(t))return{win:0,floor:G.stats.floors,why,LOG,deck:G.deck.length}}
  else if(t=="center"){if(hr<.62)g.healG0(g.restHp());else up(1)}
  else if(t=="chest")g.gainRel(g.rollRel());
  else if(t=="mart"){const M=g.shopMake();const buy=(p,f)=>{if(G.gold>=p){G.gold-=p;f()}};
   if(G.deck.length>8&&G.gold>=g.rmPrice()){G.gold-=g.rmPrice();G.rm++;rmWorst()}
   M.rels.forEach(r=>buy(r.p,()=>g.gainRel(r.r)));M.cards.forEach(c=>{if(rate(c)>=7)buy(c.p,()=>g.gainCard(c))});M.pots.forEach(p=>{if(G.potions.includes(null))buy(p.p,()=>g.gainPot(p.k))})}
  else if(t=="event"){const e=g.evPickOne(),os=e.o.filter(o=>!o.can||o.can());const r=os[0].f();
   if(r.rel)g.gainRel(r.rel);if(r.up)up(r.up);if(r.rm)rmWorst();if(r.trap)g.evLose(12);
   if(r.fight){G.evRel=1;if(!fight("event",r.fight))return{win:0,floor:G.stats.floors,why,LOG,deck:G.deck.length}}}
  if(G.hp<=0)throw Error("HP zerado fora de combate");}}
if(process.env.BOT){const g=require("./load.js")();const[st,a,b,asc]=JSON.parse(process.env.BOT);const out=[];for(let i=a;i<b;i++){try{out.push(play(g,st,"BOT"+i,asc))}catch(e){out.push({err:e.stack,seed:i})}}process.send({st,out},()=>process.exit())}
else{(async()=>{const N=+process.argv[2]||60,asc=+process.argv[3]||0,W=Math.max(1,Math.floor((os.cpus().length-4)/3)),R={},t0=Date.now(),jobs=[];
 for(const st of["charmander","squirtle","bulbasaur"])for(let w=0;w<W;w++)jobs.push(new Promise(ok=>{const c=fork(__filename,{env:{...process.env,BOT:JSON.stringify([st,Math.floor(N*w/W),Math.floor(N*(w+1)/W),asc])}});c.on("message",m=>{(R[m.st]=R[m.st]||[]).push(...m.out)});c.on("exit",ok)}));
 await Promise.all(jobs);const F={};
 for(const st in R){const r=R[st],er=r.filter(x=>x.err);if(er.length)console.log("ERROS",er.length,er[0].seed,er[0].err);const o=r.filter(x=>!x.err),pc=f=>Math.round(o.filter(f).length/o.length*100)+"%";
  const w={};o.forEach(x=>{if(x.why)w[x.why]=(w[x.why]||0)+1;x.LOG.forEach(l=>{const k=(l.act+1)+" "+l.t+" "+l.who;(F[k]=F[k]||[]).push(l)})});
  console.log(st.padEnd(11),`n=${o.length} campeão ${pc(x=>x.win)} | passa ato1 ${pc(x=>x.floor>10)} ato2 ${pc(x=>x.floor>20)} | mortes:`,Object.entries(w).sort((a,b)=>b[1]-a[1]).slice(0,7).map(x=>x.join(" ")).join(", "))}
 if(process.argv[4])for(const k of Object.keys(F).sort()){const L=F[k];console.log(k.padEnd(46),"n",String(L.length).padStart(4)," HP perdido",(L.reduce((a,l)=>a+l.lost,0)/L.length).toFixed(1).padStart(5)," turnos",(L.reduce((a,l)=>a+l.turns,0)/L.length).toFixed(1))}
 console.log(((Date.now()-t0)/1000).toFixed(1)+"s")})()}
