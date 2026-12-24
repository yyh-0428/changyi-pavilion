# 工程地图（V56）

| 模块 | 职责 |
|---|---|
| `threshold.js`、`paved-walk.js`、`vermilion.js` | 月门砖雕与风化、曲线错缝铺石、额枋彩画 |
| `koi-shadow.js`、`lake-visibility.js` | 水下鱼影与异步水面可见性检测 |
| `garden-lod.js`、`light-work.js` | 植物分块、远景索引、叶片光照和手机动态调节 |
| `tests/v56-garden.test.mjs` | 验证倒影边界、遮挡、鱼影、门洞净空及分块导出 |
| `pine-shore.js`、`west-garden.js` | 西廊松坡、岸石、松竹和坡面取样 |
| `woodland.js`、`grass-patches.js` | 杜鹃、蕨类、草穗和野花，庭园与松坡共用的草丛实例 |
| `tests/v55-banks.test.mjs` | 西岸覆盖范围、根点、机位切换和导出草簇的叶片数 |
| `meadow-rendering.js`、`meadow-layout.js`、`grass-lod.js`、`bank-litter.js` | 土壤、风动草丛和落叶碎石 |
| `cloud-volume.js`、`atmosphere.js` | 三维云密度、光源方向阴影及天空缓存 |
| `ripple-field.js`、`lake.js` | 水波法线、水面反射和透射 |
| `tests/v54-nature.test.mjs` | 近景草叶和土壤变化、波纹法线、图片清单与机位检查 |
| `granite-ranges.js`、`landscape-air-v41.js` | 远山实体地形、林间山岚与两侧山口 |
| `carved-rails.js` | 八角窗棂与石桥望柱、透心栏板 |
| `willow-bank.js` | 垂柳、鸢尾、菖蒲的生成和风动 |
| `spring-air.js` | 桃花、流萤和茶雾 |
| `tests/v53-garden.test.mjs` | 日月取景、透孔、岸柳和动态细节 |
| `index.html`, `src/gift.js`, `src/style.css` | 页面、诗笺和界面状态 |
| `letter.js`、`tea-craft.js` | 茶案信笺的位置、信件与回到夕照的交互 |
| `finish-light.js`、`local-reflection.js` | 线性光合成、接触阴影和局部反射 |
| `scripts/prepare-finishes.mjs`、`material-assets.js` | 木纹、树皮、石面和湖石贴图制作与载入 |
| `src/main.js`, `view-state-v31.js`, `view-destinations-v31.js` | 运行、相机、日夜、生命周期 |
| `model.js`, `architecture-geometry.js`, `roof-geometry.js`, `boat-*` | 亭阁、园林和画舫 |
| `court-layout.js`、`court-stone.js`、`court-screen.js` | 门墙和石灯的坐标、路基、四级台阶、八角台、穿透式漏窗和双坡瓦 |
| `garden-relief.js`、`court-planting.js` | 草坡三角网格、地面查询、垂柳枝叶与灌丛 |
| `architectural-lighting.js`、`surface-finishing.js` | 水岸与内院的石材湿度、苔色和接触色 |
| `packing-v47.js`、`model-optimization.js` | 桃树色值压缩、草坪分区合并和法线量化 |
| `scripts/verify-ground.mjs` | 从回读后的 GLB 向地表投射射线，检查全部草丛根点、灌木根点、柳梢与叶片 |
| `xiangyi-peak.js`、`stone-garden.js`、`peak-lamp.js` | 相依峰山体、石缝与岸边配植、六角石灯 |
| `src/dedication.css` | 移动端赠名、昼夜题款、载入封面与工具栏 |
| `garden-forms.js`、`spring-peach.js` | 连续枝干、东汀花枝、叶芽和桃花花簇 |
| `west-garden.js`、`water-gallery.js` | 疏影廊、听雨小榭、廊灯、松竹、坡岸和汀步 |
| `spring-walk.js`、`keepsake.js` | 十站游园、停驻、净赏、带赠款的画笺 |
| `garden-light.js`、`surface-materials.js` | 木漆、瓦面、临水石和相依峰石纹的光泽、明暗、远近层次 |
| `metalwork.js` | 檐铃、平安扣、朱绳、宝顶、匾角和桥柱莲头的网格 |
| `spring-pattern.js`、`peach-drift.js` | 纸灯与茶笺上的折枝桃花、水面落英 |
| `koi-coats.js`、`fish-shape-v36.js`、`fish-normal-v37.js` | 锦鲤斑纹、鱼体形状、摆尾和变形法线 |
| `koi-camera.js`、`fish-simulation.js` | 跟随取景、转向平滑、群游和游速 |
| `koi-snapshot.js` | 将鱼群当前姿态及花色写入静态导出模型 |
| `eave-joinery.js` | 五面挂落、压口线与悬灯支座 |
| `tests/v51-koi.test.mjs` | 花纹、动作连续性、静态鱼群、跟随、挂落、荷床 |
| `tests/v50-finish.test.mjs` | 廊面贴图、风铎定位、竖横屏构图、灯纸、落瓣随波测试 |
| `tests/v49-garden.test.mjs` | 东岸与檐口间距、廊墩、松根、网格质量和取景路线 |
| `tests/v48-xiangyi.test.mjs` | 山体闭合、与亭基的间距、石洞取景、草木、灯光 |
| `garden-sites.js`, `garden-stones.js`, `limestone.js` | 布石、石凳、汀步、根区和山石曲面 |
| `meadow-layout.js`, `meadow-rendering.js`, `meadow-blooms.js`, `grass-lod.js` | 草高、泥土过渡、草间小花与草叶分级 |
| `lotus-layout.js`, `lotus-garden.js`, `lotus-shelf.js` | 荷花、叶盘、泥滩和与鱼群共享的避让边界 |
| `peach-tree.js`, `plant-layout.js`, `plant-organ-v34.js`, `plant-lod-v33.js` | V38 桃树结构及区域 LOD |
| `twig-lod.js`, `pond-visibility.js` | 桃枝曲面误差、静态岸线的水下索引、湖面与湖底分区 |
| `fish-geometry.js`, `fish-material.js`, `fish-school.js`, `fish-worker.js` | 锦鲤、GPU 变形及模拟线程 |
| `lake.js`, `pond-bed.js`, `water-optics.js`, `fish-wake.js` | 水面反射、折射、波动、水底 |
| `distant-landscape.js`, `forest-understory-v39.js`, `mountain-relief-v41.js` | 山体、树木和汇流地貌 |
| `valley-flow-v41.js`, `landscape-air-v41.js`, `atmosphere.js` | 地形湿度输运、可见光路和环境天空 |
| `lighting.js`, `render-quality.js`, `render-pipeline.js` | 灯光、画质和渲染分区 |
| `export-scene.js`, `keepsake.js` | GLB 与留念图片 |
| `roof-light.js`, `local-reflection.js`, `tea-surfaces.js` | 瓦垄、青瓷反射和茶汤吸收 |
| `kiln.js`, `tea-craft.js`, `contact-light.js` | 釉下画、壶体通流、茶席布置和近处高光遮挡 |
| `silk.js`, `cloth.js`, `gilding.js` | 纸灯、灯穗、纱帘光照与原匾笔画浮雕 |
| `eaves.js`, `projection-detail.js` | 瓦当实例与共享顶点的分级索引 |
| `pass-culling.js`、`landscape-range.js`、`grass-lod.js` | 逐相机视锥、远山和庭院索引范围、倒影中草叶的投影误差 |
| `tea-craft.js`, `bank-sedges.js`, `shore-rock.js` | 茶器、桃枝、题笺、岸草 |
| `contact-light.js`, `crown-shadow.js`, `lantern-air.js` | 局部体素遮蔽、林地斜影、灯笼散射 |
| `projection-detail.js`, `water-work.js`, `shadow-fit-v25.js` | 投影精度、倒影分级、水面裁剪和动态阴影 |
| `scripts/build-gift.mjs`, `fish-worker-factory.js` | 打包离线网页及内嵌鱼群线程 |
| `scripts/compare-frames.py`, `scripts/paired-frames.py`, `scripts/frame_gate.py` | 固定步长单版测量和同浏览器交替比较 |
| `public/textures/` | 运行资源与来源署名 |
| `tests/` | 回归测试覆盖场景、灯光、水面、移动画质、静态站点和对照图完整性 |
| `scripts/` | 启动、导出、构建验证及本版复现实验 |
| `docs/` | 可直接发布的静态网页（含 .nojekyll） |
| `docs/compare/`、`scripts/compare-pages.mjs` | 历版实景对比与归档校验 |
| `cinema/` | 影片镜头、逐帧导出、操作演示和剪辑脚本 |
| `documentation/` | 技术文档，独立于网站构建目录 |
| `.github/workflows/deploy.yml` | CI 与可选 Pages 自动部署 |

JS 文件除明确说明外位于 `src/`。[V56 与 V55 的实测数据](measurements/)包含桌面与移动视口的两轮结果。
