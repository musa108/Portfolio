import { launch, BASE, ok, watch, sleep, cssVar } from "./lib.mjs";
const b = await launch(); const page = await b.newPage();
const logs = []; watch(page, logs);
await page.setViewport({ width: 1440, height: 900 });
await page.goto(BASE + "/?tier=low&perf=off", { waitUntil: "networkidle0" }); await sleep(2500);
const waitFor = async (n, ms = 12000) => { const t = Date.now(); while (Date.now() - t < ms) { const f = parseFloat(await cssVar(page, "--chapter")); if (Math.abs(f - n) < 0.0006) return f; await sleep(200); } return NaN; };
const go = (id) => page.evaluate((id) => { document.documentElement.style.scrollBehavior = "auto"; document.getElementById(id).scrollIntoView(); }, id);
await go("systems"); const f1 = await waitFor(4); const s1 = [await cssVar(page, "--bg"), await cssVar(page, "--accent"), await cssVar(page, "--glow-x")].join("|");
await go("contact"); const f2 = await waitFor(6);
await go("systems"); const f3 = await waitFor(4); const s3 = [await cssVar(page, "--bg"), await cssVar(page, "--accent"), await cssVar(page, "--glow-x")].join("|");
ok("reverse scroll: contact reached", Math.abs(f2 - 6) < 0.01, String(f2));
const [bgA, acA, gxA] = s1.split("|"), [bgB, acB, gxB] = s3.split("|");
ok("reverse scroll returns to identical atmosphere (colours exact, light within 0.05%)", bgA === bgB && acA === acB && Math.abs(parseFloat(gxA) - parseFloat(gxB)) < 0.05, `${s1} vs ${s3}`);
// fast scroll: jump top -> bottom -> top in quick succession, must end consistent with final position
await go("arrival"); await sleep(100); await go("contact"); await sleep(100); await go("work"); await sleep(100); await go("arrival");
const f4 = await waitFor(0); ok("fast scroll ends deterministic at arrival", Math.abs(f4) < 0.01, String(f4));
// deep link
await page.goto(BASE + "/?tier=low&perf=off#work", { waitUntil: "networkidle0" }); await sleep(2500);
const f5 = await waitFor(3);
const act = await page.$eval('.topnav a[aria-current="location"]', (a) => a.getAttribute("href"));
ok("deep link #work lands on work with matching atmosphere", Math.abs(f5 - 3) < 0.01 && act === "#work" && (await page.evaluate(() => location.hash)) === "#work", `${f5} ${act}`);
// nav click + history
await page.click('.topnav a[href="#engineering"]'); await sleep(2500);
ok("nav click scrolls and syncs hash", (await page.evaluate(() => location.hash)) === "#engineering");
// keyboard: tab order starts with skip link; focus visible links
await page.goto(BASE + "/?tier=low&perf=off", { waitUntil: "networkidle0" }); await sleep(1500);
await page.keyboard.press("Tab");
ok("first Tab focuses skip link", await page.evaluate(() => document.activeElement?.className === "skip-link"));
await page.keyboard.press("Enter"); await sleep(300);
ok("skip link moves to #content", (await page.evaluate(() => location.hash)) === "#content");
console.log("LOGS:", logs.length ? logs : "none");
await b.close();
