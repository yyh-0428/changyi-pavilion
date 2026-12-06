# 长衣亭 · 岚栖山谷

*Changyi Pavilion — a place of light, water and remembrance.*

一座为张依婷而筑的原创数字园林。六角重檐亭、依汀画舫、桃花、锦鲤、远山和山岚共同构成可以自由观赏的三维世界。保留原有八句诗、日夜光景、十个机位、画质选择及图片/模型导出功能。

**发布版本：V41（1.0.0）**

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
```

`dist/` 是 Vite 构建产物，不提交到 Git。独立离线预览包是另行交付的静态适配版，并非此处重新运行 Vite 的构建结果。

## 特色与实现

- 场景：真实几何搭接、独立画舫、V38 桃树、GPU 变形锦鲤、连续湖底与远山实体地形。
- 光学：共享日夜主光、反射/折射、菲涅耳、吸收、天空 HDR 预积分和独立月面星点。
- V41 山岚：世界坐标内地形约束的风场与半拉格朗日湿度输运，连续状态插值和光路截断；不是屏幕蒙版，也不是完整大气 CFD。
- V41 山体：按真实网格坡度和汇流面积计算沟槽侵蚀，保留湖岸、原树木位置和月亮方向。
- 性能：区域 LOD、实例化、空间分块、16 位索引与自适应渲染预算。

## GitHub Pages 部署

工作流 `.github/workflows/deploy.yml` 会安装锁定依赖、运行测试、构建并校验文件，然后发布 `dist/`。在仓库 Settings → Pages 中将 Source 设为 **GitHub Actions**。工作流读取实际 Pages 子路径，支持仓库改名；本地默认路径不变。

原项目元数据中的目标地址为 `https://yyh-0428.github.io/changyi-pavilion/`；这只是原有配置，并不代表 V41 已上线。部署步骤及检查见 [GitHub 发布指南](docs/DEPLOYMENT.md)。

## 开发与验收

- [工程结构](docs/PROJECT_MAP.md)
- [V41 技术与验收记录](docs/V41_RELEASE.md)
- [版本简史](CHANGELOG.md)
- [当前四张代表图](previews/README.md)

运行 `npm run export:model` 或 `npm run export:model -- --compatible` 可按需导出静态 GLB，`npm run verify:export` 校验；GLB 不纳入版本控制。实时水面、鱼群和山岚在 GLB 中不是完整动态复刻。

**验收边界**：已进行可运行测试、独立 GLSL 及静态适配版真实 Chromium WebGL 检查。当前执行环境不能下载 npm 包，尚不能声称新 Vite 生产构建、全部依赖型回归、真实设备帧率及 GLB 重导入已通过。GitHub Actions 必须成功后才可称为正式部署完成。

## License

[MIT](LICENSE)（保留原作者署名）；第三方许可证与资源署名见 [NOTICE](NOTICE.md)。
