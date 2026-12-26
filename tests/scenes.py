import asyncio
from playwright.async_api import async_playwright
THREE=open('/tmp/t3/package/build/three.js').read();HTML=open('/home/claude/campus.html').read()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':900,'height':620},locale='tr-TR');errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three' in u: await r.fulfill(body=THREE,content_type='application/javascript')
            elif u.startswith('http://game'): await r.fulfill(body=HTML,content_type='text/html')
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('http://game/?gq=med#debug'); await pg.wait_for_timeout(4000)
        await pg.fill('#nameI','Ali'); await pg.click('#nameF button'); await pg.wait_for_timeout(400); await pg.click('#lookOk'); await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(600)
        shots=[]
        for sc in (__import__('os').environ.get('SC','e1,e2,e3,e4,e5').split(',')):
            await pg.evaluate(f"KZG.scene('{sc}')"); await pg.wait_for_timeout(2500)
            for i in range(12):
                if await pg.evaluate("KZG.st")!='cut': break
                await pg.evaluate("KZG.tap()"); await pg.wait_for_timeout(250); await pg.evaluate("KZG.tap()"); await pg.wait_for_timeout(1300)
                f=f'/home/claude/shots/sc_{sc}_{i}.png';await pg.screenshot(path=f);shots.append(f)
            await pg.evaluate("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'))")
        print('errors',errs,len(shots))
        from PIL import Image
        ims=[Image.open(f).resize((300,207)) for f in shots]
        for k in range(0,len(ims),12):
            W=Image.new('RGB',(1200,621));[W.paste(im,((i%4)*300,(i//4)*207)) for i,im in enumerate(ims[k:k+12])];W.save(f'/home/claude/shots/sc_sheet{k//12}.jpg',quality=85)
        await b.close()
asyncio.run(main())
