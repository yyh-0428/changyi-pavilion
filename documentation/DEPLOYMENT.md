# 长衣亭的 GitHub Pages 发布

[线上园林](https://yyh-0428.github.io/changyi-pavilion/) · [画面对照](https://yyh-0428.github.io/changyi-pavilion/compare/) · [发布文件](https://github.com/yyh-0428/changyi-pavilion/releases)

仓库从 `main` 分支的 `/docs` 发布。使用相对路径，站点包含 `.nojekyll`、字体许可和贴图署名。保留原来的 Pages 设置即可。仓库工作流负责测试、校验已提交的网站，并检查不同挂载路径下的构建。当前无需配置额外的部署变量。

## 更新园林

```sh
npm ci
npm test
npm run update:pages
npm run verify:pages
npm run preview:pages
```

预览时检查首屏、月门、跟鱼、夜景、茶案、诗笺、保存画笺和对照页。结束预览后将源码与生成的 `docs/` 一起提交。GitHub Pages 部署完毕后核对线上 HTML 的 `pavilion-version`、入口脚本和实际场景。更换站点域名时同步修改入口元数据、README 及部署文档里的链接。

## 更新画面对照

`docs/compare/` 是独立维护的静态栏目。默认入口为 `index.html`，历史页面使用 `v51-v52.html` 这样的文件名。各页的 `scenes` 数据记录场景名、说明及前后两张图片的相对路径。图片放入 `images/`，文件名取 WebP 内容 SHA-256 的前 20 位十六进制字符，重复内容共用一份。更新栏目时同步维护版本导航和返回园林的链接。

`npm run build:pages` 把对照页复制到 `dist/` 并检查文件。运行 `npm run update:pages` 时，项目会先校验临时构建，再替换发布目录。技术记录保存在 `documentation/`，避免混入网站。

## 交付文件

`npm run build:gift` 生成离线网页。执行 `npm run export:model` 与 `npm run verify:export` 生成并检查 GLB。将成品与影片和礼物包一起放在对应的 GitHub Release。无需把影片、模型、试渲染图和中间帧提交到默认分支。
