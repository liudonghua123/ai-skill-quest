# SkillForge 2026 · AI 技能觉醒

> 一款用游戏方式讲清「AI 技能到底怎么起作用」的互动科普站——为 2026 年最后一天而造。
>
> [English](./README.md)

别再问「AI 会什么」，**亲手给它装上技能**。玩家会拿到 8 个真实翻车现场和 12 张技能卡：组合正确的技能、调节推理温度、运行模拟推理，然后看懂一次回答为什么可靠、又是在哪一步崩掉的。

无需 API Key、无后端、不调用真实模型；所有输出都是围绕真实 AI 工程概念精心编写的模拟结果。

## 功能特性

- **8 个递进关卡** — 从一份被凭空编造的报销条款，到 2026 年终可溯源简报，覆盖 RAG、工具调用、多模态、结构化输出、思维链、长期记忆、上下文工程、安全护栏、Agent 规划与人类在环。
- **12 张可装配技能卡** — 每张都有通俗原理、适用时机、常见误区与关键词，并可在**技能图鉴**中随时查阅。
- **装配解谜机制** — 有限技能槽、技能冲突（例如实时订票场景中静态 RAG 被明确禁用）、`0.0–1.0` 温度滑块、逐条故障诊断与 1–3 星评分。
- **AI 故障博物馆** — 每次装配失误都可能收容一份经典标本（自信的编造、格式漂移、提示词注入、过度授权、模态错配、迷失在中间、记忆污染、高温失控），附触发条件、原理与修复方式。
- **自由沙盒** — 没有标准答案，任意组合技能与温度，观察模拟回答并阅读装配分析。
- **结业证书与本地进度** — 通关全部 8 关解锁 S/A/B/C 评级、导出 PNG 证书、复制战绩；星级、标本与偏好保存在 `localStorage`。
- **年末倒计时** — 首页实时倒计时至 2027 年。
- **可配置界面** — 中英双语、`system` / `light` / `dark` 主题、四种主题色、顶部/侧边导航栏、移动端适配、动态 SVG 背景、全程不使用 emoji。

## 界面预览

![SkillForge 2026 界面预览](./docs/preview.svg)

*矢量界面示意图；运行 `npm run dev` 查看完整可交互版本。*

## 架构说明

纯前端静态站：Vite + React 19、手写 CSS（CSS 变量驱动主题/主题色）、内联动态 SVG。无后端、无外部运行时依赖、无埋点。

```text
.
├── index.html                 # 入口 HTML 与字体
├── public/favicon.svg         # 几何图标
├── docs/preview.svg           # README 界面示意图
├── src/
│   ├── main.jsx               # React 入口
│   ├── App.jsx                # 状态、持久化、主题/语言、导航
│   ├── i18n.js                # 界面文案（zh / en）
│   ├── styles.css             # 主题、主题色、响应式布局与动效
│   ├── data/content.js        # 12 技能、8 关卡、8 标本与判定引擎
│   └── components/
│       ├── Backdrop.jsx       # 漂移浅色光斑、网格、电路 SVG
│       ├── BrainCore.jsx      # 随装配实时点亮的放射状技能总线
│       ├── Icons.jsx          # 手绘 SVG 图标集（无 emoji）
│       ├── Countdown.jsx      # 2027 倒计时
│       ├── PlayView.jsx       # 关卡地图、三栏工作台、沙盒、打字机输出
│       ├── Codex.jsx          # 技能图鉴
│       ├── Museum.jsx         # 故障博物馆
│       ├── Certificate.jsx    # 评级与 Canvas PNG 导出
│       └── Settings.jsx       # 语言、主题、主题色、导航栏、清空进度
└── .github/workflows/deploy.yml  # GitHub Actions → gh-pages
```

内容完全数据驱动：`src/data/content.js` 存放所有双语技能、关卡、标本以及确定性的 `evaluate(level, installed, temperature, lang)` 判定函数。新增关卡只需追加一个包含 `required`、可选 `forbidden`、`temp` 区间与双语叙事字段的对象。

## 本地开发

```bash
npm install
npm run dev          # 开发服务器
npm run build        # 生产构建，输出到 dist/
npm run preview      # 预览生产产物
```

建议使用 Node.js 20+。

## 部署方式

`.github/workflows/deploy.yml` 在推送到 `main` 或手动触发时执行：

1. Checkout + `actions/setup-node`（Node 22，npm 缓存）
2. `npm ci && npm run build`
3. `peaceiris/actions-gh-pages@v4.1.0` 将 `./dist` 发布到 `gh-pages` 分支

新仓库首次使用需在 **Settings → Pages → Build and deployment** 中将 Source 设为 `Deploy from a branch`，分支选 `gh-pages`、目录选 `/ (root)`。

## 贡献指南

欢迎提 Issue 与 PR，尤其适合从这些方向入手：

- 在 `src/data/content.js` 中新增关卡或故障标本（请保持 `zh` / `en` 文案同步）
- 改进无障碍支持、键盘操作或移动端布局
- 修正科普表述不准确之处（建议在 PR 中附来源）

提交 PR 前请运行 `npm run build` 并确认构建通过。

## 许可证

[MIT](./LICENSE) © 2026 liudonghua123
