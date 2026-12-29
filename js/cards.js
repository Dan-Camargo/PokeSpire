"use strict";
/* Cartas. Campos:
 k: de quem é (fire/water/grass/any/x)  t: tipo  c: custo  r: raridade  s: inicial (não aparece em recompensa)  u: o que muda ao melhorar
 d dano · hits golpes · all todos · fixed ignora tipo e bônus · pierce ignora Proteção · b Proteção · heal cura · dm fração do dano que cura
 no alvo: wk vu bu pz ls sl   em você: str dex th mt rg barr focus solar pStr pDraw pEn pPois pBurn fBody · svu Vulnerabilidade em você
 dr compra · e0 energia agora · en energia no próximo turno · rch energia a menos no próximo · rec HP perdido · cln limpa efeitos ruins
 ex Esgota · pw Poder · eth Efêmera · inn Inata · keep Retida · dyn dano calculado (DYN) · sp efeito especial (SPEC, em battle.js) · x texto extra */
const C={
/* ---- neutras ---- */
scratch:{k:"any",n:"Scratch",t:"normal",c:1,d:6,r:"common",s:1,u:{d:9}},
tackle:{k:"any",n:"Tackle",t:"normal",c:1,d:6,r:"common",s:1,u:{d:9}},
smokescreen:{k:"any",n:"Smokescreen",t:"normal",c:1,b:5,r:"common",s:1,u:{b:8}},
defensecurl:{k:"any",n:"Defense Curl",t:"normal",c:1,b:5,r:"common",s:1,u:{b:8}},
growl:{k:"any",n:"Growl",t:"normal",c:0,all:1,wk:1,r:"common",u:{wk:2}},
quickattack:{k:"any",n:"Quick Attack",t:"normal",c:0,d:4,r:"common",u:{d:7}},
bodyslam:{k:"any",n:"Body Slam",t:"normal",c:2,d:12,wk:1,r:"common",u:{d:15,wk:2}},
doubleteam:{k:"any",n:"Double Team",t:"normal",c:1,b:7,r:"common",u:{b:10}},
bite:{k:"any",n:"Bite",t:"normal",c:1,d:6,vu:1,r:"common",u:{d:8,vu:2}},
swift:{k:"any",n:"Swift",t:"normal",c:1,d:5,all:1,r:"common",u:{d:8}},
agility:{k:"any",n:"Agility",t:"psychic",c:1,dr:2,r:"common",u:{dr:3}},
furyswipes:{k:"any",n:"Fury Swipes",t:"normal",c:1,d:2,hits:4,r:"common",u:{d:3}},
slash:{k:"any",n:"Slash",t:"normal",c:2,d:7,hits:2,r:"rare",u:{d:9}},
scaryface:{k:"any",n:"Scary Face",t:"normal",c:1,wk:2,vu:2,r:"rare",u:{wk:3,vu:3}},
dragonrage:{k:"any",n:"Dragon Rage",t:"dragon",c:1,d:7,fixed:1,pierce:1,r:"rare",u:{d:10}},
swordsdance:{k:"any",n:"Swords Dance",t:"normal",c:1,str:2,pw:1,r:"rare",u:{str:3}},
takedown:{k:"any",n:"Take Down",t:"normal",c:1,d:13,rec:3,r:"rare",u:{d:17}},
rest:{k:"any",n:"Rest",t:"psychic",c:2,heal:14,ex:1,sp:"rest",x:"Você dorme até o fim do próximo turno (sem ataques).",r:"rare",u:{heal:20}},
substitute:{k:"any",n:"Substitute",t:"normal",c:1,rec:4,b:15,r:"rare",u:{b:20}},
focusenergy:{k:"any",n:"Focus Energy",t:"normal",c:1,focus:1,ex:1,r:"rare",u:{c:0}},
metronome:{k:"any",n:"Metronome",t:"normal",c:1,sp:"metronome",x:"Usa um golpe aleatório de qualquer Pokémon.",r:"rare",u:{c:0}},
recover:{k:"any",n:"Recover",t:"normal",c:1,heal:6,ex:1,r:"rare",u:{heal:9}},
thunderbolt:{k:"any",n:"Thunderbolt",t:"electric",c:2,d:15,r:"rare",u:{d:20}},
earthquake:{k:"any",n:"Earthquake",t:"ground",c:2,d:12,all:1,r:"rare",u:{d:16}},
rockslide:{k:"any",n:"Rock Slide",t:"rock",c:1,d:6,all:1,r:"rare",u:{d:9}},
psychic:{k:"any",n:"Psychic",t:"psychic",c:2,d:14,wk:1,r:"rare",u:{d:18,wk:2}},
brickbreak:{k:"any",n:"Brick Break",t:"fighting",c:1,d:8,brk:1,r:"rare",u:{d:11}},
shadowball:{k:"any",n:"Shadow Ball",t:"ghost",c:2,d:14,vu:1,r:"rare",u:{d:18,vu:2}},
aerialace:{k:"any",n:"Aerial Ace",t:"flying",c:1,d:9,r:"rare",u:{d:13}},
xscissor:{k:"any",n:"X-Scissor",t:"bug",c:1,d:4,hits:2,r:"rare",u:{d:6}},
hyperbeam:{k:"any",n:"Hyper Beam",t:"normal",c:2,d:28,rch:2,r:"epic",u:{d:36}},
explosion:{k:"any",n:"Explosion",t:"normal",c:2,d:34,all:1,rec:10,ex:1,r:"epic",u:{d:45}},
calmmind:{k:"any",n:"Calm Mind",t:"psychic",c:2,pDraw:1,pw:1,r:"epic",u:{c:1}},
/* ---- Charmander ---- */
ember:{k:"fire",n:"Ember",t:"fire",c:1,d:6,r:"common",s:1,u:{d:9}},
willowisp:{k:"fire",n:"Will-O-Wisp",t:"fire",c:1,bu:4,r:"common",u:{bu:6}},
firepunch:{k:"fire",n:"Fire Punch",t:"fire",c:2,d:13,dr:1,r:"common",u:{d:17}},
incinerate:{k:"fire",n:"Incinerate",t:"fire",c:1,d:5,all:1,r:"common",u:{d:8}},
firefang:{k:"fire",n:"Fire Fang",t:"fire",c:1,d:7,bu:2,r:"common",u:{d:9,bu:3}},
firespin:{k:"fire",n:"Fire Spin",t:"fire",c:1,d:5,b:5,r:"common",u:{d:7,b:7}},
flamethrower:{k:"fire",n:"Flamethrower",t:"fire",c:2,d:18,r:"rare",u:{d:24}},
sunnyday:{k:"fire",n:"Sunny Day",t:"fire",c:1,en:2,dr:1,r:"rare",u:{en:3}},
flamecharge:{k:"fire",n:"Flame Charge",t:"fire",c:1,d:5,str:1,ex:1,r:"rare",u:{d:9,str:2}},
lavaplume:{k:"fire",n:"Lava Plume",t:"fire",c:2,d:8,bu:3,all:1,r:"rare",u:{d:11,bu:4}},
dragonclaw:{k:"fire",n:"Dragon Claw",t:"dragon",c:1,d:9,r:"rare",u:{d:13}},
burnup:{k:"fire",n:"Burn Up",t:"fire",c:1,dyn:"burnup",mul:3,x:"Causa dano igual a <b>{mul}x</b> a Queimadura do alvo.",r:"rare",u:{mul:4}},
flamebody:{k:"fire",n:"Flame Body",t:"fire",c:1,fBody:2,pw:1,r:"rare",u:{fBody:3}},
overheat:{k:"fire",n:"Overheat",t:"fire",c:2,d:27,str:-2,r:"rare",u:{d:36}},
flareblitz:{k:"fire",n:"Flare Blitz",t:"fire",c:2,d:25,rec:5,r:"rare",u:{d:32}},
fireblast:{k:"fire",n:"Fire Blast",t:"fire",c:3,d:32,r:"epic",u:{d:42}},
inferno:{k:"fire",n:"Inferno",t:"fire",c:2,d:12,bu:5,r:"epic",u:{d:16,bu:7}},
blastburn:{k:"fire",n:"Blast Burn",t:"fire",c:3,d:22,bu:4,all:1,r:"epic",u:{d:30,bu:5}},
dragondance:{k:"fire",n:"Dragon Dance",t:"dragon",c:2,pStr:1,pw:1,r:"epic",u:{c:1}},
drought:{k:"fire",n:"Drought",t:"fire",c:1,pBurn:2,pw:1,r:"epic",u:{pBurn:3}},
/* ---- Squirtle ---- */
watergun:{k:"water",n:"Water Gun",t:"water",c:1,d:6,r:"common",s:1,u:{d:9}},
withdraw:{k:"water",n:"Withdraw",t:"water",c:1,b:5,r:"common",s:1,u:{b:8}},
bubble:{k:"water",n:"Bubble",t:"water",c:1,d:6,wk:1,r:"common",u:{d:8,wk:2}},
aquajet:{k:"water",n:"Aqua Jet",t:"water",c:0,d:4,r:"common",u:{d:7}},
protect:{k:"water",n:"Protect",t:"normal",c:2,b:14,keep:1,r:"common",u:{b:18}},
waterpulse:{k:"water",n:"Water Pulse",t:"water",c:1,d:6,dr:1,r:"common",u:{d:9}},
rapidspin:{k:"water",n:"Rapid Spin",t:"normal",c:1,d:5,b:4,cln:1,r:"common",u:{d:8,b:6}},
surf:{k:"water",n:"Surf",t:"water",c:2,d:11,all:1,r:"rare",u:{d:15}},
aquaring:{k:"water",n:"Aqua Ring",t:"water",c:1,mt:3,pw:1,r:"rare",u:{mt:4}},
irondefense:{k:"water",n:"Iron Defense",t:"normal",c:1,dex:2,pw:1,r:"rare",u:{dex:3}},
skullbash:{k:"water",n:"Skull Bash",t:"normal",c:1,dyn:"skullbash",x:"Causa dano igual à sua Proteção.",r:"rare",u:{c:0}},
aquatail:{k:"water",n:"Aqua Tail",t:"water",c:2,d:18,r:"rare",u:{d:24}},
raindance:{k:"water",n:"Rain Dance",t:"water",c:1,dr:2,en:1,r:"rare",u:{dr:3}},
mirrorcoat:{k:"water",n:"Mirror Coat",t:"psychic",c:1,th:3,pw:1,r:"rare",u:{th:5}},
icebeam:{k:"water",n:"Ice Beam",t:"ice",c:2,d:13,wk:2,r:"rare",u:{d:17,wk:3}},
bubblebeam:{k:"water",n:"Bubble Beam",t:"water",c:1,d:3,hits:3,r:"rare",u:{d:4}},
lifedew:{k:"water",n:"Life Dew",t:"water",c:1,heal:5,b:5,ex:1,r:"rare",u:{heal:8,b:8}},
muddywater:{k:"water",n:"Muddy Water",t:"water",c:2,d:8,all:1,wk:1,b:6,r:"rare",u:{d:11,b:9}},
hydropump:{k:"water",n:"Hydro Pump",t:"water",c:3,d:32,r:"epic",u:{d:42}},
shellsmash:{k:"water",n:"Shell Smash",t:"normal",c:1,str:3,svu:2,pw:1,r:"epic",u:{str:4,svu:1}},
barrier:{k:"water",n:"Barrier",t:"psychic",c:2,barr:1,pw:1,r:"epic",u:{c:1}},
blizzard:{k:"water",n:"Blizzard",t:"ice",c:3,d:20,all:1,wk:2,r:"epic",u:{d:27}},
waterspout:{k:"water",n:"Water Spout",t:"water",c:2,all:1,dyn:"waterspout",div:3,x:"Causa <b>1</b> de dano a todos para cada <b>{div}</b> de HP que você tem.",r:"epic",u:{div:2}},
/* ---- Bulbasaur ---- */
vinewhip:{k:"grass",n:"Vine Whip",t:"grass",c:1,d:6,r:"common",s:1,u:{d:9}},
leechseed:{k:"grass",n:"Leech Seed",t:"grass",c:1,ls:3,r:"common",u:{ls:5}},
poisonpowder:{k:"grass",n:"Poison Powder",t:"poison",c:1,pz:5,r:"common",u:{pz:7}},
razorleaf:{k:"grass",n:"Razor Leaf",t:"grass",c:1,d:5,all:1,r:"common",u:{d:8}},
absorb:{k:"grass",n:"Absorb",t:"grass",c:1,d:5,heal:2,r:"common",u:{d:8,heal:3}},
stunspore:{k:"grass",n:"Stun Spore",t:"grass",c:1,b:5,wk:1,all:1,r:"common",u:{b:7,wk:2}},
gigadrain:{k:"grass",n:"Giga Drain",t:"grass",c:2,d:13,dm:.5,ex:1,r:"rare",u:{d:18}},
sleeppowder:{k:"grass",n:"Sleep Powder",t:"grass",c:2,sl:1,ex:1,r:"rare",u:{c:1}},
synthesis:{k:"grass",n:"Synthesis",t:"grass",c:1,heal:7,ex:1,r:"rare",u:{heal:10}},
growth:{k:"grass",n:"Growth",t:"normal",c:1,str:1,dex:1,pw:1,r:"rare",u:{str:2}},
sludgebomb:{k:"grass",n:"Sludge Bomb",t:"poison",c:2,d:11,pz:5,r:"rare",u:{d:14,pz:7}},
venoshock:{k:"grass",n:"Venoshock",t:"poison",c:1,d:7,dyn:"venoshock",x:"O dobro se o alvo tiver Veneno.",r:"rare",u:{d:10}},
toxic:{k:"grass",n:"Toxic",t:"poison",c:1,sp:"toxic",needT:1,x:"Dobra o Veneno do alvo.",ex:1,r:"rare",u:{ex:0}},
seedbomb:{k:"grass",n:"Seed Bomb",t:"grass",c:2,d:18,r:"rare",u:{d:24}},
ingrain:{k:"grass",n:"Ingrain",t:"grass",c:1,rg:5,pw:1,r:"rare",u:{rg:7}},
cottonguard:{k:"grass",n:"Cotton Guard",t:"grass",c:2,b:15,r:"rare",u:{b:20}},
sweetscent:{k:"grass",n:"Sweet Scent",t:"normal",c:0,vu:2,r:"rare",u:{vu:3}},
solarbeam:{k:"grass",n:"Solar Beam",t:"grass",c:2,solar:26,sp:"solar",x:"No início do próximo turno, causa <b>{solar}</b> de dano a todos.",r:"epic",u:{solar:35}},
petaldance:{k:"grass",n:"Petal Dance",t:"grass",c:2,d:7,hits:4,sp:"confuse",x:"Coloca 1 Confusão no descarte.",r:"epic",u:{d:9}},
frenzyplant:{k:"grass",n:"Frenzy Plant",t:"grass",c:3,d:20,ls:3,all:1,r:"epic",u:{d:27,ls:4}},
toxicspikes:{k:"grass",n:"Toxic Spikes",t:"poison",c:1,pPois:2,pw:1,r:"epic",u:{pPois:3}},
chlorophyll:{k:"grass",n:"Chlorophyll",t:"grass",c:3,pEn:1,pw:1,r:"epic",u:{c:2}},
/* ---- cartas ruins ---- */
confusao:{k:"x",n:"Confusão",t:"psychic",c:null,eth:1,r:"common",x:"Não pode ser usada."},
medo:{k:"x",n:"Medo",t:"ghost",c:null,r:"common",x:"Não pode ser usada. Remova no Poké Mart."}};
for(const k in C){C[k].id=k;if(IMG[k])C[k].image=IMG[k]}

const FOE=["wk","vu","bu","pz","ls","sl"],SELF=["str","dex","th","mt","rg","barr","focus","solar","pStr","pDraw","pEn","pPois","pBurn","fBody"];
const st=c=>({...C[c.id],...(c.up?C[c.id].u:{})});
const nm=c=>C[c.id].n+(c.up?"+":"");
const canUp=c=>!c.up&&!!C[c.id].u;
const isAtk=s=>s.d!=null||!!s.dyn;
/* em quem a carta é usada: enemy, all ou self */
const tgtOf=s=>s.all?"all":isAtk(s)||s.needT||FOE.some(k=>s[k])?"enemy":"self";
const CAT=s=>s.k=="x"?"Ruim":s.pw?"Poder":isAtk(s)?"Ataque":s.b?"Defesa":"Suporte";
/* texto da carta; o número fica marcado quando a melhoria mudou o valor ou quando a batalha mudou o dano */
function ctext(c,live){
 const s=st(c),o=C[c.id],num=(k,v=s[k])=>`<b${c.up&&s[k]!==o[k]?' class="up"':""}>${v}</b>`,to=s.all?" a todos":"",L=[];
 const dn=live&&live.d!=null?`<b class="${live.d>s.d?"up":live.d<s.d?"dn":c.up&&s.d!==o.d?"up":""}">${live.d}</b>`:num("d");
 if(s.fixed)L.push(`Sempre causa ${num("d")} de dano. Ignora Proteção.`);
 else if(s.d!=null)L.push(`Causa ${dn} de dano${to}${s.hits>1?` <b>${s.hits}</b> vezes`:""}.`);
 if(s.x&&s.dyn)L.push(xt(s)+(live&&live.dy!=null?` (<b class="up">${live.dy}</b>)`:""));
 if(s.brk)L.push("Antes, remove a Proteção do alvo.");
 if(s.dm)L.push("Cura metade do dano causado.");
 if(s.heal)L.push(`Cura ${num("heal")} HP.`);
 if(s.b)L.push(`Ganha ${live&&live.b!=null&&live.b!=s.b?`<b class="${live.b>s.b?"up":"dn"}">${live.b}</b>`:num("b")} de Proteção.`);
 if(s.sl)L.push("O alvo cai no Sono.");
 for(const k of["bu","pz","ls","wk","vu"])if(s[k])L.push(`Aplica ${num(k)} de ${KW[k].n}${to}.`);
 for(const k of["str","dex","th","mt","rg"])if(s[k])L.push(s[k]>0?`Ganha ${num(k)} de ${KW[k].n}.`:`Perde ${num(k,-s[k])} de ${KW[k].n}.`);
 if(s.barr)L.push("Sua Proteção não some mais entre os turnos.");
 if(s.focus)L.push("Seu próximo ataque causa o dobro.");
 if(s.pStr)L.push(`Todo turno, ganha ${num("pStr")} de Força.`);
 if(s.pDraw)L.push(`Todo turno, compra ${num("pDraw")} carta a mais.`);
 if(s.pEn)L.push(`Todo turno, ganha ${num("pEn")} de energia a mais.`);
 if(s.pPois)L.push(`Todo turno, aplica ${num("pPois")} de Veneno em todos.`);
 if(s.pBurn)L.push(`Suas cartas aplicam ${num("pBurn")} a mais de Queimadura.`);
 if(s.fBody)L.push(`Quem te atacar recebe ${num("fBody")} de Queimadura.`);
 if(s.cln)L.push("Remove seus efeitos ruins.");
 if(s.svu)L.push(`Você recebe ${num("svu")} de Vulnerabilidade.`);
 if(s.x&&!s.dyn)L.push(xt(s));
 if(s.dr)L.push(`Compra ${num("dr")} ${plural(s.dr,"carta","cartas")}.`);
 if(s.e0)L.push(`Ganha ${num("e0")} de energia.`);
 if(s.en)L.push(`Próximo turno: +${num("en")} de energia.`);
 if(s.rch)L.push(`Próximo turno: -${num("rch")} de energia.`);
 if(s.rec)L.push(`Perde ${num("rec")} HP.`);
 const f=[s.inn&&"Inata",s.keep&&"Retida",s.eth&&"Efêmera",s.ex&&"Esgota"].filter(Boolean);
 if(f.length)L.push(f.join(". ")+".");
 return hlKW(L.join(" "))}
const xt=s=>s.x.replace(/\{(\w+)\}/g,(_,k)=>s[k]);
const RARN={common:"Comum",rare:"Rara",epic:"Épica"};
const OFFER=k=>Object.keys(C).filter(id=>!C[id].s&&(C[id].k==k||C[id].k=="any"));
