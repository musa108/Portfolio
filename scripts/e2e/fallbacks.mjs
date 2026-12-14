import { launch, BASE, ok, watch, sleep } from "./lib.mjs";
const b = await launch();
const logs = [];
// 1. overflow at multiple widths + each project route
for (const [w, h] of [[360, 740], [390, 844], [768, 1024], [1280, 800], [1920, 1080]]) {
  const page = await b.newPage(); watch(page, logs); await page.setViewport({ width: w, height: h, isMobile: w < 800, hasTouch: w < 800 });
  for (const path of ["/?tier=low&perf=off", "/projects/xpay", "/projects/leave-management-system"]) {
    await page.goto(BASE + path, { waitUntil: "networkidle0" }); await sleep(1500);
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } scrollTo(0, 0); });
    const ov = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
    ok(`no horizontal overflow ${w}px ${path.split("?")[0]}`, ov.sw <= ov.iw, `${ov.sw}/${ov.iw}`);
  }
  await page.close();
}
// 2. mobile screenshots + menu
{
  const page = await b.newPage(); watch(page, logs); await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await page.goto(BASE + "/?tier=low&perf=off", { waitUntil: "networkidle0" }); await sleep(3000);
  await page.screenshot({ path: "/tmp/shots/m-arrival.png" });
  ok("mobile: menu hidden initially", await page.$eval("#chapter-menu", (e) => e.hidden));
  await page.tap(".menu-button"); await sleep(400);
  ok("mobile: menu opens, aria-expanded true", (await page.$eval(".menu-button", (e) => e.getAttribute("aria-expanded"))) === "true" && !(await page.$eval("#chapter-menu", (e) => e.hidden)));
  await page.screenshot({ path: "/tmp/shots/m-menu.png" });
  await page.keyboard.press("Escape"); await sleep(300);
  ok("mobile: Escape closes menu and restores focus", (await page.$eval("#chapter-menu", (e) => e.hidden)) && (await page.evaluate(() => document.activeElement?.classList.contains("menu-button"))));
  await page.tap(".menu-button"); await sleep(300); await page.tap('#chapter-menu a[href="#work"]'); await sleep(2500);
  ok("mobile: menu link navigates to work and closes", (await page.evaluate(() => location.hash)) === "#work" && (await page.$eval("#chapter-menu", (e) => e.hidden)));
  await page.screenshot({ path: "/tmp/shots/m-work.png" });
  await page.close();
}
// 3. reduced motion
{
  const page = await b.newPage(); watch(page, logs); await page.setViewport({ width: 1280, height: 800 });
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await page.goto(BASE + "/", { waitUntil: "networkidle0" }); await sleep(2000);
  const d = await page.evaluate(() => ({ s: document.documentElement.dataset.scene, r: document.documentElement.dataset.sceneReason, c: document.querySelectorAll("canvas").length, mr: document.documentElement.classList.contains("motion-ready") }));
  ok("reduced motion: static scene, no canvas, no hide-then-reveal", d.s === "static" && d.r === "reduced-motion" && d.c === 0 && !d.mr, JSON.stringify(d));
  const vis = await page.evaluate(() => [...document.querySelectorAll("[data-reveal],[data-stagger]>*,[data-lines] .ln>span")].every((e) => getComputedStyle(e).opacity === "1"));
  ok("reduced motion: all content visible without scrolling", vis);
  await page.evaluate(() => { document.getElementById("work").scrollIntoView(); }); await sleep(1500);
  const bg = await page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
  ok("reduced motion: atmosphere still changes per chapter", bg !== "rgb(247, 239, 221)", bg);
  await page.screenshot({ path: "/tmp/shots/reduced-work.png" });
  await page.close();
}
// 4. no WebGL (forced) and context-less
{
  const page = await b.newPage(); watch(page, logs); await page.setViewport({ width: 1280, height: 800 });
  await page.evaluateOnNewDocument(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { if (/webgl/.test(t)) return null; return g.call(this, t, ...a); }; });
  await page.goto(BASE + "/", { waitUntil: "networkidle0" }); await sleep(2000);
  const d = await page.evaluate(() => ({ s: document.documentElement.dataset.scene, r: document.documentElement.dataset.sceneReason, c: document.querySelectorAll("canvas").length }));
  ok("no WebGL: static fallback, no canvas", d.s === "static" && d.r === "no-webgl" && d.c === 0, JSON.stringify(d));
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = "auto"; document.getElementById("systems").scrollIntoView(); }); await sleep(2500);
  ok("no WebGL: nav still tracks chapters", (await page.$eval('.topnav a[aria-current="location"]', (a) => a.getAttribute("href"))) === "#systems");
  await page.screenshot({ path: "/tmp/shots/nowebgl-systems.png" });
  await page.close();
}
// 5. JavaScript disabled: content must be readable
{
  const page = await b.newPage(); await page.setJavaScriptEnabled(false); await page.setViewport({ width: 1280, height: 800 });
  await page.goto(BASE + "/", { waitUntil: "load" });
  const r = await page.evaluate(() => ({ h1: document.querySelector("h1")?.textContent, links: document.querySelectorAll("a[href]").length, op: getComputedStyle(document.querySelector("[data-reveal]")).opacity, work: !!document.querySelector("#work .showcase") }));
  ok("JS disabled: content present and visible", r.h1?.includes("Musa") && r.op === "1" && r.work, JSON.stringify(r));
  await page.close();
}
// 6. case study page visual
{
  const page = await b.newPage(); watch(page, logs); await page.setViewport({ width: 1280, height: 900 });
  await page.goto(BASE + "/projects/xpay", { waitUntil: "networkidle0" }); await sleep(1500);
  await page.screenshot({ path: "/tmp/shots/case-xpay.png" });
  ok("case study: dataset scene absent (no leaked atmosphere)", (await page.evaluate(() => document.documentElement.style.getPropertyValue("--bg"))) === "");
  // home -> project -> back clears and restores atmosphere
  await page.goto(BASE + "/?tier=low&perf=off", { waitUntil: "networkidle0" }); await sleep(2500);
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = "auto"; document.getElementById("work").scrollIntoView(); }); await sleep(2500);
  await page.evaluate(() => document.querySelector('.showcase a[href^="/projects/"]').click()); await page.waitForFunction(() => location.pathname.startsWith("/projects/"), { timeout: 8000 }); await sleep(1500);
  ok("client nav to project: atmosphere vars cleared", (await page.evaluate(() => document.documentElement.style.getPropertyValue("--bg"))) === "" && (await page.evaluate(() => document.querySelectorAll("canvas").length)) === 0);
  await page.goBack(); await sleep(3500);
  ok("back to home: scene running again", (await page.evaluate(() => document.documentElement.dataset.scene)) === "webgl" && (await page.evaluate(() => document.querySelectorAll("canvas").length)) === 1);
  await page.close();
}
console.log("LOGS:", logs.length ? [...new Set(logs)] : "none");
await b.close();
