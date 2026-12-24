# V42 合并发布验收

本次仅合并 V42 源码版和静态版，未修改原运行时场景、UI 或渲染代码。选择 GitHub Pages 默认分支 `/docs` 为推荐发布方式；可选 Actions 部署需显式设置 `PAVILION_PAGES_MODE=actions`。两种发布方式共用一个仓库。

## 本轮检查

- `node scripts/verify-build.mjs docs --base=./ --nojekyll`：34 个资源引用通过。
- `node --test tests/pages-deployment.test.mjs`：6/6 通过。
- 静态 HTTP 检查：`/`、`/changyi-pavilion/` 和 `/renamed-pavilion/` 各 37 个可访问文件，111/111 响应内容与磁盘文件一致。
- `src/`、`docs/assets/`、`docs/index.html` 与对应 V42 原始包逐字节一致。纹理内容一致（仅 CREDITS 文本更新技术文档路径）。
- package-lock.json 保持原样，dependencies 与 devDependencies 字段一致；工作流 YAML 可解析，Pages 部署仅在显式选择 Actions 模式时启用。
- 原技术文档迁入 `documentation/`；没有新增历史预览图片或删除运行资源。README、Mac 快捷启动说明、导出验证与性能报告输出路径已同步更新。

## 尚未验证

未重新安装 npm 依赖或运行完整 Vite 构建，未重新运行 WebGL 场景和实际 GitHub Actions 部署。`update:pages` 进行了语法检查，真实 Vite 构建需联网安装依赖后执行。本次静态站点沿用已交付的 V42（运行时 V41）适配版本，不将本地 HTTP 检查等同于线上 WebGL 验收。上一次的完整回归记录参见 V42_PAGES_RELEASE.md。
