import asyncio
from playwright.async_api import async_playwright
THREE=open('three.min.js').read()
HTML=open('../index.html').read()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        errs=[]
        pg=await b.new_page(viewport={'width':800,'height':600})
        pg.on('pageerror',lambda e:errs.append('PAGEERR:'+str(e)))
        async def route(r):
            u=r.request.url
            if 'three' in u: await r.fulfill(body=THREE,content_type='application/javascript')
            elif u.startswith('http://game'): await r.fulfill(body=HTML,content_type='text/html')
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('http://game/#debug'); await pg.wait_for_timeout(4500)
        await pg.fill('#nameI','Ali'); await pg.click('#nameF button'); await pg.wait_for_timeout(800); await pg.evaluate("KZG.sv.look.style=3"); await pg.click('#lookOk'); await pg.wait_for_timeout(500)
        await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(1000)
        await pg.evaluate("KZG.sv.seen.s0=1;KZG.sv.god=true;KZG.cost('mezun')")
        for n in [1,2,3,4,5]:
            await pg.evaluate(f"KZG.ch({n})"); await pg.wait_for_timeout(1200)
            await pg.click('#start'); await pg.wait_for_timeout(800)
            await pg.evaluate("""(()=>{KZG.wv;const P=KZG.P;P.x=0;P.z=24;P.cy=Math.PI;P.face=Math.PI;P.pitch=.1;
              for(const q of KZG.Z)q.dead=true;
              const ts=['dilenci','simitci','teyze','bisiklet','prof'];ts.forEach((t,i)=>KZG.spawn(t,-5+i*2.5,17));KZG.spawn('boss',0,12);KZG.freeze()})()""")
            await pg.evaluate("KZG.wt(999)")
            await pg.wait_for_timeout(2500)
            await pg.evaluate("for(const q of KZG.Z){q.yaw=0;q.stun=99}")
            await pg.screenshot(path=f'g_ch{n}.png')
            await pg.click('#pauseB'); await pg.wait_for_timeout(300); await pg.click('#quit'); await pg.wait_for_timeout(800)
        print('\n'.join(list(dict.fromkeys(errs))[:8]) or 'NO ERRORS')
        await b.close()
asyncio.run(main())
