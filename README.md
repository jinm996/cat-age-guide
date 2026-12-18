# 猫生指南 · 搜一搜，猫的事都有答案

> **在线访问**：<https://jinm996.github.io/cat-age-guide/> （GitHub Pages · HTTPS · 可安装为 PWA · 支持离线）
> **源码仓库**：<https://github.com/jinm996/cat-age-guide>

一款**以搜索为核心的猫咪养护查询工具**：输入「英短」「布偶」「猫吐黄水」「黑下巴」「猫粮怎么选」……立刻从「品种养护、状况处理、养育方法、选购攻略、急救禁忌、成长阶段」里一起找答案。每个品种有独立的养护说明**和可计算的定量喂养数据**，每条内容都附指南与学术参考来源，手机和电脑都能用。

- **搜索优先，品种直达**：首页搜索框同时检索 30 个猫咪品种与全部养护内容；支持品种名、常用别名（英短/蓝猫、加菲、无毛猫…）、特征词（长毛、爱叫、易胖）与中文近似匹配，按类型筛选、关键词高亮、记录最近搜索。
- **按年龄 + 体重 + BCS 生成喂养方案**：选择「奶猫 0–2 月 / 幼猫 2–4 月 / 幼猫 4–6 月 / 少年 6–12 月 / 成猫 1–7 岁 / 成熟 7–10 岁 / 老年 10 岁+」，填写当前体重（kg）并点选 **BCS 体况评分（1–9 分）**；每个品种会按「品种 × 年龄 × 体况」生成每日热量（kcal）、干粮克数、湿粮克数、总饮水量、每日餐次、零食上限 6 项定量数据，以及该年龄的喂养/健康/行为养育重点，并自动推荐**维持 / 增重 / 减重**方案（超重时给出目标体重、减重热量与安全提醒）。
- **可维护的品种信息库**：`data-breeds.js` 独立存放 30 个品种，每个品种固定包含「喂养方式 / 梳毛与清洁 / 健康重点 / 性格与居家」四个独立分节与「这些情况要留意」，并带结构化体重区间 `weightKg` 与参考来源；结构与引用由脚本校验。
- **内容有出处**：内置 **126 条参考来源**（AAHA/AAFP、ISFM、WSAVA、ACVIM 指南，AAFCO 与国标，2025 年零食研究，品种遗传病与易感专著，ASPCA 中毒控制专题页，以及 41 篇 Merck 猫主人专栏、46 篇 Cornell 猫科健康专题文章与 1 篇学术论文等）。**每一种内容单元**——7 个成长阶段、46 条知识库、5 篇购物攻略与 6 条选购总原则、30 个品种、7 个年龄方案、9 档 BCS、23 项毒物、12 条红旗、6 步急救——都逐条附参考来源并可点击查看原文；46 条状况与养育条目**全部指向具体文章页**（如猫呕吐 → Merck《Vomiting in Cats》、Cornell《Vomiting》），不再以机构首页充数。
- **不胡编、不混用依据**：页脚新增「数据与计算说明」弹窗，逐项列出每个数字的出处，并明确区分「指南/论文规则」与「工具估算假设」（如干粮/湿粮热量密度、偏瘦增重系数）。无法从指南直接推出的数值不冒充指南推荐；物种差异（如葡萄、木糖醇、夏威夷果主要依据犬资料）在正文中明确标注。
- **手机、电脑都能用**：响应式 Web 应用，支持安装到主屏幕（PWA），装好后没网也能看。
- **零依赖、零构建**：纯 HTML + CSS + 原生 JS，改完刷新即可生效，适合长期维护和社区补充内容。
- **数据只存在本地**：档案、待办、主题、最近搜索、紧急联系人只写入浏览器 `localStorage`，不上传任何数据。

| 搜索首页（桌面） | 搜索首页（手机） |
| --- | --- |
| ![桌面端搜索首页](docs/screenshots/desktop-home.png) | ![手机端搜索首页](docs/screenshots/mobile-home.png) |
| **搜索品种「英短」+ 成猫 4.5 kg 方案（桌面）** | **品种页搜索「布偶」+ 幼猫 2–4 月 1.5 kg（手机）** |
| ![桌面端品种搜索结果](docs/screenshots/desktop-search-breed.png) | ![手机端品种搜索](docs/screenshots/mobile-breed-search.png) |
| **品种养护库（桌面）** | **BCS 体况评分与推荐（手机）** |
| ![桌面端品种养护库](docs/screenshots/desktop-breeds.png) | ![手机端 BCS 体况评分](docs/screenshots/mobile-bcs.png) |
| **定量喂养与减重方案（手机）** | **手机端品种养护库** |
| ![手机端定量喂养方案](docs/screenshots/mobile-breed-plan.png) | ![手机端品种养护库](docs/screenshots/mobile-breeds.png) |
| **手机端搜索结果** | **手机端品种搜索** |
| ![手机端搜索结果](docs/screenshots/mobile-search.png) | ![手机端品种搜索](docs/screenshots/mobile-breed-search.png) |
| **搜索结果（桌面）** | **选购攻略（桌面）** |
| ![桌面端搜索结果](docs/screenshots/desktop-search.png) | ![桌面端选购攻略](docs/screenshots/desktop-shopping.png) |
| **数据与计算说明弹窗（桌面）** | **症状条目的具体来源（桌面）** |
| ![桌面端数据与计算说明](docs/screenshots/desktop-method.png) | ![症状条目的具体来源](docs/screenshots/desktop-sources.png) |
| **急救页逐条附来源（桌面）** | **阶段页每阶段附来源（桌面）** |
| ![桌面端急救页](docs/screenshots/desktop-emergency.png) | ![桌面端阶段页](docs/screenshots/desktop-stages.png) |

## 功能

1. **统一搜索（首页）**
   - 一个搜索框同时检索：品种养护、状况处理、养育方法、购物攻略、禁忌清单、就医红旗、急救步骤、成长阶段。
   - 多关键词用空格分隔（AND 匹配）；精确匹配为 0 时自动降级为中文二元组近似匹配，长句如「我家猫一直吐怎么办」「英短怎么养」也能找到对应条目。
   - 结果按相关度排序，前 3 条自动展开；可按「品种 / 状况 / 养育 / 购物 / 急救 / 阶段」筛选并显示数量。
   - 关键词高亮；热门搜索与最近搜索（保存在本机，最多 8 条）。
   - 搜索结果可直接跳转：品种卡点「在品种养护库中查看」直达并展开对应品种；购物结果打开对应攻略；阶段结果打开对应阶段。
   - 别名精确加权：搜「蓝猫」优先命中英国短毛猫，搜「加菲」命中异国短毛猫，搜「橘猫」命中中华田园猫。
2. **品种养护库（品种页）**
   - 30 个常见品种：中华田园猫、英短、美短、布偶、暹罗、缅因、波斯、异国短毛（加菲）、苏格兰折耳、曼基康矮脚、斯芬克斯无毛、德文卷毛、柯尼斯卷毛、孟加拉豹猫、俄罗斯蓝猫、挪威森林、西伯利亚森林、阿比西尼亚、索马里、巴厘、喜马拉雅、金吉拉、伯曼、土耳其安哥拉、土耳其梵猫、马恩岛、日本短尾、美国卷耳、新加坡、缅甸。
   - 每个品种独立成卡，固定包含：基本信息（英文名、原产地、平均寿命、体重范围、被毛/体型、性格关键词）+ **按年龄生成的定量喂养方案** + **喂养方式、梳毛与清洁、健康重点、性格与居家** 四个分节（每节 3 条，共 360 条要点）+ **这些情况要留意** + 参考来源。
   - 品种页内可再搜索（品种名、别名、被毛、性格特征如「爱叫」「易胖」），也可按被毛（短毛/长毛/卷毛/无毛）与体型（小型/中型/中大型/大型）筛选。
   - 品种易感疾病只作概率提示：如折耳与骨软骨发育不良、波斯/异短与多囊肾及短头问题、布偶/缅因/英短等与 HCM、德文与遗传性肌病等，均附对应来源。
   - **年龄选择器与定量喂养（首页与品种页顶部同时提供，全站共用状态）**
     - 7 个年龄档：奶猫 0–2 月、幼猫 2–4 月、幼猫 4–6 月、少年 6–12 月、成猫 1–7 岁、成熟 7–10 岁、老年 10 岁+；可填当前体重（kg，0.2–25），并点选 **BCS 体况评分（1–9 分）**。
     - 每个品种的喂养方案实时生成 6 项定量数据：**每日热量 MER（kcal/日）、干粮单喂（g/日）、湿粮单喂（g/日）、总饮水（ml/日）、每日餐次、零食上限（kcal/日，≤10%）**，并列出 RER/MER 计算公式、本档年龄系数、营养底线与 3 条年龄养育重点（喂养/健康/行为）。
     - **BCS 体况评分（WSAVA 9 分制）**：1 极度消瘦、2 非常瘦、3 偏瘦、4 理想偏瘦、5 理想、6 略超重、7 超重、8 肥胖、9 重度肥胖；选中后显示对应评分描述与自检要点（摸肋骨、俯看腰线、侧看腹部上收），并自动判断推荐方案：
       - BCS 4–5：**推荐维持方案**，按当前年龄系数喂量，每 2–4 周复评。
       - BCS 6–9：**推荐减重方案**，按 AAHA 2021 Table 2 的超出比例（6/7/8/9 分别约超出理想体重 10%/20%/30%/40%）计算目标体重 = 当前体重 ÷（1 + 超出比例），减重热量 = 0.8 × RER(目标体重)；显示目标体重、减重热量与喂量，并提示每周减重不超过体重的 1%、不可自行断食或把维持粮简单减半、BCS 8–9 尽快由兽医制定减重计划。
       - BCS 1–3：**推荐增重/恢复方案**，在标准热量上浮约 10–20%、少量多餐；BCS 1–2 优先建议就医排查消瘦原因，不自行在家猛加食。
       - 体况偏离理想（BCS 1–3 或 6–9）但未填体重时，会提示先填当前体重，不用品种成年体重区间代替；**生长期（2–12 月龄）与奶猫期不套用成猫减重/增重方案**，仅作参考提示。
     - 计算方式：`RER = 70 × 体重(kg)^0.75`，`MER = RER × 年龄系数`（AAHA 2021：<4 月龄生长 3.0；≥4 月龄生长 2.0；绝育成猫 1.2–1.4；不活跃/易胖 1.0；未绝育 1.4–1.6；7 岁以上按 1.0–1.4 并结合体况）。未填体重时成猫/成熟/老年（BCS 4–5）按品种成年体重区间 `weightKg` 估算；生长期（2–12 月龄）不使用成年体重外推，会提示先填写当前体重；奶猫期不套用干粮热量表，改为喂养频次、温度与离乳方案。
     - 干粮按 3600–4200 kcal/kg、湿粮按 80–100 kcal/100g 估算；实际喂量按包装代谢能（ME）换算，饮水为含食物水分的总需水量（50–60 ml/kg·日）。所选年龄、体重与 BCS 保存在本机，刷新后保持，并同步影响主搜索中的品种结果卡。
3. **状况与养育知识库（状况页）**
   - 27 条常见状况处理 + 19 条养育方法，共 46 条，覆盖 8 个分类：消化与饮食、泌尿与排泄、呼吸与五官、皮肤与毛发、口腔与牙齿、行为与情绪、日常与照护、急症与外伤。
   - 每条状况按「先做什么 → 这些情况请就医 → 预防与长期养护」组织；养育条目按「要点」组织。
   - **每条都给出 2–6 个具体文章页来源**：如「猫呕吐」指向 Merck 猫主人专栏《Vomiting in Cats》与 Cornell《Vomiting》、「尿闭」指向 Merck《Urinary Emergencies in Cats》与 Cornell《FLUTD / Bladder and Kidney Stones》、「黑下巴」指向 Merck《Pyoderma in Dogs and Cats》与 Cornell《Feline Skin Diseases》，可点击直接打开原文。
   - 支持分类筛选与「状况处理 / 养育方法」类型筛选。
4. **选购攻略（购物页）**
   - 先讲 6 条选购总原则（认身份、查合规、读配料表、读保证值、按阶段与健康状况选、先试吃再囤货）。
   - 5 篇可操作攻略：**猫粮、猫罐头、猫条、猫零食、猫玩具**。
   - 每篇包含：一句话结论、分节判断标准、下单前快检清单、常见宣传话术与避坑、参考来源。
5. **按月龄养猫（阶段页）**
   - 七个阶段：奶猫期（0–2 月）、免疫期（2–4 月）、换牙期（4–6 月）、青春期（6–12 月）、青年成猫（1–7 岁）、成熟期（7–10 岁）、老年期（10 岁以上），年龄边界对齐 2021 AAHA/AAFP 指南。
   - 输入年龄或拖动滑块，换算人类年龄（15-9-4 规则），给出对应照护要点与可勾选的「本阶段待办」。
   - 多猫档案作为次要功能保留在此页：每只猫独立的年龄与待办进度，支持添加、编辑与删除（二次确认）。
6. **急救与禁忌（急救页）**
   - 12 条必须立刻就医的「红旗信号」、6 步突发情况处理流程、23 项有毒食物/植物/用品清单（按风险等级标注）。
   - 可填写常去的宠物医院与电话，自动保存在本机。
7. **参考来源透明可查**
   - 页脚「查看全部参考来源」弹窗列出全部 126 条文献：指南、论文、法规标准、品种专著，以及 Merck 猫主人专栏 / Cornell 猫科健康专题的具体文章页，带 DOI 或官方链接；不再保留机构首页作来源。
   - 页脚「数据与计算说明」弹窗逐项说明：RER/MER 公式与年龄系数、BCS 超出比例、减重/增重规则、干粮/湿粮克数假设、饮水量、零食上限、营养底线、奶猫温度与喂奶频次分别来自哪条来源，以及哪些属于工具估算与内容局限。
   - 各模块逐条展示来源：成长阶段卡片、年龄方案、毒物清单、红旗信号、急救步骤、选购总原则、搜索结果卡均带可点击的来源链接。
8. **体验细节**
   - 自动跟随系统深浅色，也可手动切换；手机端六标签底栏导航、桌面端顶部导航。
   - 键盘可操作、有焦点样式、支持 `prefers-reduced-motion`。
   - Service Worker 预缓存全部应用外壳（含 `data-shop.js`、`data-breeds.js`），离线可用（仅在 HTTPS 或 localhost 下注册）。

## 快速开始

不需要安装任何依赖。

**方式一：直接打开**

双击 `index.html` 即可使用（离线缓存等 PWA 能力需要 HTTP 环境）。

**方式二：本地服务（推荐）**

```bash
# 任选其一，在项目目录下执行
python -m http.server 8000
npx serve .
```

然后访问 `http://localhost:8000`。使用 localhost 可以测试 PWA 安装与离线缓存。

## 部署到 GitHub Pages

1. 在 GitHub 新建仓库并把本仓库推送上去（仓库名随意，例如 `cat-age-guide`）。
2. 打开仓库 **Settings → Pages**。
3. **Build and deployment → Source** 选择 **Deploy from a branch**，分支选 `main`，目录选 `/ (root)`，保存。
4. 一两分钟后访问 `https://<你的用户名>.github.io/cat-age-guide/`。

项目所有资源都使用相对路径（`./`），放在任何子路径下都能正常工作。

### 安装到手机或电脑

部署到 HTTPS 地址后：

- **Android / 桌面 Chrome / Edge**：地址栏或浏览器菜单选择「安装应用」或「添加到主屏幕」。
- **iPhone / iPad（Safari）**：分享按钮 →「添加到主屏幕」。

安装后以独立窗口运行，并在首次访问后将应用外壳缓存到本地，断网也能查看已有内容。

## 项目结构

```
cat-age-guide/
├── index.html              页面骨架（搜索 / 品种 / 状况 / 购物 / 阶段 / 急救 六个标签页 + 两个弹窗）
├── styles.css              全部样式（含深浅色主题与响应式）
├── app.js                  交互逻辑：搜索索引与匹配、品种与卡片渲染、筛选、阶段与档案、主题、PWA 注册
├── data.js                 核心数据：116 条参考来源、7 个阶段、8 个分类、46 条知识库、毒物/红旗/急救
├── data-shop.js            购物攻略数据：6 条总原则 + 5 篇攻略
├── data-breeds.js          品种养护数据：10 条品种专题来源 + 30 个品种的独立养护说明 + 定量喂养基底 + 7 档年龄方案 + BCS 9 分制
├── manifest.webmanifest    PWA 清单
├── sw.js                   Service Worker 离线缓存
├── icons/                  PWA 与主屏幕图标（含 Windows 快捷方式用的 app.ico）
├── scripts/
│   ├── make-icons.js       零依赖图标生成脚本（Node 内置模块）
│   ├── make-ico.js         由 icon-192.png 生成 app.ico 的脚本
│   └── validate-data.js    数据完整性校验脚本（结构、字段、来源引用）
├── docs/screenshots/       README 配图
├── LICENSE                 MIT
└── README.md
```

## 补充或修正内容

所有文案都在 `data.js`、`data-shop.js` 与 `data-breeds.js` 里，不需要改逻辑代码：

- **数据完整性硬性校验**：`scripts/validate-data.js` 要求每个阶段、每条知识库、每篇攻略、每个选购总原则、每个品种、每个年龄方案、每档 BCS、每项毒物、每条红旗、每步急救都带 `refs`，且来源 id 必须存在、所有来源必须被引用；缺引用或引用未知 id 会直接校验失败。
- **新增参考来源**：在 `data.js` 或 `data-breeds.js` 的 `references` 里追加 `{ id, label, detail, url }`，`label` 尽量短（会作为来源 chip 显示），`detail` 写完整引用信息；请先核对 DOI/官方页面确实存在且内容支持对应表述。
- **新增状况 / 养育条目**：在 `data.js` 的 `library` 里追加对象：
  `{ id, kind: 'symptom' | 'care', cat, title, aliases, tags, summary, steps, vet, prevent, refs }`。
  `id` 唯一；`cat` 取 `digestive / urinary / respiratory / skin / oral / behavior / daily / emergency`；`aliases` 决定用户用口语搜索时能否命中（如「猫吐了」「吐黄水」），尽量多写；`refs` 填参考来源 id。
- **新增品种**：在 `data-breeds.js` 的 `breeds` 里追加对象，结构固定：
  `{ id, name, en, aliases, coat, size, origin, lifespan, weight, weightKg, temperament, summary, sections, watch, refs }`。
  - `coat` 只能取 `短毛 / 长毛 / 卷毛 / 无毛`，`size` 只能取 `小型 / 中型 / 中大型 / 大型`；
  - `weight` 是展示文本（如 `3.5–6 kg`），`weightKg` 是数值区间 `[最低, 最高]`（如 `[3.5, 6]`），两者必须对应；年龄方案会用它按品种体重区间估算热量与喂量；
  - `sections` 必须按顺序写全四节：`feeding`（喂养方式）、`grooming`（梳毛与清洁）、`health`（健康重点）、`behavior`（性格与居家），每节至少 2 条要点；
  - `aliases` 写品种简称、别名、常见花色/品系称呼（如「英短」「蓝猫」「金渐层」），这是搜索能否命中的关键；
  - `temperament` 写性格关键词（如「安静」「爱叫」「黏人」），会参与特征搜索；
  - `watch` 写需要留意的异常信号；`refs` 引用来源 id，至少 2 条。
- **调整喂养计算参数**：编辑 `data-breeds.js` 的 `feedingBasis`（干粮/湿粮热量密度、饮水 ml/kg、零食比例、蛋白/脂肪/牛磺酸底线与来源）；编辑 `agePlans` 可调整 7 个年龄档的标签、热量系数、餐次与 3 条养育重点（`milk: true` 的档位走奶猫专项方案，不套用干粮热量表）；编辑 `bcsScale` 可调整 9 档评分描述与各超重档的超出比例（`excessByScore`）。修改后运行校验脚本确认范围首尾相接、系数合法。
- **新增毒物 / 红旗 / 急救步骤**：分别在 `toxics`、`redFlags`、`emergencySteps` 中追加。
- **修改阶段边界**：同时修改相邻阶段的 `min`、`max`（单位：月龄），保持首尾相接。
- **修改 / 新增购物攻略**：编辑 `data-shop.js` 的 `guides`（`id` 与 `categories` 对应），包含 `verdict`、`sections`、`checklist`、`pitfalls`、`aliases`、`refs`。
- **搜索规则**：标题命中权重最高，其次别名、标签、正文；查询词与别名完全一致时额外加权；多关键词需全部命中；精确匹配为 0 时启用近似匹配。因此新条目写好 `aliases` 是提升可搜性的关键。

改完后运行校验与语法检查：

```bash
node scripts/validate-data.js
node --check data.js && node --check data-shop.js && node --check data-breeds.js && node --check app.js && node --check sw.js
```

如果改了图标，重新生成（仅用 Node 内置模块）：

```bash
node scripts/make-icons.js
```

> 发布新版本时，把 `sw.js` 顶部的 `CACHE` 版本号（当前 `cat-age-guide-v9`）加一，旧缓存会在用户下次访问时自动清理。修改了被缓存的文件（HTML/CSS/JS/数据）时也要同步加一。

### 本地存储结构

| 键名 | 内容 |
| --- | --- |
| `catguide:profiles` | 档案数组，每项为 `{ id, name, months, checks, createdAt }`，`checks` 是该猫已勾选的待办 id 集合 |
| `catguide:active` | 当前选中的档案 id |
| `catguide:recent` | 最近搜索词数组（最多 8 条） |
| `catguide:theme` | 主题偏好（`light` / `dark`） |
| `catguide:planAge` | 品种喂养方案当前选择的年龄档 id（`kitten0 / kitten2 / kitten4 / junior / adult / mature / senior`） |
| `catguide:planWeight` | 品种喂养方案填写的当前体重（kg，数值；未填为 `null`） |
| `catguide:planBcs` | 当前选择的 BCS 体况评分（1–9 的整数，默认 5） |
| `catguide:vet` | 紧急联系卡（医院名称与电话） |
| `catguide:age`、`catguide:checks` | 单猫旧版遗留键，仅在没有档案数据时用于首次迁移，之后不再写入 |

欢迎提 Issue 或 PR 补充内容、修正错误、改进交互。提交内容前请尽量附上可靠的出处（指南、期刊论文、法规标准或权威机构页面）。

## 内容来源与免责声明

内置的 **126 条**参考来源（完整列表见应用页脚「查看全部参考来源」；核对日期 2026-12-18）。其中 88 条是 2026-12-18 为 46 条症状/养育条目逐条补入的**具体文章页**：Merck Veterinary Manual 猫主人专栏 41 篇、Cornell Feline Health Center「Feline Health Topics」46 篇、高层坠落综合征论文 1 篇，全部逐条以 HTTP 请求核对可访问；原本作为通用兜底的 3 个机构首页来源已删除，毒物、红旗与急救步骤也全部改为具体文章页。

**通用养护与疾病管理（22 条）**

- **生命周期与疫苗**：2021 AAHA/AAFP Feline Life Stage Guidelines；2020 AAHA/AAFP Feline Vaccination Guidelines；2021 AAFP Feline Senior Care Guidelines。
- **环境、行为与就诊**：AAFP/ISFM Feline Environmental Needs Guidelines (2013)；2015 AAHA Canine and Feline Behavior Management Guidelines；2024 AAFP Intercat Tension Guidelines；2022 ISFM/AAFP Cat Friendly Veterinary Environment Guidelines；AAFP/ISFM Feline-Friendly Handling Guidelines (2011)。
- **疾病管理**：ISFM Consensus Guidelines on CKD (2016)；IRIS CKD 分期与治疗建议；Sampaio 等猫尿道梗阻临床研究（2022）；WSAVA Global Dental Guidelines (2020)。
- **营养与选购**：WSAVA Global Nutrition Guidelines；WSAVA「Feeding treats to your cat」宠物主指南；Príncipe 等 10% 零食建议的营养学研究（Vet Sci, 2025）；AAFCO 猫粮营养轮廓；GB/T 31217-2014《全价宠物食品 猫粮》；农业农村部《宠物饲料标签规定》（2018）。
- **行为学小知识**：Todd 猫薄荷反应遗传学研究（J Hered, 1962）。
- **权威机构专题页**：ASPCA《People Foods to Avoid Feeding Your Pets》《Toxic and Non-Toxic Plants》《The Essentials of Essential Oils Around Pets》；Merck 与 Cornell 的来源均为具体文章页（见下）。

**具体文章页（88 条，用于 46 条症状与养育条目、12 条红旗、6 步急救）**

- **Merck Veterinary Manual · Cat Owners（41 篇）**：如 Vomiting in Cats、Disorders of the Esophagus in Cats、Urinary Emergencies in Cats、Sterile Cystitis in Cats、Chronic Kidney Disease in Cats、Feline Respiratory Disease Complex、Ringworm (Dermatophytosis) in Cats、Mite Infestation of Cats、Otitis Externa in Cats、Pyoderma in Dogs and Cats、Behavior Problems in Cats、Treatment of Behavior Problems in Cats、Providing a Litter Box for a Cat、Gastrointestinal Obstruction in Small Animals、General Treatment of Poisoning 等。
- **Cornell Feline Health Center · Feline Health Topics（46 篇）**：如 Vomiting、Diarrhea、Constipation、Anorexia、The Danger of Hairballs、FLUTD、Bladder and Kidney Stones、House Soiling、Aggression、Destructive Behavior、Cats that Lick Too Much、Feline Dental Disease、Gingivostomatitis、Feeding Your Cat、Obesity、Feline Vaccines、Spaying and Neutering、Common Cat Hazards、Poisons、Cognitive Dysfunction、Hepatic Lipidosis、Feline Heat Safety 等。
- **学术论文**：Vnuk 等 Feline high-rise syndrome: 119 cases (1998–2001)（J Feline Med Surg, 2004，doi:10.1016/j.jfms.2003.07.001）。

**品种专题、定量喂养与安全资料（19 条）**

- **能量与喂量计算**：2021 AAHA Nutrition and Weight Management Guidelines for Dogs and Cats（Box 1：RER = 70 × 体重^0.75，MER = RER × 生命阶段系数；猫：绝育成猫 1.2–1.4、未绝育 1.4–1.6、不活跃/易胖 1.0、减重 0.8、生长 <4 月龄 3.0 / ≥4 月龄 2.0）。
- **BCS 与超重比例**：AAHA 2021 Table 2（9 分制 BCS 4–5 理想；BCS 6/7/8/9 分别约超出理想体重 10%/20%/30%/40%）。
- **体况评分**：WSAVA Body Condition Score — Cat（9 分制图表：1 极度消瘦、5 理想、9 重度肥胖；肋骨触感、俯视腰线与侧视腹部上收）。
- **减重速度与风险**：AAHA《Feline Fitness: How to Help Your Cat Lose Weight》（2024）：猫每周减重不应超过体重的 1%–2%，减重过快可诱发肝脂肪变性（hepatic lipidosis）。
- **新生幼猫护理**：Merck Veterinary Manual《Environmental Warmth Required for Neonatal Dogs and Cats》（第 1 周 28.9–31.7℃、第 2–3 周约 26.7℃、第 4 周 20.6–23.9℃）；PDSA《Hand Rearing Kittens》（0–2 周约每 2 小时喂一次、3 周每 3 小时、4 周起引入幼猫粮、6–7 周完成断奶）。
- **饮水**：Merck Veterinary Manual《Nutritional Requirements of Small Animals》（正常总水分摄入约 44–66 ml/kg·日，含食物水分）。
- **毒物与急救**：ASPCA Poison Control《People Foods to Avoid Feeding Your Pets》《Toxic and Non-Toxic Plants》《The Essentials of Essential Oils Around Pets》。
- **品种过敏原**：Sartore 等 Polymorphism Analysis of Ch1 and Ch2 Genes in the Siberian Cat（Vet Sci, 2017）。
- **心肌病**：ACVIM 猫心肌病分类、诊断与管理共识（J Vet Intern Med, 2020，doi:10.1111/jvim.15745）。
- **品种遗传筛查**：Lyons LA. Genetic testing: practical dos and don'ts for cats（J Feline Med Surg, 2024，doi:10.1177/1098612X241303603）。
- **多囊肾**：Schirrer 等 Feline Polycystic Kidney Disease: An Update（Vet Sci, 2021，doi:10.3390/vetsci8110269）。
- **苏格兰折耳**：Malik 等 Osteochondrodysplasia in Scottish Fold cats（Aust Vet J, 1999）与 Velie 等澳大利亚折耳猫骨软骨发育不良患病率研究（BMC Vet Res, 2023）。
- **短头品种面部结构**：Anagrius 等 Facial conformation characteristics in Persian and Exotic Shorthair cats（J Feline Med Surg, 2021）。
- **品种疾病易感**：Gough、Thomas、O'Neill《Breed Predispositions to Disease in Dogs and Cats》第 3 版（Wiley-Blackwell, 2018）。
- **品种特征资料**：CFA Recognized Breeds 品种名录。

**工具假设与指南规则的区分**：干粮 3600–4200 kcal/kg、湿粮 80–100 kcal/100g、饮水 50–60 ml/kg·日 为便于换算的示例/常用估算区间；偏瘦增重热量按标准维持热量 × 1.1–1.2 为工具保守估算，**不是 AAHA 指南系数**；以上均在「数据与计算说明」弹窗中明确标注，实际喂量必须以包装标示的代谢能（ME）与兽医建议为准。

**免责声明**：本项目内容仅供一般养护与选购参考，不能替代执业兽医的诊断与治疗。品种易感疾病只是概率提示，不代表每只猫都会发病；喂养计算中的 RER/MER、克数与饮水量是基于品种体重区间或输入体重的估算起点，需按包装代谢能与体况评分（BCS 5/9）每 2–4 周校准，不是给每只猫的处方。BCS 需要实际触摸肋骨与观察腰线判断，本工具的家庭自评不能替代兽医面诊；BCS 偏离理想、肌肉流失、患病、妊娠、哺乳或减重猫的饮食、用药与治疗请以执业兽医面诊意见为准。链接指向 DOI 或官方页面，部分文献需通过机构数据库访问；如发现来源链接失效或表述与原文不符，请提 Issue 更正。
