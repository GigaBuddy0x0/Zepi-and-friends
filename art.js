// Original expedition illustrations, rendered locally without image downloads.
function hash(x,y){
 let h=Math.imul(x,374761393)+Math.imul(y,668265263);
 h=Math.imul(h^(h>>>13),1274126177); return ((h^(h>>>16))>>>0)/4294967296;
}
function noise(x,y){
 const i=Math.floor(x),j=Math.floor(y);
 let a=x-i,b=y-j; a=a*a*(3-2*a);b=b*b*(3-2*b);
 const u=hash(i,j)*(1-a)+hash(i+1,j)*a,v=hash(i,j+1)*(1-a)+hash(i+1,j+1)*a;
 return u*(1-b)+v*b;
}
function terrain(x,y){return noise(x,y)*.51+noise(x*2,y*2)*.28+noise(x*5,y*5)*.14+noise(x*13,y*13)*.07}
const planetCache=[];
function planet(n){
 if(planetCache[n])return planetCache[n];
 const c=document.createElement('canvas'),s=220;c.width=c.height=s;
 const ctx=c.getContext('2d'),im=ctx.createImageData(s,s);
 const palette=[[36,113,200],[201,91,49],[42,134,115],[119,75,179],[182,132,67]][n];
 for(let y=0;y<s;y++)for(let x=0;x<s;x++){
 const a=(x+.5-s/2)/(s/2-2),b=(y+.5-s/2)/(s/2-2),d=a*a+b*b;if(d>1)continue;
 const z=Math.sqrt(1-d),u=Math.atan2(a,z),v=Math.asin(b),t=terrain(u*4+10*n+12,v*4+22);
 const light=Math.max(.035,-a*.5-b*.65+z*.43),rim=Math.pow(1-z,3)*Math.max(0,.35-a*.4-b*.5);
 const streak=Math.sin(v*28+u*3+t*12)*.12+Math.sin(v*70+t*18)*.06;
 let p=palette,relief=.56+t*.7;
 if(n===0||n===2){if(t>.51)p=n===0?[76,154,166]:[119,159,115];if(terrain(u*6+v*2+8,v*9+t*2)>.60)p=[170,193,213];}
 else relief+=streak*(n===1?.6:1.9);
 const k=(y*s+x)*4;
 for(let j=0;j<3;j++)im.data[k+j]=p[j]*relief*(light*1.35+.10)+rim*(j===0?135:190)+hash(x,y)*6;
 im.data[k+3]=255*Math.min(1,(1-d)*s/2);
 }
 ctx.putImageData(im,0,0);planetCache[n]=c;return c;
}
// Landscape plate for the opening spread. Every mark is static.
function landscape(ctx,w,h){
 ctx.fillStyle='#b9b9d1';
 ctx.fillRect(0,0,w,h);
 ctx.save();
 ctx.strokeStyle='#777b99';
 ctx.lineWidth=.85;
 for(let i=0;i<2;i++){
  ctx.beginPath();
  ctx.ellipse(w*.55,h*.29,w*(.72+i*.26),h*(.27+i*.12),-.31,0,Math.PI*2);
  ctx.stroke();
 }
 for(let i=0;i<50;i++){
  const x=hash(i,8)*w,y=hash(i,17)*h*.77;
  ctx.fillStyle='#686d88';
  ctx.fillRect(x,y,1.4,1.4);
  if(i%13===0){ctx.fillRect(x-2,y,5,1);ctx.fillRect(x,y-2,1,5)}
 }
 // A distant moon, shaded with the linework of a printed atlas.
 const mx=w*.20,my=h*.24,mr=Math.min(w,h)*.085;
 ctx.save();
 ctx.beginPath();ctx.arc(mx,my,mr,0,Math.PI*2);ctx.clip();
 ctx.fillStyle='#ebeadf';ctx.fillRect(mx-mr,my-mr,mr*2,mr*2);
 ctx.strokeStyle='#868ba0';
 for(let i=-mr;i<mr*2;i+=3){
  ctx.beginPath();ctx.moveTo(mx+i,my-mr);
  ctx.quadraticCurveTo(mx+i-mr*.65,my,mx+i+mr*.8,my+mr);ctx.stroke();
 }
 ctx.restore();
 for(let layer=0;layer<3;layer++){
  ctx.beginPath();ctx.moveTo(0,h);
  for(let x=0;x<=w+2;x+=2){
   const u=x/w,ridge=terrain(u*5+layer*7,4)*.26+noise(u*30,layer)*.055;
   ctx.lineTo(x,h*(.90+layer*.095-ridge+.10*Math.sin(u*6+layer*.7)));
  }
  ctx.lineTo(w,h);ctx.fillStyle=['#9899b2','#70778f','#424a62'][layer];ctx.fill();
 }
 ctx.restore();
}
function scene(canvas){
 const w=canvas.clientWidth,h=canvas.clientHeight;
 if(!w||!h)return;
 const scale=Math.min(devicePixelRatio,2);
 canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
 const ctx=canvas.getContext('2d');ctx.scale(scale,scale);
 if(canvas.hasAttribute('data-hero')){landscape(ctx,w,h);return}
 const n=Number(canvas.dataset.planet),r=Math.min(w*.24,h*[.36,.28,.33,.31,.36][n]),x=w*.5,y=h*.5;
 ctx.drawImage(planet(n),x-r,y-r,r*2,r*2);
 if(n===3||n===4){
  ctx.save();ctx.translate(x,y);ctx.rotate(-.30);
  for(let i=0;i<9;i++){
   ctx.beginPath();ctx.ellipse(0,0,r*(1.18+i*.052),r*(.27+i*.012),0,0,Math.PI);
   ctx.strokeStyle=stations[n].color+(i%3?'86':'40');ctx.lineWidth=r*.023;ctx.stroke();
  }
  ctx.restore();
 }
}
const sceneObserver=new ResizeObserver(entries=>entries.forEach(e=>scene(e.target)));
function illustrate(){sceneObserver.disconnect();document.querySelectorAll('canvas').forEach(c=>sceneObserver.observe(c))}