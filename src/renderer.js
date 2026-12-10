import {R,TAU,colors,zone,zones,seed,world,makeObjects} from './world.js';
const add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,s)=>a.map(v=>v*s),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const objects=makeObjects();
export function createRenderer(canvas){
 const ctx=canvas.getContext('2d');let CW,CH,eye,forward,right,up,focal,faces,night;
 function resize(){const rect=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),w=Math.round(rect.width*d),h=Math.round(rect.height*d);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}CW=canvas.width;CH=canvas.height;}
 function project(p){const d=p.map((v,i)=>v-eye[i]),dep=dot(d,forward);return {x:CW/2+dot(d,right)*focal/Math.max(dep,.1),y:CH*.48-dot(d,up)*focal/Math.max(dep,.1),d:dep};}
 function shade(hex,s){const n=parseInt(hex.slice(1),16);return 'rgb('+[n>>16,(n>>8)&255,n&255].map(v=>Math.round(Math.max(0,Math.min(255,v*s)))).join(',')+')';}
 function poly(points,color,light=1){
  const pp=points.map(project),out=[];
  for(let i=0;i<pp.length;i++){
   const a=pp[i],b=pp[(i+1)%pp.length],A=points[i],B=points[(i+1)%points.length];
   if(a.d>=1)out.push(a);
   if((a.d>=1)!==(b.d>=1)){const t=(1-a.d)/(b.d-a.d);out.push(project(A.map((v,j)=>v+(B[j]-v)*t)));}
  }
  if(out.length<3)return;
  faces.push({p:out,d:pp.reduce((s,v)=>s+v.d,0)/pp.length,color:shade(color,light*night)});
 }
 function cube(t,z,w,l,h,col){
  const a=t-l/2/R,b=t+l/2/R,x=z-w/2,y=z+w/2;
  const p=[world(a,x),world(b,x),world(b,y),world(a,y)],q=[world(a,x,h),world(b,x,h),world(b,y,h),world(a,y,h)];
  for(let i=0;i<4;i++)poly([p[i],p[(i+1)%4],q[(i+1)%4],q[i]],col,.68+i*.09);
  poly(q,col,1.15);
 }
 function mini(x,y,r,p){
  ctx.save();ctx.translate(x,y);ctx.fillStyle='#08131dcc';ctx.beginPath();ctx.arc(0,0,r+8,0,TAU);ctx.fill();
  for(let i=0;i<6;i++){ctx.strokeStyle=colors[i];ctx.lineWidth=r*.13;ctx.beginPath();ctx.arc(0,0,r,i*TAU/6,(i+1)*TAU/6-.025);ctx.stroke();}
  ctx.strokeStyle='#8da5b580';ctx.lineWidth=1;for(let i=0;i<6;i++){const a=i*TAU/6;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(r*Math.cos(a),r*Math.sin(a));ctx.stroke();}
  ctx.fillStyle='#ffe5a3';ctx.beginPath();ctx.arc(0,0,r*.07,0,TAU);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(Math.cos(p.theta)*r*(1-p.h/R),Math.sin(p.theta)*r*(1-p.h/R),Math.max(3,r*.025),0,TAU);ctx.fill();ctx.restore();
 }
 function draw3d(p,hour){
  night=.22+.78*Math.max(0,Math.sin((hour-6)/12*Math.PI));
  const sky=ctx.createLinearGradient(0,0,0,CH);sky.addColorStop(0,shade('#4d91bd',night));sky.addColorStop(.65,shade('#b5d9e5',night));sky.addColorStop(1,shade('#8aafb8',night));ctx.fillStyle=sky;ctx.fillRect(0,0,CW,CH);
  const radial=[Math.cos(p.theta),Math.sin(p.theta),0],tangent=[-Math.sin(p.theta),Math.cos(p.theta),0],axial=[0,0,1],U=mul(radial,-1);
  eye=world(p.theta,p.z,p.h);const F=add(mul(tangent,Math.cos(p.heading)),mul(axial,Math.sin(p.heading)));
  forward=add(mul(F,Math.cos(p.pitch)),mul(U,Math.sin(p.pitch)));
  up=add(mul(U,Math.cos(p.pitch)),mul(F,-Math.sin(p.pitch)));
  right=add(mul(axial,Math.cos(p.heading)),mul(tangent,-Math.sin(p.heading)));focal=CW*.78;faces=[];
  const N=180;
  for(let i=0;i<N;i++){
   const a=i*TAU/N,b=(i+1)*TAU/N,k=zone(a),col=colors[k],s=.94+seed(i)*.12;
   for(let j=0;j<8;j++){
    const x=-250+j*62.5,y=x+62.5;
    let cc=(j===3||j===4)?'#b0aa91':col;
    if(k===2&&j!==3&&j!==4)cc='#4d91ae';
    poly([world(a,x),world(b,x),world(b,y),world(a,y)],cc,s);
   }
   for(const side of [-1,1]){
    const z=side*250;
    poly([world(a,z),world(b,z),world(b,z,75),world(a,z,75)],'#9baeb5',.85);
   }
  }
  for(const o of objects){
   const op=project(world(o.t,o.z,o.h/2));
   if(op.d< -30||op.x< -200||op.x>CW+200||op.y< -200||op.y>CH+200)continue;
   if(o.type==='building')cube(o.t,o.z,o.w,o.l,o.h,o.color);
   else if(o.type==='tree'){
    const a=o.t-o.w/R,b=o.t+o.w/R,top=world(o.t,o.z,o.h),base=[world(a,o.z-o.w,3),world(b,o.z-o.w,3),world(b,o.z+o.w,3),world(a,o.z+o.w,3)];
    for(let i=0;i<4;i++)poly([base[i],base[(i+1)%4],top],'#36784c',.8+i*.09);
   }else cube(o.t,o.z,.7,.7,10,'#c0d1d6');
  }
  for(let k=0;k<6;k++){const a=k*TAU/6,b=a+.007;
   poly([world(a,-12,0),world(b,-12,0),world(b,-12,1980),world(a,-12,1980)],'#a9b9c2',.9);
   poly([world(a,12,0),world(b,12,0),world(b,12,1980),world(a,12,1980)],'#d0d9d9',1);
  }
  faces.sort((a,b)=>b.d-a.d);
  for(const f of faces){ctx.beginPath();ctx.moveTo(f.p[0].x,f.p[0].y);for(const q of f.p.slice(1))ctx.lineTo(q.x,q.y);ctx.closePath();ctx.fillStyle=f.color;ctx.fill();}
  const sun=project([0,0,0]);if(sun.d>1){
   const r=Math.min(65,Math.max(8,focal*28/sun.d)),g=ctx.createRadialGradient(sun.x,sun.y,0,sun.x,sun.y,r*3);
   g.addColorStop(0,'#fffde6');g.addColorStop(.3,'#ffe7a0cc');g.addColorStop(1,'#fff1a000');ctx.fillStyle=g;ctx.fillRect(sun.x-r*3,sun.y-r*3,r*6,r*6);
  }
  ctx.strokeStyle='#ffffff80';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(CW/2-6,CH*.48);ctx.lineTo(CW/2+6,CH*.48);ctx.moveTo(CW/2,CH*.48-6);ctx.lineTo(CW/2,CH*.48+6);ctx.stroke();
  mini(CW-65,CH-65,47,p);
 }
 function drawMap(p){
  ctx.fillStyle='#08121e';ctx.fillRect(0,0,CW,CH);
  for(let i=0;i<180;i++){ctx.fillStyle='rgba(200,220,255,'+(.2+seed(i)*.6)+')';ctx.fillRect(seed(i+800)*CW,seed(i+900)*CH,1.3,1.3);}
  const r=Math.min(CW,CH)*.3,x=CW/2,y=CH/2;mini(x,y,r,p);
  ctx.font='12px system-ui';ctx.textAlign='center';ctx.fillStyle='#d8e7ef';
  for(let i=0;i<6;i++){const a=(i+.5)*TAU/6;ctx.fillText(zones[i],x+(r+23)*Math.cos(a),y+(r+23)*Math.sin(a));}
  ctx.fillText('人工太陽 / 中央港',x,y+20);ctx.textAlign='left';ctx.fillStyle='#9eb5c6';ctx.fillText('白い点：プレイヤー',12,CH-18);
 }
 return {render(p,overview,hour){resize();if(overview)drawMap(p);else draw3d(p,hour);}};
}
