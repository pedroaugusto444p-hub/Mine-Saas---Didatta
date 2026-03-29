const Colors = {
  primary: "#6C63FF",
  primaryLight: "#8B85FF",
  secondary: "#FF6B6B",
  accent1: "#4ECDC4",
  accent2: "#FFE66D",
  background: "#F8F7FF",
  cardBackground: "#FFFFFF",
  textPrimary: "#2D2D3A",
  textSecondary: "#6B6B80",
  textLight: "#9B9BB0",
  border: "#E8E8F0",
  white: "#FFFFFF",
  black: "#000000",
  success: "#4ECDC4",
  warning: "#FFE66D",
  error: "#FF6B6B",

  categoryColors: {
    Planejamentos: { start: "#6C63FF", end: "#8B85FF" },
    Letramento: { start: "#4ECDC4", end: "#45B7AA" },
    Sazonais: { start: "#FF6B6B", end: "#FF8E8E" },
    Dinâmicas: { start: "#FFE66D", end: "#FFD93D" },
    Matemática: { start: "#74B9FF", end: "#0984E3" },
    Arte: { start: "#FD79A8", end: "#E84393" },
  } as Record<string, { start: string; end: string }>,

  light: {
    text: "#2D2D3A",
    background: "#F8F7FF",
    tint: "#6C63FF",
    tabIconDefault: "#9B9BB0",
    tabIconSelected: "#6C63FF",
  },
};

export default Colors;
