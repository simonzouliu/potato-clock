# 🍅 小番茄专注时钟

可爱治愈风的番茄钟桌面软件，帮助你专注工作，高效生活。

## 功能特性

- 🍅 **经典番茄钟计时** — 工作25分钟 + 短休息5分钟 + 长休息15分钟
- ⚙️ **自定义时长** — 工作时长、休息时长、长休息间隔均可调整
- 📊 **任务统计** — 日/周/月统计图表 + 年度热力图 + 连续专注天数
- 🔔 **声音与通知** — 计时结束提示音 + Windows 桌面通知
- 🎨 **可爱治愈风** — 暖奶白背景、番茄暖橙、薄荷绿、天空蓝配色

## 技术栈

- **桌面框架**: Electron 42+
- **前端**: Vue 3 (Vite) + TailwindCSS 4
- **状态管理**: Pinia
- **数据库**: better-sqlite3
- **图表**: Chart.js
- **打包**: electron-builder

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式（浏览器预览）

```bash
npm run dev
```

浏览器访问 `http://localhost:5173`，可以在浏览器中预览界面。

### Electron 开发模式

```bash
# 先启动 Vite 开发服务器
npm run dev

# 再启动 Electron（需要 Vite 运行中）
npm run electron:dev
```

### 构建安装包

```bash
npm run electron:build
```

## 项目结构

```
potato_clock/
├── electron/                    # Electron 主进程
│   ├── main.js                  # 主进程入口
│   ├── preload.js               # contextBridge
│   ├── database.js              # SQLite 数据库操作
│   ├── tray.js                  # 系统托盘
│   └── notification.js         # 通知与音效
├── src/                         # Vue 3 渲染进程
│   ├── App.vue                  # 根组件（标题栏+导航）
│   ├── main.js                  # Vue 入口
│   ├── style.css                # 全局样式 + TailwindCSS
│   ├── electronapi-mock.js     # 浏览器环境 API 模拟
│   ├── components/
│   │   ├── Timer.vue            # 圆形计时器
│   │   ├── TimerControls.vue    # 开始/暂停/跳过按钮
│   │   ├── ProgressRing.vue     # SVG 进度环
│   │   ├── DailySummary.vue    # 今日简要统计
│   │   └── NavBar.vue           # 底部导航
│   ├── views/
│   │   ├── HomeView.vue         # 主页（计时器）
│   │   ├── StatsView.vue        # 统计页面
│   │   └── SettingsView.vue     # 设置页面
│   ├── stores/
│   │   ├── timer.js             # 计时器状态
│   │   ├── settings.js          # 用户设置
│   │   └── stats.js             # 统计数据
│   └── assets/
│       ├── icons/               # 图标
│       └── sounds/              # 提示音效
├── package.json
├── vite.config.js
├── electron-builder.yml         # 打包配置
└── README.md
```

## 配色方案

| 用途 | 颜色 | 色值 |
|------|------|------|
| 主背景 | 暖奶白 | `#FFF5F0` |
| 工作状态 | 番茄暖橙 | `#FF8C69` |
| 短休息 | 薄荷绿 | `#A8E6CF` |
| 长休息 | 天空蓝 | `#B8D4E3` |
| 强调色 | 珊瑚红 | `#FF6B6B` |
| 文字 | 暖棕 | `#5D4037` |

## License

MIT
