// Builds public/og-image.png (1200x630), the link preview shown by LinkedIn, Slack, etc.
// Run: node scripts/og-image.mjs
import sharp from "sharp";
import { readFile } from "node:fs/promises";

const W = 1200, H = 630;
const photo = await sharp(await readFile("src/assets/MichaelHeadshot.jpg"))
  .resize(360, 360, { fit: "cover", position: "top" })
  .jpeg({ quality: 90 })
  .toBuffer();

const font = "Segoe UI, Helvetica, Arial, sans-serif";
const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}">
  <defs><clipPath id="c"><rect x="770" y="135" width="360" height="360" rx="48"/></clipPath></defs>
  <rect width="100%" height="100%" fill="#030712"/>
  <rect x="0" y="0" width="${W}" height="8" fill="#10b981"/>
  <text x="80" y="130" font-family="${font}" font-size="30" fill="#10b981" font-weight="600">zando.dev</text>
  <text x="80" y="235" font-family="${font}" font-size="64" fill="#ffffff" font-weight="700">Michael Zandonella</text>
  <text x="80" y="300" font-family="${font}" font-size="40" fill="#d1d5db">Software Engineer</text>
  <text x="80" y="400" font-family="${font}" font-size="30" fill="#ffffff" font-weight="600">Built and runs Rotations.lol</text>
  <text x="80" y="445" font-family="${font}" font-size="28" fill="#9ca3af">2,500+ users · 99.9% uptime · 5 services</text>
  <text x="80" y="540" font-family="${font}" font-size="26" fill="#9ca3af">Full-stack · Backend · Platform  |  NYC area or remote</text>
  <image x="770" y="135" width="360" height="360" clip-path="url(#c)" href="data:image/jpeg;base64,${photo.toString("base64")}"/>
  <rect x="770" y="135" width="360" height="360" rx="48" fill="none" stroke="#10b981" stroke-width="4"/>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile("public/og-image.png");
console.log("wrote public/og-image.png");
