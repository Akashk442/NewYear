export const THEMES = {
  intro: { bg: "linear-gradient(#2a1150,#a8407a)", icon: "💗" },
  0: { bg: "radial-gradient(ellipse at 50% 38%,#3a62c4 0%,#1d3488 42%,#10143c 100%)", icon: "✨" },
  1: { bg: "radial-gradient(ellipse at 50% 46%,#3458b8 0%,#1a2e7a 48%,#0e1236 100%)", icon: "🏮" },
  2: { bg: "radial-gradient(ellipse at 50% 32%,#3a5fbe 0%,#1c327e 44%,#10143a 100%)", icon: "💌" },
  3: { bg: "radial-gradient(ellipse at 50% 40%,#3d64c4 0%,#1e3484 46%,#12163c 100%)", icon: "🌸" },
  4: { bg: "radial-gradient(ellipse at 50% 40%,#385cba 0%,#1b307c 46%,#10143a 100%)", icon: "📷" },
  5: { bg: "radial-gradient(ellipse at 50% 34%,#3b61c0 0%,#1d337f 44%,#12153a 100%)", icon: "🤍" },
  6: { bg: "radial-gradient(ellipse at 50% 36%,#4066c6 0%,#203684 44%,#12163c 100%)", icon: "🌠" },
  7: { bg: "radial-gradient(ellipse at 50% 42%,#4a4aa0 0%,#2a3278 38%,#1a1848 72%,#3a1c58 100%)", icon: "✨" },
};

export function themeFor(opened, step) {
  return opened ? THEMES[step] || THEMES[0] : THEMES.intro;
}
