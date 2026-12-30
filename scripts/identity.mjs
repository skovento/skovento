import sharp from "sharp";
import { readFile, writeFile } from "node:fs/promises";
const mark = await readFile("public/sv-fold.svg", "utf8");
for (const [file, size, scale] of [
  ["icon-192", 192, 0.76],
  ["icon-512", 512, 0.76],
  ["apple-touch-icon", 180, 0.76],
  ["maskable", 512, 0.61],
]) {
  const offset = (1 - scale) * 50;
  const source = mark
    .replace(
      /<path/,
      '<rect width="100" height="100" rx="' +
        (file === "maskable" ? 0 : 20) +
        '" fill="#f3f4f6"/><g transform="translate(' +
        offset +
        " " +
        offset +
        ") scale(" +
        scale +
        ')"><path',
    )
    .replace("</svg>", "</g></svg>");
  await sharp(Buffer.from(source), { density: 500 })
    .resize(size)
    .png()
    .toFile("public/" + file + ".png");
  if (file === "icon-192") await writeFile("public/icon.svg", source);
}
const title = Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" fill="#121314" font-family="Arial" font-weight="bold"><text x="136" y="120" font-size="50" letter-spacing="-3">Skovento</text><text x="59" y="320" font-size="88" letter-spacing="-4">Build it right.</text><text x="59" y="412" font-size="88" letter-spacing="-4">Get it <tspan fill="#ff4a00">found.</tspan></text><text x="65" y="510" font-size="23">Web development &amp; digital marketing</text><text x="65" y="545" font-size="23">Ahmedabad, India</text></svg>',
);
const image = await sharp("public/fold.webp").resize(660).png().toBuffer();
await sharp({
  create: { width: 1200, height: 630, channels: 3, background: "#eef0f3" },
})
  .composite([
    { input: image, left: 537, top: 32 },
    { input: title },
    {
      input: await sharp(Buffer.from(mark)).resize(72).png().toBuffer(),
      left: 57,
      top: 68,
    },
  ])
  .png()
  .toFile("public/social.png");
