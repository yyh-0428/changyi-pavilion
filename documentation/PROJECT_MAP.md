# 工程地图（V41）

| 模块 | 职责 |
|---|---|
| `index.html`, `src/gift.js`, `src/style.css` | 原页面、诗笺和界面状态 |
| `src/main.js`, `view-state-v31.js`, `view-destinations-v31.js` | 运行、相机、日夜、生命周期 |
| `model.js`, `architecture-geometry.js`, `roof-geometry.js`, `boat-*` | 亭阁、园林和画舫 |
| `peach-tree.js`, `plant-layout.js`, `plant-organ-v34.js`, `plant-lod-v33.js` | V38 桃树结构及区域 LOD |
| `fish-geometry.js`, `fish-material.js`, `fish-school.js`, `fish-worker.js` | 锦鲤、GPU 变形及模拟线程 |
| `lake.js`, `pond-bed.js`, `water-optics.js`, `fish-wake.js` | 水面反射、折射、波动、水底 |
| `distant-landscape.js`, `forest-understory-v39.js`, `mountain-relief-v41.js` | 山体、树木和汇流地貌 |
| `valley-flow-v41.js`, `landscape-air-v41.js`, `atmosphere.js` | 地形湿度输运、可见光路和环境天空 |
| `lighting.js`, `render-quality.js`, `render-pipeline.js` | 灯光、画质和渲染分区 |
| `export-scene.js`, `keepsake.js` | GLB 与留念图片 |
| `public/textures/` | 运行资源与来源署名 |
| `tests/` | 全部保留的回归测试，包括 V38/V41 |
| `scripts/` | 启动、导出、构建验证及本版复现实验 |
| `docs/` | 可直接发布的静态网页（含 .nojekyll） |
| `documentation/` | 技术文档，独立于网站构建目录 |
| `.github/workflows/deploy.yml` | CI 与可选 Pages 自动部署 |

JS 文件除明确说明外位于 `src/`。历史文档为历史记录，并非当前实测；当前验证以 `V41_RELEASE.md` 为准。
