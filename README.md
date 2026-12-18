# 猫生指南 · 按猫龄养猫

一个打开就能用的养猫小应用：输入猫咪的年龄，立刻知道这个阶段该怎么喂、该打什么疫苗、该注意什么；还内置了养猫注意事项百科、禁忌清单和急救指引。

- **手机、电脑都能用**：响应式 Web 应用，支持安装到主屏幕（PWA），装好后没网也能看。
- **零依赖、零构建**：纯 HTML + CSS + 原生 JS，改完刷新即可生效，适合长期维护和社区补充内容。
- **数据只存在本地**：猫咪档案、待办勾选、主题偏好、紧急联系人只写入浏览器 `localStorage`，不上传任何数据。

| 桌面端 | 手机端 |
| --- | --- |
| ![桌面端首页](docs/screenshots/desktop-home.png) | ![手机端首页](docs/screenshots/mobile-home.png) |

## 功能

1. **多猫档案（首页）**
   - 首页顶部可添加多只猫（名字 + 年龄），点击头像标签即可切换当前查看的猫。
   - 每只猫各自保存年龄与待办勾选进度，互不影响；在「管理档案」里可以编辑名字/年龄或删除档案（删除需二次确认，至少保留一只猫）。
   - 旧版单猫数据首次打开会自动迁移为默认档案「我的猫」，无需手动处理。
2. **年龄定位（首页）**
   - 快捷年龄标签、滑块，或直接输入「几岁几个月」。
   - 换算成人类年龄（猫 1 岁 ≈ 15 岁、2 岁 ≈ 24 岁，之后每猫年 +4 岁）。
   - 给出对应的成长阶段与照护要点，并生成可勾选的「本阶段待办」清单（进度保存在本机）。
3. **七个成长阶段**
   - 奶猫期（0–2 个月）、免疫期（2–4 个月）、换牙期（4–6 个月）、青春期（6–12 个月）、青年成猫（1–7 岁）、成熟期（7–11 岁）、老年期（11 岁以上）。
   - 每个阶段拆分为喂养、医疗、行为、环境安全等板块，附待办清单。
4. **养猫注意事项百科**
   - 25 条主题内容，覆盖饮食喂养、医疗健康、行为心理、居家安全、清洁打理五个分类。
   - 支持关键词搜索（多关键词空格分隔）与分类筛选，命中词高亮。
5. **急救与禁忌**
   - 12 条必须立刻就医的「红旗信号」。
   - 6 步突发情况处理流程（含「不要自行催吐」等关键提醒）。
   - 23 项有毒食物、植物与常见危险物品清单，按风险等级标注。
   - 可填写常去的宠物医院与电话，自动保存在本机。
6. **体验细节**
   - 自动跟随系统深浅色，也可手动切换。
   - 键盘可操作、有焦点样式、支持 `prefers-reduced-motion`。
   - Service Worker 离线缓存（仅在 HTTPS 或 localhost 下注册）。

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
├── index.html              页面骨架（四个标签页 + 顶栏 + 底栏）
├── styles.css              全部样式（含深浅色主题与响应式）
├── app.js                  交互逻辑：年龄换算、渲染、搜索、待办、主题、PWA 注册
├── data.js                 全部内容数据（阶段、百科、毒物、红旗信号、急救步骤）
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

所有文案都在 `data.js` 里，不需要改逻辑代码：

- **修改阶段要点**：编辑 `stages[].sections[].items`，`icon` 可选 `bowl`、`medical`、`heart`、`paw`、`shield`、`droplet`。
- **新增待办**：在对应阶段的 `checklist` 里增加 `{ "id": "唯一-id", "text": "内容" }`。`id` 必须全局唯一，因为勾选状态按它保存。
- **新增百科条目**：在 `notes` 里追加对象：`id` 唯一，`cat` 取 `feeding / health / behavior / safety / grooming`，`points` 为要点数组，`tags` 用于搜索。
- **新增毒物**：在 `toxics` 里追加，`group` 取 `food / plant / other`，`level` 取 `high / mid / watch`。
- **调整阶段边界**：同时修改该阶段的 `min`、`max`（单位：月龄）并保持相邻阶段首尾相接。

改完后建议核对：

```bash
node --check data.js && node --check app.js && node --check sw.js
```

如果改了图标，重新生成（仅用 Node 内置模块）：

```bash
node scripts/make-icons.js
```

> 发布新版本时，把 `sw.js` 顶部的 `CACHE` 版本号（如 `cat-age-guide-v2` → `v3`）加一，旧缓存会在用户下次访问时自动清理。

### 本地存储结构

| 键名 | 内容 |
| --- | --- |
| `catguide:profiles` | 档案数组，每项为 `{ id, name, months, checks, createdAt }`，`checks` 是该猫已勾选的待办 id 集合 |
| `catguide:active` | 当前选中的档案 id |
| `catguide:theme` | 主题偏好（`light` / `dark`） |
| `catguide:vet` | 紧急联系卡（医院名称与电话） |
| `catguide:age`、`catguide:checks` | 单猫旧版遗留键，仅在没有档案数据时用于首次迁移，之后不再写入 |

欢迎提 Issue 或 PR 补充内容、修正错误、改进交互。提交内容前请尽量附上可靠的出处。

## 内容来源与免责声明

- 疫苗接种时间表主要参考 **2020 AAHA/AAFP Feline Vaccination Guidelines**（幼猫 6–8 周龄起首针、间隔 3–4 周至 16 周龄以上；成猫核心疫苗加强间隔）。
- 生命阶段划分与猫龄换算主要参考 **2021 AAHA/AAFP Feline Life Stage Guidelines** 与 AVMA 常用的「15-9-4」换算规则。
- 其余内容整理自公开的兽医科普与常见养护共识，每个阶段的细分（如 0–2、2–4、4–6 月龄）是为了方便日常照护而做的实用划分。

**免责声明**：本项目内容仅供一般养护参考，不能替代执业兽医的诊断与治疗。猫咪出现不适，请及时就医；具体免疫程序、驱虫方案与用药请以兽医面诊意见为准。

## License

[MIT](LICENSE)
