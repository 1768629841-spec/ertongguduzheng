# 儿童15领域行为观察与评分参考工具

纯静态网页项目，适合通过 GitHub 连接到“帽子云”等静态站点平台部署。

## 帽子云部署参数

- 构建命令：`npm run build`
- 发布目录：`dist`
- Node 版本：建议 18 或以上

本项目没有外部 npm 依赖，构建脚本只使用 Node.js 自带能力。

## 文件说明

- `index.html`：页面入口
- `styles.css`：页面样式
- `content.js`：15个领域题目内容
- `scoring.js`：评分和结果生成逻辑
- `app.js`：页面交互逻辑
- `scripts/build-static.js`：生成云部署用 `dist` 目录
- `dist/`：已生成的静态发布目录

## 本地预览

直接打开根目录的 `index.html`，或在 `dist` 目录启动任意静态服务器预览。

## 重新生成 dist

```bash
npm run build
```

## 在线访问

- https://1768629841-spec.github.io/ertongguduzheng/

## 使用边界

本工具是家长日常观察与评分参考，不是医疗诊断服务，不能诊断、排除孤独症或其他发育问题。正式评定通常需要结合直接行为观察、发育情况和专业判断；如有疑虑，请咨询儿科、儿童保健或儿童发育行为相关专业人员。
