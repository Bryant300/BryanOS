export type ThemeName = "bryan" | "lumina" | "retrodos" | "nightmare";

export const themeOptions: { id: ThemeName; label: string }[] = [
  { id: "bryan", label: "BryanOS" },
  { id: "lumina", label: "Lumina OS" },
  { id: "retrodos", label: "RetroDOS" },
  { id: "nightmare", label: "Nightmare OS" },
];

export function isThemeName(value: string | null): value is ThemeName {
  return (
    value === "bryan" ||
    value === "lumina" ||
    value === "retrodos" ||
    value === "nightmare"
  );
}
