# 用户脚本

这个仓库保存个人维护的用户脚本。脚本可用于 Tampermonkey 等兼容的用户脚本管理器。

## 脚本

| 脚本 | 版本 | 安装 | 发布方式 |
| --- | --- | --- | --- |
| 精简链接的跟踪代码 | 1.5.1 | [Greasy Fork](https://greasyfork.org/zh-CN/scripts/536553) | Greasy Fork WebHook |
| 我家在... 改 | 0.3.0 | [Greasy Fork](https://greasyfork.org/zh-CN/scripts/485998) | Greasy Fork WebHook |
| 闲鱼暗色模式 | 1.0.1 | [GitHub Raw](https://raw.githubusercontent.com/jkfujr/userscripts/main/scripts/goofish-dark-mode/goofish-dark-mode.user.js) | 仅 GitHub |

## 精简链接的跟踪代码 1.5.1

脚本清理地址栏和页面中的 HTTP(S) 链接，保留其他参数的顺序、重复值、编码和哈希。首次加载、动态添加链接、修改链接、点击、右键菜单和浏览器前进后退都会触发检查。

| 页面 | 删除的字段 |
| --- | --- |
| 淘宝、天猫、闲鱼 | `spm` |
| 淘宝客服 `market.m.taobao.com/app/im/chat/index.html` | 额外删除空的 `gid` 和 `type=web`，保留 `uid` 和非空 `gid`，修复 [#1](https://github.com/jkfujr/userscripts/issues/1) |
| B站 | `spm_id_from`、`from_source`、`search_source`、`vt`、`vd_source` |
| 百度 `www.baidu.com/s` | `rsv_pq`、`rsv_t`、`rsv_spt`、`rsv_iqid`、`rsv_enter`、`rsv_sug3`、`rsv_sug4` |
| Bing 首页 `/` | `toWww`、`redig`、`FORM`、`form` |
| Bing 搜索和翻页 `/search` | `FPIG`、`FORM`、`form`、`cvid`、`pq`、`qs`、`sc`，保留搜索词 `q`、分页位置 `first` 和筛选条件 |

在仓库根目录运行回归测试和性能对比。性能脚本从 Git 读取 1.4.2（`7efe0b5`），用每批 6,000 个模拟链接对比首次监听回调，预热 5 轮后统计 21 轮的中位数和 P95。浏览器中的 DOM 写入和后续回调需单独测量。

```sh
node --check scripts/clean-tracking-links/clean-tracking-links.user.js
node --test scripts/clean-tracking-links/clean-tracking-links.test.js
node scripts/clean-tracking-links/benchmark.js
```

## 目录

每个公开脚本使用独立目录，入口文件以 `.user.js` 结尾。脚本相关文档、截图或测试可在以后直接加入对应目录，不需要改变发布路径。

本地脚本统一存放在 `local/`，该目录不会提交到 Git。

## 发布

1. 修改脚本时同步增加元数据中的 `@version`。
2. 使用 `node --check` 检查 JavaScript 语法。
3. 将修改提交并推送到 `main`。
4. GitHub WebHook 会通知 Greasy Fork 更新已绑定的脚本。

已绑定 Greasy Fork 的入口文件禁止随意移动或改名。WebHook Secret 只能保存在 GitHub 仓库设置中，不得写入代码或提交记录。

## 许可证

本仓库中的公开脚本采用 [GNU General Public License v3.0](LICENSE) 许可。
