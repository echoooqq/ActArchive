import { create } from "zustand";

type ThemeMode = "light" | "dark" | "warm" | "system";

interface ThemeState {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
}

/**
 * 主题状态管理
 * 完整的主题切换逻辑将在 P2-06 中实现
 */
export const useThemeStore = create<ThemeState>((set) => ({
  mode: "system",
  setMode: (mode) => set({ mode }),
}));
