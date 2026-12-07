// Design tokens from docs/SPEC.md section 6. Starting values, tuned on the S24 Ultra.
// Every text color meets WCAG AA on its own background. Scarlet is for graph
// lines and the thread motif, and meets the 3:1 minimum for non-text graphics.

export type Palette = {
  background: string;
  text: string;
  textSecondary: string;
  gold: string;
  scarlet: string;
};

export const palettes: Record<"light" | "dark", Palette> = {
  dark: {
    background: "#0E0D0B",
    text: "#EDE6D6",
    textSecondary: "#A89F8C",
    gold: "#C9A24A",
    scarlet: "#B8403A",
  },
  light: {
    background: "#F6F1E7",
    text: "#1F1B16",
    textSecondary: "#5C5447",
    gold: "#7A5C14",
    scarlet: "#8E1B1B",
  },
};

// Story scenes stay dark in both modes, like a theater.
export const stage: Palette = palettes.dark;
