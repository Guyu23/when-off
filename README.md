# 几时下班

Windows 桌面倒计时小卡片。

![几时下班](docs/screenshots/cards/ridge.webp)

- 大号数字，抬眼就能看见还剩多久
- 拖到屏幕边缘收起，鼠标靠近滑出
- 四种背景：默认、大海、极光、山影
- 四种语言：中文、日本語、EN、한국어
- 单文件，免安装，不联网

## 官网

静态资源位于 `docs/`。修改 `docs/styles.css` 或 `docs/app.js` 后执行 `node scripts/sync-landing-assets.mjs`，同步首页内联样式和脚本以减少首屏往返请求；发布前可运行 `node scripts/sync-landing-assets.mjs --check` 检查。
