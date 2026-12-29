"use strict";
/* Inimigos. mv: golpes em sequência. fix: sempre começa do primeiro. half: golpe usado uma vez ao cair para metade do HP.
 Golpe: d dano · hits · heal · b Proteção · str/rg/th/mt nele mesmo · astr Força a todos do lado dele
 em você: pz bu wk vu sl sq par · cf cartas de Confusão · steal rouba carta · gold rouba dinheiro · sd se destrói · flee foge · ch só prepara */
const E={
/* ---- ato 1 ---- */
rattata:{n:"Rattata",hp:28,ty:["normal"],g:15,mv:[{n:"Tackle",t:"normal",d:6},{n:"Quick Attack",t:"normal",d:5},{n:"Hyper Fang",t:"normal",d:8}]},
pidgey:{n:"Pidgey",hp:16,ty:["normal","flying"],g:8,mv:[{n:"Gust",t:"flying",d:3},{n:"Whirlwind",t:"normal",steal:1}]},
zubat:{n:"Zubat",hp:33,ty:["poison","flying"],g:18,mv:[{n:"Leech Life",t:"bug",d:5,heal:3},{n:"Gust",t:"flying",d:6},{n:"Supersonic",t:"normal",cf:1}]},
weedle:{n:"Weedle",hp:22,ty:["bug","poison"],g:8,mv:[{n:"Poison Sting",t:"poison",d:3,pz:2},{n:"String Shot",t:"bug",wk:2}]},
caterpie:{n:"Caterpie",hp:21,ty:["bug"],g:8,mv:[{n:"Tackle",t:"normal",d:5},{n:"String Shot",t:"bug",wk:1,d:3}]},
spearow:{n:"Spearow",hp:35,ty:["normal","flying"],g:18,mv:[{n:"Peck",t:"flying",d:7},{n:"Fury Attack",t:"normal",d:3,hits:4},{n:"Leer",t:"normal",vu:2}]},
nidoranm:{n:"Nidoran♂",hp:25,ty:["poison"],g:10,mv:[{n:"Horn Attack",t:"normal",d:5},{n:"Focus Energy",t:"normal",str:2}]},
nidoranf:{n:"Nidoran♀",hp:27,ty:["poison"],g:10,mv:[{n:"Poison Sting",t:"poison",d:3,pz:2},{n:"Growl",t:"normal",wk:2},{n:"Bite",t:"normal",d:4}]},
sandshrew:{n:"Sandshrew",hp:36,ty:["ground"],g:18,mv:[{n:"Defense Curl",t:"normal",b:7},{n:"Scratch",t:"normal",d:8},{n:"Sand Attack",t:"ground",d:5,wk:2}]},
jigglypuff:{n:"Jigglypuff",hp:44,ty:["normal"],g:20,mv:[{n:"Pound",t:"normal",d:6},{n:"Sing",t:"normal",sl:1},{n:"Double Slap",t:"normal",d:3,hits:3}],fix:1},
ekans:{n:"Ekans",hp:36,ty:["poison"],g:18,mv:[{n:"Wrap",t:"normal",d:4,sq:2},{n:"Bite",t:"normal",d:8},{n:"Glare",t:"normal",par:1}]},
mankey:{n:"Mankey",hp:36,ty:["fighting"],g:18,rage:1,mv:[{n:"Low Kick",t:"fighting",d:6},{n:"Karate Chop",t:"fighting",d:8}]},
pikachu:{n:"Pikachu",hp:36,ty:["electric"],g:24,mv:[{n:"Thunder Wave",t:"electric",par:1,d:3},{n:"Quick Attack",t:"normal",d:6},{n:"Thunder Shock",t:"electric",d:9}]},
paras:{n:"Paras",hp:35,ty:["bug","grass"],g:18,mv:[{n:"Stun Spore",t:"grass",par:1},{n:"Scratch",t:"normal",d:8},{n:"Absorb",t:"grass",d:6,heal:4}]},
voltorb:{n:"Voltorb",hp:26,ty:["electric"],g:16,fix:1,mv:[{n:"Tackle",t:"normal",d:4},{n:"Preparando Explosion",t:"normal",ch:1,b:4},{n:"Explosion",t:"normal",d:20,sd:1}]},
/* elites e chefe do ato 1 */
butterfree:{n:"Butterfree",hp:44,ty:["bug","flying"],g:0,mv:[{n:"Confusion",t:"psychic",d:8},{n:"Gust",t:"flying",d:7},{n:"Sleep Powder",t:"grass",sl:1}]},
raticate:{n:"Raticate",hp:50,ty:["normal"],g:0,mv:[{n:"Focus Energy",t:"normal",str:2},{n:"Hyper Fang",t:"normal",d:9},{n:"Fury Swipes",t:"normal",d:2,hits:4}],fix:1},
koffing:{n:"Koffing",hp:36,ty:["poison"],g:0,mv:[{n:"Smog",t:"poison",d:4,pz:3},{n:"Smokescreen",t:"normal",wk:2,b:6},{n:"Tackle",t:"normal",d:8}]},
geodude:{n:"Geodude",hp:30,ty:["rock","ground"],g:0,fix:1,mv:[{n:"Harden",t:"normal",mt:2},{n:"Tackle",t:"normal",d:7},{n:"Rock Throw",t:"rock",d:6}]},
onix:{n:"Onix",hp:72,ty:["rock","ground"],g:0,fix:1,mv:[{n:"Bind",t:"normal",sq:3},{n:"Rock Tomb",t:"rock",d:10},{n:"Harden",t:"normal",b:8,str:1},{n:"Slam",t:"normal",d:12}]},
/* ---- ato 2 ---- */
oddish:{n:"Oddish",hp:36,ty:["grass","poison"],g:12,mv:[{n:"Acid",t:"poison",d:7,vu:2},{n:"Poison Powder",t:"poison",pz:5},{n:"Absorb",t:"grass",d:8,heal:6}]},
bellsprout:{n:"Bellsprout",hp:34,ty:["grass","poison"],g:12,mv:[{n:"Vine Whip",t:"grass",d:10},{n:"Growth",t:"normal",str:3},{n:"Wrap",t:"normal",d:5,sq:3}]},
psyduck:{n:"Psyduck",hp:68,ty:["water"],g:24,mv:[{n:"Water Gun",t:"water",d:10},{n:"Dor de Cabeça",t:"psychic",cf:2},{n:"Confusion",t:"psychic",d:14}]},
poliwag:{n:"Poliwag",hp:33,ty:["water"],g:12,mv:[{n:"Bubble",t:"water",d:7,wk:1},{n:"Double Slap",t:"normal",d:3,hits:3},{n:"Hypnosis",t:"psychic",cf:1}]},
abra:{n:"Abra",hp:44,ty:["psychic"],g:45,fix:1,mv:[{n:"Concentrando",t:"psychic",ch:1,b:8},{n:"Concentrando",t:"psychic",ch:1,b:12},{n:"Teleport",t:"psychic",flee:1}]},
machop:{n:"Machop",hp:78,ty:["fighting"],g:24,mv:[{n:"Focus Energy",t:"normal",str:2},{n:"Low Kick",t:"fighting",d:10,vu:2},{n:"Karate Chop",t:"fighting",d:14}]},
gastly:{n:"Gastly",hp:56,ty:["ghost","poison"],g:24,mv:[{n:"Lick",t:"ghost",d:10,par:1},{n:"Curse",t:"ghost",cf:1,pz:3},{n:"Night Shade",t:"ghost",d:14}]},
growlithe:{n:"Growlithe",hp:62,ty:["fire"],g:24,mv:[{n:"Ember",t:"fire",d:9,bu:2},{n:"Roar",t:"normal",steal:1,vu:2},{n:"Bite",t:"normal",d:13}]},
magnemite:{n:"Magnemite",hp:40,ty:["electric"],g:13,mv:[{n:"Thunder Shock",t:"electric",d:9},{n:"Magnet Bomb",t:"normal",d:6,b:6},{n:"Thunder Wave",t:"electric",par:1}]},
meowth:{n:"Meowth",hp:68,ty:["normal"],g:26,fix:1,mv:[{n:"Pay Day",t:"normal",d:9,gold:12},{n:"Fury Swipes",t:"normal",d:5,hits:3},{n:"Pay Day",t:"normal",d:9,gold:18},{n:"Screech",t:"normal",vu:2,b:8}]},
diglett:{n:"Diglett",hp:23,ty:["ground"],g:9,mv:[{n:"Scratch",t:"normal",d:5},{n:"Sand Attack",t:"ground",wk:2},{n:"Dig",t:"ground",d:8}]},
drowzee:{n:"Drowzee",hp:78,ty:["psychic"],g:24,fix:1,mv:[{n:"Hypnosis",t:"psychic",sl:1},{n:"Dream Eater",t:"psychic",d:13,heal:8},{n:"Headbutt",t:"normal",d:11},{n:"Meditate",t:"psychic",str:2}]},
cubone:{n:"Cubone",hp:72,ty:["ground"],g:24,rage:1,mv:[{n:"Bone Club",t:"ground",d:11},{n:"Bonemerang",t:"ground",d:6,hits:2},{n:"Growl",t:"normal",wk:2,b:6}]},
tentacool:{n:"Tentacool",hp:56,ty:["water","poison"],g:24,mv:[{n:"Acid",t:"poison",d:8,pz:3},{n:"Wrap",t:"normal",d:5,sq:4},{n:"Bubble Beam",t:"water",d:12}]},
krabby:{n:"Krabby",hp:60,ty:["water"],g:24,mv:[{n:"Harden",t:"normal",b:10,str:1},{n:"Vise Grip",t:"normal",d:11},{n:"Crabhammer",t:"water",d:14}]},
/* elites e chefes do ato 2 */
arbok:{n:"Arbok",hp:62,ty:["poison"],g:0,mv:[{n:"Glare",t:"normal",par:1,vu:2},{n:"Poison Fang",t:"poison",d:8,pz:4},{n:"Wrap",t:"normal",d:5,sq:4}]},
weezing:{n:"Weezing",hp:58,ty:["poison"],g:0,mv:[{n:"Sludge",t:"poison",d:10},{n:"Smokescreen",t:"normal",wk:2,b:12},{n:"Smog",t:"poison",d:4,pz:4}]},
graveler:{n:"Graveler",hp:66,ty:["rock","ground"],g:0,mv:[{n:"Harden",t:"normal",mt:4,b:6},{n:"Rock Throw",t:"rock",d:13},{n:"Magnitude",t:"ground",d:12}],fix:1},
machoke:{n:"Machoke",hp:80,ty:["fighting"],g:0,mv:[{n:"Bulk Up",t:"fighting",str:3,b:8},{n:"Seismic Toss",t:"fighting",d:14},{n:"Double Kick",t:"fighting",d:6,hits:2}],fix:1},
snorlax:{n:"Snorlax",hp:145,ty:["normal"],g:60,fix:1,mv:[{n:"Yawn",t:"normal",ch:1,b:10},{n:"Body Slam",t:"normal",d:17,par:1},{n:"Lick",t:"ghost",d:9,wk:2},{n:"Giga Impact",t:"normal",d:23}],half:{n:"Rest",t:"psychic",heal:30}},
staryu:{n:"Staryu",hp:62,ty:["water"],g:0,mv:[{n:"Rapid Spin",t:"normal",d:9,b:8},{n:"Water Gun",t:"water",d:12},{n:"Swift",t:"normal",d:4,hits:3}]},
starmie:{n:"Starmie",hp:118,ty:["water","psychic"],g:0,fix:1,mv:[{n:"Bubble Beam",t:"water",d:12,wk:2},{n:"Confuse Ray",t:"ghost",cf:2,b:14},{n:"Swift",t:"normal",d:5,hits:3},{n:"Hydro Pump",t:"water",d:18}],half:{n:"Recover",t:"normal",heal:28}},
electrode:{n:"Electrode",hp:64,ty:["electric"],g:20,fix:1,mv:[{n:"Spark",t:"electric",d:10,par:1},{n:"Preparando Explosion",t:"normal",ch:1,b:10},{n:"Explosion",t:"normal",d:34,sd:1}]},
raichu:{n:"Raichu",hp:128,ty:["electric"],g:0,fix:1,mv:[{n:"Thunder Wave",t:"electric",par:1,d:7},{n:"Mega Punch",t:"normal",d:15},{n:"Double Team",t:"normal",b:14,str:2},{n:"Thunderbolt",t:"electric",d:18}],half:{n:"Agility",t:"psychic",str:3,b:12}},
tangela:{n:"Tangela",hp:60,ty:["grass"],g:0,mv:[{n:"Vine Whip",t:"grass",d:11},{n:"Stun Spore",t:"grass",par:1,b:8},{n:"Bind",t:"normal",d:6,sq:4}]},
vileplume:{n:"Vileplume",hp:112,ty:["grass","poison"],g:0,fix:1,mv:[{n:"Acid",t:"poison",d:10,vu:2},{n:"Sleep Powder",t:"grass",sl:1,b:12},{n:"Petal Dance",t:"grass",d:5,hits:3},{n:"Mega Drain",t:"grass",d:14,heal:12}],half:{n:"Synthesis",t:"grass",heal:26}},
/* ---- ato 3 ---- */
golbat:{n:"Golbat",hp:58,ty:["poison","flying"],g:18,mv:[{n:"Leech Life",t:"bug",d:10,heal:8},{n:"Wing Attack",t:"flying",d:13},{n:"Confuse Ray",t:"ghost",cf:2}]},
haunter:{n:"Haunter",hp:92,ty:["ghost","poison"],g:32,mv:[{n:"Shadow Punch",t:"ghost",d:17},{n:"Hypnosis",t:"psychic",sl:1},{n:"Curse",t:"ghost",pz:7,cf:1}]},
kadabra:{n:"Kadabra",hp:98,ty:["psychic"],g:32,mv:[{n:"Psybeam",t:"psychic",d:15,cf:1},{n:"Reflect",t:"psychic",b:20,str:2},{n:"Psychic",t:"psychic",d:21}]},
scyther:{n:"Scyther",hp:108,ty:["bug","flying"],g:32,mv:[{n:"Swords Dance",t:"normal",str:4},{n:"Fury Cutter",t:"bug",d:5,hits:3},{n:"Wing Attack",t:"flying",d:18}]},
pinsir:{n:"Pinsir",hp:118,ty:["bug"],g:32,mv:[{n:"Bind",t:"normal",d:8,sq:7},{n:"Guillotine",t:"normal",d:24},{n:"Harden",t:"normal",b:16,str:2}]},
tauros:{n:"Tauros",hp:124,ty:["normal"],g:32,rage:1,mv:[{n:"Tail Whip",t:"normal",vu:2,b:10},{n:"Take Down",t:"normal",d:19},{n:"Horn Attack",t:"normal",d:15}]},
electabuzz:{n:"Electabuzz",hp:108,ty:["electric"],g:32,mv:[{n:"Thunder Wave",t:"electric",par:1,d:8},{n:"Thunder Punch",t:"electric",d:19},{n:"Swift",t:"normal",d:5,hits:3}]},
magmar:{n:"Magmar",hp:108,ty:["fire"],g:32,mv:[{n:"Fire Punch",t:"fire",d:12,bu:4},{n:"Smokescreen",t:"normal",wk:2,b:14},{n:"Fire Blast",t:"fire",d:20}]},
dragonair:{n:"Dragonair",hp:104,ty:["dragon"],g:34,mv:[{n:"Dragon Dance",t:"dragon",str:3,b:10},{n:"Dragon Rage",t:"dragon",d:17},{n:"Wrap",t:"normal",d:8,sq:6}]},
lapras:{n:"Lapras",hp:140,ty:["water","ice"],g:36,mv:[{n:"Ice Beam",t:"ice",d:16,wk:2},{n:"Sing",t:"normal",sl:1,b:12},{n:"Surf",t:"water",d:18}]},
ponyta:{n:"Ponyta",hp:62,ty:["fire"],g:18,mv:[{n:"Flame Wheel",t:"fire",d:10,bu:3},{n:"Stomp",t:"normal",d:13},{n:"Agility",t:"psychic",str:3}]},
marowak:{n:"Marowak",hp:112,ty:["ground"],g:32,rage:1,mv:[{n:"Bonemerang",t:"ground",d:9,hits:2},{n:"Bone Rush",t:"ground",d:5,hits:3},{n:"Focus Energy",t:"normal",str:2,b:12}]},
exeggutor:{n:"Exeggutor",hp:122,ty:["grass","psychic"],g:32,mv:[{n:"Leech Seed",t:"grass",d:8,heal:10},{n:"Egg Bomb",t:"normal",d:18},{n:"Hypnosis",t:"psychic",cf:2,wk:2}]},
gloom:{n:"Gloom",hp:60,ty:["grass","poison"],g:18,mv:[{n:"Acid",t:"poison",d:10,vu:2},{n:"Toxic",t:"poison",pz:7},{n:"Mega Drain",t:"grass",d:12,heal:10}]},
/* elites do ato 3 */
persian:{n:"Persian",hp:92,ty:["normal"],g:0,mv:[{n:"Slash",t:"normal",d:9,hits:2},{n:"Screech",t:"normal",vu:3,b:12},{n:"Pay Day",t:"normal",d:14,gold:25}]},
rhydon:{n:"Rhydon",hp:144,ty:["ground","rock"],g:0,fix:1,mv:[{n:"Horn Drill",t:"normal",d:21},{n:"Rock Slide",t:"rock",d:18},{n:"Iron Defense",t:"normal",mt:6,b:14},{n:"Earthquake",t:"ground",d:23}]},
alakazam:{n:"Alakazam",hp:98,ty:["psychic"],g:0,mv:[{n:"Kinesis",t:"psychic",cf:2,wk:2},{n:"Psychic",t:"psychic",d:21},{n:"Calm Mind",t:"psychic",str:3,b:16}],half:{n:"Recover",t:"normal",heal:25}},
gengar:{n:"Gengar",hp:112,ty:["ghost","poison"],g:0,mv:[{n:"Shadow Ball",t:"ghost",d:20},{n:"Hypnosis",t:"psychic",sl:1,b:12},{n:"Dream Eater",t:"psychic",d:16,heal:16},{n:"Toxic",t:"poison",pz:8}]},
dragonite:{n:"Dragonite",hp:148,ty:["dragon","flying"],g:0,fix:1,mv:[{n:"Dragon Dance",t:"dragon",str:3,b:12},{n:"Wing Attack",t:"flying",d:18},{n:"Outrage",t:"dragon",d:8,hits:3},{n:"Thunder Wave",t:"electric",par:1,d:10}]},
gyarados:{n:"Gyarados",hp:205,ty:["water","flying"],g:95,rage:1,mv:[{n:"Hydro Pump",t:"water",d:20},{n:"Bite",t:"normal",d:15,vu:2},{n:"Dragon Rage",t:"dragon",d:17}],half:{n:"Rain Dance",t:"water",str:2,b:20}},
/* campeão e chefe secreto */
pidgeot:{n:"Pidgeot",hp:100,ty:["normal","flying"],g:0,mv:[{n:"Wing Attack",t:"flying",d:16},{n:"Whirlwind",t:"normal",steal:1,vu:2,b:10},{n:"Quick Attack",t:"normal",d:7,hits:2}]},
charizard:{n:"Charizard",hp:185,ty:["fire","flying"],g:0,fix:1,mv:[{n:"Dragon Dance",t:"dragon",str:2,b:14},{n:"Flamethrower",t:"fire",d:17,bu:3},{n:"Slash",t:"normal",d:10,hits:2},{n:"Fire Blast",t:"fire",d:25}],half:{n:"Roost",t:"flying",heal:35,b:15}},
blastoise:{n:"Blastoise",hp:200,ty:["water"],g:0,fix:1,mv:[{n:"Withdraw",t:"water",b:18,str:2},{n:"Surf",t:"water",d:17,wk:1},{n:"Skull Bash",t:"normal",d:20},{n:"Hydro Pump",t:"water",d:23}],half:{n:"Shell Smash",t:"normal",str:4,b:20}},
venusaur:{n:"Venusaur",hp:185,ty:["grass","poison"],g:0,fix:1,mv:[{n:"Growth",t:"normal",str:2,b:12},{n:"Razor Leaf",t:"grass",d:8,hits:2},{n:"Toxic",t:"poison",pz:8,d:8},{n:"Solar Beam",t:"grass",d:23}],half:{n:"Synthesis",t:"grass",heal:40,b:12}},
mewtwo:{n:"Mewtwo",hp:360,ty:["psychic"],g:0,fix:1,mv:[{n:"Psystrike",t:"psychic",d:18},{n:"Barrier",t:"psychic",b:22,str:2},{n:"Swift",t:"normal",d:6,hits:3},{n:"Confuse Ray",t:"ghost",cf:2,wk:2},{n:"Shadow Ball",t:"ghost",d:24}],half:{n:"Recover",t:"normal",heal:60,str:2}}};
const TRN="https://play.pokemonshowdown.com/sprites/trainers/";
/* Treinadores. two: manda dois ao mesmo tempo */
const TR={
trainer:{trn:"Caçador de Insetos",tr:TRN+"bugcatcher.png",mons:["weedle","butterfree"],g:45,q:"Meus insetos são os mais fortes da floresta!"},
joey:{trn:"Jovem Joey",tr:TRN+"youngster-gen3.png",mons:["rattata","raticate"],g:45,q:"Meu Rattata está no topo dos Rattatas!"},
grunt:{trn:"Recruta Rocket",tr:TRN+"teamrocketgruntm-gen3.png",mons:["zubat","koffing"],g:50,q:"Passa o Pokémon pra cá, pirralho!"},
jj:{trn:"Jessie e James",tr:TRN+"jessiejames-gen1.png",mons:["arbok","weezing"],two:1,g:75,q:"Prepare-se para a encrenca! Encrenca em dobro!"},
hiker:{trn:"Montanhista",tr:TRN+"hiker-gen3.png",mons:["graveler","machoke"],g:75,q:"Estas pedras me conhecem pelo nome."},
giovanni:{trn:"Giovanni",tr:TRN+"giovanni-gen3.png",mons:["persian","rhydon"],g:110,q:"A Equipe Rocket não perdoa intrometidos."},
agatha:{trn:"Agatha da Elite",tr:TRN+"agatha-gen3.png",mons:["golbat","gengar"],g:110,q:"Vou te mostrar como um treinador de verdade luta!"},
lance:{trn:"Lance da Elite",tr:TRN+"lance-gen3.png",mons:["dragonair","dragonite"],g:120,q:"Dragões são criaturas míticas. Duvida?"},
sabrina:{trn:"Sabrina",tr:TRN+"sabrina-gen3.png",mons:["kadabra","alakazam"],g:110,q:"Eu já tinha previsto a sua chegada."},
brock:{trn:"Brock",tr:TRN+"brock-gen3.png",mons:["geodude","onix"],g:80,ty:"rock",bd:"badge",mu:"boss",q:"Minha defesa de pedra é inabalável!",w:"Te subestimei e, por isso, perdi. Como prova da tua vitória, entrego-te a Insígnia da Rocha oficial da Liga Pokémon!"},
misty:{trn:"Misty",tr:TRN+"misty-gen3.png",mons:["staryu","starmie"],g:110,ty:"water",bd:"cascade",mu:"boss",q:"Minha estratégia é ataque total com Pokémon de Água!",w:"Você é forte mesmo... Tá bom! Aqui está a Insígnia da Cascata."},
surge:{trn:"Tenente Surge",tr:TRN+"ltsurge-gen3.png",mons:["magnemite","raichu"],g:110,ty:"electric",bd:"thunder",mu:"boss",q:"Ei, recruta! A eletricidade me salvou na guerra!",w:"Uau! Você é fera, recruta! Leva a Insígnia do Trovão!"},
erika:{trn:"Erika",tr:TRN+"erika-gen3.png",mons:["tangela","vileplume"],g:110,ty:"grass",bd:"rainbow",mu:"boss",q:"Ah... Que dia agradável. Quer lutar? Eu só trouxe Pokémon de Planta.",w:"Reconheço minha derrota. Você é muito forte. Aceite a Insígnia do Arco-Íris."},
blue:{trn:"Campeão Blue",tr:TRN+"blue-gen3.png",mons:["pidgeot","alakazam","?"],g:200,ty:null,mu:"champ",q:"Eu sou o Campeão! Sou o treinador mais forte do mundo!",w:"NÃO! Não pode ser! Você acabou com o meu melhor time! Meu reinado mal começou..."},
mewtwo:{trn:"???",tr:null,mons:["mewtwo"],g:0,ty:"psychic",mu:"secret",wild:1}};
/* o Campeão usa o inicial com vantagem sobre o seu */
const RIVAL={charmander:"blastoise",squirtle:"venusaur",bulbasaur:"charizard"};
const ACTS=[
{n:"Floresta de Viridian",bg:"a0",boss:["brock"],elite:["trainer","joey","grunt"],mu:"battle",
 easy:[["rattata"],["pidgey","pidgey"],["caterpie","weedle"],["zubat"]],
 wild:[["pidgey","pidgey","pidgey"],["spearow"],["nidoranm","nidoranf"],["sandshrew"],["jigglypuff"],["ekans"],["mankey"],["pikachu"],["paras"],["voltorb","rattata"]]},
{n:"Monte Lua",bg:"a1",boss:["misty","surge","erika"],elite:["jj","hiker","#snorlax"],mu:"battle2",
 easy:[["psyduck"],["diglett","diglett","diglett"],["krabby"],["poliwag","poliwag"]],
 wild:[["oddish","bellsprout"],["machop"],["gastly"],["growlithe"],["magnemite","magnemite"],["meowth"],["drowzee"],["cubone"],["tentacool"],["abra","poliwag"]]},
{n:"Estrada da Vitória",bg:"a2",boss:["blue"],elite:["giovanni","agatha","lance","sabrina","#gyarados"],mu:"battle3",
 easy:[["golbat","golbat"],["marowak"],["electabuzz"],["magmar"]],
 wild:[["haunter"],["kadabra"],["scyther"],["pinsir"],["tauros"],["dragonair"],["lapras"],["ponyta","ponyta"],["exeggutor"],["electrode","electrode"],["gloom","golbat"]]}];
/* Níveis de desafio: cada um soma com os anteriores */
const ASC=[
"Jornada normal.",
"Treinadores de elite têm 15% mais HP.",
"Inimigos selvagens têm 10% mais HP.",
"Descansar cura 30% em vez de 40%.",
"Chefes têm 15% mais HP.",
"O Poké Mart fica 20% mais caro.",
"Você começa com a carta Medo no deck.",
"Todos os inimigos começam com 1 de Força.",
"Você começa com 8 HP máximos a menos e sem cura completa ao evoluir."];
