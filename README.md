# Gumezm 个人引导页

一个简洁的个人导航 / 引导页：打开即展示头像、标语与常用站点入口，点击背景可呼出文章视图（预留），对移动端和主流浏览器做了适配。

仓库地址：<https://cnb.cool/Gumezm/Blog/about>，推送到默认分支后会由 `.cnb.yml` 自动构建并镜像到 GitHub `Gumezm/about`。

旧版纯 HTML/jQuery 实现保留在 `old` 分支。

## 技术栈

- **TypeScript**：页面全部逻辑（原 `js/main.js`、`util.js`、`browser.min.js` 已用 TS 重写）
- **构建**：`tsc` 编译 + 自带打包脚本（`scripts/build.js`）把产物内联进单文件 `dist/index.html`，无运行时依赖
- **CSS**：沿用原版样式（`src/css/`），未做改动

## 目录结构

```
.
├── src/
│   ├── index.html      # 页面模板：头部信息、导航链接，脚本以占位符注入
│   ├── main.ts         # 入口逻辑：hash 视图切换、动画、快捷键
│   ├── dom.ts          # 极简 DOM 工具（替代 jQuery）
│   └── css/            # 样式源码
├── scripts/build.js    # 打包脚本：tsc 产物内联 + 静态资源复制
├── dist/               # 构建产物（提交入库，可直接部署/双击打开）
├── images/  foot/      # 图片与字体资源
├── favicon.ico / favicon.png
├── .cnb.yml            # CNB 构建配置（npm build 后镜像到 GitHub）
├── tsconfig.json / package.json
└── LICENSE
```

## 使用

### 本地开发

```bash
npm install
npm run build   # tsc 编译 + 打包到 dist/
```

改 TypeScript 源码（`src/*.ts` 或 `src/index.html`）后重新构建即可。

### 部署

`dist/index.html` 是自包含的单文件产物（脚本已内联），连同 `dist/` 下的 css、images、foot 一起发布到任意静态站点服务即可，入口为 `dist/index.html`，无需 Node 环境。

推送到默认分支后，CNB 流水线会自动构建并把代码镜像到 GitHub `Gumezm/about`。

## 定制

- **修改标语 / 导航链接**：编辑 `src/index.html` 中 `#header .content` 和 `<nav>` 部分，改完重新构建。
- **更换样式**：主样式在 `src/css/main.css`。
- **更换头像 / 背景**：替换 `images/avatar.png`、`images/background.webp` 等文件；背景图在 `css/main.css` 中引用。
- **更换字体**：`foot/` 存放本地字体，`css/css.css` 负责在线字体定义。

## 核心能力

- 响应式布局，适配桌面、平板和手机
- 基于 hash 的文章视图切换（头部与内容区切换、ESC / 点击背景关闭）
- 禁用 JavaScript 时通过 `noscript.css` 提供可读的降级样式
- 自定义右键 / 复制 / 粘贴 / 剪切 / 选中限制
- 本地字体与图片资源，离线也能保持基本样式

## 许可证

本项目代码与站点内容采用 [MITNC-1.0（MIT + NO CLAUDE）](LICENSE)，Copyright (c) 2026 Gumezm。

页面模板基于 HTML5 UP 的 Dimension，模板依 [CCA 3.0](https://html5up.net/license) 授权；样式声明保留在 `src/css` 文件头部。
