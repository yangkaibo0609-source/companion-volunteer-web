# 游戏体验结果导出

结算页仅在读者主动提交时保存。本次体验编号、规则版本、原结算的信任值和精力值、已有五幕选择及服务端接收时间进入记录。体验编号作为存储键，同一次体验的重试保留首次写入。重新完成游戏会生成新编号。

正式发布后的记录进入当前 Netlify 站点的 `volunteer-game-results`。本地和预览部署使用各自部署的测试存储。网页的 `?qa=summary` 模式禁用提交。

导出前，在 Netlify 为生产 Functions 设置服务端环境变量 `GAME_RESULTS_EXPORT_TOKEN`。团队用该凭据向 `/.netlify/functions/game-results` 发起 GET 请求，携带 `Authorization: Bearer` 请求头，并保存返回的 CSV。文件包含体验编号、游戏版本、信任值、精力值、五幕选择和 UTC 接收时间。凭据保存在服务端与团队的凭据管理工具中。
