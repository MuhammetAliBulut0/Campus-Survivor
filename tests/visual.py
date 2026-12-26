import asyncio,os
from playwright.async_api import async_playwright
THREE=open('/tmp/t3/package/build/three.js').read();HTML=open('/home/claude/campus.html').read()
O='/home/claude/shots/v_'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':1100,'height':700},locale='tr-TR');errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three' in u: await r.fulfill(body=THREE,content_type='application/javascript')
            elif u.startswith('http://game'): await r.fulfill(body=HTML,content_type='text/html')
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('http://game/?gq=med#debug'); await pg.wait_for_timeout(4500)
        await pg.fill('#nameI','Ali'); await pg.click('#nameF button'); await pg.wait_for_timeout(600)
        await pg.screenshot(path=O+'look0.png')
        for st in range(4):
            await pg.evaluate(f"(()=>{{const b=document.querySelector('#lookOv [data-k=style][data-v=\"{st}\"]')||[...document.querySelectorAll('#lookOv button')].find(x=>x.dataset&&x.dataset.k==='style'&&x.dataset.v=='{st}');if(b)b.click()}})()")
            await pg.wait_for_timeout(1500); await pg.screenshot(path=O+f'look_style{st}.png')
        if os.environ.get('LOOKONLY'):
            from PIL import Image
            ims=[Image.open(O+f'look_style{i}.png').crop((150,40,950,420)).resize((400,190)) for i in range(4)];W=Image.new('RGB',(800,380));[W.paste(im,((i%2)*400,(i//2)*190)) for i,im in enumerate(ims)];W.save(O+'looks.jpg');return
        await pg.click('#lookOk'); await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(1200)
        await pg.screenshot(path=O+'menu.png')
        await pg.evaluate("KZG.sv.seen.s0=1;KZG.sv.ch=6;KZG.sv.kis=1;KZG.jet(3000)")
        await pg.click('#shopB'); await pg.wait_for_timeout(1500); await pg.screenshot(path=O+'shop.png')
        await pg.click('.cc[data-id=mezun]'); await pg.wait_for_timeout(1500); await pg.screenshot(path=O+'shop_mezun.png')
        await pg.click('.cc[data-id=ogrenci]'); await pg.wait_for_timeout(1500)
        await pg.click('#shopX'); await pg.wait_for_timeout(600)
        await pg.click('#start'); await pg.wait_for_timeout(1500)
        await pg.evaluate("KZG.sv.god=true;KZG.step(60)"); await pg.wait_for_timeout(800); await pg.screenshot(path=O+'play_day.png')
        await pg.evaluate("KZG.cam('fps')"); await pg.wait_for_timeout(800); await pg.screenshot(path=O+'fps.png')
        await pg.evaluate("KZG.cam('top')"); await pg.wait_for_timeout(800); await pg.screenshot(path=O+'top.png')
        await pg.evaluate("KZG.cam('tps');KZG.ult('cogalt')"); await pg.evaluate("KZG.step(15)"); await pg.wait_for_timeout(900); await pg.screenshot(path=O+'clone.png')
        await pg.evaluate("KZG.wave(8);KZG.step(200)"); await pg.wait_for_timeout(1500); await pg.screenshot(path=O+'night.png')
        await pg.evaluate("KZG.boss();KZG.step(120)"); await pg.wait_for_timeout(1200); await pg.screenshot(path=O+'boss.png')
        for m in [2,3,4,5,6]:
            await pg.evaluate("document.getElementById('pauseB').click()"); await pg.wait_for_timeout(300); await pg.evaluate("document.getElementById('quit').click()"); await pg.wait_for_timeout(800)
            await pg.evaluate(f"KZG.ch({m})"); await pg.wait_for_timeout(2500); await pg.evaluate("document.getElementById('start').click()"); await pg.wait_for_timeout(1500)
            if await pg.evaluate("KZG.st")=='cut': await pg.evaluate("document.getElementById('cutSkip').click()"); await pg.wait_for_timeout(1500)
            await pg.evaluate("KZG.sv.god=true;KZG.step(90)"); await pg.wait_for_timeout(1000); await pg.screenshot(path=O+f'map{m}.png')
        print('errors',errs)
        from PIL import Image
        names=['look_style0','look_style1','look_style2','look_style3','menu','shop','shop_mezun','play_day','fps','top','clone','night','boss','map2','map3','map4','map5','map6']
        ims=[Image.open(O+n+'.png').resize((440,280)) for n in names]
        for k in range(0,len(ims),6):
            W=Image.new('RGB',(880,840));[W.paste(im,((i%2)*440,(i//2)*280)) for i,im in enumerate(ims[k:k+6])];W.save(O+f'sheet{k//6}.jpg',quality=85)
        await b.close()
asyncio.run(main())
