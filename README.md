# 用户脚本

这个仓库保存个人维护的用户脚本。脚本可用于 Tampermonkey 等兼容的用户脚本管理器。

## 脚本

| 脚本 | 版本 | 安装 | 发布方式 |
| --- | --- | --- | --- |
| 精简链接的跟踪代码 | 1.4.0 | [Greasy Fork](https://greasyfork.org/zh-CN/scripts/536553) | Greasy Fork WebHook |
| 我家在... 改 | 0.3.0 | [Greasy Fork](https://greasyfork.org/zh-CN/scripts/485998) | Greasy Fork WebHook |
| 闲鱼暗色模式 | 1.0.0 | [GitHub Raw](https://raw.githubusercontent.com/jkfujr/userscripts/main/scripts/goofish-dark-mode/goofish-dark-mode.user.js) | 仅 GitHub |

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
