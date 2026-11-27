import { ThemeConfig } from "../types";
export type Tokens = ThemeConfig & {
  radius: { sm: number; md: number; lg: number; xl: number };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  type: {
    caption: number;
    body: number;
    bodyLarge: number;
    title: number;
    heading: number;
    display: number;
  };
  shadow: { color: string; opacity: number; radius: number; elevation: number };
};
export const createTokens = (theme: ThemeConfig): Tokens => ({
  ...theme,
  radius: { sm: 10, md: 16, lg: 22, xl: 30 },
  spacing: { xs: 6, sm: 10, md: 16, lg: 22, xl: 30, xxl: 40 },
  type: {
    caption: 12,
    body: 14,
    bodyLarge: 16,
    title: 18,
    heading: 22,
    display: 28,
  },
  shadow: { color: "#14213D", opacity: 0.08, radius: 12, elevation: 3 },
});
