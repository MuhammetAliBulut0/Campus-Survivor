import asyncio,sys
from playwright.async_api import async_playwright
THREE=open('/tmp/t3/package/build/three.js').read()
SRC,PRE=sys.argv[1],sys.argv[2]
HTML=open(SRC).read().replace('function camUpdate(dt){','function camUpdate(dt){if(window.__CAM){const C=window.__CAM;camera.position.fromArray(C[0]);camera.lookAt(C[1][0],C[1][1],C[1][2]);camera.fov=C[2];camera.updateProjectionMatrix();return}',1)
SEED="""(()=>{let s=12345;Math.random=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff}})()"""
VIEW={'desk':{'width':1280,'height':720},'mob':{'width':400,'height':860}}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        vp=VIEW[sys.argv[3] if len(sys.argv)>3 else 'desk']
        pg=await b.new_page(viewport=vp,locale='tr-TR');errs=[]
        pg.on('pageerror',lambda e:errs.append('PAGEERR:'+str(e)))
        await pg.add_init_script(SEED)
        async def route(r):
            u=r.request.url
            if 'three' in u: await r.fulfill(body=THREE,content_type='application/javascript')
            elif u.startswith('http://game'): await r.fulfill(body=HTML,content_type='text/html')
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('http://game/#debug'); await pg.wait_for_timeout(4000)
        await pg.fill('#nameI','Ali'); await pg.click('#nameF button'); await pg.wait_for_timeout(600)
        await pg.click('#lookOk'); await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(1200)
        await pg.screenshot(path=f'{PRE}_menu.png')
        await pg.evaluate("KZG.sv.seen.s0=1;KZG.sv.god=true")
        await pg.click('#start'); await pg.wait_for_timeout(1500)
        await pg.evaluate("for(const q of KZG.Z)q.hp=0;KZG.step(5);KZG.spawn('ogr',-1.9,6.6);KZG.spawn('ogr',2.6,5.0);KZG.spawn('ogr',.6,3.2);KZG.freeze();KZG.step(60);KZG.P.x=0;KZG.P.z=9;KZG.P.face=0.35;KZG.step(30)")
        await pg.evaluate("document.querySelectorAll('.hud,#hud,#radar,#joy,#fireB,#power').forEach(e=>e.style.visibility='hidden')")
        shots=[('hero',[[1.6,1.7,13.2],[0,1.0,8.6],38]),('zclose',[[3.4,1.6,8.2],[2.4,1.05,5.0],36]),('group',[[-6.5,3.6,15.5],[0,.8,6.5],46]),('wide',[[26,18,34],[0,1,4],52]),('top',[[0,40,30],[0,0,0],50])]
        for n,c in shots:
            await pg.evaluate(f"window.__CAM={c}"); await pg.wait_for_timeout(900)
            await pg.screenshot(path=f'{PRE}_{n}.png')
        await pg.evaluate("KZG.P.x=0;KZG.P.z=9")
        await pg.evaluate("document.getElementById('pauseB').click()"); await pg.add_style_tag(content='.ov{visibility:hidden!important}')
        await pg.evaluate("if(KZG.DOG){const D=KZG.DOG;D.x=1.6;D.z=11.2;D.face=D.rf=2.6;D.m.position.set(D.x,0,D.z);D.m.rotation.y=2.6}")
        d=await pg.evaluate("KZG.DOG?[KZG.DOG.x,KZG.DOG.z,2.6]:null")
        if d:
            import math
            f=d[2] if len(d)>2 else 0
            cx=d[0]+math.sin(f+.6)*2.3;cz=d[1]+math.cos(f+.6)*2.3
            await pg.evaluate(f"window.__CAM=[[{cx},1.1,{cz}],[{d[0]},.45,{d[1]}],34]"); await pg.wait_for_timeout(900)
            await pg.screenshot(path=f'{PRE}_dog.png')
        await pg.evaluate("window.__CAM=null"); await pg.wait_for_timeout(900)
        await pg.screenshot(path=f'{PRE}_play.png')
        print('errors',errs[:5])
        await b.close()
asyncio.run(main())
