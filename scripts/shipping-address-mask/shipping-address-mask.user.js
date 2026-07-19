// ==UserScript==
// @name         我家在... 改
// @namespace    https://114514.plus/
// @version      0.3.0
// @description  自动修改淘宝/天猫/京东等购物页面的"配送至"地址，在你分享商品截图的时候保护隐私。
// @author       jkfujr
// @match        https://www.jd.com/*
// @match        https://item.jd.com/*.html*
// @match        https://cart.jd.com/cart_index*
// @match        https://npcitem.jd.hk/*.html*
// @match        https://*.detail.tmall.com/item.htm*
// @match        https://*.detail.tmall.hk/hk/item.htm*
// @match        https://item.taobao.com/item.htm*
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @license      GNU GPLv3
// @homepageURL  https://github.com/jkfujr/userscripts
// @supportURL   https://github.com/jkfujr/userscripts/issues
// @noframes
// @downloadURL https://update.greasyfork.org/scripts/485998/%E6%88%91%E5%AE%B6%E5%9C%A8%20%E6%94%B9.user.js
// @updateURL https://update.greasyfork.org/scripts/485998/%E6%88%91%E5%AE%B6%E5%9C%A8%20%E6%94%B9.meta.js
// ==/UserScript==

(function () {
  "use strict";

  var DEFAULT_ADDRESS_1 = "日本";
  var DEFAULT_ADDRESS_2 = "下北沢";
  var DEFAULT_DELAY = 2500;
  var ADDRESS_SELECTOR = [
    ".ui-area-text",
    ".ui-areamini-text",
    "[class*='deliveryAddrWrap']",
    "[class*='--select-trigger--']",
  ].join(",");

  if (GM_getValue("addressSpoofingEnabled") === undefined) {
    GM_setValue("addressSpoofingEnabled", true);
  }
  if (GM_getValue("fakeAddress1") === undefined) {
    GM_setValue("fakeAddress1", DEFAULT_ADDRESS_1);
  }
  if (GM_getValue("fakeAddress2") === undefined) {
    GM_setValue("fakeAddress2", DEFAULT_ADDRESS_2);
  }
  if (GM_getValue("addressSpoofingDelay") === undefined) {
    GM_setValue("addressSpoofingDelay", DEFAULT_DELAY);
  }

  var addressSpoofingEnabled = GM_getValue("addressSpoofingEnabled");
  var fakeAddress1 = GM_getValue("fakeAddress1");
  var fakeAddress2 = GM_getValue("fakeAddress2");
  var addressSpoofingDelay = Number(GM_getValue("addressSpoofingDelay"));
  if (!Number.isSafeInteger(addressSpoofingDelay) || addressSpoofingDelay < 0) {
    addressSpoofingDelay = DEFAULT_DELAY;
    GM_setValue("addressSpoofingDelay", addressSpoofingDelay);
  }
  var toggleMenuCommand;
  var addressEditCommand;
  var delayCommand;
  var replaceTimer;

  function unregisterMenuCommand(commandId) {
    if (commandId !== undefined) {
      GM_unregisterMenuCommand(commandId);
    }
  }

  function registerMenu() {
    unregisterMenuCommand(toggleMenuCommand);
    unregisterMenuCommand(addressEditCommand);
    unregisterMenuCommand(delayCommand);

    var menuText = (addressSpoofingEnabled ? "✅ " : "❌ ") + "地址伪装";
    toggleMenuCommand = GM_registerMenuCommand(menuText, function () {
      addressSpoofingEnabled = !addressSpoofingEnabled;
      GM_setValue("addressSpoofingEnabled", addressSpoofingEnabled);
      location.reload();
    });

    addressEditCommand = GM_registerMenuCommand("✏️ 地址修改", function () {
      var address1 = prompt("请输入主要地址（如省份或国家）：", fakeAddress1);
      if (address1 === null) {
        return;
      }

      fakeAddress1 = address1 || DEFAULT_ADDRESS_1;
      GM_setValue("fakeAddress1", fakeAddress1);

      var address2 = prompt("请输入次要地址（如城市或地区）：", fakeAddress2);
      if (address2 === null) {
        return;
      }

      fakeAddress2 = address2 || DEFAULT_ADDRESS_2;
      GM_setValue("fakeAddress2", fakeAddress2);
      location.reload();
    });

    delayCommand = GM_registerMenuCommand("⏱️ 伪装延迟", function () {
      var delay = prompt("请输入伪装延迟时间（毫秒）：", addressSpoofingDelay);
      if (delay === null) {
        return;
      }

      var normalizedDelay = delay.trim();
      var parsedDelay = Number(normalizedDelay);
      if (!/^\d+$/.test(normalizedDelay) || !Number.isSafeInteger(parsedDelay)) {
        alert("延迟时间必须是大于等于 0 的整数。");
        return;
      }

      addressSpoofingDelay = parsedDelay;
      GM_setValue("addressSpoofingDelay", addressSpoofingDelay);
      registerMenu();
      if (addressSpoofingEnabled) {
        scheduleReplace(addressSpoofingDelay);
      }
    });
  }

  function replaceText(element, replacementText) {
    if (!element || element.textContent.trim() === replacementText) {
      return;
    }

    element.textContent = replacementText;
    if (element.hasAttribute("title")) {
      element.title = replacementText;
    }
  }

  function findTaobaoAddressElement() {
    var addressWrapper = document.querySelector("[class*='deliveryAddrWrap']");
    if (addressWrapper) {
      var spans = addressWrapper.querySelectorAll("span");
      for (var i = 0; i < spans.length; i++) {
        if (spans[i].textContent.includes("至")) {
          return spans[i];
        }
      }
    }

    return document.querySelector("[class*='--select-trigger--']");
  }

  function replaceTaobaoAddress() {
    var addressElement = findTaobaoAddressElement();
    if (!addressElement) {
      return;
    }

    var originalText = addressElement.textContent.trim();
    var replacementText;

    if (originalText.includes("至")) {
      var parts = originalText.split("至");
      var targetAddress = parts.slice(1).join("至").trim();
      replacementText = parts[0].trim() + " 至 " + fakeAddress1;
      if (targetAddress.includes(" ")) {
        replacementText += " " + fakeAddress2;
      }
    } else if (originalText.includes(" ") || originalText.length > 3) {
      replacementText = fakeAddress1 + " " + fakeAddress2;
    } else {
      replacementText = fakeAddress1;
    }

    replaceText(addressElement, replacementText);
  }

  function replaceAddresses() {
    switch (window.location.hostname) {
      case "item.jd.com":
      case "npcitem.jd.hk":
      case "www.jd.com":
        document.querySelectorAll(".ui-area-text").forEach(function (element) {
          replaceText(element, fakeAddress1 + " " + fakeAddress2);
        });
        document.querySelectorAll(".ui-areamini-text").forEach(function (element) {
          replaceText(element, "京东全球版 - " + fakeAddress1);
        });
        break;

      case "cart.jd.com":
        if (window.location.pathname === "/cart_index") {
          document.querySelectorAll(".ui-area-text").forEach(function (element) {
            replaceText(element, fakeAddress1 + " " + fakeAddress2);
          });
        }
        break;

      case "detail.tmall.com":
      case "detail.tmall.hk":
      case "chaoshi.detail.tmall.com":
      case "item.taobao.com":
        replaceTaobaoAddress();
        break;
    }
  }

  function scheduleReplace(delay) {
    if (replaceTimer !== undefined) {
      clearTimeout(replaceTimer);
    }

    replaceTimer = setTimeout(function () {
      replaceTimer = undefined;
      replaceAddresses();
    }, delay);
  }

  function elementMatchesAddress(node) {
    var element = node && node.nodeType === 1 ? node : node && node.parentElement;
    return Boolean(
      element &&
      (element.matches(ADDRESS_SELECTOR) || element.closest(ADDRESS_SELECTOR))
    );
  }

  function addedNodeContainsAddress(node) {
    if (!node || node.nodeType !== 1) {
      return false;
    }

    return node.matches(ADDRESS_SELECTOR) || Boolean(node.querySelector(ADDRESS_SELECTOR));
  }

  function mutationTouchesAddress(mutation) {
    if (elementMatchesAddress(mutation.target)) {
      return true;
    }

    if (mutation.type === "childList") {
      return Array.from(mutation.addedNodes).some(addedNodeContainsAddress);
    }

    return false;
  }

  function startAddressSpoofing() {
    if (!document.body) {
      document.addEventListener("DOMContentLoaded", startAddressSpoofing, { once: true });
      return;
    }

    scheduleReplace(addressSpoofingDelay);

    var observer = new MutationObserver(function (mutations) {
      if (mutations.some(mutationTouchesAddress)) {
        scheduleReplace(100);
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }

  registerMenu();
  if (addressSpoofingEnabled) {
    startAddressSpoofing();
  }
})();
