# 名画改造计划 - 技术架构文档

## 1. 架构设计

```mermaid
graph TB
    subgraph "前端层 Frontend Layer"
        A[HTML5 Canvas/SVG] --> B[React Components]
        B --> C[State Management]
        C --> D[Gesture Handler]
    end
    
    subgraph "数据层 Data Layer"
        E[Local Storage] --> F[Image Assets]
        F --> G[Sticker Data]
    end
    
    subgraph "外部服务 External Services"
        H[WeChat JS-SDK] --> I[Share API]
        J[Canvas API] --> K[Image Export]
    end
    
    B --> E
    D --> B
    B --> H
    B --> J
```

## 2. 技术说明

### 2.1 前端技术栈
- **框架**: React 18 + TypeScript
- **构建工具**: Vite
- **样式**: Tailwind CSS 3
- **动画**: Framer Motion
- **手势**: @use-gesture/react
- **画布**: react-konva (Canvas渲染) 或纯SVG
- **状态管理**: Zustand (轻量级状态管理)

### 2.2 初始化工具
- **项目脚手架**: Vite (npm create vite@latest)

### 2.3 后端服务
- **后端**: 无需后端服务，纯前端实现
- **数据**: 静态资源文件，无需数据库

### 2.4 部署方案
- **托管**: 静态网站托管（如Vercel、Netlify、GitHub Pages）
- **CDN**: 图片资源使用CDN加速

## 3. 路由定义

| 路由 | 用途 | 组件 |
|------|------|------|
| `/` | 欢迎页 | WelcomePage |
| `/create` | 创作页 | CreatePage |
| `*` | 404页面 | NotFoundPage |

## 4. 组件架构

### 4.1 组件树

```
App
├── WelcomePage
│   ├── LogoAnimation
│   ├── TitleSection
│   └── StartButton
└── CreatePage
    ├── Header
│   ├── BackButton
│   ├── PageTitle
│   └── BrandLogo
    ├── PaintingSelector
    │   └── PaintingCard[]
    ├── Canvas
    │   ├── BackgroundLayer
    │   ├── PaintingLayer
    │   └── StickerLayer
    │       └── Sticker[]
    ├── StickerPanel
    │   ├── TabBar
│   ├── AccessoryGrid
│   ├── EmojiGrid
│   └── TextGrid
    └── ControlBar
        ├── UndoButton
        ├── RedoButton
        ├── ClearButton
        ├── SaveButton
        └── ShareButton
```

### 4.2 核心组件说明

| 组件名称 | 功能描述 | 关键属性 |
|---------|---------|---------|
| `Canvas` | 主画布组件，管理所有图层 | width, height, scale |
| `Sticker` | 单个贴纸组件，支持拖拽缩放旋转 | id, type, x, y, scale, rotation, image |
| `PaintingSelector` | 名画选择器，横向滚动 | paintings, selectedId, onSelect |
| `StickerPanel` | 底部素材面板，tab切换 | activeTab, onStickerSelect |
| `ControlBar` | 底部控制栏，操作按钮 | onUndo, onRedo, onClear, onSave, onShare |

## 5. 数据模型

### 5.1 数据模型定义

```mermaid
erDiagram
    PAINTING ||--o{ STICKER : contains
    PAINTING {
        string id PK
        string name
        string imageUrl
        string thumbnailUrl
        int width
        int height
    }
    STICKER {
        string id PK
        string type "accessory/emoji/text"
        string name
        string imageUrl
        int x
        int y
        float scale
        float rotation
        int zIndex
    }
    BACKGROUND {
        string id PK
        string name
        string imageUrl
    }
```

### 5.2 数据定义

```typescript
interface Painting {
  id: string;
  name: string;
  imageUrl: string;
  thumbnailUrl: string;
  width: number;
  height: number;
}

interface Sticker {
  id: string;
  type: 'accessory' | 'emoji' | 'text';
  name: string;
  imageUrl: string;
  x: number;
  y: number;
  scale: number;
  rotation: number;
  zIndex: number;
}

interface Background {
  id: string;
  name: string;
  imageUrl: string;
}

interface CanvasState {
  selectedPainting: Painting | null;
  selectedBackground: Background | null;
  stickers: Sticker[];
  history: CanvasState[];
  historyIndex: number;
}
```

### 5.3 静态数据结构

```typescript
const paintings: Painting[] = [
  { id: 'mona-lisa', name: '蒙娜丽莎', imageUrl: './assets/paintings/蒙娜丽莎大.png', ... },
  { id: 'scream', name: '呐喊', imageUrl: './assets/paintings/呐喊大.png', ... },
  // ...
];

const accessories: Sticker[] = [
  { id: 'sunglasses', type: 'accessory', name: '墨镜', imageUrl: './assets/accessories/墨镜.png', ... },
  // ...
];

const emojis: Sticker[] = [
  { id: '100', type: 'emoji', name: '100分', imageUrl: './assets/emoji/100分.png', ... },
  // ...
];

const textStickers: Sticker[] = [
  { id: 'master-silent', type: 'text', name: '大师看了都沉默', imageUrl: './assets/texts/大师看了都沉默.png', ... },
  // ...
];

const backgrounds: Background[] = [
  { id: 'bg1', name: '背景1', imageUrl: './assets/backgrounds/p1.jpg' },
  // ...
];
```

## 6. 核心功能实现

### 6.1 拖拽功能
使用 `@use-gesture/react` 库实现触摸和鼠标手势：
- 单指拖拽移动贴纸
- 双指缩放和旋转
- 边界检测防止贴纸移出画布

### 6.2 撤销/重做
使用状态历史栈实现：
- 每次操作保存当前状态到history数组
- 撤销时回退到上一个状态
- 重做时前进到下一个状态

### 6.3 保存图片
使用 Canvas API：
- 将SVG/Canvas内容转换为base64图片
- 创建下载链接或调用Web Share API

### 6.4 微信分享
集成微信JS-SDK：
- 配置公众号AppID和签名
- 调用updateAppMessageShareData接口
- 自定义分享标题、描述、图片

## 7. 性能优化

### 7.1 图片优化
- 使用WebP格式压缩图片
- 实现图片懒加载
- 使用缩略图预览，大图按需加载

### 7.2 代码优化
- 组件懒加载（React.lazy）
- 虚拟滚动（长列表优化）
- 防抖和节流（手势事件）

### 7.3 缓存策略
- Service Worker缓存静态资源
- LocalStorage缓存用户作品

## 8. 项目目录结构

```
可画大广赛/
├── public/
│   └── assets/
│       ├── paintings/          # 名画素材
│       ├── accessories/        # 配饰素材
│       ├── emoji/              # Emoji素材
│       ├── texts/              # 文字贴纸
│       ├── backgrounds/        # 背景图
│       └── brand/              # 品牌素材
├── src/
│   ├── components/
│   │   ├── Canvas/
│   │   ├── Sticker/
│   │   ├── PaintingSelector/
│   │   ├── StickerPanel/
│   │   └── ControlBar/
│   ├── pages/
│   │   ├── WelcomePage/
│   │   └── CreatePage/
│   ├── store/
│   │   └── useCanvasStore.ts   # Zustand状态管理
│   ├── hooks/
│   │   ├── useGesture.ts
│   │   └── useHistory.ts
│   ├── utils/
│   │   ├── imageExport.ts
│   │   └── wechatShare.ts
│   ├── data/
│   │   └── assets.ts           # 素材数据
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```