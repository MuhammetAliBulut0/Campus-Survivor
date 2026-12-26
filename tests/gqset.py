import asyncio
from playwright.async_api import async_playwright
THREE=open('/tmp/t3/package/build/three.js').read();HTML=open('/home/claude/campus.html').read()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':844},locale='tr-TR',has_touch=True,is_mobile=True);errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three' in u: await r.fulfill(body=THREE,content_type='application/javascript')
            elif u.startswith('http://game'): await r.fulfill(body=HTML,content_type='text/html')
            else: await r.abort()
        await pg.route('**/*',route)
        await pg.goto('http://game/#debug'); await pg.wait_for_timeout(4500)
        await pg.fill('#nameI','A'); await pg.click('#nameF button'); await pg.wait_for_timeout(400); await pg.click('#lookOk'); await pg.click('#diffs .up[data-id=orta]'); await pg.wait_for_timeout(600)
        await pg.click('#setB'); await pg.wait_for_timeout(500)
        print('row:',await pg.inner_text('#sGq'),'| pressed:',await pg.evaluate("[...document.querySelectorAll('#sGq button')].filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.v)"))
        el=await pg.query_selector('#sGq'); await el.scroll_into_view_if_needed(); await pg.wait_for_timeout(300)
        await pg.click('#sGq [data-v=ultra]'); await pg.wait_for_timeout(500)
        print('after click:',await pg.evaluate("[...document.querySelectorAll('#sGq button')].filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.v)"),await pg.evaluate("KZG.sv.gq"))
        await pg.screenshot(path='/home/claude/shots/set_gq.png')
        await pg.click('#sGq [data-v=med]'); await pg.wait_for_timeout(300)
        await pg.reload(); await pg.wait_for_timeout(4500)
        print('persisted:',await pg.evaluate("JSON.parse(localStorage.getItem('kzg3d-v2')).gq")); print('errors',errs)
        await b.close()
asyncio.run(main())
