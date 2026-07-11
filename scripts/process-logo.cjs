const sharp = require("sharp");
const path = require("path");

const input = "C:\\Users\\alexa\\bitwerk\\Better sneaker-spa-site\\logo.png";
const output = path.join(__dirname, "..", "src", "assets", "images", "logo", "logo.png");

async function main() {
  const img = sharp(input).ensureAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  for (let i = 0; i < data.length; i += channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const lum = (r + g + b) / 3;

    if (lum < 18) {
      data[i + 3] = 0;
    } else if (lum < 55) {
      const alpha = Math.round(((lum - 18) / (55 - 18)) * 255);
      data[i + 3] = Math.min(data[i + 3], alpha);
    }
  }

  await sharp(data, { raw: { width, height, channels } })
    .trim({ threshold: 5 })
    .png({ compressionLevel: 9 })
    .toFile(output);

  const meta = await sharp(output).metadata();
  console.log("Wrote", output, meta.width, "x", meta.height);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
