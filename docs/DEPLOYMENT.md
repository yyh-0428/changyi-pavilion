# GitHub 发布指南

## 已有仓库

优先使用原仓库，不覆盖 Git 历史，不使用强制推送。先克隆或更新仓库，保存备份，再将本工程目录内的文件复制到仓库根目录（包括隐藏文件 `.github/`、`.gitignore` 等，不覆盖 `.git/`）。根据 `git status` 有意识删除旧的预览、临时文件及废弃构建文件；不要删除其他独立工作。检查后提交到 `main` 或经 PR 合并到 `main`。

```bash
git status
git add -A
git diff --cached --stat
git commit -m "Release V41 - valley mist and repository cleanup"
git push origin main
```

## 新仓库

在 GitHub 创建空仓库 `changyi-pavilion`，将工程文件放在仓库根目录，在该目录执行：

```bash
git init -b main
git add -A
git commit -m "Initial release of Changyi Pavilion V41"
git remote add origin https://github.com/YOUR-USERNAME/changyi-pavilion.git
git push -u origin main
```

用自己的账号和认证方式，不把令牌写入源码。发布公开仓库前请确认愿意公开场景中的张依婷题赠及原作者信息。源仓库和 Pages 的可见性分别检查。

## Pages

Settings → Pages → Build and deployment → Source → GitHub Actions。进入 Actions 查看 `Test, build and deploy to GitHub Pages`。只有 `npm ci`、`npm test`、`npm run build`、`npm run verify:build` 和部署全部通过才发布成功。工作流根据 Pages 实际 base path 构建；自定义域名请同时调整 `index.html` 中的社交分享地址和图像绝对 URL。不要提交 `dist/` 或 `node_modules/`，不要将离线静态适配包作为源码提交。

## 上线后验收

在实际桌面及手机打开 Actions 给出的网址。检查日夜、四联诗、十个视角、放大缩小、画质、保存图片、GLB 导出、无控制台错误。通过 `?debug=1` 观察完整帧率与倒影更新；在均衡/精细画质分别记录设备与 GPU。静态适配包的离线 WebGL 检查不替代此步骤。
