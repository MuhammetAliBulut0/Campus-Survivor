import asyncio,json
from playwright.async_api import async_playwright
THREE=open('/tmp/t3/package/build/three.js').read()
import sys
HTML=open(sys.argv[1]).read()
if 'get R(){return renderer}' not in HTML: HTML=HTML.replace('window.KZG={','window.KZG={get R(){return renderer},get rig(){return rig},',1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':1280,'height':720},locale='tr-TR');errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three' in u: await r.fulfill(body=THREE,content_type='application/javascript')
            elif u.startswith('http://game'): await r.fulfill(body=HTML,content_type='text/html')
            else: await r.abort()
        await pg.route('**/*',route);await pg.add_init_script('window.__PT={}')
        t0=await pg.evaluate("performance.now()") if False else 0
        await pg.goto('http://game/#debug'); 
        await pg.wait_for_function("window.KZG&&KZG.st==='name'||window.KZG&&KZG.st==='menu'",timeout=60000)
        load=await pg.evaluate("performance.now()")
        await pg.fill('#nameI','Ali'); await pg.click('#nameF button'); await pg.wait_for_timeout(500)
        await pg.click('#lookOk'); await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(800)
        await pg.evaluate("KZG.sv.seen.s0=1;KZG.sv.god=true")
        await pg.click('#start'); await pg.wait_for_timeout(1000)
        await pg.evaluate("for(let i=0;i<22;i++)KZG.spawn(['ogr','ogr','spor','prof'][i%4],(i%6-3)*3,(i/6|0)*3-2);KZG.step(60)")
        res={'load_ms':round(load)}
        for q in ['low','med','high','ultra']:
            if await pg.evaluate("!!KZG.gq"): await pg.evaluate(f"KZG.gq('{q}')")
            await pg.wait_for_timeout(1200)
            info=await pg.evaluate("(()=>{const R=KZG.R;R.info.autoReset=false;R.info.reset();return new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>{const i=R.info.render;res({calls:i.calls,tris:i.triangles});R.info.autoReset=true})))})()")
            res[q]=info
        print(await pg.evaluate(open('/tmp/brk.js').read()))
        print(await pg.evaluate('JSON.stringify(window.__PT)'))
        print(json.dumps(res)); print('errors',errs[:3])
        await b.close()
asyncio.run(main())
