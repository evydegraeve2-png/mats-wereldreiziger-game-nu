#!/usr/bin/env node
/**
 * Genereert de app-iconen voor Mats Wereldreiziger.
 *
 * Volledig eigen ontwerp: blauwe lucht, wereldbol, gele rangerpet en een
 * vriendelijk blokkerig gezicht. Geen logo's of assets van derden.
 *
 * Er zijn met opzet geen externe afhankelijkheden: de PNG's worden hier
 * met de hand gecodeerd (zlib zit in Node zelf). Zo blijft `npm install`
 * licht en werkt dit script overal.
 *
 * Later vervangen door een echte foto van Mats? Zie docs/CONTENT-GUIDE.md.
 *
 * Gebruik: npm run icons
 */

import { deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = join(here, '..', 'public', 'icons');

/* ------------------------------------------------------------------ *
 * Mini-canvas
 * ------------------------------------------------------------------ */

function createCanvas(size) {
  return { size, data: new Uint8Array(size * size * 4) };
}

function setPixel(canvas, x, y, [r, g, b, a = 255]) {
  if (x < 0 || y < 0 || x >= canvas.size || y >= canvas.size) return;
  const i = (y * canvas.size + x) * 4;
  if (a === 255) {
    canvas.data[i] = r;
    canvas.data[i + 1] = g;
    canvas.data[i + 2] = b;
    canvas.data[i + 3] = 255;
    return;
  }
  const alpha = a / 255;
  canvas.data[i] = Math.round(canvas.data[i] * (1 - alpha) + r * alpha);
  canvas.data[i + 1] = Math.round(canvas.data[i + 1] * (1 - alpha) + g * alpha);
  canvas.data[i + 2] = Math.round(canvas.data[i + 2] * (1 - alpha) + b * alpha);
  canvas.data[i + 3] = 255;
}

function fillRect(canvas, x, y, w, h, color) {
  for (let py = Math.round(y); py < Math.round(y + h); py += 1) {
    for (let px = Math.round(x); px < Math.round(x + w); px += 1) {
      setPixel(canvas, px, py, color);
    }
  }
}

function fillRoundedRect(canvas, x, y, w, h, radius, color) {
  for (let py = Math.round(y); py < Math.round(y + h); py += 1) {
    for (let px = Math.round(x); px < Math.round(x + w); px += 1) {
      const dx = Math.max(x + radius - px, 0, px - (x + w - radius - 1));
      const dy = Math.max(y + radius - py, 0, py - (y + h - radius - 1));
      if (dx * dx + dy * dy <= radius * radius) setPixel(canvas, px, py, color);
    }
  }
}

function fillCircle(canvas, cx, cy, r, color) {
  for (let py = Math.round(cy - r); py <= Math.round(cy + r); py += 1) {
    for (let px = Math.round(cx - r); px <= Math.round(cx + r); px += 1) {
      const dx = px + 0.5 - cx;
      const dy = py + 0.5 - cy;
      if (dx * dx + dy * dy <= r * r) setPixel(canvas, px, py, color);
    }
  }
}

function verticalGradient(canvas, top, bottom) {
  for (let y = 0; y < canvas.size; y += 1) {
    const t = y / (canvas.size - 1);
    const color = [
      Math.round(top[0] + (bottom[0] - top[0]) * t),
      Math.round(top[1] + (bottom[1] - top[1]) * t),
      Math.round(top[2] + (bottom[2] - top[2]) * t),
      255,
    ];
    fillRect(canvas, 0, y, canvas.size, 1, color);
  }
}

/* ------------------------------------------------------------------ *
 * PNG-encoder
 * ------------------------------------------------------------------ */

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buffer) {
  let c = 0xffffffff;
  for (const byte of buffer) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBytes = Buffer.from(type, 'ascii');
  const body = Buffer.concat([typeBytes, data]);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, crc]);
}

function encodePng(canvas) {
  const { size, data } = canvas;
  // Elke scanline krijgt een filter-byte (0 = geen filter).
  const raw = Buffer.alloc(size * (size * 4 + 1));
  let offset = 0;
  for (let y = 0; y < size; y += 1) {
    raw[offset] = 0;
    offset += 1;
    Buffer.from(data.buffer, y * size * 4, size * 4).copy(raw, offset);
    offset += size * 4;
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bitdiepte
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

/* ------------------------------------------------------------------ *
 * Het icoon tekenen
 * ------------------------------------------------------------------ */

const SKY_TOP = [47, 143, 214];
const SKY_BOTTOM = [13, 59, 102];
const SEA = [47, 168, 204];
const LAND = [79, 209, 165];
const SKIN = [240, 201, 168];
const CAP = [242, 193, 78];
const CAP_DARK = [214, 160, 46];
const DARK = [43, 43, 51];
const MOUTH = [164, 69, 58];
const SHIRT = [47, 158, 110];

/**
 * @param {number} size
 * @param {number} inset 0 = vullend, 0.1 = 10% marge (voor maskable icons)
 */
function drawIcon(size, inset = 0) {
  const canvas = createCanvas(size);
  verticalGradient(canvas, SKY_TOP, SKY_BOTTOM);

  const scale = size / 512;
  const shrink = 1 - inset * 2;
  const cx = size / 2;
  // Alles rondom het midden schalen, zodat maskable-iconen niet afgesneden worden.
  const S = (value) => value * scale * shrink;
  const X = (value) => cx + (value - 256) * scale * shrink;
  const Y = (value) => size / 2 + (value - 256) * scale * shrink;

  // Grote wereldbol op de achtergrond: steekt links, rechts en onder uit.
  fillCircle(canvas, X(256), Y(392), S(228), SEA);
  fillCircle(canvas, X(104), Y(330), S(62), LAND);
  fillCircle(canvas, X(408), Y(348), S(74), LAND);
  fillCircle(canvas, X(150), Y(500), S(56), LAND);
  fillCircle(canvas, X(340), Y(530), S(66), LAND);
  // Evenaar en lengtegraad.
  fillRect(canvas, X(28), Y(384), S(456), S(10), [255, 255, 255, 70]);

  // Schouders / shirt (smal, zodat de bol eromheen zichtbaar blijft).
  fillRoundedRect(canvas, X(176), Y(336), S(160), S(112), S(36), SHIRT);

  // Hoofd (blokkerig, met zachte hoeken).
  fillRoundedRect(canvas, X(174), Y(168), S(164), S(166), S(26), SKIN);

  // Rangerpet.
  fillRoundedRect(canvas, X(166), Y(126), S(180), S(58), S(20), CAP);
  fillRoundedRect(canvas, X(154), Y(174), S(204), S(24), S(11), CAP_DARK);

  // Ogen.
  fillRoundedRect(canvas, X(206), Y(226), S(26), S(34), S(9), DARK);
  fillRoundedRect(canvas, X(280), Y(226), S(26), S(34), S(9), DARK);

  // Glimlach.
  fillRoundedRect(canvas, X(222), Y(288), S(68), S(18), S(9), MOUTH);
  fillRoundedRect(canvas, X(210), Y(274), S(18), S(20), S(8), MOUTH);
  fillRoundedRect(canvas, X(284), Y(274), S(18), S(20), S(8), MOUTH);

  return canvas;
}

/* ------------------------------------------------------------------ *
 * SVG-variant (scherp op elk formaat)
 * ------------------------------------------------------------------ */

const SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2f8fd6"/>
      <stop offset="1" stop-color="#0d3b66"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" fill="url(#sky)"/>
  <clipPath id="frame"><rect width="512" height="512"/></clipPath>
  <g clip-path="url(#frame)">
    <circle cx="256" cy="392" r="228" fill="#2fa8cc"/>
    <circle cx="104" cy="330" r="62" fill="#4fd1a5"/>
    <circle cx="408" cy="348" r="74" fill="#4fd1a5"/>
    <circle cx="150" cy="500" r="56" fill="#4fd1a5"/>
    <circle cx="340" cy="530" r="66" fill="#4fd1a5"/>
    <rect x="28" y="384" width="456" height="10" fill="#ffffff" opacity="0.27"/>
    <rect x="176" y="336" width="160" height="112" rx="36" fill="#2f9e6e"/>
    <rect x="174" y="168" width="164" height="166" rx="26" fill="#f0c9a8"/>
    <rect x="166" y="126" width="180" height="58" rx="20" fill="#f2c14e"/>
    <rect x="154" y="174" width="204" height="24" rx="11" fill="#d6a02e"/>
    <rect x="206" y="226" width="26" height="34" rx="9" fill="#2b2b33"/>
    <rect x="280" y="226" width="26" height="34" rx="9" fill="#2b2b33"/>
    <rect x="222" y="288" width="68" height="18" rx="9" fill="#a4453a"/>
    <rect x="210" y="274" width="18" height="20" rx="8" fill="#a4453a"/>
    <rect x="284" y="274" width="18" height="20" rx="8" fill="#a4453a"/>
  </g>
</svg>
`;

/* ------------------------------------------------------------------ *
 * Schrijven
 * ------------------------------------------------------------------ */

mkdirSync(outputDir, { recursive: true });

const targets = [
  { file: 'icon-192.png', size: 192, inset: 0 },
  { file: 'icon-512.png', size: 512, inset: 0 },
  { file: 'maskable-192.png', size: 192, inset: 0.12 },
  { file: 'maskable-512.png', size: 512, inset: 0.12 },
  { file: 'apple-touch-icon.png', size: 180, inset: 0.04 },
  { file: 'favicon-32.png', size: 32, inset: 0 },
];

for (const target of targets) {
  const png = encodePng(drawIcon(target.size, target.inset));
  writeFileSync(join(outputDir, target.file), png);
  console.log(`✓ ${target.file} (${target.size}×${target.size}, ${(png.length / 1024).toFixed(1)} kB)`);
}

writeFileSync(join(outputDir, 'icon.svg'), SVG);
console.log('✓ icon.svg');
console.log(`\nAlle iconen staan in ${outputDir}`);
