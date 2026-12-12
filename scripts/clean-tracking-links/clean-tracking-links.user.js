// ==UserScript==
// @name         精简链接的跟踪代码
// @version      1.5.1
// @description  清理淘宝、天猫、闲鱼、百度、B站和 Bing 链接中的跟踪参数。
// @author       jkfujr
// @include      *.taobao.com/*
// @include      *.tmall.com/*
// @include      *.tmall.hk/*
// @include      *.goofish.com/*
// @include      *www.baidu.com/*
// @include      *.bilibili.com/*
// @include      *.bing.com/*
// @license      GNU GPLv3
// @namespace none
// @homepageURL  https://github.com/jkfujr/userscripts
// @supportURL   https://github.com/jkfujr/userscripts/issues
// @grant        none
// @noframes
// @downloadURL https://update.greasyfork.org/scripts/536553/%E7%B2%BE%E7%AE%80%E9%93%BE%E6%8E%A5%E7%9A%84%E8%B7%9F%E8%B8%AA%E4%BB%A3%E7%A0%81.user.js
// @updateURL https://update.greasyfork.org/scripts/536553/%E7%B2%BE%E7%AE%80%E9%93%BE%E6%8E%A5%E7%9A%84%E8%B7%9F%E8%B8%AA%E4%BB%A3%E7%A0%81.meta.js
// ==/UserScript==

(function() {
    'use strict';

    // 站点规则只定义允许删除的字段。对业务参数不做解码、排序或重写。
    const shopping = new Set(['spm']);
    const video = new Set(['spm_id_from', 'from_source', 'search_source', 'vt', 'vd_source']);
    const baidu = new Set(['rsv_pq', 'rsv_t', 'rsv_spt', 'rsv_iqid', 'rsv_enter', 'rsv_sug3', 'rsv_sug4']);
    const bing = new Set(['FORM', 'form', 'cvid', 'pq', 'qs', 'sc', 'FPIG']);
    const bingHomeParams = new Set(['toWww', 'redig', 'FORM', 'form']);
    // 匹配完整的站点边界，搜索参数只在搜索路径生效。
    const stores = /^https?:\/\/(?:[\w-]+\.)*(?:taobao\.com|tmall\.com|tmall\.hk|goofish\.com)(?::\d+)?\//;
    const bilibiliSite = /^https?:\/\/(?:[\w-]+\.)*bilibili\.com(?::\d+)?\//;
    const baiduSearch = /^https?:\/\/www\.baidu\.com(?::\d+)?\/s\?/;
    const bingSearch = /^https?:\/\/(?:[\w-]+\.)*bing\.com(?::\d+)?\/search\?/;
    const bingHome = /^https?:\/\/(?:[\w-]+\.)*bing\.com(?::\d+)?\/\?/;
    const chatPage = /^https?:\/\/market\.m\.taobao\.com(?::\d+)?\/app\/im\/chat\/index\.html\?/;

    // 单个尾部跟踪字段只需验证对应站点。
    const siteByParam = new Map();
    const siteHandlers = [
        [stores, shopping], [bilibiliSite, video], [baiduSearch, baidu],
        [bingHome, bingHomeParams], [bingSearch, bing]
    ];
    // 共享字段 FORM、form 优先尝试搜索页，未命中时仍按完整站点规则处理。
    for (const [site, params] of siteHandlers) {
        for (const key of params) siteByParam.set(key, site);
    }

    const candidate = new RegExp('[?&](' + [...siteByParam.keys(), 'gid', 'type'].join('|') + ')(?=[=&#]|$)');

    function siteHandler(url) {
        for (const [site, params] of siteHandlers) {
            if (site.test(url)) return params;
        }
    }

    function decodeField(field) {
        if (!field.includes('%')) return field;
        try {
            return decodeURIComponent(field);
        } catch {
            return field;
        }
    }

    function removeTracking(url, query, end, rules, chat) {
        let result = '';
        let keepFrom = query + 1;
        for (let start = query + 1; start < end;) {
            let next = url.indexOf('&', start);
            if (next < 0 || next > end) next = end;
            const offset = url.slice(start, next).indexOf('=');
            const equals = offset < 0 ? next : start + offset;
            const name = decodeField(url.slice(start, equals));
            if (rules.has(name) || (chat && (
                (name === 'gid' && equals >= next - 1) ||
                (name === 'type' && decodeField(url.slice(equals + 1, next)) === 'web')
            ))) {
                // 删除当前字段和一个分隔符，保留其余字段的原始字节及哈希。
                result += url.slice(keepFrom, start);
                keepFrom = next + 1;
            }
            start = next + 1;
        }
        if (keepFrom === query + 1) return url;
        if (keepFrom > end) result = result.slice(0, -1);
        else result += url.slice(keepFrom, end);
        return url.slice(0, query) + (result ? '?' + result : '') + url.slice(end);
    }

    // 常见绝对链接直接匹配。相对地址、大小写和特殊写法交给浏览器解析站点。
    function cleanUrl(url, link) {
        const query = url.indexOf('?');
        if (query < 0) return url;
        const match = candidate.exec(url);
        const encoded = url.includes('%', query);
        if (!match && !encoded) return url;
        const hash = url.indexOf('#');
        if (hash !== -1 && hash < query) return url;
        // 最后一个字段是唯一待删项时，直接截取前缀。
        if (match && !encoded && hash < 0 && match.index >= query &&
            (match.index === query || url[match.index] === '&') &&
            url.indexOf('&', match.index + 1) < 0 && siteByParam.get(match[1])?.test(url)) {
            return url.slice(0, match.index);
        }
        let resolved = url;
        let rules = siteHandler(url);
        if (!rules && link) {
            resolved = link.href;
            rules = siteHandler(resolved);
        }
        if (!rules) return url;
        // 仅缓存需要逐字段检查的链接，简单链接直接跳过比写入缓存更快。
        if (link && resolved === url && lastWrite.get(link) === url) return url;
        const cleaned = removeTracking(url, query, hash < 0 ? url.length : hash, rules, chatPage.test(resolved));
        if (link && resolved === url) {
            // 长列表滚动时限制弱表自身占用，清空缓存不影响清理结果。
            if (++cacheWrites >= 8192) {
                lastWrite = new WeakMap();
                cacheWrites = 0;
            }
            lastWrite.set(link, cleaned);
        }
        return cleaned;
    }

    let lastWrite = new WeakMap();
    let cacheWrites = 0;

    function cleanLink(link) {
        if (link.tagName !== 'A') return;
        const url = link.getAttribute('href');
        if (!url) return;
        const cleaned = cleanUrl(url, link);
        if (cleaned !== url) {
            // 单独的查询串删空后仍需覆盖基地址中的查询参数。
            link.setAttribute('href', url[0] === '?' && (!cleaned || cleaned[0] === '#') ? '?' + cleaned : cleaned);
        }
    }

    function handleLinkClicks() {
        function onLink(event) {
            let target = event.target;
            while (target && target !== document) {
                if (target.tagName === 'A') {
                    cleanLink(target);
                    return;
                }
                target = target.parentNode;
            }
        }
        document.addEventListener('click', onLink, true);
        document.addEventListener('auxclick', onLink, true);
        document.addEventListener('contextmenu', onLink, true);
    }

    function cleanSubtree(node) {
        if (node.nodeType !== 1) return;
        if (node.tagName === 'A') cleanLink(node);
        if (node.firstElementChild) node.querySelectorAll('a[href]').forEach(cleanLink);
    }

    function alreadyScanned(node, roots) {
        while (node) {
            if (roots.has(node)) return true;
            node = node.parentNode;
        }
        return false;
    }

    function observeDOMChanges() {
        const observer = new MutationObserver(function(mutations) {
            const roots = mutations.length > 1 ? new Set() : null;
            for (let i = 0; i < mutations.length; i++) {
                const mutation = mutations[i];
                if (mutation.type === 'attributes') {
                    cleanLink(mutation.target);
                } else {
                    // 父节点已包含这批新增后代时，整棵子树只扫描一次。
                    if (roots && roots.size && alreadyScanned(mutation.target, roots)) continue;
                    const nodes = mutation.addedNodes;
                    for (let j = 0, n = nodes.length; j < n; j++) {
                        const node = nodes[j];
                        if (roots && node.firstElementChild) roots.add(node);
                        cleanSubtree(node);
                    }
                }
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['href']
        });
    }

    function cleanCurrentPageUrl(replaceState) {
        const currentUrl = window.location.href;
        const cleanedUrl = cleanUrl(currentUrl);

        if (currentUrl !== cleanedUrl) {
            replaceState.call(history, history.state, document.title, cleanedUrl);
        }
    }

    function watchUrlChanges() {
        const originalPushState = history.pushState;
        const originalReplaceState = history.replaceState;

        history.pushState = function() {
            const result = originalPushState.apply(this, arguments);
            cleanCurrentPageUrl(originalReplaceState);
            return result;
        };

        history.replaceState = function() {
            const result = originalReplaceState.apply(this, arguments);
            cleanCurrentPageUrl(originalReplaceState);
            return result;
        };

        window.addEventListener('popstate', function() {
            cleanCurrentPageUrl(originalReplaceState);
        });
    }

    function init() {
        cleanCurrentPageUrl(history.replaceState);
        watchUrlChanges();
        handleLinkClicks();
        cleanSubtree(document.body);
        observeDOMChanges();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();
