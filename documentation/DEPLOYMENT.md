# GitHub Pages 统一发布指南（V42）

整个工程是一个仓库，一个 ZIP。`src/` 与 `public/` 是可维护的源码；`docs/` 是无需 npm 构建即可发布的静态网页；`documentation/` 保存技术记录。不要将整个压缩包上传成单个仓库文件，也不要再套一层父目录。

## 推荐：默认分支 /docs（无需安装依赖）

1. 备份原仓库，将解压后 `changyi-pavilion/` 内全部文件复制到仓库根目录，不覆盖 `.git/`；提交隐藏文件，包括 `.github/`、`.gitignore`、`.nvmrc`、`docs/.nojekyll`。
2. 将旧 `docs/` 技术文档迁至 `documentation/` 或删除已确认冗余的旧文档，避免混入网站；停用仓库中其他旧部署工作流。新工作流未设置 `PAVILION_PAGES_MODE=actions` 时只执行 CI，不自动部署。
3. 在 GitHub Settings → Pages → Build and deployment → Source 选择 **Deploy from a branch**。Branch 选默认分支（通常 main），Folder 选 **/docs**，保存。
4. 提交并推送源码和 docs/。确认 Pages 部署成功，并打开设置页给出的实际网址。

```bash
git status
git add -A
git diff --cached --stat
git commit -m "Release V42 - unified source and Pages site"
git push origin main
```

默认分支不是 main 时替换分支名；不要强制推送。仓库名/域名变更时，运行资源地址不依赖仓库名，但请更新 `docs/index.html`、源码 `index.html` 的 `og:url` 与 `og:image`。

本地预览现成静态网页（已安装 Node.js 即可，不需 npm ci）：

```bash
npm run verify:pages
npm run preview:pages
```

继续开发时，在同一仓库执行：

```bash
npm ci
npm run dev
npm test
npm run update:pages
npm run verify:pages
```

`update:pages` 以相对资源路径生成 dist，校验后替换 docs；保留许可证、署名和已有自定义域名 CNAME。可设置 `PAGES_BASE_URL` 更新分享元数据；重新生成后审查 Git diff 并提交源码和 docs/。技术文档不在替换目录内。若 npm 安装、测试或构建失败，不要手动删除测试或误覆盖可运行静态版。

## 可选：GitHub Actions 构建部署

如希望每次推送由 CI 重新构建而不是手动同步 docs：在 Settings → Secrets and variables → Actions → Variables 创建仓库变量 `PAVILION_PAGES_MODE`，值设为 `actions`；在 Settings → Pages 将 Source 改为 **GitHub Actions**。新工作流只在该变量启用且推送默认分支时上传实际 Pages 构建。其他分支和 PR 只检查代码与构建路径。切回直接发布时移除该变量并重新选择默认分支 `/docs`。两种模式不要同时启用。

## 验收边界

本次合并使用原 V42 静态适配产物，未重新运行 Vite；原场景与 UI 保持不变。V42 的依赖型测试及真实线上部署仍待验证。实际静态文件与原始资源的校验、路径检查见 UNIFIED_RELEASE.md。上线后检查四联诗、十个视角、日夜、缩放、画质、保存图片和 GLB 导出，并确认控制台和 Network 无错误。公开发布前确认愿意公开题赠与原作者信息；不要提交账号令牌或凭据。

官方文档：https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
