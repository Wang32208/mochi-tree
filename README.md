# MochiTree

一棵挂着 64 只麻薯青蛙的 3D 装置艺术页。单文件 HTML，打开就是极光穹顶、镜面湖与星光夜庭。

![MochiTree](docs/cover.jpg)

## 亮点

- **64 只麻薯青蛙**：9 帧 360° 转台贴图 + 流变着色器，每只都有独立的呼吸、挤压与回弹。
- **空间装置**：three.js 实时渲染极光穹顶、黑曜镜面湖、祖母绿星光树与满树玻璃彩球，12 座炉边座椅环绕。
- **可玩**：挤料出麻薯、多米诺人浪、派对模式；射线拾取可直接戳肚子、拎起、拖拽。
- **配色坞与微光**：左侧色板实时换装，微光滑杆调釉面反光，一键自动演奏。
- **纯图标界面**：全站无文案，只有光影与声音反馈，Web Audio 合成拟音与钢片琴。
- **可选手势**：接 MediaPipe Hands 用摄像头挥手控制（需 HTTPS 或 localhost）。

## 运行

```bash
python3 -m http.server 8080   # 打开 http://localhost:8080
```

首次加载需联网取 three.js、MediaPipe、canvas-confetti 三个 CDN 资源。

## 技术

three.js r128 · Canvas 2D 转台图集 · 自定义 GLSL · Web Audio · MediaPipe Hands

## License

MIT
