/*
 * 猫生指南 · 数据完整性校验（零依赖，仅用 Node 内置模块）
 * 用法：node scripts/validate-data.js
 * 校验 data.js、data-shop.js、data-breeds.js 的结构、必填字段与来源引用，
 * 新增或修改内容后建议先跑一遍。
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(ROOT, name), 'utf8');

const ctx = { window: {} };
vm.createContext(ctx);
['data.js', 'data-shop.js', 'data-breeds.js'].forEach((file) => {
  vm.runInContext(read(file), ctx, { filename: file });
});

const DATA = ctx.window.CAT_DATA;
const SHOP = ctx.window.CAT_SHOPPING;
const BREEDS = ctx.window.CAT_BREEDS;

if (!DATA || !SHOP || !BREEDS) {
  console.error('缺少数据：请确认 data.js / data-shop.js / data-breeds.js 均已定义对应的 window 变量');
  process.exit(1);
}

const errors = [];
const ok = (cond, msg) => { if (!cond) errors.push(msg); };

/* ---------- 参考来源 ---------- */
const allRefs = DATA.references.concat(BREEDS.references || []);
const refIds = allRefs.map((r) => r.id);
const refSet = new Set(refIds);
ok(refSet.size === refIds.length, '参考来源 id 有重复');
allRefs.forEach((r) => {
  ok(r.id && r.label && r.detail, '参考来源缺少字段：' + (r.id || '(no id)'));
});
const usedRefs = new Set();
const useRefs = (ids, owner) => {
  ok(Array.isArray(ids) && ids.length >= 1, owner + ' 缺少 refs');
  (ids || []).forEach((id) => {
    ok(refSet.has(id), owner + ' 引用了未知来源：' + id);
    usedRefs.add(id);
  });
};

/* ---------- 成长阶段 ---------- */
const expectedMin = [0, 2, 4, 6, 12, 84, 120];
ok(DATA.stages.length === expectedMin.length, '阶段数量应为 7，实际 ' + DATA.stages.length);
DATA.stages.forEach((s, i) => {
  ok(s.min === expectedMin[i], `阶段 ${s.id} min=${s.min}，期望 ${expectedMin[i]}`);
  if (i < DATA.stages.length - 1) ok(s.max === DATA.stages[i + 1].min, `阶段 ${s.id} 与下一阶段未首尾相接`);
  ok(Array.isArray(s.sections) && s.sections.length >= 3, `阶段 ${s.id} 内容板块不足 3 个`);
  ok(Array.isArray(s.checklist) && s.checklist.length >= 4, `阶段 ${s.id} 待办不足 4 条`);
  useRefs(s.refs, '阶段 ' + s.id);
  s.sections.forEach((sec) => {
    ok(Array.isArray(sec.items) && sec.items.length >= 2, `阶段 ${s.id}/${sec.title} 要点不足 2 条`);
  });
});
const checkIds = DATA.stages.flatMap((s) => s.checklist.map((c) => c.id));
ok(new Set(checkIds).size === checkIds.length, '阶段待办 id 有重复');

/* ---------- 知识库 ---------- */
const catIds = new Set(DATA.categories.map((c) => c.id));
const libIds = new Set();
let symptomCount = 0;
let careCount = 0;
DATA.library.forEach((e) => {
  ok(e.id && !libIds.has(e.id), '知识库 id 缺失或重复：' + e.id);
  libIds.add(e.id);
  ok(['symptom', 'care'].includes(e.kind), `知识库 ${e.id} kind 非法`);
  ok(catIds.has(e.cat), `知识库 ${e.id} 分类非法：${e.cat}`);
  ok(e.title && e.summary, `知识库 ${e.id} 缺少标题或摘要`);
  ok(Array.isArray(e.steps) && e.steps.length >= 2, `知识库 ${e.id} 步骤不足 2 条`);
  ok(Array.isArray(e.aliases) && e.aliases.length >= 1, `知识库 ${e.id} 缺少 aliases`);
  ok(Array.isArray(e.tags) && e.tags.length >= 1, `知识库 ${e.id} 缺少 tags`);
  useRefs(e.refs, '知识库 ' + e.id);
  if (e.cat === 'emergency') ok(e.kind === 'symptom' && e.emergency === true, `急症条目 ${e.id} 必须为 emergency symptom`);
  if (e.kind === 'symptom') symptomCount++; else careCount++;
});

/* ---------- 毒物 / 红旗 / 急救步骤 ---------- */
DATA.toxics.forEach((t) => {
  ok(['high', 'mid', 'watch'].includes(t.level), '毒物等级非法：' + t.name);
  ok(t.note && t.note.length > 5, '毒物缺少说明：' + t.name);
  useRefs(t.refs, '毒物 ' + t.name);
});
ok(DATA.redFlags.length >= 8, '就医红旗不足 8 条');
DATA.redFlags.forEach((f, i) => useRefs(f.refs, '红旗 #' + (i + 1) + ' ' + f.title));
ok(DATA.emergencySteps.length >= 4, '急救步骤不足 4 步');
DATA.emergencySteps.forEach((st, i) => useRefs(st.refs, '急救步骤 #' + (i + 1) + ' ' + st.title));
useRefs(DATA.emergencyRefs, '急救页总提示');

/* ---------- 购物攻略 ---------- */
ok(SHOP.guides.length === 5, '购物攻略应为 5 篇，实际 ' + SHOP.guides.length);
useRefs((SHOP.principles || {}).refs, '选购总原则');
ok(SHOP.categories.map((c) => c.id).join(',') === SHOP.guides.map((g) => g.id).join(','), '购物分类与攻略 id/顺序不一致');
SHOP.guides.forEach((g) => {
  ok(g.name && g.tagline && g.verdict, `攻略 ${g.id} 缺少基本字段`);
  ok(Array.isArray(g.sections) && g.sections.length >= 3, `攻略 ${g.id} 分节不足 3 个`);
  g.sections.forEach((sec) => ok(sec.title && sec.items.length >= 2, `攻略 ${g.id}/${sec.title} 要点不足`));
  ok(Array.isArray(g.checklist) && g.checklist.length >= 4, `攻略 ${g.id} 快检清单不足 4 条`);
  ok(Array.isArray(g.pitfalls) && g.pitfalls.length >= 3, `攻略 ${g.id} 避坑不足 3 条`);
  ok(Array.isArray(g.aliases) && g.aliases.length >= 3, `攻略 ${g.id} 别名不足 3 个`);
  useRefs(g.refs, '攻略 ' + g.id);
});

/* ---------- 喂养定量基底与年龄方案 ---------- */
const basis = BREEDS.feedingBasis || {};
ok(Array.isArray(basis.dryKcalPerKg) && basis.dryKcalPerKg.length === 2 && basis.dryKcalPerKg[0] < basis.dryKcalPerKg[1], 'feedingBasis.dryKcalPerKg 非法');
ok(Array.isArray(basis.wetKcalPer100g) && basis.wetKcalPer100g.length === 2 && basis.wetKcalPer100g[0] < basis.wetKcalPer100g[1], 'feedingBasis.wetKcalPer100g 非法');
ok(Array.isArray(basis.waterMlPerKg) && basis.waterMlPerKg.length === 2 && basis.waterMlPerKg[0] < basis.waterMlPerKg[1], 'feedingBasis.waterMlPerKg 非法');
ok(basis.treatRatio > 0 && basis.treatRatio <= 0.1, 'feedingBasis.treatRatio 应为不超过 10% 的正数');
useRefs(basis.refs, 'feedingBasis');
const basisAssumptions = basis.assumptions || {};
['dryKcal', 'water', 'treats', 'gain', 'lossRate'].forEach((k) => ok(basisAssumptions[k] && basisAssumptions[k].length >= 15, 'feedingBasis.assumptions 缺少 ' + k + ' 说明'));

const agePlans = BREEDS.agePlans || [];
ok(agePlans.length === 7, 'agePlans 应为 7 个年龄档，实际 ' + agePlans.length);
ok(agePlans.length && agePlans[0].min === 0, 'agePlans 首个档位应从 0 开始');
agePlans.forEach((p, i) => {
  ok(p.id && p.label && p.short, 'agePlan 缺少 id/label/short');
  ok(typeof p.min === 'number' && typeof p.max === 'number' && p.min < p.max, 'agePlan ' + p.id + ' 范围非法');
  if (i > 0) ok(p.min === agePlans[i - 1].max, 'agePlan ' + p.id + ' 与上一档未首尾相接');
  ok(p.meals, 'agePlan ' + p.id + ' 缺少 meals');
  if (!p.milk) {
    ok(Array.isArray(p.factor) && p.factor.length === 2 && p.factor[0] > 0 && p.factor[0] <= p.factor[1], 'agePlan ' + p.id + ' factor 非法');
    ok(p.factorLabel, 'agePlan ' + p.id + ' 缺少 factorLabel');
  }
  ok(Array.isArray(p.focus) && p.focus.length >= 3, 'agePlan ' + p.id + ' focus 不足 3 条');
  ok(typeof p.intro === 'string' && p.intro.length >= 30, 'agePlan ' + p.id + ' 缺少详细说明 intro');
  useRefs(p.refs, '年龄方案 ' + p.id);
});

/* ---------- BCS 体况评分 ---------- */
const bcs = BREEDS.bcsScale || {};
ok(Array.isArray(bcs.levels) && bcs.levels.length === 9, 'bcsScale.levels 应为 9 档');
(bcs.levels || []).forEach((lv, i) => {
  ok(lv.score === i + 1, `bcsScale 第 ${i + 1} 档 score 应为 ${i + 1}`);
  ok(['under', 'ideal', 'over', 'obese'].includes(lv.zone), `bcs 档 ${lv.score} zone 非法`);
  ok(lv.label && lv.desc, `bcs 档 ${lv.score} 缺少 label/desc`);
});
ok(Array.isArray(bcs.ideal) && bcs.ideal.join(',') === '4,5', 'bcsScale.ideal 应为 [4,5]');
ok(bcs.excessByScore && bcs.excessByScore['6'] === 0.1 && bcs.excessByScore['7'] === 0.2 && bcs.excessByScore['8'] === 0.3 && bcs.excessByScore['9'] === 0.4,
  'bcsScale.excessByScore 应按 AAHA：6→10%、7→20%、8→30%、9→40%');
useRefs(bcs.refs, 'bcsScale');
for (let sc = 1; sc <= 9; sc++) useRefs((bcs.refsByScore || {})[String(sc)], 'BCS ' + sc + ' 分');

/* ---------- 品种养护库 ---------- */
const breedIds = new Set();
const breedNames = new Set();
const coatTypes = BREEDS.coatTypes || [];
const sizeTypes = BREEDS.sizeTypes || [];
ok(Array.isArray(BREEDS.breeds) && BREEDS.breeds.length > 0, '品种库为空');
BREEDS.breeds.forEach((b) => {
  ok(b.id && !breedIds.has(b.id), '品种 id 缺失或重复：' + b.id);
  breedIds.add(b.id);
  ok(b.name && !breedNames.has(b.name), '品种名称缺失或重复：' + b.name);
  breedNames.add(b.name);
  ['name', 'en', 'origin', 'lifespan', 'weight', 'summary'].forEach((k) => {
    ok(b[k] && String(b[k]).trim(), `品种 ${b.id} 缺少 ${k}`);
  });
  ok(coatTypes.includes(b.coat), `品种 ${b.id} 被毛取值非法：${b.coat}`);
  ok(sizeTypes.includes(b.size), `品种 ${b.id} 体型取值非法：${b.size}`);
  ok(Array.isArray(b.weightKg) && b.weightKg.length === 2 && b.weightKg[0] > 0 && b.weightKg[0] < b.weightKg[1],
    `品种 ${b.id} weightKg 非法`);
  ok(b.weight === `${b.weightKg[0]}–${b.weightKg[1]} kg`, `品种 ${b.id} weight 与 weightKg 不一致`);
  ok(Array.isArray(b.aliases) && b.aliases.length >= 3, `品种 ${b.id} 别名不足 3 个`);
  ok(new Set(b.aliases).size === (b.aliases || []).length, `品种 ${b.id} 别名重复`);
  ok(Array.isArray(b.temperament) && b.temperament.length >= 3, `品种 ${b.id} 性格关键词不足 3 个`);
  ok(Array.isArray(b.sections) && b.sections.map((s) => s.key).join(',') === 'feeding,grooming,health,behavior',
    `品种 ${b.id} 四个养护分节必须为 feeding,grooming,health,behavior`);
  (b.sections || []).forEach((sec) => {
    ok(sec.title, `品种 ${b.id}/${sec.key} 缺少标题`);
    ok(['bowl', 'sparkles', 'medical', 'heart'].includes(sec.icon), `品种 ${b.id}/${sec.key} 图标非法：${sec.icon}`);
    ok(Array.isArray(sec.items) && sec.items.length >= 2, `品种 ${b.id}/${sec.key} 要点不足 2 条`);
  });
  ok(Array.isArray(b.watch) && b.watch.length >= 2, `品种 ${b.id} 留意信号不足 2 条`);
  useRefs(b.refs, '品种 ' + b.id);
});

/* ---------- 未引用来源提示 ---------- */
const unused = refIds.filter((id) => !usedRefs.has(id));
if (unused.length) errors.push('以下参考来源未被任何内容引用：' + unused.join(', '));

/* ---------- 输出 ---------- */
console.log(`参考来源：${allRefs.length}（核心 ${DATA.references.length} + 品种专题 ${(BREEDS.references || []).length}）`);
console.log(`成长阶段：${DATA.stages.length} 个 / 待办 ${checkIds.length} 条`);
console.log(`知识库：${DATA.library.length} 条（状况 ${symptomCount}，养育 ${careCount}）`);
console.log(`毒物 ${DATA.toxics.length} 项 / 红旗 ${DATA.redFlags.length} 条 / 急救步骤 ${DATA.emergencySteps.length} 步`);
console.log(`购物攻略：${SHOP.guides.length} 篇 / 快检 ${SHOP.guides.reduce((n, g) => n + g.checklist.length, 0)} 条`);
console.log(`品种库：${BREEDS.breeds.length} 个品种 / ${BREEDS.breeds.reduce((n, b) => n + b.sections.length, 0)} 个养护分节 / ${BREEDS.breeds.reduce((n, b) => n + b.sections.reduce((m, s) => m + s.items.length, 0), 0)} 条要点 / ${BREEDS.breeds.reduce((n, b) => n + b.watch.length, 0)} 条留意信号`);
console.log(`年龄方案：${agePlans.length} 档（${agePlans.map((p) => p.short).join(' / ')}）`);
console.log(`BCS 体况：${(bcs.levels || []).length} 分制，超出比例 ${JSON.stringify(bcs.excessByScore)}`);

if (errors.length) {
  console.error('\n校验未通过：');
  errors.forEach((e) => console.error(' - ' + e));
  process.exit(1);
}
console.log('\n数据校验通过。');
