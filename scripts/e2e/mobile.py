import json
from playwright.sync_api import sync_playwright
ARGS=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--enable-webgl"]
import os
BASE=os.environ.get("ROOM_BASE","http://localhost:3000"); res={}
def ok(k,v,note=""): print(k,("PASS" if v else "FAIL"),note,flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS)
    ctx=b.new_context(viewport={"width":390,"height":844},device_scale_factor=2,is_mobile=True,has_touch=True)
    pg=ctx.new_page(); logs=[]
    pg.on("pageerror",lambda e: logs.append(str(e)[:200]))
    pg.goto(BASE+"/?tier=medium&perf=off",wait_until="load")
    pg.screenshot(path="/tmp/m0_poster.png")
    pg.wait_for_function("document.querySelector('.room-hero').dataset.mode==='live'",timeout=240000)
    pg.wait_for_timeout(2500); pg.screenshot(path="/tmp/m1_arrival.png")
    ok("no horizontal overflow", pg.evaluate("document.documentElement.scrollWidth<=window.innerWidth"), str(pg.evaluate("document.documentElement.scrollWidth")))
    pg.tap("text=Enter the room"); pg.wait_for_timeout(5000)
    pg.screenshot(path="/tmp/m2_entered.png")
    ok("index chips present", pg.locator(".room-index button").count()==8)
    sizes=pg.evaluate("[...document.querySelectorAll('.room-index button,.room-marker')].map(e=>{const r=e.getBoundingClientRect();return Math.min(r.width,r.height)})")
    ok("touch targets >=36px", min(sizes)>=36, str(min(sizes)))
    pg.locator(".room-index button",has_text="Sketchbook").tap(); pg.wait_for_timeout(5000)
    ok("panel opens by tap", pg.locator(".room-panel h2").inner_text()=="Sketchbook")
    pg.screenshot(path="/tmp/m3_panel.png")
    ph=pg.evaluate("document.querySelector('.room-panel').getBoundingClientRect().height/innerHeight")
    ok("sheet <= 60% height", ph<=0.62, f"{ph:.2f}")
    pg.click(".rp-close"); pg.wait_for_timeout(1500)
    # vertical swipe on canvas should scroll the page, not be swallowed
    ok("touch-action pan-y on canvas", pg.evaluate("getComputedStyle(document.querySelector('.room-canvas')).touchAction")=="pan-y")
    print("ERR",logs[:4])
    b.close()
