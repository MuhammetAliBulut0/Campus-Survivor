import asyncio
from playwright.async_api import async_playwright
THREE=open('three.min.js').read();HTML=open('../index.html').read()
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
        await pg.goto('http://game/#debug'); await pg.wait_for_timeout(4000)
        await pg.fill('#nameI','T'); await pg.click('#nameF button'); await pg.wait_for_timeout(500)
        await pg.click('#lookOk'); await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(500)
        await pg.evaluate("KZG.sv.seen.s0=1;KZG.sv.god=true"); await pg.click('#start'); await pg.wait_for_timeout(1000)
        print('before',await pg.evaluate("KZG.trees"))
        await pg.evaluate("(()=>{const t=KZG.treeAt();KZG.kill();KZG.P.x=t[0]+9;KZG.P.z=t[1];KZG.spawn('boss',t[0]-6,t[1])})()")
        await pg.evaluate("KZG.step(150)")
        print('after',await pg.evaluate("KZG.trees"))
        await pg.screenshot(path='./tree_fall.png')
        await pg.evaluate("KZG.step(200)")
        print('later',await pg.evaluate("KZG.trees"))
        print(errs or 'NO ERRORS')
        await b.close()
asyncio.run(main())
