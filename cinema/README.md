# 逐帧渲染

在工程根目录安装依赖后，进入 `cinema` 目录运行以下命令。使用 Chrome、Playwright、FFmpeg、Python 3 和 Pillow。可设置 PLAYWRIGHT_PATH 指向已有的 Playwright 包。环境变量 PAVILION_FONT_DIR 指向包含 ink.ttf、song.ttf 和 wenkai.ttf 的本地授权字体目录。只有设置 PAVILION_EXISTING_AUDIO 时才会复用本地已有音轨。交付影片使用 V55 项目已有的 20 秒音轨。完整字体和音轨不随源码重复打包。

```sh
mkdir -p release
node ../scripts/build-gift.mjs cinema/release/changyi-yiting-v56.html
node show.cjs
node cinema.cjs scout
python3 film56.py preview
node cinema.cjs
python3 film56.py
```

shots.cjs 包含 29 个镜头的视角、时长、起止方位角、半径、升降、字幕和跟拍鱼编号。影片固定为 24 帧每秒，修改镜头长度时同步调整总时长与字幕。show.cjs 还会测试滚轮缩放和网页模型下载。工作帧和预览仅放在本地，完成后可以清理。
