// 从仓库根目录运行 node scripts/clean-tracking-links/benchmark.js。
// 比较同一批输入的首次 MutationObserver 回调，校验输出不计入耗时。
const { execFileSync } = require('node:child_process');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const assert = require('node:assert/strict');

const filename = 'clean-tracking-links.user.js';
const before = execFileSync('git', ['show', '7efe0b5:scripts/clean-tracking-links/' + filename],
    { cwd: __dirname, encoding: 'utf8' });
const after = readFileSync(join(__dirname, filename), 'utf8');
const size = 6000;

function observer(source) {
    let callback;
    class Observer {
        constructor(cb) { callback = cb; }
        observe() {}
    }
    const window = { location: { href: 'https://www.taobao.com/' }, addEventListener() {} };
    const document = { readyState: 'complete', body: { nodeType: 1 }, addEventListener() {} };
    new Function('window', 'document', 'history', 'MutationObserver', source)(window, document, {}, Observer);
    return callback;
}

class Anchor {
    constructor(href) {
        this.nodeType = 1;
        this.tagName = 'A';
        this.href = href;
    }
    getAttribute(key) { return this[key]; }
    setAttribute(key, value) { this[key] = value; }
    querySelectorAll() { return []; }
}

const pages = [
    ['https://www.bilibili.com/video/BV', '?p=1&t=20', '&spm_id_from=23'],
    ['https://www.goofish.com/item?id=', '', '&spm=x'],
    ['https://item.taobao.com/item.htm?id=', '&skuId=4', '&spm=y'],
    ['https://www.baidu.com/s?wd=', '', '&rsv_pq=x'],
    ['https://www.bing.com/search?q=', '', '&FORM=PERE'],
    ['https://detail.tmall.com/item.htm?id=', '', '&spm=x']
];

function sample(kind, callback) {
    const anchors = [], expected = [];
    for (let i = 0; i < size; i++) {
        const [prefix, suffix, tracking] = pages[kind === 'nested' ? 2 : i % pages.length];
        const clean = kind === 'noQuery' ? pages[0][0] + i : prefix + i + suffix;
        expected.push(clean);
        anchors.push(new Anchor(kind === 'clean' || kind === 'noQuery' ? clean : clean + tracking));
    }
    const root = { nodeType: 1, tagName: 'DIV', firstElementChild: anchors[0], querySelectorAll: () => anchors };
    const records = [{ type: 'childList', target: root, addedNodes: anchors }];
    if (kind === 'nested') records.unshift({ type: 'childList', addedNodes: [root] });
    const start = performance.now();
    callback(records);
    const elapsed = performance.now() - start;
    for (let i = 0; i < size; i++) assert.equal(anchors[i].href, expected[i]);
    return elapsed;
}

const callbacks = [observer(before), observer(after)];
for (const kind of ['noQuery', 'clean', 'tracked', 'nested']) {
    const runs = [[], []];
    for (let i = 0; i < 26; i++) {
        for (const index of [i % 2, 1 - i % 2]) {
            const elapsed = sample(kind, callbacks[index]);
            if (i >= 5) runs[index].push(elapsed);
        }
    }
    for (const times of runs) times.sort((a, b) => a - b);
    const [old, current] = runs;
    console.log(kind, 'median/p95 ms', old[10].toFixed(3), old[19].toFixed(3), '->',
        current[10].toFixed(3), current[19].toFixed(3), 'median speedup', (old[10] / current[10]).toFixed(2) + 'x');
}
