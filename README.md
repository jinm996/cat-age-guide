# 猫生指南 · 搜一搜，猫的事都有答案

一款**以搜索为核心的猫咪养护查询工具**：猫吐黄水、软便、尿闭、黑下巴……输入症状或问题，立刻从「状况处理、养育方法、选购攻略、急救禁忌、成长阶段」里一起找答案。每条内容都附指南与学术参考来源，手机和电脑都能用。

- **搜索优先**：首页就是一个搜索框，支持精确匹配与中文近似匹配，按类型筛选、关键词高亮、记录最近搜索。
- **内容有出处**：内置 22 条参考来源（AAHA/AAFP、ISFM、WSAVA 指南，AAFCO 与国标，2025 年零食研究等），每条内容都可追溯到具体文献或权威机构。
- **手机、电脑都能用**：响应式 Web 应用，支持安装到主屏幕（PWA），装好后没网也能看。
- **零依赖、零构建**：纯 HTML + CSS + 原生 JS，改完刷新即可生效，适合长期维护和社区补充内容。
- **数据只存在本地**：档案、待办、主题、最近搜索、紧急联系人只写入浏览器 `localStorage`，不上传任何数据。

| 搜索首页（桌面） | 搜索首页（手机） |
| --- | --- |
| ![桌面端搜索首页](docs/screenshots/desktop-home.png) | ![手机端搜索首页](docs/screenshots/mobile-home.png) |
| **搜索结果（桌面）** | **选购攻略（桌面）** |
| ![桌面端搜索结果](docs/screenshots/desktop-search.png) | ![桌面端选购攻略](docs/screenshots/desktop-shopping.png) |
| **搜索结果（手机）** | |
| ![手机端搜索结果](docs/screenshots/mobile-search.png) | |

## 功能

1. **统一搜索（首页）**
   - 一个搜索框同时检索：状况处理、养育方法、购物攻略、禁忌清单、就医红旗、急救步骤、成长阶段。
   - 多关键词用空格分隔（AND 匹配）；精确匹配为 0 时自动降级为中文二元组近似匹配，长句如「我家猫一直吐怎么办」也能找到对应条目。
   - 结果按相关度排序，前 3 条自动展开，其余折叠；可按「状况 / 养育 / 购物 / 急救 / 阶段」筛选并显示数量。
   - 关键词高亮；热门搜索与最近搜索（保存在本机，最多 8 条）。
   - 搜索结果可直接跳转：点「查看完整攻略」打开对应购物攻略并定位；点「查看该阶段照护要点」打开对应阶段。
2. **状况与养育知识库（状况页）**
   - 27 条常见状况处理 + 19 条养育方法，共 46 条，覆盖 8 个分类：消化与饮食、泌尿与排泄、呼吸与五官、皮肤与毛发、口腔与牙齿、行为与情绪、日常与照护、急症与外伤。
   - 每条状况按「先做什么 → 这些情况请就医 → 预防与长期养护」组织；养育条目按「要点」组织；均附参考来源链接。
   - 支持分类筛选与「状况处理 / 养育方法」类型筛选。
3. **选购攻略（购物页）**
   - 先讲 6 条选购总原则（认身份、查合规、读配料表、读保证值、按阶段与健康状况选、先试吃再囤货）。
   - 5 篇可操作攻略：**猫粮、猫罐头、猫条、猫零食、猫玩具**。
   - 每篇包含：一句话结论、分节判断标准、下单前快检清单、常见宣传话术与避坑、参考来源。
4. **按月龄养猫（阶段页）**
   - 七个阶段：奶猫期（0–2 月）、免疫期（2–4 月）、换牙期（4–6 月）、青春期（6–12 月）、青年成猫（1–7 岁）、成熟期（7–10 岁）、老年期（10 岁以上），年龄边界对齐 2021 AAHA/AAFP 指南。
   - 输入年龄或拖动滑块，换算人类年龄（15-9-4 规则），给出对应照护要点与可勾选的「本阶段待办」。
   - 多猫档案作为次要功能保留在此页：每只猫独立的年龄与待办进度，支持添加、编辑与删除（二次确认）。
5. **急救与禁忌（急救页）**
   - 12 条必须立刻就医的「红旗信号」、6 步突发情况处理流程、23 项有毒食物/植物/用品清单（按风险等级标注）。
   - 可填写常去的宠物医院与电话，自动保存在本机。
6. **参考来源透明可查**
   - 页脚「查看全部参考来源」弹窗列出全部 22 条文献：指南、论文、法规标准、权威机构，带 DOI 或官方链接。
7. **体验细节**
   - 自动跟随系统深浅色，也可手动切换；手机端五标签底栏导航、桌面端顶部导航。
   - 键盘可操作、有焦点样式、支持 `prefers-reduced-motion`。
   - Service Worker 预缓存全部应用外壳（含 `data-shop.js`），离线可用（仅在 HTTPS 或 localhost 下注册）。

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
├── index.html              页面骨架（搜索 / 状况 / 购物 / 阶段 / 急救 五个标签页 + 两个弹窗）
├── styles.css              全部样式（含深浅色主题与响应式）
├── app.js                  交互逻辑：搜索索引与匹配、卡片渲染、筛选、阶段与档案、主题、PWA 注册
├── data.js                 核心数据：22 条参考来源、7 个阶段、8 个分类、46 条知识库、毒物/急救
├── data-shop.js            购物攻略数据：6 条总原则 + 5 篇攻略
├── manifest.webmanifest    PWA 清单
├── sw.js                   Service Worker 离线缓存
├── icons/                  PWA 与主屏幕图标
├── scripts/
│   └── make-icons.js       零依赖图标生成脚本（Node 内置模块）
├── docs/screenshots/       README 配图
├── LICENSE                 MIT
└── README.md
```

## 补充或修正内容

所有文案都在 `data.js` 与 `data-shop.js` 里，不需要改逻辑代码：

- **新增参考来源**：在 `data.js` 的 `references` 里追加 `{ id, label, detail, url }`，`label` 尽量短（会作为来源 chip 显示），`detail` 写完整引用信息。
- **新增状况 / 养育条目**：在 `data.js` 的 `library` 里追加对象：
  `{ id, kind: 'symptom' | 'care', cat, title, aliases, tags, summary, steps, vet, prevent, refs }`。
  `id` 唯一；`cat` 取 `digestive / urinary / respiratory / skin / oral / behavior / daily / emergency`；`aliases` 决定用户用口语搜索时能否命中（如「猫吐了」「吐黄水」），尽量多写；`refs` 填参考来源 id。
- **新增毒物 / 红旗 / 急救步骤**：分别在 `toxics`、`redFlags`、`emergencySteps` 中追加。
- **修改阶段边界**：同时修改相邻阶段的 `min`、`max`（单位：月龄），保持首尾相接。
- **修改 / 新增购物攻略**：编辑 `data-shop.js` 的 `guides`（`id` 与 `categories` 对应），包含 `verdict`、`sections`、`checklist`、`pitfalls`、`aliases`、`refs`。
- **搜索规则**：标题命中权重最高，其次别名、标签、正文；多关键词需全部命中；精确匹配为 0 时启用近似匹配，因此新条目写好 `aliases` 是提升可搜性的关键。

改完后建议核对：

```bash
node --check data.js && node --check data-shop.js && node --check app.js && node --check sw.js
```

如果改了图标，重新生成（仅用 Node 内置模块）：

```bash
node scripts/make-icons.js
```

> 发布新版本时，把 `sw.js` 顶部的 `CACHE` 版本号（当前 `cat-age-guide-v3`）加一，旧缓存会在用户下次访问时自动清理。修改了被缓存的文件（HTML/CSS/JS/数据）时也要同步加一。

### 本地存储结构

| 键名 | 内容 |
| --- | --- |
| `catguide:profiles` | 档案数组，每项为 `{ id, name, months, checks, createdAt }`，`checks` 是该猫已勾选的待办 id 集合 |
| `catguide:active` | 当前选中的档案 id |
| `catguide:recent` | 最近搜索词数组（最多 8 条） |
| `catguide:theme` | 主题偏好（`light` / `dark`） |
| `catguide:vet` | 紧急联系卡（医院名称与电话） |
| `catguide:age`、`catguide:checks` | 单猫旧版遗留键，仅在没有档案数据时用于首次迁移，之后不再写入 |

欢迎提 Issue 或 PR 补充内容、修正错误、改进交互。提交内容前请尽量附上可靠的出处（指南、期刊论文、法规标准或权威机构页面）。

## 内容来源与免责声明

内置的 22 条参考来源（完整列表见应用页脚「查看全部参考来源」）：

- **生命周期与疫苗**：2021 AAHA/AAFP Feline Life Stage Guidelines；2020 AAHA/AAFP Feline Vaccination Guidelines；2021 AAFP Feline Senior Care Guidelines。
- **环境、行为与就诊**：AAFP/ISFM Feline Environmental Needs Guidelines (2013)；2015 AAHA Canine and Feline Behavior Management Guidelines；2024 AAFP Intercat Tension Guidelines；2022 ISFM/AAFP Cat Friendly Veterinary Environment Guidelines；AAFP/ISFM Feline-Friendly Handling Guidelines (2011)。
- **疾病管理**：ISFM Consensus Guidelines on CKD (2016)；IRIS CKD 分期与治疗建议；Sampaio 等猫尿道梗阻临床研究（2022）；WSAVA Global Dental Guidelines (2020)。
- **营养与选购**：WSAVA Global Nutrition Guidelines；WSAVA「Feeding treats to your cat」宠物主指南；Príncipe 等 10% 零食建议的营养学研究（Vet Sci, 2025）；AAFCO 猫粮营养轮廓；GB/T 31217-2014《全价宠物食品 猫粮》；农业农村部《宠物饲料标签规定》（2018）。
- **行为学小知识**：Todd 猫薄荷反应遗传学研究（J Hered, 1962）。
- **权威机构参考**：ASPCA Animal Poison Control；Merck Veterinary Manual；Cornell Feline Health Center。

**免责声明**：本项目内容仅供一般养护与选购参考，不能替代执业兽医的诊断与治疗。文中的营养数值（如 AAFCO 最低线）与选购标准用于帮助理解标签，不是给每只猫的处方；患病猫咪的饮食、用药与治疗请以执业兽医面诊意见为准。链接指向 DOI 或官方页面，部分文献需通过机构数据库访问。
