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
  | "do-not-open"
  | "os-logo";

const iconFileNames: Record<IconName, string> = {
  trash: "corbeille",
  skills: "competences",
  projects: "projets",
  about: "a-propos",
  contact: "contact",
  cv: "cv",
  terminal: "terminal",
  minesweeper: "demineur",
  snack: "snack",
  snake: "snake",
  "do-not-open": "do-not-open",
  "os-logo": "logo-b",
};

const themeFolders: Record<ThemeName, string> = {
  bryan: "le-basic",
  lumina: "luminaos",
  retrodos: "retro",
  nightmare: "horreur",
};

export function iconForTheme(iconName: IconName, theme: ThemeName) {
  return `/icons/${themeFolders[theme]}/${iconFileNames[iconName]}.svg`;
}
