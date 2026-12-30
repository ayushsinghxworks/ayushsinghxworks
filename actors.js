const models=['Classic cab','Hatchback','SUV','Auto-rickshaw','Roadways bus','Motorbike'],lengths=[4.4,3.5,4.6,2.6,8.8,2.05],widths=[1.9,1.74,2.08,1.51,2.45,.65];
const black=0x202931,chrome=0xc8cecf,windowBlue=0x294858;
let busSign=20;
function wheel(x,y,z,s){
 shape(tire,x,y,z,.22,s,s,black);shape(tire,x,y,z,.245,s*.63,s*.63,chrome);shape(tire,x,y,z,.261,s*.33,s*.33,iron)
}
function vehicle(m,col){
 start();let w=widths[m],l=lengths[m],r=m===4?.51:m===5?.32:.35;
 if(m===5){
  wheel(0,.36,-.71,.35);wheel(0,.36,.72,.35);
  box(0,.52,0,.34,.5,.79,iron);box(0,.92,.34,.48,.13,1.08,black);
  ball(0,.92,-.33,.34,.31,.36,col);box(0,.95,.88,.37,.14,.09,0xed382b);
  box(0,.52,.65,.15,.17,.37,col);
  for(let s of [-1,1]){line(.12*s,.34,-.72,.12*s,1.23,-.42,.072,chrome);line(.13*s,.45,0,.13*s,.35,.73,.088,iron)}
  box(0,1.23,-.45,.86,.08,.09,iron);ball(0,1.08,-.65,.19,.19,.13,0xffe7a6);
 }else if(m===3){
  wheel(0,.32,-.9,.31);
  box(0,.47,.12,w,.48,2.13,0x0d805b);box(0,.98,.93,w,1,.49,col);box(0,1.55,.99,w,.56,.32,black);box(0,1.62,1.16,.99,.34,.035,windowBlue);
  box(0,.82,-.79,w*.86,.68,.62,0x109461);box(0,1.46,-.9,w*.86,.64,.15,windowBlue);
  for(let s of [-1,1]){
   wheel(w*.48*s,.34,.7,.32);box(s*.69,1.32,.58,.08,1.16,.15,black);box(s*.62,1.33,-.91,.08,1.1,.16,col);
   box(.45*s,.75,-1.14,.19,.19,.08,trim);box(.53*s,.71,1.21,.19,.24,.09,0xd62a20)
  }
  box(0,.84,.37,w*.85,.29,.54,black);box(0,1.9,.04,w+.08,.24,2.41,col);box(0,1.3,1.17,1.45,.42,.08,black);
  board(0,1.25,1.216,1.35,.36,22);board(0,.6,1.213,.55,.17,23)
 }else{
  let bus=m===4,high=m===2,classic=m===0,h=bus?1.55:high?1.28:1.04,top=bus?3.36:high?2.04:1.65,back=l/2;
  box(0,.34,0,w*.91,.22,l-.36,black);box(0,(h+.34)/2,0,w,h-.34,l-.17,col);box(0,h-.08,0,w+.02,.08,l-.14,bus?trim:chrome);
  let len=bus?l-.17:classic?l*.54:l*.69,bz=bus?0:classic?.13:l*.115;
  box(0,(top+h)*.5,bz,w-.12,top-h,len,windowBlue);
  box(0,top,bz,w-.015,bus?.34:.16,len+.035,classic?trim:col);
  for(let side of [-1,1]){
   for(let i=0;i<=(bus?7:2);i++)box(side*(w/2-.065),(top+h)/2,bz-len*.5+i*len/(bus?7:2),.15,top-h,.116,bus?trim:col);
   box(side*(w*.5+.07),h+.16,bz-len*.44,.26,.145,.21,black);
   for(let j of [-1,1]){
    wheel(side*(w/2-.06),r+.045,j*l*.31,r);
    box(side*(w*.5+.012),h-.21,j*.47,.043,.049,.21,chrome)
   }
   box(side*w*.36,.72,back-.05,.34,.25,.12,0xed3327);box(side*w*.36,.81,back+.012,.25,.071,.03,0xffbb39);
   if(classic)ball(side*w*.35,.76,-back+.08,.18,.18,.19,0xfff7c8);
   else box(side*w*.36,.83,-back+.034,.36,.23,.13,0xfff1ba);
   box(0,.39,side*(back-.04),w+.031,.148,.18,bus?black:chrome)
  }
  box(0,.68,-back+.06,w*.48,.38,.12,iron);
  for(let i=0;i<6;i++)box(0,.535+i*.054,-back-.005,w*.46,.022,.04,chrome);
  board(0,.64,back-.006,.65,.173,23);
  if(classic){
   for(let x of [-.62,.62]){box(x,1.83,.12,.055,.08,1.86,iron);for(let z of [-.64,.8])box(x,1.79,z,.05,.16,.067,iron)}
   for(let z of [-.65,-.16,.33,.82])box(0,1.88,z,1.46,.058,.067,iron);
   box(0,1.9,-.81,.63,.24,.18,0xffb900);box(0,2.07,.29,1.13,.35,.73,0x9e4a2e);
   for(let x of [-.33,.33])box(x,2.07,.29,.08,.38,.75,wood)
  }else if(bus){
   for(let s of [-1,1]){
    box(0,2.93,s*(back-.04),w,.62,.1,iron);board(0,2.94,s*(back+.03),w-.03,.55,busSign,s>0?0:PI);
    box(s*w*.5,1.21,0,.04,.35,l-.2,trim);board(s*(w*.5+.026),1.34,0,4.4,.5,19,-s*PI/2);
   }
   box(0,3.65,.28,1.8,.21,3.7,trim);board(0,1.22,back-.015,1.63,.42,22)
  }else if(high){shape(cyl,0,1.13,back+.093,.01,.01,.01,black);box(0,1.13,back+.04,.74,.7,.25,iron)}
 }
 return finish()
}
function human(color,main=false,style=0){
 let g=new T.Group(),skin=pick([0xc07c50,0x9c5937,0xad7048,0xe59862]),hair=0x28232a,pants=style?0x574053:0x263950;
 start();
 box(0,1.07,0,.49,.64,.316,color);box(0,.85,0,.51,.13,.33,color);
 if(style===1){box(0,.71,0,.52,.6,.35,color);box(-.14,1.1,.17,.146,.65,.06,trim)}
 box(0,1.43,0,.2,.18,.19,skin);box(0,1.63,0,.37,.407,.36,skin);
 box(0,1.819,.01,.41,.19,.414,hair);box(0,1.702,.149,.389,.231,.123,hair);
 box(-.066,1.895,-.019,.29,.097,.364,hair,.05);
 if(style===1)ball(0,1.67,.21,.16,.17,.17,hair);
 for(let s of [-1,1]){box(.094*s,1.641,-.181,.039,.043,.023,hair);box(s*.2,1.6,0,.055,.089,.072,skin);box(s*.174,1.72,-.082,.063,.115,.176,hair)}
 if(main){
  for(let s of [-1,1])box(s*.17,1.21,.032,.064,.395,.418,0x522c25);
  box(0,1.09,.222,.427,.534,.207,0x8e4023);
  box(0,1.244,.309,.437,.193,.128,0xb96130);
  box(0,.988,.353,.345,.202,.078,0xcd7542);box(0,1.224,.383,.074,.084,.02,0xf6c371)
 }
 g.add(finish());let limbs=[];
 for(let j=0;j<4;j++){
  let arm=j>=2,s=j%2?1:-1;start();
  if(arm){box(0,-.14,0,.165,.327,.217,color);box(0,-.431,0,.137,.286,.167,skin);box(0,-.61,-.018,.148,.163,.166,skin)}
  else{box(0,-.333,0,.196,.674,.261,pants);box(0,-.67,-.057,.215,.178,.359,main?0xeee7d4:hair);box(0,-.744,-.057,.225,.041,.364,iron)}
  let mesh=finish();mesh.position.set((arm?.31:.122)*s,arm?1.33:.81,0);limbs.push(mesh);g.add(mesh)
 }
 g.pose=(step,sit=false)=>{limbs.forEach((o,j)=>o.rotation.x=sit?(j<2?1.12:.98):step*[1,-1,-1,1][j])};
 return g
}
let player,car,actors=[],traffic=[],ride;
const blobs=[];
function shadows(){
 let c=document.createElement('canvas');c.width=c.height=128;let a=c.getContext('2d'),grad=a.createRadialGradient(64,64,8,64,64,64);
 grad.addColorStop(0,'#171427ac');grad.addColorStop(.64,'#17142772');grad.addColorStop(1,'#17142700');a.fillStyle=grad;a.fillRect(0,0,128,128);
 let m=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false});
 for(let i=0;i<2;i++){let mesh=new T.Mesh(new T.PlaneGeometry(1,1),m);mesh.rotation.order='YXZ';mesh.rotation.x=-PI/2;scene.add(mesh);blobs.push(mesh)}
}
const startPos={x:.25,z:1.4,a:.115}, foot={...startPos},park={x:-2.52,z:-2.13,a:.15};
let driving=false,velocity=0,yaw=foot.a,tilt=.25,mode=0,walk=0;
function me(){return driving?park:foot}
function dress(){
 if(player)drop(player);player=human(palette[cfg.shirt],true);scene.add(player)
}
function garage(){
 if(car)drop(car);car=vehicle(cfg.model,palette[cfg.paint]);scene.add(car);velocity=0;
}
function populate(){
 for(let o of [...actors,...traffic])drop(o.g);actors=[];traffic=[];
 let p=me();seed=34;
 function walker(x,z,a,l){
  let g=human(pick([...palette,'#ffeac4','#fff5dc']),false,rand()<.38?1:0);
  scene.add(g);actors.push({g,x,z,a,l,phase:rand()*6.28,speed:.8+rand()*.62})
 }
 function parked(m,x,z,a,col){
  let g=vehicle(m,col);scene.add(g);g.position.set(x,.02,z);g.rotation.y=-a;traffic.push({g})
 }
 if(hypot(p.x,p.z)<250){
  parked(3,7.32,-17.4,.13,'#ffbf23');parked(5,9.43,-16,-.66,'#c23527');parked(5,9.89,-17,.48,'#4087a3');
  parked(1,-3.91,-34,.16,0xf7efe1);parked(4,8,-57,PI+.135,0xdb4c36);parked(2,-22,3,1.67,0xf9efe0);
  if(cfg.crowd)for(let i=0;i<7;i++)walker(-9-rand()*17,-15-rand()*9,1.72,3)
 }
 if(hypot(p.x-87,p.z+469)<230)for(let i=0;i<3;i++)parked(4,82+i*9,-459,PI+.22,[0xe64629,0x248266,0xcaa140][i]);
 if(!cfg.crowd)return;
 let lines=roads.filter(l=>edgeDist(p.x,p.z,l)<144&&l.len>19&&l.w>=4).sort((a,b)=>edgeDist(p.x,p.z,a)-edgeDist(p.x,p.z,b)).slice(0,10);
 for(let j=0;j<9*cfg.crowd;j++){
  let l=lines[j%lines.length];if(!l)break;
  let u=clamp(rand()*l.len,1,l.len-12),s=(j%2?1:-1)*(l.w*.5+.98);
  walker(l.x+u*l.c-s*l.s,l.z+u*l.s+s*l.c,l.a+PI/2,10)
 }
 for(let l of lines.slice(0,5)){
  if(l.w<8||l.len<42)continue;
  for(let j=0;j<cfg.crowd*2;j++){
   let m=pick([0,1,2,3,3,5]),g=vehicle(m,pick([0xe0e7e0,0xbf3729,0x487f92,0xdea026,0xffd447]));scene.add(g);
   if(m===5){let biker=human(pick(palette));biker.pose(0,true);biker.position.set(0,.16,.29);g.add(biker)}
   traffic.push({g,l,s:j%2?1:-1,t:l.len*(.3+rand()*.56),speed:4+rand()*5})
  }
 }
 ride={x:p.x,z:p.z}
}
function animatePeople(dt,t){
 let p=me();
 if(cfg.crowd&&ride&&dist(p,ride)>106)populate();
 for(let o of actors){
  let {g,x,z,l,a,phase,speed}=o;
  let u=(t*speed+phase*l)%(2*l),s=u<l?1:-1,v=u<l?u:2*l-u;
  g.position.set(x+v*sin(a),.065+.035*abs(sin(t*6+phase)),z-v*cos(a));g.rotation.y=-a+(s===1?0:PI);g.pose(.46*sin(t*6+phase))
 }
 for(let o of traffic){
  if(!o.l)continue;
  let {l,g,s}=o;o.t+=dt*o.speed;if(o.t>l.len)o.t=0;
  let u=s===1?o.t:l.len-o.t,offset=s*l.w*-.23;
  g.position.set(l.x+u*l.c-l.s*offset,.013,l.z+u*l.s+l.c*offset);
  g.rotation.y=-l.a-PI/2+(s===1?0:PI);
  g.visible=hypot(g.position.x-p.x,g.position.z-p.z)>3.3&&hypot(g.position.x-park.x,g.position.z-park.z)>4
 }
 blobs[0].position.set(park.x,.066,park.z);blobs[0].rotation.y=-park.a;blobs[0].scale.set(widths[cfg.model]*1.57,lengths[cfg.model]*1.4,1);
 blobs[1].position.set(p.x,.068,p.z);blobs[1].scale.set(1.16,.99,1);
 car.position.set(park.x,.02,park.z);car.rotation.y=-park.a;player.visible=!driving||cfg.model===5||cfg.model===3;
 player.position.set(p.x,driving?(cfg.model===5?.162:.095):.06+.049*abs(sin(walk)),p.z);player.rotation.y=-p.a;
 player.pose(driving?0:.59*sin(walk),driving);
}

