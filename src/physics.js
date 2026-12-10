import {R} from './world.js';
// Rotating-frame toy dynamics (not yet a validated full inertial-frame integrator).
export function step(p,keys,dt){
 const r=Math.max(20,R-p.h),omega=Math.sqrt(p.gravity*9.80665/R);
 const acc=p.gravity*9.80665*r/R,boost=keys.Shift?3:1,thrust=p.jet?65*boost:16*boost;
 p.heading+=(Number(!!keys.d)-Number(!!keys.a))*dt*1.7;
 const move=Number(!!keys.w)-Number(!!keys.s);
 p.vt+=Math.cos(p.heading)*move*thrust*dt;
 p.vz+=Math.sin(p.heading)*move*thrust*dt;
 if(p.jet){
  p.vr+=(Number(!!keys[' '])-Number(!!keys.c))*90*boost*dt;
  p.vr*=Math.exp(-dt*1.4);p.vt*=Math.exp(-dt*1.2);p.vz*=Math.exp(-dt*1.2);
 }else{
  if(p.h<=2.1&&keys[' '])p.vr=7;
  p.vr+=(-acc-2*omega*p.vt-p.vt*p.vt/r)*dt;
  p.vt+=(2*omega*p.vr+p.vt*p.vr/r)*dt;
  if(p.h<=2.1){p.vt*=Math.exp(-dt*2);p.vz*=Math.exp(-dt*2);}
 }
 if(keys.b){p.vt*=Math.exp(-dt*7);p.vr*=Math.exp(-dt*7);p.vz*=Math.exp(-dt*7);}
 p.theta+=p.vt/r*dt;p.h+=p.vr*dt;p.z+=p.vz*dt;
 if(p.h<2){p.h=2;p.vr=Math.max(0,p.vr);}
 if(p.h>1980){p.h=1980;p.vr=Math.min(0,p.vr);}
 if(Math.abs(p.z)>240){p.z=Math.sign(p.z)*240;p.vz=0;}
}
export function reset(p){Object.assign(p,{theta:0,h:2,z:0,heading:0,pitch:0,vt:0,vr:0,vz:0});}
