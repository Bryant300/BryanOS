export type ThemeName = "bryan" | "lumina" | "retrodos" | "nightmare";

export const themeOptions: { id: ThemeName; label: string }[] = [
  { id: "bryan", label: "Le Basic" },
  { id: "lumina", label: "LuminaOS" },
  { id: "retrodos", label: "Retro" },
  { id: "nightmare", label: "Horreur" },
];

export function isThemeName(value: string | null): value is ThemeName {
  return (
    value === "bryan" ||
    value === "lumina" ||
    value === "retrodos" ||
    value === "nightmare"
  );
}
