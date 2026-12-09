/** 极简 DOM 工具集，只覆盖本页面用到的能力，替代原先的 jQuery / util.js / browser.js 依赖。 */

/** 查找单个元素，找不到直接抛错 —— 本页所有结构都是随 HTML 静态下发的。 */
export function need<T extends Element>(selector: string, scope: ParentNode = document): T {
  const el = scope.querySelector<T>(selector);
  if (!el) throw new Error(`缺少必需元素: ${selector}`);
  return el;
}

/** 查找多个元素。 */
export function all<T extends Element>(selector: string, scope: ParentNode = document): T[] {
  return Array.from(scope.querySelectorAll<T>(selector));
}
