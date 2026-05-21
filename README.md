# 状态清单 Agent

这是一个状态驱动的每日清单 Agent 原型。

它支持：

- 必要清单
- 闲时清单
- 临时事项记录
- 当前事项计时
- 状态 Agent 对话
- 收藏夹内容转闲时任务
- 今日复盘和明日迁移

## 本地打开

直接用浏览器打开：

```text
index.html
```

如果双击后打开的是记事本，请打开 Edge 或 Chrome，把下面这种文件地址粘到地址栏：

```text
file:///C:/Users/wangmeng13/Documents/Codex/2026-05-18/app-app/index.html
```

## 检查脚本

如果电脑安装了 Node.js，可以运行：

```bash
npm run check
```

## 部署上线

这个项目是静态网页，可以部署到 Vercel、Netlify 或 GitHub Pages。

最简单的 Vercel 路线：

1. 把这个文件夹上传到 GitHub 仓库。
2. 打开 Vercel。
3. 选择 Import Project。
4. 选择这个仓库。
5. Framework Preset 选择 Other。
6. Build Command 留空。
7. Output Directory 留空或填 `.`。
8. 点击 Deploy。

部署后会得到一个公开网址，别人打开网址就能使用。

## 当前限制

现在的数据保存在浏览器本地，不会自动同步到云端。

也就是说：

- 别人打开同一个网址，会看到自己的空白数据。
- 换电脑或换浏览器，数据不会自动带过去。
- 如果清理浏览器数据，清单可能会丢失。

如果要做成正式产品，下一步需要增加账号和云端数据库。
