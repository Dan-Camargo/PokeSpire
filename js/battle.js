"use strict";
/* Motor da batalha. Muda o estado em B e G e registra o que aconteceu em B.ev; a tela (ui-battle.js) lê essa fila e anima.
   Não toca em DOM: os testes rodam isto direto no Node. */
let SIM=false,UID=1;
const cp=s=>({...s});
function snap(){return{hp:G.hp,max:G.max,blk:B.p.blk,ps:cp(B.p.s),en:B.en,mx:B.mx,dn:B.draw.length,dc:B.disc.length,ex:B.exh.length,sn:B.stolen.length,gold:G.gold,
 es:B.es.map(e=>({id:e.id,key:e.key,hp:e.hp,max:e.max,blk:e.blk,s:cp(e.s),dead:e.dead}))}}
function emit(t,o){if(!SIM&&B)B.ev.push({t,...o,s:snap()})}
const log=m=>emit("log",{m});
const has=r=>G.rel.includes(r);
const lista=a=>a.length>1?a.slice(0,-1).join(", ")+" e "+a[a.length-1]:a[0];
const cap=s=>s[0].toUpperCase()+s.slice(1);
const foeNames=()=>{const m=new Map();B.es.forEach(e=>m.set(e.n,(m.get(e.n)||0)+1));return lista([...m].map(([n,q])=>q>1?`${q==2?"dois":"três"} ${n}`:n))};
const alive=()=>B.es.filter(e=>!e.dead);
const S=(u,k)=>u.s[k]||0;
const mkP=o=>{const p=o||{s:{},blk:0};p.isP=1;p.id="p";
 Object.defineProperty(p,"hp",{get:()=>G.hp,set:v=>{G.hp=v},enumerable:false,configurable:true});Object.defineProperty(p,"max",{get:()=>G.max,enumerable:false,configurable:true});return p};
const pType=()=>ST[G.st].t;
const pName=()=>ST[G.st].n[G.stage];
const abV=()=>ST[G.st].ab.v[G.stage];
const uname=u=>u.isP?pName():u.n;
const mxEn=()=>3+(G.stage>1?1:0)+["choice","lifeorb","ironball"].filter(has).length;

function mk(key,idx,tr){const d=E[key],a=G.asc;let hp=d.hp;
 if(tr=="elite"&&a>=1)hp*=1.15;if(tr=="fight"&&a>=2)hp*=1.1;if((tr=="boss"||tr=="secret")&&a>=4)hp*=1.15;hp=Math.round(hp);
 const e={key,n:d.n,ty:d.ty,g:d.g,max:hp,hp,blk:0,s:{},dead:0,id:B.nid++,i:d.fix?0:(ri(d.mv.length)+idx)%d.mv.length};
 if(d.rage)e.s.rage=1;if(a>=7)e.s.str=1;if(has("ironball"))e.s.str=(e.s.str||0)+1;return e}
/* k: fight, elite, boss, secret */
function battleStart(k,mons,trk){
 const t=trk?TR[trk]:null,trainer=t&&!t.wild;let list=[...mons],queue=[];
 list=list.map(m=>m=="?"?RIVAL[G.st]:m);
 if(trainer&&!t.two){queue=list.slice(1);list=list.slice(0,1)}
 B={k,trk:trk||null,ev:[],es:[],nid:0,queue,p:mkP(),stolen:[],draw:[],disc:[],hand:[],exh:[],pows:[],en:0,mx:mxEn(),turn:0,nextEn:0,rch:0,over:null,gold:t?t.g:0,goldLost:0,atk:0,played:0,fireUsed:0,sitrus:0,herb:0,dmgDone:0,hpStart:G.hp};
 B.es=list.map((m,i)=>mk(m,i,k));
 B.draw=sh(G.deck.map(c=>({id:c.id,up:c.up,uid:UID++})));
 const inn=B.draw.filter(c=>st(c).inn);if(inn.length)B.draw=[...B.draw.filter(c=>!st(c).inn),...inn];
 emit("start",{});
 log(trainer?`${t.trn} lançou ${B.es.map(e=>e.n).join(" e ")}!`:k=="secret"?"Mewtwo desperta. O ar fica pesado...":B.es.length>1?`${cap(foeNames())} apareceram!`:`Um ${B.es[0].n} selvagem apareceu!`);
 const p=B.p,all=(k,v)=>alive().forEach(e=>addSt(e,k,v));
 if(has("muscle"))addSt(p,"str",1);if(has("eviolite"))addSt(p,"dex",1);if(has("helmet"))addSt(p,"th",2);
 if(has("cascade"))addSt(p,"dex",1);if(has("thunder"))addSt(p,"str",1);if(has("rainbow"))addSt(p,"rg",3);
 if(has("kingsrock"))all("vu",1);if(has("flameorb"))all("bu",3);if(has("toxicorb"))all("pz",3);
 startTurn()}

function startTurn(){
 const p=B.p;B.turn++;B.mx=mxEn();B.tcards=0;B.fireUsed=0;
 B.en=Math.max(0,B.mx+S(p,"pEn")+B.nextEn-S(p,"par")-B.rch);if(S(p,"par"))log("A Paralisia tirou energia!");
 B.nextEn=0;B.rch=0;p.s.par=0;
 if(B.turn>1&&!S(p,"barr")){let keep=0;if(has("lightclay"))keep=p.blk>>1;if(G.st=="squirtle")keep=Math.max(keep,Math.min(p.blk,abV()));p.blk=Math.min(p.blk,keep)}
 if(B.turn==1){if(has("badge"))gainBlk(p,5,1);if(has("powerherb"))B.en++;if(has("thunder"))B.en++}
 emit("turn",{n:B.turn});
 if(S(p,"sq")){loseHp(p,S(p,"sq"),"sq");p.s.sq--;if(B.over)return}
 if(has("lifeorb")){loseHp(p,1,"orb");if(B.over)return}
 if(S(p,"mt"))gainBlk(p,p.s.mt,1);if(has("helix"))gainBlk(p,2,1);
 if(S(p,"pStr"))addSt(p,"str",p.s.pStr);if(has("dome")&&B.turn%3==0)addSt(p,"str",1);
 if(S(p,"solar")){const v=p.s.solar;p.s.solar=0;emit("fxall",{ty:"grass"});alive().forEach(e=>{const x=mult("grass",e.ty);hit(e,Math.floor(v*x),{x,t:"grass"})});log("Solar Beam!");check();if(B.over)return}
 if(S(p,"pPois"))alive().forEach(e=>addSt(e,"pz",p.s.pPois,1));
 if(has("gyarados")&&(B.turn-1)%4==0){emit("fxall",{ty:"water"});alive().forEach(e=>hit(e,14,{x:1,t:"water"}));log("Seu Gyarados atacou!");check();if(B.over)return}
 /* batalhas longas demais: os inimigos vão ficando mais fortes */
 const lim=B.k=='boss'||B.k=='secret'?20:B.k=='elite'?15:12;
 if(B.turn>lim){alive().forEach(e=>addSt(e,"str",1));if(B.turn==lim+1)log("Os inimigos perderam a paciência!")}
 let n=5+S(p,"pDraw")+(has("souldew")?1:0)-(has("choice")?1:0);if(B.turn==1)n+=(has("quickclaw")?2:0)+(has("cascade")?1:0);
 drawN(n);emit("ready",{})}
function drawN(n){while(n-->0){
 if(B.hand.length>=10){log("Mão cheia!");break}
 if(!B.draw.length&&B.disc.length){B.draw=sh(B.disc);B.disc=[];emit("shuffle",{})}
 if(!B.draw.length)break;const c=B.draw.pop();B.hand.push(c);emit("draw",{uid:c.uid})}}

/* ---- efeitos ---- */
function addSt(u,k,v,own){if(!v)return;const K=KW[k];
 if(K.bad&&v>0){
  const im=(u.ty||[pType()]);
  if((k=="bu"&&im.includes("fire"))||(k=="pz"&&im.includes("poison"))||(k=="ls"&&im.includes("grass"))||(k=="sl"&&!u.isP&&S(u,"awake")))return emit("imm",{w:u.id,k});
  if(u.isP&&has("whiteherb")&&!B.herb&&!own){B.herb=1;emit("imm",{w:"p",k});return log("A Erva Branca bloqueou o efeito!")}
  if(!u.isP&&own){if(k=="bu")v+=S(B.p,"pBurn");if(k=="pz"&&has("poisonbarb"))v++}}
 u.s[k]=S(u,k)+v;emit("st",{w:u.id,k,v})}
function cleanse(u){for(const k in u.s)if(KW[k].bad)u.s[k]=0;if(S(u,"str")<0)u.s.str=0;emit("st",{w:u.id,k:"cln",v:0})}
function gainBlk(u,v,raw){if(!raw)v+=S(u,"dex");v=Math.max(0,v);if(!v)return;u.blk+=v;emit("blk",{w:u.id,v})}
function heal(u,v){if(u.isP&&has("bigroot"))v+=2;v=Math.min(v,u.max-u.hp);if(v<=0)return 0;u.hp+=v;emit("heal",{w:u.id,v});return v}
const healG=v=>{if(B&&!B.over)return heal(B.p,v);const h=Math.min(v,G.max-G.hp);G.hp+=h;return h};
/* perda de HP que ignora Proteção */
function loseHp(u,v,why){u.hp-=v;if(u.isP)B.lost=1;emit("lose",{w:u.id,v,why});if(u.isP)pCheck()}
/* golpe: passa pela Proteção */
function hit(u,v,o={}){
 if(S(u,"hide")){v=Math.ceil(v/2);u.s.hide=0}
 let ab=0;if(!o.pierce){ab=Math.min(u.blk,v);u.blk-=ab}
 const real=Math.min(v-ab,Math.max(0,u.hp));u.hp-=v-ab;
 if(!u.isP){B.dmgDone+=real;G.stats.big=Math.max(G.stats.big,v);if(v>=60)ach("golpe")}else if(real)B.lost=1;
 emit("hit",{w:u.id,v:v-ab,ab,x:o.x??1,ty:o.t,n:o.n});
 if(real>0&&S(u,"rage")&&u.hp>0)addSt(u,"str",u.s.rage);
 if(u.isP)pCheck();
 else if(u.hp<=u.max/2&&u.hp>0&&!u.hf&&E[u.key].half){u.hf=1;u.half=1}
 return real}
function pCheck(){
 if(G.hp<=0){
  if(has("sash")&&!G.relc.sash){G.relc.sash=1;G.hp=1;log("A Faixa de Foco segurou o golpe!");return emit("heal",{w:"p",v:1})}
  const i=G.potions.indexOf("revive");if(i>=0){G.potions[i]=null;G.hp=Math.ceil(G.max*.4);log("O Reviver trouxe seu Pokémon de volta!");return emit("heal",{w:"p",v:G.hp})}
  G.hp=0;if(!B.over){B.over="lose";emit("over",{r:"lose"})}
 }else if(has("sitrus")&&!B.sitrus&&G.hp<=G.max/2){B.sitrus=1;heal(B.p,8);log("Comeu a Fruta Sitrus!")}}

/* ---- dano ---- */
const DYN={
burnup:(s,e)=>e?S(e,"bu")*s.mul:0,
skullbash:()=>B.p.blk,
venoshock:(s,e)=>s.d*(e&&S(e,"pz")?2:1),
waterspout:s=>Math.floor(G.hp/s.div)};
function cardDmg(s,e){
 if(s.fixed)return{x:1,dmg:s.d,raw:s.d};
 let x=e?mult(s.t,e.ty):1;const p=B.p,blaze=s.t=="fire"&&G.st=="charmander"&&!B.fireUsed;
 if(blaze&&x<1)x=1;let d=s.dyn?DYN[s.dyn](s,e):s.d;
 d+=S(p,"str");
 if(s.t=="fire"){if(has("charcoal"))d+=2;if(blaze)d+=abV()}
 if(s.t=="water"){if(has("mystic"))d+=2;if(G.st=="squirtle"&&p.blk>0)d+=abV()/2}if(s.t=="grass"&&has("miracle"))d+=2;if(s.t=="normal"&&has("silkscarf"))d+=2;
 if(s.all&&has("widelens"))d+=2;if(has("razorclaw"))d+=2;
 if(S(p,"focus")||(has("scope")&&B.atk>0&&B.atk%8==0))d*=2;
 if(S(p,"wk"))d*=.75;const raw=Math.max(0,Math.floor(d));
 if(e&&S(e,"vu"))d*=1.25;d*=x;if(x>1&&has("expert"))d+=4;
 return{x,dmg:x==0?0:Math.max(d>0?1:0,Math.floor(d)),raw}}
const blkOf=s=>s.b?Math.max(0,s.b+S(B.p,"dex")):0;
/* previsão: quanto o alvo perde de HP se a carta for usada agora */
function preview(s,e){if(!isAtk(s))return 0;const r=cardDmg(s,e);let t=r.dmg*(s.hits||1);if(S(e,"hide"))t=Math.ceil(t/2);return s.pierce||s.brk?t:Math.max(0,t-e.blk)}
function whyNot(c){const s=st(c);
 if(s.c==null)return"Esta carta não pode ser usada.";
 if(s.c>B.en)return"Energia insuficiente.";
 if(isAtk(s)&&S(B.p,"sl"))return`${pName()} está dormindo e não pode atacar.`;
 return null}

function playCard(i,tid){
 const c=B.hand[i];if(!c||B.over||whyNot(c))return false;
 const s=st(c),tg=tgtOf(s);let e=B.es.find(x=>x.id===tid&&!x.dead);if(tg=="enemy"&&!e)e=alive()[0];
 B.en-=s.c;B.hand.splice(i,1);B.played++;B.tcards++;G.stats.cards++;
 emit("card",{uid:c.uid,id:c.id,up:c.up,tg,w:e?e.id:null,atk:isAtk(s)});
 log(`${pName()} usou ${nm(c)}.`);
 resolve(s,e);
 if(s.pw)B.pows.push(c);else if(s.ex){B.exh.push(c);emit("exh",{uid:c.uid})}else B.disc.push(c);
 if(!B.over&&has("metro")&&B.tcards%3==0){alive().forEach(x=>hit(x,5,{x:1,t:"normal"}));log("O Metrônomo soou!")}
 check();emit("ready",{});return true}
function resolve(s,e){
 const p=B.p,ts=s.all?alive():e?[e]:[];
 if(s.rec){loseHp(p,s.rec,"rec");if(B.over)return}
 if(isAtk(s)){
  if(s.brk)ts.forEach(t=>{if(t.blk){t.blk=0;emit("st",{w:t.id,k:"brk",v:0})}});
  let tot=0;const first=ts.map(t=>cardDmg(s,t));
  for(let h=0;h<(s.hits||1);h++)ts.forEach((t,j)=>{if(t.hp<=0||B.over)return;const r=first[j];
   tot+=hit(t,r.dmg,{x:r.x,t:s.t,pierce:s.pierce,n:h});
   if(S(t,"th")){loseHp(p,t.s.th,"th")}});
  if(first[0]&&first[0].x!=1&&!s.fixed)log(first[0].x>1?"É super efetivo!":first[0].x==0?`Não afeta ${ts[0].n}.`:"Não é muito efetivo...");
  if(S(p,"focus"))p.s.focus--;B.atk++;if(s.t=="fire")B.fireUsed=1;
  if(s.dm&&tot)heal(p,Math.ceil(tot*s.dm));if(B.over)return}
 for(const t of ts)if(t.hp>0)for(const k of FOE)if(s[k])addSt(t,k,s[k],1);
 if(s.heal)heal(p,s.heal);
 if(s.b)gainBlk(p,s.b);
 for(const k of SELF)if(s[k])addSt(p,k,s[k]);
 if(s.svu)addSt(p,"vu",s.svu,1);if(s.cln)cleanse(p);
 if(s.sp)SPEC[s.sp](s,e);
 if(s.e0)B.en+=s.e0;if(s.en)B.nextEn+=s.en;if(s.rch)B.rch+=s.rch;
 check();if(s.dr&&!B.over)drawN(s.dr)}
const SPEC={
rest:()=>{B.p.s.sl=2;emit("st",{w:"p",k:"sl",v:2})},
toxic:(s,e)=>{if(e&&S(e,"pz"))addSt(e,"pz",S(e,"pz"));else log("O alvo não tem Veneno.")},
solar:()=>{},
confuse:()=>{B.disc.push({id:"confusao",uid:UID++});emit("junk",{n:1})},
metronome:(s,e)=>{const id=pick(Object.keys(C).filter(k=>C[k].k!="x"&&k!="metronome")),n=st({id});log(`O Metronome virou ${n.n}!`);emit("card",{id,ghost:1,tg:tgtOf(n),atk:isAtk(n),w:null});
 resolve(n,e&&!e.dead?e:pick(alive()))}};

/* derrotas, próximo Pokémon do treinador e vitória */
function check(){
 for(const e of B.es)if(e.hp<=0&&!e.dead){e.dead=1;e.hp=0;G.stats.kills++;dexAdd(e.key);
  const back=B.stolen.filter(x=>x.by==e.id);if(back.length){B.stolen=B.stolen.filter(x=>x.by!=e.id);B.disc.push(...back.map(x=>x.c))}
  if(!e.fled)B.gold+=e.g;if(e.took){G.gold+=e.took;e.took=0}
  emit("ko",{w:e.id});log(e.fled?`${e.n} fugiu!`:`${e.n} desmaiou!`);if(!e.fled&&has("shellbell"))heal(B.p,3)}
 if(B.over||alive().length)return;
 if(B.queue.length){const n=mk(B.queue.shift(),0,B.k);B.es=[n];emit("send",{w:n.id});log(`${TR[B.trk].trn} lançou ${n.n}!`);return}
 B.over="win";emit("over",{r:"win"})}

/* ---- turno do inimigo ---- */
const moveOf=e=>e.half?E[e.key].half:E[e.key].mv[e.i%E[e.key].mv.length];
function intentOf(e){const m=moveOf(e);if(S(e,"sl"))return{m:{n:"Dormindo",t:"normal"},kind:"sl",dmg:0,x:1};
 const deb=m.pz||m.wk||m.vu||m.bu||m.sl||m.sq||m.par||m.cf||m.steal||m.gold;
 if(!m.d)return{m,x:1,dmg:0,kind:m.sd?"deb":m.flee?"flee":m.ch?"ch":deb?"deb":"def"};
 const x=multP(m.t,[pType()]);let d=m.d+S(e,"str");d*=(S(e,"wk")?.75:1)*(S(B.p,"vu")?1.25:1)*x;
 return{m,x,dmg:x==0?0:Math.max(1,Math.floor(d)),hits:m.hits||1,kind:"atk",deb:!!deb}}
/* texto do que o inimigo pretende fazer */
function intentTip(e){const it=intentOf(e),m=it.m,L=[];
 if(it.kind=="sl")return"<b>Dormindo</b><br>Vai perder a próxima ação.";
 if(m.d)L.push(`Vai causar ${it.dmg}${it.hits>1?` x ${it.hits}`:""} de dano${it.x>1?" (super efetivo)":it.x<1?" (pouco efetivo)":""}.`);
 if(m.ch)L.push("Está se preparando.");if(m.flee)L.push("Vai fugir com o dinheiro dele!");if(m.sd)L.push("Desmaia ao usar.");
 if(m.b)L.push(`Ganha ${m.b} de Proteção.`);if(m.heal)L.push(`Cura ${m.heal} HP.`);
 for(const k of["str","rg","th","mt"])if(m[k])L.push(`Ganha ${m[k]} de ${KW[k].n}.`);
 for(const k of["pz","bu","wk","vu","sq","par"])if(m[k])L.push(`Aplica ${m[k]} de ${KW[k].n}.`);
 if(m.sl)L.push("Vai te fazer dormir.");if(m.cf)L.push(`Coloca ${m.cf} Confusão no seu descarte.`);if(m.steal)L.push("Rouba uma carta.");if(m.gold)L.push(`Rouba até ${m.gold} ₽.`);
 return`<b>${m.n}</b> ${TN[m.t]}<br>${L.join(" ")}`}
function act(e){
 if(S(e,"sl")){e.s.sl--;if(!S(e,"sl")){e.s.awake=3}emit("st",{w:e.id,k:"zz",v:0});log(`${e.n} está dormindo.`);return}
 const it=intentOf(e),m=it.m,p=B.p;emit("move",{w:e.id,atk:!!m.d,ty:m.t});log(`${e.n} usou ${m.n}!`);
 if(m.d)for(let h=0;h<it.hits;h++){if(B.over||e.hp<=0)break;const real=hit(p,it.dmg,{x:it.x,t:m.t,n:h});e.dealt=(e.dealt||0)+real;
  if(S(p,"th"))loseHp(e,p.s.th,"th");if(S(p,"fBody")&&h==0)addSt(e,"bu",p.s.fBody,1)}
 if(B.over)return;
 if(e.hp>0){
  if(m.heal)heal(e,m.heal);if(m.b)gainBlk(e,m.b);
  for(const k of["str","rg","th","mt"])if(m[k])addSt(e,k,m[k]);
  if(m.astr)alive().forEach(a=>addSt(a,"str",m.astr))}
 for(const k of["pz","bu","wk","vu","sl","sq","par"])if(m[k])addSt(p,k,m[k]);
 if(m.cf){for(let i=0;i<m.cf;i++)B.disc.push({id:"confusao",uid:UID++});emit("junk",{n:m.cf})}
 if(m.steal)steal(e);
 if(m.gold){const g=Math.min(m.gold,G.gold);if(g){G.gold-=g;e.took=(e.took||0)+g;log(`Roubou ${g} ₽! Derrote ${e.n} para recuperar.`)}}
 if(m.sd)e.hp=0;if(m.flee){e.hp=0;e.fled=1}
 if(e.half)e.half=0;else e.i++}
function steal(e){const pl=[...B.draw.map(c=>[B.draw,c]),...B.disc.map(c=>[B.disc,c])].filter(x=>C[x[1].id].k!="x");
 if(!pl.length)return log("Não havia carta para roubar.");
 const[a,c]=pick(pl);a.splice(a.indexOf(c),1);B.stolen.push({c,by:e.id});emit("steal",{});log(`${e.n} levou ${nm(c)}!`)}

function tick(u){/* Queimadura, Veneno e Semente */
 for(const k of["bu","pz","ls"]){const v=S(u,k);if(!v||u.hp<=0)continue;loseHp(u,v,k);u.s[k]--;if(k=="ls"&&!u.isP)heal(B.p,v);if(B.over)return}}
function endTurn(){
 if(B.over)return;const p=B.p;
 B.hand=B.hand.filter(c=>{const s=st(c);if(s.keep)return true;(s.eth?B.exh:B.disc).push(c);return false});
 emit("discard",{});
 if(S(p,"rg")){heal(p,p.s.rg);p.s.rg--}
 tick(p);if(B.over)return;
 for(const k of["wk","vu","sl"])if(S(p,k))p.s[k]--;
 emit("foes",{});
 const acts=alive();/* quem entrar agora só age no próximo turno */
 for(const e of acts)e.blk=0;
 for(const e of acts){tick(e);if(B.over)return}
 check();if(B.over)return;
 for(const e of acts){if(e.dead||e.hp<=0)continue;act(e);if(B.over)return;check();if(B.over)return}
 for(const e of alive()){for(const k of["wk","vu","awake"])if(S(e,k))e.s[k]--;if(S(e,"rg")){heal(e,e.s.rg);e.s.rg--}if(S(e,"mt"))gainBlk(e,e.s.mt,1)}
 startTurn()}
