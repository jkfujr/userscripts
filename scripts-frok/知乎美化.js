// ==UserScript==
// @name         知乎美化
// @version      1.5.21
// @author       X.I.U
// @description  宽屏显示、暗黑模式（4种）、暗黑模式跟随浏览器、屏蔽首页活动广告、隐藏文章开头大图、调整图片最大高度、向下翻时自动隐藏顶栏
// @match        *://www.zhihu.com/*
// @match        *://zhuanlan.zhihu.com/*
// @exclude      https://www.zhihu.com/signin*
// @icon         data:image/png;base64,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
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_openInTab
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_notification
// @sandbox      JavaScript
// @license      GPL-3.0 License
// @run-at       document-start
// @namespace    https://greasyfork.org/scripts/412212
// @supportURL   https://github.com/XIU2/UserScript
// @homepageURL  https://github.com/XIU2/UserScript
// @downloadURL https://update.greasyfork.org/scripts/412212/%E7%9F%A5%E4%B9%8E%E7%BE%8E%E5%8C%96.user.js
// @updateURL https://update.greasyfork.org/scripts/412212/%E7%9F%A5%E4%B9%8E%E7%BE%8E%E5%8C%96.meta.js
// ==/UserScript==

(function() {
    'use strict';

    const STYLE_ID = 'zhihu-beautification-style';
    const HEADER_HIDDEN_CLASS = 'zhihu-beautification-header-hidden';
    const THEME_RELOAD_KEY = 'zhihu-beautification-theme-reload-v2';
    let activeCss = '';
    let styleMountScheduled = false;
    const menuDefinitions = [
        {key: 'menu_widescreenDisplay', label: '宽屏显示', tip: '勾选 = 该页面开启宽屏显示（刷新后查看效果）', defaultValue: ''},
        {key: 'menu_widescreenDisplayIndex', label: '首页', tip: '宽屏显示', defaultValue: true},
        {key: 'menu_widescreenDisplayQuestion', label: '问题页', tip: '宽屏显示', defaultValue: true},
        {key: 'menu_widescreenDisplaySearch', label: '搜索页、话题页、圈子', tip: '宽屏显示', defaultValue: true},
        {key: 'menu_widescreenDisplayCollection', label: '收藏页', tip: '宽屏显示', defaultValue: true},
        {key: 'menu_widescreenDisplayPost', label: '文章页', tip: '宽屏显示', defaultValue: false},
        {key: 'menu_widescreenDisplayPeople', label: '用户主页', tip: '用户主页', defaultValue: false},
        {key: 'menu_widescreenDisplayWidth', label: '宽屏宽度', tip: '宽屏宽度 (默认 1000)', defaultValue: '1000'},
        {key: 'menu_darkMode', label: '暗黑模式', tip: '暗黑模式', defaultValue: true},
        {key: 'menu_darkModeType', label: '暗黑模式切换（1~4）', tip: '暗黑模式切换', defaultValue: 1},
        {key: 'menu_darkModeAuto', label: '暗黑模式跟随浏览器', tip: '暗黑模式跟随浏览器', defaultValue: false},
        {key: 'menu_picHeight', label: '调整图片最大高度', tip: '调整图片最大高度', defaultValue: true},
        {key: 'menu_postimg', label: '隐藏文章开头大图', tip: '隐藏文章开头大图', defaultValue: true},
        {key: 'menu_hideTitle', label: '向下翻时自动隐藏顶栏', tip: '向下翻时自动隐藏顶栏', defaultValue: true}
    ];
    const menuIds = [];

    initializeSettings();
    let settings = loadSettings();
    registerMenuCommands(settings);
    const themeChanged = applyTheme(settings);
    mountStyle(buildCss(settings));
    if (settings.menu_hideTitle) bindAutoHideHeader();
    bindSystemTheme();
    if (themeChanged) reloadForTheme(getDesiredTheme(settings));

    function initializeSettings() {
        for (const item of menuDefinitions) {
            if (GM_getValue(item.key) == null) GM_setValue(item.key, item.defaultValue);
        }
    }

    function loadSettings() {
        const loaded = {};
        for (const item of menuDefinitions) loaded[item.key] = GM_getValue(item.key);

        const themeType = Number(loaded.menu_darkModeType);
        if (!Number.isInteger(themeType) || themeType < 1 || themeType > 4) {
            loaded.menu_darkModeType = 1;
            GM_setValue('menu_darkModeType', 1);
        } else {
            loaded.menu_darkModeType = themeType;
        }

        const width = String(loaded.menu_widescreenDisplayWidth);
        if (!/^\d+$/.test(width) || Number(width) === 0) {
            loaded.menu_widescreenDisplayWidth = '1000';
            GM_setValue('menu_widescreenDisplayWidth', '1000');
        } else {
            loaded.menu_widescreenDisplayWidth = width;
        }
        return loaded;
    }

    function registerMenuCommands(currentSettings) {
        for (const id of menuIds.splice(0)) {
            if (id != null) GM_unregisterMenuCommand(id);
        }

        for (const item of menuDefinitions) {
            if (item.key === 'menu_widescreenDisplay') {
                menuIds.push(GM_registerMenuCommand(`#️⃣ ${item.label}`, openWidescreenSettings));
            } else if (item.key === 'menu_darkModeType') {
                menuIds.push(GM_registerMenuCommand(`${menuNumber(currentSettings[item.key])} ${item.label}`, cycleDarkModeType));
            } else if (!item.key.startsWith('menu_widescreenDisplay')) {
                const icon = currentSettings[item.key] ? '✅' : '❌';
                menuIds.push(GM_registerMenuCommand(`${icon} ${item.label}`, () => toggleSetting(item)));
            }
        }

        menuIds.push(GM_registerMenuCommand('💬 反馈 & 建议', function() {
            GM_openInTab('https://github.com/XIU2/UserScript#xiu2userscript', {active: true, insert: true, setParent: true});
            GM_openInTab('https://greasyfork.org/zh-CN/scripts/412212/feedback', {active: true, insert: true, setParent: true});
        }));
    }

    function menuNumber(number) {
        return ['0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣'][number];
    }

    function cycleDarkModeType() {
        const current = Number(GM_getValue('menu_darkModeType')) || 1;
        GM_setValue('menu_darkModeType', current >= 4 ? 1 : current + 1);
        refreshThemeAndStyles();
    }

    function toggleSetting(item) {
        const enabled = !Boolean(GM_getValue(item.key));
        GM_setValue(item.key, enabled);

        if (item.key === 'menu_darkMode') {
            refreshThemeAndStyles();
            return;
        }

        settings = loadSettings();
        registerMenuCommands(settings);
        GM_notification({
            text: `已${enabled ? '开启' : '关闭'} [${item.tip}] 功能\n（点击刷新网页后生效）`,
            timeout: 3500,
            onclick: function() { location.reload(); }
        });
    }

    function refreshThemeAndStyles() {
        settings = loadSettings();
        const changed = applyTheme(settings);
        mountStyle(buildCss(settings));
        registerMenuCommands(settings);
        if (changed) reloadForTheme(getDesiredTheme(settings));
    }

    function openWidescreenSettings() {
        showSettings(
            menuDefinitions[0].label,
            menuDefinitions[0].tip,
            menuDefinitions.slice(1, 8)
        );
    }

    function showSettings(title, tips, items) {
        const existing = document.querySelector('.zhihuE_SettingBackdrop_1');
        if (existing) existing.remove();
        document.querySelector('.zhihuE_SettingStyle')?.remove();

        let html = `<style class="zhihuE_SettingStyle">
.zhihuE_SettingRoot {position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:auto;min-width:400px;max-width:600px;min-height:150px;max-height:400px;color:#535353;background:#fff;border-radius:3px;}
.zhihuE_SettingBackdrop_1 {position:fixed;inset:0;z-index:203;display:flex;flex-direction:column;justify-content:center;overflow:auto;}
.zhihuE_SettingBackdrop_2 {position:absolute;inset:0;background:rgba(18,18,18,.65);}
.zhihuE_SettingHeader {padding:10px 20px;color:#fff;font-weight:bold;background:#3994ff;border-radius:3px 3px 0 0;}
.zhihuE_SettingMain {padding:10px 20px;border-radius:0 0 3px 3px;}
.zhihuE_SettingHeader span {float:right;cursor:pointer;}
.zhihuE_SettingMain input {margin:10px 6px 10px 0;vertical-align:middle;}
.zhihuE_SettingMain input[type=text] {margin:5px 6px 5px 0;padding-block:0;}
.zhihuE_SettingMain input[name=zhihuE_Setting_Checkbox], .zhihuE_SettingMain label {cursor:pointer;}
.zhihuE_SettingMain label {margin-right:20px;user-select:none;vertical-align:middle;}
.zhihuE_SettingMain hr {border:.5px solid #f4f4f4;}
[data-theme="dark"] .zhihuE_SettingRoot {color:#adbac7;background:#343a44;}
[data-theme="dark"] .zhihuE_SettingHeader {color:#d0d0d0;background:#2d333b;}
[data-theme="dark"] .zhihuE_SettingMain hr {border-color:#2d333b;}
</style>
<div class="zhihuE_SettingBackdrop_1"><div class="zhihuE_SettingBackdrop_2"></div><div class="zhihuE_SettingRoot">
<div class="zhihuE_SettingHeader">${title}<span class="zhihuE_SettingClose" title="点击关闭">×</span></div>
<div class="zhihuE_SettingMain"><p>${tips}</p><hr>`;

        for (const item of items) {
            if (item.key === 'menu_widescreenDisplayWidth') {
                html += `<label>${item.tip}：<input name="${item.key}" type="text" inputmode="numeric" value="${GM_getValue(item.key)}" style="width:50px;"></label><br>`;
            } else {
                html += `<label><input name="zhihuE_Setting_Checkbox" type="checkbox" value="${item.key}"${GM_getValue(item.key) ? ' checked' : ''}>${item.label}</label><br>`;
            }
        }
        html += '</div></div></div>';
        document.body.insertAdjacentHTML('beforeend', html);

        const dialog = document.querySelector('.zhihuE_SettingBackdrop_1');
        const close = function() {
            dialog.remove();
            document.querySelector('.zhihuE_SettingStyle')?.remove();
            settings = loadSettings();
            mountStyle(buildCss(settings));
        };
        dialog.querySelector('.zhihuE_SettingClose').addEventListener('click', close);
        dialog.querySelector('.zhihuE_SettingBackdrop_2').addEventListener('click', close);
        dialog.querySelectorAll('input[name=zhihuE_Setting_Checkbox]').forEach(function(input) {
            input.addEventListener('change', function() { GM_setValue(this.value, this.checked); });
        });
        dialog.querySelector('input[type=text]').addEventListener('change', function() {
            const value = this.value.replace(/\D/g, '');
            GM_setValue(this.name, value || '1000');
            this.value = value || '1000';
        });
    }

    function buildCss(currentSettings) {
        const width = currentSettings.menu_widescreenDisplayWidth;
        const css = [`
:root {--zhihu-beautify-content-width:${width}px;}
.Question-mainColumnLogin,
.Pc-card.Card,
.Pc-Business-Card-PcTopFeedBanner,
.TopstoryItem--advertCard,
.Recommendations-Main {display:none !important;}
div[class*="ManuscriptIntro-root-"] {user-select:auto !important;}
`];

        if (currentSettings.menu_hideTitle) {
            css.push(`
header.AppHeader.${HEADER_HIDDEN_CLASS} {transform:translateY(-100%) !important;visibility:hidden !important;pointer-events:none !important;}
`);
        }

        if (currentSettings.menu_widescreenDisplayIndex) {
            css.push(`
/* 宽屏显示：首页 */
.Topstory-container {width:min(var(--zhihu-beautify-content-width), calc(100vw - 32px)) !important;}
.Topstory-container .Topstory-mainColumn {width:100% !important;max-width:none !important;}
.Topstory-container .Topstory-mainColumn ~ div,
.Topstory-container [data-za-detail-view-path-module="RightSideBar"] {display:none !important;}
`);
        }

        if (currentSettings.menu_widescreenDisplayQuestion) {
            css.push(`
/* 宽屏显示：问题页 */
.QuestionPage > div:has(.Question-mainColumn) {width:min(var(--zhihu-beautify-content-width), calc(100vw - 32px)) !important;}
.QuestionPage > div:has(.Question-mainColumn) .ListShortcut,
.QuestionPage > div:has(.Question-mainColumn) .Question-mainColumn {width:100% !important;max-width:none !important;}
.QuestionPage > div:has(.Question-mainColumn) .Question-mainColumn + div,
.QuestionPage > div:has(.Question-mainColumn) [data-za-detail-view-path-module="RightSideBar"] {display:none !important;}
.QuestionPage .AuthorInfo {max-width:100% !important;}
`);
        }

        if (currentSettings.menu_widescreenDisplaySearch) {
            css.push(`
/* 宽屏显示：搜索页、话题页、圈子 */
.Search-container,
.ContentLayout,
.Club-container,
.Post-container,
[data-za-detail-view-path-module="TopicItem"] {width:min(var(--zhihu-beautify-content-width), calc(100vw - 32px)) !important;}
.Search-container .SearchMain,
.ContentLayout .ContentLayout-mainColumn,
.Club-container .Club-mainColumn,
.Post-container .Post-mainColumn,
[data-za-detail-view-path-module="TopicItem"] > div:first-child {width:100% !important;max-width:none !important;}
.Search-container .SearchMain + div,
.ContentLayout .ContentLayout-sideColumn,
.Club-container .ClubSideBar,
[data-za-detail-view-path-module="TopicItem"] > div:not(:first-child) {display:none !important;}
`);
        }

        if (currentSettings.menu_widescreenDisplayCollection) {
            css.push(`
/* 宽屏显示：收藏页 */
.CollectionsDetailPage {width:min(var(--zhihu-beautify-content-width), calc(100vw - 32px)) !important;}
.CollectionsDetailPage .CollectionsDetailPage-mainColumn {width:100% !important;max-width:none !important;}
.CollectionsDetailPage .CollectionsDetailPage-mainColumn + div {display:none !important;}
`);
        }

        if (currentSettings.menu_widescreenDisplayPost) {
            css.push(`
/* 宽屏显示：文章页 */
.Post-content {min-width:0 !important;}
.Post-Row-Content {width:min(var(--zhihu-beautify-content-width), calc(100vw - 32px)) !important;}
.Post-Row-Content .Post-Row-Content-left,
.Post-Row-Content .RichContent-actions {width:100% !important;max-width:none !important;}
.Post-Row-Content .Post-Row-Content-right {display:none !important;}
`);
        }

        if (currentSettings.menu_widescreenDisplayPeople) {
            css.push(`
/* 宽屏显示：用户主页 */
.Profile-main,
#ProfileHeader {width:min(var(--zhihu-beautify-content-width), calc(100vw - 32px)) !important;}
.Profile-main .Profile-mainColumn {width:100% !important;max-width:none !important;}
.Profile-main .Profile-mainColumn + div,
.Profile-main [data-za-module="RightSideBar"] {display:none !important;}
`);
        }

        if (currentSettings.menu_picHeight) {
            css.push(`
/* 调整正文图片最大高度 */
.RichText img,
.ztext img {max-height:500px !important;width:auto !important;max-width:100% !important;object-fit:contain;}
`);
        }

        if (currentSettings.menu_postimg) {
            css.push(`
/* 隐藏列表中文章的开头大图 */
[data-za-detail-view-path-module="PostItem"] .ArticleItem-image {display:none !important;}
`);
        }

        if (isDarkModeActive(currentSettings)) {
            if (currentSettings.menu_darkModeType === 1) {
                css.push(`
/* 暗黑模式 1：保留知乎原生暗色状态并替换语义色板 */
html[data-theme="dark"] {
    --zhihu-beautify-bg:#22272e;
    --zhihu-beautify-surface:#2d333b;
    --zhihu-beautify-surface-raised:#343a44;
    --zhihu-beautify-border:#424b56;
    --zhihu-beautify-text-primary:#d4e5f4;
    --zhihu-beautify-text-secondary:#adbac7;
    --zhihu-beautify-text-muted:#8b949e;
    --zhihu-beautify-text-faint:#768390;
    --zhihu-beautify-text-disabled:#545d68;
    --zhihu-beautify-accent:#58a6ff;
    --zhihu-beautify-link:#79c0ff;
    --MapText02A:var(--zhihu-beautify-text-primary);
    --MapText03A:var(--zhihu-beautify-text-primary);
    --MapText04A:var(--zhihu-beautify-text-secondary);
    --MapText05A:var(--zhihu-beautify-text-muted);
    --MapText06A:var(--zhihu-beautify-text-faint);
    --MapText07A:var(--zhihu-beautify-text-disabled);
    --MapUIFrame03B:#1c2128;
    --MapUIFrame03C:var(--zhihu-beautify-text-disabled);
    --MapUIFrame07A:var(--zhihu-beautify-text-disabled);
    --MapUIFrame08A:var(--zhihu-beautify-border);
    --MapUIFrame08B:#373e47;
    --MapUIFrame09A:var(--zhihu-beautify-surface-raised);
    --MapUIFrame09B:var(--zhihu-beautify-surface);
    --MapUIFrame09C:#1c2128;
    --MapUIFrame10A:var(--zhihu-beautify-surface-raised);
    --MapUIFrame10C:var(--zhihu-beautify-bg);
    --MapUIFrame99A:var(--zhihu-beautify-surface);
    --MapUIFrame99C:var(--zhihu-beautify-surface-raised);
    --MapInfo:var(--zhihu-beautify-accent);
    --MapInfoSub:var(--zhihu-beautify-text-muted);
    --MapLink:var(--zhihu-beautify-link);
    --MapBrand:var(--zhihu-beautify-accent);
    --MapBrandAlt:var(--zhihu-beautify-link);
}
`);
            } else if (currentSettings.menu_darkModeType === 2) {
                css.push(`
/* 暗黑模式 2：全局反相并还原媒体 */
html {filter:invert(90%) !important;text-shadow:0 0 0 !important;}
img,
video,
canvas,
iframe {filter:invert(1) !important;}
`);
            } else if (currentSettings.menu_darkModeType === 3) {
                css.push('html {filter:brightness(70%) !important;}');
            } else if (currentSettings.menu_darkModeType === 4) {
                css.push('html {filter:brightness(65%) sepia(30%) !important;}');
            }
        }

        return css.join('\n');
    }

    function mountStyle(css) {
        activeCss = css;
        const mount = function() {
            let style = document.getElementById(STYLE_ID);
            if (!style) {
                style = document.createElement('style');
                style.id = STYLE_ID;
            }
            const parent = document.head || document.documentElement;
            if (style.parentNode !== parent) parent.appendChild(style);
            style.textContent = activeCss;
        };

        if (document.documentElement) {
            mount();
        }
        if (!styleMountScheduled && document.readyState === 'loading') {
            styleMountScheduled = true;
            document.addEventListener('DOMContentLoaded', function() {
                styleMountScheduled = false;
                mount();
            }, {once: true});
        }
    }

    function isDarkModeActive(currentSettings) {
        return Boolean(currentSettings.menu_darkMode) &&
            (!currentSettings.menu_darkModeAuto || window.matchMedia('(prefers-color-scheme: dark)').matches);
    }

    function getDesiredTheme(currentSettings) {
        return isDarkModeActive(currentSettings) && currentSettings.menu_darkModeType === 1 ? 'dark' : 'light';
    }

    function applyTheme(currentSettings) {
        const theme = getDesiredTheme(currentSettings);
        const root = document.documentElement;
        const currentTheme = readCookie('themeApp');
        const currentMode = readCookie('themeModeApp');
        const changed = currentTheme !== theme || currentMode !== 'manual';

        if (readCookie('theme') !== null) {
            document.cookie = 'theme=; Max-Age=0; Path=/; Secure; SameSite=Lax';
            document.cookie = 'theme=; Max-Age=0; Domain=.zhihu.com; Path=/; Secure; SameSite=Lax';
        }
        if (changed) {
            writeThemeCookie('themeApp', theme);
            writeThemeCookie('themeModeApp', 'manual');
        }
        if (root) root.dataset.theme = theme;

        if (!changed) {
            sessionStorage.removeItem(THEME_RELOAD_KEY);
        }
        return changed;
    }

    function readCookie(name) {
        const prefix = `${name}=`;
        const cookie = document.cookie.split(';').find(function(item) {
            return item.trim().startsWith(prefix);
        });
        return cookie ? cookie.trim().slice(prefix.length) : null;
    }

    function writeThemeCookie(name, value) {
        document.cookie = `${name}=${value}; Max-Age=34560000; Domain=.zhihu.com; Path=/; Secure; SameSite=Lax`;
    }

    function reloadForTheme(theme) {
        if (sessionStorage.getItem(THEME_RELOAD_KEY) === theme) return;
        sessionStorage.setItem(THEME_RELOAD_KEY, theme);
        location.reload();
    }

    function bindSystemTheme() {
        const media = window.matchMedia('(prefers-color-scheme: dark)');
        media.addEventListener('change', function() {
            settings = loadSettings();
            if (!settings.menu_darkMode || !settings.menu_darkModeAuto) return;
            const changed = applyTheme(settings);
            mountStyle(buildCss(settings));
            if (changed) reloadForTheme(getDesiredTheme(settings));
        });
    }

    function bindAutoHideHeader() {
        let previousScrollTop = window.scrollY;
        let scheduled = false;

        window.addEventListener('scroll', function() {
            if (scheduled) return;
            scheduled = true;
            window.requestAnimationFrame(function() {
                const currentScrollTop = window.scrollY;
                const header = document.querySelector('header.AppHeader');
                if (header) {
                    if (currentScrollTop <= 0 || currentScrollTop < previousScrollTop) {
                        header.classList.remove(HEADER_HIDDEN_CLASS);
                    } else if (currentScrollTop > previousScrollTop) {
                        header.classList.add(HEADER_HIDDEN_CLASS);
                    }
                }
                previousScrollTop = currentScrollTop;
                scheduled = false;
            });
        }, {passive: true});
    }
})();
