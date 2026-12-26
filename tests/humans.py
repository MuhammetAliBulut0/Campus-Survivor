import asyncio
from playwright.async_api import async_playwright
THREE=open('/tmp/t3/package/build/three.js').read()
HTML=open('/home/claude/campus.html').read().replace('function camUpdate(dt){','function camUpdate(dt){if(window.__CAM){const C=window.__CAM;camera.position.fromArray(C[0]);camera.lookAt(C[1][0],C[1][1],C[1][2]);camera.fov=C[2];camera.updateProjectionMatrix();return}',1).replace('function cutUpdate(dt){if(!CUT)return;camera.position.lerp','function cutUpdate(dt){if(!CUT)return;if(window.__CAM){const C=window.__CAM;camera.position.fromArray(C[0]);camera.lookAt(C[1][0],C[1][1],C[1][2]);camera.fov=C[2];camera.updateProjectionMatrix()}else camera.position.lerp',1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':1100,'height':620},locale='tr-TR');errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three' in u: await r.fulfill(body=THREE,content_type='application/javascript')
            elif u.startswith('http://game'): await r.fulfill(body=HTML,content_type='text/html')
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('http://game/?gq=high#debug'); await pg.wait_for_timeout(4000)
        await pg.fill('#nameI','Ali'); await pg.click('#nameF button'); await pg.wait_for_timeout(400); await pg.click('#lookOk'); await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(600)
        await pg.evaluate("KZG.scene('e5')"); await pg.wait_for_timeout(2500)
        for i in range(4): await pg.evaluate("KZG.tap();KZG.tap()"); await pg.wait_for_timeout(700)
        await pg.add_style_tag(content='#cutB,#cutCap{display:none!important}')
        await pg.evaluate("window.__CAM=[[0,1.5,15.6],[0,1.05,11.8],34]"); await pg.wait_for_timeout(1500)
        await pg.screenshot(path='/home/claude/shots/humans.png')
        await pg.evaluate("window.__CAM=[[-1.3,1.6,13.8],[-1.3,1.6,11.2],30]"); await pg.wait_for_timeout(1200); await pg.screenshot(path='/home/claude/shots/human_sofor.png')
        await pg.evaluate("window.__CAM=[[3.4,1.6,15.2],[3.6,1.6,12.6],30]"); await pg.wait_for_timeout(1200); await pg.screenshot(path='/home/claude/shots/human_naz.png')
        await pg.evaluate("window.__CAM=null"); await pg.evaluate("document.querySelectorAll('#cutOv').forEach(o=>o.classList.remove('on'))")
        # cure moment in e1
        await pg.evaluate("KZG.scene('e1')"); await pg.wait_for_timeout(2500); await pg.evaluate("KZG.tap();KZG.tap()"); await pg.wait_for_timeout(400)
        await pg.screenshot(path='/home/claude/shots/cure1.png'); await pg.wait_for_timeout(900); await pg.screenshot(path='/home/claude/shots/cure2.png')
        print(errs)
        from PIL import Image
        a=Image.open('/home/claude/shots/humans.png');b2=[Image.open(f'/home/claude/shots/{n}.png').resize((550,310)) for n in ['human_sofor','human_naz','cure1','cure2']]
        W=Image.new('RGB',(1100,620+620));W.paste(a,(0,0));[W.paste(im,((i%2)*550,620+(i//2)*310)) for i,im in enumerate(b2)];W.save('/home/claude/shots/humans_sheet.jpg',quality=86)
        await b.close()
asyncio.run(main())
