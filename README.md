# Gumezm 个人引导页

一个简洁的个人导航 / 引导页：打开即展示头像、标语与常用站点入口，点击背景可呼出文章视图（预留），对移动端和主流浏览器做了适配。

仓库地址：<https://cnb.cool/Gumezm/Blog/about>，推送到默认分支后会由 `.cnb.yml` 自动镜像到 GitHub `Gumezm/about`。

## 技术栈

纯静态站点，无需构建工具或包管理器：

- HTML5 + CSS3，模板基于 HTML5 UP 的 [Dimension](https://html5up.net/dimension)
- jQuery 3（随仓库提供）
- 自托管字体（Noto Sans SC、霞鹜文楷、Jura）与本地图片资源

## 目录结构

```
.
├── index.html          # 页面入口：头部信息、导航链接、脚本引用
├── css/
│   ├── main.css        # 页面主样式（基于 Dimension）
│   ├── css.css         # Source Sans Pro 字体定义
│   └── noscript.css    # 禁用 JavaScript 时的降级样式
├── js/
│   ├── jquery.min.js   # jQuery
│   ├── browser.min.js  # 浏览器检测
│   ├── breakpoints.min.js # 响应式断点
│   ├── util.js         # Dimension 工具函数
│   └── main.js         # 导航切换与动画逻辑
├── images/             # 头像与背景图
├── foot/               # 本地字体文件
├── favicon.ico / favicon.png # 站点图标
├── .cnb.yml            # CNB 构建配置（推送镜像到 GitHub）
└── LICENSE             # MIT 许可证
```

## 安装与使用

### 本地预览

直接双击 `index.html` 即可在浏览器打开；或用任意静态服务器托管，例如：

```bash
# Python 3
python3 -m http.server 8000
# 然后访问 http://localhost:8000
```

### 部署

仓库只产出静态文件，可托管在任意静态站点服务（CNB Pages、GitHub Pages、Netlify 等）：

1. 将仓库内容发布为站点根目录；
2. 入口文件为 `index.html`；
3. 无需安装依赖、无需编译。

推送到默认分支后，CNB 流水线会自动把代码镜像到 GitHub `Gumezm/about`，可用于 GitHub Pages 发布。

## 定制

- **修改标语 / 导航链接**：编辑 `index.html` 中 `#header .content` 和 `<nav>` 部分。
- **更换样式**：主样式在 `css/main.css`，响应式断点与动画逻辑在 `js/main.js`。
- **更换头像 / 背景**：替换 `images/avatar.png`、`images/background.webp` 等文件；背景图在 `css/main.css` 中引用。
- **更换字体**：`foot/` 存放本地字体，`css/css.css` 负责在线字体定义。

## 核心能力

- 响应式布局，适配桌面、平板和手机
- 基于 hash 的文章视图切换（头部与内容区切换、ESC / 点击背景关闭）
- 禁用 JavaScript 时通过 `noscript.css` 提供可读的降级样式
- 自定义右键 / 复制 / 粘贴 / 剪切 / 选中限制
- 本地字体与图片资源，离线也能保持基本样式

## 许可证

本项目代码与站点内容采用 [MIT License](LICENSE)，Copyright (c) 2026 Gumezm。

页面模板基于 HTML5 UP 的 Dimension，模板依 [CCA 3.0](https://html5up.net/license) 授权；相关声明保留在 `css` 与 `js` 文件头部。
