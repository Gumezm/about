import { all, need } from './dom';
const body = document.body;
const header = need('#header');
const nav = need('#header nav');
const main = need('#main');
/** 视图切换动画时长，需与 css/main.css 中的过渡时间保持一致。 */
const DELAY = 325;
/** 动画锁：切换进行中时忽略新的切换请求，与原 main.js 行为一致。 */
let locked = false;
const articles = all('#main > article');
/** 判断哪个断点下需要触发 IE flexbox min-height 修复。原版对 IE 全系生效，这里同等保留。 */
function isLegacyFlexboxBrowser() {
    return /^ie\b/.test(navigator.userAgent.toLowerCase());
}
/** 显示指定文章。initial 为 true 时跳过过渡动画（用于带 hash 的首次加载）。 */
function show(id, initial = false) {
    const article = articles.find((el) => el.id === id);
    // 没有匹配的文章，直接忽略。
    if (!article)
        return;
    const speedThrough = locked || initial;
    if (speedThrough) {
        body.classList.add('is-switching', 'is-article-visible');
        articles.forEach((el) => el.classList.remove('active'));
        header.style.display = 'none';
        main.style.display = '';
        article.style.display = '';
        article.classList.add('active');
        locked = false;
        window.setTimeout(() => body.classList.remove('is-switching'), initial ? 1000 : 0);
        return;
    }
    locked = true;
    const unlock = () => window.setTimeout(() => (locked = false), DELAY);
    if (body.classList.contains('is-article-visible')) {
        // 已有文章可见：仅交换文章内容。
        const current = articles.find((el) => el.classList.contains('active'));
        if (current)
            current.classList.remove('active');
        window.setTimeout(() => {
            if (current)
                current.style.display = 'none';
            article.style.display = '';
            window.setTimeout(() => {
                article.classList.add('active');
                window.scrollTo(0, 0);
                unlock();
            }, 25);
        }, DELAY);
    }
    else {
        // 首次打开文章视图。
        body.classList.add('is-article-visible');
        window.setTimeout(() => {
            header.style.display = 'none';
            main.style.display = '';
            article.style.display = '';
            window.setTimeout(() => {
                article.classList.add('active');
                window.scrollTo(0, 0);
                unlock();
            }, 25);
        }, DELAY);
    }
}
/** 隐藏当前文章，回到引导页。pushState 为 true 时在历史里额外压一条空 hash 记录。 */
function hide(pushState = false) {
    const article = articles.find((el) => el.classList.contains('active'));
    if (!body.classList.contains('is-article-visible'))
        return;
    if (pushState)
        window.history.pushState(null, '', '#');
    const speedThrough = locked;
    if (speedThrough) {
        body.classList.add('is-switching');
        if (article) {
            article.classList.remove('active');
            article.style.display = 'none';
        }
        main.style.display = 'none';
        header.style.display = '';
        body.classList.remove('is-article-visible', 'is-switching');
        window.scrollTo(0, 0);
        locked = false;
        return;
    }
    locked = true;
    if (article)
        article.classList.remove('active');
    window.setTimeout(() => {
        if (article)
            article.style.display = 'none';
        main.style.display = 'none';
        header.style.display = '';
        window.setTimeout(() => {
            body.classList.remove('is-article-visible');
            window.scrollTo(0, 0);
            window.setTimeout(() => (locked = false), DELAY);
        }, 25);
    }, DELAY);
}
function init() {
    var _a;
    // 100ms 后摘掉 is-preload，让 header 的入场动画跑起来（与原版一致）。
    window.setTimeout(() => body.classList.remove('is-preload'), 100);
    // IE flexbox min-height bug 修复：内容溢出时放开高度限制。
    if (isLegacyFlexboxBrowser()) {
        const wrapper = need('#wrapper');
        const fix = () => {
            wrapper.style.height = wrapper.scrollHeight > window.innerHeight ? 'auto' : '100vh';
        };
        let timer = 0;
        window.addEventListener('resize', () => {
            window.clearTimeout(timer);
            timer = window.setTimeout(fix, 250);
        });
        fix();
    }
    // 偶数个导航项时给中间位置加对齐标记，供 main.css 的 use-middle 样式使用。
    const items = all('#header nav li');
    if (items.length > 0 && items.length % 2 === 0) {
        nav.classList.add('use-middle');
        (_a = items[items.length / 2]) === null || _a === void 0 ? void 0 : _a.classList.add('is-middle');
    }
    // 每篇文章挂一个关闭按钮，点击相当于清空 hash。
    articles.forEach((article) => {
        const close = document.createElement('div');
        close.className = 'close';
        close.textContent = 'Close';
        close.addEventListener('click', () => {
            window.location.hash = '';
        });
        article.appendChild(close);
        // 点击文章内部不冒泡到 body，避免误触发关闭。
        article.addEventListener('click', (event) => event.stopPropagation());
    });
    body.addEventListener('click', () => {
        if (body.classList.contains('is-article-visible'))
            hide(true);
    });
    window.addEventListener('keyup', (event) => {
        if (event.key === 'Escape' && body.classList.contains('is-article-visible'))
            hide(true);
    });
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash;
        if (hash === '' || hash === '#') {
            hide();
        }
        else if (hash.length > 1 && articles.some((el) => el.id === hash.slice(1))) {
            show(hash.slice(1));
        }
    });
    // 防止 hashchange 把页面滚回顶部（现代浏览器方案，原版的旧浏览器降级分支不再保留）。
    if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
    }
    // 初始状态隐藏文章视图。
    main.style.display = 'none';
    articles.forEach((el) => (el.style.display = 'none'));
    // 带 hash 打开页面时直接进入对应文章。
    if (window.location.hash !== '' && window.location.hash !== '#') {
        window.addEventListener('load', () => show(window.location.hash.slice(1), true));
    }
}
init();
