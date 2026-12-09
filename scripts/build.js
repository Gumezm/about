/**
 * 打包脚本：
 * 1. 把 dist/js 下 tsc 的编译产物按依赖顺序拼成一个 IIFE，内联进 src/index.html 生成 dist/index.html；
 * 2. 复制 CSS、图片、字体等静态资源到 dist，目录结构与源码保持一致。
 */
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');

const body = ['dom.js', 'main.js']
  .map((name) => {
    let code = fs.readFileSync(path.join(dist, 'js', name), 'utf8');
    // tsc 输出顶层的 import/export 语句，浏览器直接跑会报错；拼接后模块边界自然消失。
    code = code.replace(/^export\s+/gm, '');
    code = code.replace(/^import\s+\{[^}]*\}\s+from\s+'\.\/dom';\s*$/m, '');
    return `// ===== ${name} =====\n${code}`;
  })
  .join('\n\n');

const scripts = `(function () {\n'use strict';\n\n${body}\n})();`;

const html = fs.readFileSync(path.join(root, 'src', 'index.html'), 'utf8');
fs.writeFileSync(path.join(dist, 'index.html'), html.replace('\t\t<!-- INLINE_SCRIPTS -->', scripts));

fs.cpSync(path.join(root, 'src/css'), path.join(dist, 'css'), { recursive: true });
for (const dir of ['images', 'foot']) {
  fs.cpSync(path.join(root, dir), path.join(dist, dir), { recursive: true });
}
for (const file of ['favicon.ico', 'favicon.png']) {
  fs.copyFileSync(path.join(root, file), path.join(dist, file));
}

console.log('dist/index.html 生成完毕');
