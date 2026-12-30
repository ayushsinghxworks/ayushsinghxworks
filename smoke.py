from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':1024,'height':768})
 p.on('pageerror',lambda e:print('ERR',e,flush=True))
 p.on('console',lambda e:print(e.text[:180],flush=True) if e.type=='error' else None)
 p.add_init_script("window.requestAnimationFrame=()=>0")
 p.goto("http://127.0.0.1:8040/",wait_until='commit',timeout=90000)
 p.wait_for_function('document.getElementById("loading")?.hidden===true',polling=200,timeout=120000)
 print('Loaded',flush=True)
 print(p.evaluate("""()=>{
 let results=[],check=(k,v)=>{results.push([k,v]);if(!v)throw Error(k)};
 check('map',roads.length>2000); check('walk start',!blocked(foot.x,foot.z,.32));
 keys.add('w');for(let j=0;j<15;j++)move(.05);check('walk',foot.z<0);keys.clear();enter();check('entry',driving);
 check('cockpit',inCab()&&!$('cockpit').hidden);check('auto stand',traffic.filter(o=>o.m===3&&!o.l).length===3);check('animals', ['cow','dog','goat'].every(k=>actors.some(o=>o.kind===k)));check('parked contact',parkedHit(7.32,-17.4,.3));check('posters',ads.length===16);check('map labels',extraPlaces.length>=15);check('dividers',separators.length>100&&dividerHit(separators[0].x,separators[0].z,.1));
 drive.gas=1;setGear(-1);move(.05);check('reverse',velocity<0);drive.gas=0;drive.brake=1;move(.05);check('braking',velocity===0);setGear(1);drive.brake=0;keys.add('a');move(.1);check('turn',drive.angle<0);keys.clear();move(.1);check('center',drive.angle===0);
 let pet=actors.find(q=>q.kind==='dog'),test={...pet,x:park.x,z:park.z,phase:0};velocity=6;moveWalker(test,.02,0);check('contact',test.reaction?.hit&&velocity<6);velocity=0;signalUntil=1;test={...pet,x:park.x+5*sin(park.a),z:park.z-5*cos(park.a),phase:0};moveWalker(test,.02,0);check('horn',test.reaction&&!test.reaction.hit);signalUntil=0;

 keys.add('w');for(let j=0;j<30;j++)move(.05);check('drive',park.z<-8);keys.clear();keys.add(' ');for(let j=0;j<25;j++)move(.05);keys.clear();enter();check('exit',!driving);
 for(let k=0;k<6;k++){setVehicle(k);check('vehicle '+k,car.geometry.attributes.position.count>50)}
 for(let i=0;i<18;i++){visit(i);check('spot '+i,dist(foot,spots[i])<10);if(i>0&&i<9){
 check('attraction '+i,active?.i===i); action();check('modal '+i,paused);
 if(i===7)$('bat').style.left='48%';
 let btn=$('panel').querySelector('button:not(.panelHead button)');btn.click();check('stamp '+i,stamps.includes(i));
 }}
 check('cover',landTypes.length===1024*1024&&new Set(landTypes).size>=5);
 check('original textures',materials[0].complete&&materials[1].complete&&new Set(stock.values()).size===16);
 check('services',services.length===22&&extraPlaces.length===33);
 visit(3);keys.add('w');for(let j=0;j<182;j++)move(.05);keys.clear();
 check('walk to the train',stationFrame(foot).z<-28);
 check('train collision',blocked(stationPos(0,-42).x,stationPos(0,-42).z,.32));
 citymap();filterPlaces('जं');check('Hindi search',!$('places').querySelectorAll('button.list')[3].hidden);filterPlaces('bank');
 check('bank search',$('places').querySelectorAll('button.list:not([hidden])').length===2);
 filterPlaces('not-a-place');check('empty search',!$('noneFound').hidden);filterPlaces('');closePanel();
 for(let s of extraPlaces){focusSpot=s;travel();check(s.name,dist(foot,s)<36&&!blocked(foot.x,foot.z,.27))}
 check('trail complete',stamps.length===8);trail();check('reset',!!$('panel').innerText.includes('Start again'));
 citymap();$('places').querySelector('button.list:last-child').click();check('extra map point',focusSpot===extraPlaces.at(-1));selectSpot(1);travel();check('travel',active.i===1);
 tune();change('light',1);check('light',cfg.light===1);change('crowd',2);check('crowd',actors.length>10);
 change('quality',0);check('low',!gpu.shadowMap.enabled);beginRun();check('start run',delivery&&goal===spots[1]);Object.assign(foot,{x:-11,z:-20});refresh();action();fruit(1);check('basket',goal===spots[2]);Object.assign(foot,{x:87,z:-469});refresh();action();check('finish run',!delivery&&record>0);closePanel();
 beginQuiz();check('start quiz',quiz.list.length===5);for(let i=0;i<5;i++){citymap();let s=spots[quiz.list[i?i:0]];guessPin=s;quizSubmit();check('guess '+i,$('panel').innerText.includes('1,000')||$('panel').innerText.includes('1000'));closePanel()}
 check('end quiz',!quiz);radio();check('songs',tracks.length===2);return results
 }"""),flush=True)
 p.locator('#play').click(timeout=60000)
 p.wait_for_function('playerAudio.currentTime>0 && street.currentTime>0',polling=200,timeout=60000)
 print('AUDIO',p.evaluate('[playerAudio.duration,playerAudio.currentTime]'))
 b.close()
