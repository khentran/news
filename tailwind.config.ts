import type { Config } from "tailwindcss";
const v = (n: string) => `var(--${n})`;
export default { content: ["./app/**/*.tsx", "./components/**/*.tsx"], theme: { extend: {
  colors: { bg: v("bg"), ink: v("ink"), muted: v("muted"), accent: v("accent"), line: v("line") },
  fontFamily: { head: ["'Playfair Display'", "Georgia", "serif"], sans: ["Inter", "system-ui", "sans-serif"] } } } } satisfies Config;
