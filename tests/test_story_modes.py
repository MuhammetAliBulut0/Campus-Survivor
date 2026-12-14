import asyncio,sys
from playwright.async_api import async_playwright
THREE=open('three.min.js').read()
HTML=open('../index.html').read()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':420,'height':860},locale='tr-TR')
        errs=[]
        pg.on('pageerror',lambda e:errs.append('PAGEERR:'+str(e)+' | '+(getattr(e,'stack','') or '')[:400]))
        pg.on('console',lambda m:errs.append('CONSOLE:'+m.text) if m.type=='error' else None)
        async def route(r):
            u=r.request.url
            if 'three' in u: await r.fulfill(body=THREE,content_type='application/javascript')
            elif u.startswith('http://game'): await r.fulfill(body=HTML,content_type='text/html')
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('http://game/#debug'); await pg.wait_for_timeout(4500)
        await pg.fill('#nameI','Ali'); await pg.click('#nameF button'); await pg.wait_for_timeout(800); await pg.click('#lookOk'); await pg.wait_for_timeout(500)
        await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(1500)
        await pg.screenshot(path='x_menu.png')
        await pg.click('#chB'); await pg.wait_for_timeout(600); await pg.screenshot(path='x_chs.png')
        await pg.click('#chX'); await pg.wait_for_timeout(300)
        print('maps ok', errs[:3])
        await pg.evaluate("KZG.ch(1)"); await pg.wait_for_timeout(1500)
        # intro cutscene via start
        await pg.click('#start'); await pg.wait_for_timeout(1500)
        print('cut', await pg.evaluate("[KZG.st,KZG.cut]"))
        for i in range(12):
            if await pg.evaluate("KZG.st")!='cut': break
            await pg.screenshot(path=f'x_cut{i}.png')
            await pg.evaluate("KZG.tap()"); await pg.wait_for_timeout(100)
            await pg.evaluate("KZG.tap()"); await pg.wait_for_timeout(1200)
        print('after cut', await pg.evaluate("KZG.st"))
        print('play', await pg.evaluate("[KZG.st,KZG.mode,KZG.wv]"))
        await pg.evaluate("KZG.wave(5)"); await pg.wait_for_timeout(5500)
        await pg.screenshot(path='x_boss.png')
        print('boss wave', await pg.evaluate("[KZG.wv,KZG.Z.filter(q=>q.type==='boss'&&!q.dead).map(q=>q.hp)]"))
        await pg.evaluate("KZG.wave(10)"); await pg.wait_for_timeout(5500)
        await pg.evaluate("KZG.P.inv=99"); 
        await pg.evaluate("KZG.kill()"); await pg.wait_for_timeout(5000)
        print('after final boss', await pg.evaluate("KZG.st"))
        await pg.screenshot(path='x_clear.png')
        await pg.click('#clrNext'); await pg.wait_for_timeout(1500)
        print('e1 cut', await pg.evaluate("[KZG.st,KZG.cut]"))
        await pg.screenshot(path='x_e1.png')
        await pg.click('#cutSkip'); await pg.wait_for_timeout(2500)
        print('menu after', await pg.evaluate("KZG.st"), await pg.inner_text('#chBn'))
        await pg.screenshot(path='x_menu2.png')
        await pg.click('#misB'); await pg.wait_for_timeout(500); await pg.screenshot(path='x_mis.png')
        await pg.click('#misX'); await pg.wait_for_timeout(500)
        for sid in ['e2','e3','e4','e5']:
            await pg.evaluate(f"KZG.scene('{sid}')"); await pg.wait_for_timeout(2500)
            await pg.evaluate("KZG.tap()"); await pg.wait_for_timeout(100)
            await pg.evaluate("KZG.tap()"); await pg.wait_for_timeout(1500)
            await pg.screenshot(path=f'x_{sid}.png')
            await pg.click('#cutSkip'); await pg.wait_for_timeout(1500)
        # modes
        await pg.evaluate("KZG.ch(6)"); await pg.wait_for_timeout(2000)
        await pg.click('#chB'); await pg.wait_for_timeout(500); await pg.screenshot(path='x_chs2.png')
        await pg.click('#modes .up[data-id=mtime]'); await pg.wait_for_timeout(1500)
        print('time', await pg.evaluate("[KZG.st,KZG.mode]"))
        await pg.evaluate("KZG.mt(.5)"); await pg.wait_for_timeout(2500)
        print('time over', await pg.evaluate("KZG.st")); await pg.screenshot(path='x_tover.png')
        await pg.evaluate("KZG.setMode('boss')"); await pg.click('#again'); await pg.wait_for_timeout(600)
        print('boss mode', await pg.evaluate("[KZG.st]"))
        print('\n'.join(list(dict.fromkeys(errs))[:8]) or 'NO ERRORS')
        await b.close()
asyncio.run(main())
