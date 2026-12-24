# Reelroom — YYC3-Movie-Creator

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-Movie-Creator/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Movie-Creator/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-56%25-yellow)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

Reelroom 是一个「观看 + 创作」流媒体原型：Discover/Movies/Shows/Watchlist 四栏浏览内置演示目录（含 Blender 基金会 CC BY 3.0 开源影片 Sintel 与本地 mp4/webp 媒体），My Studio 提供电影/剧集项目草稿——概念、分场笔记与本地视频试看（blob URL）。React 19 + Vite 8 + Tailwind CSS 4。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **四栏浏览**（`src/App.tsx`）：Discover（特色 + 趋势网格）、Movies / Shows 按类型过滤、Watchlist 收藏管理，全局搜索实时过滤。
- **标题详情页**：海报（`public/media/*.webp`）、元数据、简介、收藏开关与播放器（本地 mp4 / Sintel YouTube 外链）。
- **My Studio 创作流**：创建 Movie/Series 项目草稿（标题、格式、概念、分场标题与笔记），保存至项目列表，可继续编辑。
- **本地视频试看**：`<input type="file">` 选择视频后以 `URL.createObjectURL` 生成 blob URL 播放，卸载时统一 `revokeObjectURL`。
- **纯前端状态**：片单与项目草稿仅存组件内存，无账号、无持久化。
- **目录数据内联**：演示片目与简介在 `src/App.tsx` 中静态定义，Sintel 明确署名 CC BY 3.0。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html #root → src/main.tsx"] --> B["src/App.tsx 视图状态机"]
    B --> C["Discover / Movies / Shows / Watchlist"]
    B --> D["标题详情 + 播放器"]
    B --> E["My Studio 草稿编辑器"]
    F["public/media/*.webp+mp4"] --> D
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`），标题 Reelroom — Watch and Create |
| `src/main.tsx` | React 19 StrictMode 入口 |
| `src/App.tsx` | 目录数据、视图路由、详情页、Studio 草稿编辑与 blob 视频管理 |
| `public/media/` | 演示海报（webp）与预告（mp4），Sintel 外链至 YouTube |
| `src/index.css` | Tailwind CSS 4 样式 |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 无账号、无后端、无追踪；片单与草稿仅存组件状态，刷新即重置。
- 上传视频仅以本地 blob URL 播放，绝不发送到服务器，卸载时回收。
- 内置媒体为静态资源；唯一外链是署名 CC BY 3.0 的 Sintel 影片。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-movie-creator/README.md) · [架构说明](./docs/yyc3-movie-creator/yyc3-movie-creator-架构说明.md) · [快速开始与构建测试](./docs/yyc3-movie-creator/yyc3-movie-creator-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-movie-creator/yyc3-movie-creator-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [English](#english) | English README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。（Sintel 影片内容版权归 Blender Foundation，CC BY 3.0。）

---

## English

Reelroom is a "watch and create" streaming prototype: Discover/Movies/Shows/Watchlist browsing over a bundled demo catalog (including the Blender Foundation's CC BY 3.0 open movie Sintel with local mp4/webp media), plus a My Studio area for movie/series project drafts — concept, per-scene notes, and local video preview (blob URLs). React 19 + Vite 8 + Tailwind CSS 4. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **Four-pane browsing** (`src/App.tsx`): Discover (feature + trending grid), Movies / Shows filtered by type, Watchlist management, and live global search filtering.
- **Title detail page**: artwork (`public/media/*.webp`), metadata, synopsis, watchlist toggle, and a player (local mp4 / Sintel YouTube link).
- **My Studio flow**: create Movie/Series project drafts (title, format, concept, scene titles and notes), save them to a project list, and keep editing.
- **Local video preview**: `<input type="file">` picks a video that plays via `URL.createObjectURL` blob URLs, all revoked on unmount.
- **Front-end-only state**: watchlists and drafts live in component memory — no accounts, no persistence.
- **Inline catalog**: demo titles and synopses are statically defined in `src/App.tsx`; Sintel is explicitly credited CC BY 3.0.

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html #root → src/main.tsx"] --> B["src/App.tsx view state machine"]
    B --> C["Discover / Movies / Shows / Watchlist"]
    B --> D["Title detail + player"]
    B --> E["My Studio draft editor"]
    F["public/media/*.webp+mp4"] --> D
```

### Security / Privacy

- No accounts, no backend, no tracking; watchlists and drafts stay in component state and reset on refresh.
- Uploaded videos play only as local blob URLs — never sent to a server, revoked on unmount.
- Bundled media is static; the only external link is the credited CC BY 3.0 Sintel film.

### License

MIT — see [LICENSE](LICENSE). (The Sintel film content is © Blender Foundation, CC BY 3.0.)

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
