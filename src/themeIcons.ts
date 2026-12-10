import type { ThemeName } from "./themes";

export type IconName =
  | "trash"
  | "skills"
  | "projects"
  | "about"
  | "contact"
  | "cv"
  | "terminal"
  | "minesweeper"
  | "snack"
  | "snake"
  | "os-logo";

export function iconForTheme(iconName: IconName, theme: ThemeName) {
  if (theme === "bryan") {
    return `/icons/${iconName}.svg`;
  }

  return `/icons/${theme}/${iconName}.svg`;
}
