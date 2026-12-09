import { useRef, useState } from "react";
import DesktopIcon from "./DesktopIcon";
import Window from "./Window";
import { Taskbar } from "./Taskbar";

const projects = [
  {
    name: "Snack Turquie",
    description:
      "Site du snack avec ses horaires, ses plats populaires et ses options de commande.",
    url: "https://snack-turquie.vercel.app/",
  },
  {
    name: "Rapport T.I. — AKIS Studio",
    description:
      "Dossier de préformation : rapport d’entreprise, interview, parcours et conclusion.",
    url: "https://2026.webdev-cf2m.be/Stagiaires/bryan/T.I/TI-Prefo/",
  },
  {
    name: "Berlin",
    description:
      "Site de présentation de Berlin avec des rubriques sur sa géographie, son histoire, sa culture et une galerie.",
    url: "https://2026.webdev-cf2m.be/Stagiaires/bryan/T.I/TI1/public/",
  },
  {
    name: "Maison Rosalie",
    description:
      "Site autour du chocolat et de recettes, avec leurs temps de préparation et niveaux de difficulté.",
    url: "https://chez-rosalie.webdev-cf2m.be/",
  },
];

function Desktop() {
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
      icon: "/icons/trash.svg",
      label: "Corbeille",
      info: "Vider la corbeille",
      content: "La corbeille est vide.",
    },
    {
      id: "competence",
      icon: "/icons/skills.svg",
      label: "Compétences",
      info: "Mes compétences",
      content: "Voici mes compétences.",
    },
    {
      id: "projects",
      icon: "/icons/projects.svg",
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
      icon: "/icons/about.svg",
      label: "À propos",
      info: "À propos de moi",
      content: "Voici des informations sur moi.",
    },
    {
      id: "contact",
      icon: "/icons/contact.svg",
      label: "Contact",
      info: "Me contacter",
      content: "Voici comment me contacter.",
    },
    {
      id: "cv",
      icon: "/icons/cv.svg",
      label: "CV",
      info: "Mon CV",
      content: "Voici mon CV.",
    },
  ];
  return (
    <main>
      <div className="desktop-icons">
        {folders.map((folder) => (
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
        const folder = folders.find((f) => f.id === folderId);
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
        windows={folders.filter((folder) => openFolders.includes(folder.id))}
        applications={folders}
        activeFolder={activeFolder}
        minimizedFolders={minimizedFolders}
        focusTaskbarRequest={taskbarFocusRequest}
        startMenuOpen={startMenuOpen}
        onToggleStartMenu={() => setStartMenuOpen((isOpen) => !isOpen)}
        onOpenFolder={openFolder}
        onSelectFolder={selectTaskbarFolder}
      />
    </main>
  );
}

export default Desktop;
