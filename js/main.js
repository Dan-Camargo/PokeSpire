"use strict";
/* Tamanho da tela: o jogo é desenhado num palco fixo e escalado para caber.
 Em pé (celular), deitado baixo (celular) e grande (computador/tablet) têm palcos diferentes. */
const VP={w:1100,h:640,s:1,m:"desk"};
function layout(){
 const r=$("#root"),vw=r.clientWidth,vh=r.clientHeight;if(!vw||!vh)return;let s,w,h,m;
 if(vh>vw*1.02){m="port";s=Math.min(vw/420,vh/720);w=vw/s;h=vh/s}
 else if(vh<540){m="low";s=Math.min(vw/780,vh/400);w=vw/s;h=vh/s}
 else{m="desk";const aw=vw-20,ah=vh-20;s=Math.min(aw/1040,ah/600);w=aw/s;h=ah/s;w=Math.min(w,h*1.95);h=Math.min(h,w/1.35)}
 const ch=VP.m!=m||Math.abs(VP.w-w)>2||Math.abs(VP.h-h)>2;Object.assign(VP,{w,h,s,m});
 A.className="m-"+m;A.style.width=w+"px";A.style.height=h+"px";A.style.transform=`translate(-50%,-50%) scale(${s})`;
 if(ch&&UI.relayout)UI.relayout()}
addEventListener("resize",layout);addEventListener("orientationchange",()=>setTimeout(layout,250));
if(window.visualViewport)visualViewport.addEventListener("resize",layout);
if(window.ResizeObserver)new ResizeObserver(layout).observe($("#root"));
/* sem zoom de toque duplo nem menu de contexto por cima das cartas */
document.addEventListener("dblclick",e=>e.preventDefault());document.addEventListener("contextmenu",e=>{if(e.target.closest("#app"))e.preventDefault()});
document.addEventListener("gesturestart",e=>e.preventDefault());
layout();boot();
