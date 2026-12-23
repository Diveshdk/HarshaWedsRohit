/**
 * Renders the hand-drawn scenes in scripts/scenes/ to flat WebP layers in
 * public/images/scenes/. The site only ever moves these finished pictures,
 * which is what keeps the entrance smooth. Run again after editing a scene:
 *
 *   npm i --no-save puppeteer-core && node scripts/render-scenes.mjs
 *
 * Set CHROME_PATH if Chrome is not in the default macOS location.
 */
import { createRequire } from "node:module";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";
import ts from "typescript";
import puppeteer from "puppeteer-core";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "public/images/scenes");
const tmp = mkdtempSync(path.join(root, "node_modules/.scenes-"));
const require = createRequire(path.join(tmp, "x.cjs"));

const compile = (from, name) => {
  const src = readFileSync(path.join(root, from), "utf8").replaceAll("@/lib/arch", "./arch.cjs");
  const { outputText } = ts.transpileModule(src, { compilerOptions: { module: "commonjs", jsx: "react-jsx", target: "es2022" } });
  writeFileSync(path.join(tmp, `${name}.cjs`), outputText);
};

try {
  compile("src/lib/arch.ts", "arch");
  for (const n of ["DesertScene", "GateScene", "CourtyardScene"]) compile(`scripts/scenes/${n}.tsx`, n);
  const D = require("./DesertScene.cjs");
  const G = require("./GateScene.cjs");
  const C = require("./CourtyardScene.cjs");

  const layers = {
    "desert-back": [D.DesertSky, D.DesertClouds, D.DesertHills],
    "desert-palace": [D.DesertPalace],
    "desert-road": [D.DesertRoad],
    "desert-fore": [D.DesertForeground],
    "gate-wall": [G.GateWall],
    courtyard: [C.CourtyardSky, C.CourtyardFacade, C.CourtyardFloor],
  };
  const opaque = new Set(["desert-back", "gate-wall", "courtyard"]);

  // the few utility classes the scenes rely on; animations are left out on purpose
  const css = `*{box-sizing:border-box}body{margin:0;width:1600px;height:1000px;overflow:hidden;position:relative;background:transparent}
    .absolute{position:absolute}.inset-0{inset:0}.size-full{width:100%;height:100%}.rounded-full{border-radius:50%}
    .left-1\\/2{left:50%}.top-\\[61\\%\\]{top:61%}.aspect-square{aspect-ratio:1}.w-\\[26vmax\\]{width:26vmax}.-translate-x-\\[78\\%\\]{transform:translate(-78%,-50%)}`;

  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: "new",
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 1000, deviceScaleFactor: 1.5 });
  for (const [name, parts] of Object.entries(layers)) {
    const body = parts.map((P) => renderToStaticMarkup(React.createElement(P))).join("");
    await page.setContent(`<style>${css}</style>${body}`);
    const png = Buffer.from(await page.screenshot({ omitBackground: !opaque.has(name) }));
    const opts = { quality: 80, alphaQuality: 90, effort: 6 };
    await sharp(png).webp(opts).toFile(path.join(out, `${name}.webp`));
    // phones in portrait only ever see the middle of the scene
    await sharp(png).extract({ left: 675, top: 0, width: 1050, height: 1500 }).webp(opts).toFile(path.join(out, `${name}-tall.webp`));
  }
  await browser.close();
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
