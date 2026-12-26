"""Random-player fuzz test: every mode x device profile.
Checks: auto-walk (input stuck), raised arm when idle, stuck screens, JS errors."""
import asyncio, json, os, random, time
from playwright.async_api import async_playwright
THREE = open('/tmp/t3/package/build/three.js').read()
HTML = open(os.environ.get('SRC', '/home/claude/campus.html')).read()
if 'get K(){return K}' not in HTML: HTML = HTML.replace('window.KZG={', 'window.KZG={get K(){return K},get joy(){return joy},get rig(){return rig},gq:()=>0,', 1)
PROFILES = [dict(id='desk', vp=(1366, 768), touch=False), dict(id='phone', vp=(390, 844), touch=True), dict(id='tablet', vp=(1024, 768), touch=True)]
MODES = [('story', 1), ('story', 2), ('story', 3), ('story', 4), ('story', 5), ('story', 6), ('daily', 0), ('efe', 0), ('yurt', 0), ('quiz', 0), ('time', 0), ('boss', 0)]
SECS = float(os.environ.get('SECS', '40'))
ONLY = os.environ.get('ONLY')
GQ = os.environ.get('GQ', 'low')

async def run_profile(p, prof, out):
    W, H = prof['vp']
    ctx = await p.new_context(viewport={'width': W, 'height': H}, has_touch=prof['touch'], is_mobile=prof['touch'] and W < 800, locale='tr-TR')
    pg = await ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append('PAGEERR ' + str(e)[:300]))
    pg.on('console', lambda m: errs.append('CONSOLE ' + m.text[:300]) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
    async def route(r):
        u = r.request.url
        if 'three' in u: await r.fulfill(body=THREE, content_type='application/javascript')
        elif u.startswith('http://game'): await r.fulfill(body=HTML, content_type='text/html')
        else: await r.abort()
    await pg.route('**/*', route)
    cdp = await ctx.new_cdp_session(pg) if prof['touch'] else None
    tid = [100]
    async def touch(kind, pts):
        await cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [{'x': x, 'y': y, 'id': i} for (x, y, i) in pts]})
    await pg.goto(f'http://game/?gq={GQ}#debug'); await pg.wait_for_timeout(4500)
    await pg.fill('#nameI', 'Fuzz'); await pg.click('#nameF button'); await pg.wait_for_timeout(400)
    await pg.click('#lookOk'); await pg.wait_for_timeout(200); await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(500)
    await pg.evaluate("KZG.sv.seen.s0=1;KZG.sv.ch=6;KZG.sv.kis=1;KZG.sv.xp=6")
    for mode, ch in MODES:
        key = f"{prof['id']}:{mode}{ch or ''}"
        if ONLY and ONLY not in key: continue
        R = dict(key=key, issues=[], actions=0, states={}, idle_checks=0)
        try:
            await pg.reload(); await pg.wait_for_timeout(3500)
            if await pg.evaluate("KZG.st") == 'name':
                await pg.fill('#nameI', 'Fuzz'); await pg.click('#nameF button'); await pg.wait_for_timeout(300)
            await pg.evaluate("document.querySelectorAll('.ov.on').forEach(o=>{if(o.id!=='menu')o.classList.remove('on')})")
            if mode == 'story':
                await pg.evaluate(f"KZG.ch({ch})"); await pg.wait_for_timeout(1500)
                await pg.evaluate("document.getElementById('start').click()")
            else:
                await pg.evaluate("KZG.ch(1)"); await pg.wait_for_timeout(1200)
                await pg.evaluate("document.getElementById('chB').click()"); await pg.wait_for_timeout(400)
                await pg.evaluate(f"document.querySelector('#modes .up[data-id=m{mode}]').click()")
            await pg.wait_for_timeout(1500)
            t0 = time.time(); last_state = None; state_since = time.time()
            while time.time() - t0 < SECS:
                st = await pg.evaluate("KZG.st")
                R['states'][st] = R['states'].get(st, 0) + 1
                if st != last_state: last_state = st; state_since = time.time()
                elif st != 'play' and time.time() - state_since > 15:
                    R['issues'].append(f'stuck in state {st} for 15s'); break
                if st == 'cut':
                    await pg.wait_for_timeout(1100)
                    arm = await pg.evaluate("KZG.st==='cut'&&KZG.rig&&KZG.rig.v2?[KZG.rig.armR.rotation.x,KZG.rig.armL.rotation.x]:[0,0]")
                    if max(abs(arm[0]), abs(arm[1])) > 1.4: R['issues'].append(f'arm raised in cut {arm}')
                    if random.random() < .5: await pg.evaluate("KZG.tap()")
                    else: await pg.evaluate("document.getElementById('cutSkip').click()")
                    await pg.wait_for_timeout(300); continue
                if st == 'level':
                    await pg.evaluate("(()=>{const b=[...document.querySelectorAll('#ups .up')];if(b.length)b[Math.random()*b.length|0].click()})()"); await pg.wait_for_timeout(300); continue
                if st == 'ult':
                    await pg.evaluate("(()=>{const b=[...document.querySelectorAll('#ults .up')];if(b.length&&Math.random()<.7)b[Math.random()*b.length|0].click();else document.getElementById('ultKeep').click()})()"); await pg.wait_for_timeout(300); continue
                if st == 'quiz':
                    await pg.evaluate("(()=>{const b=[...document.querySelectorAll('#qA button')];if(b.length)b[Math.random()*b.length|0].click()})()"); await pg.wait_for_timeout(700); continue
                if st == 'clear':
                    await pg.evaluate("(()=>{const b=document.getElementById(Math.random()<.5?'clrNext':'clrStay');if(b&&b.offsetParent)b.click();else{const c=document.querySelector('#clrOv .big');c&&c.click()}})()"); await pg.wait_for_timeout(800); continue
                if st == 'over':
                    await pg.evaluate("document.getElementById('again').click()"); await pg.wait_for_timeout(1200); continue
                if st in ('pause', 'set'):
                    arm = await pg.evaluate("KZG.rig&&KZG.rig.v2?[KZG.rig.armR.rotation.x,KZG.rig.armL.rotation.x]:[0,0]")
                    await pg.wait_for_timeout(1300)
                    arm2 = await pg.evaluate("KZG.rig&&KZG.rig.v2?[KZG.rig.armR.rotation.x,KZG.rig.armL.rotation.x]:[0,0]")
                    if max(abs(arm2[0]), abs(arm2[1])) > 1.4: R['issues'].append(f'arm raised while paused {arm2}')
                    await pg.evaluate("(()=>{const s=document.getElementById('setBack');if(s&&s.offsetParent){s.click();return}document.getElementById('resume').click()})()"); await pg.wait_for_timeout(400); continue
                if st in ('menu', 'chs', 'diff', 'shop', 'name', 'look', 'mset'):
                    await pg.evaluate("document.querySelectorAll('.ov.on').forEach(o=>{if(o.id!=='menu')o.classList.remove('on')});document.getElementById('start').click()"); await pg.wait_for_timeout(1200); continue
                if st != 'play':
                    await pg.wait_for_timeout(400); continue
                # ---- random action burst ----
                a = random.random(); R['actions'] += 1
                if not prof['touch']:
                    if a < .35:
                        keys = random.sample(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowLeft', 'ArrowRight'], random.randint(1, 3))
                        for k in keys: await pg.keyboard.down(k)
                        await pg.wait_for_timeout(random.randint(150, 1200))
                        for k in keys: await pg.keyboard.up(k)
                    elif a < .55:
                        await pg.mouse.move(W * .5, H * .5); await pg.mouse.down(); await pg.wait_for_timeout(random.randint(100, 900)); await pg.mouse.up()
                    elif a < .65:
                        await pg.mouse.move(W * .5, H * .5); await pg.mouse.down(button='right')
                        for i in range(6): await pg.mouse.move(W * .5 + i * 30, H * .5 + i * 4); await pg.wait_for_timeout(40)
                        await pg.mouse.up(button='right')
                    elif a < .72:
                        await pg.keyboard.down('KeyW'); await pg.keyboard.press('Space'); await pg.wait_for_timeout(300); await pg.keyboard.up('KeyW')
                    elif a < .78:
                        await pg.keyboard.down('KeyD'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300); await pg.keyboard.up('KeyD')
                    elif a < .84:
                        await pg.keyboard.down('KeyW'); await pg.evaluate("KZG.P.xp=KZG.P.need;KZG.lv&&KZG.lv()"); await pg.wait_for_timeout(500); await pg.keyboard.up('KeyW')
                    elif a < .88:
                        await pg.keyboard.press('KeyC')
                    elif a < .92:
                        await pg.evaluate(f"KZG.gq('{random.choice(['low','med','high'])}')")
                    elif a < .95:
                        await pg.evaluate("KZG.wave(Math.max(KZG.P?0:0,4))")
                    else:
                        await pg.evaluate("KZG.clear()")
                else:
                    if a < .4:
                        x0, y0 = W * .2, H * .78; i = tid[0]; tid[0] += 1
                        await touch('touchStart', [(x0, y0, i)])
                        dx, dy = random.uniform(-60, 60), random.uniform(-60, 60)
                        for s in range(5): await touch('touchMove', [(x0 + dx * s / 4, y0 + dy * s / 4, i)]); await pg.wait_for_timeout(60)
                        await pg.wait_for_timeout(random.randint(100, 900))
                        if random.random() < .15:
                            await pg.evaluate("KZG.P.xp=KZG.P.need;KZG.lv&&KZG.lv()"); await pg.wait_for_timeout(300)
                        await touch('touchEnd', [])
                    elif a < .6:
                        b = await pg.evaluate("(()=>{const r=document.getElementById('fire').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()")
                        i = tid[0]; tid[0] += 1
                        await touch('touchStart', [(b[0], b[1], i)]); await pg.wait_for_timeout(random.randint(60, 900)); await touch('touchEnd', [])
                    elif a < .7:
                        x0, y0 = W * .75, H * .45; i = tid[0]; tid[0] += 1
                        await touch('touchStart', [(x0, y0, i)])
                        for s in range(5): await touch('touchMove', [(x0 - s * 20, y0, i)]); await pg.wait_for_timeout(40)
                        await touch('touchEnd', [])
                    elif a < .78:
                        # joystick + fire at the same time (two fingers)
                        b = await pg.evaluate("(()=>{const r=document.getElementById('fire').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()")
                        i, j = tid[0], tid[0] + 1; tid[0] += 2
                        await touch('touchStart', [(W * .2, H * .78, i)]); await touch('touchMove', [(W * .2 + 40, H * .78 - 30, i)])
                        await touch('touchStart', [(W * .2 + 40, H * .78 - 30, i), (b[0], b[1], j)]); await pg.wait_for_timeout(500)
                        await touch('touchEnd', [(b[0], b[1], j)]); await touch('touchEnd', [])
                    elif a < .84:
                        await pg.evaluate("KZG.P.pw=1"); await pg.evaluate("document.getElementById('power').click()")
                    elif a < .88:
                        await pg.evaluate("document.getElementById('pauseB').click()")
                    elif a < .92:
                        await pg.evaluate(f"KZG.gq('{random.choice(['low','med'])}')")
                    elif a < .96:
                        await pg.evaluate("KZG.wave(4)")
                    else:
                        await pg.evaluate("KZG.clear()")
                # ---- idle check: nothing pressed, player must stay put ----
                if await pg.evaluate("KZG.st") == 'play':
                    s0 = await pg.evaluate("[KZG.P.x,KZG.P.z,KZG.P.dashT]")
                    await pg.wait_for_timeout(900)
                    s1 = await pg.evaluate("({st:KZG.st,p:[KZG.P.x,KZG.P.z,KZG.P.dashT],K:Object.entries(KZG.K).filter(e=>e[1]).map(e=>e[0]),joy:[KZG.joy.id,KZG.joy.x,KZG.joy.y],arm:KZG.rig&&KZG.rig.v2?KZG.rig.armR.rotation.x:0,th:KZG.P.throwT})")
                    R['idle_checks'] += 1
                    if s1['st'] == 'play':
                        moved = ((s1['p'][0] - s0[0]) ** 2 + (s1['p'][1] - s0[1]) ** 2) ** .5
                        if s1['K'] or (s1['joy'][0] is not None) or abs(s1['joy'][1]) + abs(s1['joy'][2]) > 0:
                            R['issues'].append(f"input stuck after action {R['actions']}: K={s1['K']} joy={s1['joy']}")
                        elif moved > 1.2 and s0[2] <= 0 and s1['p'][2] <= 0:
                            R['issues'].append(f"moved {moved:.2f}m with no input")
        except Exception as e:
            R['issues'].append('TEST EXC ' + str(e)[:200])
        R['errors'] = list(dict.fromkeys(errs))[:6]; errs.clear()
        out.append(R); print(json.dumps(R, ensure_ascii=False), flush=True)
    await ctx.close()

async def main():
    out = []
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        for prof in PROFILES:
            if os.environ.get('PROF') and prof['id'] != os.environ['PROF']: continue
            await run_profile(b, prof, out)
        await b.close()
    json.dump(out, open(os.environ.get('OUT', '/home/claude/test/fuzz_results.json'), 'w'), ensure_ascii=False, indent=1)
    bad = [r for r in out if r['issues'] or r['errors']]
    print('SESSIONS', len(out), 'WITH PROBLEMS', len(bad))
asyncio.run(main())
