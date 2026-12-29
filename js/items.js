"use strict";
/* Pokémon iniciais */
const ST={
charmander:{n:["Charmander","Charmeleon","Charizard"],ids:["charmander","charmeleon","charizard"],dex:[4,5,6],t:"fire",hp:50,
 ab:{n:"Blaze",v:[4,7,11],d:v=>`A primeira carta de Fogo de cada turno causa +${v} de dano e ignora a resistência do alvo.`},
 d:"Ataque e Queimadura. Bate forte e queima quem sobrar.",
 deck:["scratch","scratch","ember","ember","ember","smokescreen","smokescreen","smokescreen","smokescreen","dragonrage"]},
squirtle:{n:["Squirtle","Wartortle","Blastoise"],ids:["squirtle","wartortle","blastoise"],dex:[7,8,9],t:"water",hp:54,
 ab:{n:"Torrent",v:[4,6,10],d:v=>`Até ${v} da sua Proteção fica para o próximo turno. Enquanto tiver Proteção, golpes de Água causam +${v/2} de dano.`},
 d:"Defesa e contra-ataque. Junta Proteção e devolve em dano.",
 deck:["tackle","tackle","tackle","watergun","watergun","withdraw","withdraw","withdraw","bubble","bubble"]},
bulbasaur:{n:["Bulbasaur","Ivysaur","Venusaur"],ids:["bulbasaur","ivysaur","venusaur"],dex:[1,2,3],t:"grass",hp:46,
 ab:{n:"Overgrow",v:[3,5,7],d:v=>`Cura ${v} HP no fim de cada batalha vencida.`},
 d:"Veneno e cura. Vence no cansaço.",
 deck:["tackle","tackle","tackle","vinewhip","vinewhip","defensecurl","defensecurl","defensecurl","defensecurl","leechseed"]}};
const EVO_HP=[0,14,18];
/* Itens segurados. i: ícone  p: preço  r: common/rare/boss  k: só para esse Pokémon */
const REL={
charcoal:{n:"Carvão",d:"Seus golpes do tipo Fogo causam +2 de dano.",p:75,i:"charcoal",r:"common",k:"fire"},
mystic:{n:"Água Mística",d:"Seus golpes do tipo Água causam +2 de dano.",p:75,i:"mystic-water",r:"common",k:"water"},
miracle:{n:"Semente Milagrosa",d:"Seus golpes do tipo Planta causam +2 de dano.",p:75,i:"miracle-seed",r:"common",k:"grass"},
poisonbarb:{n:"Farpa Venenosa",d:"Você aplica +1 de Veneno.",p:75,i:"poison-barb",r:"common",k:"grass"},
silkscarf:{n:"Lenço de Seda",d:"Seus golpes do tipo Normal causam +2 de dano.",p:70,i:"silk-scarf",r:"common"},
leftovers:{n:"Restos de Comida",d:"Cura 4 HP após cada vitória em combate.",p:70,i:"leftovers",r:"common"},
amulet:{n:"Moeda Amuleto",d:"Ganha 40% mais Pokédollars nas batalhas.",p:60,i:"amulet-coin",r:"common"},
quickclaw:{n:"Garra Rápida",d:"Compra 2 cartas a mais no primeiro turno.",p:75,i:"quick-claw",r:"common"},
helmet:{n:"Capacete Rochoso",d:"Começa o combate com 2 de Espinhos.",p:75,i:"rocky-helmet",r:"common"},
eviolite:{n:"Eviolite",d:"Começa o combate com 1 de Guarda.",p:80,i:"eviolite",r:"common"},
muscle:{n:"Faixa Muscular",d:"Começa o combate com 1 de Força.",p:80,i:"muscle-band",r:"common"},
sitrus:{n:"Fruta Sitrus",d:"Uma vez por combate, ao ficar com metade do HP ou menos, cura 8 HP.",p:75,i:"sitrus-berry",r:"common"},
kingsrock:{n:"Pedra do Rei",d:"Começa o combate com 1 de Vulnerabilidade em todos os inimigos.",p:70,i:"kings-rock",r:"common"},
powerherb:{n:"Erva Poderosa",d:"Começa o combate com +1 de energia.",p:80,i:"power-herb",r:"common"},
shellbell:{n:"Sino Concha",d:"Cura 3 HP sempre que derrota um inimigo.",p:70,i:"shell-bell",r:"common"},
whiteherb:{n:"Erva Branca",d:"Ignora o primeiro efeito ruim de cada combate.",p:65,i:"white-herb",r:"common"},
widelens:{n:"Lente Ampla",d:"Ataques que acertam todos causam +2 de dano.",p:70,i:"wide-lens",r:"common"},
soothe:{n:"Sino Calmante",d:"Descansar no Centro Pokémon cura 10 HP a mais.",p:55,i:"soothe-bell",r:"common"},
flameorb:{n:"Orbe de Chamas",d:"Começa o combate com 3 de Queimadura em todos os inimigos.",p:95,i:"flame-orb",r:"rare"},
toxicorb:{n:"Orbe Tóxico",d:"Começa o combate com 3 de Veneno em todos os inimigos.",p:95,i:"toxic-orb",r:"rare"},
scope:{n:"Lente de Mira",d:"A cada 8 ataques, o próximo causa o dobro.",p:100,i:"scope-lens",r:"rare"},
sash:{n:"Faixa de Foco",d:"Uma vez por jornada, sobrevive com 1 HP a um golpe fatal.",p:110,i:"focus-sash",r:"rare"},
luckyegg:{n:"Ovo da Sorte",d:"As recompensas mostram 1 carta a mais.",p:90,i:"lucky-egg",r:"rare"},
expert:{n:"Cinto Perito",d:"Golpes super efetivos causam +4 de dano.",p:95,i:"expert-belt",r:"rare"},
bigroot:{n:"Raiz Grande",d:"Toda cura em combate cura 2 HP a mais.",p:85,i:"big-root",r:"rare"},
metro:{n:"Metrônomo",d:"A cada 3 cartas usadas no mesmo turno, causa 5 de dano a todos.",p:100,i:"metronome",r:"rare"},
helix:{n:"Fóssil Helix",d:"Todo turno, ganha 2 de Proteção.",p:0,i:"helix-fossil",r:"event"},
dome:{n:"Fóssil Dome",d:"A cada 3 turnos, ganha 1 de Força.",p:0,i:"dome-fossil",r:"event"},
magikarp:{n:"Magikarp",d:"Não faz nada. Por enquanto.",p:0,sp:129,r:"event"},
gyarados:{n:"Gyarados",d:"No início do combate e a cada 4 turnos, causa 14 de dano a todos os inimigos.",p:0,sp:130,r:"event"},
choice:{n:"Faixa da Escolha",d:"+1 de energia por turno, mas compra 1 carta a menos.",p:0,i:"choice-band",r:"boss"},
lifeorb:{n:"Orbe da Vida",d:"+1 de energia por turno, mas perde 1 HP no início de cada turno.",p:0,i:"life-orb",r:"boss"},
ironball:{n:"Bola de Ferro",d:"+1 de energia por turno, mas os inimigos começam com 1 de Força.",p:0,i:"iron-ball",r:"boss"},
souldew:{n:"Orvalho da Alma",d:"Compra 1 carta a mais por turno.",p:0,i:"soul-dew",r:"boss"},
lightclay:{n:"Argila Leve",d:"Metade da Proteção que sobrar fica para o próximo turno.",p:0,i:"light-clay",r:"boss"},
razorclaw:{n:"Garra Afiada",d:"Todos os seus golpes causam +2 de dano.",p:0,i:"razor-claw",r:"boss"},
expshare:{n:"Compart. de Exp.",d:"Depois de cada vitória, melhora uma carta aleatória do deck.",p:0,i:"exp-share",r:"boss"},
amber:{n:"Âmbar Antigo",d:"+20 de HP máximo.",p:0,i:"old-amber",r:"boss"},
badge:{n:"Insígnia da Rocha",d:"Inicia todos os combates com 5 de Proteção.",p:0,bd:1,r:"badge"},
cascade:{n:"Insígnia da Cascata",d:"Compra 1 carta a mais no primeiro turno e começa com 1 de Guarda.",p:0,bd:2,r:"badge"},
thunder:{n:"Insígnia do Trovão",d:"Começa o combate com +1 de energia e 1 de Força.",p:0,bd:3,r:"badge"},
rainbow:{n:"Insígnia do Arco-Íris",d:"Começa o combate com 3 de Regeneração.",p:0,bd:4,r:"badge"}};
const relImg=(r,c="itm")=>{const x=REL[r];if(x.bd){const u=r=="badge"?NODE.boss.u:PS+"badges/"+x.bd+".png";return`<img class="${c}" alt="" src="${u}" onerror="this.onerror=null;this.src='${r=="badge"?PS+"badges/1.png":nfb("boss")}'">`}
 if(x.sp)return`<img class="${c}" alt="" src="${PS}pokemon/${x.sp}.png" onerror="this.onerror=null;this.src='${BALL}'">`;return itm(x.i,c)};
/* Itens do cinto. b: só em batalha */
const POT={
potion:{n:"Poção",d:"Cura 20 HP.",i:"potion",p:25,w:4,f:()=>healG(20)},
super:{n:"Super Poção",d:"Cura 40 HP.",i:"super-potion",p:45,w:2,f:()=>healG(40)},
xattack:{n:"X Ataque",d:"Ganha 2 de Força neste combate.",i:"x-attack",p:35,w:3,b:1,f:()=>addSt(B.p,"str",2)},
xdefend:{n:"X Defesa",d:"Ganha 2 de Guarda neste combate.",i:"x-defend",p:35,w:2,b:1,f:()=>addSt(B.p,"dex",2)},
guardspec:{n:"Guarda Especial",d:"Ganha 15 de Proteção.",i:"guard-spec",p:30,w:3,b:1,f:()=>gainBlk(B.p,15,1)},
ether:{n:"Éter",d:"Ganha 2 de energia agora.",i:"ether",p:35,w:3,b:1,f:()=>{B.en+=2;emit("en",{v:2})}},
direhit:{n:"Golpe Crítico",d:"O próximo ataque causa o dobro.",i:"dire-hit",p:30,w:2,b:1,f:()=>addSt(B.p,"focus",1)},
fullheal:{n:"Cura Total",d:"Remove seus efeitos ruins e compra 1 carta.",i:"full-heal",p:25,w:2,b:1,f:()=>{cleanse(B.p);drawN(1)}},
xspeed:{n:"X Velocidade",d:"Compra 3 cartas.",i:"x-speed",p:35,w:3,b:1,f:()=>drawN(3)},
pokedoll:{n:"Poké Boneca",d:"Foge de uma batalha selvagem, sem recompensa.",i:"poke-doll",p:30,w:1,b:1,ok:()=>B.k=="fight",f:()=>{B.over="flee";emit("log",{m:"Você jogou a Poké Boneca e fugiu!"})}},
candy:{n:"Doce Raro",d:"+4 de HP máximo e melhora 1 carta aleatória. Só fora de combate.",i:"rare-candy",p:60,w:1,o:1,f:()=>{G.max+=4;G.hp+=4;return upRandom(1)}},
revive:{n:"Reviver",d:"Usado sozinho quando o HP zera: volta com 40% do HP.",i:"revive",p:80,w:1,auto:1}};
const IIU="https://play.pokemonshowdown.com/sprites/itemicons/";
const itemFB=n=>n=="potion"||n=="super-potion"?potFB(n):cache["g"+n]||(cache["g"+n]="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 3l8 6-8 12L4 9z" fill="#c8a850" stroke="#222" stroke-width="1.8" stroke-linejoin="round"/></svg>'));
const itm=(n,c="itm")=>`<img class="${c}" alt="" src="${IIU}${n}.png" onerror="this.onerror=null;this.src='${itemFB(n)}'">`;
