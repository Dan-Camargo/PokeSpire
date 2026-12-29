"use strict";
/* Eventos do mapa. Cada opção devolve {m: texto, ...}:
 card carta ganha · rel item ganho · up/rm/dup escolher carta para melhorar/remover/duplicar · fight começar batalha · trap armadilha do TM */
const TRI=n=>TRN+n+".png",MON=n=>`https://play.pokemonshowdown.com/sprites/gen5ani/${n}.gif`;
const evCard=(r="rare")=>{const L=OFFER(ST[G.st].t).filter(id=>r=="any"||C[id].r==r);const c={id:pick(L)};gainCard(c);return c};
const evLose=v=>{const d=Math.min(v,G.hp-1);G.hp-=d;return d};
const EV=[
/* originais */
{k:"spring",u:"https://i.gifer.com/embedded/download/OWbN.gif",fb:"spring",x:"Você encontra uma fonte termal, algumas pessoas suspeitas estão tomando banho...",o:[
 {l:"Banhar-se (cura 30% do HP)",f:()=>({m:`Você aproveitou as águas com as idosas. (+${healG0(Math.ceil(G.max*.3))} HP)`})},
 {l:"Apenas meditar (melhora uma carta)",f:()=>({m:"Você decide não entrar na água. Elas parecem decepcionadas.",up:1})}]},
{k:"tm",u:"https://www.serebii.net/itemdex/sprites/sv/tm125.png",fb:"tm",x:"Você encontra um TM caído, mas parece ter algo preso a ele...",o:[
 {l:"Pegar (50% de ativar uma armadilha)",f:()=>{if(rnd()<.5)return{trap:1};return{m:"Você pega o TM e escapa em segurança.",card:evCard()}}},
 {l:"Sair",f:()=>({m:"Você decide não arriscar e segue seu caminho."})}]},
{k:"back",u:"https://static.wikia.nocookie.net/pokemon/images/c/c0/Backpacker_male_XY_artwork.png/revision/latest?cb=20250302151055",fb:"back",x:"Você encontra um mochileiro que diz ter uma carta rara. Ele a oferece para você.",o:[
 {l:"Comprar (20 Pokédollars)",can:()=>G.gold>=20,f:()=>{G.gold-=20;return{m:"O mochileiro agradece cordialmente.",card:evCard()}}},
 {l:"Sair",f:()=>({m:"O mochileiro desaparece num piscar de olhos..."})}]},
/* novos */
{k:"karp",u:MON("magikarp"),px:1,x:"Um homem se aproxima: \"Tenho uma oferta imperdível! Um Magikarp raríssimo, por apenas 40 Pokédollars! Sem devolução.\"",o:[
 {l:"Comprar o Magikarp (40 ₽)",can:()=>G.gold>=40&&!G.rel.includes("magikarp")&&!G.rel.includes("gyarados"),f:()=>{G.gold-=40;return{m:"Você comprou o Magikarp. Ele se debate, feliz. Talvez com algumas vitórias...",rel:"magikarp"}}},
 {l:"Recusar",f:()=>({m:"\"Você vai se arrepender!\", grita o homem."})}]},
{k:"oak",u:TRI("oak-gen3"),px:1,x:"O Professor Carvalho está perdido no mato com uma pilha de papéis. \"Ah, bem na hora! Posso te ajudar com a sua pesquisa.\"",o:[
 {l:"Pedir um treino (melhora 2 cartas ao acaso)",f:()=>{const u=upRandom(2);return{m:u.length?`Melhorou: ${u.map(nm).join(", ")}.`:"Suas cartas já estão no máximo!"}}},
 {l:"Pedir uma carta épica (perde 8 HP máximos)",f:()=>{G.max-=8;G.hp=Math.min(G.hp,G.max);return{m:"\"Cuidado com essa!\" A caminhada foi cansativa.",card:evCard("epic")}}},
 {l:"Pedir uma mesada (+45 ₽)",f:()=>{G.gold+=45;return{m:"\"Use com sabedoria!\" (+45 ₽)"}}}]},
{k:"snorlax",a:[1],u:MON("snorlax"),px:1,x:"Um Snorlax enorme dorme no meio do caminho. Ao lado dele tem uma mochila esquecida.",o:[
 {l:"Acordar o Snorlax (batalha difícil, ganha um item)",f:()=>({m:"Snorlax acordou, e acordou de mau humor!",fight:["elite",["snorlax"]]})},
 {l:"Pegar a mochila de fininho (60% de dar certo)",f:()=>{if(rnd()<.6){const p=rollPot();gainPot(p);G.gold+=30;return{m:`Deu certo! Você achou ${POT[p].n} e 30 ₽.`}}return{m:`Snorlax virou de lado, bem em cima de você. (-${evLose(12)} HP)`}}},
 {l:"Dar a volta",f:()=>({m:"Você dá a volta em silêncio."})}]},
{k:"corner",u:TRI("rocker-gen3"),px:1,x:"Um cassino clandestino da Equipe Rocket. A máquina de caça-níqueis pisca para você.",o:[
 {l:"Apostar 25 ₽",can:()=>G.gold>=25,f:()=>{G.gold-=25;const r=rnd();if(r<.45)return{m:"Cereja, limão, Voltorb. Nada."};if(r<.8){G.gold+=60;return{m:"Três Pikachus! (+60 ₽)"}}if(r<.95){G.gold+=110;return{m:"BAR BAR BAR! (+110 ₽)"}}return{m:"Sete, sete, SETE! O prêmio é um item!",rel:rollRel(.7)}}},
 {l:"Procurar o interruptor atrás do pôster",f:()=>{if(rnd()<.5)return{m:"Você achou a passagem secreta e uma caixa de contrabando!",rel:rollRel(.2)};return{m:"Um capanga Rocket te pegou no flagra!",fight:["fight",G.act?["golbat"]:["ekans"]]}}},
 {l:"Ir embora",f:()=>({m:"A casa sempre ganha. Você sai com o bolso intacto."})}]},
{k:"daycare",u:TRI("beauty-gen3"),px:1,x:"Uma moça cuida de Pokémon e de golpes esquecidos. \"Quer deixar alguma coisa comigo?\"",o:[
 {l:"Deixar uma carta (remove do deck)",can:()=>G.deck.length>5,f:()=>({m:"\"Vou cuidar bem dela!\"",rm:1})},
 {l:"Só descansar um pouco (+10 HP)",f:()=>({m:`Vocês tomam um chá. (+${healG0(10)} HP)`})}]},
{k:"ditto",u:MON("ditto"),px:1,x:"Um Ditto te encara, sorridente. Ele começa a tremer e a mudar de forma...",o:[
 {l:"Mostrar uma carta (duplica)",f:()=>({m:"Ditto usou Transform!",dup:1})},
 {l:"Fazer careta",f:()=>{G.gold+=15;return{m:"Ditto ri tanto que derruba 15 ₽."}}}]},
{k:"fossil",a:[1,2],u:TRI("scientist-gen3"),px:1,x:"Um cientista protege dois fósseis. \"Pode levar um. Um só! O outro é meu.\"",o:[
 {l:"Fóssil Helix (2 de Proteção por turno)",f:()=>({m:"Todos saúdem o Helix.",rel:"helix"})},
 {l:"Fóssil Dome (1 de Força a cada 3 turnos)",f:()=>({m:"O Dome é frio e pesado.",rel:"dome"})}]},
{k:"chansey",u:MON("chansey"),px:1,x:"Uma Chansey selvagem oferece um ovo branquinho com um sorriso.",o:[
 {l:"Comer o ovo (+6 de HP máximo)",f:()=>{G.max+=6;G.hp+=6;return{m:"Que delícia! (+6 de HP máximo)"}}},
 {l:"Pedir um abraço (cura metade do HP)",f:()=>({m:`Quentinho. (+${healG0(Math.ceil(G.max*.5))} HP)`})}]},
{k:"tower",a:[1,2],u:MON("cubone"),px:1,x:"Na Torre Pokémon, um Cubone chora diante de um túmulo. O ar gela e uma voz sussurra: \"SAIA DAQUI...\"",o:[
 {l:"Consolar o Cubone (perde 10 HP, ganha um item)",f:()=>{const d=evLose(10);return{m:`O fantasma atravessa você (-${d} HP), vê o Cubone sorrindo e vai em paz.`,rel:rollRel(.6)}}},
 {l:"Pegar as oferendas (+70 ₽ e a carta Medo)",f:()=>{G.gold+=70;gainCard({id:"medo"});return{m:"Você sente um olhar nas costas. Para sempre. (+70 ₽)",card:{id:"medo"}}}},
 {l:"Sair em silêncio",f:()=>({m:"Você faz uma reverência e sai."})}]},
{k:"bill",u:TRI("bill-gen3"),px:1,x:"Bill está preso no teletransportador, metade gente, metade Clefairy. \"Me ajuda? Eu troco uma carta sua por outra melhor!\"",o:[
 {l:"Trocar uma carta ao acaso por uma rara",f:()=>{const L=G.deck.filter(c=>C[c.id].r!="epic"),c=pick(L.length?L:G.deck);G.deck.splice(G.deck.indexOf(c),1);return{m:`Você entregou ${nm(c)}. A máquina apita...`,card:evCard("rare")}}},
 {l:"Apertar o botão vermelho (ajuda o Bill)",f:()=>{G.gold+=30;return{m:"Bill volta ao normal e te dá 30 ₽ de agradecimento."}}}]},
{k:"dojo",u:TRI("blackbelt-gen3"),px:1,x:"Um mestre de caratê bloqueia a ponte. \"Só passa quem aguentar o meu treino!\"",o:[
 {l:"Aceitar o treino (perde 9 HP, melhora 2 cartas)",can:()=>G.hp>9,f:()=>{const d=evLose(9);return{m:`Doeu! (-${d} HP) Mas valeu.`,up:2}}},
 {l:"Pagar a passagem (15 ₽)",can:()=>G.gold>=15,f:()=>{G.gold-=15;return{m:"\"Hmpf. Dinheiro também é uma técnica.\""}}},
 {l:"Pular no rio (perde 4 HP)",f:()=>({m:`Água gelada. (-${evLose(4)} HP)`})}]},
{k:"item",u:TRI("fisherman-gen3"),px:1,x:"Um pescador aponta para uma Poké Bola brilhando no chão. \"Aquilo ali? Sei não, rapaz. Ontem uma explodiu.\"",o:[
 {l:"Abrir (pode ser um Voltorb)",f:()=>{if(rnd()<.6)return{m:"Era um item de verdade!",rel:rollRel(.25)};return{m:"A Poké Bola abriu os olhos!",fight:["fight",G.act>1?["electrode"]:["voltorb"]]}}},
 {l:"Pescar com ele",f:()=>{const p=rollPot();return gainPot(p)?{m:`Você fisgou ${POT[p].n}!`}:{m:`Uma tarde tranquila. (+${healG0(8)} HP)`}}}]},
{k:"mew",a:[2],u:MON("mew"),px:1,x:"Algo rosado flutua entre as árvores. Mew olha para você, curioso, e estende a patinha.",o:[
 {l:"Tocar a patinha (carta épica melhorada)",f:()=>{const L=OFFER(ST[G.st].t).filter(id=>C[id].r=="epic"),c={id:pick(L),up:true};gainCard(c);return{m:"Um calor percorre seu corpo. Mew some, rindo.",card:c}}},
 {l:"Só observar (cura tudo)",f:()=>({m:`Você nunca se sentiu tão bem. (+${healG0(G.max)} HP)`})}]}];
const evPickOne=()=>{const L=EV.filter(e=>!e.a||e.a.includes(G.act));return pickFresh(L,G.seenEv,e=>e.k)};
