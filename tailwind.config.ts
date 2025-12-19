import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      listStyleType: {
        alpha: 'lower-alpha',  // 字母列表（a, b, c, ...）
        roman: 'upper-roman',  // 罗马数字（I, II, III, ...）
        square: 'square',      // 方块符号（■）
        circle: 'circle',      // 圆形符号（○）
      },
    },
  },
  plugins: [],
} satisfies Config;
