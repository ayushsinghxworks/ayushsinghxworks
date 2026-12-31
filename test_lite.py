from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox','--disable-webgl'])
    page = browser.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
    errors = []
    page.on('console',lambda m:print(m.text[:180],flush=True) if m.type=='error' else None)
    page.on('pageerror',lambda error: errors.append(error))
    page.set_content(Path('index.html').read_text())
    page.wait_for_timeout(900)
    assert not errors, errors
    assert page.evaluate("lite && $('loading').hidden && t>0")
    page.screenshot(path='/tmp/mau-lite.png')
    pos = page.locator('#joy').bounding_box()
    x,y = pos['x']+pos['width']/2,pos['y']+pos['height']/2
    page.mouse.move(x,y)
    page.mouse.down()
    page.mouse.move(x,y-40)
    page.wait_for_timeout(450)
    page.mouse.up()
    assert page.evaluate('foot.z < 1 && joy.y === 0')
    page.locator('#enter').tap()
    assert page.evaluate("driving && !$('cockpit').hidden && $('mirror').hidden")
    page.mouse.move(**page.locator('#accelerate').evaluate("b=>{let q=b.getBoundingClientRect();return {x:q.x+q.width/2,y:q.y+q.height/2}}"))
    page.mouse.down()
    page.wait_for_timeout(850)
    page.mouse.up()
    assert page.evaluate('velocity > 0 && park.z < -2.2')
    page.screenshot(path='/tmp/mau-lite-car.png')
    page.locator('#map').tap()
    page.locator('#placeFilter').fill('Mau Junction')
    page.locator('button.list:visible').tap()
    page.locator('[onclick="travel()"]').tap()
    assert page.evaluate('!driving && active.i===3')
    page.locator('#action').tap()
    page.locator('[onclick="ticket()"]').tap()
    assert page.evaluate('stamps.includes(3)')
    page.locator('#tune').tap()
    assert page.locator('[data-mode="3d"]').is_visible()
    page.evaluate('closePanel()')
    page.set_viewport_size(dict(width=844,height=390))
    page.wait_for_timeout(250)
    assert page.evaluate("!paused && $('game').width>=844")
    page.screenshot(path='/tmp/mau-lite-landscape.png')
    assert page.evaluate("""() => {
        for (let i=0; i<spots.length; i++) {
          visit(i); paintLite();
          if(dist(foot, spots[i])>10 || (i>0 && i<9 && active?.i!==i))return false;
        }
        for (const s of extraPlaces) {focusSpot=s;travel();paintLite();}
        return extraPlaces.length===33;
    }""")
    assert not errors, errors
    print('PASS WebGL disabled, live frames, walk, enter, accelerate, travel, ticket, settings, rotate, 51 locations')
    browser.close()
