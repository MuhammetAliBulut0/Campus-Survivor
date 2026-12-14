import asyncio
from playwright.async_api import async_playwright
THREE=open('three.min.js').read()
HTML=open('../index.html').read()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        errs=[]
        pg=await b.new_page(viewport={'width':420,'height':860},locale='tr-TR')
        pg.on('pageerror',lambda e:errs.append('PAGEERR:'+str(e)+' | '+(getattr(e,'stack','') or '')[:400]))
        async def route(r):
            u=r.request.url
            if 'three' in u: await r.fulfill(body=THREE,content_type='application/javascript')
            elif u.startswith('http://game'): await r.fulfill(body=HTML,content_type='text/html')
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('http://game/#debug'); await pg.wait_for_timeout(4500)
        await pg.fill('#nameI','Ali'); await pg.click('#nameF button'); await pg.wait_for_timeout(1500)
        print('after name', await pg.evaluate("KZG.st"))
        await pg.click('#lookL [data-k=skin][data-v="3"]'); await pg.click('#lookL [data-k=hair][data-v="3"]'); await pg.click('#lookL [data-k=style][data-v="1"]'); await pg.wait_for_timeout(1500)
        await pg.screenshot(path='l_look.png')
        await pg.click('#lookOk'); await pg.wait_for_timeout(800)
        await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(1000)
        await pg.evaluate("KZG.jet(200)")
        await pg.click('#shopB'); await pg.wait_for_timeout(800)
        await pg.click('.cc[data-id=kapusonlu] [data-pal=p1]'); await pg.wait_for_timeout(1500)
        await pg.screenshot(path='l_shop.png')
        await pg.click('#shopX'); await pg.wait_for_timeout(500)
        await pg.screenshot(path='l_menu.png')
        await pg.click('#start'); await pg.wait_for_timeout(1200)
        i=0
        while await pg.evaluate("KZG.st")=='cut' and i<12:
            await pg.screenshot(path=f'l_s0_{i}.png'); i+=1
            await pg.evaluate("KZG.tap()"); await pg.wait_for_timeout(80); await pg.evaluate("KZG.tap()"); await pg.wait_for_timeout(1100)
        print('s0 panels',i, await pg.evaluate("KZG.st"))
        for sid in ['e1','e2','e5']:
            await pg.click('#pauseB') if await pg.evaluate("KZG.st")=='play' else None
            await pg.wait_for_timeout(300)
            if await pg.evaluate("KZG.st")=='pause': await pg.click('#quit'); await pg.wait_for_timeout(800)
            await pg.evaluate(f"KZG.scene('{sid}')"); await pg.wait_for_timeout(1500)
            j=0
            while await pg.evaluate("KZG.st")=='cut' and j<12:
                if j in (1,2,4,6): await pg.screenshot(path=f'l_{sid}_{j}.png')
                j+=1;await pg.evaluate("KZG.tap()"); await pg.wait_for_timeout(80); await pg.evaluate("KZG.tap()"); await pg.wait_for_timeout(1100)
            print(sid,j)
        print('\n'.join(list(dict.fromkeys(errs))[:8]) or 'NO ERRORS')
        await b.close()
asyncio.run(main())
