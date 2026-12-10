import {R,zones,zone} from './world.js';
import {step,reset} from './physics.js';
import {createRenderer} from './renderer.js';
const root=document.querySelector('#rw'),c=document.querySelector('#world'),$=id=>document.getElementById(id);
const renderer=createRenderer(c);
const p={theta:0,h:2,z:0,heading:0,pitch:0,vt:0,vr:0,vz:0,jet:true,gravity:1};
let overview=false,hour=12,keys={},last=0,drag=null;
function frame(t){
 const dt=Math.min(.035,(t-last)/1000||0);last=t;step(p,keys,dt);
 renderer.render(p,overview,hour);
 $('grav').textContent=(p.gravity*(R-p.h)/R).toFixed(2)+' G';
 $('alt').textContent=Math.max(0,Math.round(p.h-2)).toLocaleString()+' m';
 $('vel').textContent=Math.round(Math.hypot(p.vt,p.vr,p.vz))+' m/s';
 $('clock').textContent=String(Math.floor(hour)%24).padStart(2,'0')+':'+String(Math.floor(hour%1*60)).padStart(2,'0');
 $('loc').textContent=p.h>1800?'中央・微小重力区':p.h>300?'上空 / '+zones[zone(p.theta)]:zones[zone(p.theta)];
 requestAnimationFrame(frame);
}
function normalizedKey(e){return e.key.length===1?e.key.toLowerCase():e.key;}
document.addEventListener('keydown',e=>{if(['INPUT','TEXTAREA'].includes(document.activeElement?.tagName))return;const k=normalizedKey(e);keys[k]=true;if([' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k))e.preventDefault();});
document.addEventListener('keyup',e=>{keys[normalizedKey(e)]=false;});
window.addEventListener('blur',()=>{keys={};});
c.addEventListener('pointerdown',e=>{c.focus();drag=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId);$('msg').textContent='';});
c.addEventListener('pointermove',e=>{if(!drag)return;p.heading+=(e.clientX-drag[0])*.006;p.pitch=Math.max(-1.48,Math.min(1.48,p.pitch-(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY];});
c.addEventListener('pointerup',()=>drag=null);c.addEventListener('pointercancel',()=>drag=null);
root.querySelectorAll('[data-key]').forEach(b=>{b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys[b.dataset.key]=true;$('msg').textContent='';});for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>keys[b.dataset.key]=false);});
$('first').onclick=()=>{overview=false;$('first').classList.add('active');$('map').classList.remove('active');};
$('map').onclick=()=>{overview=true;$('map').classList.add('active');$('first').classList.remove('active');};
$('jet').onclick=()=>{p.jet=!p.jet;$('jet').textContent='飛行 '+(p.jet?'ON':'OFF');$('jet').classList.toggle('active',p.jet);};
$('brake').onclick=()=>{p.vt=p.vr=p.vz=0;};
$('hub').onclick=()=>{p.h=1980;p.vt=p.vr=p.vz=0;p.jet=true;p.pitch=-.6;$('jet').textContent='飛行 ON';$('jet').classList.add('active');$('msg').textContent='中央付近：飛行OFFで落下実験';};
$('reset').onclick=()=>{reset(p);$('msg').textContent='';};
$('g').oninput=e=>{p.gravity=+e.target.value/100;$('gv').textContent=p.gravity.toFixed(2)+' G';};
$('day').oninput=e=>hour=+e.target.value;
requestAnimationFrame(frame);
