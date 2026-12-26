import asyncio
from playwright.async_api import async_playwright
THREE=open('/tmp/t3/package/build/three.js').read();HTML=open('/home/claude/campus.html').read()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':420,'height':860},locale='tr-TR');errs=[]
        pg.on('pageerror',lambda e:errs.append('PAGEERR:'+str(e)+' | '+(getattr(e,'stack','') or '')[:500]))
        async def route(r):
            u=r.request.url
            if 'three' in u: await r.fulfill(body=THREE,content_type='application/javascript')
            elif u.startswith('http://game'): await r.fulfill(body=HTML,content_type='text/html')
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('http://game/#debug'); await pg.wait_for_timeout(4000)
        await pg.fill('#nameI','Ali'); await pg.click('#nameF button'); await pg.wait_for_timeout(600)
        await pg.click('#lookOk'); await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(1500)
        await pg.screenshot(path='test/n_menu.png')
        await pg.evaluate("KZG.sv.seen.s0=1;KZG.sv.ch=6;KZG.sv.god=true;KZG.jet(2000)")
        # shop new costumes
        await pg.click('#shopB'); await pg.wait_for_timeout(600)
        for c in ['bekci','sofor','pazarci','teyzek','kopyaci','marti','abla','dino']:
            await pg.click(f'.cc[data-id={c}]'); await pg.wait_for_timeout(1300); await pg.screenshot(path=f'test/n_c_{c}.png')
        await pg.click('#shopX'); await pg.wait_for_timeout(500)
        # ults
        ults=['fener','duduk','anahtar','korna','otobus','sondurak','karpuz','indirim','bereket','terlikk','dedikodu','hirka','cogalt','kagit','toner','simit','dalis','ciglik','kepce','corba','pilav','rawr','kuyruk','meteor']
        await pg.click('#start'); await pg.wait_for_timeout(1200)
        for u in ults:
            await pg.evaluate(f"KZG.ult('{u}')"); await pg.evaluate("KZG.step(20)")
        print('ults ok', await pg.evaluate("KZG.st"), 'dog', await pg.evaluate("KZG.dog"))
        await pg.click('#pauseB'); await pg.click('#quit'); await pg.wait_for_timeout(800)
        # winter chapter
        await pg.evaluate("KZG.ch(6)"); await pg.wait_for_timeout(2500)
        print('winter sel', await pg.inner_text('#chBn'))
        await pg.click('#start'); await pg.wait_for_timeout(1500)
        await pg.evaluate("for(let i=0;i<5;i++)KZG.spawn(i%2?'kardan':'buz',(i-2)*3,2);KZG.step(60)")
        await pg.evaluate("KZG.boss()"); await pg.evaluate("KZG.step(200)")
        await pg.wait_for_timeout(1500); await pg.screenshot(path='test/n_winter.png')
        print('winter', await pg.evaluate("KZG.Z.filter(q=>!q.dead).map(q=>q.type).join(',')"))
        r=await pg.evaluate("KZG.sim({bot:'pro',maxT:120})"); print('winter sim',r['result'],r['wave'],r['kills'])
        await pg.evaluate("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'))")
        await pg.goto('http://game/#debug'); await pg.wait_for_timeout(3500)
        # modes
        for m in ['daily','efe','yurt','quiz']:
            await pg.evaluate("KZG.sv.ch=6;KZG.sv.god=false;KZG.ch(1)"); await pg.wait_for_timeout(1500)
            await pg.click('#chB'); await pg.wait_for_timeout(400)
            if m=='daily': await pg.screenshot(path='test/n_modes.png')
            await pg.click(f'#modes .up[data-id=m{m}]'); await pg.wait_for_timeout(1500)
            info=await pg.evaluate("[KZG.st,KZG.mode,KZG.efe]")
            if m=='quiz':
                await pg.evaluate("KZG.wt(.05)"); await pg.evaluate("KZG.step(5)"); await pg.wait_for_timeout(400)
                st=await pg.evaluate("KZG.st"); await pg.screenshot(path='test/n_quiz.png')
                await pg.evaluate("KZG.quizAns(true)"); await pg.wait_for_timeout(1500)
                info.append(['quiz',st,await pg.evaluate("[KZG.st,KZG.P.pw]")])
            if m=='yurt':
                await pg.evaluate("KZG.step(30)"); await pg.wait_for_timeout(1200); await pg.screenshot(path='test/n_yurt.png')
            if m=='efe':
                await pg.evaluate("KZG.step(120)"); await pg.wait_for_timeout(1200); await pg.screenshot(path='test/n_efe.png')
                info.append(await pg.evaluate("KZG.efe"))
            r=await pg.evaluate("KZG.sim({bot:'pro',maxT:300})")
            print(m,info,'->',r['result'],r['wave'],r['state'])
            await pg.wait_for_timeout(1500)
            if m=='efe': await pg.screenshot(path='test/n_efe_end.png')
            await pg.evaluate("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'))")
            await pg.reload(); await pg.wait_for_timeout(3500)
        await pg.click('#misB'); await pg.wait_for_timeout(500); await pg.screenshot(path='test/n_badges.png',full_page=True)
        print('badges', await pg.evaluate("KZG.bd"))
        await pg.click('#misX'); await pg.click('#setB'); await pg.wait_for_timeout(400); await pg.screenshot(path='test/n_set.png')
        print('\n'.join(list(dict.fromkeys(errs))[:8]) or 'NO ERRORS')
        await b.close()
asyncio.run(main())
