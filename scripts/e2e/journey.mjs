import { launch, BASE, ok, watch, sleep, cssVar } from "./lib.mjs";
const settle = async (page, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { const f = parseFloat(await cssVar(page, "--chapter")); if (Math.abs(f - Math.round(f)) < 0.01) return; await sleep(250); } };
const b = await launch();
const page = await b.newPage();
const logs = []; watch(page, logs);
await page.setViewport({ width: 1440, height: 900 });
await page.goto(BASE + "/?tier=low&perf=off", { waitUntil: "networkidle0" });
await sleep(3500);
ok("scene mode is webgl", (await page.evaluate(() => document.documentElement.dataset.scene)) === "webgl", await page.evaluate(() => document.documentElement.dataset.scene));
ok("exactly one canvas", (await page.$$eval("canvas", (c) => c.length)) === 1);
const sizes = await page.$eval("canvas", (c) => [c.width, c.height]);
ok("canvas has drawing buffer", sizes[0] > 100 && sizes[1] > 100, sizes.join("x"));
await page.screenshot({ path: "/tmp/shots/00-arrival.png" });
const ids = ["perspective", "engineering", "work", "systems", "experience", "contact"];
const seen = [];
for (const id of ids) {
  await page.evaluate((id) => { document.documentElement.style.scrollBehavior = "auto"; document.getElementById(id).scrollIntoView(); }, id);
  await sleep(600); await settle(page);
  const active = await page.$eval('.topnav a[aria-current="location"]', (a) => a.getAttribute("href"));
  const f = parseFloat(await cssVar(page, "--chapter"));
  seen.push([id, active, f.toFixed(2)]);
  await page.screenshot({ path: `/tmp/shots/${String(ids.indexOf(id) + 1).padStart(2, "0")}-${id}.png` });
}
console.log(seen.map((s) => s.join(" ")).join(" | "));
ok("active nav tracks chapter at each stop", seen.every(([id, a]) => a === "#" + id));
ok("chapter float settles on integer at each stop", seen.every(([id, , f], i) => Math.abs(parseFloat(f) - (i + 1)) < 0.02));
// reverse determinism
await page.evaluate(() => { document.getElementById("systems").scrollIntoView(); }); await sleep(500); await settle(page);
const a1 = await cssVar(page, "--chapter"); const bg1 = await cssVar(page, "--bg");
await page.evaluate(() => { document.getElementById("contact").scrollIntoView(); }); await sleep(500); await settle(page);
await page.evaluate(() => { document.getElementById("systems").scrollIntoView(); }); await sleep(500); await settle(page);
ok("reverse scroll returns to identical state", a1 === (await cssVar(page, "--chapter")) && bg1 === (await cssVar(page, "--bg")), `${a1} ${bg1}`);
// mid-transition frame
await page.evaluate(() => { const w = document.getElementById("work"); window.scrollTo(0, w.getBoundingClientRect().top + scrollY - window.innerHeight * 0.35); }); await sleep(1500);
console.log("mid-transition --chapter", await cssVar(page, "--chapter"), await cssVar(page, "--bg"));
await page.screenshot({ path: "/tmp/shots/mid-transition.png" });
const hsc = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
ok("no horizontal overflow at 1440", hsc);
console.log("LOGS:", logs.length ? logs : "none");
await b.close();
