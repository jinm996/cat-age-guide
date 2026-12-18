/*
 * 猫生指南 · 由 PNG 生成 Windows 快捷方式用的 ICO 图标（零依赖）
 * 用法：node scripts/make-ico.js
 * 说明：把 icons/icon-192.png 原样封装为单帧 PNG-压缩 ICO（Windows Vista 及以上支持）。
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const src = path.join(ROOT, 'icons', 'icon-192.png');
const out = path.join(ROOT, 'icons', 'app.ico');

const png = fs.readFileSync(src);
if (png.readUInt32BE(0) !== 0x89504e47) throw new Error('icon-192.png 不是合法 PNG');
const size = png.readUInt32BE(16); // IHDR width

const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);  // reserved
header.writeUInt16LE(1, 2);  // type: icon
header.writeUInt16LE(1, 4);  // count

const entry = Buffer.alloc(16);
entry[0] = size >= 256 ? 0 : size; // width（256 记作 0）
entry[1] = size >= 256 ? 0 : size; // height
entry[2] = 0;                       // palette
entry[3] = 0;                       // reserved
entry.writeUInt16LE(1, 4);          // color planes
entry.writeUInt16LE(32, 6);         // bits per pixel
entry.writeUInt32LE(png.length, 8); // bytes in resource
entry.writeUInt32LE(22, 12);        // offset (6 + 16)

fs.writeFileSync(out, Buffer.concat([header, entry, png]));
console.log('icons/app.ico 已生成：' + size + 'x' + size + '，' + (22 + png.length) + ' 字节');
