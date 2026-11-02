from playwright.sync_api import sync_playwright
ARGS=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--enable-webgl"]
import os
BASE=os.environ.get("ROOM_BASE","http://localhost:3000")
def ok(k,v,note=""): print(k,("PASS" if v else "FAIL"),note,flush=True)
with sync_playwright() as p:
    # 1. WebGL genuinely unavailable
    b=p.chromium.launch(args=["--disable-gpu","--disable-webgl","--disable-3d-apis","--disable-webgl2"])
    pg=b.new_page(viewport={"width":1280,"height":720}); errs=[]
    pg.on("pageerror",lambda e: errs.append(str(e)[:160]))
    pg.goto(BASE+"/",wait_until="load"); pg.wait_for_timeout(2500)
    ok("no-WebGL: mode=poster", pg.locator(".room-hero").get_attribute("data-mode")=="poster", pg.locator(".room-hero").get_attribute("data-mode"))
    ok("no-WebGL: no canvas", pg.locator("canvas").count()==0)
    ok("no-WebGL: poster image loaded", pg.evaluate("(()=>{const i=document.querySelector('.room-poster img');return i.complete&&i.naturalWidth>0})()"))
    pg.click("text=Enter the room"); pg.wait_for_timeout(800)
    vis=pg.locator(".room-marker[data-off='0']").count()
    ok("no-WebGL: markers placed on poster", vis>=5, str(vis))
    pg.locator(".room-marker[data-off='0']").first.click(); pg.wait_for_timeout(800)
    ok("no-WebGL: object opens panel", pg.locator(".room-panel h2").count()==1)
    pg.screenshot(path="/tmp/n1_nowebgl.png")
    ok("no-WebGL: no page errors", not errs, str(errs))
    b.close()
    # 2. reduced motion vs normal: does the view drift when idle?
    b=p.chromium.launch(args=ARGS)
    def drift(reduced):
        ctx=b.new_context(viewport={"width":1100,"height":650},reduced_motion="reduce" if reduced else "no-preference")
        pg=ctx.new_page(); pg.goto(BASE+"/?tier=low&perf=off",wait_until="load")
        pg.wait_for_function("document.querySelector('.room-hero').dataset.mode==='live'",timeout=200000)
        pg.click("text=Enter the room"); pg.mouse.move(5,300)
        pg.wait_for_timeout(9000)
        t=lambda: pg.evaluate("document.querySelector('.room-marker[aria-label*=computer]').style.transform")
        a=t(); pg.wait_for_timeout(4000); c=t(); ctx.close(); return a,c
    a,c=drift(True); ok("reduced-motion: view is still when idle", a==c, f"{a} | {c}")
    a,c=drift(False); ok("normal motion: view drifts slowly when idle", a!=c, f"{a} | {c}")
    # 3. keyboard-only path
    ctx=b.new_context(viewport={"width":1280,"height":720}); pg=ctx.new_page()
    pg.goto(BASE+"/?tier=low&perf=off",wait_until="load")
    pg.wait_for_function("document.querySelector('.room-hero').dataset.mode==='live'",timeout=200000)
    pg.focus(".room-enter"); pg.keyboard.press("Enter"); pg.wait_for_timeout(1500)
    ok("keyboard: Enter activates 'Enter the room'", pg.locator(".room-ui").get_attribute("data-entered")=="1")
    pg.focus(".room-view"); 
    pg.keyboard.press("Tab"); first=pg.evaluate("document.activeElement.getAttribute('aria-label')")
    ok("keyboard: Tab reaches an object marker", bool(first) and first.startswith("Open the"), str(first))
    ok("keyboard: focus ring is visible", pg.evaluate("getComputedStyle(document.activeElement).outlineStyle")!="none")
    pg.keyboard.press("Enter"); pg.wait_for_timeout(1500)
    ok("keyboard: Enter on marker opens panel", pg.locator(".room-panel").count()==1)
    ok("keyboard: focus moves into panel", pg.evaluate("document.activeElement.id")=="room-panel-title")
    pg.keyboard.press("Escape"); pg.wait_for_timeout(1200)
    ok("keyboard: Esc closes, focus returns to the marker", pg.locator(".room-panel").count()==0 and pg.evaluate("(document.activeElement.getAttribute('aria-label')||'').startsWith('Open the')"))
    ctx.close()
    # 4. orientation change on the live scene
    ctx=b.new_context(viewport={"width":1000,"height":600}); pg=ctx.new_page(); errs=[]
    pg.on("pageerror",lambda e: errs.append(str(e)[:160]))
    pg.goto(BASE+"/?tier=low&perf=off",wait_until="load")
    pg.wait_for_function("document.querySelector('.room-hero').dataset.mode==='live'",timeout=200000)
    pg.set_viewport_size({"width":420,"height":800}); pg.wait_for_timeout(5000)
    cw=pg.evaluate("[document.querySelector('canvas').clientWidth,document.querySelector('canvas').clientHeight]")
    ok("resize/orientation: canvas follows viewport", cw[0]==420, str(cw))
    pg.set_viewport_size({"width":1000,"height":600}); pg.wait_for_timeout(4000)
    ok("resize/orientation: no errors", not errs, str(errs))
    ctx.close(); b.close()
