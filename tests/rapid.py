import asyncio
from playwright.async_api import async_playwright
THREE=open('/tmp/t3/package/build/three.js').read();HTML=open('/home/claude/campus.html').read()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':700,'height':500})
        async def route(r):
            u=r.request.url
            if 'three' in u: await r.fulfill(body=THREE,content_type='application/javascript')
            elif u.startswith('http://game'): await r.fulfill(body=HTML,content_type='text/html')
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('http://game/?gq=low#debug'); await pg.wait_for_timeout(4000)
        await pg.fill('#nameI','A'); await pg.click('#nameF button'); await pg.wait_for_timeout(400); await pg.click('#lookOk'); await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(600)
        await pg.evaluate("KZG.sv.seen.s0=1;KZG.sv.god=true"); await pg.click('#start'); await pg.wait_for_timeout(1000)
        await pg.evaluate("for(let i=0;i<6;i++)KZG.spawn('ogr',(i-3)*2,0);KZG.freeze()")
        await pg.mouse.move(350,250); await pg.mouse.down()
        s=[]
        for i in range(40):
            await pg.wait_for_timeout(100); s.append(await pg.evaluate("KZG.rig.armR.rotation.x"))
        await pg.mouse.up()
        print('samples',len(s),'raised(>1.8) share',round(sum(1 for x in s if x>1.8)/len(s),2),'max',round(max(s),2))
        await b.close()
asyncio.run(main())
