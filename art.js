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
function scene(canvas){
 const w=canvas.width=canvas.clientWidth* Math.min(devicePixelRatio,1.5),h=canvas.height=canvas.clientHeight*Math.min(devicePixelRatio,1.5);
 if(!w||!h)return;
 const ctx=canvas.getContext('2d'),hero=canvas.hasAttribute('data-hero'),n=Number(canvas.dataset.planet||0);
 let grad=ctx.createLinearGradient(0,0,w,h);grad.addColorStop(0,hero?'#0c1527':'#111b2b');grad.addColorStop(.64,hero?'#1e254e':'#101729');grad.addColorStop(1,hero?'#242348':'#121b2c');ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
 // Soft dust clouds across the orbital background.
 for(let i=0;i<38;i++){const x=w*(hero?.40+hash(i,8)*.72:hash(i,8)),y=h*(.2+hash(i,3)*.74),r=h*(.09+hash(i,2)*.35);grad=ctx.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,hero?'rgba(130,100,204,.09)':'rgba(98,116,169,.06)');grad.addColorStop(1,'transparent');ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,2*r,2*r);}
 for(let i=0;i<w*h/240;i++){const x=hash(i,24)*w,y=hash(i,15)*h;ctx.fillStyle='rgba(200,218,255,'+(.18+hash(i,5)*.66)+')';ctx.beginPath();ctx.arc(x,y,.37+hash(i,7)*.9,0,Math.PI*2);ctx.fill();if(i%91===0){ctx.fillRect(x-3,y-.47,6,.94);ctx.fillRect(x-.47,y-3,.94,6)}}
 if(hero){
 for(let layer=0;layer<3;layer++){ctx.beginPath();ctx.moveTo(0,h);for(let x=0;x<=w+3;x+=3){const v=x/w;const mountain=terrain(v*7+layer*7,4)*.26+noise(v*31,layer)*.07;ctx.lineTo(x,h*(1.02+layer*.061-mountain-(Math.cos(v*10+layer)*.5+.5)*.08))}ctx.lineTo(w,h);ctx.fillStyle=['#49416c','#302f50','#1d233a'][layer];ctx.fill()}
 grad=ctx.createLinearGradient(0,0,w,0);grad.addColorStop(0,'rgba(9,17,32,.97)');grad.addColorStop(.39,'rgba(10,18,33,.84)');grad.addColorStop(.68,'transparent');ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
 }else{
 const r=Math.min(w*.27,h*.38),x=w*.51,y=h*.52;
 grad=ctx.createRadialGradient(x,y,r*.84,x,y,r*1.6);grad.addColorStop(0,stations[n].color+'32');grad.addColorStop(1,'transparent');ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
 ctx.save();ctx.translate(x,y);ctx.rotate(-.30);ctx.strokeStyle=stations[n].color+'42';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(0,0,r*1.64,r*.41,0,0,Math.PI*2);ctx.stroke();ctx.restore();
 ctx.drawImage(planet(n),x-r,y-r,r*2,r*2);
 if(n===3||n===4){ctx.save();ctx.translate(x,y);ctx.rotate(-.30);for(let i=0;i<9;i++){ctx.beginPath();ctx.ellipse(0,0,r*(1.18+i*.052),r*(.27+i*.012),0,0,Math.PI);ctx.strokeStyle=stations[n].color+(i%3?'86':'40');ctx.lineWidth=r*.023;ctx.stroke()}ctx.restore()}
 }
}
const sceneObserver=new ResizeObserver(entries=>entries.forEach(e=>scene(e.target)));
function illustrate(){sceneObserver.disconnect();document.querySelectorAll('canvas').forEach(c=>sceneObserver.observe(c))}
