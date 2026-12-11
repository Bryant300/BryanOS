import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

interface Project {
  name: string;
  url: string;
  id: string;
}

interface TerminalProps {
  onOpenFolder: (id: string) => void;
  projects: Project[];
}

interface TerminalEntry {
  id: number;
  command: string;
  output: ReactNode;
}

const helpOutput = (
  <span>
    Commandes disponibles :
    <br />
    help · about · projects · skills · contact · resume · clear
    <br />
    whoami · coffee · sudo hire bryan
    <br />
    open &lt;id&gt; : balalike, snack-turquie, rapport-ti, berlin,
    maison-rosalie
  </span>
);

function Terminal({ onOpenFolder, projects }: TerminalProps) {
  const [command, setCommand] = useState("");
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextEntryId = useRef(0);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function addEntry(commandText: string, output: ReactNode) {
    nextEntryId.current += 1;
    setEntries((previous) => [
      ...previous,
      { id: nextEntryId.current, command: commandText, output },
    ]);
  }

  function runCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const commandText = command.trim();
    if (!commandText) return;

    const normalizedCommand = commandText.toLowerCase();
    setCommand("");

    if (normalizedCommand === "clear") {
      setEntries([]);
      return;
    }

    if (normalizedCommand === "help") {
      addEntry(commandText, helpOutput);
      return;
    }

    if (normalizedCommand === "about") {
      onOpenFolder("apropos");
      addEntry(commandText, "Ouverture de À propos...");
      return;
    }

    if (normalizedCommand === "projects") {
      onOpenFolder("projects");
      addEntry(commandText, "Ouverture de Projets...");
      return;
    }

    if (normalizedCommand === "skills") {
      onOpenFolder("competence");
      addEntry(commandText, "Ouverture de Compétences...");
      return;
    }

    if (normalizedCommand === "contact") {
      onOpenFolder("contact");
      addEntry(commandText, "Ouverture de Contact...");
      return;
    }

    if (normalizedCommand === "resume") {
      addEntry(
        commandText,
        <a href="/cv-bryan-benois.docx" download>
          Télécharger le CV (DOCX)
        </a>,
      );
      return;
    }

    if (normalizedCommand === "whoami") {
      addEntry(
        commandText,
        "Bryan Benois — développeur web full stack en formation.",
      );
      return;
    }

    if (normalizedCommand === "coffee") {
      addEntry(commandText, "Énergie restaurée ☕");
      return;
    }

    if (normalizedCommand === "sudo hire bryan") {
      addEntry(
        commandText,
        <span>
          Accès accordé.{" "}
          <button type="button" onClick={() => onOpenFolder("contact")}>
            Ouvrir Contact
          </button>
        </span>,
      );
      return;
    }

    if (normalizedCommand.startsWith("open ")) {
      const projectId = normalizedCommand.slice(5).trim();
      const project = projects.find((item) => item.id === projectId);

      if (project) {
        window.open(project.url, "_blank", "noopener,noreferrer");
        addEntry(commandText, `Ouverture de ${project.name}...`);
      } else {
        addEntry(
          commandText,
          "Projet inconnu. Tapez help pour voir les identifiants.",
        );
      }
      return;
    }

    addEntry(
      commandText,
      "Commande inconnue. Tapez help pour voir les commandes disponibles.",
    );
  }

  return (
    <div className="terminal">
      <div className="terminal__output" aria-live="polite">
        <p>BryanOS 1.0 — Terminal simulé</p>
        <p>Tapez help pour afficher les commandes disponibles.</p>
        {entries.map((entry) => (
          <div className="terminal__entry" key={entry.id}>
            <p>
              <span className="terminal__prompt">bryan@bryanos:~$</span>{" "}
              {entry.command}
            </p>
            <div className="terminal__response">{entry.output}</div>
          </div>
        ))}
      </div>
      <form className="terminal__form" onSubmit={runCommand}>
        <label htmlFor="terminal-command">Commande</label>
        <span className="terminal__prompt">bryan@bryanos:~$</span>
        <input
          ref={inputRef}
          id="terminal-command"
          type="text"
          value={command}
          onChange={(event) => setCommand(event.target.value)}
          autoComplete="off"
          spellCheck={false}
        />
      </form>
    </div>
  );
}

export default Terminal;
