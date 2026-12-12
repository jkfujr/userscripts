const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');
const source = readFileSync(join(__dirname, 'clean-tracking-links.user.js'), 'utf8');

function anchor(href) {
    return { nodeType: 1, tagName: 'A', href,
        getAttribute(name) { return this[name]; },
        setAttribute(name, value) { this[name] = value; }
    };
}

function fixture(href = 'https://www.taobao.com/', initial = [], loading = false) {
    const events = {};
    const listen = (name, callback) => { events[name] = callback; };
    const window = { location: { href }, addEventListener: listen };
    const document = {
        readyState: loading ? 'loading' : 'complete',
        addEventListener: listen,
        body: { nodeType: 1, firstElementChild: initial[0], querySelectorAll: () => initial }
    };
    const history = {
        state: { keep: true },
        pushState(state, title, url) { this.state = state; window.location.href = url; },
        replaceState(state, title, url) { this.state = state; window.location.href = url; }
    };
    class Observer {
        constructor(callback) { events.mutate = callback; }
        observe(node, options) {
            assert.equal(node, document.body);
            assert.deepEqual(options.attributeFilter, ['href']);
            assert.ok(options.subtree && options.childList && options.attributes);
        }
    }
    new Function('window', 'document', 'history', 'MutationObserver', source)(window, document, history, Observer);
    return { window, history, events };
}

const chat = 'https://market.m.taobao.com/app/im/chat/index.html';
const uid = 'cntaobao%E5%B0%8F%E7%AC%A6%E9%97%B2%E5%93%81%E5%BA%97';
const original = chat + '?&uid=' + uid + '&gid=&type=web#/';
const expected = chat + '?&uid=' + uid + '#/';

test('Issue #1 and history state', () => {
    const { window, history, events } = fixture(original);
    assert.equal(window.location.href, expected);
    assert.deepEqual(history.state, { keep: true });
    for (const name of ['pushState', 'replaceState']) {
        const state = { name };
        history[name](state, '', original);
        assert.equal(history.state, state);
        assert.equal(window.location.href, expected);
    }
    window.location.href = original;
    events.popstate();
    assert.equal(window.location.href, expected);
});

const bingHome = 'https://www.bing.com/';
const bingQuery = bingHome + 'search?q=%e9%98%bf%e9%87%8c%e4%ba%91';
const bingExamples = [
    [bingHome + '?toWww=1&redig=example', bingHome],
    [bingHome + '?FORM=Z9FD1', bingHome],
    [bingHome + 'search?q=%E9%98%BF%E9%87%8C%E4%BA%91'],
    [bingQuery + '&FPIG=example&first=10', bingQuery + '&first=10'],
    [bingQuery + '&FPIG=example&first=20', bingQuery + '&first=20'],
    [bingQuery + '&FPIG=example&first=11&FORM=PERE', bingQuery + '&first=11'],
    [bingQuery + '&FPIG=example&first=21&FORM=PERE1', bingQuery + '&first=21']
];

for (const [input, result = input] of bingExamples) {
    test('Bing address bar and links ' + input, () => {
        const link = anchor(input);
        const { window, history, events } = fixture(input, [link]);
        assert.equal(window.location.href, result);
        assert.equal(link.href, result);
        for (const name of ['pushState', 'replaceState']) {
            history[name]({ name }, '', input);
            assert.equal(window.location.href, result);
            assert.deepEqual(history.state, { name });
        }
        window.location.href = input;
        events.popstate();
        assert.equal(window.location.href, result);
        link.href = input;
        events.mutate([{ type: 'attributes', target: link }]);
        assert.equal(link.href, result);
        for (const name of ['click', 'auxclick', 'contextmenu']) {
            link.href = input;
            events[name]({ target: link });
            assert.equal(link.href, result);
        }
    });
}

const cases = [
    [chat, 'uid=1&gid=&gid=2&gid&type=web&type=app&spm=x&x=1', 'uid=1&gid=2&type=app&x=1'],
    [chat, 'gid=0&type=%77eb&uid=a&uid=b#/chat?spm=x', 'gid=0&uid=a&uid=b#/chat?spm=x'],
    [chat + '/other', 'gid=&type=web&spm=x', 'gid=&type=web'],
    ['https://s.taobao.com/search', 'q=one%20two&spm=x&page=2', 'q=one%20two&page=2'],
    ['https://buyertrade.taobao.com/detail', 'spm=1&route_to=x&biz_order_id=123', 'route_to=x&biz_order_id=123'],
    ['https://item.taobao.com/item.htm', 'id=1&skuId=2&quantity=3&spm=a', 'id=1&skuId=2&quantity=3'],
    ['https://detail.tmall.com/item.htm', 'id=1&skuId=3&spm=x&seller=5', 'id=1&skuId=3&seller=5'],
    ['https://detail.tmall.hk/item.htm', 'spm=x&id=4&skuId=5', 'id=4&skuId=5'],
    ['https://shop.tmall.com/', 'catId=4&spm=x#tab', 'catId=4#tab'],
    ['https://www.goofish.com/item', 'id=4&spm=a&foo=%2f%20~&foo=4+5&spm=b', 'id=4&foo=%2f%20~&foo=4+5'],
    ['http://m.goofish.com:8080/search', 'spm&q=a%26b&%73pm=2&bad=%ZZ', 'q=a%26b&bad=%ZZ'],
    ['https://www.baidu.com/s', 'wd=x&q=y&pn=10&rn=20&rsv_pq=a&rsv_t=b&ie=utf8', 'wd=x&q=y&pn=10&rn=20&ie=utf8'],
    [bingHome, 'toWww=1&setlang=zh-cn&redig=a&form=B&cvid=c&FORM=A#top', 'setlang=zh-cn&cvid=c#top'],
    ['https://cn.bing.com/', 'FORM=Z9FD1', ''],
    ['https://www.bing.com/search', 'q=x&first=11&filters=a&FORM=PERE&qs=ds', 'q=x&first=11&filters=a'],
    ['https://cn.bing.com/search', 'q=test&cvid=abc&form=A&first=21', 'q=test&first=21'],
    ['https://www.bing.com/search', 'q=x&first=8&FPIG=a', 'q=x&first=8'],
    ['https://www.bing.com/search', 'FPIG=a&first=1&FORM=PQRE', 'first=1'],
    ['https://www.bing.com/search', 'FORM=A&%66irst=21&FPIG=b#end', '%66irst=21#end'],
    ['https://www.bing.com/search', 'q=first&FORM=A#&first=11', 'q=first#&first=11'],
    ['https://www.bing.com/search', 'q=x&filters=a&FORM=A&form=B&cvid=c&pq=p&qs=d&sc=s&redig=r', 'q=x&filters=a&redig=r'],
    ['https://www.bilibili.com/video/BV1', 'p=3&t=12&spm_id_from=x&from_source=x&search_source=x&vt=1&vd_source=y#t=2', 'p=3&t=12#t=2'],
    ['https://bilibili.com/', 'vt=1&vd_source=2#/', '#/'],
    ['https://www.taobao.com/', 'spm=1&spm=2', ''],
    ['https://www.taobao.com/', 'url=https://a.example/?spm=1&spm=2', 'url=https://a.example/?spm=1'],
];
for (const [page, input, output] of cases) {
    test(page + '?' + input, () => {
        const { events } = fixture();
        const link = anchor(page + '?' + input);
        const target = { parentNode: link };
        events.click({ target });
        const result = page + (output && !output.startsWith('#') ? '?' : '') + output;
        assert.equal(link.href, result);
        events.click({ target });
        assert.equal(link.href, result);
    });
}

test('unrelated URLs, hashes and resources remain untouched', () => {
    const { events } = fixture();
    for (const href of [
        'https://www.taobao.com/#/path?spm=1', 'https://nottaobao.com/?spm=1',
        'https://www.taobao.com.evil.example/?spm=x', 'https://www.taobao.com@other.example/?spm=a',
        'https://www.baidu.com/other?rsv_pq=x', 'https://www.bing.com/maps?FORM=A',
        'https://www.taobao.com/?url=https://example.org/?spm=1', 'https://www.goofish.com/?spm_key=a&vt=1',
        'taobao://shop.taobao.com/path?spm=x', 'javascript:void(0)', 'mailto:x@example.org?spm=a'
    ]) {
        const target = anchor(href);
        events.click({ target });
        assert.equal(target.href, href);
    }
    for (const tagName of ['BASE', 'LINK', 'IMG', 'a']) {
        const target = { tagName, href: original };
        events.mutate([{ type: 'attributes', target }]);
        assert.equal(target.href, original);
    }
});

test('initial, nested, dynamic, middle click and context menu', () => {
    const a = anchor(original);
    const { events } = fixture(undefined, [a], true);
    events.DOMContentLoaded();
    assert.equal(a.href, expected);
    const b = anchor(original);
    let scans = 0;
    const root = { nodeType: 1, firstElementChild: b, querySelectorAll() { scans++; return [b]; } };
    events.mutate([{ type: 'childList', addedNodes: [root] }, { type: 'childList', target: root, addedNodes: [b] }]);
    assert.equal(scans, 1);
    assert.equal(b.href, expected);
    for (const name of ['auxclick', 'contextmenu', 'click']) {
        b.href = original;
        events[name]({ target: { parentNode: b } });
        assert.equal(b.href, expected);
    }
    let writes = 0;
    let url = chat + '?gid=9&uid=changed&spm=x';
    const target = anchor(url);
    Object.defineProperty(target, 'href', { get() { return url; }, set(v) { writes++; url = v; } });
    const mutation = { type: 'attributes', target };
    events.mutate([mutation, mutation]);
    events.mutate([mutation]);
    assert.equal(writes, 1);
    assert.equal(url, chat + '?gid=9&uid=changed');
});
