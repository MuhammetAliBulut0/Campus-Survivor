import asyncio,sys
from playwright.async_api import async_playwright
THREE=open('/tmp/t3/package/build/three.js').read()
HTML=open('/home/claude/campus.html').read().replace('function camUpdate(dt){','function camUpdate(dt){if(window.__CAM){const C=window.__CAM;camera.position.fromArray(C[0]);camera.lookAt(C[1][0],C[1][1],C[1][2]);camera.fov=C[2];camera.updateProjectionMatrix();return}',1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':520,'height':620},locale='tr-TR');errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three' in u: await r.fulfill(body=THREE,content_type='application/javascript')
            elif u.startswith('http://game'): await r.fulfill(body=HTML,content_type='text/html')
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('http://game/#debug'); await pg.wait_for_timeout(4000)
        await pg.fill('#nameI','Ali'); await pg.click('#nameF button'); await pg.wait_for_timeout(500)
        await pg.click('#lookOk'); await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(900)
        await pg.evaluate("KZG.sv.seen.s0=1;KZG.sv.god=true;KZG.sv.dog=false")
        await pg.click('#start'); await pg.wait_for_timeout(1200)
        await pg.evaluate("for(const q of KZG.Z)q.hp=0;KZG.step(5);KZG.P.x=0;KZG.P.z=9;KZG.P.face=1.2;")
        await pg.click('#pauseB'); await pg.wait_for_timeout(300)
        await pg.add_style_tag(content='.ov,#hud,.hud,#radar,#joy,#fireB,#power,#pauseB,#banner,header,footer{visibility:hidden!important}')
        await pg.evaluate("window.__CAM=[[2.6,1.5,12.4],[0,.95,9],34]")
        shots=[]
        async def snap(n): 
            await pg.screenshot(path=f'/home/claude/shots/an_{n}.png');shots.append(n)
        await pg.wait_for_timeout(700); await snap('idle')
        for v in [.24,.18,.12,.07,.02]:
            await pg.evaluate(f"KZG.P.throwT={v}"); await pg.wait_for_timeout(250); await snap(f't{v}')
        await pg.evaluate("KZG.P.throwT=0;KZG.P.hp-=1"); await pg.wait_for_timeout(180); await snap('hurt')
        await pg.wait_for_timeout(600); await pg.evaluate("KZG.P._ultEv=1"); await pg.wait_for_timeout(300); await snap('ult')
        await pg.wait_for_timeout(1200); await pg.evaluate("KZG.P.dead=true"); await pg.wait_for_timeout(900); await snap('dead')
        print('errors',errs[:3])
        from PIL import Image
        ims=[Image.open(f'/home/claude/shots/an_{n}.png').crop((60,60,460,580)).resize((200,260)) for n in shots]
        W=Image.new('RGB',(200*len(ims),260));[W.paste(im,(i*200,0)) for i,im in enumerate(ims)];W.save('/home/claude/shots/an_strip.png')
        await b.close()
asyncio.run(main())
