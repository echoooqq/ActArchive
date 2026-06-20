/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // 8px 网格系统：基础单位 8px，4px 作为半步
      spacing: {
        0.5: "4px", // 半步
        1: "8px",
        1.5: "12px",
        2: "16px",
        2.5: "20px",
        3: "24px",
        4: "32px",
        5: "40px",
        6: "48px",
        8: "64px",
      },
      // 颜色系统：通过 CSS 变量驱动，支持三主题切换
      colors: {
        bg: {
          primary: "var(--color-bg-primary)",
          secondary: "var(--color-bg-secondary)",
          tertiary: "var(--color-bg-tertiary)",
        },
        text: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
          tertiary: "var(--color-text-tertiary)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          hover: "var(--color-accent-hover)",
          soft: "var(--color-accent-soft)",
        },
        success: "var(--color-success)",
        warning: "var(--color-warning)",
        danger: "var(--color-danger)",
        border: {
          DEFAULT: "var(--color-border)",
          soft: "var(--color-border-soft)",
        },
      },
      // 圆角系统：标签 6px / 小元素 8px / 按钮 10px / 输入框 12px / 卡片 16px / 大卡片 20px
      borderRadius: {
        sm: "6px",
        md: "8px",
        btn: "10px",
        input: "12px",
        card: "16px",
        lg: "20px",
      },
      // 字体系统：混合方案，中文用系统字体，英文/数字用 Inter
      fontFamily: {
        sans: "var(--font-sans)",
        mono: "var(--font-mono)",
      },
      // 字号刻度：12/13/14/16/18/20/24/30/36/48px，基准 14px
      fontSize: {
        xs: "12px",
        sm: "13px",
        base: "14px",
        md: "16px",
        lg: "18px",
        xl: "20px",
        "2xl": "24px",
        "3xl": "30px",
        "4xl": "36px",
        "5xl": "48px",
      },
      // 动效系统：快速 150ms / 标准 200ms / 强调 300ms / 弹跳 400ms
      transitionDuration: {
        fast: "150ms",
        normal: "200ms",
        emphasis: "300ms",
        bounce: "400ms",
      },
      // 4 种缓动函数
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
        inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
        bounce: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        spring: "cubic-bezier(0.34, 1.3, 0.64, 1)",
      },
      // z-index 层级：6 级
      zIndex: {
        base: "0",
        dropdown: "100",
        sticky: "200",
        overlay: "300",
        modal: "400",
        toast: "500",
      },
      // 阴影系统：4 级柔和多层投影
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        xl: "var(--shadow-xl)",
      },
      // 毛玻璃效果
      backdropBlur: {
        panel: "20px",
        card: "12px",
        input: "8px",
      },
    },
  },
  plugins: [],
};
