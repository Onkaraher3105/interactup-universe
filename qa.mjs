import { mkdirSync } from "node:fs";
mkdirSync("private", { recursive: true });
import { chromium } from "playwright";
import { preview } from "vite";
import sharp from "sharp";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
const server = await preview({ preview: { host: "127.0.0.1" } }),
  url = process.argv[2] || server.resolvedUrls.local[0];
const b = await chromium.launch({ channel: "chrome" }),
  c = await b.newContext({ viewport: { width: 1440, height: 960 } }),
  p = await c.newPage();
p.setDefaultTimeout(10000);
p.on("pageerror", (e) => console.error(e.message));
p.on("console", (m) => {
  if (m.type() === "error") console.error(m.text());
});
await p.goto(url);
await p.waitForTimeout(1200);
await sharp(await p.screenshot())
  .resize(900)
  .png()
  .toFile("private/look.png");
const click = (s) => p.locator(s).first().click(),
  go = async (page) => {
    await p.goto(url + "#" + page);
    await p.waitForTimeout(100);
  };
const audit = async () => {
  const v = (
    await new AxeBuilder({ page: p })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze()
  ).violations;
  console.log(
    p.url(),
    v.map((x) => [x.id, x.nodes[0].target, x.nodes[0].failureSummary]),
  );
};
await p.waitForTimeout(850); await audit();
await click(".sat");
await p.waitForSelector("text=Build a portfolio while you study");
await go("Opportunities");
await p.fill("input", "qzzzz");
await p.waitForSelector("text=No matches");
await p.fill("input", "");
await p.selectOption("[aria-label=Category]", "Internships");
assert.equal(await p.locator("article").count(), 1);
await click("article .icon");
await click(".link");
await p.waitForSelector("dialog[open]");
await p.keyboard.press("Escape");
await click('[aria-label="Toggle theme"]');
await p.reload();
await p.waitForSelector(".light");
await p.waitForTimeout(850); await audit();
await go("Dashboard");
await p.waitForSelector("text=Internship pathways");
await go("Finder");
await click("form button");
await click("[type=checkbox]");
await p.reload();
await p.waitForSelector("input:checked");
await go("Colleges");
await p.fill("input", "50");
await p.waitForSelector("text=₹3,00,000");
await go("Contact");
await click("form button");
assert(await p.locator("input:invalid").count());
await p.fill("input", "Test");
await p.fill("textarea", "Campus partnership proposal");
await click("form button");
await p.waitForSelector('a[href*="wa.me"]');
await p.addInitScript(() => {
  Object.defineProperty(navigator, "mediaDevices", { value: undefined });
  Object.defineProperty(window, "localStorage", {
    get() {
      throw Error("blocked");
    },
  });
});
await p.reload();
await go("Lab");
await click("text=Record & practise");
await p.waitForSelector("text=Microphone unavailable");
await click("text=Stop practice");
await click('[aria-label="Toggle theme"]');
await p.emulateMedia({ reducedMotion: "reduce" });
for (const width of [320, 360, 390, 768, 1024, 1440]) {
  await p.setViewportSize({ width, height: 840 });
  for (const page of [
    "Home",
    "Students",
    "Colleges",
    "Companies",
    "Communities",
    "Entrepreneurs",
    "Professionals",
    "About",
    "Events",
    "Community",
    "Opportunities",
    "Contact",
    "Lab",
    "Finder",
    "Dashboard",
  ]) {
    await go(page);
    if (page === "Home" && width === 390) {
      await p.screenshot({ path: "private/mobile.png" });
      await click("[aria-label=Menu]");
      await p.waitForSelector("nav.open");
      await click('nav a[href="#Home"]');
    }
    if (page === "About") await p.waitForSelector(".line");
    const overflow = await p.evaluate(() =>
      Array.from(document.querySelectorAll("main *:not(canvas):not(svg *)"))
        .filter((el) => el.getBoundingClientRect().right > innerWidth + 1)
        .map((el) => el.tagName),
    );
    if (overflow.length)
      console.log("overflow", width, page, overflow.slice(0, 4));
  }
  console.log(width, "done");
}
await b.close();
server.httpServer.close();

