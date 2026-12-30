import { chromium } from "@playwright/test";
import { readFile, writeFile } from "node:fs/promises";
import ts from "typescript";
import sharp from "sharp";

const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
});
try {
  const page = await browser.newPage();
  page.on("console", (msg) => console.log(msg.text().slice(0, 350)));
  const art = ts.transpileModule(await readFile("app/art/scene.ts", "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  await page.route("http://art.test/**", async (r) => {
    const file = new URL(r.request().url()).pathname;
    if (file === "/")
      return r.fulfill({
        contentType: "text/html",
        body: '<script type="importmap">{"imports":{"three":"/build/three.module.js","three/addons/":"/examples/jsm/"}}</script>',
      });
    const body =
      file === "/scene.js" ? art : await readFile("node_modules/three" + file);
    await r.fulfill({ contentType: "application/javascript", body });
  });
  await page.goto("http://art.test/");
  const posters = await page.evaluate(async () => {
    const { createArt, stages } = await import("/scene.js");
    const { WebGLRenderer } = await import("/build/three.module.js");
    const renderer = new WebGLRenderer({
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    });
    renderer.setSize(1728, 1468);
    const art = createArt(),
      results = {};
    for (const stage of stages.slice(0, 4)) {
      art.pose(stage);
      renderer.render(art.scene, art.camera);
      results[stage] = renderer.domElement.toDataURL().split(",")[1];
    }
    return results;
  });
  for (const [name, data] of Object.entries(posters)) {
    const img = sharp(Buffer.from(data, "base64"));
    await img
      .clone()
      .resize(name === "fold" ? 1450 : 940)
      .webp({ quality: 93 })
      .toFile("public/" + name + ".webp");
    await writeFile(
      "qa-output/" + name + ".png",
      await img.resize(620).flatten({ background: "#ecedef" }).png().toBuffer(),
    );
  }
} finally {
  await browser.close();
}
