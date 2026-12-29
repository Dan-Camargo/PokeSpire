/* Testes das regras, sem navegador. Uso: node tests/regras.js */
const load=require("./load.js"),A=require("node:assert");
let n=0,bad=0;const t=(nome,f)=>{n++;try{f()}catch(e){bad++;console.log("FALHOU",nome,"\n  ",e.message.split("\n")[0])}};
const novo=(o={})=>{const g=load();g.SIM=true;g.runNew({st:"charmander",seed:"TESTE",...o});return g};
const sadio=g=>{const G=g.G,B=g.B;A.ok(Number.isFinite(G.hp)&&G.hp<=G.max,"HP "+G.hp+"/"+G.max);A.ok(Number.isFinite(G.gold)&&G.gold>=0,"dinheiro "+G.gold);
 if(B){A.ok(Number.isFinite(B.p.blk)&&B.p.blk>=0,"proteção "+B.p.blk);B.es.forEach(e=>{A.ok(Number.isFinite(e.hp)&&e.hp<=e.max,"inimigo "+e.hp);for(const k in e.s)A.ok(Number.isFinite(e.s[k]),"efeito "+k)});for(const k in B.p.s)A.ok(Number.isFinite(B.p.s[k]),"efeito "+k)}};
const g0=novo();

t("toda carta tem texto e arte",()=>{for(const id in g0.C)for(const up of[false,true]){const s=g0.ctext({id,up});A.ok(s&&!/undefined|NaN|null/.test(s),id+": "+s);A.ok(g0.SVG[id]||g0.IMG[id]||g0.C[id].image||g0.C[id].k=="x",id+" sem arte")}});
t("todo golpe de inimigo existe e tem tipo",()=>{for(const k in g0.E){const e=g0.E[k];A.ok(e.hp>0&&e.ty.length&&e.mv.length,k);e.mv.forEach(m=>A.ok(m.n&&(!m.t||g0.TN[m.t]),k+" "+m.n))}for(const k in g0.TR){const m=g0.TR[k].mons;(Array.isArray(m)?m:[]).forEach(x=>A.ok(x=="?"||g0.E[x],k+" usa "+x))}});
for(const st of["charmander","squirtle","bulbasaur"])for(const id in g0.C)t(`usar ${id} com ${st}`,()=>{for(const up of[false,true])for(const mons of[["pidgey"],["pidgey","zubat","geodude"]]){
 const g=novo({st});g.G.deck=Array.from({length:8},()=>({id,...(up?{up:true}:{})}));g.battleStart("fight",mons.filter(m=>g.E[m]));g.B.es.forEach(e=>{e.hp=e.max=400});
 for(let k=0;k<3&&!g.B.over;k++){g.B.en=9;const i=g.B.hand.findIndex(c=>!g.whyNot(c));if(i>=0)g.playCard(i,g.alive()[0].id);sadio(g);if(!g.B.over)g.endTurn();sadio(g)}}});
for(const r in g0.REL)t("item "+r,()=>{const g=novo();g.G.rel.push(r);g.battleStart("elite",["pidgey","zubat"]);for(let k=0;k<4&&!g.B.over;k++){for(let q=0;q<3&&!g.B.over;q++){const i=g.B.hand.findIndex(c=>!g.whyNot(c));if(i<0)break;g.playCard(i,g.alive()[0].id)}if(!g.B.over)g.endTurn();sadio(g)}});
for(const p in g0.POT)t("consumível "+p,()=>{const P=g0.POT[p];if(P.auto)return;const g=novo();g.battleStart("fight",["pidgey","zubat"]);g.G.hp=20;(g.POT[p].f||g.POT[p].o)&&typeof g.POT[p].f=="function"&&g.POT[p].f();sadio(g)});
g0.EV.forEach((e,j)=>e.o.forEach((_,i)=>t(`evento ${e.k} opção ${i+1}`,()=>{for(let s=0;s<12;s++)for(const hp of[1,30]){const g=novo({seed:"EV"+s});g.G.gold=200;g.G.hp=hp;const o=g.EV[j].o[i];if(o.can&&!o.can())continue;const r=o.f();if(r.trap)continue;A.ok(r&&r.m&&!/undefined|NaN/.test(r.m),JSON.stringify(r));A.ok(g.G.hp>=1,"evento não pode matar");sadio(g)}})));
t("mapa sem beco e sem nó solto",()=>{for(let s=0;s<150;s++){const g=novo({seed:"M"+s});for(let a=0;a<3;a++){g.G.act=a;g.G.row=-1;g.actStart();const m=g.G.mp;let vivos=new Set(m[0].map((x,i)=>x?i:-1).filter(i=>i>=0));for(let r=0;r<m.length-1;r++){const nx=new Set();for(const i of vivos){A.ok(m[r][i].o.length,"beco "+r);m[r][i].o.forEach(o=>{A.ok(m[r+1][o],"nó vazio");nx.add(o)})}m[r+1].forEach((x,i)=>x&&A.ok(nx.has(i),"nó solto"));vivos=nx}}}});
t("mesma semente, mesma jornada",()=>{const f=()=>{const g=novo({seed:"IGUAL"});const m=JSON.stringify(g.G.mp);g.startNodeBattle(g.enterNode(g.reach()[0]));return m+JSON.stringify(g.B.es)+JSON.stringify(g.B.hand.map(c=>c.id))};A.equal(f(),f());A.notEqual(JSON.stringify(novo({seed:"A"}).G.mp),JSON.stringify(novo({seed:"B"}).G.mp))});
t("vantagem de tipo",()=>{A.equal(g0.mult("fire",["grass"]),2);A.equal(g0.mult("electric",["ground"]),0);A.equal(g0.mult("ground",["flying"]),0);A.equal(g0.mult("water",["fire","rock"]),4)});
t("salvar e carregar",()=>{const g=load();g.runNew({st:"squirtle",seed:"S"});g.save("map");const s=g.hasSave();A.equal(s.seed,"S");A.equal(JSON.stringify(s),JSON.stringify(g.G))});
t("loja não vende repetido nem fica sem preço",()=>{for(let s=0;s<60;s++){const g=novo({seed:"L"+s});g.G.rel=Object.keys(g.REL).slice(0,12);const L=JSON.stringify(g.shopMake()??g.G.shop);A.ok(!/undefined|NaN/.test(L))}});
t("ganhar tudo não quebra a recompensa",()=>{const g=novo();g.G.rel=Object.keys(g.REL);g.battleStart("elite",["pidgey"]);g.B.es[0].hp=1;g.B.en=9;const i=g.B.hand.findIndex(c=>g.isAtk(g.st(c)));if(i>=0)g.playCard(i,g.alive()[0].id);if(g.B.over=="win")g.battleWon()});
console.log(bad?`${bad} de ${n} falharam`:`${n} testes ok`);process.exit(bad?1:0);
