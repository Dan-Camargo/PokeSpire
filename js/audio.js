"use strict";
/* Música, gritos e efeitos. A música só baixa quando toca pela primeira vez (economiza dados no celular). */
const AU="https://play.pokemonshowdown.com/audio/";
const TRK={map:"xd-miror-b",event:"colosseum-miror-b",battle:"hgss-kanto-trainer",battle2:"hgss-johto-trainer",battle3:"oras-trainer",elite:"dpp-trainer",boss:"bw2-kanto-gym-leader",champ:"bw-rival",secret:"spl-elite4"};
const OPT=Object.assign({mus:.6,sfx:.8,speed:1,shake:1},META.opt);META.opt=OPT;
const MUS={};let curM=null,started=false,AC=null;
function getM(k){if(!MUS[k]){const a=new Audio();a.loop=true;a.preload="none";a.volume=0;a.src=AU+TRK[k]+".mp3";MUS[k]=a}return MUS[k]}
/* No iPhone o volume não muda por código, então o fade termina por tempo e pausa a faixa de verdade. */
function fade(a,to,pause){clearInterval(a._f);let n=0;const from=a.volume;a._f=setInterval(()=>{n++;try{a.volume=cl(from+(to-from)*n/10,0,1)}catch(e){}if(n>=10){clearInterval(a._f);if(pause)a.pause()}},50)}
function music(k){curM=k;if(!started)return;const on=OPT.mus>0&&!document.hidden;
 for(const n in MUS)if(n!=k||!on)if(!MUS[n].paused)fade(MUS[n],0,true);
 if(on&&k){const a=getM(k);clearInterval(a._f);const p=a.play();if(p)p.catch(()=>{});fade(a,OPT.mus*.55)}}
document.addEventListener("visibilitychange",()=>music(curM));
const unlock=()=>{if(started)return;started=true;try{AC=new(window.AudioContext||window.webkitAudioContext)();AC.resume&&AC.resume()}catch(e){}music(curM)};
addEventListener("pointerup",unlock,{capture:true});addEventListener("keydown",unlock,{capture:true});
function sfx(k){if(!OPT.sfx||!started||!AC)return;try{if(AC.state=="suspended")AC.resume();const t=AC.currentTime,V=OPT.sfx;
 const tone=(f,d,ty,t0,v,f2)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t+t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+t0+d);g.gain.setValueAtTime(v*V,t+t0);g.gain.exponentialRampToValueAtTime(.001,t+t0+d);o.connect(g);g.connect(AC.destination);o.start(t+t0);o.stop(t+t0+d)};
 const noise=(d,v,hp)=>{const n=AC.createBuffer(1,AC.sampleRate*d,AC.sampleRate),b=n.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=(Math.random()*2-1)*(1-i/b.length);const s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();f.type=hp?"highpass":"lowpass";f.frequency.value=hp||1800;s.buffer=n;g.gain.value=v*V;s.connect(f);f.connect(g);g.connect(AC.destination);s.start(t)};
 ({hit:()=>{tone(240,.2,"sawtooth",0,.2,50);noise(.12,.25)},super:()=>{tone(320,.26,"sawtooth",0,.24,40);tone(640,.14,"square",.02,.08,120);noise(.2,.34)},weak:()=>{tone(160,.14,"triangle",0,.2,70)},
 fire:()=>{noise(.34,.28);tone(180,.3,"sawtooth",0,.08,60)},water:()=>{noise(.3,.2,900);tone(700,.25,"sine",0,.1,260)},grass:()=>{noise(.2,.16,2400);tone(420,.16,"triangle",.03,.1,760)},electric:()=>{tone(1400,.08,"square",0,.09,300);tone(1700,.08,"square",.09,.09,280);tone(1200,.12,"square",.18,.09,200)},
 poison:()=>{tone(220,.12,"square",0,.07,140);tone(180,.16,"square",.1,.07,110)},
 buff:()=>{tone(520,.12,"square",0,.08);tone(780,.2,"square",.09,.08)},debuff:()=>{tone(420,.14,"square",0,.07);tone(280,.22,"square",.1,.07)},
 heal:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.25,"triangle",i*.1,.12)),clang:()=>{[1250,1870,2640,3300].forEach((f,i)=>tone(f,.5-i*.08,"square",0,.05-i*.009));tone(420,.3,"sine",0,.12)},
 shuffle:()=>{for(let i=0;i<6;i++)tone(700+i*70,.05,"triangle",i*.045,.07)},draw:()=>noise(.05,.1,3000),faint:()=>tone(500,.6,"square",0,.1,60),coin:()=>{tone(988,.08,"square",0,.07);tone(1319,.3,"square",.08,.07)},
 win:()=>[523,523,523,698,880].forEach((f,i)=>tone(f,i==4?.6:.14,"square",[0,.12,.24,.36,.52][i],.08)),lose:()=>[392,370,349,330].forEach((f,i)=>tone(f,.4,"triangle",i*.28,.13)),
 evo:()=>{for(let i=0;i<14;i++)tone(300+i*60,.12,"square",i*.16,.05)}}[k]||(()=>tone(660,.05,"square",0,.05)))()}catch(e){}}
function cry(n){if(!OPT.sfx||!started)return;try{const a=new Audio(AU+"cries/"+n+".mp3");a.volume=OPT.sfx*.55;a.play().catch(()=>{})}catch(e){}}
