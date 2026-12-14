import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";
export const BASE = process.env.BASE_URL ?? "http://localhost:3100";
export async function launch() {
  const path = await chromium.executablePath();
  return puppeteer.launch({ executablePath: path, args: [...chromium.args, "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"], headless: "shell" });
}
export const ok = (name, pass, note = "") => console.log(`${pass ? "PASS" : "FAIL"}  ${name}${note ? "  [" + note + "]" : ""}`);
export function watch(page, logs) {
  page.on("console", (m) => { if (["error", "warning"].includes(m.type())) logs.push(`${m.type()}: ${m.text().slice(0, 200)}`); });
  page.on("pageerror", (e) => logs.push("PAGEERROR " + String(e).slice(0, 200)));
}
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const cssVar = (page, n) => page.evaluate((n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(), n);
