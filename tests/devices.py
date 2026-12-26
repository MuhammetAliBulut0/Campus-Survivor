"""10 simulated testers: 5 desktop (mouse/keyboard) + 5 phones/tablets (multi-touch)."""
import asyncio, json, math, os
from playwright.async_api import async_playwright
THREE = open('/tmp/t3/package/build/three.js').read()
HTML = open('/home/claude/campus.html').read()
ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']

DESK = [
  dict(id='D1', name='Ayşe', vp=(1920, 1080), style='wasd_left', intro=True),
  dict(id='D2', name='Mert', vp=(1366, 768), style='right_look'),
  dict(id='D3', name='Can', vp=(1280, 720), style='auto_fire'),
  dict(id='D4', name='Zeynep', vp=(1440, 900), style='fps_cam'),
  dict(id='D5', name='Emre', vp=(1024, 768), style='keys_only'),
]
PHONE = [
  dict(id='P1', name='Elif', dev='iPhone SE', style='joy_fire', intro=True),
  dict(id='P2', name='Burak', dev='iPhone 13', style='joy_fire_look'),
  dict(id='P3', name='Selin', dev='Pixel 7', style='tap_spam'),
  dict(id='P4', name='Deniz', dev='Galaxy S9+', style='landscape'),
  dict(id='P5', name='Kerem', dev='iPad Mini', style='joy_fire'),
]

async def route(r):
    u = r.request.url
    if 'three' in u: await r.fulfill(body=THREE, content_type='application/javascript')
    elif u.startswith('http://game'): await r.fulfill(body=HTML, content_type='text/html')
    else: await r.abort()

def overlap(a, b):
    return a and b and not (a['x'] + a['width'] <= b['x'] or b['x'] + b['width'] <= a['x'] or a['y'] + a['height'] <= b['y'] or b['y'] + b['height'] <= a['y'])

async def layout(pg, vw, vh):
    ids = ['fire', 'power', 'pauseB', 'radar', 'hearts', 'wave']
    boxes = {}
    for i in ids:
        boxes[i] = await pg.evaluate(f"(()=>{{const e=document.getElementById('{i}');if(!e||e.offsetParent===null)return null;const r=e.getBoundingClientRect();return {{x:r.x,y:r.y,width:r.width,height:r.height}}}})()")
    issues = []
    for i, b in boxes.items():
        if b is None: continue
        if b['x'] < 0 or b['y'] < 0 or b['x'] + b['width'] > vw + 1 or b['y'] + b['height'] > vh + 1: issues.append(f'{i} ekran dışına taşıyor')
        if i in ('fire', 'power', 'pauseB') and min(b['width'], b['height']) < 40: issues.append(f'{i} dokunma alanı küçük ({int(b["width"])}x{int(b["height"])})')
    keys = [k for k in boxes if boxes[k]]
    for a in range(len(keys)):
        for c in range(a + 1, len(keys)):
            if overlap(boxes[keys[a]], boxes[keys[c]]): issues.append(f'{keys[a]} ile {keys[c]} üst üste')
    return issues, boxes

async def common_start(pg, t, intro):
    await pg.goto('http://game/'+(os.environ.get('GQ') and '?gq='+os.environ['GQ'] or '')+'#debug'); await pg.wait_for_timeout(4000)
    await pg.fill('#nameI', t['name']); await pg.click('#nameF button'); await pg.wait_for_timeout(600)
    await pg.click('#lookL [data-k=style][data-v="%d"]' % (hash(t['name']) % 4)); await pg.wait_for_timeout(300)
    await pg.click('#lookOk'); await pg.wait_for_timeout(300)
    await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(600)
    if not intro: await pg.evaluate('KZG.sv.seen.s0=1')
    await pg.click('#start'); await pg.wait_for_timeout(1200)
    if intro:
        n = 0
        while await pg.evaluate('KZG.st') == 'cut' and n < 14:
            await pg.mouse.click(200, 400) if True else None
            await pg.wait_for_timeout(500); n += 1
        if await pg.evaluate('KZG.st') == 'cut':
            await pg.click('#cutSkip'); await pg.wait_for_timeout(800)
    await pg.wait_for_timeout(800)

async def state(pg):
    return await pg.evaluate('({st:KZG.st,ammo:KZG.P.ammo,cap:KZG.P.cap,x:KZG.P.x,z:KZG.P.z,cy:KZG.P.cy,hp:KZG.P.hp,kills:KZG.wv?0:0})')

async def desktop(b, t, R):
    ctx = await b.new_context(viewport={'width': t['vp'][0], 'height': t['vp'][1]}, locale='tr-TR')
    pg = await ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.route('**/*', route)
    await common_start(pg, t, t.get('intro'))
    W, H = t['vp']; cx, cy = W * .5, H * .5
    s0 = await state(pg); notes = []
    await pg.evaluate('KZG.sv.god=true;KZG.freeze()')
    st = t['style']
    if st in ('wasd_left', 'right_look', 'fps_cam', 'keys_only', 'auto_fire'):
        if st == 'fps_cam':
            for _ in range(1): await pg.keyboard.press('KeyC'); await pg.wait_for_timeout(200)
        if st == 'auto_fire':
            await pg.click('#pauseB'); await pg.click('#setP'); await pg.wait_for_timeout(300)
            await pg.click('#setOv [data-k=fire][data-v=auto]'); await pg.click('#setBack'); await pg.wait_for_timeout(300)
            if await pg.evaluate('KZG.st') == 'pause': await pg.click('#resume')
            await pg.wait_for_timeout(300)
        # 1) right-drag look: must NOT consume books
        a0 = await pg.evaluate('KZG.P.ammo'); c0 = await pg.evaluate('KZG.P.cy')
        await pg.mouse.move(cx, cy); await pg.mouse.down(button='right')
        for i in range(12): await pg.mouse.move(cx + i * 25, cy); await pg.wait_for_timeout(60)
        await pg.mouse.up(button='right'); await pg.wait_for_timeout(300)
        a1 = await pg.evaluate('KZG.P.ammo'); c1 = await pg.evaluate('KZG.P.cy')
        R['sag_tik_bakis'] = {'kitap_once': a0, 'kitap_sonra': a1, 'kamera_dondu': abs(c1 - c0) > .2}
        # 2) WASD walk
        x0 = await pg.evaluate('[KZG.P.x,KZG.P.z]')
        await pg.keyboard.down('KeyW'); await pg.keyboard.down('KeyD'); await pg.wait_for_timeout(1800)
        await pg.keyboard.up('KeyW'); await pg.keyboard.up('KeyD')
        x1 = await pg.evaluate('[KZG.P.x,KZG.P.z]')
        R['yurume_mesafe'] = round(math.dist(x0, x1), 2)
        # 3) fire: left hold or J
        await pg.evaluate("KZG.spawn('ogr',KZG.P.x+Math.sin(KZG.P.cy)*6,KZG.P.z+Math.cos(KZG.P.cy)*6)")
        a2 = await pg.evaluate('KZG.P.ammo')
        if st == 'keys_only':
            await pg.keyboard.down('KeyJ'); await pg.wait_for_timeout(1500); await pg.keyboard.up('KeyJ')
        elif st == 'auto_fire':
            await pg.wait_for_timeout(1500)
        else:
            await pg.mouse.move(cx, cy); await pg.mouse.down(); await pg.wait_for_timeout(1500); await pg.mouse.up()
        a3 = await pg.evaluate('KZG.P.ammo')
        R['atis'] = {'kitap_once': a2, 'kitap_sonra': a3, 'atti': a3 < a2}
        # 4) ult (space)
        await pg.evaluate('KZG.P.pw=1'); await pg.keyboard.press('Space'); await pg.wait_for_timeout(400)
        R['ulti'] = (await pg.evaluate('KZG.P.pw')) < 1
    await pg.screenshot(path=f'/home/claude/test/dev_{t["id"]}_play.png')
    issues, boxes = await layout(pg, W, H); R['yerlesim'] = issues
    # settings & volume
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
    if await pg.evaluate('KZG.st') != 'pause': await pg.click('#pauseB'); await pg.wait_for_timeout(300)
    await pg.click('#setP'); await pg.wait_for_timeout(400)
    await pg.fill('#vol_mu', '20'); await pg.dispatch_event('#vol_mu', 'change'); await pg.wait_for_timeout(200)
    R['ses_ayari_kaydedildi'] = await pg.evaluate('KZG.sv.vol&&KZG.sv.vol.mu===20')
    await pg.screenshot(path=f'/home/claude/test/dev_{t["id"]}_set.png')
    R['ayarlar_tasma'] = await pg.evaluate("(()=>{const c=document.querySelector('#setOv .card');return c?c.scrollHeight>c.clientHeight+2&&getComputedStyle(c).overflowY==='visible':false})()")
    R['hatalar'] = errs
    await ctx.close()

async def touch(cdp, kind, pts):
    await cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [{'x': p[0], 'y': p[1], 'id': p[2]} for p in pts]})

async def phone(p, b, t, R):
    dev = dict(p.devices[t['dev']]); dev.pop('default_browser_type', None)
    if t['style'] == 'landscape':
        dev['viewport'] = {'width': dev['viewport']['height'], 'height': dev['viewport']['width']}
    ctx = await b.new_context(**dev, locale='tr-TR')
    pg = await ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.route('**/*', route)
    cdp = await ctx.new_cdp_session(pg)
    W, H = dev['viewport']['width'], dev['viewport']['height']
    await common_start(pg, t, t.get('intro'))
    await pg.evaluate('KZG.sv.god=true;KZG.freeze()')
    fb = await pg.evaluate("(()=>{const r=document.getElementById('fire').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()")
    pw = await pg.evaluate("(()=>{const r=document.getElementById('power').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()")
    jx, jy = W * .2, H * .8
    st = t['style']
    # joystick walk + simultaneous fire (two fingers)
    x0 = await pg.evaluate('[KZG.P.x,KZG.P.z]')
    await pg.evaluate("KZG.spawn('ogr',KZG.P.x+Math.sin(KZG.P.cy)*6,KZG.P.z+Math.cos(KZG.P.cy)*6)")
    a0 = await pg.evaluate('KZG.P.ammo')
    await touch(cdp, 'touchStart', [(jx, jy, 1)])
    for i in range(6): await touch(cdp, 'touchMove', [(jx + i * 6, jy - i * 9, 1)]); await pg.wait_for_timeout(50)
    if st != 'tap_spam':
        await touch(cdp, 'touchStart', [(jx + 30, jy - 45, 1), (fb[0], fb[1], 2)])
        await pg.wait_for_timeout(1500)
        await touch(cdp, 'touchEnd', [(jx + 30, jy - 45, 1)])
    else:
        await pg.wait_for_timeout(600)
        await touch(cdp, 'touchEnd', [(jx + 30, jy - 45, 1)])
        await pg.wait_for_timeout(100)
        for i in range(8):
            await pg.touchscreen.tap(fb[0], fb[1]); await pg.wait_for_timeout(150)
    if st != 'tap_spam': await touch(cdp, 'touchEnd', [])
    await pg.wait_for_timeout(300)
    x1 = await pg.evaluate('[KZG.P.x,KZG.P.z]'); a1 = await pg.evaluate('KZG.P.ammo')
    R['joystick_mesafe'] = round(math.dist(x0, x1), 2)
    R['atis'] = {'kitap_once': a0, 'kitap_sonra': a1, 'atti': a1 < a0}
    # right-side swipe look (should not fire)
    if st in ('joy_fire_look', 'landscape', 'joy_fire'):
        c0 = await pg.evaluate('KZG.P.cy'); a2 = await pg.evaluate('KZG.P.ammo')
        lx, ly = W * .7, H * .45
        await touch(cdp, 'touchStart', [(lx, ly, 4)])
        for i in range(10): await touch(cdp, 'touchMove', [(lx - i * 12, ly, 4)]); await pg.wait_for_timeout(40)
        await touch(cdp, 'touchEnd', []); await pg.wait_for_timeout(300)
        R['kaydirarak_bakis'] = {'kamera_dondu': abs((await pg.evaluate('KZG.P.cy')) - c0) > .2, 'kitap_gitti': (await pg.evaluate('KZG.P.ammo')) < a2}
    # ult button
    await pg.evaluate('KZG.P.pw=1'); await pg.touchscreen.tap(pw[0], pw[1]); await pg.wait_for_timeout(300)
    R['ulti'] = (await pg.evaluate('KZG.P.pw')) < 1
    await pg.screenshot(path=f'/home/claude/test/dev_{t["id"]}_play.png')
    issues, boxes = await layout(pg, W, H); R['yerlesim'] = issues
    await pg.tap('#pauseB'); await pg.wait_for_timeout(300); await pg.tap('#setP'); await pg.wait_for_timeout(400)
    await pg.screenshot(path=f'/home/claude/test/dev_{t["id"]}_set.png')
    R['ayarlar_kaydirilabilir'] = await pg.evaluate("(()=>{const c=document.querySelector('#setOv .card');const b=document.getElementById('setBack').getBoundingClientRect();return b.bottom<=innerHeight+1||c.scrollHeight>c.clientHeight})()")
    await pg.evaluate("document.getElementById('setBack').scrollIntoView({block:'nearest'})"); await pg.wait_for_timeout(200)
    R['geri_dugmesi_ulasilabilir'] = await pg.evaluate("(()=>{const b=document.getElementById('setBack').getBoundingClientRect();return b.bottom<=innerHeight+1&&b.top>=0})()")
    await pg.screenshot(path=f'/home/claude/test/dev_{t["id"]}_set2.png')
    R['hatalar'] = errs
    await ctx.close()

async def main():
    out = []
    async with async_playwright() as p:
        b = await p.chromium.launch(args=ARGS)
        import os
        only=os.environ.get('ONLY')
        for t in DESK:
            if only and t['id'] not in only: continue
            R = {'id': t['id'], 'kisi': t['name'], 'cihaz': f'Bilgisayar {t["vp"][0]}x{t["vp"][1]}', 'stil': t['style']}
            try: await desktop(b, t, R)
            except Exception as e: R['test_hatasi'] = str(e)[:300]
            print(json.dumps(R, ensure_ascii=False), flush=True); out.append(R)
        for t in PHONE:
            if only and t['id'] not in only: continue
            R = {'id': t['id'], 'kisi': t['name'], 'cihaz': t['dev'] + (' (yatay)' if t['style'] == 'landscape' else ''), 'stil': t['style']}
            try: await phone(p, b, t, R)
            except Exception as e:
                import traceback; R['test_hatasi'] = str(e)[:200]; R['tb']=traceback.format_exc()[-600:]
            print(json.dumps(R, ensure_ascii=False), flush=True); out.append(R)
        await b.close()
    json.dump(out, open('/home/claude/test/device_results%s.json'%('_'+os.environ['ONLY'] if os.environ.get('ONLY') else ''), 'w'), ensure_ascii=False, indent=1)

asyncio.run(main())
