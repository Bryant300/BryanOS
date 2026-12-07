import { useState } from "react";
import DesktopIcon from "./DesktopIcon";
import Window from "./Window";
function Desktop() {
  const [openFolders, setOpenFolders] = useState<string[]>([]);

  function openFolder(id: string) {
    setOpenFolders((previous) =>
      previous.includes(id) ? previous : [...previous, id],
    );
  }

  function closeFolder(id: string) {
    setOpenFolders((previous) =>
      previous.filter((folderId) => folderId !== id),
    );
  }
  const folders = [
    { id: "projects", icon: "📁", label: "Mes projets" },
    { id: "about", icon: "👨‍💻", label: "À propos" },
  ];
  return (
    <main>
      <h1>BryanOS 1.0</h1>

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
        >
          <p>Mes projets seront présentés ici.</p>
        </Window>
      )}

      {openFolders.includes("about") && (
        <Window
          id="about"
          title="À propos"
          onClose={() => closeFolder("about")}
        >
          <p>Bienvenue ! Je m’appelle Bryan.</p>
        </Window>
      )}
    </main>
  );
}

export default Desktop;
