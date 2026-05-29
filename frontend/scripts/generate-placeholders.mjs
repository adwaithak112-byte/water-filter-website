import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { products } from "../src/data/products.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const imageDir = join(__dirname, "..", "public", "images");

const palettes = [
  ["#06b6d4", "#10b981", "#ecfeff"],
  ["#2563eb", "#06b6d4", "#eff6ff"],
  ["#0f766e", "#f59e0b", "#f0fdfa"],
  ["#7c3aed", "#06b6d4", "#f5f3ff"],
  ["#db2777", "#f59e0b", "#fdf2f8"],
  ["#0891b2", "#84cc16", "#ecfeff"],
  ["#1d4ed8", "#14b8a6", "#eff6ff"],
  ["#b45309", "#10b981", "#fffbeb"],
  ["#334155", "#06b6d4", "#f8fafc"],
  ["#0e7490", "#22c55e", "#ecfdf5"],
];

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function placeholderName(imagePath) {
  const fileName = imagePath.split("/").pop();
  return fileName.replace(/\.[^.]+$/, "-placeholder.svg");
}

function createProductSvg(product, index) {
  const [primary, accent, background] = palettes[index % palettes.length];
  const title = escapeXml(product.name);
  const technology = escapeXml(product.technology);
  const capacity = escapeXml(product.capacity);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="700" viewBox="0 0 900 700" role="img" aria-labelledby="title-${product.id} desc-${product.id}">
  <title id="title-${product.id}">${title}</title>
  <desc id="desc-${product.id}">Generated placeholder product image for ${title}</desc>
  <defs>
    <linearGradient id="bg-${product.id}" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="${background}"/>
      <stop offset="100%" stop-color="#ffffff"/>
    </linearGradient>
    <linearGradient id="body-${product.id}" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#e2e8f0"/>
    </linearGradient>
    <filter id="shadow-${product.id}" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="22" stdDeviation="24" flood-color="#0f172a" flood-opacity="0.18"/>
    </filter>
  </defs>
  <rect width="900" height="700" rx="52" fill="url(#bg-${product.id})"/>
  <circle cx="188" cy="142" r="88" fill="${primary}" opacity="0.13"/>
  <circle cx="732" cy="538" r="118" fill="${accent}" opacity="0.16"/>
  <g filter="url(#shadow-${product.id})">
    <rect x="302" y="86" width="296" height="494" rx="46" fill="url(#body-${product.id})" stroke="#cbd5e1" stroke-width="4"/>
    <rect x="336" y="124" width="228" height="82" rx="24" fill="${primary}" opacity="0.92"/>
    <rect x="370" y="152" width="160" height="16" rx="8" fill="#ffffff" opacity="0.75"/>
    <rect x="362" y="236" width="176" height="206" rx="88" fill="${background}" stroke="${primary}" stroke-width="10"/>
    <path d="M450 278C424 315 392 354 392 394c0 42 27 75 58 75s58-33 58-75c0-40-32-79-58-116Z" fill="${primary}" opacity="0.9"/>
    <path d="M433 381c16 20 47 17 58-8" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round" opacity="0.9"/>
    <rect x="344" y="478" width="212" height="48" rx="24" fill="#0f172a"/>
    <circle cx="390" cy="502" r="11" fill="${accent}"/>
    <circle cx="450" cy="502" r="11" fill="#22c55e"/>
    <circle cx="510" cy="502" r="11" fill="#38bdf8"/>
  </g>
  <rect x="82" y="590" width="736" height="54" rx="27" fill="#ffffff" opacity="0.88"/>
  <text x="450" y="623" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#0f172a">${title}</text>
  <rect x="323" y="36" width="254" height="38" rx="19" fill="${primary}"/>
  <text x="450" y="62" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="18" font-weight="900" fill="#ffffff">${capacity} | ${technology}</text>
</svg>`;
}

function createGenericSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="700" viewBox="0 0 900 700" role="img" aria-labelledby="title desc">
  <title id="title">Water purifier placeholder</title>
  <desc id="desc">Generic placeholder image for a water purifier product</desc>
  <rect width="900" height="700" rx="52" fill="#ecfeff"/>
  <circle cx="220" cy="150" r="92" fill="#06b6d4" opacity="0.16"/>
  <circle cx="710" cy="540" r="124" fill="#10b981" opacity="0.14"/>
  <rect x="306" y="92" width="288" height="488" rx="46" fill="#ffffff" stroke="#cbd5e1" stroke-width="4"/>
  <rect x="340" y="130" width="220" height="78" rx="24" fill="#0891b2"/>
  <path d="M450 272C422 312 388 355 388 398c0 45 29 80 62 80s62-35 62-80c0-43-34-86-62-126Z" fill="#06b6d4"/>
  <path d="M430 385c18 23 51 19 64-9" fill="none" stroke="#ffffff" stroke-width="13" stroke-linecap="round"/>
  <rect x="348" y="494" width="204" height="48" rx="24" fill="#0f172a"/>
  <text x="450" y="634" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="28" font-weight="900" fill="#0f172a">Product image coming soon</text>
</svg>`;
}

await mkdir(imageDir, { recursive: true });

await writeFile(join(imageDir, "placeholder-water-purifier.svg"), createGenericSvg(), "utf8");

await Promise.all(
  products.map((product, index) =>
    writeFile(
      join(imageDir, placeholderName(product.image)),
      createProductSvg(product, index),
      "utf8",
    ),
  ),
);

console.log(`Generated ${products.length + 1} placeholder images in public/images`);
