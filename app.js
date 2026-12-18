/*
 * 猫生指南 · 交互逻辑
 * 零依赖原生 JS，数据来自 data.js（window.CAT_DATA）。
 */
(function () {
  'use strict';

  var DATA = window.CAT_DATA;
  if (!DATA) return;

  var MAX_MONTHS = 300; // 25 岁
  var STORE_AGE = 'catguide:age';
  var STORE_CHECKS = 'catguide:checks';
  var STORE_THEME = 'catguide:theme';
  var STORE_VET = 'catguide:vet';

  var TABS = [
    { id: 'home', label: '首页', icon: 'home' },
    { id: 'stages', label: '阶段', icon: 'paw' },
    { id: 'wiki', label: '百科', icon: 'book' },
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
    { label: '11 岁', m: 132 },
    { label: '15 岁', m: 180 }
  ];

  var LEVEL_TEXT = { high: '高危', mid: '危险', watch: '留意' };

  var ICONS = {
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
    reset: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.8 4.8v4.6h-4.6"/>'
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

  /* ---------- 状态 ---------- */
  function normalizeChecks(obj) {
    var out = {};
    if (obj && typeof obj === 'object') {
      Object.keys(obj).forEach(function (k) { if (obj[k]) out[k] = true; });
    }
    return out;
  }

  var state = {
    months: clampAge(store.get(STORE_AGE, 3)),
    checks: normalizeChecks(store.get(STORE_CHECKS, {})),
    wikiCat: 'all',
    wikiQuery: '',
    toxicCat: 'all',
    openStages: {},
    view: 'home',
    vetTimer: null
  };

  /* ---------- 导航 ---------- */
  function renderNavs() {
    $('#topNav').innerHTML = TABS.map(function (t) {
      return '<button class="topnav-item" type="button" data-tab="' + t.id + '">' +
        icon(t.icon, 16) + '<span>' + t.label + '</span></button>';
    }).join('');

    $('#bottomNav').innerHTML = TABS.map(function (t) {
      return '<button class="bn-item" type="button" data-tab="' + t.id + '">' +
        '<span class="bn-ic">' + icon(t.icon, 22) + '</span><span>' + t.label + '</span></button>';
    }).join('');
  }

  function switchTab(id, skipHistory) {
    var valid = TABS.some(function (t) { return t.id === id; });
    if (!valid) id = 'home';
    state.view = id;

    $$('.tab-panel').forEach(function (panel) {
      panel.hidden = panel.id !== 'tab-' + id;
    });
    $$('[data-tab]').forEach(function (btn) {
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

    window.scrollTo(0, 0);
  }

  /* ---------- 首页：年龄控制 ---------- */
  function renderAgeChips() {
    $('#ageChips').innerHTML = AGE_CHIPS.map(function (c) {
      return '<button class="chip" type="button" data-months="' + c.m + '" aria-pressed="false">' +
        c.label + '</button>';
    }).join('');
  }

  function updateAgeChips() {
    $$('#ageChips .chip').forEach(function (btn) {
      var active = Number(btn.dataset.months) === state.months;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function ensureStageOpen() {
    state.openStages[stageFor(state.months).id] = true;
  }

  function syncAgeUI(months, source) {
    months = clampAge(months);
    state.months = months;
    store.set(STORE_AGE, months);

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
    ensureStageOpen();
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

  /* ---------- 阶段内容渲染 ---------- */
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
      checklistHtml(stage);
  }

  function renderCurrentStage() {
    var stage = stageFor(state.months);
    $('#currentStage').innerHTML = stageBodyHtml(stage);
    $('#stageDetailMeta').textContent = stage.name + ' · ' + stage.range;
    updateProgress(stage.id);
  }

  function renderStages() {
    var current = stageFor(state.months);
    ensureStageOpen();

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
    store.set(STORE_CHECKS, state.checks);
    $$('input[data-stage="' + stageId + '"]').forEach(function (cb) { cb.checked = false; });
    updateProgress(stageId);
  }

  /* ---------- 百科：搜索与筛选 ---------- */
  function renderWikiChips() {
    var all = [{ id: 'all', name: '全部', icon: 'book' }].concat(DATA.categories);
    $('#wikiCats').innerHTML = all.map(function (c) {
      var active = state.wikiCat === c.id;
      return '<button class="chip' + (active ? ' is-active' : '') + '" type="button" data-wiki-cat="' + c.id +
        '" aria-pressed="' + (active ? 'true' : 'false') + '">' + icon(c.icon || 'book', 14) +
        escapeHtml(c.name) + '</button>';
    }).join('');
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function highlight(text, query) {
    var safe = escapeHtml(text);
    if (!query) return safe;
    var words = query.trim().split(/\s+/).filter(Boolean).map(escapeRegExp);
    if (!words.length) return safe;
    try {
      var re = new RegExp('(' + words.join('|') + ')', 'gi');
      return safe.replace(re, '<mark>$1</mark>');
    } catch (e) {
      return safe;
    }
  }

  function noteHeadHtml(note, query) {
    var cat = categoryOf(note.cat);
    return '<span class="note-cat">' + icon(cat.icon, 12) + escapeHtml(cat.name) + '</span>' +
      '<span class="note-title">' + highlight(note.title, query) + '</span>';
  }

  function renderWikiList() {
    var q = state.wikiQuery.trim();
    var words = q ? q.toLowerCase().split(/\s+/) : [];

    var list = DATA.notes.filter(function (note) {
      if (state.wikiCat !== 'all' && note.cat !== state.wikiCat) return false;
      if (!words.length) return true;
      var hay = (note.title + ' ' + note.tags.join(' ') + ' ' + note.points.join(' ')).toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) !== -1; });
    });

    $('#wikiCount').textContent = q
      ? '找到 ' + list.length + ' 条与“' + q + '”相关的内容'
      : '共 ' + list.length + ' 条';

    if (!list.length) {
      $('#wikiList').innerHTML = '<div class="empty"><strong>没有找到相关内容</strong>' +
        '换个关键词试试，比如“驱虫”“尿闭”“洗澡”，或切换到“全部”分类。</div>';
      return;
    }

    $('#wikiList').innerHTML = list.map(function (note) {
      return '<details class="card note-card"' + (q ? ' open' : '') + '>' +
        '<summary class="note-summary">' + noteHeadHtml(note, q) +
          '<span class="chev" aria-hidden="true">' + icon('chevron', 18) + '</span>' +
        '</summary>' +
        '<div class="note-body"><ul class="bullets">' +
          note.points.map(function (p) { return '<li>' + highlight(p, q) + '</li>'; }).join('') +
        '</ul></div>' +
      '</details>';
    }).join('');
  }

  /* ---------- 急救页 ---------- */
  function renderEmergency() {
    $('#emergencyNote').textContent = DATA.emergencyNote;

    $('#redFlags').innerHTML = DATA.redFlags.map(function (f) {
      return '<div class="card flag-card">' +
        '<span class="flag-dot" aria-hidden="true"></span>' +
        '<div><h3>' + escapeHtml(f.title) + '</h3><p>' + escapeHtml(f.desc) + '</p></div>' +
      '</div>';
    }).join('');

    $('#emergencySteps').innerHTML = DATA.emergencySteps.map(function (s, i) {
      return '<li><span class="step-num">' + (i + 1) + '</span>' +
        '<div><h3>' + escapeHtml(s.title) + '</h3><p>' + escapeHtml(s.text) + '</p></div></li>';
    }).join('');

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
          '<span class="level-pill">' + (LEVEL_TEXT[t.level] || '留意') + '</span></div>' +
        '<p>' + escapeHtml(t.note) + '</p>' +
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

  /* ---------- 主题 ---------- */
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

  /* ---------- 事件绑定 ---------- */
  function bindEvents() {
    // 点击委托：导航、年龄快捷、百科分类、毒物分类、重置清单
    document.addEventListener('click', function (e) {
      if (!e.target || !e.target.closest) return;
      var el;

      el = e.target.closest('[data-tab]');
      if (el) {
        if (el.tagName === 'A') e.preventDefault();
        switchTab(el.dataset.tab);
        return;
      }

      el = e.target.closest('#ageChips .chip');
      if (el) {
        syncAgeUI(Number(el.dataset.months));
        return;
      }

      el = e.target.closest('#wikiCats .chip');
      if (el) {
        state.wikiCat = el.dataset.wikiCat;
        renderWikiChips();
        renderWikiList();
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

    // 年龄滑块
    $('#ageRange').addEventListener('input', function (e) {
      syncAgeUI(Number(e.target.value), e.target);
    });

    // 岁 / 个月输入
    function readNum(input) {
      var v = parseInt(input.value, 10);
      return isFinite(v) && v > 0 ? v : 0;
    }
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
        store.set(STORE_CHECKS, state.checks);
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

    // 百科搜索
    $('#wikiSearch').addEventListener('input', function (e) {
      state.wikiQuery = e.target.value;
      $('#wikiClear').hidden = !e.target.value;
      renderWikiList();
    });
    $('#wikiClear').addEventListener('click', function () {
      state.wikiQuery = '';
      $('#wikiSearch').value = '';
      $('#wikiClear').hidden = true;
      renderWikiList();
      $('#wikiSearch').focus();
    });

    // 紧急联系卡
    $('#vetName').addEventListener('input', saveVet);
    $('#vetPhone').addEventListener('input', saveVet);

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
    renderNavs();
    renderAgeChips();
    renderWikiChips();
    renderEmergency();
    bindEvents();
    initTheme();
    syncAgeUI(state.months);
    renderWikiList();

    var initial = (window.location.hash || '').replace(/^#/, '');
    switchTab(initial || 'home', true);

    registerSW();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
