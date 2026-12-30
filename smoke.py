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
 keys.add('w');for(let j=0;j<30;j++)move(.05);check('drive',park.z<-8);keys.clear();enter();check('exit',!driving);
 for(let k=0;k<6;k++){setVehicle(k);check('vehicle '+k,car.geometry.attributes.position.count>50)}
 for(let i=0;i<18;i++){visit(i);check('spot '+i,dist(foot,spots[i])<10);if(i>0&&i<9){
 check('attraction '+i,active?.i===i); action();check('modal '+i,paused);
 if(i===7)$('bat').style.left='48%';
 let btn=$('panel').querySelector('button:not(.panelHead button)');btn.click();check('stamp '+i,stamps.includes(i));
 }}
 check('trail complete',stamps.length===8);trail();check('reset',!!$('panel').innerText.includes('Start again'));
 citymap();selectSpot(1);travel();check('travel',active.i===1);
 tune();change('light',1);check('light',cfg.light===1);change('crowd',2);check('crowd',actors.length>10);
 change('quality',0);check('low',!gpu.shadowMap.enabled);beginRun();check('start run',delivery&&goal===spots[1]);Object.assign(foot,{x:-11,z:-20});refresh();action();fruit(1);check('basket',goal===spots[2]);Object.assign(foot,{x:87,z:-469});refresh();action();check('finish run',!delivery&&record>0);closePanel();
 beginQuiz();check('start quiz',quiz.list.length===5);for(let i=0;i<5;i++){citymap();let s=spots[quiz.list[i?i:0]];guessPin=s;quizSubmit();check('guess '+i,$('panel').innerText.includes('1,000')||$('panel').innerText.includes('1000'));closePanel()}
 check('end quiz',!quiz);radio();check('songs',tracks.length===2);return results
 }"""),flush=True)
 p.locator('#play').click(timeout=60000)
 p.wait_for_function('playerAudio.currentTime>0 && street.currentTime>0',polling=200,timeout=60000)
 print('AUDIO',p.evaluate('[playerAudio.duration,playerAudio.currentTime]'))
 b.close()
