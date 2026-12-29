"use strict";
/* Tela da batalha: lê a fila B.ev do motor e anima, e cuida de toque, arrasto e teclado. */
const I=(d,f,s,w=1.8)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const STI2={...STI,bu:STI.burn,
str:I("M4 14c0-5 3-9 7-9 2 0 3 1 3 3l-1 3c5-1 8 2 8 5 0 4-4 6-9 6-6 0-8-3-8-8z","#ff7a4a","#5a1a00"),
dex:I("M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z","#7ad08a","#1a5a2a")+I("M12 7v9M8 11l4-4 4 4","none","#1a5a2a",2),
th:I("M12 2l2.5 6L21 5l-3 6 4 4-6 1-4 6-4-6-6-1 4-4-3-6 6.500 3z","#c8d0dc","#333"),
rg:I("M9 4h6v5h5v6h-5v5H9v-5H4V9h5z","#7ae08a","#1a6a2a"),
ls:I("M12 21c0-7 0-9-7-11 0 6 3 8 7 8 0-6 2-11 8-12 0 7-3 11-8 11","#6ac04a","#1f5a1f"),
par:I("M14 2L5 13h6l-2 9 10-13h-6z","#ffd23f","#6a4a00"),
barr:I("M3 5h18v15H3zM3 10h18M3 15h18M9 5v5M15 10v5M9 15v5","#a8d8ff","#2a5a9a",1.6),
focus:I("M12 3a9 9 0 1 0 .01 0z","none","#e03020",2)+I("M12 8a4 4 0 1 0 .01 0z","#e03020","#7a1010",1.4)+I("M12 0v5M12 19v5M0 12h5M19 12h5","none","#e03020",2),
awake:I("M2 12Q12 3 22 12 12 21 2 12z","#fff","#333")+I("M12 9a3 3 0 1 0 .01 0z","#3a6ad0","#222",1),
rage:I("M4 4l5 5M20 4l-5 5M4 20l5-5M20 20l-5-5","none","#e03020",3.4),
hide:I("M4 20c0-12 16-12 16 0","#8a8ab8","#333"),
solar:I("M12 7a5 5 0 1 0 .01 0z","#ffd23f","#a05a00")+I("M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M20 4l-2 2M4 20l2-2","none","#f08a1a",2.4)};
Object.assign(STI2,{pStr:I("M4 20C2 10 10 2 20 4c-5 2-3 5-1 7-6-1-8 3-6 7-3-2-6-1-9 2z","#7038f8","#1d0a5a"),pDraw:I("M5 5h9v14H5zM10 3h9v14","#f0e2b0","#222"),pEn:I("M12 2c4 5 7 8 7 12a7 7 0 0 1-14 0c0-4 3-7 7-12z","#8ae05a","#1f5a1f"),pPois:I("M2 21L6 9l3 7 3-13 4 13 3-7 3 12z","#a040a0","#3a0a3a"),pBurn:STI.burn,fBody:I("M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z","#ff9a3a","#7a2200")+I("M12 7c1 3 4 4 4 7a4 4 0 0 1-8 0c0-2 1-3 4-7z","#ffe27a","#7a2200",1.2)});
const SORD=["str","dex","th","mt","rg","barr","focus","solar","pStr","pDraw","pEn","pPois","pBurn","fBody","rage","hide","wk","vu","bu","pz","ls","sl","sq","par","awake"];
const stRow=(s,blk)=>(blk?`<div class="stt sh" data-tip="${kwTip("Proteção")}"><svg viewBox="0 0 24 24">${STI.blk}</svg><b>${blk}</b></div>`:"")+SORD.filter(k=>s[k]).map(k=>`<div class="stt ${KW[k].bad||s[k]<0?"bad":""}" data-tip="<b>${KW[k].n}</b><br>${KW[k].d}"><svg viewBox="0 0 24 24">${STI2[k]}</svg><b>${s[k]}</b></div>`).join("");
const ZZ=`<svg class="sw" viewBox="0 0 24 24">${STI.sl}</svg>`,ACT2={...ACT,sl:ZZ,ch:`<svg class="sw" viewBox="0 0 24 24">${I("M12 3a9 9 0 1 0 .01 0zM12 7v5l4 2","#fff","#555",2)}</svg>`,flee:`<svg class="sw" viewBox="0 0 24 24">${I("M3 12h13M11 6l6 6-6 6M20 4v16","none","#2a6ad0",3)}</svg>`};

const LOGS=[];
const speedy=()=>UI.name=="battle";
const BS={sel:null,tg:null,els:new Map(),drag:null};
/* onde cada um fica: [x%, y%] do pé do Pokémon, por modo de tela e quantidade de inimigos */
const POS={desk:{p:[20,64],e:{1:[[78,49]],2:[[62,49],[85,49]],3:[[52,49],[70,49],[88,49]]},z:2,max:[190,170]},
 low:{p:[21,60],e:{1:[[72,44]],2:[[54,44],[77,44]],3:[[45,44],[62,44],[79,44]]},z:1.5,max:[140,112]},
 port:{p:[25,64],e:{1:[[70,37]],2:[[31,37],[76,37]],3:[[19,37],[50,37],[81,37]]},z:1.75,max:[150,122]}};

function battleUI(){
 const a=ACTS[G.act],bg=B.k=="secret"?"a3":a.bg,mu=B.trk?TR[B.trk].mu||"elite":B.k=="elite"?"elite":a.mu;
 LOGS.length=0;BS.sel=null;BS.tg=null;BS.els.clear();BS.drag=null;UI.busy=true;
 show("battle",`<div class="field ${bg}" id="field"><div class="gnd"></div><div id="foes"></div>
<div class="side ps" id="ep"><div class="plat"></div><div class="mon" data-max="">${spr(pSpr(),true)}</div></div><div class="sts" id="psts"></div>
<div class="gba pi" id="pi"><div class="nr"><b>${pName()} ${gsym()}</b>${tIcon(pType())}</div><div class="hpr"><span class="hl">HP</span><div class="bar"><i></i></div></div><div class="hn"></div></div>
<button class="log" id="log" data-a="logs"></button><div id="kwb"></div>
<button class="pile pd" data-a="pile:draw" aria-label="Pilha de compra">${PILE}<b id="nd"></b><small>COMPRA</small></button>
<button class="pile pc" data-a="pile:disc" aria-label="Descarte">${PILE}<b id="nc"></b><small>DESCARTE</small></button>
<button class="pile px" data-a="pile:exh" hidden aria-label="Cartas esgotadas">${PILE}<b id="nx"></b><small>ESGOTADAS</small></button>
<button class="pile pt" data-a="pile:stolen" hidden aria-label="Cartas roubadas">${PILE}<b id="nt"></b><small>ROUBADAS</small></button>
<div class="orb" id="orb" data-tip="Energia deste turno">${ENG}<span></span></div><button class="endt" id="endt" data-a="endt">ENCERRAR<br>TURNO</button>
<div class="fan" id="fan"></div></div>`,{re:reBattle,mu,cls:"bat"});
 reBattle();runEv(true)}
const posOf=()=>POS[VP.m];
function reBattle(){const P=posOf(),p=$("#ep");if(!p)return;p.style.left=P.p[0]+"%";p.style.top=P.p[1]+"%";
 $("#ep .mon").dataset.max=[...P.max,P.z].join();$$("#ep .spr").forEach(fitSpr);placeFoes();layFan()}
/* desenha os inimigos a partir da foto do estado que veio no evento */
function buildFoes(s){const n=s.es.length;$("#foes").innerHTML=s.es.map((e,i)=>{const d=E[keyOf(e.id)];return`<div class="side es ${n>1?"multi":""}" id="e${e.id}" data-i="${e.id}" data-a="foe:${e.id}"><div class="plat"></div><div class="mon">${spr(d.k)}</div><div class="bub" hidden></div><div class="under">${n>1?boxE(e,d,"mini"):""}<div class="sts"></div></div></div>`}).join("")+(n==1?boxE(s.es[0],E[keyOf(s.es[0].id)],"ei"):"");
 placeFoes();s.es.forEach(e=>dexAdd(keyOf(e.id),true));saveMeta()}
const boxE=(e,d,c)=>`<div class="gba ${c}" data-b="${e.id}"><div class="nr"><b>${d.n}</b>${d.ty.map(tIcon).join("")}</div><div class="hpr"><span class="hl">HP</span><div class="bar"><i></i><u></u></div></div><div class="hn"></div></div>`;
let KEYS={};const keyOf=id=>KEYS[id];
for(const k in E)E[k].k=k;
function placeFoes(){const L=$$("#foes .es"),P=posOf(),xy=P.e[L.length]||P.e[3],n=L.length;L.forEach((x,i)=>{x.style.left=xy[i][0]+"%";x.style.top=xy[i][1]+"%";x.querySelector(".mon").dataset.max=[n>2?P.max[0]*.72:n>1?P.max[0]*.85:P.max[0],P.max[1],n>2&&VP.m!="desk"?P.z*.82:P.z].join();x.querySelectorAll(".spr").forEach(fitSpr)})}
const uEl=w=>w==="p"?$("#ep"):$("#e"+w);
/* aplica uma foto do estado nas barras, efeitos e contadores */
function paint(s){
 const set=(box,hp,max)=>{if(!box)return;const i=box.querySelector(".bar i"),p=Math.max(0,hp)/max;i.style.width=p*100+"%";i.style.background=hpc(p);box.querySelector(".hn").textContent=Math.max(0,hp)+"/"+max};
 set($("#pi"),s.hp,s.max);const ps=$("#psts");if(ps)ps.innerHTML=stRow(s.ps,s.blk);
 s.es.forEach(e=>{const x=$("#e"+e.id);if(!x)return;set($(`[data-b="${e.id}"]`),e.hp,e.max);x.querySelector(".sts").innerHTML=stRow(e.s,e.blk)});
 $("#nd").textContent=s.dn;$("#nc").textContent=s.dc;$("#nx").textContent=s.ex;$("#nt").textContent=s.sn;$(".px").hidden=!s.ex;$(".pt").hidden=!s.sn;
 $("#orb span").innerHTML=`${s.en}<small>/${s.mx}</small>`;$("#orb").classList.toggle("zero",!s.en);
 const h=$("#hud .hpl .bar i");if(h){const p=Math.max(0,s.hp)/s.max;h.style.width=p*100+"%";h.style.background=hpc(p);$("#hud .hv").textContent=Math.max(0,s.hp)+"/"+s.max}const g=$("#hud .gold b");if(g)g.textContent=s.gold}
function intents(){B.es.forEach(e=>{const x=$("#e"+e.id);if(!x||e.dead)return;const it=intentOf(e),b=x.querySelector(".bub"),m=it.m;b.hidden=false;b.dataset.tip=intentTip(e);
 const n=it.kind=="atk"?it.dmg+(it.hits>1?"x"+it.hits:""):"";b.innerHTML=(ACT2[it.kind]||SWORD)+(it.kind=="atk"?tIcon(m.t):"")+(n!==""?`<b class="${it.x>1?"hot":""}">${n}</b>`:"")+(it.kind=="atk"&&(it.deb||m.str)?ACT.deb.replace('class="sw"','class="sw s"'):"")})}
const setLog=m=>{const l=$("#log");if(l){l.innerHTML=m;l.classList.remove("nw");void l.offsetWidth;l.classList.add("nw")}LOGS.push(m)};
DO.logs=()=>modal(`<div class="mt">O QUE ACONTECEU</div><div class="mtx lgs">${LOGS.slice(-60).map(m=>`<p>${m}</p>`).join("")}</div>${BTX}`);
DO.pile=k=>{const L=k=="draw"?sortDeck(B.draw):k=="stolen"?B.stolen.map(x=>x.c):B[k];modal(`<div class="mt">${{draw:"PILHA DE COMPRA (fora de ordem)",disc:"DESCARTE",exh:"CARTAS ESGOTADAS",stolen:"CARTAS ROUBADAS"}[k]} · ${L.length}</div>${k=="stolen"?"<p>Voltam se você derrotar o ladrão, ou no fim da batalha.</p>":""}${grid(L)}${BTX}`)};
function floatN(w,t,c){const u=uEl(w);if(!u)return;const m=u.querySelector(".mon"),d=document.createElement("div");d.className="dmg "+(c||"");d.innerHTML=t;const k=m.querySelectorAll(".dmg").length;d.style.marginTop=k*20+"px";d.style.marginLeft=(k%2?18:-6)*(k?1:0)+"px";m.appendChild(d);setTimeout(()=>d.remove(),1200/Math.min(OPT.speed,1.6))}
const anim=(el,c,ms)=>{if(!el)return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c);setTimeout(()=>el.classList.remove(c),ms)};
const TSFX={fire:"fire",water:"water",ice:"water",grass:"grass",bug:"grass",electric:"electric",poison:"poison"};

async function runEv(first){
 UI.busy=true;BS.sel=null;$("#kwb").innerHTML="";const token=B,endt=$("#endt");endt.classList.remove("hot");endt.classList.add("off");layFan();let shown=false,evs;
 while((evs=B.ev).length){B.ev=[];
  for(let q=0;q<evs.length;q++){const e=evs[q],s=e.s;if(B!==token||UI.name!="battle")return;const w=e.w,u=w!=null?uEl(w):null,nxt=evs[q+1];
   s.es.forEach(x=>KEYS[x.id]=x.key);
   switch(e.t){
   case"start":buildFoes(s);paint(s);shown=true;
    if(B.trk&&TR[B.trk].tr){await trainerIn(TR[B.trk],evs)}else{s.es.forEach((x,i)=>setTimeout(()=>cry(keyOf(x.id)),250+i*250));anim($("#foes"),"slide",600);await wait(500)}break;
   case"log":setLog(e.m);if(nxt&&nxt.t=="log")await wait(420);break;
   case"turn":paint(s);if(e.n>1){sfx("draw");$("#field").classList.remove("enemy")}break;
   case"draw":addHand(e.uid);paint(s);sfx("draw");layFan();await wait(70);break;
   case"shuffle":paint(s);anim($(".pd"),"shuf",900);sfx("shuffle");await wait(260);break;
   case"card":await cardFx(e,s);break;
   case"exh":{const c=BS.els.get(e.uid);if(c)c.classList.add("exh");break}
   case"hit":{paint(s);const im=u&&u.querySelector(".mon");if(e.v>0||!e.ab){if(e.x==0)floatN(w,"Imune","nt");else{floatN(w,"-"+e.v,e.x>1?"sup":e.x<1?"wk":"");if(im&&e.v>0){const p=document.createElement("div");p.className="imp";p.style.setProperty("--ic",COL[e.ty]||"#ffd23f");im.appendChild(p);setTimeout(()=>p.remove(),460)}}}
     if(e.ab&&!e.v){floatN(w,"Bloqueou","bl");sfx("clang")}else if(e.x!=0){anim(u,"hit",420);sfx(e.x>1?"super":e.x<1?"weak":"hit");if(OPT.shake&&(e.v>=18||w=="p"&&e.v>=8))anim($("#field"),"shake",320)}
     await wait(nxt&&nxt.t=="hit"&&nxt.w!==w?90:nxt&&nxt.t=="hit"?190:300);break}
   case"lose":paint(s);floatN(w,"-"+e.v,{bu:"fr",pz:"ps",ls:"gr"}[e.why]||"");anim(u,"hit",420);sfx({bu:"fire",pz:"poison"}[e.why]||"weak");await wait(300);break;
   case"heal":paint(s);floatN(w,"+"+e.v,"he");sfx("heal");await wait(240);break;
   case"blk":paint(s);floatN(w,`+${e.v}`,"bl");anim(u,"guard",420);sfx("clang");await wait(200);break;
   case"st":{paint(s);if(e.k=="cln")floatN(w,"Limpo!","he");else if(e.k=="brk")floatN(w,"Quebrou!","nt");else if(e.k=="zz")floatN(w,"Zzz...","nt");else{const bad=KW[e.k].bad||e.v<0;floatN(w,`${KW[e.k].n}${Math.abs(e.v)>1||e.v<0?` ${e.v>0?"+":""}${e.v}`:""}`,bad?"db":"bf");sfx(bad?"debuff":"buff")}await wait(170);break}
   case"imm":floatN(w,"Imune","nt");await wait(160);break;
   case"en":paint(s);anim($("#orb"),"pop",400);sfx("buff");break;
   case"junk":paint(s);anim($(".pc"),"shuf",900);floatN("p",`Confusão${e.n>1?" x"+e.n:""}`,"db");await wait(260);break;
   case"steal":paint(s);anim($(".pt"),"shuf",900);sfx("shuffle");await wait(300);break;
   case"discard":[...BS.els.keys()].forEach(id=>{if(!B.hand.some(c=>c.uid==id&&st(c).keep))dropCard(id,".pc")});sfx("shuffle");layFan();await wait(260);break;
   case"foes":$("#field").classList.add("enemy");paint(s);await wait(160);break;
   case"move":{paint(s);const b=u&&u.querySelector(".bub");if(b)b.hidden=true;if(e.atk){lunge(u,$("#ep"));if(TSFX[e.ty])sfx(TSFX[e.ty])}else anim(u,"bounce",420);await wait(e.atk?260:360);break}
   case"fxall":{const f=$("#field"),d=document.createElement("div");d.className="flash";d.style.background=COL[e.ty];f.appendChild(d);setTimeout(()=>d.remove(),500);sfx(TSFX[e.ty]||"hit");await wait(240);break}
   case"ko":if(u){u.classList.add("ko");const b=u.querySelector(".bub");if(b)b.hidden=true;sfx("faint")}paint(s);await wait(420);break;
   case"send":await wait(200);await sendIn(s);break;
   case"over":paint(s);await wait(450);break;
   case"ready":paint(s);break}}}
 if(B!==token||UI.name!="battle")return;
 if(B.over){const r=B.over;if(r=="lose"){$("#ep").classList.add("ko");sfx("faint");await wait(900)}else await wait(350);if(B!==token||UI.name!="battle")return;$("#kwb").innerHTML="";return afterBattle(r)}
 syncHand();paint(snap());intents();UI.busy=false;endt.classList.remove("off");hud();refreshHand()}

async function trainerIn(t){const f=$("#field");$$("#foes .es,#foes .gba").forEach(x=>x.style.visibility="hidden");
 f.insertAdjacentHTML("beforeend",`<img class="trainer" alt="" src="${t.tr}" onerror="this.onerror=null;this.src='${evFB("back")}'">`);setLog(t.q||`${t.trn} quer lutar!`);await wait(1150);await popIn(true);const x=$(".trainer");if(x){x.classList.add("out");setTimeout(()=>x.remove(),500)}}
async function popIn(){$$("#foes .es,#foes .gba").forEach(x=>{x.style.visibility=""});$$("#foes .mon").forEach(m=>{m.classList.add("pop");m.insertAdjacentHTML("beforeend",'<i class="ball"></i>')});sfx("click");$$("#foes .es").forEach((x,i)=>setTimeout(()=>cry(keyOf(+x.dataset.i)),220+i*300));await wait(520);$$("#foes .ball").forEach(b=>b.remove());$$("#foes .mon").forEach(m=>m.classList.remove("pop"))}
async function sendIn(s){buildFoes(s);paint(s);await popIn()}
function lunge(a,b){if(!a||!b)return;const x=a.getBoundingClientRect(),y=b.getBoundingClientRect(),k=VP.s;a.style.setProperty("--lx",(y.left-x.left)/k*.55+"px");a.style.setProperty("--ly",(y.top-x.top)/k*.55+"px");anim(a,"lunge",460)}
async function cardFx(e,s){paint(s);const c=e.ghost?null:BS.els.get(e.uid),n=st({id:e.id,up:e.up});
 if(e.ghost){floatN("p",n.n,"bf");await wait(420)}
 if(c){BS.els.delete(e.uid);c.classList.remove("sel","dr");c.classList.add("used");const tx=VP.w/2-c.offsetWidth/2,ty=-VP.h*.3;c.style.transform=`translate(${tx}px,${ty}px) scale(1.05)`;setTimeout(()=>{c.style.opacity=0;c.style.transform=`translate(${tx}px,${ty-30}px) scale(.8)`},230/OPT.speed);setTimeout(()=>c.remove(),620/OPT.speed)}
 layFan();if(e.atk){const t=e.w!=null?uEl(e.w):$("#foes .es:not(.ko)");await wait(160);lunge($("#ep"),t);if(TSFX[n.t])sfx(TSFX[n.t]);await wait(180)}else{anim($("#ep"),"bounce",400);await wait(200)}}

/* ---------- mão ---------- */
const cById=id=>B.hand.find(c=>c.uid==id);
function mkCard(c){const d=document.createElement("div");d.innerHTML=card(c,{cls:"hc",at:`data-u="${c.uid}"`});const el=d.firstElementChild;BS.els.set(c.uid,el);$("#fan").appendChild(el);el.style.transform=`translate(${VP.m=="port"?0:-120}px,40px) scale(.3)`;el.style.opacity=0;void el.offsetWidth;el.style.opacity="";return el}
function addHand(uid){if(BS.els.has(uid))return;const c=cById(uid)||B.disc.concat(B.exh,B.pows).find(x=>x.uid==uid);if(c)mkCard(c)}
function dropCard(id,to){const c=BS.els.get(id);if(!c)return;BS.els.delete(id);const a=$(to).getBoundingClientRect(),f=$("#fan").getBoundingClientRect(),k=VP.s;c.classList.add("used");c.style.transform=`translate(${(a.left-f.left)/k-40}px,${(a.top-f.bottom)/k+90}px) scale(.2) rotate(30deg)`;c.style.opacity=0;setTimeout(()=>c.remove(),450/OPT.speed)}
/* garante que a mão na tela seja igual à do motor */
function syncHand(){const ids=new Set(B.hand.map(c=>c.uid));[...BS.els.keys()].forEach(id=>{if(!ids.has(id))dropCard(id,".pc")});B.hand.forEach(c=>{if(!BS.els.has(c.uid))mkCard(c)});const m=new Map();B.hand.forEach(c=>m.set(c.uid,BS.els.get(c.uid)));BS.els=m}
const FAN={desk:{cs:11.2,l:212,r:178,sink:26,big:1.34},low:{cs:9.2,l:92,r:148,sink:62,big:1.36},port:{cs:9.6,l:4,r:4,sink:0,big:1.62}};
/* no celular deitado, quem precisa escolher alvo vê a carta do lado do jogador, sem tapar os inimigos */
const needAim=()=>{const c=BS.sel!=null&&cById(BS.sel);return!!c&&tgtOf(st(c))=="enemy"&&alive().length>1};
function layFan(){const f=$("#fan");if(!f)return;const F=FAN[VP.m],W=VP.w-F.l-F.r,L=[...BS.els.entries()].filter(([id])=>id!==BS.dragId),n=L.length;f.style.left=F.l+"px";f.style.width=W+"px";f.style.setProperty("--cs",F.cs+"px");
 const cw=12.2*F.cs,step=n>1?Math.min(cw*.94,(W-cw)/(n-1)):0;
 L.forEach(([id,el],i)=>{const t=n>1?i/(n-1)-.5:0,x=W/2+(i-(n-1)/2)*step-cw/2,sel=id===BS.sel,r=VP.m=="port"?t*Math.min(8,n*1.6):t*Math.min(13,n*2.4),y=t*t*(VP.m=="port"?16:34)+F.sink;el.style.zIndex=sel?60:i+1;el.classList.toggle("sel",sel);
  if(sel){const half=cw*(F.big-1)/2,aim=VP.m=="low"&&needAim(),cx=aim?VP.w*.23-F.l-cw/2:cl(x,half-F.l+4,W+F.r-cw-half-4);el.style.transform=`translate(${cx}px,${VP.m=="port"?-26:-8}px) scale(${F.big})`}else el.style.transform=`translate(${x}px,${y}px) rotate(${r}deg)`})}
/* números ao vivo: dano com bônus e proteção com Guarda */
function liveOf(c){const s=st(c),o={};if(isAtk(s)&&!s.fixed){const al=alive(),one=al.length==1?al[0]:B.es.find(e=>e.id===BS.tg&&!e.dead),r=cardDmg(s,null);if(s.d!=null&&!s.dyn)o.d=r.raw;if(s.dyn){const q=cardDmg(s,one||al[0]);if(s.d!=null)o.d=r.raw;else o.dy=q.raw}}if(s.b)o.b=blkOf(s);return o}
function effOf(c){const s=st(c);if(!isAtk(s)||s.fixed)return"";const al=alive(),e=s.all?null:al.length==1?al[0]:B.es.find(x=>x.id===BS.tg&&!x.dead);
 const x=e?cardDmg(s,e).x:null;if(x==null||x==1)return"";return`<div class="eff ${x<1?"w":""}">${x==0?"Imune":`${x>1?"Super efetivo":"Pouco efetivo"} x${x}`}</div>`}
function refreshHand(){if(!B)return;for(const[id,el]of BS.els){const c=cById(id);if(!c)continue;el.classList.toggle("no",!!whyNot(c));el.querySelector(".txt span").innerHTML=ctext(c,liveOf(c));const o=el.querySelector(".eff");if(o)o.remove();el.insertAdjacentHTML("beforeend",effOf(c))}
 $("#endt").classList.toggle("hot",!UI.busy&&!B.hand.some(c=>!whyNot(c)));layFan();kwBox();marks()}
/* caixa com a explicação dos termos da carta escolhida */
function kwBox(){const k=$("#kwb");if(!k)return;const c=BS.sel!=null&&cById(BS.sel);if(!c){k.innerHTML="";return}
 k.classList.toggle("rt",B.hand.indexOf(c)<B.hand.length/2);k.classList.toggle("aim",needAim());const s=st(c),why=whyNot(c),tg=tgtOf(s),many=tg=="enemy"&&alive().length>1,L=kwIn(ctext(c));
 k.innerHTML=`<div class="use ${why?"bad":""}">${why||(BS.touch?(many?"Toque no alvo":"Toque de novo para usar"):many?"Clique no alvo":"Clique de novo para usar")}</div>${L.map(n=>`<p><b>${n}:</b> ${KWN[n]}</p>`).join("")}`}
/* alvo marcado e prévia de dano na barra */
function marks(){$$("#foes .es").forEach(x=>x.classList.remove("tgt","over"));$$("#foes .bar u").forEach(u=>u.style.width=0);$$("#foes .hn").forEach(h=>h.classList.remove("pv"));$("#ep").classList.remove("tgt");
 const id=BS.dragId??BS.sel,c=id!=null&&cById(id);if(!c||whyNot(c))return;const s=st(c),tg=tgtOf(s),al=alive();if(tg=="self")return $("#ep").classList.add("tgt");
 al.forEach(e=>{const x=$("#e"+e.id);if(!x)return;x.classList.add("tgt");const on=tg=="all"||al.length==1||BS.tg===e.id;if(!on)return;x.classList.add("over");const d=preview(s,e);if(!d)return;const b=$(`[data-b="${e.id}"]`),l=Math.max(0,e.hp-d);b.querySelector("u").style.cssText=`left:${l/e.max*100}%;width:${(e.hp-l)/e.max*100}%`;const h=b.querySelector(".hn");h.classList.add("pv");h.textContent=l?`${e.hp} → ${l}`:"NOCAUTE!"});
 al.forEach(e=>{const h=$(`[data-b="${e.id}"] .hn`);if(h&&!h.classList.contains("pv"))h.textContent=e.hp+"/"+e.max})}
function select(id){BS.sel=id;if(id==null){BS.tg=null;paint(snap())}else if(BS.tg==null&&alive().length>1&&!BS.touch)BS.tg=null;refreshHand()}
function tryPlay(id,tid){const c=cById(id);if(!c||UI.busy)return;const why=whyNot(c);if(why){setLog(why);anim(BS.els.get(id),"nope",320);return select(null)}
 const i=B.hand.indexOf(c);BS.sel=null;BS.tg=null;ttShow(null);UI.busy=true;playCard(i,tid);runEv()}
DO.foe=id=>{id=+id;if(UI.busy||BS.sel==null)return;const s=st(cById(BS.sel)),t=tgtOf(s);if(t!="self")tryPlay(BS.sel,id)};
DO.endt=()=>{if(UI.busy||!B||B.over)return;BS.sel=null;UI.busy=true;$$("#foes .hn").forEach(h=>h.classList.remove("pv"));endTurn();runEv()};

/* ---------- toque e mouse ---------- */
const toSt=e=>{const r=A.getBoundingClientRect();return[(e.clientX-r.left)/VP.s,(e.clientY-r.top)/VP.s]};
A.addEventListener("pointerdown",e=>{if(UI.name!="battle"||UI.busy||e.button>0)return;const c=e.target.closest(".hc");BS.touch=e.pointerType!="mouse";
 if(!c){if(BS.sel!=null&&!e.target.closest(".es,.endt,.pile,.log,.hud,.orb,.modal,[data-tip]"))select(null);return}
 if(c.classList.contains("used"))return;const[x,y]=toSt(e);BS.drag={id:+c.dataset.u,el:c,x,y,p:e.pointerId,on:false}});
addEventListener("pointermove",e=>{const d=BS.drag;
 if(!d){if(UI.name=="battle"&&!UI.busy&&e.pointerType=="mouse"){const c=e.target.closest&&e.target.closest(".hc"),id=c?+c.dataset.u:null;if(id!==BS.hov){BS.hov=id;$$(".hc.hv2").forEach(x=>x.classList.remove("hv2"));if(c)c.classList.add("hv2")}
   const f=BS.sel!=null&&e.target.closest&&e.target.closest(".es"),t=f?+f.dataset.i:null;if(BS.sel!=null&&t!==BS.tg){BS.tg=t;paint(snap());refreshHand()}}return}
 if(e.pointerId!=d.p)return;const[x,y]=toSt(e);
 if(!d.on){if(Math.hypot(x-d.x,y-d.y)<9)return;d.on=true;BS.sel=null;BS.dragId=d.id;d.el.classList.add("dr");ttShow(null);layFan();$("#kwb").innerHTML=""}
 const f=$("#fan").getBoundingClientRect(),r=A.getBoundingClientRect(),fx=(f.left-r.left)/VP.s,fb=(f.bottom-r.top)/VP.s,cw=d.el.offsetWidth,chh=d.el.offsetHeight;
 d.el.style.zIndex=70;d.el.style.transform=`translate(${x-fx-cw/2}px,${y-fb+chh*(BS.touch?.18:.5)}px) scale(${BS.touch?.92:1}) rotate(-3deg)`;
 d.up=y<fb-chh*(VP.m=="low"?.72:.95);const s=st(cById(d.id));let t=null;if(tgtOf(s)=="enemy"&&d.up)t=nearFoe(x,y);if(t!==BS.tg){BS.tg=t;paint(snap())}marks()});
/* inimigo mais perto do dedo: não precisa acertar em cheio */
function nearFoe(x,y){const r=A.getBoundingClientRect();let b=null,bd=1e9;$$("#foes .es:not(.ko)").forEach(el=>{const q=el.getBoundingClientRect(),d=Math.abs(x-(q.left+q.width/2-r.left)/VP.s)+Math.abs(y-(q.top-r.top)/VP.s+50)*.4;if(d<bd){bd=d;b=+el.dataset.i}});return b}
function dend(e,ok){const d=BS.drag;if(!d||e.pointerId!=d.p)return;BS.drag=null;BS.dragId=undefined;d.el.classList.remove("dr");if(UI.busy||UI.name!="battle")return;
 if(!d.on){if(!ok)return;const s=st(cById(d.id)||{id:"tackle"});if(BS.sel===d.id){if(tgtOf(s)=="enemy"&&alive().length>1&&BS.tg==null){setLog("Escolha o alvo.");return}return tryPlay(d.id,BS.tg)}sfx("draw");BS.tg=null;return select(d.id)}
 if(ok&&d.up)return tryPlay(d.id,BS.tg);BS.tg=null;paint(snap());refreshHand()}
addEventListener("pointerup",e=>dend(e,true));addEventListener("pointercancel",e=>dend(e,false));

/* ---------- teclado ---------- */
addEventListener("keydown",e=>{if(e.target.tagName=="INPUT"||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;
 if(OVR.innerHTML){if(k=="Escape"||k=="Enter"&&!document.activeElement.closest("#over")){DO.close();e.preventDefault()}return}
 if(k=="m"&&G&&UI.name!="map")return DO.mapv();if(k=="d"&&G)return DO.deck();
 if(UI.name!="battle"){const L=$$("#scr .menu button:not(:disabled),#scr .nd.av,#scr .card[data-a],#scr .prod[data-a],#scr .stc"),n=+k;if(n>=1&&n<=L.length){L[n-1].dispatchEvent(new MouseEvent("click",{bubbles:true}));return}
  if((k=="Enter"||k==" ")&&document.activeElement.dataset&&document.activeElement.dataset.a&&document.activeElement.tagName!="BUTTON"){document.activeElement.dispatchEvent(new MouseEvent("click",{bubbles:true}));e.preventDefault()}return}
 if(UI.busy)return;BS.touch=false;
 if(/^[0-9]$/.test(k)){const c=B.hand[k=="0"?9:+k-1];if(c){const al=alive();BS.tg=tgtOf(st(c))=="enemy"&&al.length>1?(BS.lt!=null&&al.some(x=>x.id==BS.lt)?BS.lt:al[0].id):null;select(c.uid)}}
 else if((k=="Enter"||k==" ")&&BS.sel!=null){e.preventDefault();BS.lt=BS.tg;tryPlay(BS.sel,BS.tg)}
 else if((k=="ArrowLeft"||k=="ArrowRight")&&BS.sel!=null){const al=alive(),i=al.findIndex(x=>x.id===BS.tg);BS.tg=al[(i+(k=="ArrowRight"?1:-1)+al.length)%al.length].id;paint(snap());refreshHand()}
 else if(k=="e"||k=="E")DO.endt();else if(k=="Escape")BS.sel!=null?select(null):DO.settings()});
