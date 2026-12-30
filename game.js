const keys=new Set(),joy={x:0,y:0};let inputs={},fast=false,drag=null,lookUntil=0,active=null,goal=null,t=0,paused=false,trailing=0,trailClock=0;
function resetKeys(){keys.clear();fast=false;drag=null;joy.x=joy.y=0;$('knob').style.transform='none'}
function setVehicle(m,paint=cfg.paint){
 cfg.model=m;cfg.paint=paint;garage();save()
}
function moveCarToPlayer(){
 let a=foot.a;
 for(let k of [0,1,-1,2,-2,3,-3,4]){
  let x=foot.x+sin(a+k*.785)*4,z=foot.z-cos(a+k*.785)*4;
  if(!blocked(x,z,1.2)){Object.assign(park,{x,z,a});return}
 }
 Object.assign(park,foot)
}
function enter(){
 if(driving){
  for(let a of [1,-1,0,2]){
   let angle=park.a+a*PI/2,d=abs(a)===1?widths[cfg.model]*.5+1:lengths[cfg.model]*.5+1,x=park.x+d*sin(angle),z=park.z-d*cos(angle);
   if(!blocked(x,z,.35)){Object.assign(foot,{x,z,a:park.a});break}
  }
  if(dist(foot,park)>7)Object.assign(foot,park);
  driving=false;velocity=0
 }else{
  if(dist(foot,park)>6){moveCarToPlayer();toast('Your '+models[cfg.model].toLowerCase()+' is here');return}
  driving=true;yaw=park.a;lookUntil=0
 }
 mode=0;tilt=.25;resetKeys();refresh()
}
function move(dt){
 let dx=clamp((keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0)+joy.x,-1,1);
 let dy=clamp((keys.has('w')||keys.has('arrowup')?1:0)-(keys.has('s')||keys.has('arrowdown')?1:0)-joy.y,-1,1);
 let turbo=fast||keys.has('shift'),p=me(),X=0,Z=0;
 if(driving){
  let cap=[23,26,27,15,20,29][cfg.model]*(turbo?1.4:1);
  let target=dy*cap*(dy<0?.38:1);
  let accel=(keys.has(' ')?36:velocity*dy<0?22:!dy?7:turbo?16:10)*dt;
  if(keys.has(' '))target=0;
  velocity+=clamp(target-velocity,-accel,accel);
  p.a+=dx*(velocity<0?-1:1)*dt*min(1.73,abs(velocity)*.42)*(cfg.model===4?.7:1);
  if(!drag&&t>lookUntil)yaw+=wrap(p.a-yaw)*min(1,dt*5);
  X=sin(p.a)*velocity*dt;Z=-cos(p.a)*velocity*dt
 }else{
  let n=hypot(dx,dy),s=dt*(turbo?8.6:4.3)/max(1,n);
  X=(dx*cos(yaw)+dy*sin(yaw))*s;Z=(dx*sin(yaw)-dy*cos(yaw))*s;
  if(n>.05){p.a+=wrap(atan2(X,-Z)-p.a)*min(1,dt*15);walk+=hypot(X,Z)*1.92}
  else walk+=wrap(-walk)*min(1,dt*14)
 }
 let radius=driving?widths[cfg.model]*.52:.28;
 let free=(x,z)=>{
  if(blocked(x,z,radius))return false;
  if(driving){let u=lengths[cfg.model]*.5-radius;return ![1,-1].some(s=>blocked(x+sin(p.a)*u*s,z-cos(p.a)*u*s,radius*.89))}
  let a=x-park.x,b=z-park.z;return abs(a*cos(park.a)+b*sin(park.a))>widths[cfg.model]/2+.15||abs(b*cos(park.a)-a*sin(park.a))>lengths[cfg.model]/2+.13
 };
 if(X||Z){
  if(free(p.x+X,p.z+Z)){p.x+=X;p.z+=Z}
  else if(!driving){if(free(p.x+X,p.z))p.x+=X;if(free(p.x,p.z+Z))p.z+=Z}
  else velocity*=.23
 }
 stream(p)
}
function view(){
 let p=me(),length=driving?lengths[cfg.model]:0,aim=driving?cfg.model===4?2.15:1.24:1.25;
 let r=mode===2?36:mode===1?0:driving?5.8+length*.83:cam.aspect<.72?7.1:5.25,angle=mode===2?1.11:mode===1?tilt-.22:tilt;
 let dx=sin(yaw),dz=-cos(yaw);
 if(mode===0)for(let i=.45;i<r;i+=.25)if(blocked(p.x-i*dx*cos(angle),p.z-i*dz*cos(angle),.08)){r=max(.25,i-.25);break}
 if(mode===1){aim=driving?(cfg.model===4?3.7:cfg.model===5?2.2:2.45):1.7;player.visible=false}
 cam.position.set(p.x-r*dx*cos(angle),aim+r*sin(angle),p.z-r*dz*cos(angle));
 cam.lookAt(p.x+5*dx,aim+(.13-angle*.35)*5,p.z+5*dz);
 if(mode===1)cam.lookAt(p.x+5*dx,aim-tanSafe(angle)*5,p.z+5*dz);
 if(mode===2)cam.lookAt(p.x,0,p.z);
 base.position.set(round(p.x),0,round(p.z));sky.position.copy(cam.position);sun.position.set(round(p.x)-45,cfg.light===1?26:62,round(p.z)+26);sun.target.position.set(round(p.x),0,round(p.z))
}
function tanSafe(a){return Math.tan(clamp(a,-1.35,1.35))}
function camera(){mode=(mode+1)%3;tilt=.25;toast(['Follow camera','First person','Bird’s-eye view'][mode])}
function jump(x,z,a=0){
 stream({x,z});
 let find=(x,z,r)=>{for(let d=0;d<36;d+=1.8)for(let k=0;k<12;k++){let u=x+d*sin(k*PI/6),v=z+d*cos(k*PI/6);if(!blocked(u,v,r))return{x:u,z:v,a}}return{x,z,a}};
 driving=false;velocity=0;mode=0;yaw=a;tilt=.25;
 Object.assign(foot,find(x,z,.4));Object.assign(park,find(x-3*cos(a)-2*sin(a),z-3*sin(a)+2*cos(a),1.28));
 if(dist(foot,park)<2.4)moveCarToPlayer();populate();closePanel();goal=null;refresh()
}
function visit(i){
 let s=spots[i];if(i===0)jump(startPos.x,startPos.z,startPos.a);else jump(s.x,s.z+4.2);
 toast(s.name)
}
function go(s){goal=s;closePanel();refresh()}
let lastFrame=0,lastUI=-1;
function frame(ms){
 let dt=clamp((ms-lastFrame)/1000,0,.085);lastFrame=ms;
 if(!paused){
  t+=dt;move(dt);animatePeople(dt,t);view();
  if(t-lastUI>.09){refresh();lastUI=t}
  gpu.render(scene,cam)
 }
 requestAnimationFrame(frame)
}
function controls(){
 window.addEventListener('resize',()=>{resize();if($('big'))paintMap()});
 window.addEventListener('blur',resetKeys);
 window.addEventListener('keydown',e=>{
  let k=e.key.toLowerCase();
  if(k==='escape'){closePanel();return}
  if(e.target.tagName==='INPUT')return;
  if(paused){if(k==='m'||k==='c'||k==='r')closePanel();return}
  if(k===' '||k.startsWith('arrow'))e.preventDefault();
  if(e.repeat)return;keys.add(k);
  ({e:enter,f:action,v:camera,m:citymap,r:radio,c:tune,h:horn,b:trail})[k]?.()
 });
 window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
 let can=$('game');can.onpointerdown=e=>{can.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,id:e.pointerId}};
 can.onpointermove=e=>{if(!drag||e.pointerId!==drag.id)return;let u=e.clientX-drag.x,v=e.clientY-drag.y;
 yaw-=u*.006;tilt=clamp(tilt+v*.004,mode===1?-.74:-.09,1.24);lookUntil=t+1.5;drag.x=e.clientX;drag.y=e.clientY};
 can.onlostpointercapture=()=>drag=null;
 let j=$('joy');j.onpointerdown=e=>{j.setPointerCapture(e.pointerId);j.onpointermove(e)};
 j.onpointermove=e=>{if(!j.hasPointerCapture(e.pointerId))return;let q=j.getBoundingClientRect(),x=e.clientX-q.left-q.width/2,y=e.clientY-q.top-q.height/2,s=max(34,hypot(x,y));joy.x=x/s;joy.y=y/s;$('knob').style.transform='translate('+joy.x*33+'px,'+joy.y*33+'px)'};
 j.onlostpointercapture=()=>{joy.x=joy.y=0;$('knob').style.transform='none'};
 $('fast').onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId);fast=true};$('fast').onlostpointercapture=()=>fast=false;
 for(let [id,fn] of Object.entries({city:citymap,mini:citymap,mapkey:citymap,map:citymap,camera,tune,radio,trail,action,enter,nav:()=>{goal=null;refresh()}}))$(id).onclick=e=>{e.currentTarget.blur();fn()};
 $('veil').onclick=e=>{if(e.target===$('veil'))closePanel()}
}
async function init(){
 await Promise.all([document.fonts.load('800 24px DM'),document.fonts.load('800 24px Hindi'),document.fonts.load('500 14px DM')]);
 resize();lighting();drawAtlas();indexMap();pave();ground();skyDetails();shadows();hero();decorate();stream(foot);dress();garage();populate();controls();setupUI();frame(0);$('loading').hidden=true
}
init().catch(e=>{console.error(e);$('loading').innerText='Could not start the city. '+e.message})

