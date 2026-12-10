import { useState } from "react";
import type { ThemeName } from "../themes";

interface TrashProps {
  theme: ThemeName;
}

const trashItems = [
  {
    name: "ancien_design.psd",
    message: "Un ancien design qui croyait encore être “le dernier”.",
  },
  {
    name: "idee_qui_avait_l_air_bien.txt",
    message: "Une idée prometteuse… jusqu’au deuxième café.",
  },
  {
    name: "bug_non_reproduit.log",
    message: "Il a disparu dès qu’on a demandé à le montrer.",
  },
  {
    name: "version_finale_v7_finale2.zip",
    message: "La vraie version finale était dans le dossier d’à côté.",
  },
  {
    name: "Qu'est-qui-ta-manqué.jsx",
    message: "Dit moi, qu'est ce qui ta manqué ?",
  },
  {
    name: "EXERCICE.js",
    message: "EXERCICE !!!!",
  },
  {
    name: "FautPasDeconner.SN",
    message: "Nan mais faut pas déconner",
  },
  {
    name: "Magib.SN",
    message: "Nan mais façon ici on est pas en democratie quoi !",
  },
];

function Trash({ theme }: TrashProps) {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [isEmpty, setIsEmpty] = useState(false);

  const emptyMessage =
    theme === "nightmare"
      ? "La corbeille est vide. Quelque chose a quand même bougé."
      : theme === "retrodos"
        ? "Corbeille vidée. Aucun fichier trouvé."
        : "Toujours vide. Même les bugs ont fui.";

  return (
    <article className="trash-content">
      <p className="profile-content__eyebrow">Corbeille</p>
      <h3>{isEmpty ? "Corbeille vide" : "Fichiers supprimés"}</h3>
      {isEmpty ? (
        <p className="trash-content__empty">{emptyMessage}</p>
      ) : (
        <>
          <p>
            Quelques fichiers fictifs oubliés dans les coulisses de BryanOS.
          </p>
          <div className="trash-content__list">
            {trashItems.map((item) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={selectedItem === item.name}
                onClick={() =>
                  setSelectedItem((current) =>
                    current === item.name ? null : item.name,
                  )
                }
              >
                <span aria-hidden="true">×</span>
                <span>{item.name}</span>
              </button>
            ))}
          </div>
          {selectedItem && (
            <p className="trash-content__message" aria-live="polite">
              {trashItems.find((item) => item.name === selectedItem)?.message}
            </p>
          )}
          <button
            className="trash-content__empty-button"
            type="button"
            onClick={() => {
              setSelectedItem(null);
              setIsEmpty(true);
            }}
          >
            Vider la corbeille
          </button>
        </>
      )}
    </article>
  );
}

export default Trash;
