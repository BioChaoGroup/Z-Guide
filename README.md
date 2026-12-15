# Z时代整顿职场指南 · 科研课题组篇

从第一句「在吗」到论文署名与带新人，8 篇 52 章，用三位同门的不同回应演示同一件事怎么说。读者可以切换视角、检索全文、收藏章节、改写消息和邮件，或把案例保存为分享图。

## 阅读

下载 [docs/index.html](docs/index.html) 后用浏览器打开即可。正文、插画和脚本都在这个文件里，离线可用。延伸阅读链接需要联网。

- 点「目录」直达任一章，按 `/` 搜索，按左右方向键翻章。
- 阅读进度、收藏和偏好保存在当前浏览器。练习 D「我自己回」可以编辑、预览和复制，草稿在刷新时清空。静态版不连接 AI 服务，也不会发送邮件。
- 从公开站点生成的分享图会附上当前案例的二维码。离线阅读时，默认显示「待发布」，也可以在分享面板设置公开地址。

## 维护书稿

| 文件 | 内容 |
| --- | --- |
| `src/lessons.json` | 按书中顺序排列的 52 章，含三种回应、两个视角、解析和练习 |
| `src/letters.json` | 10 封邮件示例，`id` 对应从 0 开始的章节索引 |
| `src/index.html`、`src/style.css` | 页面模板、封面插画和阅读样式 |
| `src/reader.js` | 篇目、前后记、目录、搜索、练习和工具箱 |
| `src/share.js` | 分享图生成与二维码代码，保留原第三方许可声明 |
| `docs/` | 可直接托管的单文件网页与 `.nojekyll` |

修改源文件后，在仓库根目录运行以下命令。构建只使用 Python 3 标准库。提交时同时包含源文件和生成的网页。

```sh
python3 build.py
python3 build.py --check
```

可选的本机预览命令为 `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs`，浏览器打开 <http://127.0.0.1:8000/>。

安装 Node.js、Playwright 和 Chrome 后，运行 `node tests/browser.cjs` 检查离线文件与模拟的 GitHub Pages 路径。测试在本机拦截站点请求，无需线上仓库。

## GitHub Pages

预定仓库为 `BioChaoGroup/Z-Guide`。确认可以发布后，将 `main` 分支推送到该仓库，在 **Settings → Pages → Deploy from a branch** 选择 **main /docs**，保存并等待部署完成。无需远程构建或服务器端程序。

默认项目网址预计为 `https://biochaogroup.github.io/Z-Guide/`。以 GitHub Pages 实际提供的地址为准。
