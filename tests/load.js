/* Carrega as regras do jogo no Node, sem navegador. */
const fs=require("fs"),path=require("path"),vm=require("vm");
module.exports=()=>{const dir=path.join(__dirname,"..","js");
 const src=["assets","core","art","cards","items","enemies","battle","run","events"].map(f=>fs.readFileSync(path.join(dir,f+".js"),"utf8").replace(/^"use strict";/,"")).join("\n");
 const mem={};const localStorage={getItem:k=>mem[k]??null,setItem:(k,v)=>{mem[k]=String(v)},removeItem:k=>{delete mem[k]}};
 const x=`;({get G(){return G},set G(v){G=v},get B(){return B},set B(v){B=v},set SIM(v){SIM=v},get META(){return META},
 E,TR,ACTS,C,SVG,IMG,REL,POT,ST,EV,KW,ASC,ACH,ROWS,runNew,actStart,genMap,enterNode,reach,startNodeBattle,battleWon,evolve,shopMake,restHp,rmPrice,finish,gainCard,gainRel,gainPot,rollRel,evPickOne,battleStart,playCard,endTurn,whyNot,st,nm,ctext,tgtOf,isAtk,canUp,intentOf,intentTip,cardDmg,preview,alive,mkP,addSt,cleanse,healG,drawN,mult,multP,hasSave,save,hash,OFFER,evLose,healG0,TN,TNUM})`;
 return vm.runInNewContext(src+x,{localStorage,console,encodeURIComponent,Math,Date,JSON})};
