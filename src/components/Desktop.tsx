import { useRef, useState } from "react";
import DesktopIcon from "./DesktopIcon";
import Window from "./Window";
import { Taskbar } from "./Taskbar";
import CV from "./CV";
import About from "./About";
import Skills from "./Skills";
import Contact from "./Contact";
import Terminal from "./Terminal";
import Trash from "./Trash";
import Minesweeper from "./Minesweeper";
import Snack from "./Snack";
import Snake from "./Snake";
import Secret from "./Secret";
import type { ThemeName } from "../themes";
import { iconForTheme } from "../themeIcons";

const projects = [
  {
    name: "Balalike",
    id: "balalike",
    description:
      "Le fil des promenades : une communauté de balades validées, prêtes à être parcourues à son rythme.",
    url: "https://balalike.vercel.app/",
  },
  {
    name: "Snack Turquie",
    id: "snack-turquie",
    description:
      "Site du snack avec ses horaires, ses plats populaires et ses options de commande.",
    url: "https://snack-turquie.vercel.app/",
  },
  {
    name: "Rapport T.I. — AKIS Studio",
    id: "rapport-ti",
    description:
      "Dossier de préformation : rapport d’entreprise, interview, parcours et conclusion.",
    url: "https://2026.webdev-cf2m.be/Stagiaires/bryan/T.I/TI-Prefo/",
  },
  {
    name: "Berlin",
    id: "berlin",
    description:
      "Site de présentation de Berlin avec des rubriques sur sa géographie, son histoire, sa culture et une galerie.",
    url: "https://2026.webdev-cf2m.be/Stagiaires/bryan/T.I/TI1/public/",
  },
  {
    name: "Maison Rosalie",
    id: "maison-rosalie",
    description:
      "Site autour du chocolat et de recettes, avec leurs temps de préparation et niveaux de difficulté.",
    url: "https://chez-rosalie.webdev-cf2m.be/",
  },
];

interface DesktopProps {
  theme: ThemeName;
  soundEnabled: boolean;
  cursorEnabled: boolean;
  onThemeChange: (theme: ThemeName) => void;
  onSoundToggle: () => void;
  onCursorToggle: () => void;
}

function Desktop({
  theme,
  soundEnabled,
  cursorEnabled,
  onThemeChange,
  onSoundToggle,
  onCursorToggle,
}: DesktopProps) {
  const [openFolders, setOpenFolders] = useState<string[]>([]);
  const [minimizedFolders, setMinimizedFolders] = useState<string[]>([]);
  const [activeFolder, setActiveFolder] = useState<string | null>(null);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [windowFocusRequest, setWindowFocusRequest] = useState({
    id: "",
    version: 0,
  });
  const [taskbarFocusRequest, setTaskbarFocusRequest] = useState({
    id: "",
    version: 0,
  });
  const iconRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  function requestWindowFocus(id: string) {
    setWindowFocusRequest((previous) => ({
      id,
      version: previous.version + 1,
    }));
  }

  function openFolder(id: string) {
    setOpenFolders((previous) =>
      previous.includes(id) ? previous : [...previous, id],
    );
    setMinimizedFolders((previous) =>
      previous.filter((folderId) => folderId !== id),
    );
    setActiveFolder(id);
    setStartMenuOpen(false);
    requestWindowFocus(id);
  }

  function showNextFolder(excludingId: string) {
    const nextFolder =
      openFolders
        .filter(
          (folderId) =>
            folderId !== excludingId && !minimizedFolders.includes(folderId),
        )
        .at(-1) ?? null;

    setActiveFolder(nextFolder);
  }

  function minimizeFolder(id: string) {
    setMinimizedFolders((previous) =>
      previous.includes(id) ? previous : [...previous, id],
    );
    setTaskbarFocusRequest((previous) => ({
      id,
      version: previous.version + 1,
    }));

    if (activeFolder === id) {
      showNextFolder(id);
    }
  }

  function selectTaskbarFolder(id: string) {
    if (minimizedFolders.includes(id)) {
      setMinimizedFolders((previous) =>
        previous.filter((folderId) => folderId !== id),
      );
      setActiveFolder(id);
      requestWindowFocus(id);
      return;
    }

    if (activeFolder === id) {
      minimizeFolder(id);
      return;
    }

    setActiveFolder(id);
    requestWindowFocus(id);
  }

  function closeFolder(id: string) {
    const remainingFolders = openFolders.filter((folderId) => folderId !== id);

    setOpenFolders(remainingFolders);
    setMinimizedFolders((previous) =>
      previous.filter((folderId) => folderId !== id),
    );

    if (activeFolder === id) {
      const nextFolder =
        remainingFolders
          .filter((folderId) => !minimizedFolders.includes(folderId))
          .at(-1) ?? null;
      setActiveFolder(nextFolder);
    }

    iconRefs.current[id]?.focus();
  }
  const folders = [
    {
      id: "corbeille",
      icon: iconForTheme("trash", theme),
      label: "Corbeille",
      info: "Vider la corbeille",
      content: <Trash theme={theme} />,
    },
    {
      id: "competence",
      icon: iconForTheme("skills", theme),
      label: "Compétences",
      info: "Mes compétences",
      content: <Skills />,
    },
    {
      id: "projects",
      icon: iconForTheme("projects", theme),
      label: "Projets",
      info: "Mes projets",
      content: (
        <section className="projects-list" aria-label="Mes projets web">
          <p className="projects-list__intro">
            Quelques projets consultables en ligne.
          </p>
          {projects.map((project) => (
            <article className="project-card" key={project.url}>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visiter le projet
              </a>
            </article>
          ))}
        </section>
      ),
    },
    {
      id: "apropos",
      icon: iconForTheme("about", theme),
      label: "À propos",
      info: "À propos de moi",
      content: <About />,
    },
    {
      id: "contact",
      icon: iconForTheme("contact", theme),
      label: "Contact",
      info: "Me contacter",
      content: <Contact />,
    },
    {
      id: "cv",
      icon: iconForTheme("cv", theme),
      label: "CV",
      info: "Mon CV",
      content: <CV />,
    },
  ];
  const themedFolders = folders.map((folder) => ({
    ...folder,
    label:
      theme === "nightmare" && folder.id === "projects"
        ? "Pr0j3cts"
        : folder.label,
  }));
  const secretFolder = {
    id: "do-not-open",
    icon: iconForTheme("do-not-open", theme),
    label: "DO_NOT_OPEN",
    info: "Fichier caché",
    content: <Secret />,
  };
  const desktopFolders =
    theme === "nightmare" ? [...themedFolders, secretFolder] : themedFolders;
  const startMenuApplications = [
    ...themedFolders,
    {
      id: "terminal",
      icon: iconForTheme("terminal", theme),
      label: "Terminal",
      info: "Terminal simulé",
      content: <Terminal onOpenFolder={openFolder} projects={projects} />,
    },
    {
      id: "minesweeper",
      icon: iconForTheme("minesweeper", theme),
      label: "Démineur",
      info: "Jeu Démineur",
      content: <Minesweeper />,
    },
    {
      id: "snack",
      icon: iconForTheme("snack", theme),
      label: "Snack",
      info: "Snack Turquie",
      content: <Snack />,
    },
    {
      id: "snake",
      icon: iconForTheme("snake", theme),
      label: "Snake",
      info: "Jeu Snake",
      content: <Snake />,
    },
  ];
  const menuOnlyApplications = startMenuApplications.slice(themedFolders.length);
  const allApplications = [...desktopFolders, ...menuOnlyApplications];
  return (
    <main onClick={() => setStartMenuOpen(false)}>
      <div className="desktop-icons">
        {desktopFolders.map((folder) => (
          <DesktopIcon
            key={folder.id}
            icon={folder.icon}
            label={folder.label}
            onOpen={() => openFolder(folder.id)}
            buttonRef={(element) => {
              iconRefs.current[folder.id] = element;
            }}
            isActive={activeFolder === folder.id}
          />
        ))}
      </div>

      {openFolders.map((folderId, index) => {
        const folder = allApplications.find((f) => f.id === folderId);
        if (!folder) return null;

        return (
          <Window
            key={folder.id}
            id={folder.id}
            title={folder.label}
            offset={index * 30}
            onClose={() => closeFolder(folder.id)}
            onMinimize={() => minimizeFolder(folder.id)}
            isActive={activeFolder === folder.id}
            isMinimized={minimizedFolders.includes(folder.id)}
            focusRequestVersion={
              windowFocusRequest.id === folder.id
                ? windowFocusRequest.version
                : 0
            }
            onFocus={() => setActiveFolder(folder.id)}
            content={folder.content ?? <p>{folder.info}</p>}
          />
        );
      })}

      <Taskbar
        windows={allApplications.filter((folder) =>
          openFolders.includes(folder.id),
        )}
        applications={startMenuApplications}
        theme={theme}
        soundEnabled={soundEnabled}
        cursorEnabled={cursorEnabled}
        activeFolder={activeFolder}
        minimizedFolders={minimizedFolders}
        focusTaskbarRequest={taskbarFocusRequest}
        startMenuOpen={startMenuOpen}
        onToggleStartMenu={() => setStartMenuOpen((isOpen) => !isOpen)}
        onOpenFolder={openFolder}
        onSelectFolder={selectTaskbarFolder}
        onThemeChange={(nextTheme) => {
          onThemeChange(nextTheme);
          setStartMenuOpen(false);
        }}
        onSoundToggle={onSoundToggle}
        onCursorToggle={onCursorToggle}
      />
    </main>
  );
}

export default Desktop;
