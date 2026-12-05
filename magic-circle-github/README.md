# 结印魔法阵 · 手势交互实验

基于 Three.js 和 MediaPipe Hands 的浏览器 3D 小实验：单手引导、双手靠近蓄力、张开双手释放魔法。

## 当前交付状态

- 原始 HTML 原样复制为 index.html，未改动视觉、文字或交互逻辑。
- 可作为静态项目上传 GitHub，并通过 GitHub Pages 分享链接。
- 不需要构建，不需要安装 npm 依赖；package.json 和 serve.mjs 仅用于可选的本地预览。
- 需要联网获取 jsDelivr 上的 Three.js、MediaPipe 脚本及识别资源；不是完整离线包。
- 手势体验需要可用摄像头、浏览器授权和 WebGL 支持。建议桌面 Chrome 或 Edge；尚未实测其他设备的摄像头表现。
- Gemini API Key 目前为空，赋色／解读魔力等 AI 请求没有配置有效鉴权，不能视为已可用功能。3D 场景及手势代码独立于这些请求。

## 文件结构

- index.html：完整网页入口。
- .nojekyll：用于 GitHub Pages 的纯静态文件发布。
- README.md：使用与发布说明。
- THIRD_PARTY.md：第三方资源及发布前注意事项。
- package.json、serve.mjs：可选的无依赖本地预览服务器。
- .gitignore：排除依赖、日志及环境变量文件。

## 上传到 GitHub

1. 登录自己的 GitHub 账号，新建仓库，例如 magic-circle-gesture。
2. 如果使用免费账号并希望启用 Pages，可新建 Public 仓库。仅存档源码可以按自己的需求选择可见性。
3. 使用 Add file → Upload files，将本文件夹内的文件上传到仓库根目录。
4. 确认 index.html 在仓库根目录，不要仅上传 ZIP，也不要额外套一层 magic-circle-github 文件夹。
5. 提交文件。若上传界面不显示点开头的文件，可用 Git 上传，或在网页单独创建 .nojekyll；它是空文件。

本交付未连接或上传 GitHub 账号，ZIP 只供下载／传输／解压，不能代替发布源文件。

## 通过 GitHub Pages 分享

1. 仓库 Settings → Pages。
2. 发布来源选择 Deploy from a branch，分支选择实际上传文件的分支（通常 main），目录选择 / (root)，保存。
3. 发布完成后，在 Pages 设置页点击 Visit site，复制实际 HTTPS 地址分享给别人。
4. 项目站点的地址通常是 https://你的用户名.github.io/magic-circle-gesture/，以 GitHub 实际显示为准。

访客无需安装 Node 或下载项目；需联网，并在页面请求时允许摄像头。仓库源码页面与 Pages 网站链接不同，应该分享 Pages 链接。不要把自己电脑的磁盘路径或 127.0.0.1 地址发给对方当作在线入口。

官方步骤：https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## 本地预览（可选）

安装 Node.js 18 或更高版本后，在本文件夹打开终端，运行：

    node serve.mjs

然后访问 http://127.0.0.1:4175/ ，保持终端运行，按 Ctrl+C 停止。也可使用 npm start；不必运行 npm install。若端口被占用，先关闭旧服务或通过 PORT 环境变量选择其他端口。

直接双击 HTML 的行为可能因浏览器和模块／摄像头策略而异，优先使用本地服务或 HTTPS 页面。摄像头安全上下文说明：https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia

## AI 功能与密钥

不要把私人 Gemini API Key 填入准备公开的 index.html。公开前端源码中的密钥能被访客读取，.gitignore 不能保护已经写入 HTML 的内容。需要 AI 功能时，通过后端／Serverless 服务保管密钥并转发请求；GitHub Pages 本身不能运行这种后端。现有模型标识是原文件中的历史配置，模型可用性尚未验证。

## 故障排查

- 没有画面：检查浏览器控制台、WebGL 支持，以及能否访问 jsDelivr。
- 摄像头不工作：使用 HTTPS 或本机 localhost，允许权限，检查其他程序占用情况，并使用页面的摄像头选择／重试。
- AI 按钮没有有效结果：当前 API Key 为空，这是未配置功能，不是 GitHub 上传格式的问题。
- Pages 404：确认入口文件名为小写 index.html，位于选定发布分支和目录的顶层，并检查部署状态。

## 许可

本次整理没有代作者选择 MIT 等开源许可。仓库公开不等于授予任意复用许可；如需正式开源，请由作者确定许可。第三方依赖另受其各自许可约束，见 THIRD_PARTY.md。
