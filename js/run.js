"use strict";
/* Estado da jornada: mapa, recompensas, loja, evolução, salvamento e progresso */
const ROWS=10,VER=1,SK="pokespire.save",MK="pokespire.meta";
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
let META=Object.assign({runs:0,wins:{},asc:{},dex:{},cards:{},rels:{},ach:{},best:0,daily:{},hist:[],opt:{}},store.get(MK)||{});
const saveMeta=()=>{if(!SIM)store.set(MK,META)};
const save=at=>{if(at)G.at=at;if(!SIM)store.set(SK,G)};
const hasSave=()=>{const s=store.get(SK);return s&&s.v==VER?s:null};
const newSeed=()=>{const a="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let s="";for(let i=0;i<6;i++)s+=a[Math.random()*a.length|0];return s};
const cleanSeed=s=>(s||"").toUpperCase().replace(/[^A-Z0-9-]/g,"").slice(0,16);
const today=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
const dailyStarter=d=>Object.keys(ST)[hash("dia|"+d)%3];

function runNew(o){
 const s=ST[o.st],asc=o.asc||0;
 G={v:VER,seed:o.seed||newSeed(),daily:o.daily||0,asc,st:o.st,stage:0,gender:"♂",hp:s.hp,max:s.hp,gold:50,act:0,mp:null,row:-1,cur:null,
  potions:["potion",null,null],rel:[],relc:{},deck:s.deck.map(id=>({id})),stats:{kills:0,elites:0,bosses:0,fights:0,cards:0,big:0,floors:0,dmg:0},seenEv:[],seenEnc:[],rm:0,rs:0,at:"map",t0:Date.now(),ms:0};
 if(asc>=8){G.max-=8;G.hp=G.max}if(asc>=6)G.deck.push({id:"medo"});
 reseed("inicio");G.gender=rnd()<.5?"♂":"♀";actStart();META.runs++;saveMeta();save("map")}
function actStart(){reseed("ato"+G.act);const a=ACTS[G.act];G.boss=pick(a.boss);G.mp=genMap();G.row=-1;G.cur=null}

/* mapa: caminhos que sobem de fileira em fileira sem se cruzar */
function genMap(){
 const L=4,g=Array.from({length:ROWS-1},()=>Array(L).fill(null)),node=(r,l)=>g[r][l]||(g[r][l]={l,x:0,t:null,to:new Set()});
 const st0=sh([0,1,2,3]);
 for(let p=0;p<5;p++){let l=p<3?st0[p]:ri(L);
  for(let r=0;r<ROWS-1;r++){const n=node(r,l);if(r==ROWS-2)break;
   let nl=cl(l+ri(3)-1,0,L-1);const o=g[r][nl];if(nl!=l&&o&&o.to.has(l))nl=l;n.to.add(nl);l=nl}}
 const R=g.map(row=>row.filter(Boolean));R.push([{l:1.5,t:"boss",to:new Set()}]);
 R.forEach((row,r)=>row.forEach(n=>{n.x=n.l/3*100;n.o=r==ROWS-1?[]:r==ROWS-2?[0]:[...n.to].map(l=>R[r+1].findIndex(m=>m.l==l)).sort((a,b)=>a-b)}));
 const par=(r,i)=>r?R[r-1].filter(n=>n.o.includes(i)):[];
 const bagA=["fight","fight","fight","fight","event","event","event","mart"],bagB=["fight","fight","fight","fight","event","event","event","elite","elite","elite","mart","center"];
 R.forEach((row,r)=>row.forEach((n,i)=>{
  if(r==0)n.t="fight";else if(r==4)n.t="chest";else if(r==ROWS-2)n.t="center";else if(r<ROWS-1){
   const up=par(r,i).map(p=>p.t);let t,k=0;do{t=pick(r<3?bagA:bagB)}while(k++<30&&((up.includes(t)&&t!="fight"&&t!="event")||(r==ROWS-3&&t=="center")||(r==3&&t=="center")));n.t=t}}));
 const need=(t,rows)=>{if(R.some(row=>row.some(n=>n.t==t)))return;const c=[];rows.forEach(r=>R[r].forEach(n=>{if(n.t=="fight"||n.t=="event")c.push(n)}));if(c.length)pick(c).t=t};
 need("mart",[2,3,5]);need("elite",[5,6]);
 R.forEach(row=>row.forEach(n=>delete n.to));return R}
const floorNo=()=>G.act*ROWS+G.row+1;
const reach=()=>G.row<0?G.mp[0].map((_,i)=>i):G.row>=ROWS-1?[]:G.mp[G.row][G.cur].o;

function enterNode(i){G.row++;G.cur=i;G.stats.floors=floorNo();reseed(`${G.act}-${G.row}-${i}`);save("node");return G.mp[G.row][i].t}
/* sorteia um grupo que ainda não apareceu */
function pickFresh(list,seen,key=x=>x){let c=list.filter(x=>!seen.includes(key(x)));if(!c.length){c=list}const v=pick(c);seen.push(key(v));return v}
function startNodeBattle(t){
 const a=ACTS[G.act];
 if(t=="fight"){const L=G.row<2?a.easy:a.wild;return battleStart("fight",pickFresh(L,G.seenEnc,x=>x.join()))}
 if(t=="elite"){const e=pickFresh(a.elite,G.seenEnc);return e[0]=="#"?battleStart("elite",[e.slice(1)]):battleStart("elite",TR[e].mons,e)}
 if(t=="boss")return battleStart("boss",TR[G.boss].mons,G.boss);
 if(t=="secret")return battleStart("secret",TR.mewtwo.mons,"mewtwo")}

/* recompensas */
function rollCards(n,k){
 const own=OFFER(ST[G.st].t).filter(id=>C[id].k!="any"),any=OFFER("any").filter(id=>C[id].k=="any"),out=[];let guard=0;
 while(out.length<n&&guard++<300){const r=rnd(),rar=k=="boss"?(r<.4?"rare":"epic"):k=="elite"?(r<.3?"common":r<.78?"rare":"epic"):(r<.56?"common":r<.93?"rare":"epic");
  const L=(rnd()<.64?own:any).filter(id=>C[id].r==rar&&!out.some(o=>o.id==id));if(L.length)out.push({id:pick(L),up:rnd()<[0,.2,.4][G.act]?true:undefined})}
 return out}
const relPool=r=>Object.keys(REL).filter(k=>REL[k].r==r&&!G.rel.includes(k)&&(!REL[k].k||REL[k].k==ST[G.st].t));
function rollRel(rare=.3){let L=relPool(rnd()<rare?"rare":"common");if(!L.length)L=[...relPool("common"),...relPool("rare")];return L.length?pick(L):null}
function gainRel(r){if(!r||G.rel.includes(r))return;G.rel.push(r);META.rels[r]=1;if(r=="amber"){G.max+=20;G.hp+=20}if(G.rel.length>=10)ach("mochila");saveMeta()}
function rollPot(){const L=[];for(const k in POT)for(let i=0;i<POT[k].w;i++)L.push(k);return pick(L)}
function gainPot(k){const i=G.potions.indexOf(null);if(i<0)return false;G.potions[i]=k;return true}
function gainCard(c){G.deck.push({id:c.id,...(c.up?{up:true}:{})});META.cards[c.id]=1;saveMeta()}
function upRandom(n){const L=sh(G.deck.filter(canUp)).slice(0,n);L.forEach(c=>c.up=true);return L}

/* chamado quando B.over fica "win" ou "flee"; monta G.rew */
function battleWon(){
 const k=B.k,w={k,gold:0,cards:[],pot:null,rel:null,notes:[],boss:null,badge:null};
 G.stats.fights++;G.stats.dmg+=B.dmgDone;
 if(B.over=="flee"){w.flee=1;G.rew=w;B=null;return save("reward")}
 w.gold=Math.round((B.gold+(B.gold?ri(8):0))*(has("amulet")?1.4:1));G.gold+=w.gold;
 if(G.st=="bulbasaur"){const h=healG0(abV());if(h)w.notes.push(`Overgrow curou ${h} HP.`)}
 if(has("leftovers")){const h=healG0(4);if(h)w.notes.push(`Restos de Comida curou ${h} HP.`)}
 if(has("expshare")){const u=upRandom(1);if(u[0])w.notes.push(`Compart. de Exp. melhorou ${C[u[0].id].n}.`)}
 if(has("magikarp")){G.relc.karp=(G.relc.karp||0)+1;if(G.relc.karp>=6){G.rel[G.rel.indexOf("magikarp")]="gyarados";META.rels.gyarados=1;ach("gyarados");w.notes.push("O quê? Magikarp evoluiu para Gyarados!")}}
 if(k!="secret")w.cards=rollCards(3+(has("luckyegg")?1:0),k);
 if(k=="elite"||G.evRel){w.rel=rollRel(.45)}
 if(k=="elite")G.stats.elites++;
 if(rnd()<(k=="fight"?.38:.6)&&k!="secret")w.pot=rollPot();
 if(k=="boss"){G.stats.bosses++;w.badge=TR[G.boss].bd||null;if(w.badge)gainRel(w.badge);if(G.act<2)w.boss=sh(relPool("boss")).slice(0,3);if(!B.lost)ach("intocavel")}
 if(w.rel)gainRel(w.rel);G.evRel=0;
 ach("primeira");if(k=="boss")ach(G.boss);if(G.hp<=5)ach("fio");
 G.rew=w;B=null;save("reward")}
const healG0=v=>{const h=Math.min(v,G.max-G.hp);G.hp+=h;return h};
/* passa de ato: evolui, cura e gera o mapa novo */
function evolve(){G.stage=Math.min(2,G.stage+1);G.act++;const v=EVO_HP[G.stage];G.max+=v;G.hp=G.asc>=8?Math.min(G.max,G.hp+v+Math.floor(G.max*.5)):G.max;G.rew=null;actStart();save("map")}

/* loja */
const priceF=p=>Math.round(p*(G.asc>=5?1.2:1));
function shopMake(){
 const own=OFFER(ST[G.st].t).filter(id=>C[id].k!="any"),any=OFFER("any").filter(id=>C[id].k=="any"),cs=[...sh(own).slice(0,3),...sh(any).slice(0,2)];
 const sale=ri(5),P0={common:40,rare:60,epic:95};
 return{cards:cs.map((id,i)=>({id,up:rnd()<[0,.15,.3][G.act]?true:undefined,p:priceF(Math.round((P0[C[id].r]+ri(9)-4)*(i==sale?.5:1))),sale:i==sale})),
  pots:sh(Object.keys(POT)).slice(0,3).map(k=>({k,p:priceF(POT[k].p)})),
  rels:(()=>{const o=[];for(let i=0;i<3;i++){const L=[...relPool("common"),...relPool("rare")].filter(r=>!o.includes(r));if(L.length)o.push(pick(L))}return o.map(r=>({r,p:priceF(REL[r].p+G.act*10)}))})(),rm:true}}
const rmPrice=()=>priceF(50+G.rm*20);
const restHp=()=>Math.floor(G.max*(G.asc>=3?.3:.4))+(has("soothe")?10:0);

/* fim da jornada */
function score(win){const s=G.stats;return Math.round((s.floors*10+s.kills*5+s.elites*30+s.bosses*100+(win?300:0)+(G.mewtwo?400:0)+Math.floor(G.gold/5))*(1+G.asc*.1))}
function finish(win,by){
 const r={st:G.st,stage:G.stage,win:win?1:0,mew:G.mewtwo?1:0,floor:G.stats.floors,score:score(win),seed:G.seed,daily:G.daily,asc:G.asc,by:by||"",deck:G.deck.length,s:G.stats,when:Date.now(),cards:G.deck.map(c=>({...c})),rel:[...G.rel]};
 if(win){META.wins[G.st]=(META.wins[G.st]||0)+1;ach("campeao");ach("c_"+G.st);if(G.asc>=3)ach("desafio");if(G.deck.length<=12)ach("enxuto");
  if(G.asc>=(META.asc[G.st]||0)&&G.asc<ASC.length-1){META.asc[G.st]=G.asc+1;r.unlock=G.asc+1}}
 r.rec=r.score>META.best;if(r.rec)META.best=r.score;
 if(G.daily)META.daily[G.daily]=Math.max(META.daily[G.daily]||0,r.score);
 META.hist.unshift({st:r.st,stage:r.stage,win:r.win,mew:r.mew,floor:r.floor,score:r.score,asc:r.asc,seed:r.seed,when:r.when});META.hist.length=Math.min(META.hist.length,12);
 saveMeta();if(!SIM)store.del(SK);return r}

/* Pokédex e conquistas */
function dexAdd(k,seen){const d=META.dex[k]||(META.dex[k]=[0,0]);d[seen?0:1]++;if(!seen){ach_dex()}}
const ach_dex=()=>{if(Object.values(META.dex).filter(d=>d[1]).length>=40)ach("dex")};
const ACH={
primeira:["Primeiros passos","Vença uma batalha."],brock:["Rocha partida","Vença o Brock."],misty:["Maré virada","Vença a Misty."],surge:["Curto-circuito","Vença o Tenente Surge."],erika:["Poda completa","Vença a Erika."],
campeao:["Campeão da Liga","Vença o Campeão Blue."],c_charmander:["Chama eterna","Vire Campeão com Charmander."],c_squirtle:["Casco de aço","Vire Campeão com Squirtle."],c_bulbasaur:["Flor do sol","Vire Campeão com Bulbasaur."],
mewtwo:["O mais forte","Derrote Mewtwo na Caverna Cerulean."],golpe:["Golpe devastador","Cause 60 de dano em um golpe só."],intocavel:["Intocável","Vença um chefe sem perder HP."],fio:["Por um fio","Vença uma batalha com 5 HP ou menos."],
enxuto:["Menos é mais","Vire Campeão com 12 cartas ou menos."],mochila:["Mochila cheia","Tenha 10 itens segurados."],gyarados:["Paciência","Evolua o Magikarp."],dex:["Pokédex","Derrote 40 espécies diferentes."],desafio:["Sem medo","Vire Campeão no Desafio 3 ou maior."]};
function ach(k){if(!ACH[k]||META.ach[k])return;META.ach[k]=Date.now();saveMeta();if(!SIM&&typeof toast=="function")toast(`Conquista: ${ACH[k][0]}`)}
