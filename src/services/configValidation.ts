import { LayoutConfig } from "../types";
const hex = (v: unknown) =>
  typeof v === "string" && /^#[0-9A-Fa-f]{6}$/.test(v);
export function isLayoutConfig(value: unknown): value is LayoutConfig {
  if (!value || typeof value !== "object") return false;
  const v = value as LayoutConfig;
  return (
    typeof v.version === "number" &&
    !!v.theme &&
    [
      "primary",
      "secondary",
      "background",
      "surface",
      "textPrimary",
      "textSecondary",
      "accent",
    ].every((k) => hex((v.theme as unknown as Record<string, unknown>)[k])) &&
    Array.isArray(v.tabs) &&
    Array.isArray(v.sections) &&
    v.sections.every(
      (s) =>
        !!s &&
        typeof s.id === "string" &&
        typeof s.type === "string" &&
        !!s.background &&
        Array.isArray(s.items),
    )
  );
}
