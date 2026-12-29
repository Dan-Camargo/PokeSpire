"use strict";
/* Utilidades, sorteio com semente e tabela de tipos */
let G=null,B=null;
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0};
/* Todo sorteio que muda a partida passa por aqui. O estado fica em G.rs, então a mesma semente gera a mesma jornada. */
function rnd(){let t=G.rs=(G.rs+0x6D2B79F5)|0;t=Math.imul(t^t>>>15,1|t);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const reseed=tag=>{G.rs=hash(G.seed+"|"+tag)|0};
const ri=n=>rnd()*n|0;
const pick=a=>a[ri(a.length)];
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const plural=(n,a,b)=>n==1?a:b;

const COL={grass:"#78c850",electric:"#f8d030",normal:"#a8a77a",fire:"#ee8130",water:"#6390f0",flying:"#a98ff3",poison:"#a33ea1",rock:"#b6a136",ground:"#c9a53c",bug:"#a6b91a",dragon:"#6f35fc",psychic:"#f95587",ice:"#7fd0d0",fighting:"#c22e28",ghost:"#735797"};
const TN={normal:"Normal",fire:"Fogo",water:"Água",grass:"Planta",electric:"Elétrico",dragon:"Dragão",flying:"Voador",poison:"Veneno",rock:"Pedra",ground:"Terra",bug:"Inseto",psychic:"Psíquico",ice:"Gelo",fighting:"Lutador",ghost:"Fantasma"};
const TNUM={normal:1,fighting:2,flying:3,poison:4,ground:5,rock:6,bug:7,ghost:8,fire:10,water:11,grass:12,electric:13,psychic:14,ice:15,dragon:16};
/* quem ataca -> quem defende */
const TC={
normal:{rock:.5,ghost:0},
fire:{fire:.5,water:.5,rock:.5,dragon:.5,bug:2,grass:2,ice:2},
water:{water:.5,grass:.5,dragon:.5,fire:2,rock:2,ground:2},
grass:{fire:.5,grass:.5,poison:.5,flying:.5,bug:.5,dragon:.5,water:2,rock:2,ground:2},
electric:{electric:.5,grass:.5,dragon:.5,ground:0,water:2,flying:2},
ice:{fire:.5,water:.5,ice:.5,grass:2,ground:2,flying:2,dragon:2},
fighting:{poison:.5,flying:.5,psychic:.5,bug:.5,ghost:0,normal:2,rock:2,ice:2},
poison:{poison:.5,rock:.5,ground:.5,ghost:.5,grass:2},
ground:{grass:.5,bug:.5,flying:0,fire:2,poison:2,rock:2,electric:2},
flying:{electric:.5,rock:.5,bug:2,grass:2,fighting:2},
psychic:{psychic:.5,poison:2,fighting:2},
bug:{fire:.5,flying:.5,poison:.5,fighting:.5,ghost:.5,grass:2,psychic:2},
rock:{ground:.5,fighting:.5,fire:2,flying:2,bug:2,ice:2},
ghost:{normal:0,ghost:2,psychic:2},
dragon:{dragon:2}};
const mult=(t,ds)=>ds.reduce((m,d)=>m*((TC[t]||{})[d]??1),1);
/* Inimigos com vantagem causam 50% a mais (e não o dobro): com um Pokémon só, o dobro decidia a partida sozinho. */
const multP=(t,ds)=>{const x=mult(t,ds);return x>1?1.5:x==1||x==0?x:.67};

/* Efeitos: nome, texto e se é ruim para quem carrega */
const KW={
blk:{n:"Proteção",d:"Bloqueia dano. Some no início do próximo turno."},
str:{n:"Força",d:"Cada golpe causa +1 de dano por ponto."},
dex:{n:"Guarda",d:"Cartas que dão Proteção dão +1 por ponto."},
wk:{n:"Fraqueza",d:"Causa 25% a menos de dano. Cai 1 por turno.",bad:1},
vu:{n:"Vulnerabilidade",d:"Recebe 25% a mais de dano. Cai 1 por turno.",bad:1},
bu:{n:"Queimadura",d:"Perde esse tanto de HP por turno. Cai 1 por turno. Tipo Fogo é imune.",bad:1},
pz:{n:"Veneno",d:"Perde esse tanto de HP por turno. Cai 1 por turno. Tipo Veneno é imune.",bad:1},
ls:{n:"Semente",d:"Perde esse tanto de HP por turno, e quem plantou cura o mesmo. Cai 1 por turno. Tipo Planta é imune.",bad:1},
sl:{n:"Sono",d:"Inimigo dormindo perde a ação. Se for você, não pode usar ataques.",bad:1},
sq:{n:"Espremer",d:"Causa dano no início do turno. Cai 1 por turno.",bad:1},
par:{n:"Paralisia",d:"Começa o próximo turno com menos energia.",bad:1},
th:{n:"Espinhos",d:"Quem te atacar perde esse tanto de HP por golpe."},
mt:{n:"Metalizar",d:"Ganha esse tanto de Proteção todo turno."},
rg:{n:"Regeneração",d:"Cura esse tanto de HP no fim do turno. Cai 1 por turno."},
barr:{n:"Barreira",d:"Sua Proteção não some entre os turnos."},
focus:{n:"Foco",d:"O próximo ataque causa o dobro de dano."},
awake:{n:"Desperto",d:"Acabou de acordar: não pode dormir de novo por enquanto."},
pStr:{n:"Dança do Dragão",d:"Ganha esse tanto de Força no início de cada turno."},
pDraw:{n:"Mente Calma",d:"Compra essa quantidade de cartas a mais por turno."},
pEn:{n:"Clorofila",d:"Ganha esse tanto de energia a mais por turno."},
pPois:{n:"Espinhos Tóxicos",d:"No início do turno, aplica esse tanto de Veneno em todos os inimigos."},
pBurn:{n:"Seca",d:"Suas Queimaduras aplicam esse tanto a mais."},
fBody:{n:"Corpo em Chamas",d:"Quem te atacar recebe esse tanto de Queimadura."},
solar:{n:"Raio Solar",d:"No início do próximo turno, causa esse dano a todos os inimigos."},
rage:{n:"Fúria",d:"Ganha esse tanto de Força cada vez que perde HP para um golpe."},
hide:{n:"Escondido",d:"O próximo golpe recebido causa metade do dano."}};
const KWX={Esgota:"Depois de usada, sai do baralho até o fim da batalha.",Poder:"Efeito que dura a batalha inteira. A carta sai do baralho até o fim dela.",Inata:"Sempre vem na mão inicial.",Retida:"Não é descartada no fim do turno.",Efêmera:"Se estiver na mão no fim do turno, some.",Confusão:"Carta inútil que ocupa espaço na mão. Some no fim do turno."};
const KWN={};for(const k in KW)KWN[KW[k].n]=KW[k].d;Object.assign(KWN,KWX);
const kwTip=n=>`<b>${n}</b><br>${KWN[n]}`;
const KWRE=new RegExp("(Vulnerabilidade|Fraqueza|Queimadura|Proteção|Sono|Veneno|Metalizar|Espremer|Força|Guarda|Semente|Paralisia|Espinhos|Regeneração|Esgota|Poder|Inata|Retida|Efêmera|Confusão)(?![a-zà-ú])","g");
const hlKW=t=>t.replace(KWRE,m=>`<span class="kw" data-tip="${kwTip(m)}">${m}</span>`);
const kwIn=t=>[...new Set((t.replace(/<[^>]*>/g,"").match(KWRE)||[]))];
