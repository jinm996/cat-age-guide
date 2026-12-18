/*
 * 猫生指南 · 交互逻辑（v3.0 · 搜索优先 + 品种养护库）
 * 零依赖原生 JS：数据来自 data.js（window.CAT_DATA）、data-shop.js（window.CAT_SHOPPING）
 * 与 data-breeds.js（window.CAT_BREEDS）。
 */
(function () {
  'use strict';

  var DATA = window.CAT_DATA;
  var SHOP = window.CAT_SHOPPING || { principles: null, categories: [], guides: [] };
  var BREEDS = window.CAT_BREEDS || { meta: {}, references: [], coatTypes: [], sizeTypes: [], breeds: [] };
  var BREED_LIST = BREEDS.breeds || [];
  var AGE_PLANS = BREEDS.agePlans || [];
  var BCS = BREEDS.bcsScale || { ideal: [4, 5], levels: [], excessByScore: {}, refs: [] };
  var FEED = BREEDS.feedingBasis || {
    dryKcalPerKg: [3600, 4200], wetKcalPer100g: [80, 100], waterMlPerKg: [50, 60], treatRatio: 0.1, refs: []
  };
  if (!DATA) return;

  var MAX_MONTHS = 300; // 25 岁
  var STORE_AGE = 'catguide:age';       // 单猫旧版遗留，仅用于首次迁移
  var STORE_CHECKS = 'catguide:checks'; // 单猫旧版遗留，仅用于首次迁移
  var STORE_PROFILES = 'catguide:profiles';
  var STORE_ACTIVE = 'catguide:active';
  var STORE_THEME = 'catguide:theme';
  var STORE_VET = 'catguide:vet';
  var STORE_RECENT = 'catguide:recent';
  var STORE_PLAN_AGE = 'catguide:planAge';
  var STORE_PLAN_WEIGHT = 'catguide:planWeight';
  var STORE_PLAN_BCS = 'catguide:planBcs';
  var MAX_RECENT = 8;

  var AVATAR_COLORS = ['#E07A2E', '#558B6B', '#4C7FA3', '#BF6577', '#8668B0', '#9A7647'];

  var TABS = [
    { id: 'search', label: '搜索', icon: 'search' },
    { id: 'breeds', label: '品种', icon: 'cat' },
    { id: 'library', label: '状况', icon: 'book' },
    { id: 'shopping', label: '购物', icon: 'bag' },
    { id: 'stages', label: '阶段', icon: 'paw' },
    { id: 'emergency', label: '急救', icon: 'medical' }
  ];

  var AGE_CHIPS = [
    { label: '1 个月', m: 1 },
    { label: '3 个月', m: 3 },
    { label: '6 个月', m: 6 },
    { label: '1 岁', m: 12 },
    { label: '2 岁', m: 24 },
    { label: '4 岁', m: 48 },
    { label: '7 岁', m: 84 },
    { label: '10 岁', m: 120 },
    { label: '15 岁', m: 180 }
  ];

  var HOT_SEARCHES = ['猫吐黄水', '软便', '尿闭', '黑下巴', '英短', '布偶猫', '橘猫', '缅因猫', '折耳猫', '猫粮怎么选', '猫罐头', '猫条', '猫玩具', '应激', '驱虫'];

  var LEVEL_TEXT = { high: '高危', mid: '危险', watch: '留意' };

  var TYPE_LABEL = { breed: '品种', symptom: '状况', care: '养育', shop: '购物', toxic: '禁忌', flag: '急救', step: '急救', stage: '阶段' };

  var FILTER_GROUPS = [
    { id: 'all', label: '全部' },
    { id: 'breed', label: '品种' },
    { id: 'symptom', label: '状况' },
    { id: 'care', label: '养育' },
    { id: 'shop', label: '购物' },
    { id: 'emergency', label: '急救' },
    { id: 'stage', label: '阶段' }
  ];

  var ICONS = {
    search: '<circle cx="11" cy="11" r="6.6"/><path d="m19.8 19.8-3.7-3.7"/>',
    cat: '<path d="M4.6 10.2 5.2 4.2l4 2.7a8.3 8.3 0 0 1 5.6 0l4-2.7.6 6a7.4 7.4 0 1 1-14.8 0Z"/><circle cx="9.4" cy="12.4" r=".9" fill="currentColor" stroke="none"/><circle cx="14.6" cy="12.4" r=".9" fill="currentColor" stroke="none"/><path d="M10.6 15.2h2.8L12 16.5Z"/>',
    home: '<path d="M3 10.8 12 3l9 7.8"/><path d="M5.5 9.3V19a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5V9.3"/><path d="M9.5 20.5v-5.8h5v5.8"/>',
    paw: '<g fill="currentColor" stroke="none"><ellipse cx="12" cy="15.4" rx="4.3" ry="3.5"/><ellipse cx="6.1" cy="10.9" rx="1.9" ry="2.5" transform="rotate(-18 6.1 10.9)"/><ellipse cx="9.9" cy="7.1" rx="1.9" ry="2.6" transform="rotate(-6 9.9 7.1)"/><ellipse cx="14.1" cy="7.1" rx="1.9" ry="2.6" transform="rotate(6 14.1 7.1)"/><ellipse cx="17.9" cy="10.9" rx="1.9" ry="2.5" transform="rotate(18 17.9 10.9)"/></g>',
    book: '<path d="M2.5 5.2h6.3A3.2 3.2 0 0 1 12 8.4v12.1a2.7 2.7 0 0 0-2.7-2.5H2.5Z"/><path d="M21.5 5.2h-6.3A3.2 3.2 0 0 0 12 8.4v12.1a2.7 2.7 0 0 1 2.7-2.5h6.8Z"/>',
    medical: '<circle cx="12" cy="12" r="9"/><path d="M12 8.2v7.6M8.2 12h7.6"/>',
    heart: '<path d="M12 20.2S4.8 15.7 4.8 9.9A4.1 4.1 0 0 1 12 7.2a4.1 4.1 0 0 1 7.2 2.7c0 5.8-7.2 10.3-7.2 10.3Z"/>',
    shield: '<path d="M12 3 4.6 5.9v5.7c0 4.5 3 7.8 7.4 9.4 4.4-1.6 7.4-4.9 7.4-9.4V5.9Z"/><path d="m8.9 12.1 2.2 2.2 4-4.3"/>',
    droplet: '<path d="M12 3.4c2.9 3.8 5.9 7 5.9 10.3a5.9 5.9 0 0 1-11.8 0c0-3.3 3-6.5 5.9-10.3Z"/><path d="M9.4 14.3a2.6 2.6 0 0 0 2.4 2.4"/>',
    bowl: '<path d="M3 11.5h18a9 9 0 0 1-18 0Z"/><circle cx="7.6" cy="7.9" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="6.4" r="1" fill="currentColor" stroke="none"/><circle cx="16.4" cy="7.9" r="1" fill="currentColor" stroke="none"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.2v2.2M12 19.6v2.2M4.1 4.1l1.6 1.6M18.3 18.3l1.6 1.6M2.2 12h2.2M19.6 12h2.2M4.1 19.9l1.6-1.6M18.3 5.7l1.6-1.6"/>',
    moon: '<path d="M20.4 14.6A8.4 8.4 0 1 1 9.4 3.6a6.7 6.7 0 0 0 11 11Z"/>',
    check: '<path d="m5 12.6 4.4 4.4L19 7.4"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    reset: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.8 4.8v4.6h-4.6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    bag: '<path d="M5.2 8.5h13.6l-1.2 10.3a2.2 2.2 0 0 1-2.2 1.9H8.6a2.2 2.2 0 0 1-2.2-1.9Z"/><path d="M8.8 10.5V7.2a3.2 3.2 0 0 1 6.4 0v3.3"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 1.8"/>',
    wind: '<path d="M3 8h9.5a2.8 2.8 0 1 0-2.8-2.8"/><path d="M3 12h14a2.8 2.8 0 1 1-2.8 2.8"/><path d="M3 16h6.5a2.4 2.4 0 1 1-2.4 2.4"/>',
    sparkles: '<path d="M11 3.5l1.7 4.6 4.6 1.7-4.6 1.7L11 16.1l-1.7-4.6-4.6-1.7 4.6-1.7Z"/><path d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"/>',
    tooth: '<path d="M7.2 3.5c1.9 0 3 1 4.8 1s2.9-1 4.8-1c2.1 0 3.2 2.1 3.2 5.2 0 4.6-1.4 6.7-2.4 10.5-.6 2.3-2.3 2-2.6-.4-.4-3-.8-5-3-5s-2.6 2-3 5c-.3 2.4-2 2.7-2.6.4C5.4 15.4 4 13.3 4 8.7c0-3.1 1.1-5.2 3.2-5.2Z"/>',
    alert: '<path d="M12 3.6 2.9 19.3h18.2Z"/><path d="M12 9.8v4.6"/><circle cx="12" cy="16.9" r=".7" fill="currentColor" stroke="none"/>',
    can: '<path d="M5.5 9.5h13v8a3.2 3.2 0 0 1-3.2 3.2h-6.6a3.2 3.2 0 0 1-3.2-3.2Z"/><ellipse cx="12" cy="9.5" rx="6.5" ry="2.3"/>',
    sachet: '<path d="M7.5 4h9l1.8 2.6L16.5 20h-9L5.7 6.6Z"/><path d="M8.8 8.6h6.4"/><path d="M10 12.5h4"/>',
    snack: '<circle cx="12" cy="12" r="8.3"/><circle cx="9.5" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="14.5" cy="10.5" r="1" fill="currentColor" stroke="none"/><circle cx="11.3" cy="14.4" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="14.2" r=".8" fill="currentColor" stroke="none"/>',
    toy: '<circle cx="12" cy="12" r="8.5"/><path d="M5 9c4 2 10 2 14 0M5 15c4-2 10-2 14 0M12 3.5c-3 5-3 12 0 17"/>'
  };

  /* ---------- 小工具 ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function icon(name, size) {
    var s = size || 20;
    return '<svg class="ic" width="' + s + '" height="' + s +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || '') + '</svg>';
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  var store = {
    get: function (key, fallback) {
      try {
        var raw = window.localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch (e) { /* 隐私模式下忽略 */ }
    }
  };

  /* ---------- 年龄换算 ---------- */
  function clampAge(m) {
    m = Math.round(Number(m));
    if (!isFinite(m)) return 0;
    return Math.max(0, Math.min(MAX_MONTHS, m));
  }

  // 0–1 岁：按 0→0、1→1、3→4、6→10、12→15 分段线性插值；
  // 1–2 岁：15→24；2 岁后每猫年 +4 人岁（AVMA 常用 15-9-4 规则）。
  var HUMAN_ANCHORS = [[0, 0], [1, 1], [3, 4], [6, 10], [12, 15]];

  function humanAgeFromMonths(m) {
    if (m <= 0) return 0;
    if (m <= 12) {
      for (var i = 1; i < HUMAN_ANCHORS.length; i++) {
        var a = HUMAN_ANCHORS[i - 1];
        var b = HUMAN_ANCHORS[i];
        if (m <= b[0]) return a[1] + (b[1] - a[1]) * (m - a[0]) / (b[0] - a[0]);
      }
      return 15;
    }
    if (m <= 24) return 15 + (m - 12) * 0.75;
    return 24 + (m - 24) / 12 * 4;
  }

  function formatCatAge(m) {
    if (m <= 0) return '刚出生';
    if (m < 12) return m + ' 个月';
    var y = Math.floor(m / 12);
    var r = m % 12;
    return y + ' 岁' + (r ? ' ' + r + ' 个月' : '');
  }

  /* ---------- 数据查找 ---------- */
  var ALL_REFS = DATA.references.concat(BREEDS.references || []);
  var REF_MAP = {};
  ALL_REFS.forEach(function (r) { REF_MAP[r.id] = r; });

  var GUIDE_MAP = {};
  (SHOP.guides || []).forEach(function (g) { GUIDE_MAP[g.id] = g; });

  var ENTRY_MAP = {};
  DATA.library.forEach(function (e) { ENTRY_MAP[e.id] = e; });

  var BREED_MAP = {};
  BREED_LIST.forEach(function (b) { BREED_MAP[b.id] = b; });

  var BREED_SECTION_ICON = { feeding: 'bowl', grooming: 'sparkles', health: 'medical', behavior: 'heart' };

  function stageFor(m) {
    for (var i = 0; i < DATA.stages.length; i++) {
      var s = DATA.stages[i];
      if (m >= s.min && m < s.max) return s;
    }
    return DATA.stages[DATA.stages.length - 1];
  }

  function stageById(id) {
    for (var i = 0; i < DATA.stages.length; i++) {
      if (DATA.stages[i].id === id) return DATA.stages[i];
    }
    return null;
  }

  function categoryOf(catId) {
    for (var i = 0; i < DATA.categories.length; i++) {
      if (DATA.categories[i].id === catId) return DATA.categories[i];
    }
    return { id: catId, name: catId, icon: 'book' };
  }

  /* ---------- 多猫档案数据 ---------- */
  function normalizeChecks(obj) {
    var out = {};
    if (obj && typeof obj === 'object') {
      Object.keys(obj).forEach(function (k) { if (obj[k]) out[k] = true; });
    }
    return out;
  }

  function makeId() {
    return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function normalizeProfile(raw) {
    if (!raw || typeof raw !== 'object' || typeof raw.id !== 'string' || !raw.id) return null;
    var name = typeof raw.name === 'string' && raw.name.trim()
      ? raw.name.trim().slice(0, 16)
      : '我的猫';
    return {
      id: raw.id,
      name: name,
      months: clampAge(raw.months),
      checks: normalizeChecks(raw.checks),
      createdAt: typeof raw.createdAt === 'number' ? raw.createdAt : Date.now()
    };
  }

  // 读取全部档案；若从单猫版本升级，则把旧的年龄与待办迁移成第一只猫
  function loadProfiles() {
    var stored = store.get(STORE_PROFILES, null);
    var list = [];
    if (Array.isArray(stored)) {
      stored.forEach(function (raw) {
        var p = normalizeProfile(raw);
        if (p) list.push(p);
      });
    }
    var seen = {};
    list = list.filter(function (p) {
      if (seen[p.id]) return false;
      seen[p.id] = true;
      return true;
    });
    if (!list.length) {
      list.push({
        id: makeId(),
        name: '我的猫',
        months: clampAge(store.get(STORE_AGE, 3)),
        checks: normalizeChecks(store.get(STORE_CHECKS, {})),
        createdAt: Date.now()
      });
    }
    return list;
  }

  var state = {
    view: 'search',
    searchQuery: '',
    searchFilter: 'all',
    recent: [],
    libCat: 'all',
    libKind: 'all',
    toxicCat: 'all',
    profiles: [],
    activeId: '',
    months: 3,
    checks: {},
    openStages: {},
    breedQuery: '',
    breedCoat: 'all',
    breedSize: 'all',
    planAge: 'adult',
    planWeight: null,
    planBcs: 5,
    vetTimer: null
  };

  var catUi = { editingId: null, deleteArmedId: null, deleteTimer: null };

  function activeProfile() {
    for (var i = 0; i < state.profiles.length; i++) {
      if (state.profiles[i].id === state.activeId) return state.profiles[i];
    }
    return state.profiles[0] || null;
  }

  function profileById(id) {
    for (var i = 0; i < state.profiles.length; i++) {
      if (state.profiles[i].id === id) return state.profiles[i];
    }
    return null;
  }

  function saveProfiles() {
    store.set(STORE_PROFILES, state.profiles);
    store.set(STORE_ACTIVE, state.activeId);
  }

  function applyActiveProfile(profile, persist) {
    state.activeId = profile.id;
    state.months = profile.months;
    state.checks = profile.checks;
    if (persist !== false) saveProfiles();
  }

  function initProfiles() {
    state.profiles = loadProfiles();
    var wanted = store.get(STORE_ACTIVE, null);
    var chosen = null;
    for (var i = 0; i < state.profiles.length; i++) {
      if (state.profiles[i].id === wanted) { chosen = state.profiles[i]; break; }
    }
    applyActiveProfile(chosen || state.profiles[0], false);
  }

  function readNum(input) {
    var v = parseInt(input.value, 10);
    return isFinite(v) && v > 0 ? v : 0;
  }

  /* ============================================================
   * 搜索索引与匹配
   * ============================================================ */
  var INDEX = [];

  function makeIndexEntry(type, id, title, aliases, tags, body, raw) {
    var aliasList = (aliases || []).map(function (a) { return String(a).toLowerCase(); });
    return {
      type: type, id: id, title: title || '',
      aliases: aliases || [], aliasList: aliasList, tags: tags || [], body: body || '', raw: raw,
      _title: (title || '').toLowerCase(),
      _aliases: aliasList.join(' '),
      _tags: (tags || []).join(' ').toLowerCase(),
      _body: (body || '').toLowerCase()
    };
  }

  function buildSearchIndex() {
    var idx = [];

    DATA.library.forEach(function (e) {
      var body = [e.summary || ''].concat(e.steps || [], e.vet || [], e.prevent || []).join(' ');
      idx.push(makeIndexEntry(
        e.kind === 'symptom' ? 'symptom' : 'care', e.id, e.title,
        (e.aliases || []).concat(categoryOf(e.cat).name), e.tags || [], body, e
      ));
    });

    (SHOP.guides || []).forEach(function (g) {
      var body = [g.tagline, g.verdict].concat(
        (g.sections || []).reduce(function (arr, s) { return arr.concat(s.title, s.items); }, []),
        g.checklist || [], g.pitfalls || []
      ).join(' ');
      idx.push(makeIndexEntry('shop', g.id, g.name + '怎么选', g.aliases || [], g.tags || [], body, g));
    });

    DATA.toxics.forEach(function (t, i) {
      var groupName = '';
      DATA.toxicGroups.forEach(function (g) { if (g.id === t.group) groupName = g.name; });
      idx.push(makeIndexEntry(
        'toxic', 'toxic-' + i, t.name,
        ['有毒', '毒物', '禁忌', '不能吃', '误食', groupName],
        ['毒物', '有毒', '禁忌', '不能吃', '误食', groupName], t.note, { toxic: t }
      ));
    });

    DATA.redFlags.forEach(function (f, i) {
      idx.push(makeIndexEntry('flag', 'flag-' + i, f.title, ['急救', '急诊', '红旗', '立刻就医', '危险', '中毒'], ['急救', '急诊', '红旗'], f.desc, { flag: f }));
    });

    DATA.emergencySteps.forEach(function (s, i) {
      idx.push(makeIndexEntry('step', 'step-' + i, s.title, ['急救', '急救步骤', '处理'], ['急救', '步骤', '处理'], s.text, { step: s }));
    });

    DATA.stages.forEach(function (s) {
      var body = [s.tagline, s.intro].concat(
        (s.sections || []).reduce(function (arr, sec) { return arr.concat(sec.title, sec.items); }, []),
        (s.checklist || []).map(function (c) { return c.text; })
      ).join(' ');
      idx.push(makeIndexEntry(
        'stage', s.id, s.name + ' · ' + s.range,
        [s.name, s.range, s.aa, s.en, '月龄', '阶段', '年龄'],
        ['阶段', '月龄', '年龄', s.name, s.range, s.aa], body, s
      ));
    });

    BREED_LIST.forEach(function (b) {
      var body = [b.summary, b.origin, b.lifespan, b.weight, b.coat, b.size, b.en]
        .concat(b.temperament || [])
        .concat((b.sections || []).reduce(function (arr, sec) { return arr.concat(sec.title, sec.items); }, []))
        .concat(b.watch || [])
        .join(' ');
      idx.push(makeIndexEntry(
        'breed', b.id, b.name,
        (b.aliases || []).concat([b.name, b.en, '品种', '猫品种', b.coat, b.size, b.origin]),
        (b.temperament || []).concat(['品种', '猫品种', b.coat, b.size]),
        body, b
      ));
    });

    return idx;
  }

  function normalizeQuery(q) {
    return q.toLowerCase()
      .replace(/猫咪/g, '猫')
      .replace(/猫猫/g, '猫')
      .replace(/[？?！!。.，,]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // 把查询拆成“词组”，每个词组给出原形和去掉疑问/语气词后的备选
  function buildTermGroups(norm) {
    return norm.split(/[\s、；;:：""''（）()]+/).filter(Boolean).map(function (part) {
      var alts = [part];
      var cleaned = part
        .replace(/(怎么样|怎么养|如何养|怎么照顾|如何照顾|怎么喂养|如何喂养|怎么喂|好养吗|好养|性格怎么样|怎么办|怎么回事|怎么处理|如何|为什么|能不能|可以吗|可以|吗|呢|呀|啊|吧)/g, '')
        .replace(/[了的]/g, '')
        .trim();
      if (cleaned && cleaned !== part) alts.push(cleaned);
      return alts;
    });
  }

  function scoreEntry(entry, norm, groups) {
    var score = 0;
    for (var i = 0; i < groups.length; i++) {
      var alts = groups[i];
      var best = 0;
      for (var j = 0; j < alts.length; j++) {
        var w = alts[j];
        var s = 0;
        if (entry._title.indexOf(w) !== -1) s = 8;
        else if (entry._aliases.indexOf(w) !== -1) s = 6;
        else if (entry._tags.indexOf(w) !== -1) s = 4;
        else if (entry._body.indexOf(w) !== -1) s = 2;
        if (s > best) best = s;
      }
      if (!best) return 0; // 多个词组必须全部命中
      score += best;
    }
    if (norm.length >= 2) {
      if (entry._title.indexOf(norm) !== -1) score += 6;
      else if (entry._aliases.indexOf(norm) !== -1) score += 4;
    }
    // 查询词与某个别名完全一致时加权：如“蓝猫”优先命中“英短”而不是“俄罗斯蓝猫”
    if (norm.length >= 1 && entry.aliasList && entry.aliasList.indexOf(norm) !== -1) score += 5;
    if (entry.type === 'symptom' || entry.type === 'shop' || entry.type === 'breed') score += 0.5;
    return score;
  }

  var FUZZY_STOP_WORDS = [
    '怎么回事', '怎么处理', '怎么办', '为什么', '能不能', '可以吗', '要不要', '是不是', '有没有',
    '是什么', '有哪些', '我们家', '请问', '我家', '小猫', '猫咪', '猫猫', '一直', '总是', '老是',
    '经常', '突然', '最近', '今天', '昨天', '好像', '有点', '一点', '一个', '一下', '需要',
    '应该', '因为', '什么', '原因', '哪些', '怎么', '如何', '可以', '还是', '或者', '吗', '呢',
    '啊', '吧', '了', '的', '呀', '哦', '嘛', '和', '与', '及', '就', '都', '也', '很', '太',
    '特别', '非常', '比较'
  ].sort(function (a, b) { return b.length - a.length; });

  function stripFillers(text) {
    var out = text;
    FUZZY_STOP_WORDS.forEach(function (w) { out = out.split(w).join(''); });
    return out;
  }

  // 精确匹配为 0 时的中文二元组近似匹配
  function fuzzySearch(norm) {
    var cleaned = stripFillers(norm).replace(/[^\u4e00-\u9fa5a-z0-9]/g, '');
    if (!cleaned) cleaned = norm.replace(/[^\u4e00-\u9fa5a-z0-9]/g, '');
    var grams = [];
    if (cleaned.length >= 2) {
      for (var i = 0; i < cleaned.length - 1; i++) grams.push(cleaned.slice(i, i + 2));
    } else if (cleaned.length === 1) {
      grams = [cleaned];
    }
    grams = grams.filter(function (g, idx) { return grams.indexOf(g) === idx; });
    if (!grams.length) return { hits: [], grams: [] };

    var need = Math.max(1, Math.min(3, Math.ceil(grams.length * 0.34)));
    if (grams.length >= 3) need = Math.max(2, need);

    var hits = [];
    INDEX.forEach(function (entry) {
      var matched = 0;
      var score = 0;
      grams.forEach(function (gr) {
        var s = 0;
        if (entry._title.indexOf(gr) !== -1) s = 7;
        else if (entry._aliases.indexOf(gr) !== -1) s = 5;
        else if (entry._tags.indexOf(gr) !== -1) s = 3;
        else if (entry._body.indexOf(gr) !== -1) s = 1;
        if (s) { matched++; score += s; }
      });
      if (matched >= need && score >= 2) hits.push({ entry: entry, score: score + matched });
    });
    hits.sort(function (a, b) { return b.score - a.score; });
    return { hits: hits, grams: grams };
  }

  function searchAll(query) {
    var q = query.trim().toLowerCase();
    if (!q) return { total: 0, items: [], terms: [], fuzzy: false };

    var norm = normalizeQuery(q);
    var groups = buildTermGroups(norm);

    var hits = [];
    INDEX.forEach(function (entry) {
      var score = scoreEntry(entry, norm, groups);
      if (score > 0) hits.push({ entry: entry, score: score });
    });

    var terms = [];
    groups.forEach(function (g) {
      g.forEach(function (t) { if (terms.indexOf(t) === -1) terms.push(t); });
    });

    var fuzzy = false;
    if (!hits.length) {
      fuzzy = true;
      var fb = fuzzySearch(norm);
      hits = fb.hits;
      terms = fb.grams;
    }

    hits.sort(function (a, b) { return b.score - a.score; });
    return { total: hits.length, items: hits, terms: terms, fuzzy: fuzzy };
  }

  function highlight(text, terms) {
    var safe = escapeHtml(text == null ? '' : text);
    if (!terms || !terms.length) return safe;
    var list = terms.filter(function (t) { return t; }).slice().sort(function (a, b) { return b.length - a.length; });
    if (!list.length) return safe;
    try {
      var re = new RegExp('(' + list.map(escapeRegExp).join('|') + ')', 'gi');
      return safe.replace(re, '<mark>$1</mark>');
    } catch (e) {
      return safe;
    }
  }

  function containsAny(text, terms) {
    var low = String(text).toLowerCase();
    for (var i = 0; i < terms.length; i++) {
      if (terms[i] && low.indexOf(terms[i].toLowerCase()) !== -1) return true;
    }
    return false;
  }

  function filterGroupOf(type) {
    if (type === 'breed') return 'breed';
    if (type === 'symptom') return 'symptom';
    if (type === 'care') return 'care';
    if (type === 'shop') return 'shop';
    if (type === 'stage') return 'stage';
    return 'emergency';
  }

  /* ---------- 参考来源 ---------- */
  function refsHtml(ids) {
    if (!ids || !ids.length) return '';
    var html = '<div class="refs"><span class="refs-label">参考来源</span>';
    ids.forEach(function (id) {
      var r = REF_MAP[id];
      if (!r) return;
      if (r.url) {
        html += '<a class="ref-chip" href="' + escapeHtml(r.url) + '" target="_blank" rel="noopener noreferrer" title="' + escapeHtml(r.detail) + '">' + escapeHtml(r.label) + '</a>';
      } else {
        html += '<span class="ref-chip" title="' + escapeHtml(r.detail) + '">' + escapeHtml(r.label) + '</span>';
      }
    });
    html += '</div>';
    return html;
  }

  function openRefsDialog() {
    $('#refsList').innerHTML = ALL_REFS.map(function (r) {
      var title = r.url
        ? '<a href="' + escapeHtml(r.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(r.label) + '</a>'
        : escapeHtml(r.label);
      return '<li>' + title + '<div class="ref-detail">' + escapeHtml(r.detail) + '</div></li>';
    }).join('');
    var dlg = $('#refsDialog');
    if (dlg.showModal) {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
  }

  function closeRefsDialog() {
    var dlg = $('#refsDialog');
    if (dlg.close) {
      if (dlg.open) dlg.close();
    } else {
      dlg.removeAttribute('open');
    }
  }

  /* ---------- 数据与计算说明 ---------- */
  function methodHtml() {
    var a = FEED.assumptions || {};
    var rows = [
      ['年龄与能量需求', 'RER = 70 × 体重(kg)^0.75；MER = RER × 年龄系数（AAHA 2021：<4 月龄生长 3.0；≥4 月龄生长 2.0；绝育成猫 1.2–1.4；不活跃/易胖 1.0；未绝育 1.4–1.6；7 岁以上按 1.0–1.4 并结合体况）。', ['r-aaha-2021']],
      ['品种体重区间', '未填当前体重时，成猫/成熟/老年使用品种成年典型体重范围估算；生长期（2–12 月龄）与 BCS 偏离理想时必须填写实际体重。品种体重范围来自品种通用资料，个体可能存在差异。', ['r-cfa', 'r-breed-book-2018']],
      ['BCS 体况评分', '9 分制：1 极度消瘦、4–5 理想、6 略超重、7 超重、8 肥胖、9 重度肥胖。描述依据 WSAVA 猫 BCS 图表，需要触摸肋骨、俯看腰线与侧看腹部上收综合判断，不能仅凭体重或照片确定。', ['r-wsava-bcs']],
      ['超重比例与目标体重', 'BCS 6/7/8/9 分别按超出理想体重约 10%/20%/30%/40% 计；目标体重 = 当前体重 ÷（1 + 超出比例）。该换算是基于体脂比例的群体估算，不是对个体的精确测量。', ['r-aaha-bcs']],
      ['减重热量与速度', '减重起始热量 = 0.8 × RER(目标体重)；AAHA 建议猫每周减重不超过体重的 1%–2%，本工具提示文案保守按每周 ≤1%。减重过快可诱发肝脂肪变性，肥胖猫应在兽医指导下进行并筛查共病。', ['r-aaha-bcs', 'r-aaha-weightloss']],
      ['增重/恢复期热量', a.gain || '偏瘦增重为工具估算。', ['r-wsava-nutrition']],
      ['干粮/湿粮克数', a.dryKcal || '干粮与湿粮热量密度为示例范围，实际以包装标示 ME 为准。', ['r-wsava-nutrition', 'r-moa-2018']],
      ['饮水量', a.water || '饮水为估算区间，含食物水分。', ['r-merck-water']],
      ['零食上限', a.treats || '零食不超过每日热量 10%。', ['r-wsava-treats', 'r-treats-2025']],
      ['营养底线', '干物质基础：幼猫粗蛋白 ≥30%、成猫 ≥26%；粗脂肪 ≥9%；牛磺酸干粮 ≥0.10%、罐头 ≥0.20%（AAFCO 猫粮营养轮廓；国内全价猫粮见 GB/T 31217-2014）。', ['r-aafco', 'r-gb-2014']],
      ['奶猫温度与喂奶', '出生后 7–10 天窝温 29–32℃，随后 4–6 周逐渐降至室温；0–2 周约每 2 小时喂一次（含夜间），3 周每 3 小时，4 周起引入湿软幼猫粮，6–7 周完成断奶。具体按奶粉包装说明与兽医建议执行。', ['r-merck-neonatal', 'r-pdsa-kittens']],
      ['症状、毒物与急救', '症状与急救建议综合 Merck 猫主人专栏与 Cornell Feline Health Center 的具体文章页，以及 ASPCA 中毒控制资料；毒物清单依据 ASPCA 有害食物、有毒植物与精油专题资料。葡萄、木糖醇、夏威夷果等主要依据犬资料的条目已在正文注明物种差异。', ['r-aspca-foods', 'r-aspca-plants', 'r-aspca-oils', 'r-m-poisoning', 'r-c-poisons']]
    ];
    var html = '<div class="method-intro">' +
      '<p>本工具把「指南或论文明确给出的规则」与「为了换算克数而设定的工具假设」分开标注。凡属工具估算的数值都会在卡片中写明，不冒充指南推荐；所有临床判断均需以执业兽医面诊为准。</p>' +
      '<p>参考来源核对日期：2026-12-18。每条来源均给出 DOI、官方页面或机构资料链接；如果发现链接失效或内容有误，欢迎在仓库提 Issue 更正。</p>' +
      '</div>' +
      '<div class="method-table-wrap"><table class="method-table">' +
      '<thead><tr><th>项目</th><th>规则或取值</th><th>依据</th></tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr><td><strong>' + escapeHtml(r[0]) + '</strong></td><td>' + escapeHtml(r[1]) + '</td><td>' + refsHtml(r[2]).replace('class="refs"', 'class="refs refs-inline"') + '</td></tr>';
      }).join('') +
      '</tbody></table></div>' +
      '<div class="method-limits"><h3>必须了解的局限</h3><ul class="bullets">' +
      '<li>RER/MER、BCS 换算与克数均为健康猫的估算起点，不代表个体的精确需求；需按体况评分（BCS 5/9）、体重趋势与包装 ME 每 2–4 周校准。</li>' +
      '<li>BCS 必须通过触摸与观察由人评估（或由兽医确认），本工具不能仅凭体重自动推断 BCS；不确定时请先按 5/9 暂估并咨询兽医。</li>' +
      '<li>患病、妊娠、哺乳、术后、幼猫生长异常或正在减重的猫，饮食与热量必须由兽医个体化制定；请勿用本工具替代诊疗。</li>' +
      '<li>品种易感疾病只是群体概率提示，不代表每只猫都会发病；品种资料无法替代基因检测、体检与兽医诊断。</li>' +
      '</ul></div>';
    return html;
  }

  function openMethodDialog() {
    var body = $('#methodBody');
    if (body) body.innerHTML = methodHtml();
    var dlg = $('#methodDialog');
    if (!dlg) return;
    if (dlg.showModal) {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
  }

  function closeMethodDialog() {
    var dlg = $('#methodDialog');
    if (!dlg) return;
    if (dlg.close) {
      if (dlg.open) dlg.close();
    } else {
      dlg.removeAttribute('open');
    }
  }

  /* ============================================================
   * 导航
   * ============================================================ */
  function renderNavs() {
    $('#topNav').innerHTML = TABS.map(function (t) {
      return '<button class="topnav-item" type="button" data-tab="' + t.id + '">' +
        icon(t.icon, 16) + '<span>' + t.label + '</span></button>';
    }).join('');

    $('#bottomNav').innerHTML = TABS.map(function (t) {
      return '<button class="bn-item" type="button" data-tab="' + t.id + '">' +
        '<span class="bn-ic">' + icon(t.icon, 21) + '</span><span>' + t.label + '</span></button>';
    }).join('');
  }

  function switchTab(id, skipHistory) {
    var valid = TABS.some(function (t) { return t.id === id; });
    if (!valid) id = 'search';
    state.view = id;

    $$('.tab-panel').forEach(function (panel) {
      panel.hidden = panel.id !== 'tab-' + id;
    });
    $$('[data-tab]').forEach(function (btn) {
      if (!btn.classList) return;
      if (!btn.classList.contains('topnav-item') && !btn.classList.contains('bn-item')) return;
      var active = btn.dataset.tab === id;
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    if (!skipHistory) {
      try {
        window.history.replaceState(null, '', '#' + id);
      } catch (e) { /* file:// 环境下忽略 */ }
    }

    if (id === 'stages') renderStages();
    if (id === 'breeds') renderBreeds();
    if (id === 'search' && state.searchQuery.trim()) renderSearchResults();

    window.scrollTo(0, 0);
  }

  /* ============================================================
   * 搜索首页
   * ============================================================ */
  function loadRecent() {
    var arr = store.get(STORE_RECENT, []);
    if (!Array.isArray(arr)) return [];
    return arr.filter(function (s) { return typeof s === 'string' && s.trim(); }).slice(0, MAX_RECENT);
  }

  function addRecent(term) {
    term = String(term || '').trim();
    if (!term) return;
    var arr = loadRecent().filter(function (s) { return s !== term; });
    arr.unshift(term);
    state.recent = arr.slice(0, MAX_RECENT);
    store.set(STORE_RECENT, state.recent);
    renderRecent();
  }

  function clearRecent() {
    state.recent = [];
    store.set(STORE_RECENT, []);
    renderRecent();
  }

  function renderRecent() {
    var block = $('#recentBlock');
    if (!state.recent.length) {
      block.hidden = true;
      $('#recentChips').innerHTML = '';
      return;
    }
    block.hidden = false;
    $('#recentChips').innerHTML = state.recent.map(function (t) {
      return '<button class="chip" type="button" data-search="' + escapeHtml(t) + '">' +
        icon('clock', 13) + escapeHtml(t) + '</button>';
    }).join('');
  }

  function renderHotSearches() {
    $('#hotSearches').innerHTML = HOT_SEARCHES.map(function (t) {
      return '<button class="chip" type="button" data-search="' + escapeHtml(t) + '">' + escapeHtml(t) + '</button>';
    }).join('');
  }

  function renderBrowseGrid() {
    var symptomCount = DATA.library.filter(function (e) { return e.kind === 'symptom'; }).length;
    var careCount = DATA.library.length - symptomCount;
    var cards = [
      { tab: 'breeds', icon: 'cat', title: '品种养护库', desc: BREED_LIST.length + ' 个品种：喂养、梳护、健康、性格各自独立成文', extra: '支持按名字/别名/特征搜索' },
      { tab: 'library', icon: 'book', title: '状况处理', desc: symptomCount + ' 条常见状况：先做什么、何时就医', extra: '另含养育方法 ' + careCount + ' 条' },
      { tab: 'shopping', icon: 'bag', title: '选购攻略', desc: (SHOP.guides || []).length + ' 篇：猫粮、猫罐头、猫条、猫零食、猫玩具', extra: '判断标准与避坑' },
      { tab: 'stages', icon: 'paw', title: '成长阶段', desc: '7 个阶段：0–2 月到 10 岁以上，含年龄换算', extra: '多猫档案在此管理' },
      { tab: 'emergency', icon: 'alert', title: '急救与禁忌', desc: DATA.redFlags.length + ' 条红旗信号 · ' + DATA.toxics.length + ' 项禁忌', extra: '急救步骤与联系卡' }
    ];
    $('#browseGrid').innerHTML = cards.map(function (c) {
      return '<button class="card browse-card" type="button" data-tab="' + c.tab + '">' +
        '<span class="browse-icon" aria-hidden="true">' + icon(c.icon, 21) + '</span>' +
        '<span class="browse-title">' + c.title + '</span>' +
        '<span class="browse-desc">' + c.desc + '</span>' +
        '<span class="browse-extra">' + c.extra + ' →</span>' +
      '</button>';
    }).join('');
  }

  function renderActiveCatCard() {
    var box = $('#activeCatCard');
    if (!box) return;
    var p = activeProfile();
    if (!p) { box.hidden = true; return; }
    var stage = stageFor(p.months);
    box.hidden = false;
    box.innerHTML =
      '<div class="active-cat-main">' +
        '<span class="cat-avatar" style="--avi:' + avatarColor(p) + '" aria-hidden="true">' + escapeHtml(avatarText(p.name)) + '</span>' +
        '<div class="active-cat-text">' +
          '<span class="active-cat-label">当前档案</span>' +
          '<strong>' + escapeHtml(p.name) + ' · ' + escapeHtml(formatCatAge(p.months)) + ' · ' + escapeHtml(stage.name) + '</strong>' +
        '</div>' +
      '</div>' +
      '<button class="link-btn" type="button" data-tab="stages">看阶段照护 →</button>';
  }

  function applySearchChip(term) {
    var input = $('#mainSearch');
    input.value = term;
    state.searchQuery = term;
    state.searchFilter = 'all';
    $('#mainSearchClear').hidden = false;
    addRecent(term);
    renderSearchResults();
    window.setTimeout(function () {
      var target = $('#searchResults');
      if (target.hidden) return;
      var top = target.getBoundingClientRect().top + window.pageYOffset - 76;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }, 30);
  }

  function renderSearchFilters(counts) {
    var html = '';
    FILTER_GROUPS.forEach(function (g) {
      var count = g.id === 'all' ? counts.all : (counts[g.id] || 0);
      if (g.id !== 'all' && !count) return;
      var active = state.searchFilter === g.id;
      html += '<button class="chip chip-sm' + (active ? ' is-active' : '') + '" type="button" data-result-filter="' + g.id +
        '" aria-pressed="' + (active ? 'true' : 'false') + '">' + g.label +
        ' <span class="chip-count">' + count + '</span></button>';
    });
    $('#searchFilters').innerHTML = html;
  }

  function renderSearchResults() {
    var q = state.searchQuery.trim();
    var emptyBox = $('#searchEmpty');
    var resultsBox = $('#searchResults');

    if (!q) {
      emptyBox.hidden = false;
      resultsBox.hidden = true;
      renderRecent();
      renderActiveCatCard();
      return;
    }

    var res = searchAll(q);
    var counts = { all: res.total };
    res.items.forEach(function (h) {
      var grp = filterGroupOf(h.entry.type);
      counts[grp] = (counts[grp] || 0) + 1;
    });
    if (state.searchFilter !== 'all' && !counts[state.searchFilter]) state.searchFilter = 'all';
    var filtered = state.searchFilter === 'all'
      ? res.items
      : res.items.filter(function (h) { return filterGroupOf(h.entry.type) === state.searchFilter; });

    emptyBox.hidden = true;
    resultsBox.hidden = false;

    var summary = '';
    if (!res.total) summary = '没有找到与“' + q + '”相关的内容';
    else if (res.fuzzy) summary = '按关键词相似度找到 ' + res.total + ' 条结果（精确匹配为 0，可换个更短的关键词）';
    else summary = '找到 ' + res.total + ' 条与“' + q + '”相关的内容';
    $('#searchSummary').textContent = summary;

    renderSearchFilters(counts);

    if (!res.total) {
      var tryList = ['呕吐', '软便', '应激', '英短', '布偶猫', '猫粮怎么选', '猫条'];
      $('#searchList').innerHTML = '<div class="empty"><strong>换个说法试试</strong>' +
        '试试更短的关键词，比如“呕吐”“英短”“猫条”；或者从下面的常见问题开始：' +
        '<div class="chips empty-chips">' + tryList.map(function (t) {
          return '<button class="chip" type="button" data-search="' + t + '">' + t + '</button>';
        }).join('') + '</div></div>';
      return;
    }

    var html = filtered.map(function (h, idx) {
      var open = idx < 3;
      var e = h.entry;
      if (e.type === 'breed') return breedCardHtml(e.raw, { open: open, terms: res.terms, showLink: true });
      if (e.type === 'symptom' || e.type === 'care') return entryCardHtml(e.raw, { open: open, terms: res.terms });
      if (e.type === 'shop') return shopResultCardHtml(e.raw, { open: open, terms: res.terms });
      if (e.type === 'toxic') return toxicResultCardHtml(e.raw.toxic, open, res.terms);
      if (e.type === 'flag') return flagResultCardHtml(e.raw.flag, open, res.terms);
      if (e.type === 'step') return stepResultCardHtml(e.raw.step, open, res.terms);
      if (e.type === 'stage') return stageResultCardHtml(e.raw, open, res.terms);
      return '';
    }).join('');

    $('#searchList').innerHTML = html || '<div class="empty"><strong>这个类型下没有结果</strong>切换到“全部”看看。</div>';
  }

  /* ---------- 结果卡片模板 ---------- */
  function entryCardHtml(entry, opts) {
    opts = opts || {};
    var cat = categoryOf(entry.cat);
    var terms = opts.terms || [];
    var hl = function (t) { return highlight(t, terms); };
    var isSymptom = entry.kind === 'symptom';

    var pills =
      '<span class="kind-pill ' + (isSymptom ? 'kind-symptom' : 'kind-care') + '">' + (isSymptom ? '状况' : '养育') + '</span>' +
      '<span class="cat-pill">' + icon(cat.icon, 12) + escapeHtml(cat.name) + '</span>' +
      (entry.emergency ? '<span class="urgent-pill">急症</span>' : '');

    var body = '';
    if (entry.summary) body += '<p class="entry-lead">' + hl(entry.summary) + '</p>';
    if (entry.steps && entry.steps.length) {
      body += '<div class="entry-section"><h4>' + (isSymptom ? '现在可以这样做' : '要点') + '</h4><ul class="bullets">' +
        entry.steps.map(function (t) { return '<li>' + hl(t) + '</li>'; }).join('') + '</ul></div>';
    }
    if (entry.vet && entry.vet.length) {
      body += '<div class="entry-section vet-section"><h4>' + icon('alert', 15) + (isSymptom ? '这些情况请就医' : '出现这些情况请就医') + '</h4><ul class="bullets">' +
        entry.vet.map(function (t) { return '<li>' + hl(t) + '</li>'; }).join('') + '</ul></div>';
    }
    if (entry.prevent && entry.prevent.length) {
      body += '<div class="entry-section"><h4>' + (isSymptom ? '预防与长期养护' : '长期养护') + '</h4><ul class="bullets">' +
        entry.prevent.map(function (t) { return '<li>' + hl(t) + '</li>'; }).join('') + '</ul></div>';
    }
    body += refsHtml(entry.refs);

    return '<details class="card entry-card' + (entry.emergency ? ' is-urgent' : '') + '" data-entry-id="' + escapeHtml(entry.id) + '"' + (opts.open ? ' open' : '') + '>' +
      '<summary class="entry-summary">' +
        '<span class="entry-summary-main">' +
          '<span class="entry-pills">' + pills + '</span>' +
          '<span class="entry-title">' + hl(entry.title) + '</span>' +
          '<span class="entry-preview">' + hl(entry.summary || '') + '</span>' +
        '</span>' +
        '<span class="chev" aria-hidden="true">' + icon('chevron', 18) + '</span>' +
      '</summary>' +
      '<div class="entry-body">' + body + '</div>' +
    '</details>';
  }

  function shopResultCardHtml(g, opts) {
    opts = opts || {};
    var terms = opts.terms || [];
    var hl = function (t) { return highlight(t, terms); };

    var pool = [];
    (g.sections || []).forEach(function (s) {
      (s.items || []).forEach(function (it) { pool.push(it); });
    });
    var picked = pool.filter(function (it) { return containsAny(it, terms); }).slice(0, 3);
    if (!picked.length) picked = pool.slice(0, 3);

    var body = '<p class="entry-lead">' + hl(g.verdict) + '</p>' +
      '<ul class="bullets">' + picked.map(function (t) { return '<li>' + hl(t) + '</li>'; }).join('') + '</ul>' +
      '<div class="result-actions"><button class="btn primary small" type="button" data-open-guide="' + g.id + '">' +
        '查看完整「' + escapeHtml(g.name) + '」攻略' + icon('chevron', 14) + '</button></div>' +
      refsHtml(g.refs);

    return '<details class="card entry-card"' + (opts.open ? ' open' : '') + '>' +
      '<summary class="entry-summary">' +
        '<span class="entry-summary-main">' +
          '<span class="entry-pills"><span class="kind-pill kind-shop">购物</span><span class="cat-pill">选购攻略</span></span>' +
          '<span class="entry-title">' + hl(g.name + '怎么选') + '</span>' +
          '<span class="entry-preview">' + hl(g.tagline) + '</span>' +
        '</span>' +
        '<span class="chev" aria-hidden="true">' + icon('chevron', 18) + '</span>' +
      '</summary>' +
      '<div class="entry-body">' + body + '</div>' +
    '</details>';
  }

  function toxicResultCardHtml(t, open, terms) {
    var levelText = LEVEL_TEXT[t.level] || '留意';
    return '<details class="card entry-card toxic-result"' + (open ? ' open' : '') + '>' +
      '<summary class="entry-summary">' +
        '<span class="entry-summary-main">' +
          '<span class="entry-pills"><span class="kind-pill kind-toxic">禁忌</span>' +
            '<span class="level-pill lvl-' + t.level + '">' + levelText + '</span></span>' +
          '<span class="entry-title">' + highlight(t.name, terms) + '</span>' +
        '</span>' +
        '<span class="chev" aria-hidden="true">' + icon('chevron', 18) + '</span>' +
      '</summary>' +
      '<div class="entry-body">' +
        '<p class="entry-lead">' + highlight(t.note, terms) + '</p>' +
        refsHtml(t.refs) +
        '<div class="result-actions"><button class="btn ghost small" type="button" data-tab="emergency">打开急救与禁忌清单</button></div>' +
      '</div>' +
    '</details>';
  }

  function flagResultCardHtml(f, open, terms) {
    return '<details class="card entry-card flag-result is-urgent"' + (open ? ' open' : '') + '>' +
      '<summary class="entry-summary">' +
        '<span class="entry-summary-main">' +
          '<span class="entry-pills"><span class="kind-pill kind-urgent">急救</span><span class="cat-pill">红旗信号</span></span>' +
          '<span class="entry-title">' + highlight(f.title, terms) + '</span>' +
        '</span>' +
        '<span class="chev" aria-hidden="true">' + icon('chevron', 18) + '</span>' +
      '</summary>' +
      '<div class="entry-body">' +
        '<p class="entry-lead">' + highlight(f.desc, terms) + '</p>' +
        refsHtml(f.refs) +
        '<div class="result-actions"><button class="btn ghost small" type="button" data-tab="emergency">打开急救页 · 处理步骤与联系卡</button></div>' +
      '</div>' +
    '</details>';
  }

  function stepResultCardHtml(s, open, terms) {
    return '<details class="card entry-card flag-result"' + (open ? ' open' : '') + '>' +
      '<summary class="entry-summary">' +
        '<span class="entry-summary-main">' +
          '<span class="entry-pills"><span class="kind-pill kind-urgent">急救</span><span class="cat-pill">处理步骤</span></span>' +
          '<span class="entry-title">' + highlight(s.title, terms) + '</span>' +
        '</span>' +
        '<span class="chev" aria-hidden="true">' + icon('chevron', 18) + '</span>' +
      '</summary>' +
      '<div class="entry-body">' +
        '<p class="entry-lead">' + highlight(s.text, terms) + '</p>' +
        refsHtml(s.refs) +
        '<div class="result-actions"><button class="btn ghost small" type="button" data-tab="emergency">打开急救页</button></div>' +
      '</div>' +
    '</details>';
  }

  function stageResultCardHtml(s, open, terms) {
    return '<details class="card entry-card"' + (open ? ' open' : '') + '>' +
      '<summary class="entry-summary">' +
        '<span class="entry-summary-main">' +
          '<span class="entry-pills"><span class="kind-pill kind-stage">阶段</span><span class="cat-pill">' + escapeHtml(s.range) + '</span></span>' +
          '<span class="entry-title">' + highlight(s.name, terms) + '</span>' +
          '<span class="entry-preview">' + highlight(s.tagline, terms) + '</span>' +
        '</span>' +
        '<span class="chev" aria-hidden="true">' + icon('chevron', 18) + '</span>' +
      '</summary>' +
      '<div class="entry-body">' +
        '<p class="entry-lead">' + highlight(s.intro, terms) + '</p>' +
        refsHtml(s.refs) +
        '<div class="result-actions"><button class="btn ghost small" type="button" data-open-stage="' + s.id + '">查看该阶段照护要点与待办' + icon('chevron', 14) + '</button></div>' +
      '</div>' +
    '</details>';
  }

  /* ============================================================
   * 喂养定量与年龄方案（品种 × 年龄）
   * ============================================================ */
  function agePlanById(id) {
    for (var i = 0; i < AGE_PLANS.length; i++) {
      if (AGE_PLANS[i].id === id) return AGE_PLANS[i];
    }
    return null;
  }

  function currentAgePlan() {
    return agePlanById(state.planAge) || agePlanById('adult') || AGE_PLANS[0];
  }

  function normalizePlanWeight(v) {
    if (v === null || v === undefined || v === '') return null;
    var n = Number(v);
    if (!isFinite(n) || n <= 0 || n > 25) return null;
    return Math.round(n * 10) / 10;
  }

  function rerKcal(kg) {
    return 70 * Math.pow(kg, 0.75);
  }

  function roundTo(n, step) {
    return Math.round(n / step) * step;
  }

  function numRange(lo, hi, unit, step) {
    var a = step ? roundTo(lo, step) : Math.round(lo);
    var b = step ? roundTo(hi, step) : Math.round(hi);
    if (a === b) return a + ' ' + unit;
    return a + '–' + b + ' ' + unit;
  }

  function fmtKg(n) {
    return String(Math.round(n * 100) / 100);
  }

  function bcsLevel(score) {
    var list = BCS.levels || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].score === score) return list[i];
    }
    return null;
  }

  function currentBcs() {
    var n = Math.round(Number(state.planBcs));
    if (!isFinite(n) || n < 1 || n > 9) return 5;
    return n;
  }

  function bcsRecommendationText(plan, bcs, weight) {
    if (!plan || plan.milk) return '';
    if (plan.min < 12) {
      return (bcs === 4 || bcs === 5)
        ? '生长期按年龄与体重曲线评估'
        : '生长期 BCS 仅作参考，不套用成猫减重/增重方案';
    }
    if (bcs >= 6) {
      if (weight == null) return '推荐减重方案：请填写当前体重以计算目标体重与热量';
      var excess = (BCS.excessByScore || {})[String(bcs)] || 0;
      var target = weight / (1 + excess);
      var kcal = 0.8 * rerKcal(target);
      return '推荐减重方案：目标体重约 ' + fmtKg(target) + ' kg，减重热量约 ' + Math.round(kcal) + ' kcal/日（0.8 × RER 目标体重）';
    }
    if (bcs <= 3) {
      if (weight == null) return '推荐增重/恢复方案：请填写当前体重以计算热量';
      var f = plan.factor || [1.2, 1.4];
      var lo = rerKcal(weight) * f[0] * 1.1;
      var hi = rerKcal(weight) * f[1] * 1.2;
      return '推荐增重/恢复方案：约 ' + Math.round(lo) + '–' + Math.round(hi) + ' kcal/日（本工具按标准热量 × 1.1–1.2 估算，需先由兽医排查病因）';
    }
    return '推荐维持方案：按当前年龄系数喂量，每 2–4 周复评';
  }

  function computeFeedingPlan(breed, plan, weightKg) {
    var dry = FEED.dryKcalPerKg || [3600, 4200];
    var wet = FEED.wetKcalPer100g || [80, 100];
    var water = FEED.waterMlPerKg || [50, 60];
    var treatRatio = typeof FEED.treatRatio === 'number' ? FEED.treatRatio : 0.1;
    var bcs = currentBcs();
    var lv = bcsLevel(bcs);
    var bcsTag = 'BCS ' + bcs + '/9' + (lv ? ' ' + lv.label : '');

    if (plan.milk) {
      return {
        milk: true,
        showBcs: false,
        modeClass: 'info',
        modeLabel: '奶猫期方案',
        targetWeight: null,
        advice: '奶猫期不做 BCS 体况评分推荐；4 月龄后可在体检时请兽医评估 BCS 与肌肉状况。',
        basisLabel: '奶猫期 · 按频次与温度管理',
        tiles: [
          { label: '喂养方式', value: '母乳 / 幼猫奶粉', sub: '不喂牛奶；冲调约 38℃' },
          { label: '喂奶频次', value: plan.meals, sub: '现配现喂，剩奶不留到下一顿' },
          { label: '离乳安排', value: '4 周龄起', sub: '羊奶泡软幼猫奶糕，约 8 周龄完成' },
          { label: '饮水', value: '离乳后供给', sub: '奶液含大部分水分；4 周后放浅水碗' },
          { label: '环境温度', value: '第一周 29–32℃', sub: '每周降 2–3℃，留出可爬开的凉区' },
          { label: '禁忌', value: '牛奶 / 人类食物', sub: '不喂生肉生蛋，不自行喂药' }
        ],
        formula: '奶猫期不按干粮热量表定量：以母乳或幼猫专用奶粉为主，按体重与奶粉说明冲调；4 周龄起离乳后，再按幼猫粮热量计算。',
        note: '',
        standards: '离乳后选幼猫粮或全阶段粮（干物质粗蛋白 ' + ((FEED.proteinDm || {}).growth || '≥30%') + '）；3 月龄前不喂零食。'
      };
    }

    var exact = weightKg != null;
    var wLo, wHi;
    if (exact) {
      wLo = wHi = weightKg;
    } else {
      wLo = breed.weightKg[0];
      wHi = breed.weightKg[1];
    }
    var isGrowth = plan.min < 12;
    var bcsMode = 'maintain';
    if (!isGrowth) {
      if (bcs >= 6) bcsMode = 'loss';
      else if (bcs <= 3) bcsMode = 'gain';
    }
    var f = plan.factor || [1.2, 1.4];

    // 生长期未填体重，或成猫 BCS 偏离理想但未填体重：不能用成年体重区间代替
    if (!exact && (isGrowth || bcsMode !== 'maintain')) {
      var needNote;
      if (isGrowth) {
        needNote = '当前选择的是生长期（' + plan.label + '）。幼猫/少年的体重与成年差异很大，请在上方「当前体重」填入现在的体重（kg），即可生成对应的 kcal、干粮/湿粮克数与零食上限。'
          + ((bcs !== 4 && bcs !== 5) ? ' 生长期 BCS 仅作参考，不套用成猫减重/增重方案。' : '');
      } else if (bcsMode === 'loss') {
        needNote = '当前 ' + bcsTag + '，需要按目标体重计算减重热量：请在上方「当前体重」填入现在的体重（kg），系统会自动给出目标体重、减重热量与喂量。';
      } else {
        needNote = '当前 ' + bcsTag + '，需要按当前体重计算增重热量：请在上方「当前体重」填入现在的体重（kg），系统会自动给出增重热量与喂量。';
      }
      return {
        needWeight: true,
        bcsScore: bcs,
        bcsLabel: bcsTag,
        showBcs: true,
        modeClass: bcsMode === 'loss' ? 'loss' : (bcsMode === 'gain' ? 'gain' : 'ideal'),
        modeLabel: bcsMode === 'loss' ? '减重 · 待填体重' : (bcsMode === 'gain' ? '增重 · 待填体重' : (isGrowth ? '生长期方案' : '维持方案')),
        targetWeight: null,
        advice: needNote,
        basisLabel: '请先填写当前体重',
        tiles: [
          { label: '每日热量', value: '填体重后计算', sub: isGrowth ? '生长期不能按成年体重外推' : 'BCS ' + bcs + '/9 需按实际体重计算' },
          { label: '干粮（单喂）', value: '—', sub: '需先知道当前体重（kg）' },
          { label: '湿粮（单喂）', value: '—', sub: '需先知道当前体重（kg）' },
          { label: '总饮水', value: water[0] + '–' + water[1] + ' ml/kg·日', sub: '含食物水分' },
          { label: '每日餐次', value: plan.meals, sub: '按每日热量均分' },
          { label: '零食上限', value: '—', sub: '需先知道当前体重（kg）' }
        ],
        formula: 'RER = 70 × 体重(kg)^0.75；MER = RER × 年龄系数（本档：' + plan.factorLabel + '）。'
          + (bcsMode === 'loss' ? '减重期按 0.8 × RER(目标体重) 估算（AAHA 2021）。' : ''),
        note: needNote,
        standards: ''
      };
    }

    var kcalLo, kcalHi, factorNote, advice, modeClass = 'ideal', modeLabel = '推荐维持方案';
    var targetWeight = null, formulaExtra = '';

    if (bcsMode === 'loss') {
      var excess = (BCS.excessByScore || {})[String(bcs)] || 0;
      targetWeight = weightKg / (1 + excess);
      var kcalLoss = 0.8 * rerKcal(targetWeight);
      kcalLo = kcalHi = kcalLoss;
      wLo = wHi = weightKg; // 饮水按当前体重
      factorNote = '减重 0.8 × RER(目标 ' + fmtKg(targetWeight) + ' kg)';
      modeClass = 'loss';
      modeLabel = '推荐减重方案';
      if (bcs >= 8) {
        advice = 'BCS ' + bcs + '/9（' + (lv ? lv.label : '') + '）：按 AAHA 2021 估算超出理想体重约 ' + Math.round(excess * 100) + '%，目标体重约 ' + fmtKg(targetWeight) + ' kg。肥胖猫请勿自行断食或快速节食（可能诱发脂肪肝），建议尽快在兽医指导下使用减重处方粮，并筛查糖尿病、关节与心脏问题；AAHA 建议猫每周减重不超过体重的 1%–2%，本工具保守按每周 ≤1% 提示。';
      } else {
        advice = 'BCS ' + bcs + '/9（' + (lv ? lv.label : '') + '）：按 AAHA 2021 估算超出理想体重约 ' + Math.round(excess * 100) + '%，目标体重约 ' + fmtKg(targetWeight) + ' kg。按 0.8 × RER(目标体重) 作为减重起始热量，少量多餐、减少零食与自由采食；不建议只把维持粮减半（易缺乏维生素与矿物质），优先兽医推荐的减重配方；每周固定称重，AAHA 建议猫每周减重不超过体重的 1%–2%，本工具保守按每周 ≤1% 提示，具体以兽医方案为准。';
      }
      formulaExtra = '目标体重 = 当前体重 ÷ (1 + 超出比例)，BCS 6/7/8/9 分别按超出理想体重 10%/20%/30%/40% 计（AAHA 2021 Table 2）；减重热量按 0.8 × RER(目标体重) 估算，需兽医复核。AAHA 建议猫每周减重不超过体重的 1%–2%。';
    } else if (bcsMode === 'gain') {
      kcalLo = rerKcal(wLo) * f[0] * 1.1;
      kcalHi = rerKcal(wHi) * f[1] * 1.2;
      factorNote = 'RER × ' + (f[0] === f[1] ? String(f[0]) : f[0] + '–' + f[1]) + ' × 1.1–1.2（增重）';
      modeClass = 'gain';
      modeLabel = '推荐增重方案';
      if (bcs <= 2) {
        advice = 'BCS ' + bcs + '/9（' + (lv ? lv.label : '') + '）：明显偏瘦，建议尽快就医排查寄生虫、牙齿疼痛、甲亢、慢性肾病、糖尿病与消化道疾病，不要自行在家猛加食；确诊无病后按标准热量上浮 10–20% 少量多餐，每周称重。';
      } else {
        advice = 'BCS 3/9（偏瘦）：先排查换粮、寄生虫、应激或潜在疾病；无明确病因时可在标准热量上增加约 10–20%，少量多餐，每周称重，目标回到 BCS 4–5。';
      }
      formulaExtra = '增重/恢复期热量 = 标准维持热量 × 1.1–1.2，属本工具的保守估算（并非 AAHA 生命阶段系数）；必须先由兽医排查消瘦原因并确认方案，目标体重由兽医结合体况与肌肉状况评估。';
    } else {
      kcalLo = rerKcal(wLo) * f[0];
      kcalHi = rerKcal(wHi) * f[1];
      factorNote = 'RER × ' + (f[0] === f[1] ? String(f[0]) : f[0] + '–' + f[1]);
      if (isGrowth) {
        modeClass = 'ideal';
        modeLabel = '生长期方案';
        advice = (bcs === 4 || bcs === 5)
          ? '生长期体况参考：BCS ' + bcs + '/9 在理想范围；热量继续按年龄系数与当前体重计算，每周称重并参考生长曲线。'
          : '当前为生长期（' + plan.label + '），BCS ' + bcs + '/9 仅作参考，不套用成猫减重/增重方案；如明显偏胖或偏瘦，请由兽医结合生长曲线与肌肉状况评估。';
      } else {
        modeLabel = '推荐维持方案';
        advice = 'BCS ' + bcs + '/9（' + (lv ? lv.label : '') + '）：体况理想，按当前年龄系数维持喂量；每 2–4 周复评体重与 BCS，若腰围变圆或体重上升，回选 BCS 6 重新计算。';
      }
    }

    var dryLo = kcalLo / (dry[1] / 1000);
    var dryHi = kcalHi / (dry[0] / 1000);
    var wetLo = kcalLo / (wet[1] / 100);
    var wetHi = kcalHi / (wet[0] / 100);
    var waterLo = wLo * water[0];
    var waterHi = wHi * water[1];
    var treatLo = kcalLo * treatRatio;
    var treatHi = kcalHi * treatRatio;
    var subKcal = bcsMode === 'loss'
      ? '0.8 × RER(目标 ' + fmtKg(targetWeight) + ' kg)'
      : factorNote + '；RER ' + Math.round(rerKcal(wLo)) + (exact ? '' : '–' + Math.round(rerKcal(wHi))) + ' kcal';

    var basisLabel = exact
      ? '按当前体重 ' + fmtKg(weightKg) + ' kg 计算 · ' + bcsTag
      : '按品种成年体重 ' + fmtKg(wLo) + '–' + fmtKg(wHi) + ' kg 估算 · ' + bcsTag;
    if (exact) {
      if (bcsMode === 'loss') basisLabel += ' · 减重';
      else if (bcsMode === 'gain') basisLabel += ' · 增重';
    }

    var tiles = [
      {
        label: '每日热量（MER）',
        value: numRange(kcalLo, kcalHi, 'kcal/日', 1),
        sub: subKcal
      },
      {
        label: '干粮（单喂）',
        value: numRange(dryLo, dryHi, 'g/日', 1),
        sub: '按干粮 ' + dry[0] + '–' + dry[1] + ' kcal/kg'
      },
      {
        label: '湿粮（单喂）',
        value: numRange(wetLo, wetHi, 'g/日', 5),
        sub: '按湿粮 ' + wet[0] + '–' + wet[1] + ' kcal/100g'
      },
      {
        label: '总饮水',
        value: numRange(waterLo, waterHi, 'ml/日', 5),
        sub: water[0] + '–' + water[1] + ' ml/kg·日，含食物水分（Merck 参考 44–66 ml/kg）' + (bcsMode === 'loss' ? '；按当前体重' : '')
      },
      {
        label: '每日餐次',
        value: plan.meals,
        sub: bcsMode === 'loss' ? '定时定量，可拆成 3–4 小餐' : '按每日热量均分'
      },
      {
        label: '零食上限',
        value: numRange(treatLo, treatHi, 'kcal/日', 1),
        sub: '≤每日热量 ' + Math.round(treatRatio * 100) + '%，约 ' + numRange(treatLo / 4, treatHi / 4, 'g', 1) + ' 干粮'
      }
    ];

    return {
      bcsScore: bcs,
      bcsLabel: bcsTag,
      bcsMode: bcsMode,
      modeClass: modeClass,
      modeLabel: modeLabel,
      targetWeight: targetWeight,
      advice: advice,
      basisLabel: basisLabel,
      tiles: tiles,
      formula: 'RER = 70 × 体重(kg)^0.75；MER = RER × 年龄系数（本档：' + plan.factorLabel + '）。' + formulaExtra
        + ' 干粮按 ' + dry[0] + '–' + dry[1] + ' kcal/kg、湿粮按 ' + wet[0] + '–' + wet[1] + ' kcal/100g 估算；实际喂量请用包装标示代谢能（ME）换算：每日克数 = 每日热量 ÷ 每克热量；混喂按比例折算；饮水为总需水量（含食物水分）。',
      note: '',
      standards: '营养底线（干物质基础）：幼猫粗蛋白 ' + ((FEED.proteinDm || {}).growth || '≥30%') + '、成猫 ' + ((FEED.proteinDm || {}).adult || '≥26%') + '；粗脂肪 ' + (FEED.fatDm || '≥9%') + '；牛磺酸 ' + (FEED.taurineDm || '干粮 ≥0.10%，罐头 ≥0.20%') + '。'
        + (bcsMode === 'loss' ? ' 减重期建议使用兽医推荐的减重处方粮/配方，保证蛋白与微量营养素。' : '')
    };
  }

  function mergeRefs() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) {
      var arr = arguments[i] || [];
      for (var j = 0; j < arr.length; j++) {
        if (out.indexOf(arr[j]) === -1) out.push(arr[j]);
      }
    }
    return out;
  }

  function feedingPlanHtml(breed, terms) {
    var plan = currentAgePlan();
    if (!plan) return '';
    var calc = computeFeedingPlan(breed, plan, state.planWeight);
    var hl = function (t) { return highlight(t, terms || []); };

    var tiles = calc.tiles.map(function (t) {
      return '<div class="feed-tile"><span class="feed-tile-label">' + escapeHtml(t.label) + '</span>' +
        '<strong class="feed-tile-value">' + escapeHtml(t.value) + '</strong>' +
        '<span class="feed-tile-sub">' + escapeHtml(t.sub) + '</span></div>';
    }).join('');

    var adviceHtml = '';
    if (calc.advice) {
      adviceHtml = '<div class="bcs-advice mode-' + escapeHtml(calc.modeClass || 'ideal') + '">' +
        '<div class="bcs-advice-head">' +
          '<span class="bcs-badge">' + escapeHtml(calc.modeLabel || '') + '</span>' +
          (calc.showBcs !== false && calc.bcsLabel ? '<span class="bcs-advice-score">' + escapeHtml(calc.bcsLabel) + '</span>' : '') +
          (calc.targetWeight ? '<span class="bcs-advice-target">目标体重约 ' + fmtKg(calc.targetWeight) + ' kg</span>' : '') +
        '</div>' +
        '<p>' + escapeHtml(calc.advice) + '</p>' +
      '</div>';
    }

    var html = '<section class="feed-plan mode-' + escapeHtml(calc.modeClass || 'ideal') + '" data-feed-plan="' + escapeHtml(breed.id) + '" data-plan-age="' + escapeHtml(plan.id) + '" data-plan-bcs="' + escapeHtml(calc.bcsScore || currentBcs()) + '">' +
      '<div class="feed-plan-head">' +
        '<span class="plan-badge">' + icon('sparkles', 14) + '按年龄生成 · ' + escapeHtml(plan.label) + '</span>' +
        '<span class="plan-basis">' + escapeHtml(calc.basisLabel) + '</span>' +
      '</div>' +
      adviceHtml +
      (plan.intro ? '<p class="age-intro">' + hl(plan.intro) + '</p>' : '') +
      '<div class="feed-grid">' + tiles + '</div>' +
      (calc.note ? '<p class="feed-note">' + escapeHtml(calc.note) + '</p>' : '') +
      '<p class="feed-formula">' + escapeHtml(calc.formula) + '</p>' +
      (calc.standards ? '<p class="feed-standards">' + escapeHtml(calc.standards) + '</p>' : '') +
      '<div class="age-focus">' +
        '<h4>' + icon('paw', 15) + '这个年龄的养育重点</h4>' +
        '<ul class="bullets">' + (plan.focus || []).map(function (t) { return '<li>' + hl(t) + '</li>'; }).join('') + '</ul>' +
      '</div>' +
      refsHtml(mergeRefs(FEED.refs, plan.refs, plan.milk ? [] : (BCS.refs || []))) +
    '</section>';
    return html;
  }

  function renderPlanControls() {
    var plan = currentAgePlan();
    if (!AGE_PLANS.length) return;
    var chips = AGE_PLANS.map(function (p) {
      var active = plan && p.id === plan.id;
      return '<button class="chip age-plan-chip' + (active ? ' is-active' : '') + '" type="button" data-breed-age="' + escapeHtml(p.id) +
        '" aria-pressed="' + (active ? 'true' : 'false') + '">' + escapeHtml(p.label) + '</button>';
    }).join('');
    ['homeAgeChips', 'breedAgeChips'].forEach(function (id) {
      var el = $('#' + id);
      if (el) el.innerHTML = chips;
    });
    ['homePlanWeight', 'breedPlanWeight'].forEach(function (id) {
      var el = $('#' + id);
      if (el && document.activeElement !== el) el.value = state.planWeight == null ? '' : String(state.planWeight);
    });

    var bcs = currentBcs();
    var lv = bcsLevel(bcs);
    var bcsBtns = (BCS.levels || []).map(function (item) {
      var active = item.score === bcs;
      return '<button class="bcs-btn zone-' + escapeHtml(item.zone) + (active ? ' is-active' : '') + '" type="button" data-bcs="' + item.score +
        '" aria-pressed="' + (active ? 'true' : 'false') + '" aria-label="BCS ' + item.score + ' 分：' + escapeHtml(item.label) + '">' +
        '<span class="bcs-num">' + item.score + '</span></button>';
    }).join('');
    ['homeBcsScale', 'breedBcsScale'].forEach(function (id) {
      var el = $('#' + id);
      if (el) el.innerHTML = bcsBtns;
    });
    var rec = plan ? bcsRecommendationText(plan, bcs, state.planWeight) : '';
    var hint = lv ? ('BCS ' + bcs + '/9 · ' + lv.label + '：' + lv.desc + (rec ? ' → ' + rec + '。' : '')) : '';
    ['homeBcsHint', 'breedBcsHint'].forEach(function (id) {
      var el = $('#' + id);
      if (el) {
        el.textContent = hint;
        el.className = 'bcs-hint zone-' + (lv ? lv.zone : 'ideal');
      }
    });

    if (plan) {
      var txt = '当前方案：' + plan.label + ' · ' + plan.factorLabel + ' · 每日 ' + plan.meals;
      if (state.planWeight != null) txt += ' · 当前体重 ' + state.planWeight + ' kg';
      else if (plan.min < 12) txt += ' · 生长期请填当前体重以生成精确克数';
      else txt += ' · 未填体重时按品种成年体重区间估算';
      if (!plan.milk) {
        txt += ' · BCS ' + bcs + '/9' + (lv ? ' ' + lv.label : '');
        if (plan.min < 12) {
          if (bcs !== 4 && bcs !== 5) txt += '（生长期仅参考）';
        } else if (bcs >= 6) {
          if (state.planWeight != null) {
            var ex = (BCS.excessByScore || {})[String(bcs)] || 0;
            var tw = state.planWeight / (1 + ex);
            txt += ' → 推荐减重方案（目标体重约 ' + fmtKg(tw) + ' kg）';
          } else {
            txt += ' → 推荐减重方案（请填体重）';
          }
        } else if (bcs <= 3) {
          txt += ' → 推荐增重方案' + (state.planWeight != null ? '' : '（请填体重）');
        } else {
          txt += ' → 推荐维持方案';
        }
      }
      ['homePlanSummary', 'breedPlanSummary'].forEach(function (id) {
        var el = $('#' + id);
        if (el) el.textContent = txt;
      });
    }
  }

  function refreshPlanOutputs() {
    if (state.view === 'breeds') renderBreeds();
    else if (state.view === 'search' && state.searchQuery.trim()) renderSearchResults();
  }

  function setPlanAge(id) {
    if (!agePlanById(id)) return;
    state.planAge = id;
    store.set(STORE_PLAN_AGE, id);
    renderPlanControls();
    refreshPlanOutputs();
  }

  function setPlanBcs(score) {
    var n = Math.round(Number(score));
    if (!isFinite(n) || n < 1 || n > 9) return;
    state.planBcs = n;
    store.set(STORE_PLAN_BCS, n);
    renderPlanControls();
    refreshPlanOutputs();
  }

  function onPlanWeightInput(e) {
    var raw = e.target.value.trim();
    var v = parseFloat(raw.replace(',', '.'));
    state.planWeight = (raw !== '' && isFinite(v) && v > 0 && v <= 25) ? Math.round(v * 10) / 10 : null;
    store.set(STORE_PLAN_WEIGHT, state.planWeight);
    ['homePlanWeight', 'breedPlanWeight'].forEach(function (id) {
      var el = $('#' + id);
      if (el && el !== e.target) el.value = state.planWeight == null ? '' : String(state.planWeight);
    });
    renderPlanControls();
    refreshPlanOutputs();
  }

  function initPlanState() {
    var storedAge = store.get(STORE_PLAN_AGE, 'adult');
    state.planAge = agePlanById(storedAge) ? storedAge : 'adult';
    if (!agePlanById(state.planAge)) state.planAge = AGE_PLANS.length ? AGE_PLANS[0].id : 'adult';
    state.planWeight = normalizePlanWeight(store.get(STORE_PLAN_WEIGHT, null));
    var storedBcs = Math.round(Number(store.get(STORE_PLAN_BCS, 5)));
    state.planBcs = (isFinite(storedBcs) && storedBcs >= 1 && storedBcs <= 9) ? storedBcs : 5;
  }

  function breedCardHtml(b, opts) {
    opts = opts || {};
    var terms = opts.terms || [];
    var hl = function (t) { return highlight(t, terms); };
    var sections = b.sections || [];

    var pills =
      '<span class="kind-pill kind-breed">品种</span>' +
      '<span class="cat-pill">' + icon('cat', 12) + escapeHtml(b.coat) + '</span>' +
      '<span class="cat-pill">' + escapeHtml(b.size) + '</span>' +
      (b.origin ? '<span class="cat-pill">' + escapeHtml(b.origin) + '</span>' : '');

    var facts = [
      { k: '英文名', v: b.en },
      { k: '平均寿命', v: b.lifespan },
      { k: '体重范围', v: b.weight },
      { k: '被毛 / 体型', v: b.coat + ' · ' + b.size },
      { k: '性格关键词', v: (b.temperament || []).join('、') }
    ].filter(function (f) { return f.v; });

    var body = '<p class="entry-lead">' + hl(b.summary) + '</p>' +
      feedingPlanHtml(b, terms) +
      '<dl class="breed-facts">' + facts.map(function (f) {
        return '<div><dt>' + f.k + '</dt><dd>' + hl(f.v) + '</dd></div>';
      }).join('') + '</dl>';

    body += sections.map(function (sec) {
      return '<section class="entry-section breed-section" data-breed-section="' + escapeHtml(sec.key || '') + '">' +
        '<h4>' + icon(sec.icon || BREED_SECTION_ICON[sec.key] || 'paw', 15) + escapeHtml(sec.title) + '</h4>' +
        '<ul class="bullets">' + (sec.items || []).map(function (t) { return '<li>' + hl(t) + '</li>'; }).join('') + '</ul>' +
      '</section>';
    }).join('');

    if (b.watch && b.watch.length) {
      body += '<div class="entry-section breed-watch"><h4>' + icon('alert', 15) + '这些情况要留意</h4>' +
        '<ul class="bullets">' + b.watch.map(function (t) { return '<li>' + hl(t) + '</li>'; }).join('') + '</ul></div>';
    }

    body += refsHtml(b.refs);

    if (opts.showLink) {
      body += '<div class="result-actions"><button class="btn ghost small" type="button" data-open-breed="' + escapeHtml(b.id) + '">' +
        '在品种养护库中查看「' + escapeHtml(b.name) + '」' + icon('chevron', 14) + '</button></div>';
    }

    return '<details class="card entry-card breed-card" data-breed-id="' + escapeHtml(b.id) + '"' + (opts.open ? ' open' : '') + '>' +
      '<summary class="entry-summary">' +
        '<span class="entry-summary-main">' +
          '<span class="entry-pills">' + pills + '</span>' +
          '<span class="entry-title">' + hl(b.name) + ' <span class="breed-en">' + hl(b.en || '') + '</span></span>' +
          '<span class="entry-preview">' + hl(b.summary || '') + '</span>' +
        '</span>' +
        '<span class="chev" aria-hidden="true">' + icon('chevron', 18) + '</span>' +
      '</summary>' +
      '<div class="entry-body">' + body + '</div>' +
    '</details>';
  }

  /* ============================================================
   * 品种养护库
   * ============================================================ */
  var BREED_HAY = {};
  function breedHaystack(b) {
    if (BREED_HAY[b.id]) return BREED_HAY[b.id];
    var parts = [b.name, b.en, b.origin, b.lifespan, b.weight, b.coat, b.size, b.summary]
      .concat(b.aliases || [], b.temperament || [], b.watch || []);
    (b.sections || []).forEach(function (sec) { parts = parts.concat(sec.title, sec.items || []); });
    BREED_HAY[b.id] = parts.join(' ').toLowerCase();
    return BREED_HAY[b.id];
  }

  function breedTerms(q) {
    var norm = normalizeQuery(q);
    return norm.split(/[\s,，、]+/).filter(Boolean);
  }

  function breedMatches(b, terms) {
    if (!terms.length) return true;
    var hay = breedHaystack(b);
    return terms.every(function (t) { return hay.indexOf(t) !== -1; });
  }

  function renderBreedFilters() {
    var coats = [{ id: 'all', label: '全部' }].concat((BREEDS.coatTypes || []).map(function (c) { return { id: c, label: c }; }));
    var sizes = [{ id: 'all', label: '全部' }].concat((BREEDS.sizeTypes || []).map(function (s) { return { id: s, label: s }; }));
    $('#breedCoats').innerHTML = coats.map(function (c) {
      var active = state.breedCoat === c.id;
      return '<button class="chip chip-sm' + (active ? ' is-active' : '') + '" type="button" data-breed-coat="' + escapeHtml(c.id) +
        '" aria-pressed="' + (active ? 'true' : 'false') + '">' + escapeHtml(c.label) + '</button>';
    }).join('');
    $('#breedSizes').innerHTML = sizes.map(function (s) {
      var active = state.breedSize === s.id;
      return '<button class="chip chip-sm' + (active ? ' is-active' : '') + '" type="button" data-breed-size="' + escapeHtml(s.id) +
        '" aria-pressed="' + (active ? 'true' : 'false') + '">' + escapeHtml(s.label) + '</button>';
    }).join('');
  }

  function renderBreeds() {
    if (!$('#breedList')) return;
    renderBreedFilters();
    var terms = breedTerms(state.breedQuery);
    var list = BREED_LIST.filter(function (b) {
      if (state.breedCoat !== 'all' && b.coat !== state.breedCoat) return false;
      if (state.breedSize !== 'all' && b.size !== state.breedSize) return false;
      return breedMatches(b, terms);
    });

    var countText = '共 ' + list.length + ' / ' + BREED_LIST.length + ' 个品种';
    if (state.breedQuery.trim()) countText += ' · 关键词“' + state.breedQuery.trim() + '”';
    $('#breedCount').textContent = countText;

    if (!list.length) {
      $('#breedList').innerHTML = '<div class="empty"><strong>没有符合条件的品种</strong>' +
        '试试更短的关键词（如“英短”“长毛”“安静”），或把被毛/体型筛选切回“全部”。</div>';
      return;
    }

    var pristine = !state.breedQuery.trim() && state.breedCoat === 'all' && state.breedSize === 'all';
    $('#breedList').innerHTML = list.map(function (b, idx) {
      return breedCardHtml(b, { open: pristine && idx === 0, terms: terms });
    }).join('');
  }

  function openBreed(id) {
    if (!BREED_MAP[id]) return;
    state.breedQuery = '';
    state.breedCoat = 'all';
    state.breedSize = 'all';
    var input = $('#breedSearch');
    if (input) input.value = '';
    var clearBtn = $('#breedSearchClear');
    if (clearBtn) clearBtn.hidden = true;
    if (state.view !== 'breeds') switchTab('breeds');
    else renderBreeds();
    window.setTimeout(function () {
      var card = $('.breed-card[data-breed-id="' + id + '"]');
      if (!card) return;
      card.open = true;
      var top = card.getBoundingClientRect().top + window.pageYOffset - 84;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      card.classList.add('flash');
      window.setTimeout(function () { card.classList.remove('flash'); }, 1400);
    }, 60);
  }

  /* ============================================================
   * 状况（知识库）
   * ============================================================ */
  function renderLibCats() {
    var all = [{ id: 'all', name: '全部', icon: 'book' }].concat(DATA.categories);
    $('#libCats').innerHTML = all.map(function (c) {
      var active = state.libCat === c.id;
      return '<button class="chip' + (active ? ' is-active' : '') + '" type="button" data-lib-cat="' + c.id +
        '" aria-pressed="' + (active ? 'true' : 'false') + '">' + icon(c.icon || 'book', 14) + escapeHtml(c.name) + '</button>';
    }).join('');
  }

  function renderLibKinds() {
    var kinds = [{ id: 'all', name: '全部' }, { id: 'symptom', name: '状况处理' }, { id: 'care', name: '养育方法' }];
    $('#libKinds').innerHTML = kinds.map(function (k) {
      var active = state.libKind === k.id;
      return '<button class="chip chip-sm' + (active ? ' is-active' : '') + '" type="button" data-lib-kind="' + k.id +
        '" aria-pressed="' + (active ? 'true' : 'false') + '">' + k.name + '</button>';
    }).join('');
  }

  function renderLibrary() {
    var list = DATA.library.filter(function (e) {
      if (state.libCat !== 'all' && e.cat !== state.libCat) return false;
      if (state.libKind !== 'all' && e.kind !== state.libKind) return false;
      return true;
    });
    $('#libCount').textContent = '共 ' + list.length + ' 条 · 每条附参考来源';
    if (!list.length) {
      $('#libList').innerHTML = '<div class="empty"><strong>这个筛选下暂时没有内容</strong>换一个分类或类型看看。</div>';
      return;
    }
    $('#libList').innerHTML = list.map(function (e) { return entryCardHtml(e, { open: false }); }).join('');
  }

  /* ============================================================
   * 购物攻略
   * ============================================================ */
  function renderPrinciples() {
    var box = $('#shoppingPrinciples');
    var p = SHOP.principles;
    if (!p) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML =
      '<div class="principles-head">' +
        '<span class="eyebrow">HOW TO CHOOSE</span>' +
        '<h2>' + escapeHtml(p.title) + '</h2>' +
        '<p class="muted">' + escapeHtml(p.subtitle) + '</p>' +
      '</div>' +
      '<ol class="principles-list">' + (p.items || []).map(function (it, i) {
        return '<li><span class="principle-num">' + (i + 1) + '</span>' +
          '<div><strong>' + escapeHtml(it.title) + '</strong><p>' + escapeHtml(it.text) + '</p></div></li>';
      }).join('') + '</ol>' +
      refsHtml(p.refs);
  }

  function renderShopNav() {
    $('#shopCats').innerHTML = (SHOP.categories || []).map(function (c) {
      return '<button class="chip" type="button" data-open-guide="' + c.id + '">' + icon(c.icon, 15) + escapeHtml(c.name) + '</button>';
    }).join('');
  }

  function shopGuideHtml(g, open) {
    var body = '';
    body += '<div class="verdict-box"><span class="verdict-label">一句话结论</span><p>' + escapeHtml(g.verdict) + '</p></div>';
    body += '<div class="shop-sections">' + (g.sections || []).map(function (sec) {
      return '<section class="shop-section"><h4>' + escapeHtml(sec.title) + '</h4><ul class="bullets">' +
        (sec.items || []).map(function (t) { return '<li>' + escapeHtml(t) + '</li>'; }).join('') + '</ul></section>';
    }).join('') + '</div>';
    body += '<div class="checklist-box"><h4>' + icon('check', 16) + '下单前快检清单</h4><ul class="quick-checks">' +
      (g.checklist || []).map(function (t) {
        return '<li><span class="quick-dot" aria-hidden="true"></span><span>' + escapeHtml(t) + '</span></li>';
      }).join('') + '</ul></div>';
    body += '<div class="pitfall-box"><h4>' + icon('alert', 16) + '常见宣传话术与避坑</h4><ul class="bullets">' +
      (g.pitfalls || []).map(function (t) { return '<li>' + escapeHtml(t) + '</li>'; }).join('') + '</ul></div>';
    body += refsHtml(g.refs);

    return '<details class="card shop-card" data-guide-id="' + g.id + '"' + (open ? ' open' : '') + '>' +
      '<summary class="shop-summary">' +
        '<span class="shop-icon" aria-hidden="true">' + icon(g.icon, 22) + '</span>' +
        '<span class="shop-head"><span class="shop-title">' + escapeHtml(g.name) + '</span>' +
          '<span class="shop-tagline">' + escapeHtml(g.tagline) + '</span></span>' +
        '<span class="chev" aria-hidden="true">' + icon('chevron', 20) + '</span>' +
      '</summary>' +
      '<div class="shop-body">' + body + '</div>' +
    '</details>';
  }

  function renderShopping() {
    renderPrinciples();
    renderShopNav();
    $('#shopList').innerHTML = (SHOP.guides || []).map(function (g) { return shopGuideHtml(g, false); }).join('');
  }

  function openGuide(id) {
    if (!GUIDE_MAP[id]) return;
    if (state.view !== 'shopping') switchTab('shopping');
    var card = $('.shop-card[data-guide-id="' + id + '"]');
    if (!card) { renderShopping(); card = $('.shop-card[data-guide-id="' + id + '"]'); }
    card.open = true;
    window.setTimeout(function () {
      var top = card.getBoundingClientRect().top + window.pageYOffset - 84;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      card.classList.add('flash');
      window.setTimeout(function () { card.classList.remove('flash'); }, 1400);
    }, 40);
  }

  function openStage(id) {
    if (!stageById(id)) return;
    state.openStages[id] = true;
    if (state.view !== 'stages') switchTab('stages');
    else renderStages();
    window.setTimeout(function () {
      var card = $('.stage-card[data-stage-id="' + id + '"]');
      if (!card) return;
      var top = card.getBoundingClientRect().top + window.pageYOffset - 84;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      card.classList.add('flash');
      window.setTimeout(function () { card.classList.remove('flash'); }, 1400);
    }, 60);
  }

  /* ============================================================
   * 阶段与年龄
   * ============================================================ */
  function renderAgeChips() {
    $('#ageChips').innerHTML = AGE_CHIPS.map(function (c) {
      return '<button class="chip" type="button" data-months="' + c.m + '" aria-pressed="false">' + c.label + '</button>';
    }).join('');
  }

  function updateAgeChips() {
    $$('#ageChips .chip').forEach(function (btn) {
      var active = Number(btn.dataset.months) === state.months;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function syncAgeUI(months, source) {
    months = clampAge(months);
    state.months = months;

    var active = activeProfile();
    if (active) active.months = months;
    saveProfiles();

    var yearsInput = $('#ageYears');
    var monthsInput = $('#ageMonths');
    var range = $('#ageRange');

    if (source !== yearsInput) yearsInput.value = Math.floor(months / 12);
    if (source !== monthsInput) monthsInput.value = months % 12;
    range.value = months;
    range.style.setProperty('--fill', (months / MAX_MONTHS * 100) + '%');

    $('#catAgeText').textContent = formatCatAge(months);

    updateAgeChips();
    renderAgeResult();
    renderCurrentStage();
    renderCatChips();
    renderActiveCatCard();
    updateStagesWho();
    updateStagesCurrent();
  }

  function renderAgeResult() {
    var m = state.months;
    var stage = stageFor(m);
    var human = Math.max(0, Math.round(humanAgeFromMonths(m)));

    $('#ageResult').innerHTML =
      '<div class="result-card">' +
        '<div class="human-age">' +
          '<span class="eyebrow">相当于人类年龄</span>' +
          '<div class="big-age" aria-label="相当于人类 ' + human + ' 岁">' +
            '<span class="approx" aria-hidden="true">≈</span>' +
            '<span class="num">' + human + '</span>' +
            '<span class="unit">岁</span>' +
          '</div>' +
          '<p class="result-cat-age">猫咪年龄：' + escapeHtml(formatCatAge(m)) + '</p>' +
        '</div>' +
        '<div class="result-stage">' +
          '<span class="stage-pill">' + escapeHtml(stage.name) + '</span>' +
          '<h2>' + escapeHtml(stage.range) + ' <span class="en">' + escapeHtml(stage.en) + '</span></h2>' +
          '<p class="tagline">' + escapeHtml(stage.tagline) + '</p>' +
          '<p class="aa">AAHA/AAFP 生命阶段：' + escapeHtml(stage.aa) + '</p>' +
        '</div>' +
      '</div>';
  }

  function sectionHtml(sec) {
    return '<section class="card sec-card">' +
      '<h3 class="sec-title">' + icon(sec.icon, 18) + escapeHtml(sec.title) + '</h3>' +
      '<ul class="bullets">' +
        sec.items.map(function (t) { return '<li>' + escapeHtml(t) + '</li>'; }).join('') +
      '</ul>' +
    '</section>';
  }

  function checklistHtml(stage) {
    var items = stage.checklist.map(function (it) {
      var checked = !!state.checks[it.id];
      return '<li><label class="check-item">' +
        '<input type="checkbox" data-check-id="' + it.id + '" data-stage="' + stage.id + '"' + (checked ? ' checked' : '') + '>' +
        '<span class="check-box" aria-hidden="true">' + icon('check', 13) + '</span>' +
        '<span class="check-text">' + escapeHtml(it.text) + '</span>' +
      '</label></li>';
    }).join('');

    return '<div class="card checklist-card">' +
      '<div class="check-head">' +
        '<h3>' + icon('check', 18) + '本阶段待办</h3>' +
        '<span class="check-progress-text" data-progress-text="' + stage.id + '"></span>' +
      '</div>' +
      '<div class="progress"><div class="progress-bar" data-progress-bar="' + stage.id + '"></div></div>' +
      '<ul class="checklist">' + items + '</ul>' +
      '<button class="link-btn" type="button" data-reset-stage="' + stage.id + '">' +
        icon('reset', 13) + '重置本阶段</button>' +
    '</div>';
  }

  function stageBodyHtml(stage) {
    return '<p class="stage-intro">' + escapeHtml(stage.intro) + '</p>' +
      '<div class="section-grid">' + stage.sections.map(sectionHtml).join('') + '</div>' +
      checklistHtml(stage) +
      refsHtml(stage.refs);
  }

  function renderCurrentStage() {
    var stage = stageFor(state.months);
    $('#currentStage').innerHTML = stageBodyHtml(stage);
    $('#stageDetailMeta').textContent = stage.name + ' · ' + stage.range;
    updateProgress(stage.id);
  }

  function updateStagesWho() {
    var el = $('#stagesWho');
    if (!el) return;
    var active = activeProfile();
    el.textContent = active
      ? '当前档案：' + active.name + '（' + formatCatAge(active.months) + '）· 可在上方切换或管理档案'
      : '';
  }

  // 只更新阶段列表里的“当前阶段”高亮，避免每次输入年龄都整表重渲染
  function updateStagesCurrent() {
    var list = $('#stagesList');
    if (!list || !list.children.length) return;
    var currentId = stageFor(state.months).id;
    $$('.stage-card', list).forEach(function (card) {
      var isCur = card.dataset.stageId === currentId;
      card.classList.toggle('current', isCur);
      var pill = card.querySelector('.current-pill');
      if (isCur && !pill) {
        var title = card.querySelector('.stage-sum-title');
        if (title) {
          var sp = document.createElement('span');
          sp.className = 'current-pill';
          sp.textContent = '当前阶段';
          title.appendChild(sp);
        }
      } else if (!isCur && pill && pill.parentNode) {
        pill.parentNode.removeChild(pill);
      }
    });
  }

  function renderStages() {
    var current = stageFor(state.months);
    updateStagesWho();

    $('#stagesList').innerHTML = DATA.stages.map(function (stage, idx) {
      var open = !!state.openStages[stage.id];
      var isCurrent = stage.id === current.id;
      var num = (idx + 1 < 10 ? '0' : '') + (idx + 1);

      return '<details class="card stage-card' + (isCurrent ? ' current' : '') + '" data-stage-id="' + stage.id + '"' + (open ? ' open' : '') + '>' +
        '<summary class="stage-summary">' +
          '<span class="stage-index">' + num + '</span>' +
          '<span class="stage-sum-main">' +
            '<span class="stage-sum-title">' + escapeHtml(stage.name) +
              '<span class="stage-range">' + escapeHtml(stage.range) + '</span>' +
              (isCurrent ? '<span class="current-pill">当前阶段</span>' : '') +
            '</span>' +
            '<span class="stage-sum-sub">' + escapeHtml(stage.tagline) + '</span>' +
          '</span>' +
          '<span class="chev" aria-hidden="true">' + icon('chevron', 18) + '</span>' +
        '</summary>' +
        '<div class="stage-body">' + stageBodyHtml(stage) + '</div>' +
      '</details>';
    }).join('');

    updateAllProgress();
  }

  /* ---------- 待办进度 ---------- */
  function updateProgress(stageId) {
    var stage = stageById(stageId);
    if (!stage) return;
    var total = stage.checklist.length;
    var done = stage.checklist.filter(function (it) { return !!state.checks[it.id]; }).length;
    var pct = total ? Math.round(done / total * 100) : 0;

    $$('[data-progress-text="' + stageId + '"]').forEach(function (el) {
      el.textContent = '已完成 ' + done + ' / ' + total;
    });
    $$('[data-progress-bar="' + stageId + '"]').forEach(function (el) {
      el.style.width = pct + '%';
    });
  }

  function updateAllProgress() {
    DATA.stages.forEach(function (s) { updateProgress(s.id); });
  }

  function resetStage(stageId) {
    var stage = stageById(stageId);
    if (!stage) return;
    stage.checklist.forEach(function (it) { delete state.checks[it.id]; });
    saveProfiles();
    $$('input[data-stage="' + stageId + '"]').forEach(function (cb) { cb.checked = false; });
    updateProgress(stageId);
  }

  /* ============================================================
   * 多猫档案：切换条与弹窗
   * ============================================================ */
  function avatarColor(profile) {
    var text = profile.id + profile.name;
    var hash = 0;
    for (var i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
    return AVATAR_COLORS[hash % AVATAR_COLORS.length];
  }

  function avatarText(name) {
    var text = (name || '猫').trim();
    return text ? text.charAt(0).toUpperCase() : '猫';
  }

  function renderCatChips() {
    var box = $('#catChips');
    if (!box) return;

    var html = state.profiles.map(function (p) {
      var active = p.id === state.activeId;
      return '<button class="cat-chip' + (active ? ' is-active' : '') + '" type="button" data-cat-id="' + escapeHtml(p.id) +
        '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
        '<span class="cat-avatar" style="--avi:' + avatarColor(p) + '" aria-hidden="true">' + escapeHtml(avatarText(p.name)) + '</span>' +
        '<span class="cat-chip-text"><strong>' + escapeHtml(p.name) + '</strong><small>' + escapeHtml(formatCatAge(p.months)) + '</small></span>' +
      '</button>';
    }).join('');

    html += '<button class="cat-chip cat-chip-add" type="button" id="catAddChip">' +
      icon('plus', 15) + '<span>添加</span></button>';

    box.innerHTML = html;
  }

  function switchCat(id) {
    if (id === state.activeId) return;
    var profile = profileById(id);
    if (!profile) return;
    applyActiveProfile(profile, true);
    state.openStages = {};
    syncAgeUI(profile.months);
    if (state.view === 'stages') renderStages();
  }

  function renderCatManageList() {
    var list = $('#catManageList');
    if (!list) return;
    var canDelete = state.profiles.length > 1;

    list.innerHTML = state.profiles.map(function (p) {
      var active = p.id === state.activeId;
      var armed = catUi.deleteArmedId === p.id;
      return '<li class="cat-manage-item' + (active ? ' is-active' : '') + '">' +
        '<span class="cat-avatar" style="--avi:' + avatarColor(p) + '" aria-hidden="true">' + escapeHtml(avatarText(p.name)) + '</span>' +
        '<span class="cat-manage-info">' +
          '<strong>' + escapeHtml(p.name) + (active ? '<span class="cat-badge">当前</span>' : '') + '</strong>' +
          '<small>' + escapeHtml(formatCatAge(p.months)) + ' · 已完成 ' + Object.keys(p.checks).length + ' 项待办</small>' +
        '</span>' +
        '<span class="cat-manage-actions">' +
          '<button class="mini-btn" type="button" data-cat-edit="' + escapeHtml(p.id) + '">编辑</button>' +
          '<button class="mini-btn' + (armed ? ' danger' : '') + '" type="button" data-cat-delete="' + escapeHtml(p.id) + '"' +
            (canDelete ? '' : ' disabled title="至少保留一只猫"') + '>' + (armed ? '确认删除' : '删除') + '</button>' +
        '</span>' +
      '</li>';
    }).join('');
  }

  function showFormError(message) {
    var el = $('#catFormError');
    if (!el) return;
    el.textContent = message;
    el.hidden = !message;
  }

  function resetCatForm() {
    catUi.editingId = null;
    var form = $('#catForm');
    if (form) form.reset();
    var title = $('#catFormTitle');
    if (title) title.textContent = '添加一只猫';
    var cancel = $('#catFormCancel');
    if (cancel) cancel.hidden = true;
    var submit = $('#catFormSubmit');
    if (submit) submit.textContent = '添加';
    showFormError('');
  }

  function openCatDialog(mode) {
    catUi.deleteArmedId = null;
    clearTimeout(catUi.deleteTimer);
    resetCatForm();
    renderCatManageList();

    var dlg = $('#catDialog');
    if (dlg.showModal) {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }

    if (mode === 'add') $('#catNameInput').focus();
  }

  function closeCatDialog() {
    var dlg = $('#catDialog');
    if (dlg.close) {
      if (dlg.open) dlg.close();
    } else {
      dlg.removeAttribute('open');
    }
  }

  function startEditCat(id) {
    var profile = profileById(id);
    if (!profile) return;

    catUi.editingId = id;
    catUi.deleteArmedId = null;
    clearTimeout(catUi.deleteTimer);

    $('#catNameInput').value = profile.name;
    $('#catFormYears').value = Math.floor(profile.months / 12);
    $('#catFormMonths').value = profile.months % 12;
    $('#catFormTitle').textContent = '编辑「' + profile.name + '」';
    $('#catFormCancel').hidden = false;
    $('#catFormSubmit').textContent = '保存修改';
    showFormError('');
    renderCatManageList();

    var nameInput = $('#catNameInput');
    nameInput.focus();
    if (nameInput.select) nameInput.select();
    if ($('#catForm').scrollIntoView) $('#catForm').scrollIntoView({ block: 'nearest' });
  }

  function submitCatForm(e) {
    if (e) e.preventDefault();

    var nameInput = $('#catNameInput');
    var name = nameInput.value.trim().replace(/\s+/g, ' ').slice(0, 16);
    if (!name) {
      showFormError('先给猫咪起个名字吧');
      nameInput.focus();
      return;
    }

    var months = clampAge(readNum($('#catFormYears')) * 12 + readNum($('#catFormMonths')));

    if (catUi.editingId) {
      var editing = profileById(catUi.editingId);
      if (editing) {
        editing.name = name;
        editing.months = months;
      }
      saveProfiles();
      resetCatForm();
      closeCatDialog();
      if (editing && editing.id === state.activeId) {
        state.openStages = {};
        syncAgeUI(months);
        if (state.view === 'stages') renderStages();
      } else {
        renderCatChips();
      }
      return;
    }

    var profile = { id: makeId(), name: name, months: months, checks: {}, createdAt: Date.now() };
    state.profiles.push(profile);
    applyActiveProfile(profile, true);
    saveProfiles();
    resetCatForm();
    closeCatDialog();
    state.openStages = {};
    syncAgeUI(months);
    if (state.view === 'stages') renderStages();
  }

  function handleCatDelete(id) {
    if (state.profiles.length <= 1) return;

    // 第一次点击进入“确认”状态，3 秒内再次点击才真正删除
    if (catUi.deleteArmedId !== id) {
      catUi.deleteArmedId = id;
      renderCatManageList();
      clearTimeout(catUi.deleteTimer);
      catUi.deleteTimer = window.setTimeout(function () {
        if (catUi.deleteArmedId === id) {
          catUi.deleteArmedId = null;
          renderCatManageList();
        }
      }, 3200);
      return;
    }

    clearTimeout(catUi.deleteTimer);
    catUi.deleteArmedId = null;
    var wasActive = id === state.activeId;
    state.profiles = state.profiles.filter(function (p) { return p.id !== id; });
    if (catUi.editingId === id) resetCatForm();

    if (wasActive) {
      var next = state.profiles[0];
      applyActiveProfile(next, true);
      saveProfiles();
      state.openStages = {};
      syncAgeUI(next.months);
      if (state.view === 'stages') renderStages();
    } else {
      saveProfiles();
      renderCatChips();
      renderActiveCatCard();
    }
    renderCatManageList();
  }

  /* ============================================================
   * 急救页
   * ============================================================ */
  function renderEmergency() {
    $('#emergencyNote').textContent = DATA.emergencyNote;

    $('#redFlags').innerHTML = DATA.redFlags.map(function (f) {
      return '<div class="card flag-card">' +
        '<span class="flag-dot" aria-hidden="true"></span>' +
        '<div><h3>' + escapeHtml(f.title) + '</h3><p>' + escapeHtml(f.desc) + '</p>' + refsHtml(f.refs) + '</div>' +
      '</div>';
    }).join('');

    $('#emergencySteps').innerHTML = DATA.emergencySteps.map(function (s, i) {
      return '<li><span class="step-num">' + (i + 1) + '</span>' +
        '<div><h3>' + escapeHtml(s.title) + '</h3><p>' + escapeHtml(s.text) + '</p>' + refsHtml(s.refs) + '</div></li>';
    }).join('');

    var eRefs = $('#emergencyRefs');
    if (eRefs) eRefs.innerHTML = refsHtml(DATA.emergencyRefs || []);

    renderToxicChips();
    renderToxicList();
    renderVet();
  }

  function renderToxicChips() {
    var all = [{ id: 'all', name: '全部' }].concat(DATA.toxicGroups);
    $('#toxicCats').innerHTML = all.map(function (g) {
      var active = state.toxicCat === g.id;
      return '<button class="chip' + (active ? ' is-active' : '') + '" type="button" data-toxic-cat="' + g.id +
        '" aria-pressed="' + (active ? 'true' : 'false') + '">' + escapeHtml(g.name) + '</button>';
    }).join('');
  }

  function renderToxicList() {
    var list = DATA.toxics.filter(function (t) {
      return state.toxicCat === 'all' || t.group === state.toxicCat;
    });

    $('#toxicList').innerHTML = list.map(function (t) {
      return '<div class="card toxic-item lvl-' + t.level + '">' +
        '<div class="toxic-top"><strong>' + escapeHtml(t.name) + '</strong>' +
          '<span class="level-pill lvl-' + t.level + '">' + (LEVEL_TEXT[t.level] || '留意') + '</span></div>' +
        '<p>' + escapeHtml(t.note) + '</p>' +
        refsHtml(t.refs) +
      '</div>';
    }).join('');
  }

  function renderVet() {
    var vet = store.get(STORE_VET, null) || {};
    if (typeof vet.name === 'string') $('#vetName').value = vet.name;
    if (typeof vet.phone === 'string') $('#vetPhone').value = vet.phone;
  }

  function saveVet() {
    store.set(STORE_VET, {
      name: $('#vetName').value.trim(),
      phone: $('#vetPhone').value.trim()
    });
    var saved = $('#vetSaved');
    saved.textContent = '已自动保存在本机';
    window.clearTimeout(state.vetTimer);
    state.vetTimer = window.setTimeout(function () { saved.textContent = ''; }, 1800);
  }

  /* ============================================================
   * 主题
   * ============================================================ */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var btn = $('#themeToggle');
    var isDark = theme === 'dark';
    btn.innerHTML = icon(isDark ? 'sun' : 'moon', 20);
    btn.setAttribute('aria-label', isDark ? '切换到浅色模式' : '切换到深色模式');
    btn.title = isDark ? '切换到浅色模式' : '切换到深色模式';
  }

  function initTheme() {
    var stored = store.get(STORE_THEME, null);
    var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    var theme = (stored === 'dark' || stored === 'light')
      ? stored
      : (mq && mq.matches ? 'dark' : 'light');
    applyTheme(theme);

    if (mq && mq.addEventListener) {
      mq.addEventListener('change', function (e) {
        if (store.get(STORE_THEME, null) !== 'dark' && store.get(STORE_THEME, null) !== 'light') {
          applyTheme(e.matches ? 'dark' : 'light');
        }
      });
    }
  }

  /* ============================================================
   * 事件绑定
   * ============================================================ */
  function bindEvents() {
    // 点击委托
    document.addEventListener('click', function (e) {
      if (!e.target || !e.target.closest) return;
      var el;

      el = e.target.closest('[data-tab]');
      if (el) {
        if (el.tagName === 'A') e.preventDefault();
        switchTab(el.dataset.tab);
        return;
      }

      el = e.target.closest('[data-search]');
      if (el) {
        applySearchChip(el.dataset.search);
        return;
      }

      el = e.target.closest('[data-result-filter]');
      if (el) {
        state.searchFilter = el.dataset.resultFilter;
        renderSearchResults();
        return;
      }

      el = e.target.closest('#recentClear');
      if (el) {
        clearRecent();
        return;
      }

      el = e.target.closest('[data-open-guide]');
      if (el) {
        openGuide(el.dataset.openGuide);
        return;
      }

      el = e.target.closest('[data-open-stage]');
      if (el) {
        openStage(el.dataset.openStage);
        return;
      }

      el = e.target.closest('[data-open-breed]');
      if (el) {
        openBreed(el.dataset.openBreed);
        return;
      }

      el = e.target.closest('[data-breed-coat]');
      if (el) {
        state.breedCoat = el.dataset.breedCoat;
        renderBreeds();
        return;
      }

      el = e.target.closest('[data-breed-size]');
      if (el) {
        state.breedSize = el.dataset.breedSize;
        renderBreeds();
        return;
      }

      el = e.target.closest('[data-breed-age]');
      if (el) {
        setPlanAge(el.dataset.breedAge);
        return;
      }

      el = e.target.closest('[data-bcs]');
      if (el) {
        setPlanBcs(el.dataset.bcs);
        return;
      }

      el = e.target.closest('[data-lib-cat]');
      if (el) {
        state.libCat = el.dataset.libCat;
        renderLibCats();
        renderLibrary();
        return;
      }

      el = e.target.closest('[data-lib-kind]');
      if (el) {
        state.libKind = el.dataset.libKind;
        renderLibKinds();
        renderLibrary();
        return;
      }

      el = e.target.closest('#catChips .cat-chip[data-cat-id]');
      if (el) {
        switchCat(el.dataset.catId);
        return;
      }

      el = e.target.closest('#catAddChip');
      if (el) {
        openCatDialog('add');
        return;
      }

      el = e.target.closest('#catManageBtn');
      if (el) {
        openCatDialog('manage');
        return;
      }

      el = e.target.closest('#catDialogClose');
      if (el) {
        closeCatDialog();
        return;
      }

      el = e.target.closest('#catFormCancel');
      if (el) {
        resetCatForm();
        return;
      }

      el = e.target.closest('[data-cat-edit]');
      if (el) {
        startEditCat(el.dataset.catEdit);
        return;
      }

      el = e.target.closest('[data-cat-delete]');
      if (el) {
        handleCatDelete(el.dataset.catDelete);
        return;
      }

      el = e.target.closest('#refsOpenBtn');
      if (el) {
        openRefsDialog();
        return;
      }

      el = e.target.closest('#refsDialogClose');
      if (el) {
        closeRefsDialog();
        return;
      }

      el = e.target.closest('#methodOpenBtn');
      if (el) {
        openMethodDialog();
        return;
      }

      el = e.target.closest('#methodDialogClose');
      if (el) {
        closeMethodDialog();
        return;
      }

      el = e.target.closest('#ageChips .chip');
      if (el) {
        syncAgeUI(Number(el.dataset.months));
        return;
      }

      el = e.target.closest('#toxicCats .chip');
      if (el) {
        state.toxicCat = el.dataset.toxicCat;
        renderToxicChips();
        renderToxicList();
        return;
      }

      el = e.target.closest('[data-reset-stage]');
      if (el) {
        resetStage(el.dataset.resetStage);
        return;
      }
    });

    // 主搜索框
    $('#mainSearch').addEventListener('input', function (e) {
      state.searchQuery = e.target.value;
      state.searchFilter = 'all';
      $('#mainSearchClear').hidden = !e.target.value;
      renderSearchResults();
    });
    $('#mainSearch').addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.keyCode === 13) {
        e.preventDefault();
        var q = e.target.value.trim();
        if (q) addRecent(q);
        renderSearchResults();
        e.target.blur();
      }
    });
    $('#mainSearchClear').addEventListener('click', function () {
      state.searchQuery = '';
      state.searchFilter = 'all';
      $('#mainSearch').value = '';
      $('#mainSearchClear').hidden = true;
      renderSearchResults();
      $('#mainSearch').focus();
    });

    // 品种养护库内的搜索与筛选
    var breedSearch = $('#breedSearch');
    if (breedSearch) {
      breedSearch.addEventListener('input', function (e) {
        state.breedQuery = e.target.value;
        $('#breedSearchClear').hidden = !e.target.value;
        renderBreeds();
      });
      breedSearch.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.keyCode === 13) {
          e.preventDefault();
          renderBreeds();
          e.target.blur();
        }
      });
      $('#breedSearchClear').addEventListener('click', function () {
        state.breedQuery = '';
        breedSearch.value = '';
        $('#breedSearchClear').hidden = true;
        renderBreeds();
        breedSearch.focus();
      });
    }

    // 年龄选择与体重输入（首页与品种页共用同一状态）
    ['homePlanWeight', 'breedPlanWeight'].forEach(function (id) {
      var input = $('#' + id);
      if (!input) return;
      input.addEventListener('input', onPlanWeightInput);
      input.addEventListener('blur', function () {
        input.value = state.planWeight == null ? '' : String(state.planWeight);
      });
    });

    // 年龄滑块
    $('#ageRange').addEventListener('input', function (e) {
      syncAgeUI(Number(e.target.value), e.target);
    });

    // 岁 / 个月输入
    function onAgeFieldInput(e) {
      var total = readNum($('#ageYears')) * 12 + readNum($('#ageMonths'));
      syncAgeUI(total, e.target);
    }
    $('#ageYears').addEventListener('input', onAgeFieldInput);
    $('#ageMonths').addEventListener('input', onAgeFieldInput);
    ['ageYears', 'ageMonths'].forEach(function (id) {
      $('#' + id).addEventListener('blur', function () {
        syncAgeUI(state.months);
      });
    });

    // 待办勾选
    document.addEventListener('change', function (e) {
      var t = e.target;
      if (t && t.matches && t.matches('input[data-check-id]')) {
        var id = t.dataset.checkId;
        if (t.checked) state.checks[id] = true;
        else delete state.checks[id];
        saveProfiles();
        $$('input[data-check-id="' + id + '"]').forEach(function (cb) { cb.checked = t.checked; });
        updateProgress(t.dataset.stage);
      }
    });

    // 阶段手风琴展开状态
    document.addEventListener('toggle', function (e) {
      var d = e.target;
      if (d && d.matches && d.matches('details.stage-card')) {
        if (d.open) state.openStages[d.dataset.stageId] = true;
        else delete state.openStages[d.dataset.stageId];
      }
    }, true);

    // 紧急联系卡
    $('#vetName').addEventListener('input', saveVet);
    $('#vetPhone').addEventListener('input', saveVet);

    // 猫咪档案弹窗
    $('#catDialog').addEventListener('click', function (e) {
      if (e.target === this) closeCatDialog();
    });
    $('#catDialog').addEventListener('close', function () {
      resetCatForm();
      catUi.deleteArmedId = null;
      clearTimeout(catUi.deleteTimer);
    });
    $('#catForm').addEventListener('submit', submitCatForm);

    // 参考来源弹窗
    $('#refsDialog').addEventListener('click', function (e) {
      if (e.target === this) closeRefsDialog();
    });
    var methodDlg = $('#methodDialog');
    if (methodDlg) {
      methodDlg.addEventListener('click', function (e) {
        if (e.target === this) closeMethodDialog();
      });
    }

    // 深浅色切换
    $('#themeToggle').addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme');
      var next = current === 'dark' ? 'light' : 'dark';
      store.set(STORE_THEME, next);
      applyTheme(next);
    });

    // 浏览器前进/后退
    window.addEventListener('hashchange', function () {
      var id = (window.location.hash || '').replace(/^#/, '');
      if (id && id !== state.view) switchTab(id, true);
    });
  }

  /* ---------- Service Worker ---------- */
  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    var host = window.location.hostname;
    var secure = window.location.protocol === 'https:' || host === 'localhost' || host === '127.0.0.1';
    if (!secure) return;
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () { /* 忽略注册失败 */ });
    });
  }

  /* ---------- 启动 ---------- */
  function init() {
    INDEX = buildSearchIndex();
    initProfiles();
    state.recent = loadRecent();
    renderNavs();
    renderHotSearches();
    renderRecent();
    renderBrowseGrid();
    renderAgeChips();
    renderLibCats();
    renderLibKinds();
    renderEmergency();
    renderShopping();
    renderLibrary();
    initPlanState();
    renderPlanControls();
    renderBreeds();
    bindEvents();
    initTheme();
    syncAgeUI(state.months);
    $('#refCount').textContent = String(ALL_REFS.length);

    var initial = (window.location.hash || '').replace(/^#/, '');
    switchTab(initial || 'search', true);

    registerSW();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
