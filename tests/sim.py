import asyncio,json,sys
from playwright.async_api import async_playwright
THREE=open('/tmp/t3/package/build/three.js').read()
import os
HTML=open(os.environ.get('SRC','/home/claude/campus.html')).read()
import os
PLAN0=[('pro','orta',1),('pro','orta',1),('pro','orta',1),('bad','orta',1),('bad','orta',1),('bad','orta',1),('pro','orta',5),('pro','orta',5),('bad','kolay',1),('bad','kolay',1),('pro','zor',3),('pro','ekstra',1)]
PLAN=PLAN0 if not os.environ.get('QUICK') else [('pro','orta',int(os.environ.get('CH','1')))]*3
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':420,'height':860},locale='tr-TR')
        errs=[]
        pg.on('pageerror',lambda e:errs.append('PAGEERR:'+str(e)+' | '+(getattr(e,'stack','') or '')[:400]))
        async def route(r):
            u=r.request.url
            if 'three' in u: await r.fulfill(body=THREE,content_type='application/javascript')
            elif u.startswith('http://game'): await r.fulfill(body=HTML,content_type='text/html')
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('http://game/#debug'); await pg.wait_for_timeout(4500)
        await pg.fill('#nameI','Bot'); await pg.click('#nameF button'); await pg.wait_for_timeout(600)
        await pg.click('#lookOk'); await pg.wait_for_timeout(300); await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(600)
        await pg.evaluate("KZG.sv.seen.s0=1;KZG.sv.ch=6;KZG.sv.xp=6");await pg.evaluate("KZG.sv.dog="+("false" if os.environ.get("NODOG") else "true"))
        out=[]
        for bot,diff,ch in PLAN:
            await pg.evaluate(f"KZG.diffSet('{diff}');KZG.ch({ch})"); await pg.wait_for_timeout(700)
            await pg.click('#start'); await pg.wait_for_timeout(700)
            r=await pg.evaluate(f"KZG.sim({{bot:'{bot}',maxT:600}})")
            out.append(r); print(bot,diff,ch,r['result'],'wave',r['wave'],'t',r['t'],'hits',r['hits'],'kills',r['kills'],'empty',r['emptyT'],'boss',r['boss'],flush=True)
            st=await pg.evaluate("KZG.st")
            if st=='clear': await pg.click('#clrStay') if False else None
            await pg.evaluate("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'))")
            await pg.evaluate("KZG.ch(%d)"%ch); await pg.wait_for_timeout(300)
            # force menu
            await pg.evaluate("(()=>{try{KZG.menu&&KZG.menu()}catch(e){}})()")
            await pg.goto('http://game/#debug'); await pg.wait_for_timeout(3500)
            await pg.evaluate("KZG.sv.seen.s0=1;KZG.sv.ch=6;KZG.sv.xp=6");await pg.evaluate("KZG.sv.dog="+("false" if os.environ.get("NODOG") else "true"))
        # music check
        m=await pg.evaluate("""(async()=>{const res={};for(const th of ['day','night','boss','menu']){const oc=new OfflineAudioContext(1,44100*8,44100);window.__ac=oc;const r=await KZG.musRender(th,oc);res[th]=r}return res})()""")
        print('music',m)
        json.dump(out,open(os.environ.get('OUT','sim_results.json'),'w'),indent=1)
        print('\n'.join(list(dict.fromkeys(errs))[:8]) or 'NO ERRORS')
        await b.close()
asyncio.run(main())
