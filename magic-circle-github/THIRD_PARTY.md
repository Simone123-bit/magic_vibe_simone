# 第三方资源与交付范围

原文件的外部资源配置被保留：

- Three.js 0.160.0：通过 jsDelivr 加载；https://github.com/mrdoob/three.js
- MediaPipe control_utils、drawing_utils、hands：通过 jsDelivr 加载；https://github.com/google-ai-edge/mediapipe
- MediaPipe Hands 运行时会继续从 CDN 加载识别所需资源；原 URL 未固定包版本。
- Gemini API：原文件包含调用代码，但 Key 为空，模型可用性未验证；https://ai.google.dev/

依赖未被下载或打包，上传仓库仍然依赖访客的网络连接。未来如固定版本或分发依赖文件，应保留对应版本的许可证与声明。

本项目名称、魔法阵主题与动漫灵感描述沿用用户源文件，未进行独立知识产权审查；没有额外赋予第三方品牌或素材的使用授权。

交付检查：确认入口与原文件字节一致，HTML 内脚本可通过语法解析，未发现非空 apiKey 赋值、常见 Google Key 字面量或绝对本机文件路径。该检查不是全面秘密扫描，也不等同于浏览器、摄像头、模型下载或线上部署验收。
