import asyncio,sys
from playwright.async_api import async_playwright
THREE=open('/tmp/t3/package/build/three.js').read();HTML=open(sys.argv[1]).read()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':1280,'height':720})
        async def route(r):
            u=r.request.url
            if 'three' in u: await r.fulfill(body=THREE,content_type='application/javascript')
            elif u.startswith('http://game'): await r.fulfill(body=HTML,content_type='text/html')
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('http://game/#debug'); await pg.wait_for_timeout(4500)
        await pg.fill('#nameI','A'); await pg.click('#nameF button'); await pg.wait_for_timeout(400); await pg.click('#lookOk'); await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(600)
        await pg.evaluate("KZG.sv.seen.s0=1;KZG.sv.god=true"); await pg.click('#start'); await pg.wait_for_timeout(1000)
        for q in (['low','med','high','ultra'] if 'gq' in HTML else ['x']):
            if q!='x': await pg.evaluate(f"KZG.gq('{q}')")
            await pg.wait_for_timeout(800)
            f=await pg.evaluate("new Promise(r=>{let n=0;const t0=performance.now();function f(){n++;if(performance.now()-t0<3000)requestAnimationFrame(f);else r(n/((performance.now()-t0)/1000))}requestAnimationFrame(f)})")
            print(q,'fps(swiftshader)',round(f,1))
        await b.close()
asyncio.run(main())
