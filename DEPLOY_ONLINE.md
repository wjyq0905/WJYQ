# 线上部署说明

这个目录是无构建依赖的静态线上包，入口文件是 `index.html`。

## 包内容

- `index.html`：页面入口
- `main.js` / `data.js` / `styles.css`：页面逻辑、作品数据和样式
- `assets/`：简历 PDF、项目图片和本地 mp4 视频

## 推荐部署方式

### 方案 A：自托管完整包

适合有自己的服务器、对象存储静态网站、OSS/COS/R2 公共桶，或任意支持 400MB+ 静态资源的托管服务。

直接上传整个 `portfolio-site-online-v1` 目录，并让 `index.html` 作为默认首页。

### 方案 B：静态站点 + 视频外链

适合 Cloudflare Pages、Vercel、GitHub Pages 等前端站点平台。

1. 上传页面文件和轻量资源。
2. 将 `assets/videos/*.mp4` 上传到 YouTube、B 站、腾讯云 COS、阿里云 OSS、Cloudflare R2 等媒体/对象存储。
3. 在 `data.js` 中把本地视频路径，例如 `./assets/videos/x3-ai-real-person-260508.mp4`，替换成对应公网 URL。
4. 再部署页面。

## 当前媒体体积

当前线上包约 402MB，其中 8 个本地视频约 399MB。若部署平台限制单文件大小或项目上传总量，请采用方案 B。
