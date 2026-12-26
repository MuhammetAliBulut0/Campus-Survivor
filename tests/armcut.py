import asyncio
from playwright.async_api import async_playwright
THREE=open('/tmp/t3/package/build/three.js').read();HTML=open('/home/claude/campus.html').read()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':800,'height':600});errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three' in u: await r.fulfill(body=THREE,content_type='application/javascript')
            elif u.startswith('http://game'): await r.fulfill(body=HTML,content_type='text/html')
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('http://game/?gq=low#debug'); await pg.wait_for_timeout(4000)
        await pg.fill('#nameI','A'); await pg.click('#nameF button'); await pg.wait_for_timeout(400); await pg.click('#lookOk'); await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(800)
        for i in range(3):
            print('menu',await pg.evaluate("[KZG.st,KZG.rig.armR.rotation.x.toFixed(2),KZG.rig.armL.rotation.x.toFixed(2)]")); await pg.wait_for_timeout(300)
        await pg.evaluate("document.getElementById('start').click()")
        for i in range(14):
            await pg.wait_for_timeout(500); print('t',i,await pg.evaluate("[KZG.st,KZG.rig.armR.rotation.x.toFixed(2),KZG.rig.armL.rotation.x.toFixed(2),KZG.P.throwT.toFixed(2)]"))
            if i==6: await pg.screenshot(path='/home/claude/shots/armcut.png')
        print(errs);await b.close()
asyncio.run(main())
