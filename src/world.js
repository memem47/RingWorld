export const R=2000,WIDTH=500,TAU=Math.PI*2;
export const zones=['居住区','森林区','湖・水源区','農業区','工業区','中央港連絡区'];
export const colors=['#75985b','#4b8154','#427f9d','#9ba55e','#888b7e','#77948a'];
export const zone=t=>Math.floor(((t%TAU+TAU)%TAU)/TAU*6)%6;
export const seed=n=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};
export const world=(t,z,h=0)=>[(R-h)*Math.cos(t),(R-h)*Math.sin(t),z];
export function makeObjects(){
 const objects=[];
 for(let i=0;i<950;i++){
  const t=seed(i*7)*TAU,z=(seed(i*7+1)-.5)*440,k=zone(t),v=seed(i*7+2);
  if(k===2)continue;
  if(k===0||k===4||k===5)objects.push({t,z,type:'building',w:8+v*20,l:8+seed(i+81)*18,h:12+seed(i+91)*(k===4?45:65),color:k===4?'#9aa3a5':'#c0c9c2'});
  else objects.push({t,z,type:'tree',h:5+v*14,w:3+v*5});
 }
 for(let i=0;i<100;i++)objects.push({t:i*TAU/100,z:-220,type:'lamp',h:10,w:1});
 return objects;
}
