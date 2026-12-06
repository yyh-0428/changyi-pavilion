# 长衣亭 · 岚栖山谷

*Changyi Pavilion — a place of light, water and remembrance.*

一座为张依婷而筑的原创数字园林。六角重檐亭、依汀画舫、桃花、锦鲤、远山和山岚共同构成可以自由观赏的三维世界。保留原有八句诗、日夜光景、十个机位、画质选择及图片/模型导出功能。

**发布版本：V42 · GitHub Pages 合并发布版（运行时保留 V41 / 1.0.0）**

![最终山岚渲染对照](previews/valley-flow-v41.jpg)

> 图片是实际模型与雾场着色器的专项渲染，使用简化天空及镜面水面，不是完整网页截图。

## 创作说明 / AI attribution

本项目的原创场景、程序模型、材质设计、代码和技术文档由 GPT 生成与迭代。根据项目发起人的开发记录，早期主要使用 **GPT-6 Astra**；最终整理和 V41 山岚升级由 **GPT-6.2（Chat 模式）** 完成。创作需求、审美方向、反馈与版本选择由项目发起人提供。

Three.js、Vite、Lucide 等为独立第三方开源软件，并非 GPT 原创；水面法线来自 Three.js 示例。原始许可证及资源署名均予以保留，详见 [NOTICE](NOTICE.md) 和 [材质署名](public/textures/CREDITS.txt)。

## 本地运行

需要 Node.js 20.19+ 或 22.12+（推荐 22/24 LTS），以及支持 WebGL 2 的浏览器。

```bash
npm ci
npm run dev
```

打开终端显示的本地网址，默认路径为 `/changyi-pavilion/`。Mac 用户也可以双击 `Start-Mac.command`；首次安装需要联网。见 [Mac 快捷启动](MAC_QUICKSTART.md)。

```bash
npm test
npm run build
npm run verify:build
npm run preview

# GitHub Pages 正式构建及资源检查
npm run build:pages -- --base=/changyi-pavilion/
```

`dist/` 是临时 Vite 构建产物，不提交到 Git。`docs/` 是随仓库提交的可直接发布网页，基于已实际绘制过的 V41 静态适配产物，仅重定位资源 URL；不是本轮重新运行 Vite 的构建结果。无需安装项目依赖即可运行 `npm run preview:pages` 本地预览（需要 Node.js）。

## 特色与实现

- 场景：真实几何搭接、独立画舫、V38 桃树、GPU 变形锦鲤、连续湖底与远山实体地形。
- 光学：共享日夜主光、反射/折射、菲涅耳、吸收、天空 HDR 预积分和独立月面星点。
- V41 山岚：世界坐标内地形约束的风场与半拉格朗日湿度输运，连续状态插值和光路截断；不是屏幕蒙版，也不是完整大气 CFD。
- V41 山体：按真实网格坡度和汇流面积计算沟槽侵蚀，保留湖岸、原树木位置和月亮方向。
- 性能：区域 LOD、实例化、空间分块、16 位索引与自适应渲染预算。

## GitHub Pages 部署

**推荐：只用一个仓库，直接从 `docs/` 发布。** 将整个工程目录内的文件提交到仓库默认分支；在 Settings → Pages 中选择 **Deploy from a branch → 默认分支（通常为 main）→ /docs → Save**。不需要另建 `gh-pages` 分支，不需要等待 npm 构建。请提交隐藏文件 `docs/.nojekyll`。

以后修改源码时，执行 `npm ci`、`npm test`、`npm run update:pages`，检查并提交更新后的 `docs/` 与源码。此命令先以相对路径构建和校验，再替换静态目录；不会覆盖独立技术文档。

也可选用原有 GitHub Actions 自动构建部署：将仓库 Actions 变量 `PAVILION_PAGES_MODE` 设置为 `actions`，并将 Settings → Pages 的 Source 改为 **GitHub Actions**。默认未设置该变量时，工作流仅检查代码，不执行 Pages 部署，避免与分支发布冲突。

原项目元数据中的目标地址为 `https://yyh-0428.github.io/changyi-pavilion/`；这只是原有配置，并不代表 V42 已上线。如果改变仓库或域名，请同步更新分享网址。详见 [统一发布指南](documentation/DEPLOYMENT.md)。

## 开发与验收

- [工程结构](documentation/PROJECT_MAP.md)
- [本次合并发布验收](documentation/UNIFIED_RELEASE.md)
- [V42 发布验收记录](documentation/V42_PAGES_RELEASE.md)
- [V41 技术与验收记录](documentation/V41_RELEASE.md)
- [版本简史](CHANGELOG.md)
- [当前四张代表图](previews/README.md)

运行 `npm run export:model` 或 `npm run export:model -- --compatible` 可按需导出静态 GLB，`npm run verify:export` 校验；GLB 不纳入版本控制。实时水面、鱼群和山岚在 GLB 中不是完整动态复刻。

**验收边界**：V42 的 145 项测试已通过；12 个依赖型测试文件仍因 Three.js 未安装而无法加载。新增部署专项 6 项通过；合并前静态包在三种挂载路径各校验 38 个 HTTP 文件；合并版另见发布指南与验收记录。V41 曾完成真实 Chromium WebGL 绘制，V42 本轮浏览器导航被环境策略阻断，未重跑整景。尚未重新生成 Vite 生产构建或部署 GitHub，需在实际仓库验收。

## License

[MIT](LICENSE)（保留原作者署名）；第三方许可证与资源署名见 [NOTICE](NOTICE.md)。
