# Birthday Interactive 原主题保留

保留原Theme、CSS、fonts、业务Store及四个真实页内场景。Particles/Scene1至4/三弹窗均为原单页局部实现，无跨页共享组件，不虚构用途。原9状态ZIP文件归档，当前10个原生snapshot对象及bundle marker完整保留。

# 设计指南：奇想剪贴簿（交互式生日礼物网站）

## 1. 核心设计理念

**“数字世界里的手作温度”**

本项目的核心目标是打造一个充满仪式感、高度互动的移动端生日礼物网站。我们采用了**“奇想剪贴簿”（Whimsical Scrapbook）**的创新型品牌驱动设计方法，将实体手作材料的质感（纸张、布料、拍立得、贴纸）与数字化交互（动效、物理反馈、粒子特效）无缝融合，营造出一种亲密、趣味又带点复古氛围的情感体验。

*   **情感基调：** 亲密、趣味、温暖、惊喜。避免儿童化，追求一种有设计感的“Kawaii”美学和复古手账感。
*   **设计原则：**
    *   **材料隐喻（Material Metaphor）：** 设计的每一层都是实体材料的映射（纸、照片、贴纸）。边缘必须带有轻微的不规则或纹理，避免死板的完美几何形状。
    *   **触觉互动（Tactile Quality）：** 每次点击或悬停都应带来类似真实物理世界的反馈（例如剥离贴纸、压下厚纸板）。
    *   **有节制的活泼（Restrained Whimsy）：** 色彩以柔和复古的粉蜡笔色（Pastel）为主，拒绝荧光或赛博朋克感。高饱和度仅用于小面积的交互亮点。
    *   **动态仪式感（Dynamic Ritual）：** 过渡动画（如拆开信封、拍立得显影）不仅仅是视觉效果，它们承载了送礼的仪式感。

## 2. 视觉方向与物理法则

**方法论简述：剪贴簿材料隐喻**
将屏幕视为一张有纹理的奶油色基底手工纸。各种元素（拍立得、标签、手写信）像贴纸或剪报一样叠在上面。

**物理规则（Visual Physics）：**
*   **光照：** 漫反射环境光，带有微弱的角度光线，用于产生纸张堆叠的接触阴影。
*   **深度（Depth）：** 采用明确的分层结构（Layered Depth）。通过清晰但不夸张的投影（Drop Shadows），而非模糊发光，来表现纸张堆叠的厚度。
*   **边缘（Edges）：** 卡片和照片应采用轻微圆角（4px-8px）或刻意的不规则波浪边缘，模拟手工剪裁的感觉。拒绝极度平滑的圆润（如大圆角药丸按钮）和绝对的锐利（0px直线）。
*   **纹理（Texture）：** 大量使用噪点（Noise）叠加、轻微的布纹（波点、条纹）和纸张颗粒感。纯色块必须辅以质感混合。

## 3. 字体系统与排版规则

**字体组合策略：**
*   **展示/标题 (Display/Headline)：** `Anton` (Google Fonts) - 超粗、紧凑的无衬线体。在淡雅背景上使用白色，并配以深色文字阴影或色块包围，模仿醒目的杂志剪报或贴纸标题。
*   **正文/界面 (Body/UI)：** `DM Serif Text` (Google Fonts) - 经典但偏现代化的过渡期衬线体。字重适中，在手写信/祝福语区域提供静谧的阅读感。
*   **中文后备 (CJK)：** `jfOpenHuninn` (粉圓體, emfont) - 圆润、活泼但结构扎实的黑体变体，与“Kawaii”美学呼应，同时保证良好的可读性，避免使用呆板的系统默认黑体。

**排版比例尺 (Type Scale Ratio - Major Third 1.250)：**
*   **基准字号 (Body)：** 16px (移动端)。
*   **展示级 (Display)：** 大号加粗，字距紧凑，适用于开场信封和核心爆发卡片。
*   **标签修饰：** 使用方括号 `[标签]` 或明显的色块底纹，模仿手账中的胶带标记。

## 4. 色彩与阴影策略

**色彩调色板：复古粉彩 (Vintage Pastel)**
基于参考图的色系提取，并为了避免色彩单调或 AI 常见的“全屏暖黄色”，建立了 60/30/10 的色彩分布，强调材质的对比。

*   **基底 (Background) - 60%：** 奶油纸张色 (`#FAF0E6`) 和 樱花粉 (`#F9C6CF`)，提供温暖柔和的环境。
*   **表面 (Surface) - 30%：** 纯白拍立得相框 (`#FEFEFE`)，以及作为对比冷色的薰衣草紫条纹色 (`#D4B8E0`)。
*   **强调色 (Accent) - 10%：** 星光金 (`#F5C842`) 和 薄荷绿 (`#B2EBD2`)。用于贴纸元素、礼物盒亮点和可点击区域。
*   **文本 (Text)：** 避免纯黑。主要使用深棕木色 (`#5A3E36`) 以维持复古温和的基调；次要信息使用银灰 (`#B0B8C1`)。

**阴影 (Shadows)：**
模仿纸张堆叠。阴影颜色需带有环境色倾向（例如深棕红或深粉的低透明度，而非死黑）。
*   **纸张悬浮 (Floating)：** `0px 4px 12px rgba(90, 62, 54, 0.12)`
*   **贴纸按压 (Pressed)：** 阴影几乎消失，位置轻微下移，模拟贴纸被按扁在纸上。

## 5. 核心组件配方 (Tailwind 风格)

**场景 1：拍立得照片卡片 (Polaroid Card)**
*   **Default:** `bg-white p-tight pb-comfortable shadow-[0_4px_12px_rgba(90,62,54,0.08)] border border-[#E5D8D0] rotate-[-2deg] transition-all duration-300 ease-out`
*   **Hover:** `hover:-translate-y-1 hover:rotate-0 hover:shadow-[0_8px_16px_rgba(90,62,54,0.12)] z-10`
*   **Active:** `active:scale-95 active:shadow-[0_2px_4px_rgba(90,62,54,0.08)]`
*   *设计意图：不规则的旋转模拟随意摆放的照片，点击时的物理缩放带来真实的手感。*

**场景 2：贴纸风主按钮 (Sticker Button)**
*   **Default:** `bg-accent-yellow text-text-primary font-display uppercase px-snug py-micro rounded-[12px] border-[2px] border-white shadow-[2px_2px_0px_#5A3E36] transition-transform duration-150`
*   **Active (Click):** `active:translate-x-[2px] active:translate-y-[2px] active:shadow-none`
*   *设计意图：厚重的白色描边和硬阴影（Offset shadow）再现立体贴纸风格，按压时阴影消失表现被按压在基底上。*

**场景 3：手写信纸张 (Letter Paper)**
*   **Default:** `bg-surface-cream text-text-primary font-body p-comfortable border-t-[8px] border-accent-pink shadow-[0_2px_8px_rgba(0,0,0,0.05)] bg-[url('noise-texture.png')]`
*   *设计意图：带有一条彩色“胶带”修饰的简约信纸。*

## 6. 动效与交互行为

采用 **Bounce** 与 **Click** 两种动效原型，匹配其手工、俏皮的风格。

1.  **信封开场 (Envelope Reveal) - Flow 动效：**
    *   *机制：* 信封展开使用缓入缓出的平滑过渡（duration-500 ease-in-out），随后标题卡片以轻微的阻尼弹性（Spring）向上飘出。
    *   *目的：* 建立叙事连续性，营造期待感。
2.  **密码锁错误贴纸摇头 (Error Shake) - Bounce 动效：**
    *   *机制：* 左右快速抖动两下，配合贴纸的细微形变。
    *   *目的：* 将“错误”这种挫败感转化为可爱的彩蛋体验。
3.  **礼物盒点击悬停 (Gift Hover) - Bounce 动效：**
    *   *机制：* 鼠标悬停（或长按）时，礼物盒像被揭开一角的贴纸，一侧轻微抬起（rotate + translate）。
    *   *目的：* 提供强烈的视觉反馈，强化材质隐喻。
4.  **全局粒子 (Particles)：**
    *   *机制：* 随触摸轨迹产生极低透明度的银星和花瓣缓慢下落（Drift动效，duration 3000ms+）。注意：在开启 `prefers-reduced-motion` 时**必须禁用**此效果。

## 7. 质量检验关卡 (Quality Gates)

**【反 AI 痕迹检查】：**
*   [x] 绝对没有使用深紫色背景、霓虹发光边框或高对比渐变按钮。
*   [x] 色彩未使用 AI 默认的“高级黑”或“全屏无对比黄”。
*   [x] 不存在“赛博朋克”风格的控制面板排版。
*   [x] 文案必须具备真实场景感（避免 "Lorem Ipsum", "Button Name"）。

**【视觉连贯性检查】：**
*   [x] 星光金（Accent）和薄荷绿是否在一片粉白之中足够醒目，能引导视觉焦点？（是，对比度足够，作为点缀存在）。
*   [x] 深棕色的文本是否清晰易读？（是，`#5A3E36` 与底色形成强对比，同时比纯黑更柔和）。
*   [x] 是否每一种动画都服务于交互或情感表达（反馈、引导、连续性、品牌表达）？（是，没有无意义的干扰性滚动特效）。
*   [x] CJK 字体使用了 emfont 提供的优质开源黑体，避免了默认字体的割裂感。

---
这份设计规范确保了最终的互动网站既有一看便知的“手工剪贴簿”高级复古趣味感，又能保障现代移动端网页的顺滑、清晰和高互动标准。


{
  "colors": {
    "brand-primary": "hsl(350 78% 88%)",
    "brand-accent": "hsl(45 90% 61%)",
    "surface-base": "hsl(30 50% 94%)",
    "surface-raised": "hsl(0 0% 100%)",
    "surface-muted": "hsl(349 71% 88%)",
    "text-primary": "hsl(14 25% 28%)",
    "text-secondary": "hsl(212 11% 72%)",
    "text-disabled": "hsl(30 20% 70%)",
    "border-subtle": "hsl(30 25% 85%)",
    "border-strong": "hsl(14 25% 28%)",
    "border-white": "hsl(0 0% 100%)",
    "semantic-success": "hsl(153 58% 81%)",
    "semantic-warning": "hsl(45 90% 61%)",
    "semantic-error": "hsl(350 78% 88%)",
    "semantic-mint": "hsl(153 58% 81%)",
    "semantic-lavender": "hsl(282 39% 80%)"
  },
  "fontSize": {
    "caption": [
      "13px",
      {
        "lineHeight": "1.4",
        "letterSpacing": "0.02em",
        "fontWeight": "400"
      }
    ],
    "body": [
      "16px",
      {
        "lineHeight": "1.6",
        "letterSpacing": "0em",
        "fontWeight": "400"
      }
    ],
    "body-lg": [
      "20px",
      {
        "lineHeight": "1.5",
        "letterSpacing": "0em",
        "fontWeight": "400"
      }
    ],
    "h3": [
      "25px",
      {
        "lineHeight": "1.3",
        "letterSpacing": "0em",
        "fontWeight": "500"
      }
    ],
    "h2": [
      "31px",
      {
        "lineHeight": "1.2",
        "letterSpacing": "-0.01em",
        "fontWeight": "600"
      }
    ],
    "h1": [
      "39px",
      {
        "lineHeight": "1.1",
        "letterSpacing": "-0.01em",
        "fontWeight": "800"
      }
    ],
    "display": [
      "61px",
      {
        "lineHeight": "1.0",
        "letterSpacing": "-0.02em",
        "fontWeight": "900"
      }
    ]
  },
  "fontFamily": {
    "display": [
      "Anton",
      "ui-sans-serif",
      "Impact",
      "sans-serif"
    ],
    "body": [
      "DM Serif Text",
      "ui-serif",
      "Georgia",
      "serif"
    ],
    "zh": [
      "jfOpenHuninn",
      "PingFang SC",
      "Hiragino Sans GB",
      "Microsoft YaHei",
      "sans-serif"
    ],
    "_zh_source": {
      "provider": "emfont",
      "fontId": "jfOpenHuninn",
      "css_url": "https://font.emtech.cc/css/jfOpenHuninn",
      "weight_url": "https://font.emtech.cc/css/jfOpenHuninn/400",
      "license": "OFL-1.1",
      "weights_used": [
        400
      ],
      "rationale": "粉圆体（jfOpenHuninn）圆润且略带手写质感，完美契合手工剪贴簿和可爱的品牌关键词，同时避免了标准黑体的死板。"
    }
  },
  "spacing": {
    "micro": "4px",
    "tight": "8px",
    "snug": "12px",
    "base": "16px",
    "comfortable": "24px",
    "loose": "32px",
    "section": "64px",
    "section-y": "96px",
    "macro": "128px",
    "stack-sm": "24px",
    "stack-md": "32px",
    "stack-lg": "64px"
  },
  "borderRadius": {
    "none": "0px",
    "sm": "4px",
    "md": "8px",
    "lg": "12px",
    "xl": "16px",
    "full": "9999px"
  },
  "boxShadow": {
    "sticker": "2px 2px 0px hsl(14 25% 28%)",
    "card-subtle": "0 4px 12px hsla(14, 25%, 28%, 0.08)",
    "card-hover": "0 8px 16px hsla(14, 25%, 28%, 0.12)",
    "none": "none"
  },
  "_type_scale_ratio": {
    "ratio": 1.25,
    "ratio_name": "Major Third",
    "body_px": 16,
    "steps": {
      "caption": -1,
      "body": 0,
      "body-lg": 1,
      "h3": 2,
      "h2": 3,
      "h1": 4,
      "display": 6
    },
    "rounded_px": {
      "caption": 13,
      "body": 16,
      "body-lg": 20,
      "h3": 25,
      "h2": 31,
      "h1": 39,
      "display": 61
    },
    "notes": "采用 1.25 Major Third 比例，适合移动端兼顾正文阅读（手写信场景）与大字号标题（展示爆发场景）的层次跳跃需求。"
  },
  "_spacing_rhythm": {
    "base_px": 8,
    "allowed_multipliers": [
      0.5,
      1,
      1.5,
      2,
      3,
      4,
      6,
      8,
      12,
      16,
      20,
      24
    ],
    "tokens": {
      "spacing-micro": 4,
      "spacing-tight": 8,
      "spacing-snug": 12,
      "spacing-base": 16,
      "spacing-comfortable": 24,
      "spacing-loose": 32,
      "spacing-section": 64,
      "spacing-section-y": 96,
      "spacing-macro": 128,
      "spacing-stack-sm": 24,
      "spacing-stack-md": 32,
      "spacing-stack-lg": 64
    }
  },
  "layoutMode": "HYBRID",
  "_pre_emit_scores": {
    "P": 5,
    "H": 5,
    "E": 5,
    "S": 5,
    "R": 5,
    "V": 5,
    "R_prime": 5,
    "mean": 5,
    "attempts": 1,
    "notes": "完全符合参考方向的要求：具有强烈个性的 Pastel 复古剪贴簿配色；字体组合（粗实无衬线显示 + 过渡期衬线正文）强化了拼贴感；避免了一切 AI 赛博或常规应用排版的陈词滥调。"
  }
}
