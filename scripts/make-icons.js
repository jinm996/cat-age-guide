#!/usr/bin/env node
/*
 * 生成 PWA 图标（零依赖，仅用 Node 内置模块）。
 * 用法：node scripts/make-icons.js
 * 产物：icons/icon-192.png、icon-512.png、icon-maskable-512.png、apple-touch-icon.png
 */
'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const OUT_DIR = path.join(__dirname, '..', 'icons');

const AMBER = [224, 122, 46];
const WHITE = [255, 255, 255];
const DARK = [59, 42, 30];

/* ---------- 几何判定（坐标基于 48×48 的设计稿） ---------- */
function inTriangle(px, py, ax, ay, bx, by, cx, cy) {
  const d1 = (px - bx) * (ay - by) - (ax - bx) * (py - by);
  const d2 = (px - cx) * (by - cy) - (bx - cx) * (py - cy);
  const d3 = (px - ax) * (cy - ay) - (cx - ax) * (py - ay);
  const hasNeg = d1 < 0 || d2 < 0 || d3 < 0;
  const hasPos = d1 > 0 || d2 > 0 || d3 > 0;
  return !(hasNeg && hasPos);
}

function inCircle(px, py, cx, cy, r) {
  const dx = px - cx;
  const dy = py - cy;
  return dx * dx + dy * dy <= r * r;
}

function distToSegment(px, py, ax, ay, bx, by) {
  const vx = bx - ax;
  const vy = by - ay;
  const wx = px - ax;
  const wy = py - ay;
  const len2 = vx * vx + vy * vy;
  let t = len2 ? (wx * vx + wy * vy) / len2 : 0;
  t = Math.max(0, Math.min(1, t));
  const dx = px - (ax + vx * t);
  const dy = py - (ay + vy * t);
  return Math.sqrt(dx * dx + dy * dy);
}

function inStroke(px, py, seg, width) {
  return distToSegment(px, py, seg[0], seg[1], seg[2], seg[3]) <= width / 2;
}

const EAR_L = [13.6, 20.5, 12.0, 9.4, 21.0, 15.7];
const EAR_R = [34.4, 20.5, 36.0, 9.4, 27.0, 15.7];
const NOSE = [22.5, 29.1, 25.5, 29.1, 24.0, 31.2];
const MOUTH = [
  [24.0, 31.2, 24.0, 32.3],
  [24.0, 32.3, 22.1, 33.4],
  [24.0, 32.3, 25.9, 33.4]
];
const WHISKERS = [
  [13.4, 27.6, 17.0, 28.0],
  [13.6, 30.4, 17.0, 30.4],
  [34.6, 27.6, 31.0, 28.0],
  [34.4, 30.4, 31.0, 30.4]
];

/* 返回猫脸在 (x, y) 处的颜色；不在猫的范围内返回 null */
function catColorAt(x, y) {
  let color = null;

  if (inTriangle(x, y, ...EAR_L) || inTriangle(x, y, ...EAR_R)) color = WHITE;
  if (inCircle(x, y, 24, 26.2, 13.2)) color = WHITE;

  if (color === WHITE) {
    for (const seg of WHISKERS) {
      if (inStroke(x, y, seg, 1.35)) { color = AMBER; break; }
    }
  }

  if (inCircle(x, y, 18.8, 25, 1.9) || inCircle(x, y, 29.2, 25, 1.9)) color = DARK;

  if (color === WHITE && inTriangle(x, y, ...NOSE)) color = AMBER;

  if (color === WHITE) {
    for (const seg of MOUTH) {
      if (inStroke(x, y, seg, 1.35)) { color = DARK; break; }
    }
  }

  return color;
}

/* 在 48×48 设计坐标系中采样一个点 */
function samplePixel(x, y, maskable) {
  if (maskable) {
    // 全出血背景，猫脸缩到 80% 并居中，留出裁切安全区
    const u = (x - 24) / 0.8 + 24;
    const v = (y - 24) / 0.8 + 24;
    return catColorAt(u, v) || AMBER;
  }

  // 圆角矩形底：半径 24% 的圆角
  const radius = 48 * 0.24;
  const dx = Math.abs(x - 24);
  const dy = Math.abs(y - 24);
  const qx = Math.max(dx - (24 - radius), 0);
  const qy = Math.max(dy - (24 - radius), 0);
  if (qx * qx + qy * qy > radius * radius) return null;

  return catColorAt(x, y) || AMBER;
}

/* ---------- 光栅化（SS×SS 超采样抗锯齿） ---------- */
function render(size, maskable, samples) {
  const ss = samples || 3;
  const data = Buffer.alloc(size * size * 4);

  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let covered = 0;

      for (let sy = 0; sy < ss; sy++) {
        for (let sx = 0; sx < ss; sx++) {
          const x = ((px + (sx + 0.5) / ss) / size) * 48;
          const y = ((py + (sy + 0.5) / ss) / size) * 48;
          const c = samplePixel(x, y, maskable);
          if (c) {
            r += c[0];
            g += c[1];
            b += c[2];
            covered++;
          }
        }
      }

      const total = ss * ss;
      const i = (py * size + px) * 4;
      if (covered > 0) {
        data[i] = Math.round(r / covered);
        data[i + 1] = Math.round(g / covered);
        data[i + 2] = Math.round(b / covered);
        data[i + 3] = Math.round((covered / total) * 255);
      }
    }
  }

  return data;
}

/* ---------- 极简 PNG 编码（8-bit RGBA） ---------- */
const CRC_TABLE = (function () {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
  }
  return (c ^ 0xFFFFFFFF) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crc]);
}

function encodePng(size, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;  // bit depth
  ihdr[9] = 6;  // color type: RGBA
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  const stride = size * 4;
  const raw = Buffer.alloc((stride + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (stride + 1)] = 0; // filter: None
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }

  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0))
  ]);
}

/* ---------- 主流程 ---------- */
const targets = [
  { file: 'icon-192.png', size: 192, maskable: false },
  { file: 'icon-512.png', size: 512, maskable: false },
  { file: 'icon-maskable-512.png', size: 512, maskable: true },
  { file: 'apple-touch-icon.png', size: 180, maskable: true }
];

fs.mkdirSync(OUT_DIR, { recursive: true });

for (const t of targets) {
  const started = Date.now();
  const png = encodePng(t.size, render(t.size, t.maskable));
  fs.writeFileSync(path.join(OUT_DIR, t.file), png);
  console.log(
    t.file.padEnd(24),
    (t.size + 'x' + t.size).padEnd(9),
    (png.length / 1024).toFixed(1).padStart(6) + ' KB',
    (Date.now() - started) + ' ms'
  );
}
