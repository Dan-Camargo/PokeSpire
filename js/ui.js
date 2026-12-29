"use strict";
/* Telas fora da batalha */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],A=$("#app"),SCR=$("#scr"),OVR=$("#over"),HUD=$("#hud"),TT=$("#tt");
const UI={name:"",relayout:null,busy:false};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const wait=ms=>new Promise(r=>setTimeout(r,ms/OPT.speed));
/* data-a="nome:argumento" chama ACTS_UI.nome(argumento) */
const DO={};
A.addEventListener("click",e=>{const t=e.target.closest("[data-a]");if(!t||t.disabled||t.classList.contains("off"))return;const[k,...a]=t.dataset.a.split(":");if(k!="nop")sfx("click");DO[k](...a,t)});

/* ---------- sprites com reserva ---------- */
/* enquanto a imagem da internet não chega, aparece a versão desenhada por baixo */
const ph=u=>`style='background:url("${u}") center/contain no-repeat' onload="this.style.background=''"`;
const SD="https://play.pokemonshowdown.com/sprites/",DEXN={};
const sprU=(k,back)=>SD+(back?"gen5ani-back/":"gen5ani/")+k+".gif";
function sprErr(im,k,back){const n=+(im.dataset.n||0)+1;im.dataset.n=n;
 if(n==1)im.src=SD+(back?"gen5-back/":"gen5/")+k+".png";
 else if(n==2)im.src=BALL;else im.onerror=null}
const spr=(k,back,cls="")=>`<img class="spr ${cls}" alt="${E[k]?E[k].n:k}" draggable="false" src="${sprU(k,back)}" onload="fitSpr(this)" onerror="sprErr(this,'${k}',${back?1:0})">`;
/* dobra o tamanho do pixel, mas sem passar do espaço disponível */
function fitSpr(im){const w=im.naturalWidth,h=im.naturalHeight;if(!w)return;const box=im.closest("[data-max]"),[mw,mh,z]=(box?box.dataset.max:"200,150,2").split(",").map(Number);const s=Math.min(z,mw/w,mh/h);im.style.width=w*s+"px";im.style.height=h*s+"px";const m=im.closest(".mon");if(m)m.parentNode.style.setProperty("--shb",h*s+"px")}
const img=(u,c,fb)=>`<img class="${c}" alt="" draggable="false" src="${u}" ${fb?`onerror="this.onerror=null;this.src='${fb}'"`:""}>`;
const tIcon=t=>`<img class="tyi" alt="${TN[t]}" data-tip="Tipo ${TN[t]}" ${ph(tFB(t))} width="14" height="14" src="${PS}types/generation-ix/scarlet-violet/small/${TNUM[t]}.png" onerror="this.onerror=null;this.src='${tFB(t)}'">`;
const pSpr=()=>ST[G.st].ids[G.stage];
const gsym=()=>`<span class="gen ${G.gender=="♂"?"ma":"fe"}">${G.gender}</span>`;
const hpc=p=>p>.5?"#3cb44b":p>.2?"#f2c200":"#e03030";
const coin=()=>`<img class="coin" alt="" draggable="false" ${ph(COINFB)} src="${COINU}" onerror="this.onerror=null;this.src='${COINFB}'">`;
const ENG=ENERGY.replace("<img ",`<img ${ph(ENFB)} `);

/* ---------- cartas ---------- */
const FB=id=>cache["f"+id]||(cache["f"+id]="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${SVG[id]||SVG.tackle}</svg>`));
const aw=s=>s.image?`<img class="aw ph" alt="" draggable="false" ${ph(FB(s.id))} src="${s.image}" onerror="this.onerror=null;this.className='aw';this.src='${FB(s.id)}'">`:`<img class="aw" alt="" draggable="false" src="${FB(s.id)}">`;
function card(c,o={}){const s=st(c);
 return`<div class="card ${o.cls||""}" data-t="${s.t}" data-r="${s.r||"common"}" data-k="${s.k}" ${o.a?`data-a="${o.a}" role="button" tabindex="0"`:""} ${o.at||""}>${s.c==null?"":`<div class="cost">${ENG}<b>${s.c}</b></div>`}<div class="nm">${nm(c)}</div><div class="art">${aw(s)}</div><div class="ct"><i>${CAT(s)}</i>${tIcon(s.t)}</div><div class="txt"><span>${ctext(c,o.live)}</span></div>${o.extra||""}</div>`}

/* ---------- dicas ---------- */
let ttEl=null;
function ttShow(t,x,y){if(!t){TT.style.display="none";ttEl=null;return}
 ttEl=t;TT.innerHTML=t.dataset.tip;TT.style.display="block";const r=A.getBoundingClientRect(),k=VP.s,px=(x-r.left)/k,py=(y-r.top)/k,w=TT.offsetWidth,h=TT.offsetHeight;
 TT.style.left=cl(px+14,4,VP.w-w-4)+"px";TT.style.top=(py+18+h>VP.h?Math.max(4,py-h-14):py+18)+"px"}
document.addEventListener("pointermove",e=>{if(e.pointerType!="mouse")return;const t=e.target.closest&&e.target.closest("[data-tip]");if(t||ttEl)ttShow(t,e.clientX,e.clientY)});
document.addEventListener("pointerdown",e=>{if(e.pointerType=="mouse")return;const t=e.target.closest&&e.target.closest("[data-tip]");ttShow(t&&t!=ttEl&&!t.closest(".hc")?t:null,e.clientX,e.clientY)});
function toast(m){const d=document.createElement("div");d.className="toast";d.textContent=m;$("#toasts").appendChild(d);sfx("buff");setTimeout(()=>d.remove(),3400)}

/* ---------- moldura ---------- */
function show(name,h,o={}){UI.name=name;if(name!="battle")UI.busy=false;UI.relayout=o.re||null;ttShow(null);OVR.innerHTML="";A.dataset.scr=name;
 SCR.className="scr "+(o.cls||"");SCR.innerHTML=h;SCR.scrollTop=0;if(o.hud===false){HUD.innerHTML=""}else hud();if(o.mu)music(o.mu)}
const dlg=t=>`<div class="dlg"><p>${t}</p></div>`;
const menu=L=>`<div class="menu">${L.filter(Boolean).map(([l,a,off])=>`<button data-a="${a}" ${off?"disabled":""}>${l}</button>`).join("")}</div>`;
const evFB=k=>k=="back"?(cache.trf||(cache.trf=px(SP.trainerfb))):k&&EVSVG[k]?cache["e"+k]||(cache["e"+k]="data:image/svg+xml,"+encodeURIComponent(EVSVG[k])):BALL;
const eimg=(u,k,c="")=>`<img class="evimg ${c}" alt="" draggable="false" src="${u}" onerror="this.onerror=null;this.src='${evFB(k)}';this.classList.add('px')">`;
function modal(h,c=""){OVR.innerHTML=`<div class="modal" data-a="close"><div class="mbox ${c}" data-a="nop">${h}</div></div>`;ttShow(null)}
DO.nop=()=>{};DO.close=()=>{OVR.innerHTML=""};
const BTX='<button class="btn" data-a="close">FECHAR</button>';
function hud(){if(!G)return HUD.innerHTML="";const p=G.hp/G.max;
 HUD.innerHTML=`<div class="hud"><div class="av" data-a="who">${img(PS+"pokemon/"+ST[G.st].dex[G.stage]+".png","",BALL)}</div>
<div class="hpt"><b>${pName()} ${gsym()}</b><div class="hpl"><div class="bar"><i style="width:${p*100}%;background:${hpc(p)}"></i></div><span class="hv">${G.hp}/${G.max}</span></div></div>
<div class="gold" data-tip="Pokédollars">${coin()}<b>${G.gold}</b></div>
<div class="hbt"><button class="mapb" data-a="mapv" aria-label="Mapa">${img("https://cdn.jsdelivr.net/gh/msikma/pokesprite@master/items/key-item/town-map.png","",TMAPFB)}</button><button class="dk" data-a="deck" aria-label="Ver deck">${PILE}<b>${G.deck.length}</b></button><button class="gear" data-a="settings" aria-label="Configurações"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3" stroke="#fff" stroke-width="2.5"/></svg></button></div>
<div class="belt">${G.potions.map((k,i)=>k?`<button class="slot full" data-a="pot:${i}" aria-label="${POT[k].n}">${itm(POT[k].i)}</button>`:`<div class="slot" data-tip="Espaço vazio no cinto"></div>`).join("")}</div>
<div class="rl">${G.rel.map(r=>`<span class="rel" data-tip="<b>${REL[r].n}</b><br>${REL[r].d}${r=="magikarp"?`<br>Vitórias: ${G.relc.karp||0}/6`:r=="sash"&&G.relc.sash?"<br>(já usada)":""}">${relImg(r)}</span>`).join("")}</div></div>`}
DO.who=()=>{const s=ST[G.st];modal(`<div class="mt">${pName()} ${gsym()} ${tIcon(s.t)}</div><div class="mtx"><b>${s.ab.n}</b><br>${hlKW(s.ab.d(abV()))}<br><br>${Object.entries(TC).filter(([a])=>mult(a,[s.t])>1).map(([a])=>tIcon(a)).join("")} causam 50% a mais em você.<br>Semente da jornada: <b>${esc(G.seed)}</b>${G.asc?`<br>Desafio ${G.asc}`:""}</div>${BTX}`,"sm")};
function grid(cs,a,o={}){return`<div class="mg">${cs.length?cs.map((c,i)=>card(c.c||c,{a:a?a+":"+(c.i??i):"",...(o.f?o.f(c):{})})).join(""):"<p>Nenhuma carta.</p>"}</div>`}
const sortDeck=d=>[...d].sort((a,b)=>CAT(st(a)).localeCompare(CAT(st(b)))||C[a.id].n.localeCompare(C[b.id].n));
DO.deck=()=>modal(`<div class="mt">SEU DECK · ${G.deck.length} CARTAS</div>${grid(sortDeck(G.deck))}${BTX}`);
DO.pot=i=>{i=+i;const k=G.potions[i],p=POT[k],inB=B&&UI.name=="battle",ok=!p.auto&&(p.b?inB&&!UI.busy&&(!p.ok||p.ok()):p.o?!inB:!inB||!UI.busy)&&!((k=="potion"||k=="super")&&G.hp>=G.max);
 modal(`<div class="mt">${itm(p.i)} ${p.n}</div><div class="mtx">${hlKW(p.d)}</div><button class="btn" data-a="usepot:${i}" ${ok?"":"disabled"}>${p.auto?"USO AUTOMÁTICO":"USAR"}</button><button class="btn g" data-a="droppot:${i}">JOGAR FORA</button><button class="btn g" data-a="close">CANCELAR</button>`,"sm")};
DO.droppot=i=>{G.potions[+i]=null;DO.close();hud();if(UI.name!="battle")save()};
DO.usepot=i=>{i=+i;const k=G.potions[i];DO.close();if(!k)return;if(B&&UI.name=="battle"&&UI.busy)return;G.potions[i]=null;
 if(B&&UI.name=="battle"){log(`${pName()} usou ${POT[k].n}.`);POT[k].f();check();emit("ready",{});hud();return runEv()}
 const r=POT[k].f();sfx("heal");hud();save();if(Array.isArray(r))toast(r[0]?`${C[r[0].id].n} foi melhorada!`:"+4 de HP máximo!")};

/* ---------- configurações e ajuda ---------- */
const optB=(k,L)=>`<div class="seg">${L.map(([v,l])=>`<button class="${OPT[k]==v?"on":""}" data-a="opt:${k}:${v}">${l}</button>`).join("")}</div>`;
DO.settings=()=>modal(`<div class="mt">CONFIGURAÇÕES</div><div class="opts"><span>Música</span>${optB("mus",[[0,"Off"],[.3,"Baixa"],[.6,"Média"],[1,"Alta"]])}<span>Efeitos</span>${optB("sfx",[[0,"Off"],[.4,"Baixo"],[.8,"Médio"],[1.2,"Alto"]])}<span>Animações</span>${optB("speed",[[1,"Normal"],[1.7,"Rápida"],[3,"Turbo"]])}<span>Tremer a tela</span>${optB("shake",[[0,"Não"],[1,"Sim"]])}</div>
<button class="btn g" data-a="help">COMO JOGAR</button>${document.fullscreenEnabled?`<button class="btn g" data-a="full">TELA CHEIA</button>`:""}${G&&UI.name!="title"?`<button class="btn g" data-a="title">SALVAR E SAIR</button><button class="btn bad" data-a="quit">DESISTIR DA JORNADA</button>`:""}${BTX}`,"sm");
DO.opt=(k,v)=>{OPT[k]=+v;saveMeta();if(k=="mus")music(curM);DO.settings()};
DO.full=()=>{DO.close();if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>{})};
DO.quit=()=>modal(`<div class="mt">DESISTIR?</div><div class="mtx">Sua jornada atual termina aqui e não dá para voltar.</div><button class="btn bad" data-a="quit2">DESISTIR</button><button class="btn g" data-a="close">CONTINUAR JOGANDO</button>`,"sm");
DO.quit2=()=>{B=null;endScreen(finish(false,"desistiu"))};
DO.help=()=>modal(`<div class="mt">COMO JOGAR</div><div class="mtx hlp">
<p><b>Objetivo.</b> Suba 30 andares, vença dois líderes de ginásio e o Campeão. Se o HP zerar, a jornada acaba.</p>
<p><b>Batalha.</b> Todo turno você tem 3 de energia e 5 cartas. O balão em cima do inimigo mostra o que ele vai fazer. Bloqueie com ${hlKW("Proteção")} ou derrube antes.</p>
<p><b>No celular.</b> Toque na carta para ver de perto e toque de novo para usar. Com mais de um inimigo, toque no alvo. Também dá para arrastar. Toque em ícones para ver o que fazem.</p>
<p><b>No teclado.</b> 1 a 9 escolhem a carta, Enter usa, setas trocam o alvo, E encerra o turno, M abre o mapa e D o deck.</p>
<p><b>Tipos.</b> Golpe super efetivo causa o dobro. Pouco efetivo, metade. Inimigo com vantagem sobre você causa 50% a mais.</p>
<p><b>Evolução.</b> Vencer um líder evolui seu Pokémon e cura tudo.</p>
<p><b>Efeitos.</b></p>${Object.keys(KW).filter(k=>!/^p[A-Z]|solar|fBody|hide|awake/.test(k)).map(k=>`<p class="ef"><svg viewBox="0 0 24 24">${STI2[k]||""}</svg><span><b>${KW[k].n}:</b> ${KW[k].d}</span></p>`).join("")}</div>${BTX}`);

/* ---------- título ---------- */
let SEL={st:"charmander",asc:0};
function title(){G=null;B=null;const s=hasSave(),q=new URLSearchParams(location.search),sd=cleanSeed(q.get("s"));
 show("title",`<div class="ttl"><div class="logo"><span>POKÉ</span><span>SPIRE</span></div><div class="trio" data-max="110,84,1.5">${Object.keys(ST).map(k=>spr(k)).join("")}</div>
${sd?`<div class="chal">Desafio recebido! Semente <b>${esc(sd)}</b></div>`:""}
${menu([s&&[`Continuar (${ST[s.st].n[s.stage]}, andar ${Math.max(1,s.act*ROWS+s.row+1)})`,"cont"],[sd?"Aceitar o desafio":"Nova jornada","new"],["Desafio diário"+(META.daily[today()]?` · ${META.daily[today()]} pts`:""),"daily"],["Coleção e conquistas","coll"],["Como jogar","help"],["Configurações","settings"]])}
${META.best?`<div class="best">Recorde: <b>${META.best}</b> pontos</div>`:""}</div>`,{hud:false,mu:"map",cls:"bgt"})}
DO.title=()=>title();
DO.cont=()=>{const s=hasSave();if(!s)return title();G=s;resume()};
function resume(){if(G.rew)return rewardUI();if(G.at=="node"){G.row=G.row;const n=G.mp[G.row][G.cur];reseed(`${G.act}-${G.row}-${G.cur}`);return openNode(n.t)}
 if(G.at=="final")return finalUI();if(G.at=="secret")return DO.mew();map()}
DO.new=()=>{const q=new URLSearchParams(location.search);if(ST[q.get("p")]&&!SEL.q){SEL.st=q.get("p");SEL.q=1}starterUI()};
function starterUI(){const k=SEL.st,s=ST[k],mx=META.asc[k]||0;SEL.asc=Math.min(SEL.asc,mx);const q=cleanSeed(new URLSearchParams(location.search).get("s"));
 show("start",`<h2>Escolha seu Pokémon</h2><div class="sts3">${Object.keys(ST).map(i=>`<button class="stc ${i==k?"on":""}" data-t="${ST[i].t}" data-a="pick:${i}"><div class="stm" data-max="110,84,1.7">${spr(i)}</div><b>${ST[i].n[0]}</b><span>${tIcon(ST[i].t)} ${ST[i].hp} HP</span>${META.wins[i]?`<em>${META.wins[i]}x campeão</em>`:""}</button>`).join("")}</div>
<div class="dlg"><p>${s.d}<br><b>${s.ab.n}:</b> ${hlKW(s.ab.d(s.ab.v[0]))}</p></div>
${mx?`<div class="ascr"><button class="btn g" data-a="asc:-1" ${SEL.asc?"":"disabled"}>−</button><div><b>Desafio ${SEL.asc}</b><span>${ASC[SEL.asc]}</span></div><button class="btn g" data-a="asc:1" ${SEL.asc<mx?"":"disabled"}>+</button></div>`:""}
<label class="seed">Semente <input id="seed" maxlength="16" placeholder="aleatória" value="${esc(q)}" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>
<div class="row"><button class="btn g" data-a="title">VOLTAR</button><button class="btn big" data-a="start">COMEÇAR</button></div>`,{hud:false,cls:"ctr"})}
DO.pick=k=>{const v=$("#seed").value;SEL.st=k;starterUI();$("#seed").value=v;cry(k)};
DO.asc=d=>{const v=$("#seed").value;SEL.asc+=+d;starterUI();$("#seed").value=v};
DO.start=()=>{const o={st:SEL.st,asc:SEL.asc,seed:cleanSeed($("#seed").value)||undefined};if(hasSave())return askNew(()=>go(o));go(o)};
const go=o=>{runNew(o);history.replaceState(null,"",location.pathname);introUI()};
let pend=null;const askNew=f=>{pend=f;modal(`<div class="mt">COMEÇAR DE NOVO?</div><div class="mtx">Você tem uma jornada salva. Começar outra apaga a atual.</div><button class="btn bad" data-a="yes">COMEÇAR OUTRA</button><button class="btn g" data-a="close">CANCELAR</button>`,"sm")};
DO.yes=()=>{DO.close();const f=pend;pend=null;f&&f()};
DO.daily=()=>{const d=today(),s=dailyStarter(d);const f=()=>go({st:s,asc:0,seed:"DIA-"+d,daily:d});modal(`<div class="mt">DESAFIO DIÁRIO</div><div class="mtx">Hoje todo mundo joga com <b>${ST[s].n[0]}</b> no mesmo mapa. Compare a pontuação com seus amigos!${META.daily[d]?`<br><br>Seu melhor de hoje: <b>${META.daily[d]}</b> pontos.`:""}${hasSave()?"<br><br>Isso apaga sua jornada salva.":""}</div><button class="btn" data-a="yes">JOGAR</button><button class="btn g" data-a="close">CANCELAR</button>`,"sm");pend=f};
function introUI(){const a=ACTS[G.act];show("intro",`<div class="scene">${G.act?"":eimg(TRI("oak-gen3"),"back","px")}<h2>Ato ${G.act+1}: ${a.n}</h2>${dlg(G.act?`${pName()} está mais forte do que nunca. O caminho agora é outro: ${a.n}. No fim dele espera ${TR[G.boss].trn}.`:`"Bem-vindo ao mundo dos Pokémon! ${ST[G.st].n[0]} escolheu você. Junte golpes, segure itens e chegue ao ginásio de ${TR[G.boss].trn}. Boa sorte!"`)}${menu([["Ver o mapa","map"]])}</div>`,{mu:"map",cls:"ctr"});}
DO.map=()=>map();

/* ---------- mapa ---------- */
const NTIP={fight:["Batalha selvagem","Não caminhe pela grama alta..."],elite:["Batalha difícil","Dinheiro, carta melhor e um item garantido."],center:["Centro Pokémon","Descanse ou melhore uma carta."],event:["O que vamos encontrar?","Qualquer coisa pode acontecer."],mart:["Poké Mart","Gaste seus Pokédollars aqui!"],chest:["Item escondido","Um item segurado grátis."]};
NODE.chest={u:PS+"items/ultra-ball.png",g:NODE.elite.g};cache.nchest=BALL;
const bossTip=()=>{const t=TR[G.boss];return[t.trn,G.boss=="blue"?`O Campeão usa ${E[RIVAL[G.st]].n}.`:`Tipo ${TN[t.ty]}. Vença para evoluir.`]};
function mapSVG(inter){
 const port=VP.m=="port",N=ROWS,W=port?400:900,H=port?640:400,av=reach(),nr=G.row+1;
 const P=(r,x)=>port?[50+x/100*(W-100),H-46-r*(H-96)/(N-1)]:[58+r*(W-116)/(N-1),46+x/100*(H-92)];
 const pos=(r,n)=>P(r,n.x),line=(a,b,c)=>`<path class="pth ${c}" d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}"/>`,R=port?21:24;
 let v="",sd=n=>{const x=Math.sin((n+G.act*31)*127.1)*43758.5453;return x-Math.floor(x)};
 for(let r=0;r<N-1;r++)for(const y of[17,50,83]){const[x0,y0]=P(r+.5,y),x=x0+sd(r*3+y)*14-7,k=sd(r+y*7);if(sd(r*9+y)<.35)continue;
  v+=k<.4?`<g transform="translate(${x} ${y0})"><path d="M-11 8L0-9 11 8z" fill="#a09068" stroke="#6a5a38" stroke-width="2"/></g>`:k<.78?`<g transform="translate(${x} ${y0})"><circle r="7" fill="#7aa860" stroke="#3a5a30" stroke-width="2"/><rect x="-2" y="6" width="4" height="5" fill="#6a4a22"/></g>`:`<g transform="translate(${x} ${y0})"><ellipse rx="12" ry="5" fill="#7ab8d8" stroke="#3a6a8a" stroke-width="2"/></g>`}
 v=`<g opacity=".55">${v}</g>`;
 const cur=G.row<0?(port?[W/2,H-14]:[18,H/2]):pos(G.row,G.mp[G.row][G.cur]);
 G.mp.forEach((row,r)=>r<N-1&&row.forEach((n,i)=>n.o.forEach(j=>v+=line(pos(r,n),pos(r+1,G.mp[r+1][j]),r==G.row&&i==G.cur?"on":r<G.row?"old":""))));
 if(G.row<0)av.forEach(i=>v+=line(cur,pos(0,G.mp[0][i]),"on"));
 G.mp.forEach((row,r)=>row.forEach((n,i)=>{const a=r==nr&&av.includes(i),c=r==G.row&&i==G.cur,[x,y]=pos(r,n),bs=n.t=="boss",rr=bs?R+8:R,[tt,td]=bs?bossTip():NTIP[n.t];
  const ic=bs&&TR[G.boss].tr?`<image x="${x-rr+3}" y="${y-rr+1}" width="${rr*2-6}" height="${rr*2-6}" href="${TR[G.boss].tr}" style="image-rendering:pixelated"/>`:nodeSVG(n.t,x-rr*.68,y-rr*.68,rr*1.36);
  v+=`<g class="nd${a?" av":""}${c?" cur":""}${r<nr&&!c?" past":""}${!a&&!c&&r>=nr?" far":""}" ${a&&inter?`data-a="enter:${i}" role="button" tabindex="0" aria-label="${tt}"`:""} data-tip="<b>${tt}</b><br>${td}"><circle class="hitc" cx="${x}" cy="${y}" r="${rr+9}"/><circle class="nc" cx="${x}" cy="${y}" r="${rr}"/>${ic}</g>`}));
 v+=`<g transform="translate(${cur[0]} ${cur[1]-(G.row<0?20:R+22)})" pointer-events="none"><g class="bob"><image href="${BALL}" x="-14" y="-14" width="28" height="28"/><path d="M-6 15h12l-6 7z" fill="#e03030" stroke="#222" stroke-width="2"/></g></g>`;
 return`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">${v}</svg>`}
const LEG=()=>`<div class="legend">${["fight","elite","event","mart","center","chest"].map(t=>`<span><img alt="" src="${nsrc(NODE[t].u)}" onerror="this.onerror=null;this.src='${nfb(t)}'">${{fight:"Batalha",elite:"Difícil",event:"Evento",mart:"Loja",center:"Descanso",chest:"Item"}[t]}</span>`).join("")}</div>`;
const mapBox=inter=>`<div class="gbaframe"><div class="ftitle"><span>${ACTS[G.act].n}</span><span>ANDAR ${Math.max(1,floorNo())}/30</span></div><div class="mapbg">${mapSVG(inter)}</div>${LEG()}</div>`;
function map(){G.rew=null;save("map");show("map",mapBox(true),{re:map2,mu:"map",cls:"mapv"})}
const map2=()=>{SCR.innerHTML=mapBox(true)};
DO.mapv=()=>{if(UI.name=="map")return;modal(`${mapBox(false)}${BTX}`,"wide")};
DO.enter=i=>{if(UI.name!="map"||UI.busy)return;const t=enterNode(+i);A.classList.add("wipe");UI.busy=true;setTimeout(()=>{UI.busy=false;openNode(t);setTimeout(()=>A.classList.remove("wipe"),260)},260)};
function openNode(t){if(t=="fight"||t=="elite"||t=="boss"){if(t=="boss")return bossIntro();startNodeBattle(t);return battleUI()}
 ({center,event:eventUI,mart,chest})[t]()}
function bossIntro(){const t=TR[G.boss];show("boss",`<div class="scene">${eimg(t.tr,"back","px")}${dlg(`<b>${t.trn}:</b> ${t.q}`)}${menu([["Lutar!","bossgo"],["Ver meu deck","deck"]])}</div>`,{mu:t.mu,cls:"ctr"})}
DO.bossgo=()=>{startNodeBattle("boss");battleUI()};

/* ---------- recompensas ---------- */
function afterBattle(r){if(r=="lose")return endScreen(finish(B.k=="secret",B.trk?TR[B.trk].trn:foeNames()));
 if(B.k=="secret"){G.mewtwo=1;ach("mewtwo");G.stats.bosses++;B=null;return endScreen(finish(true))}
 const bo=B.k=="boss"?G.boss:null;battleWon();sfx("win");if(bo&&TR[bo].w)return bossWin(bo);rewardUI()}
function bossWin(b){const t=TR[b];show("bwin",`<div class="scene">${eimg(t.tr,"back","px")}${dlg(`<b>${t.trn}:</b> ${t.w}`)}${t.bd?`<div class="got">${relImg(t.bd,"itm xl")}<b>${REL[t.bd].n}</b><span>${hlKW(REL[t.bd].d)}</span></div>`:""}${menu([["Continuar","rew"]])}</div>`,{mu:"map",cls:"ctr"})}
DO.rew=()=>rewardUI();
function rewardUI(){const w=G.rew;if(!w)return map();if(w.k=="boss"&&G.act==2){G.rew=null;save("final");return finalUI()}
 show("reward",`<h2>${w.flee?"Você fugiu!":"Vitória!"}</h2><div class="loot">${w.gold?`<div class="lo">${coin()}<b>+${w.gold} ₽</b></div>`:""}${w.rel?`<div class="lo" data-tip="${REL[w.rel].d}">${relImg(w.rel)}<b>${REL[w.rel].n}</b><span>${REL[w.rel].d}</span></div>`:""}${w.pot?`<button class="lo bt" data-a="takepot">${itm(POT[w.pot].i)}<b>${POT[w.pot].n}</b><span>${G.potions.includes(null)?"Toque para guardar":"Cinto cheio: use ou jogue fora um item"}</span></button>`:""}${w.notes.map(n=>`<div class="lo nt">${n}</div>`).join("")}</div>
${w.boss&&w.boss.length?`<p>Escolha um item raro:</p><div class="relc">${w.boss.map(r=>`<button class="prod" data-a="brel:${r}"><div class="pic">${relImg(r)}</div><b>${REL[r].n}</b><span>${REL[r].d}</span></button>`).join("")}</div>`
:w.cards.length?`<p>Escolha uma carta para o deck:</p><div class="hand">${w.cards.map((c,i)=>card(c,{a:"take:"+i})).join("")}</div>`:""}
<div class="row"><button class="btn g" data-a="skip">${w.boss&&w.boss.length?"NÃO QUERO ITEM":w.cards.length?"PULAR CARTA":"CONTINUAR"}</button></div>`,{mu:"map",cls:"ctr"})}
DO.takepot=()=>{const w=G.rew;if(gainPot(w.pot)){w.pot=null;save();sfx("coin");rewardUI()}else toast("Cinto cheio! Toque num item do cinto.")};
DO.take=i=>{const w=G.rew;gainCard(w.cards[+i]);w.cards=[];if(w.k=="boss")return doEvolve();map()};
DO.brel=r=>{gainRel(r);G.rew.boss=null;save();sfx("coin");rewardUI()};
DO.skip=()=>{const w=G.rew;if(w.boss&&w.boss.length){w.boss=null;save();return rewardUI()}if(w.k=="boss")return doEvolve();map()};
function doEvolve(){const a=ST[G.st].ids[G.stage],b=ST[G.st].ids[Math.min(2,G.stage+1)],na=pName(),v0=abV(),m0=G.max;evolve();
 show("evo",`<div class="scene"><div class="evo" data-max="190,170,2"><div class="ea">${spr(a)}</div><div class="eb">${spr(b)}</div></div>${dlg(`<span id="evt">O quê? ${na} está evoluindo!</span>`)}<div id="evm"></div></div>`,{hud:false,cls:"ctr evob"});music(null);sfx("evo");
 setTimeout(()=>{if(UI.name!="evo")return;cry(b);sfx("win");$("#evt").innerHTML=`Parabéns! ${na} evoluiu para <b>${pName()}</b>!<br>HP máximo ${m0} → ${G.max}. ${ST[G.st].ab.n} subiu de ${v0} para ${abV()}.${G.stage==2?" Agora são 4 de energia por turno!":""}`;$("#evm").innerHTML=menu([["Continuar","intro"]])},3600)}
DO.intro=()=>introUI();

/* ---------- centro pokémon ---------- */
function center(){const h=restHp();show("center",`<div class="scene">${eimg(NURSE,"back","px")}${dlg(`Bem-vindo ao Centro Pokémon! Deseja descansar seu ${pName()} ou treinar um golpe?`)}${menu([[`Descansar (+${Math.min(h,G.max-G.hp)} HP)`,"rest"],["Treinar (melhorar 1 carta)","train",!G.deck.some(canUp)],["Ver meu deck","deck"]])}</div>`,{mu:"map",cls:"ctr"})}
DO.rest=()=>{sfx("heal");const v=healG0(restHp());show("center",`<div class="scene">${eimg(NURSE,"back","px")}${dlg(`Seu ${pName()} recuperou ${v} HP! Esperamos vê-lo novamente!`)}${menu([["Continuar","map"]])}</div>`,{cls:"ctr"})};
DO.train=()=>chooseCard("Treinar: qual carta melhorar?",canUp,c=>{c.up=true;sfx("buff");map()},{up:1,back:center});
let CH=null;
/* escolha de carta do deck, com prévia da versão melhorada */
function chooseCard(t,f,cb,o={}){const L=G.deck.map((c,i)=>({c,i})).filter(x=>f(x.c));if(!L.length)return cb(null);CH={cb,o,t,f};
 show("choose",`<h2>${t}</h2>${grid(L.map(x=>({c:o.up?{...x.c,up:true}:x.c,i:x.i})),"chosen",{f:x=>o.up?{extra:`<div class="upg">${C[x.c.id].n} → ${C[x.c.id].n}+</div>`}:{}})}<div class="row">${o.back?'<button class="btn g" data-a="chback">VOLTAR</button>':""}</div>`,{cls:"ctr"})}
DO.chosen=i=>{const c=CH,k=G.deck[+i];CH=null;c.cb(k)};DO.chback=()=>{const b=CH.o.back;CH=null;b()};

/* ---------- poké mart ---------- */
let M=null;
function mart(){M=shopMake();martUI()}
function martUI(msg){
 const pr=(p,a,off,sale)=>`<button class="buy ${sale?"sale":""}" ${G.gold<p||off?"disabled":""} data-a="${a}">${coin()}${off?"—":p}</button>`,prod=(ic,n,d,b)=>`<div class="prod"><div class="pic">${ic}</div><b>${n}</b><span>${d}</span>${b}</div>`;
 const top=UI.name=="mart"?SCR.scrollTop:0;
 show("mart",`<div class="clerk">${eimg(CLERK,"back","px")}${dlg(msg||"Bem-vindo ao Poké Mart! Confira nossas ofertas de hoje.")}</div>
<div class="shelf">${M.cards.map((x,i)=>`<div class="prod cardp ${x.sold?"sold":""}">${card(x,{cls:"static"})}${pr(x.p,"buyc:"+i,x.sold,x.sale)}</div>`).join("")}</div>
<div class="shelf">${M.rels.map((x,i)=>prod(relImg(x.r),REL[x.r].n,REL[x.r].d,pr(x.p,"buyr:"+i,x.sold))).join("")}${M.pots.map((x,i)=>prod(itm(POT[x.k].i),POT[x.k].n,POT[x.k].d,pr(x.p,"buyp:"+i,x.sold))).join("")}${prod(`<svg viewBox="0 0 24 24" width="40" height="40"><rect x="5" y="3" width="14" height="18" rx="1.5" fill="#f0e2b0" stroke="#222" stroke-width="1.8"/><path d="M8 12h8" stroke="#c02020" stroke-width="3"/></svg>`,"Remover carta","Tira 1 carta do seu deck.",pr(rmPrice(),"rmc",!M.rm||G.deck.length<=5))}</div>
<div class="row stick"><button class="btn" data-a="map">SAIR DA LOJA</button></div>`,{mu:"map",cls:"martv"});SCR.scrollTop=top}
DO.buyc=i=>{const x=M.cards[+i];if(x.sold||G.gold<x.p)return;G.gold-=x.p;x.sold=1;gainCard(x);sfx("coin");martUI(`${C[x.id].n} agora é sua!`)};
DO.buyr=i=>{const x=M.rels[+i];if(x.sold||G.gold<x.p)return;G.gold-=x.p;x.sold=1;gainRel(x.r);sfx("coin");martUI(`${REL[x.r].n}: ótima escolha!`)};
DO.buyp=i=>{const x=M.pots[+i];if(x.sold||G.gold<x.p)return;if(!gainPot(x.k))return martUI("Seu cinto está cheio! Só cabem 3 itens.");G.gold-=x.p;x.sold=1;sfx("coin");martUI("Guardado no cinto!")};
DO.rmc=()=>chooseCard("Qual carta remover?",()=>true,c=>{G.gold-=rmPrice();G.rm++;G.deck.splice(G.deck.indexOf(c),1);M.rm=false;martUI(`${nm(c)} saiu do seu deck.`)},{back:()=>martUI()});

/* ---------- item escondido ---------- */
function chest(){const r=rollRel(.25);if(!r){G.gold+=60;return show("chest",`<div class="scene">${eimg(nsrc(NODE.chest.u),"","px")}${dlg("Uma Ultra Ball vazia, com 60 ₽ dentro!")}${menu([["Continuar","map"]])}</div>`,{cls:"ctr"})}
 gainRel(r);sfx("win");show("chest",`<div class="scene"><div class="got pop">${relImg(r,"itm xl")}<b>${REL[r].n}</b><span>${hlKW(REL[r].d)}</span></div>${dlg(`Você encontrou <b>${REL[r].n}</b>!`)}${menu([["Continuar","map"]])}</div>`,{mu:"map",cls:"ctr"})}

/* ---------- eventos ---------- */
let CE=null;
const evScene=b=>show("event",`<div class="evt">${eimg(CE.u,CE.fb,CE.px?"px":"")}${b}</div>`,{mu:"event",cls:"ctr"});
function eventUI(){CE=evPickOne();evScene(dlg(CE.x)+menu(CE.o.map((o,i)=>[o.l,"ev:"+i,o.can&&!o.can()])))}
DO.ev=i=>{const o=CE.o[+i];if(o.can&&!o.can())return;const r=o.f();CE.r=r;if(r.rel)gainRel(r.rel);
 if(r.trap){sfx("hit");cry("voltorb");return show("event",`<div class="evt"><div class="boomwrap">${eimg(sprU("voltorb"),"","px")}${BOOM}</div>${dlg("Era uma armadilha! Um Voltorb selvagem usou Explosion!")}${menu([["Continuar","evtrap"]])}</div>`,{mu:"event",cls:"ctr"})}
 if(r.rel||r.card)sfx("buff");
 evScene(dlg(r.m)+(r.card?`<div class="evcard">${card(r.card,{cls:"static"})}</div>`:"")+(r.rel?`<div class="got">${relImg(r.rel,"itm xl")}<b>${REL[r.rel].n}</b><span>${hlKW(REL[r.rel].d)}</span></div>`:"")+menu([[r.fight?"Lutar!":"Continuar","evgo"]]))};
DO.evtrap=()=>{const d=evLose(12),c=evCard();evScene(dlg(`Você sofreu ${d} de dano, mas conseguiu pegar o TM e escapar!`)+`<div class="evcard">${card(c,{cls:"static"})}</div>`+menu([["Continuar","map"]]))};
DO.evgo=()=>{const r=CE.r;if(r.fight){G.evRel=1;battleStart(r.fight[0],r.fight[1]);return battleUI()}
 if(r.up){let n=r.up;const f=()=>n-->0&&G.deck.some(canUp)?chooseCard("Escolha uma carta para melhorar",canUp,c=>{if(c){c.up=true;sfx("buff")}f()},{up:1}):map();return f()}
 if(r.rm)return chooseCard("Qual carta deixar?",()=>true,c=>{if(c)G.deck.splice(G.deck.indexOf(c),1);map()});
 if(r.dup)return chooseCard("Qual carta duplicar?",c=>C[c.id].k!="x",c=>{if(c)gainCard(c);sfx("buff");map()});
 map()};

/* ---------- fim ---------- */
function finalUI(){show("final",`<div class="scene"><div class="stm" data-max="170,130,2">${spr(pSpr())}</div>${dlg(`<b>Você é o novo Campeão da Liga Pokémon!</b><br>Enquanto a torcida grita, um tremor vem do norte. Na Caverna Cerulean, algo muito forte acordou...`)}${menu([["Encerrar a jornada como Campeão","fend"],[`Enfrentar o que está na caverna (cura metade do HP)`,"mew"]])}</div>`,{mu:"champ",cls:"ctr"})}
DO.fend=()=>endScreen(finish(true));
DO.mew=()=>{if(G.at!="secret"){healG0(Math.ceil(G.max*.5));save("secret")}reseed("mewtwo");startNodeBattle("secret");battleUI()};
let LAST=null;
function endScreen(r){LAST=r;B=null;const g=G;G=null;/* quem cai para o Mewtwo já era Campeão */
 const w=r.win,s=r.s,mn=Math.max(1,Math.round((r.when-g.t0)/60000));if(w)sfx("win");else sfx("lose");
 show("end",`<div class="scene end">${w?`<div class="stm" data-max="170,120,2">${spr(ST[r.st].ids[r.stage])}</div><h2>${r.mew?"LENDA! Mewtwo foi derrotado":"CAMPEÃO DA LIGA!"}</h2>${r.by?"<p>Mewtwo foi forte demais desta vez, mas o título é seu.</p>":""}`:`<div class="stm faint" data-max="150,100,1.6">${spr(ST[r.st].ids[r.stage])}</div><h2>${ST[r.st].n[r.stage]} desmaiou...</h2>${r.by!="desistiu"?`<p>Derrotado por ${r.by} no andar ${r.floor}.</p>`:""}`}
<div class="score"><b>${r.score}</b><span>pontos${r.rec?" · NOVO RECORDE!":""}</span></div>
<div class="stg"><span>Andar <b>${r.floor}/30</b></span><span>Derrotados <b>${s.kills}</b></span><span>Batalhas difíceis <b>${s.elites}</b></span><span>Chefes <b>${s.bosses}</b></span><span>Maior golpe <b>${s.big}</b></span><span>Cartas usadas <b>${s.cards}</b></span>${r.asc?`<span>Desafio <b>${r.asc}</b></span>`:""}<span>Semente <b>${esc(r.seed)}</b></span></div>
${r.unlock?`<p class="unl">Desafio ${r.unlock} liberado com ${ST[r.st].n[0]}!</p>`:""}
<div class="row"><button class="btn big" data-a="share">DESAFIAR UM AMIGO</button><button class="btn g" data-a="ldeck">VER DECK</button><button class="btn g" data-a="title">MENU</button><button class="btn g" data-a="new">JOGAR DE NOVO</button></div></div>`,{hud:false,mu:"map",cls:"ctr"})}
DO.ldeck=()=>modal(`<div class="mt">DECK FINAL · ${LAST.cards.length} CARTAS</div><div class="rl wrap">${LAST.rel.map(r=>`<span class="rel" data-tip="<b>${REL[r].n}</b><br>${REL[r].d}">${relImg(r)}</span>`).join("")}</div>${grid(sortDeck(LAST.cards))}${BTX}`);
DO.share=async()=>{const r=LAST,n=ST[r.st].n[r.stage],u=location.origin+location.pathname+(r.daily?"":`?s=${r.seed}&p=${r.st}`);
 const t=`${r.win?(r.mew?`Derrotei o Mewtwo com ${n}`:`Virei Campeão com ${n}`):`Cheguei ao andar ${r.floor}/30 com ${n}`} no Poké Spire! ${r.score} pontos${r.asc?` no Desafio ${r.asc}`:""}. ${r.daily?"Foi no desafio diário.":"Joga a mesma jornada e tenta passar:"}`;
 if(navigator.share){try{return await navigator.share({title:"Poké Spire",text:t,url:u})}catch(e){if(e.name=="AbortError")return}}
 try{await navigator.clipboard.writeText(t+" "+u);toast("Copiado! Cole na conversa.")}catch(e){modal(`<div class="mt">COPIE E MANDE</div><div class="mtx sel">${esc(t+" "+u)}</div>${BTX}`,"sm")}};

/* ---------- coleção ---------- */
let CT="fire";
DO.coll=t=>{if(typeof t=="string")CT=t;const tabs=[["fire","Fogo"],["water","Água"],["grass","Planta"],["any","Neutras"],["rel","Itens"],["dex","Pokédex"],["ach","Conquistas"],["hist","Jornadas"]];let h="";
 if(CT=="rel")h=`<div class="shelf">${Object.keys(REL).map(r=>`<div class="prod ${META.rels[r]?"":"unk"}"><div class="pic">${relImg(r)}</div><b>${META.rels[r]?REL[r].n:"???"}</b><span>${META.rels[r]?REL[r].d:"Ainda não encontrado"}</span></div>`).join("")}</div>`;
 else if(CT=="dex"){const L=Object.keys(E);h=`<p>${L.filter(k=>META.dex[k]&&META.dex[k][1]).length} de ${L.length} derrotados</p><div class="dexg">${L.map(k=>{const d=META.dex[k];return`<div class="dx ${d?"":"unk"}"><div data-max="70,54,1">${spr(k)}</div><b>${d?E[k].n:"???"}</b><span>${d?E[k].ty.map(tIcon).join(""):""}</span><em>${d?d[1]+"x":""}</em></div>`}).join("")}</div>`}
 else if(CT=="ach")h=`<p>${Object.keys(META.ach).length} de ${Object.keys(ACH).length}</p><div class="achg">${Object.keys(ACH).map(k=>`<div class="ac ${META.ach[k]?"on":""}"><b>${ACH[k][0]}</b><span>${ACH[k][1]}</span></div>`).join("")}</div>`;
 else if(CT=="hist")h=`<p>${META.runs} jornadas · ${Object.values(META.wins).reduce((a,b)=>a+b,0)} vezes campeão</p><div class="achg">${META.hist.map(r=>`<div class="ac ${r.win?"on":""}"><b>${ST[r.st].n[r.stage]} · ${r.score} pts</b><span>${r.win?(r.mew?"Venceu o Mewtwo":"Campeão"):`Andar ${r.floor}`}${r.asc?` · Desafio ${r.asc}`:""} · ${esc(r.seed)}</span></div>`).join("")||"<p>Nenhuma ainda.</p>"}</div>`;
 else h=`<div class="mg">${Object.keys(C).filter(i=>C[i].k==CT).map(i=>card({id:i},{cls:META.cards[i]||C[i].s?"static":"static unk"})).join("")}</div>`;
 show("coll",`<div class="tabs">${tabs.map(([k,l])=>`<button class="${k==CT?"on":""}" data-a="coll:${k}">${l}</button>`).join("")}</div>${h}<div class="row stick"><button class="btn" data-a="title">VOLTAR</button></div>`,{hud:false,cls:"martv"})};

function boot(){const u=new URLSearchParams(location.search);for(const k in E)DEXN[k]=1;title();if(ST[u.get("p")])SEL.st=u.get("p")}
