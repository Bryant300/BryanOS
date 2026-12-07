import { useState } from "react";
import DesktopIcon from "./DesktopIcon";
import Window from "./Window";
import { Taskbar } from "./Taskbar";
function Desktop() {
  const [openFolders, setOpenFolders] = useState<string[]>([]);
  const [activeFolder, setActiveFolder] = useState<string | null>(null);

  function openFolder(id: string) {
    setOpenFolders((previous) =>
      previous.includes(id) ? previous : [...previous, id],
    );

    setActiveFolder(id);
  }

  function closeFolder(id: string) {
    const remainingFolders = openFolders.filter((folderId) => folderId !== id);

    setOpenFolders(remainingFolders);

    if (activeFolder === id) {
      const nextFolder = remainingFolders[remainingFolders.length - 1] ?? null;

      setActiveFolder(nextFolder);
    }
  }
  const folders = [
    { id: "projects", icon: "📁", label: "Projets" },
    { id: "apropos", icon: "👨‍💻", label: "À propos" },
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
          />
        ))}
      </div>

      {openFolders.includes("projects") && (
        <Window
          id="projects"
          title="Mes projets"
          onClose={() => closeFolder("projects")}
          isActive={activeFolder === "projects"}
          onFocus={() => setActiveFolder("projects")}
        >
          <p>Mes projets seront présentés ici.</p>
        </Window>
      )}

      {openFolders.includes("apropos") && (
        <Window
          id="apropos"
          title="À propos"
          onClose={() => closeFolder("apropos")}
          offset={48}
          isActive={activeFolder === "apropos"}
          onFocus={() => setActiveFolder("apropos")}
        >
          <p>Bienvenue ! Je m’appelle Bryan.</p>
        </Window>
      )}
      <Taskbar
        windows={folders.filter((folder) => openFolders.includes(folder.id))}
        activeFolder={activeFolder}
        onSelect={(id) => setActiveFolder(id)}
      />
    </main>
  );
}

export default Desktop;
