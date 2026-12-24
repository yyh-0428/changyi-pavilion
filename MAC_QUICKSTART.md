# Mac 快捷启动

## 直接欣赏礼物

解压后在礼物包最外层双击 `changyi-yiting-v56.html`，用支持 WebGL 2 的桌面浏览器打开。这个单文件版本包含实时场景、贴图和鱼群模拟，无需安装 Node.js。点「观鲤」跟随锦鲤，拖动后可点「继续跟随」。选「观景视角」里的「临池观鲤」可以看荷花，选「月洞寻幽」可看庭前景石。

## 启动源码版本

1. 如果旧项目还在运行，在旧终端按 **Control+C**，或双击旧目录的 `Stop-Mac.command`。
2. 将 V56 完整源码包解压到新目录，保留文件夹内的全部文件。
3. 打开 `changyi-pavilion` 文件夹，双击 **Start-Mac.command**。首次运行需要联网安装依赖。
4. 使用自动打开的页面或终端显示的完整地址。新旧版本的端口可能不同。旧书签与旧标签页不会自动更新。

安装依赖后，可用 `npm run update:pages` 生成静态站点，再运行 `npm run preview:pages` 预览。

如果没有合适的 Node.js，脚本会打开 [Node.js 官方下载页](https://nodejs.org/en/download)。安装 **24 LTS** 后，再双击启动文件。项目需要 Node.js 20.19+ 或 22.12+；脚本不会自动安装 Homebrew、修改系统设置或索取管理员密码。

浏览时保留启动的终端窗口。结束时按 **Control+C**，或双击 **Stop-Mac.command**。

## 脚本会处理的情况

- 从 Finder 启动，或项目目录含中文、空格：自动定位到正确目录。
- Intel / Apple Silicon：使用本机 Node.js 对应的依赖，不随包携带其他系统的 `node_modules`。
- 常见 Node.js 安装位置：系统路径、Homebrew、nvm、Volta、asdf 和 fnm。
- 首次使用、依赖清单变化或 Node 主版本 / CPU 架构变化：重新安装依赖；其余启动复用本地依赖，可离线打开。
- 默认端口 4173 被占用：由 Vite 选下一个可用端口，再打开实际地址。
- 重复双击：验证并复用同一项目正在运行的服务。
- 停止：通过本项目的随机会话令牌请求退出，不按端口或进程名批量杀进程。

服务仅监听本机 `127.0.0.1`，保留原 `/changyi-pavilion/` 子路径。

## 遇到问题

**依赖下载失败**：检查网络后重新双击。脚本不会把失败的安装标记为完成。

**浏览器没自动打开**：复制启动窗口显示的完整网址，包括末尾 `/changyi-pavilion/`。

**无法双击执行**：压缩包已保留执行权限。如果解压工具丢失了权限，打开终端，输入 `cd `，将项目文件夹拖入终端并回车，然后执行：

```sh
bash Start-Mac.command
```

**启动条件检查**（不会启动服务或安装依赖）：

```sh
bash Start-Mac.command --check
```

**启动后卡在依赖或服务准备阶段**：回到原终端窗口按 Control+C，再重新双击。停止脚本无法确认服务身份时，也会提示使用原窗口。

V56 已通过静态 GLB 导出与回读校验。压缩包未内置 GLB 文件。需要静态模型时，安装依赖后运行 `npm run export:model`。模型保留锦鲤的静态姿态。水波与锦鲤动画请在实时网页中看。

本轮已在 Linux 环境检查 Bash 语法、路径处理、依赖缓存与异常、会话复用、停止认证和端口选择逻辑。Finder 双击、Safari/WebGL 和真实 Mac 性能尚未实测。

参考：[Apple 关于 .command 双击运行的说明](https://developer.apple.com/library/archive/documentation/Porting/Conceptual/PortingUnix/unix_environments/unix_environments.html)、[Node.js 下载](https://nodejs.org/en/download)。
