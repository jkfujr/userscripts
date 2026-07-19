// ==UserScript==
// @name         精简链接的跟踪代码
// @version      1.4.1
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

    function isDomain(hostname, domain) {
        return hostname === domain || hostname.endsWith('.' + domain);
    }

    /**
     * 只保留指定查询参数，并保留原有哈希。
     * @param {string} url 原始 URL
     * @param {Array<string>} paramsToKeep 要保留的参数名
     * @return {string} 清理后的 URL
     */
    function keepOnlyParams(url, paramsToKeep) {
        var urlObj = new URL(url);
        var allowedParams = new Set(paramsToKeep);

        Array.from(urlObj.searchParams.keys()).forEach(function(paramName) {
            if (!allowedParams.has(paramName)) {
                urlObj.searchParams.delete(paramName);
            }
        });

        return urlObj.href;
    }

    /**
     * 删除指定查询参数，并保留其他参数和原有哈希。
     * @param {string} url 原始 URL
     * @param {Array<string>} paramsToRemove 要删除的参数名
     * @return {string} 清理后的 URL
     */
    function removeParams(url, paramsToRemove) {
        var urlObj = new URL(url);
        var changed = false;

        paramsToRemove.forEach(function(paramName) {
            if (urlObj.searchParams.has(paramName)) {
                urlObj.searchParams.delete(paramName);
                changed = true;
            }
        });

        return changed ? urlObj.href : url;
    }

    var siteHandlers = {
        'item.taobao.com': function(url) {
            return keepOnlyParams(url, ['id', 'skuId']);
        },

        'detail.tmall.com': function(url) {
            return keepOnlyParams(url, ['id', 'skuId']);
        },

        'detail.tmall.hk': function(url) {
            return keepOnlyParams(url, ['id', 'skuId']);
        },

        'buyertrade.taobao.com': function(url) {
            return keepOnlyParams(url, ['route_to']);
        },

        'tmall.com': function(url) {
            var urlObj = new URL(url);
            var isHomePage = urlObj.pathname === '/' || urlObj.pathname === '';

            if (isHomePage && isDomain(urlObj.hostname, 'tmall.com')) {
                urlObj.search = '';
                return urlObj.href;
            }

            return url;
        },

        'www.goofish.com': function(url) {
            var urlObj = new URL(url);

            if (urlObj.pathname === '/item') {
                return keepOnlyParams(url, ['id']);
            }

            return removeParams(url, ['spm']);
        },

        'bilibili.com': function(url) {
            var trackingParams = ['spm_id_from', 'from_source', 'search_source', 'vt'];
            return removeParams(url, trackingParams);
        },

        'www.baidu.com': function(url) {
            var urlObj = new URL(url);

            if (urlObj.searchParams.has('wd')) {
                return keepOnlyParams(url, ['wd']);
            }
            if (urlObj.searchParams.has('q')) {
                return keepOnlyParams(url, ['q']);
            }

            return url;
        },

        'www.bing.com': function(url) {
            var urlObj = new URL(url);

            if (urlObj.searchParams.has('q')) {
                return keepOnlyParams(url, ['q']);
            }

            urlObj.search = '';
            return urlObj.href;
        }
    };

    /**
     * 清理 URL 中不必要的参数。
     * @param {string} url 需要清理的 URL
     * @return {string} 清理后的 URL
     */
    function cleanUrl(url) {
        try {
            var urlObj = new URL(url);
            var hostname = urlObj.hostname;

            for (var siteDomain in siteHandlers) {
                if (isDomain(hostname, siteDomain)) {
                    return siteHandlers[siteDomain](url);
                }
            }

            if (isDomain(hostname, 'taobao.com')) {
                urlObj.search = '';
                return urlObj.href;
            }

            return url;
        } catch (error) {
            console.error('清理 URL 时出错：', error);
            return url;
        }
    }

    function cleanLink(link) {
        if (!link || !link.href) {
            return;
        }

        var originalHref = link.href;
        var cleanedHref = cleanUrl(originalHref);

        if (cleanedHref !== originalHref) {
            link.href = cleanedHref;
        }
    }

    function handleLinkClicks() {
        document.addEventListener('click', function(event) {
            var target = event.target;

            while (target && target !== document) {
                if (target.nodeType === 1 && target.tagName === 'A') {
                    cleanLink(target);
                    return;
                }
                target = target.parentNode;
            }
        }, true);
    }

    function cleanAddedNode(node) {
        if (node.nodeType !== 1) {
            return;
        }

        if (node.tagName === 'A') {
            cleanLink(node);
        }

        node.querySelectorAll('a[href]').forEach(cleanLink);
    }

    function observeDOMChanges() {
        var observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'childList') {
                    mutation.addedNodes.forEach(cleanAddedNode);
                } else if (mutation.type === 'attributes') {
                    cleanLink(mutation.target);
                }
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['href']
        });
    }

    function cleanCurrentPageUrl(replaceState) {
        var currentUrl = window.location.href;
        var cleanedUrl = cleanUrl(currentUrl);

        if (currentUrl !== cleanedUrl) {
            replaceState.call(history, history.state, document.title, cleanedUrl);
        }
    }

    function watchUrlChanges() {
        var originalPushState = history.pushState;
        var originalReplaceState = history.replaceState;

        history.pushState = function() {
            var result = originalPushState.apply(this, arguments);
            cleanCurrentPageUrl(originalReplaceState);
            return result;
        };

        history.replaceState = function() {
            var result = originalReplaceState.apply(this, arguments);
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
        observeDOMChanges();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();
