const walls=[0xeeaa82,0xf8d292,0x9ccbc5,0xf1d8b8,0xe99580,0x89babb,0xe6c490,0xf2d4b0,0xe7bba8,0xbccdbc,0xd19b76],trim=0xffecd2,wood=0x794937,iron=0x37424b,glass=0x344e5e,shutter=0x647883;
const paint=[0xc74e3a,0x169484,0xffad29,0x3971a8,0xf8e6aa,0x942749],leaf=[0x528948,0x6b9d42,0x398061,0x337356,0x88ad43];
function tree(x,z,k=1){
 let h=k*(3.4+rand()*2);post(x,h*.5,z,.19*k,h,wood);
 for(let i=0;i<6;i++){let a=i*2.4,r=i===0?0:k*(1.3+rand()*.6);ball(x+cos(a)*r,h+(i===0?1.6:.65*rand())*k,z+sin(a)*r,k*(1.6+rand()),k*(1.6+rand()),k*2.2,pick(leaf))}
}
function pole(x,z){
 box(x,3.55,z,.2,7.1,.22,0x786d60);box(x,6.7,z,1.4,.13,.14,iron);box(x,5.83,z,1.3,.08,.19,iron);
 for(let u of [-.54,0,.54])box(x+u,6.93,z,.12,.31,.12,0x283439);
 for(let i=0;i<4;i++)box(x,.18+i*.34,z,.23,.34,.24,i%2?iron:0xffb42d)
}
function wire(x,z,X,Z,flags=false,h=6.9){
 for(let j=0;j<(flags?1:3);j++){
  let v=t=>h-(flags?.88:.45+j*.17)*sin(PI*t)-j*.16;
  for(let i=0;i<10;i++){
   let t=i/10,u=t+.1,dx=j*.32;
   line(mix(x,X,t)+dx,v(t),mix(z,Z,t),mix(x,X,u)+dx,v(u),mix(z,Z,u),.035,0x303137);
   if(flags)for(let q of [t,t+.05])tri([mix(x,X,q),v(q),mix(z,Z,q)],[mix(x,X,q+.042),v(q+.042),mix(z,Z,q+.042)],[mix(x,X,q+.02),v(q+.02)-.51,mix(z,Z,q+.02)],pick(paint))
  }
 }
}
function stand(x,z,a,id=0){
 at(x,z,a);
 let red=id===0?0xe55229:id===9?0x0c8970:0x995084;
 box(0,.64,0,2.65,.85,1.35,red);box(0,1.08,0,2.85,.12,1.5,wood);
 for(let u of [-1.22,1.22])for(let v of [-.55,.55])box(u,1.44,v,.067,2.85,.067,wood);
 for(let i=0;i<9;i++)box(-1.44+i*.36,2.69,0,.365,.21,2.13,i%2?trim:red);
 board(0,2.29,.73,2.5,.73,id);
 if(id===9){
  for(let j=0;j<4;j++){let x=j*.64-.96;box(x,1.19,0,.61,.18,1.27,0xc58b48);for(let k=0;k<9;k++)ball(x+(k%3-1)*.17,1.34+rand()*.08,(floor(k/3)-1)*.32,.15,.145,.17,[0xc83428,0x68a635,0xffab20,0x9b3342][j])}
 }else{
  post(-.65,1.48,0,.33,.66,0xb6bfba);post(-.65,1.86,0,.35,.1,iron);
  for(let i=0;i<5;i++)post(.13+.22*i,1.25,.3,.078,.19,trim)
 }
}
function shop(w,d,num,id,detail=1){
 const h=num*3.25,c=pick(walls),ac=pick(paint),f=d/2,g=0x344653;
 box(0,h/2,0,w,h,d,c);box(0,h+.18,0,w+.28,.36,d+.3,trim);
 if(!detail)return;
 box(0,h+.53,f-.12,w,.62,.25,c);box(0,.19,f+.54,w+.05,.38,1.1,0xb6a28c);
 if(rand()<.53){post(-w*.18,h+1.05,0,.9,1.52,0x394752);post(-w*.18,h+1.86,0,.72,.16,0x263b43)}
 let n=max(1,min(5,floor(w/2.9)));
 for(let j=1;j<num;j++){
  let level=j*3.25;
  box(0,level+.1,f+.26,w+.12,.23,.89,trim);
  for(let l=0;l<n;l++){
   let x=w*((l+.5)/n-.5),s=min(1.85,w/n*.65);
   box(x,level+1.58,f+.07,s+.2,1.99,.16,trim);box(x,level+1.58,f+.17,s,1.79,.09,glass);
   box(x,level+1.58,f+.23,.08,1.8,.05,0xd9c9ae);
   if(detail===2){box(x,level+2.64,f+.38,s+.45,.12,.97,ac);box(x,level+1.6,f+.24,s,.06,.07,0xbddad6)}
  }
  if(detail===2){
   box(0,level+.31,f+.64,w,.19,1.4,trim);box(0,level+1.32,f+1.21,w,.086,.08,iron);
   box(0,level+.78,f+1.21,w,.055,.07,iron);
   for(let b=0;b<w;b+=.55)box(b-w*.5+.1,level+.81,f+1.21,.048,1,.08,iron);
   if(rand()<.5)for(let m=0;m<3;m++)box(-w*.4+m*.72,level+1.06,f+1.29,.62,.85,.07,pick(paint));
   if(rand()<.45){box(w*.32,level+2.27,f+.36,1.05,.65,.7,0xcfcbc1);ball(w*.32,level+2.27,f+.74,.27,.27,.06,0x546672)}
  }
 }
 if(id===-1){box(0,1.36,f+.1,w*.62,2.68,.2,shutter);return}
 box(0,1.47,f+.06,w*.93,2.75,.2,g);
 if(detail===2){
  for(let j=0;j<3;j++){
   let u=(j-1)*w*.31;box(u,1.36,f+.2,w*.286,2.33,.16,j===2?shutter:0x263339);
   if(j===2){for(let m=0;m<8;m++)box(u,.53+m*.24,f+.29,w*.28,.035,.024,iron)}
   else{
    for(let m=0;m<3;m++){
     box(u,.71+m*.59,f+.49,w*.28,.08,.59,wood);
     for(let b=-2;b<3;b++)box(u+b*w*.051,.9+m*.59,f+.41,w*.046,.18+rand()*.25,.28,pick(paint))
    }
   }
  }
  for(let j=0;j<12;j++){let u=w*((j+.5)/12-.5);box(u,2.52,f+1,w/12+.012,.14,1.84,j%2?ac:trim);box(u,2.36,f+1.9,w/12+.012,.23,.09,j%2?ac:trim)}
  board(w*.37,1.51,f+.33,1.04,1.81,100+floor(rand()*4))
 }
 box(0,3.14,f+.2,w+.1,1.14,.41,iron);board(0,3.14,f+.42,w,1.12,id);
}
function hero(){
 start();seed=437;
 for(let side of [-1,1]){
  for(let j=0;j<11;j++){
   let z=-(13+j*8.3),x=-z*.141+side*14.45;
   if(side<0&&j<4)continue;
   at(x,z,.14+side*PI/2);shop(8.34,10,pick([2,3,3,4]),(j+(side>0?1:4))%8,2);solid(x,z,8.34,10,.14+side*PI/2)
  }
 }
 for(let j=0;j<11;j++){
  let x=-20-j*8.6,z=x*.15;
  for(let side of [-1,1]){
   if(side===-1&&j<3)continue;
   at(x,z+side*17,.15+(side===1?PI:0));shop(8.7,9,pick([2,3]),(j+5)%8,2);solid(x,z+side*17,8.7,9,.15+(side===1?PI:0))
  }
 }
 for(let j=0;j<5;j++){let x=-11-j*7.3;at(x,-38,.175);shop(7.4,8,2+j%2, [3,4,1,2,7][j],2);solid(x,-38,7.4,8,.175)}
 at(-18,-12,.17);
 for(let u of [-5,5]){box(u,2.7,0,.64,5.4,.67,0xe3963c);box(u,5.35,0,1,.38,1,trim);box(u,.35,0,1,.7,1,0xab4d30)}
 box(0,4.43,0,10,1.71,.48,iron);board(0,4.43,.26,9.87,1.67,9);box(0,5.4,0,11.7,.23,.84,trim);
 at(0,0);
 for(let i=0;i<4;i++){stand(-10-i*6,-25-i*1.3,.2,9);stand(-28-i*.25,-14-i*4,-1.4,i%2?0:9)}
 stand(-6.9,-13,-.94,9);stand(8.6,-8.9,1.29,0);
 for(let [x,z,k] of [[-8,-30,1.18],[-33,-12,1.6],[14,2,1.35],[14,-36,1.1],[-2,-64,1.5],[-13,8,1.2],[-30,-27,1.1],[26,-75,1.5]]){at(0,0);tree(x,z,k)}
 for(let j=0;j<5;j++){
  let z=-9-20*j,x=-z*.141;
  for(let s of [-1,1]){at(0,0);pole(x+s*7.65,z);
   if(j<4)wire(x+s*7.65,z,x+s*7.65+2.82,z-20)}
  if(j%2===0)wire(x-7.65,z,x+7.65,z,true,6.5)
 }
 at(-6.5,-7.4,-.17);for(let dx of [-1.7,1.7])box(dx,1.77,0,.1,3.5,.1,iron);box(0,3.45,0,4.45,1.34,.17,iron);board(0,3.45,.1,4.4,1.31,11);
 at(14.7,-20.5,-.09);box(0,11.2,0,7.33,4,.36,iron);board(0,11.2,.2,7.23,3.92,30);
 for(let x of [-2,2])box(x,7.5,0,.16,4.5,.2,iron);
 for(let j=0;j<8;j++){at(-2.3+j*.99,-4.4+j*.14,.14);box(0,.059,0,.55,.01,3.2,0xf6f0dc)}
 at(14,-8.65,.14);for(let j=0;j<4;j++){board(-3+j*1.9,1.9,.88,1.76,2.85,100+j)}
 box(0,4.46,.7,8.1,1.64,.23,iron);board(0,4.46,.84,8,1.6,1);
 at(0,0);tree(19,-7,1.38);tree(22,1,1.36);
 at(.05,0,.14);
 for(let j=0;j<39;j++){
  let z=-6-j*1.92;
  for(let side of [-1,1]){
   if(side<0&&j<15)continue;
   box(side*6.42,.094,z,.24,.18,1.92,j%2?0x39444b:0xf1c44e);
   box(side*7.46,.075,z,1.87,.094,1.894,0xd4b393)
  }
 }
 for(let z of [-14,-21,-30,-43]){
  for(let m=0;m<3;m++){
   box(7.44,.38+m*.24,z,.72,.22,.56,0xa77446);
   for(let b of [-.21,0,.21])box(7.065,.38+m*.24,z+b,.055,.23,.092,0xc89861)
  }
 }
 at(0,0);
 for(let k=0;k<6;k++){let x=8.6+rand()*.6,z=-7.95+rand()*.22;post(x,1.31,z-.48,.068,.19,trim)}
 scene.add(finish());
 for(let i=2;i<spots.length;i++){start();
  let {x,z,sign}=spots[i];at(x,z);
  if([2,3,5,6,11].includes(i)){
   let w=i===3?40:i===2?35:23,hh=i===6?11:7;
   let color=i===3?0xc05138:i===6?0xe79c47:i===5?0xb66c4b:0xe1b675;
   box(0,hh/2,-10,w,hh,10,color);box(0,hh,-10,w+.6,.46,10.8,trim);box(0,3.56,-3.95,w,.29,4,trim);
   for(let u=-w/2+1;u<w/2;u+=3.6){box(u,1.81,-4,2.5,3.5,2.1,glass);box(u-1.65,1.81,-2.1,.34,3.62,.34,trim);box(u,5.25,-4.91,2,2.3,.24,glass)}
   box(0,hh,-4.68,14,3,.5,iron);board(0,hh,-4.39,13.95,2.94,sign);
   solid(x,z-8,w,10,0);
   if(i===6)for(let k=0;k<6;k++)board(-8+k*3.2,6.25,-4.25,2.95,4.77,100+k%4);
   if(i===2){
    for(let j=-1;j<=1;j++){
     board(9*j,2.71,-2.75,3.4,.72,20+j);box(9*j,1,-1,4,.24,.84,0x9c6742);
     for(let u of [-1.7,1.7])box(9*j+u,.5,-1,.14,1,.48,iron)
    }
   }
   if(i===3){box(0,7,-9,8,6,8,trim);box(0,10.1,-9,8.5,.5,8.5,color);ball(0,11,-9,3.4,2.4,3.4,0xebe1cd)}
   if(i===5)for(let a of [0,1])post(a*9,11,-14,1.15,22,0xa3492d);
  }else{
   let dx=[9,10,14,15,16,17].includes(i)?-7:0;
   box(dx,3.55,-4,6.66,1.75,.23,iron);board(dx,3.55,-3.86,6.6,1.71,sign);
   for(let u of [-2.55,2.55])box(dx+u,1.55,-4,.16,3.1,.16,iron)
  }
  if(i===16){
   at(841,-1726,-.142);for(let s of [-1,1])for(let j=-13;j<=13;j++){
    box(s*6.2,.32,3*j,.42,.64,3,j%2?iron:0xffc34a);
    box(s*6.2,1.16,3*j,.17,.17,3.04,trim);box(s*6.2,.81,3*j,.11,.7,.12,iron)
   }
  }
  if(i===4||i===9||i===10)stand(x+3,z-1,0,0);
  if(i===13)for(let k=0;k<8;k++)stand(x+k*4-15,z-7,0,9);
  if(i===7||i===12){at(x,z);box(0,.02,0,3,.08,22,0xd1b582);for(let u of [-.15,0,.15])box(u,.42,-10,.05,.84,.05,trim);box(0,.86,-10,.44,.04,.045,trim)}
  at(0,0);if(i!==8)tree(x+11,z+3,1.1);tree(x-12,z-4,1.25);scene.add(finish());
 }

}
const fixed=[],live=new Map();
let solids=fixed;
function solid(x,z,w,d,a){solids.push({x,z,w:w/2,d:d/2,c:cos(a),s:sin(a)})}
function blocked(x,z,r){
 if(x< -5185||x>5305||z< -5275||z>4115)return true;
 function hit(b){let u=x-b.x,v=z-b.z;return abs(u*b.c+v*b.s)<b.w+r&&abs(v*b.c-u*b.s)<b.d+r}
 if(fixed.some(hit))return true;
 for(let dx=-64;dx<=64;dx+=64)for(let dz=-64;dz<=64;dz+=64){let a=live.get(cellKey(x+dx,z+dz));if(a&&a.walls.some(hit))return true}
 return false
}
let base;function ground(){
 start();
 box(0,-.54,0,650,1,650,0xbab37c);
 base=paveMesh();base.castShadow=false;scene.add(base);start();
 for(let [name,g] of data.areas){
  let pts=g.map(([x,z])=>new T.Vector2(x,z)),isWater=name==='pond'||name==='Brahmbaba Talab';
  for(let ids of T.ShapeUtils.triangulateShape(pts,[]))tri(...ids.map(i=>[pts[i].x,-.009,pts[i].y]),isWater?0x409fab:name.includes('Ground')||name.includes('Stadium')?0x8db85c:0xd8c298)
 }
 function stripe(x,z,a,l,w,y,color){
  let c=cos(a),s=sin(a),v=(u,t)=>[x+c*u-s*t,y,z+s*u+c*t],m=-w/2,n=w/2,A=v(0,m),B=v(0,n),C=v(l,n),D=v(l,m);tri(A,B,C,color);tri(A,C,D,color)
 }
 for(let g of data.water)segments(g,(x,z,a,l)=>stripe(x,z,a,l+3,29,-.004,0x529cb1));
 for(let g of data.rails)segments(g,(x,z,a,l,c,s)=>{
  stripe(x,z,a,l,3,0,0x746158);for(let v of [-.8,.8])stripe(x-v*s,z+v*c,a,l,.18,.014,iron)
 });
 let land=paveMesh();land.castShadow=false;scene.add(land);
 const chunks=new Map();
 for(let l of roads){let id=floor(l.x/300)*100+floor(l.z/300);if(!chunks.has(id))chunks.set(id,[]);chunks.get(id).push(l)}
 for(let chunk of chunks.values()){start();
 for(let {x,z,w,a,c,s,len} of chunk){
  stripe(x-c*w*.45,z-s*w*.45,a,len+w*.9,w+2.6,.022,0xcaba9d);
  let y=.028+w*.001;
  stripe(x-c*w*.38,z-s*w*.38,a,len+w*.76,w,y,w>=6?0x737679:w>=4?0x958d84:0xb39677);
  if(w>=8&&len>8){
   for(let u=1;u<len-3;u+=8)stripe(x+u*c,z+u*s,a,3.3,.132,.05,0xffe8a2);
   for(let v of [-1,1]){let b=v*(w*.5-.34);if(len>9)stripe(x-b*s+3*c,z+b*c+3*s,a,len-6,.098,.05,0xfff5e0)}
  }
 }
 const mesh=paveMesh();scene.add(mesh)}
}
function decorate(){
 seed=235;
 for(let l of roads){
  let {x,z,a,c,s,len,w}=l;if(w<6)continue;
  for(let side of [1,-1])for(let j=5;j<len;j+=10){
   let r=w/2+7.5,X=x+c*j-s*side*r,Z=z+s*j+c*side*r;
   if(abs(X)<36&&abs(Z)<101||abs(Z-X*.15)<30&&X<0&&X>-120||spots.some(p=>hypot(X-p.x,Z-p.z)<23))continue;
   if(nearRoad(X,Z)[0]<5.4)continue;
   let crowded=tile(X,Z).blocks.length>4;
   let type=crowded&&rand()<.83?1:rand()<.7?2:0;
   if(type)tile(X,Z).items.push([X,Z,a+(side>0?PI:0),type])
  }
 }
}
function makeCell(t,high){
 start();seed=t.k*1013;let wallsOut=solids=[];
 const {blocks,items,x,z}=t;
 for(let [x,z,a,type] of items){
  if(type===1){at(x,z,a);shop(9.85,9.9,pick([1,2,2,3,3,4]),pick([0,1,2,3,4,5,6,7,28,29]),high?2:0);solid(x,z,9.85,9.9,a);
   if(high&&rand()<.28)pole(3.7,6.5)
  }else{at(0,0);tree(x,z,.86+rand()*.45)}
 }
 for(let [u,v,w,d,a] of blocks){
  if(abs(u)<25&&abs(v)<103||abs(v-u*.15)<26&&u<0&&u>-116||spots.some(p=>hypot(p.x-u,p.z-v)<min(49,20+max(w,d)/2)))continue;
  let [r,l]=nearRoad(u,v);if(r<2.8||l&&l.w>=6&&r<13)continue;
  w=min(w,32);d=min(d,32);
  let scale=min(1,(r-.48)/(hypot(w,d)*.5));
  if(scale<.43)continue;
  w*=scale;d*=scale;
  if(l&&cos(a)*(l.z-v)-sin(a)*(l.x-u)<0)a+=PI;
  at(u,v,a);let k=1+floor(rand()*3),id=rand()<.4?floor(rand()*8):-1,saveSeed=seed;
  shop(w,d,k,id,high&&r<20?1:0);solid(u,v,w,d,a);seed=saveSeed
 }
 if(!blocks.length&&!items.length){at(0,0);for(let i=0;i<6;i++){let u=x+rand()*64,v=z+rand()*64;if(nearRoad(u,v)[0]>4&&!spots.some(p=>dist(p,{x:u,z:v})<16))tree(u,v,1.15)}}
 let g=finish();scene.add(g);live.set(t.k,{g,walls:wallsOut,high})
}
let lastCell=null;
function stream(p){
 let k=cellKey(p.x,p.z);if(lastCell===k)return;lastCell=k;
 let wanted=new Set(),range=cfg.quality===0?2:3;
 for(let i=-range;i<=range;i++)for(let j=-range;j<=range;j++){
  let t=tile(p.x+i*64,p.z+j*64);wanted.add(t.k);
  let high=abs(i)<=1&&abs(j)<=1,old=live.get(t.k);
  if(old&&old.high===high)continue;if(old)drop(old.g);makeCell(t,high)
 }
 for(let [key,o] of live)if(!wanted.has(key)){drop(o.g);live.delete(key)}
}

