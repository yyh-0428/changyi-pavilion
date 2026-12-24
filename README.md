# 长衣亭 · 予张依婷

**V56　松窗月影**　[进入园林](https://yyh-0428.github.io/changyi-pavilion/)　·　[历版画面对照](https://yyh-0428.github.io/changyi-pavilion/compare/)　·　[影片、离线网页与模型](https://github.com/yyh-0428/changyi-pavilion/releases/tag/v56)

![夕照中的六角重檐亭、石桥和疏影水廊](public/pavilion-cover.jpg)

> 瑶台纵有月华凉，不及携卿看夕阳。

这座园子为张依婷而筑。「衣亭」与「依婷」同音。打开网页，从月洞门走过石桥，到茶案旁读一封信。

## 游园

点「游园」自动走过十处风景，或从「观景视角」选择 23 个机位。拖动环顾，滚轮或双指缩放。按 H 收起界面，按 Esc 恢复。手机可使用自动画质。

| 从这里出发 | 可以做什么 |
| --- | --- |
| [梅径拾光](https://yyh-0428.github.io/changyi-pavilion/#slate) | 沿错缝青石和黑白卵石拼出的梅花走到月门 |
| [月门框景](https://yyh-0428.github.io/changyi-pavilion/#lintel) | 隔着圆门看水廊、石桥和亭子 |
| [锦鳞相随](https://yyh-0428.github.io/changyi-pavilion/#koi) | 跟随锦鲤，点「换一尾」看八种花色 |
| [一盏清茗](https://yyh-0428.github.io/changyi-pavilion/#tea) | 点茶案上的信笺，也可从「诗笺」入内 |
| [石畔相依](https://yyh-0428.github.io/changyi-pavilion/#rockery) | 切到月夜，在相依峰的石孔里找一盏灯 |

想把眼前的风景带走，点「留存」保存画笺，或导出此刻的静态 GLB。水波、游鱼、体积云和光影动画在网页中呈现。

## 下载与对照

[V56 发布页](https://github.com/yyh-0428/changyi-pavilion/releases/tag/v56) 提供单文件网页、两分钟 1080p 影片、静态模型，以及带 16 张画笺与 720p 影片的礼物包。静态模型使用 GPU 实例化和网格量化扩展。需要展开实例时，在桌面网页选择「留存 → 兼容场景」。

[画面对照](https://yyh-0428.github.io/changyi-pavilion/compare/) 收录 V51 到 V56 的五次升级，共 36 组同机位画面。拖动分界线查看变化。[性能实测](https://yyh-0428.github.io/changyi-pavilion/compare/#speed) 列出帧率、慢帧耗时和绘制量，注明了画质差异与手机模拟的局限。

## 本地开发

使用支持 WebGL 2 的浏览器。项目的 Node.js 版本见 [`.nvmrc`](.nvmrc)。Mac 也可双击 `Start-Mac.command`，详见 [Mac 快捷启动](MAC_QUICKSTART.md)。

```sh
npm ci
npm run dev
```

| 命令 | 用途 |
| --- | --- |
| `npm test` | 运行几何、光学、交互和发布测试 |
| `npm run update:pages` | 重新构建站点，校验后替换 `docs/`，保留对照页 |
| `npm run verify:pages` 与 `npm run preview:pages` | 检查构建和对照图片，在本地预览 |
| `npm run build:gift` | 生成带字体、贴图和鱼群模拟的单文件网页 |
| `npm run export:model` 与 `npm run verify:export` | 导出 GLB，再用 Three.js 回读校验 |

## 工程目录

- `src/`、`public/`、`index.html` 保存场景代码、运行资源和页面入口。
- `docs/` 是 GitHub Pages 的发布目录。`docs/compare/` 独立加载，园林首页无需下载对照图。
- `scripts/`、`tests/` 存放构建、模型导出和回归检查。[影片制作](cinema/README.md) 单独放在 `cinema/`。
- [工程地图](documentation/PROJECT_MAP.md) · [部署说明](documentation/DEPLOYMENT.md) · [更新记录](CHANGELOG.md) · [实测数据](documentation/measurements/) · [早期文档](documentation/history/)

## 署名

创意、美术方向与版本选择由项目发起人提供，场景、模型、程序材质和代码由 GPT 协助实现。开源依赖、字体和第三方贴图的来源见 [NOTICE](NOTICE.md)、[资源署名](public/textures/CREDITS.txt) 与 [许可证](LICENSE)。
