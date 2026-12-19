// Abstract mathematical illustrations, with no patient or experimental data.
(()=>{
const {PI,sin,cos,exp,sqrt}=Math;
const gauss=x=>exp(-x*x);
function randomSequence(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
function setup(canvas,w,h){
 const ratio=Math.min(2.5,window.devicePixelRatio||1);
 canvas.width=Math.ceil(canvas.clientWidth*ratio);
 canvas.height=Math.ceil(canvas.clientHeight*ratio);
 const ctx=canvas.getContext('2d');
 ctx.scale(canvas.width/w,canvas.height/h);
 function path(points,color,width=1,fill=false){
   ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
   if(fill){ctx.fillStyle=color;ctx.fill()}else{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
 }
 function dot(x,y,r,color,stroke=false){
   ctx.beginPath();ctx.arc(x,y,r,0,2*PI);
   if(stroke){ctx.strokeStyle=color;ctx.lineWidth=1;ctx.stroke()}else{ctx.fillStyle=color;ctx.fill()}
 }
 function gradient(x,y,X,Y,colors){
   const g=ctx.createLinearGradient(x,y,X,Y);
   colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
   return g
 }
 return {ctx,dot,path,gradient};
}
const hero=document.getElementById('wave');
function wave(){
 const mobile=matchMedia('(max-width:670px)').matches;
 const {ctx,dot,path,gradient}=setup(hero,850,mobile?510:630);
 const dark=document.documentElement.classList.contains('dark');
 const random=randomSequence(490);
 if(mobile)ctx.translate(0,-60);
 const blue=dark?'#79baff':'#1752ef';
 const mesh=gradient(50,300,830,270,dark?['#a2dfff','#37beff','#4870ff','#81a3ff']:['#7698ff','#468dff','#1448ee','#2756f9']);
 const grid=dark?'#7daaff24':'#547bc31c';
 for(let x=56;x<870;x+=72)path([[x,0],[x,635]],grid,.85);
 for(let y=30;y<635;y+=72)path([[0,y],[860,y]],grid,.85);
 for(let x=56;x<850;x+=72)for(let y=30;y<635;y+=72)dot(x,y,1.45,blue+'40');
 for(let i=0;i<520;i++){
   let x=50+random()*820,y=65+random()*490;
   ctx.globalAlpha=random()*.42*gauss((y-318)/220);
   dot(x,y,.45+random()*1.55,blue);
 }
 ctx.globalAlpha=1;
 // Project a grid of height samples into receding rows.
 function point(u,v){
   const x=850*u+152*(v-.5);
   const z=79*gauss((u-.27)/.136)*gauss((v-.27)/.45)
     +216*gauss((u-.66+.13*(v-.46))/.152)*gauss((v-.41)/.38)
     +97*gauss((u-.985)/.19)*gauss((v-.82)/.46)
     -72*gauss((u-.36)/.16)*gauss((v-.80)/.31)
     +32*sin(10*u+5*v);
   return [x,233+229*v-z+23*sin(6*u-3*v)];
 }
 for(let i=0;i<=94;i++){
   const v=i/94;
   const points=[];
   for(let j=-18;j<=190;j++)points.push(point(j/171,v));
   ctx.globalAlpha=.15+.36*gauss((v-.45)/.29);
   path(points,mesh,.74);
   ctx.globalAlpha=.55+.45*gauss((v-.51)/.36);
   points.forEach(([x,y],j)=>{if(i%2===0)dot(x,y,.85+.43*v,mesh)});
 }
 for(let i=-14;i<=190;i++){
   ctx.globalAlpha=.16;path(Array.from({length:95},(_,k)=>point(i/171,k/94)),mesh,.73);
 }
 ctx.globalAlpha=1;
 for(const [u,v,dy] of [[.24,.28,-72],[.4,.77,91],[.53,.28,-100],[.67,.41,-53],[.815,.60,105],[.92,.28,-92]]){
   let [x,y]=point(u,v);
   ctx.setLineDash([3.4,4]);path([[x,y],[x,y+dy]],blue+'85',1.15);ctx.setLineDash([]);
   dot(x,y+dy,2.5,blue);
   dot(x,y,11,blue+'22');dot(x,y,10,blue+'68',true);
   dot(x,y,6,'#fff');dot(x,y,4.3,blue);
 }
 for(let i=0;i<86;i++){
   let [x,y]=point(random(),random());y+=(random()-.5)*140;
   dot(x,y,.8+random()*2,blue+'9a');
 }
}
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
function card(canvas,index){
 if(!canvas.clientWidth)return;
 const {ctx,path,dot,gradient}=setup(canvas,480,235);
 const rand=randomSequence(910);
 const [a,b,c]=[
   ['#e6f3ff','#cbdfff','#1555dc'],['#e5faf6','#bbebe6','#027e83'],['#f3efff','#ded5ff','#7045cf'],['#ffecf1','#fad1dc','#bd3b74'],['#fff4e4','#ffe0b8','#bd5b16']
 ][index];
 ctx.fillStyle=gradient(0,0,480,235,[a,b]);ctx.fillRect(0,0,480,235);
 for(let i=0;i<480;i+=16)for(let j=0;j<235;j+=16)dot(i,j,.9,c+'42');
 if(index===0){
   for(let i=0;i<480;i+=48)path([[i,0],[i,235]],c+'16');
   for(let j=0;j<235;j+=47)path([[0,j],[480,j]],c+'16');
   const f=x=>124-35*sin(x/27-2)-15*sin(x/13)-12*cos(x/52)+21*cos(x/33);
   const past=series(122,i=>[i*2,f(i*2)+sin(i*.6)*3+rand()*4]);
   const future=series(121,i=>[242+i*2,f(242+i*2)]);
   for(let k=3;k>0;k--){
     let side=s=>future.map(([x,y],i)=>[x,y+s*k*sqrt(i)*1.95]);
     path([...side(1),...side(-1).reverse()],c+'24',1,true);
   }
   path(past,c,3.2);ctx.setLineDash([7,5]);path(future,c,3);ctx.setLineDash([3,4]);
   path([[242,0],[242,235]],c+'92',1.6);ctx.setLineDash([]);
   past.forEach(([x,y],i)=>{if(i%14===8){dot(x,y,5,c);dot(x,y,2.6,'white')}});
   dot(242,f(242),15,c+'26');dot(242,f(242),8,'white');dot(242,f(242),5.8,c);
 }else if(index===1){
   let nodes=series(122,i=>[rand()*535-26,rand()*303-35,rand()**3*8+1.6]);
   nodes.forEach(([x,y],i)=>nodes.slice(i+1).forEach(([X,Y])=>{
     let d=Math.hypot(x-X,y-Y);
     if(d<85){ctx.globalAlpha=(1-d/95)*.88;path([[x,y],[X,Y]],c,1.25)}
   }));
   ctx.globalAlpha=1;
   nodes.forEach(([x,y,r])=>{if(r>6)dot(x,y,r+5,c+'23');dot(x,y,r+1,'#ddfffb');dot(x,y,r,gradient(x-r,y-r,x+r,y+r,['#42d6c0',c,'#015768']))});
 }else if(index===2){
   ctx.translate(240,118);ctx.rotate(-.32);
   for(let k=-4;k<=4;k++){
     const helix=(x,s)=>[x,s*(60+k*2)*sin(x/47+k*.048)];
     for(let s of [1,-1])path(series(561,i=>helix(i-280,s)),c+'87',1.1);
   }
   for(let i=-280;i<280;i+=8){
     let y=60*sin(i/47);
     path([[i,y],[i,-y]],c+'72',2);
     for(let s of [1,-1]){
       const r=4.4+2*s*cos(i/47);
       dot(i,y*s,r,gradient(i-r,y*s-r,i+r,y*s+r,['#ae96ff',c,'#391a8a']));
     }
   }
 }else if(index===3){
   for(let i=0;i<32;i++){
     const x=rand()*530-25,y=rand()*280-20,r=10+rand()*28;
     dot(x,y,r,c+'22');dot(x,y,r,c+'88',true);dot(x+2,y-3,r*.4,c+'70');
     for(let j=0;j<50;j++){let t=rand()*PI*2,d=rand()*r;dot(x+d*sin(t),y+d*cos(t),1.2,c+'55')}
   }
 }else{
   for(let i=0;i<3;i++){
     ctx.save();ctx.translate(150+i*92,126-i*10);ctx.rotate((i-1)*.16);
     ctx.fillStyle='#ffffffec';ctx.fillRect(-62,-75,124,150);ctx.strokeStyle=c;ctx.strokeRect(-62,-75,124,150);
     for(let j=0;j<9;j++)path([[-43,j*14-55],[rand()*25+17,j*14-55]],c+'99',3);
     ctx.restore()
   }
 }
}
const canvases=[...document.querySelectorAll('.art canvas')];
const observer=new ResizeObserver(entries=>entries.forEach(({target})=>target===hero?wave():card(target,canvases.indexOf(target))));
[hero,...canvases].forEach(c=>observer.observe(c));
addEventListener('palette',wave);
})();
