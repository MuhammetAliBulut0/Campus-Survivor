"""Arm pose verification by world positions + 4-side screenshots.
Rest states: both hands must be below the shoulder, away from the head, pivots in place."""
import asyncio, json, os, math
from playwright.async_api import async_playwright
THREE = open('/tmp/t3/package/build/three.js').read()
SRC = os.environ.get('SRC', '/home/claude/campus.html')
HTML = open(SRC).read().replace('function camUpdate(dt){', 'function camUpdate(dt){if(window.__CAM){const C=window.__CAM;camera.position.fromArray(C[0]);camera.lookAt(C[1][0],C[1][1],C[1][2]);camera.fov=C[2];camera.updateProjectionMatrix();return}', 1)
HTML = HTML.replace('function cutUpdate(dt){if(!CUT)return;camera.position.lerp', 'function cutUpdate(dt){if(!CUT)return;if(window.__CAM){const C=window.__CAM;camera.position.fromArray(C[0]);camera.lookAt(C[1][0],C[1][1],C[1][2]);camera.fov=C[2];camera.updateProjectionMatrix()}else camera.position.lerp', 1)
VP = {'desk': (1280, 760, False), 'mob': (390, 844, True)}[os.environ.get('VP', 'desk')]
OUT = '/home/claude/shots/pose_' + os.environ.get('VP', 'desk') + '_'
results = []

def judge(name, rep, rest=True):
    ok = True; why = []
    if rep is None: return
    for i, a in enumerate(rep['arms']):
        side = 'L' if i == 0 else 'R'
        if rest == 'swing' and a['dHead'] < .45: ok = False; why.append(f'{side} hand near head d={a["dHead"]:.2f}')
        if rest is True and not a.get('spray'):
            if a['hy'] > a['sy'] - .15: ok = False; why.append(f'{side} hand high hy={a["hy"]:.2f} sy={a["sy"]:.2f}')
            if a['dHead'] < .45: ok = False; why.append(f'{side} hand near head d={a["dHead"]:.2f}')
        if a['pivOff'] > 1e-3: ok = False; why.append(f'{side} shoulder pivot moved {a["pivOff"]:.3f}')
    results.append({'case': name, 'state': rep['st'], 'ok': ok, 'why': why, 'arms': [{k: (round(v, 3) if isinstance(v, float) else v) for k, v in a.items()} for a in rep['arms']]})

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': VP[0], 'height': VP[1]}, has_touch=VP[2], is_mobile=VP[2], locale='tr-TR'); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        async def route(r):
            u = r.request.url
            if 'three' in u: await r.fulfill(body=THREE, content_type='application/javascript')
            elif u.startswith('http://game'): await r.fulfill(body=HTML, content_type='text/html')
            else: await r.abort()
        await pg.route('**/*', route)
        await pg.goto('http://game/?gq=med#debug'); await pg.wait_for_timeout(4500)
        rep = lambda: pg.evaluate('KZG.pose()')
        async def sample(name, secs, rest=True, step=250):
            n = int(secs * 1000 / step)
            for i in range(max(1, n)):
                judge(f'{name}#{i}', await rep(), rest); await pg.wait_for_timeout(step)
        async def shoot4(tag, h=1.0, R=2.6):
            P = await pg.evaluate('[KZG.P.x,KZG.P.z,KZG.rig.root.rotation.y]')
            for k, ang in enumerate([0, math.pi / 2, math.pi, -math.pi / 2]):
                a = P[2] + ang
                await pg.evaluate(f'window.__CAM=[[{P[0] + math.sin(a) * R},{h + .3},{P[1] + math.cos(a) * R}],[{P[0]},{h},{P[1]}],38]')
                await pg.wait_for_timeout(450); await pg.screenshot(path=f'{OUT}{tag}_{k}.png')
            await pg.evaluate('window.__CAM=null')
        # 1-2: name, look editor, difficulty, menu (the user's path)
        await pg.fill('#nameI', 'Mali'); await pg.click('#nameF button'); await pg.wait_for_timeout(600)
        await sample('look', 2)
        for k, v in [('hair', '1'), ('skin', '2'), ('style', '1'), ('style', '0')]:
            await pg.evaluate(f"(()=>{{const b=[...document.querySelectorAll('#lookOv button')].find(x=>x.dataset.k==='{k}'&&x.dataset.v==='{v}');b&&b.click()}})()"); await pg.wait_for_timeout(500)
        await sample('look-edited', 2)
        await pg.click('#lookOk'); await pg.wait_for_timeout(300); await sample('diff', 1)
        await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(800)
        await sample('menu', 9, step=400)
        await shoot4('menu')
        # 3: story start (exactly the screenshot path)
        await pg.evaluate("document.getElementById('start').click()"); await pg.wait_for_timeout(1500)
        await pg.screenshot(path=OUT + 's0_first.png')
        for i in range(8):
            if await pg.evaluate('KZG.st') != 'cut': break
            await sample(f's0-panel{i}', 1.2)
            await pg.evaluate('KZG.tap();KZG.tap()'); await pg.wait_for_timeout(400)
        await pg.evaluate("document.querySelectorAll('.ov.on').forEach(o=>{if(o.id!=='menu')o.classList.remove('on')})")
        # 4: all ending cutscenes
        for sc in ['e1', 'e2', 'e3', 'e4', 'e5']:
            await pg.evaluate(f"KZG.scene('{sc}')"); await pg.wait_for_timeout(1800)
            for i in range(10):
                if await pg.evaluate('KZG.st') != 'cut': break
                r0 = await rep(); judge(f'{sc}-panel{i}', r0, True)
                await pg.wait_for_timeout(900); judge(f'{sc}-panel{i}b', await rep(), True)
                await pg.evaluate('KZG.tap();KZG.tap()'); await pg.wait_for_timeout(300)
            await pg.evaluate("document.querySelectorAll('.ov.on').forEach(o=>{if(o.id!=='menu')o.classList.remove('on')})")
        await pg.evaluate("KZG.ch(1)"); await pg.wait_for_timeout(1500)
        await pg.evaluate("KZG.sv.seen.s0=1;KZG.sv.god=true;document.getElementById('start').click()"); await pg.wait_for_timeout(1500)
        await pg.evaluate("for(const q of KZG.Z)q.hp=0;KZG.step(5)")
        # 5: gameplay idle
        await sample('play-idle', 2); await shoot4('idle')
        # 6: running
        await pg.keyboard.down('KeyW'); await sample('run', 1.5, rest='swing'); await pg.keyboard.up('KeyW'); await pg.wait_for_timeout(700); await sample('after-run', 1)
        # 7: manual attack with targets, then release
        await pg.evaluate("for(let i=0;i<4;i++)KZG.spawn('ogr',KZG.P.x+(i-1.5)*2,KZG.P.z+7);KZG.freeze()")
        await pg.mouse.move(VP[0] / 2, VP[1] / 2); await pg.mouse.down(); await sample('firing', 2, rest=False); await pg.mouse.up()
        await pg.wait_for_timeout(900); await sample('after-fire', 1.2)
        # 8: auto fire with and without targets
        await pg.evaluate("KZG.sv.fire='auto'"); await sample('auto-with-targets', 1.5, rest=False)
        await pg.evaluate("for(const q of KZG.Z)q.hp=0;KZG.step(5)"); await pg.wait_for_timeout(1200); await sample('auto-no-target', 1.5)
        await pg.evaluate("KZG.sv.fire='hold'")
        # 9: ult
        await pg.evaluate("KZG.P.pw=1"); await pg.keyboard.press('Space'); await pg.wait_for_function('KZG.rig.st.ult<=0', timeout=20000); await pg.wait_for_timeout(300); await sample('after-ult', 1)
        # 10: damage
        await pg.evaluate("KZG.P.hp=Math.max(2,KZG.P.hp);KZG.P.hp-=1"); await pg.wait_for_timeout(200); await sample('hurt', .3, rest=False); await pg.wait_for_function('KZG.rig.st.hurt<=0', timeout=20000); await pg.wait_for_timeout(300); await sample('after-hurt', 1)
        # 15: ammo empty + hold fire
        await pg.evaluate("for(let i=0;i<3;i++)KZG.spawn('ogr',KZG.P.x+(i-1)*2,KZG.P.z+7);KZG.freeze();KZG.P.ammo=0"); await pg.mouse.down(); await sample('fire-empty', 1.5); await pg.mouse.up()
        # 14: pause / resume
        await pg.evaluate("document.getElementById('pauseB').click()"); await pg.wait_for_timeout(500); await sample('paused', 1)
        await pg.evaluate("document.getElementById('resume').click()"); await pg.wait_for_timeout(500); await sample('resumed', 1)
        # 11: death and retry
        await pg.evaluate("KZG.sv.god=false;KZG.P.hp=0;KZG.P.inv=0;KZG.step(2)")
        for i in range(20):
            if await pg.evaluate('KZG.st') == 'over': break
            await pg.evaluate("KZG.P.hp=0;KZG.step(3)"); await pg.wait_for_timeout(200)
        await sample('dead-screen', 1, rest=False)
        await pg.evaluate("document.getElementById('again').click()"); await pg.wait_for_timeout(1800)
        await pg.evaluate("KZG.sv.god=true"); await sample('after-respawn', 1.5)
        # 13: chapter change
        await pg.evaluate("document.getElementById('pauseB').click()"); await pg.wait_for_timeout(300); await pg.evaluate("document.getElementById('quit').click()"); await pg.wait_for_timeout(900)
        await pg.evaluate("KZG.ch(3)"); await pg.wait_for_timeout(2000); await pg.evaluate("document.getElementById('start').click()"); await pg.wait_for_timeout(1500)
        if await pg.evaluate('KZG.st') == 'cut': await pg.evaluate("document.getElementById('cutSkip').click()"); await pg.wait_for_timeout(1200)
        await sample('chapter3-play', 1.5); await shoot4('ch3')
        # 12: costume change (old rig and back)
        await pg.evaluate("document.getElementById('pauseB').click()"); await pg.wait_for_timeout(300); await pg.evaluate("document.getElementById('quit').click()"); await pg.wait_for_timeout(900)
        await pg.evaluate("KZG.cost('dino')"); await pg.wait_for_timeout(1200); await sample('menu-dino', 3, step=400); await shoot4('dino')
        await pg.evaluate("KZG.cost('ogrenci')"); await pg.wait_for_timeout(1200); await sample('menu-back-ogrenci', 2)
        await pg.evaluate("document.getElementById('start').click()"); await pg.wait_for_timeout(1500); await sample('play-after-costume', 1.5)
        bad = [r for r in results if not r['ok']]
        json.dump(results, open(OUT + 'results.json', 'w'), ensure_ascii=False, indent=1)
        print('checks', len(results), 'failed', len(bad), 'errors', errs[:3])
        for r in bad[:25]: print('FAIL', r['case'], r['state'], r['why'])
        await b.close()
asyncio.run(main())
