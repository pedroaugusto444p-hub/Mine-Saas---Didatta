const categoryColors = {
  Planejamentos: { start: "#6C63FF", end: "#8B85FF" },
  Letramento: { start: "#4ECDC4", end: "#45B7AA" },
  Sazonais: { start: "#FF6B6B", end: "#FF8E8E" },
  "Dinâmicas": { start: "#FFE66D", end: "#FFD93D" },
  "Matemática": { start: "#74B9FF", end: "#0984E3" },
  Arte: { start: "#FD79A8", end: "#E84393" },
} as Record<string, { start: string; end: string }>;

const light = {
  primary: "#6C63FF",
  primaryLight: "#8B85FF",
  secondary: "#FF6B6B",
  accent1: "#4ECDC4",
  accent2: "#FFE66D",
  background: "#F8F7FF",
  cardBackground: "#FFFFFF",
  surfaceBackground: "#F0EFFF",
  textPrimary: "#2D2D3A",
  textSecondary: "#6B6B80",
  textLight: "#9B9BB0",
  border: "#E8E8F0",
  tabBar: "#FFFFFF",
  white: "#FFFFFF",
  black: "#000000",
  categoryColors,
};

const dark = {
  primary: "#7C73FF",
  primaryLight: "#9B95FF",
  secondary: "#FF6B6B",
  accent1: "#4ECDC4",
  accent2: "#FFE66D",
  background: "#0F0E1A",
  cardBackground: "#1C1B2E",
  surfaceBackground: "#17162A",
  textPrimary: "#F0EFFF",
  textSecondary: "#9B9BB8",
  textLight: "#5A5A7A",
  border: "#2C2B42",
  tabBar: "#1C1B2E",
  white: "#FFFFFF",
  black: "#000000",
  categoryColors,
};

export type ThemeColors = typeof light;

export function getThemeColors(isDark: boolean): ThemeColors {
  return isDark ? dark : light;
}

const Colors = light;
export default Colors;
