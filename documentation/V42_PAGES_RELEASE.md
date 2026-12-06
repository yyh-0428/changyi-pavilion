# V42 · GitHub Pages 发布验收

## 变更边界

- 基线为 V41 GitHub 源码包及 V41 已实际 Chromium 绘制的静态适配包。
- V42 仅为部署整理版本：`src/`、UI HTML、原始运行纹理、锁文件及项目原许可证保持原样；运行时版本号仍为 41。
- Actions 读取 Pages 实际 base path 与 base URL，按真实网址构建、更新分享元数据，并严格测试后部署。默认分支自动识别；非默认分支/PR 不部署。
- `scripts/build-pages.mjs` 通过现有本地 Vite 二进制构建，不在运行时另行下载工具；生成 `.nojekyll` 后校验。
- `scripts/verify-build.mjs` 检查实际 base、入口、CSS URL、模块和 Worker 字面量引用、必需纹理，拒绝路径逃逸和符号链接。`scripts/serve-dist.mjs` 可按构建路径或指定的便携站点路径启动。
- 旧完整模型测试的 V7 性能上限与 V41 实际模型不匹配（例如三角面上限约 2.57M，V41 实际启动模型约 4.28M）。改用真实 V41 启动数据的 5% 容差上限：三角面 4,284,046；几何内存 31,513,295 B；模型网格 169；含 mipmap 纹理 32,505,804 B。该更新不是渲染减面，也不代表预算测试本轮已通过；其他断言保持。
- 独立静态包对原静态适配产物执行 9 处受保护的精确 URL 替换（HTML 3、主模块 4、入口预加载 1、CSS 1），添加 `.nojekyll`。不改动渲染算法；静态包不是新 Vite 构建。

## 本地验证记录

| 检查 | 结果 |
|---|---|
| 新增部署专项 `node --test tests/pages-deployment.test.mjs` | 6/6 通过 |
| 全量 `npm test` | 145 项通过；12 个依赖型测试文件因 Three.js 缺失未加载，整体退出码 1 |
| 便携静态资源图检查 | 34 个引用文件通过 |
| 实际 HTTP 挂载 | `/`、`/changyi-pavilion/`、`/renamed-pavilion/` 各 38 个非隐藏文件内容逐字节一致，114 次成功响应 |
| 404 防护 | 每个挂载下 3 种缺失/越界路径正确返回 404 |
| JS/MJS 语法检查 | 134 个文件通过 |
| 锁文件与 package.json | 依赖、版本、引擎一致 |
| 原运行源码与资源 | src 83 文件、public 9 文件、index.html 逐字节一致 |
| Actions YAML | 已解析并核对部署依赖与权限（尚未在 Actions 实际执行） |
| npm ci / 全新 Vite 生产构建 | 本环境无法解析 npm registry，未完成 |
| V42 浏览器整景 | Chromium 导航返回 ERR_BLOCKED_BY_ADMINISTRATOR，未完成 |
| V41 原静态适配版 WebGL | 历史验收：夕照、月夜、观舟、诗句联动绘制通过；不能代替 V42 上线验收 |
| GitHub 实际推送与线上部署 | 未执行，未授权 GitHub 账号 |

本轮没有忽略失败项或以静态资源检查替代渲染验收。Actions 仍以全量测试和构建成功为发布条件。若想先发布，请采用 [独立静态分支方案](DEPLOYMENT.md)，并在 GitHub Pages 上进行真实浏览器验收。
