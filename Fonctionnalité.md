# BryanOS 98 — Cahier des charges du portfolio

## 1. Objectif

Créer un portfolio personnel inspiré de Windows 95/98, nommé **BryanOS 98**. Le visiteur explore un bureau et ouvre des fenêtres pour découvrir mon parcours, mes compétences, mes projets et mes coordonnées.

L'univers rétro doit servir la présentation : le CV, les projets et le contact restent faciles à trouver, sur ordinateur comme sur téléphone.

## 2. Identité visuelle

### Direction actuelle — Dark Futuriste Glassmorphism

- Interface sombre premium avec fond immersif.
- Effets de verre translucide et flou léger.
- Palette principale : `#0F1117`, `#1A1D26`, `#232938`.
- Accents bleu `#4F8CFF` et violet `#7C5CFF`.
- Gradient bleu-violet réservé aux éléments actifs et aux accents.
- Dossiers SVG personnalisés, contours renforcés et symboles propres à chaque section.
- Fenêtres modernes avec coins arrondis, ombre douce et animation d'ouverture.
- Animations discrètes, avec prise en compte de `prefers-reduced-motion`.
- Barre des tâches, menu Démarrer et boutons adaptés à la nouvelle direction.

- Bureau bleu-vert, personnalisable par la suite.
- Fenêtres grises, bordures en relief et barres de titre bleues.
- Bouton « Démarrer », barre des tâches et horloge.
- Icônes de style pixel art avec un libellé lisible.
- Police système lisible pour l'interface ; police monospace pour le terminal.
- Interface en français, avec des commandes de terminal en anglais.
- Nom affiché : **BryanOS 98**, version initiale : **1.0**.

Conserver une direction Windows 95/98 cohérente, sans mélanger les codes graphiques de Windows XP ou Windows 11. Les couleurs, les contenus et les détails humoristiques personnalisent l'ensemble.

## 3. Contenus du bureau

| Application | Contenu                                                     |
| ----------- | ----------------------------------------------------------- |
| Mes projets | Liste des projets et accès à leurs fiches                   |
| À propos    | Présentation, parcours et objectifs professionnels          |
| Compétences | Technologies utilisées, illustrées par des projets concrets |
| Mon CV      | Présentation façon Bloc-notes et lien vers le CV en PDF     |
| Contact     | Adresse e-mail, GitHub et LinkedIn                          |
| Terminal    | Navigation par commandes, ajoutée dans un second temps      |
| Corbeille   | Contenu humoristique facultatif                             |

Les textes et les liens doivent être réels et vérifiés avant publication. Ne pas présenter les exemples de projets du document initial comme des réalisations existantes.

### Fiche d'un projet

- Nom et courte description.
- Contexte : formation, projet personnel, travail en équipe ou autre contexte réel.
- Contribution personnelle, distincte du travail de l'équipe.
- Technologies effectivement utilisées.
- Capture et description textuelle de l'image.
- Liens vers le code et la démonstration lorsqu'ils sont disponibles.
- État du projet et principales pistes d'amélioration.

## 4. Première version utilisable

Les cases ci-dessous suivent le travail à réaliser ; elles ne constituent pas une déclaration de fonctionnalités déjà terminées.

- [x] Afficher le bureau et ses icônes.
- [x] Ouvrir une application depuis son icône.
- [x] Fermer une fenêtre.
- [x] Donner le premier plan à la fenêtre sélectionnée.
- [x] Ramener au premier plan une application déjà ouverte sans créer de doublon.
- [x] Déplacer les fenêtres sur ordinateur à partir de leur barre de titre.
- [x] Garder les commandes des fenêtres accessibles après déplacement ou redimensionnement de l'écran.
- [x] Réduire une fenêtre et la restaurer depuis la barre des tâches.
- [x] Afficher les applications ouvertes et l'heure dans la barre des tâches.
- [x] Ouvrir les applications depuis le menu Démarrer.
- [x] Renseigner les projets et le CV.
- [x] Renseigner la présentation et les compétences.
- [x] Proposer le téléchargement du CV.
- [x] Proposer les liens de contact.
- [x] Adapter l'affichage aux petits écrans.
- [x] Permettre l'utilisation au clavier et afficher le focus.

Un clic ou une activation au clavier suffit à ouvrir une icône. Le double-clic pourra être étudié plus tard, sans devenir le seul moyen d'accès.

## 5. Fonctionnalités complémentaires

À ajouter une fois la première version utilisable et vérifiée :

- [x] Agrandissement et restauration des fenêtres.
- [x] Courte animation d'ouverture respectant la préférence de réduction des animations.
- [x] Écran de démarrage « Starting BryanOS… », avec possibilité de le passer.
- [x] Son de démarrage facultatif, activé par une action explicite du visiteur.
- [x] Terminal simulé.
- [x] Fond d'écran et thème alternatifs.
- [x] Mémorisation locale des préférences visuelles et sonores.
- [x] Curseur rétro facultatif, sans gêner la lecture ou les interactions.
- [x] Curseurs personnalisés pour chaque thème.
- [x] Date et heure dans la même bulle de la barre des tâches.
- [x] Météo actuelle de Bruxelles dans la barre des tâches.
- [x] Jeu Démineur accessible depuis le menu Démarrer.
- [x] Jeu Snake accessible depuis le menu Démarrer.
- [x] Application Snack accessible depuis le menu Démarrer.
- [x] Messages humoristiques et corbeille décorative.

### Design system

- [x] Palette bleu-violet Dark Futuriste.
- [x] Effets glassmorphism sur les fenêtres, cartes et menus.
- [x] Fond immersif avec halos et particules discrètes.
- [x] Dossiers SVG personnalisés et transparents.
- [x] Variantes SVG des dossiers selon chaque thème.
- [x] Variantes SVG des fichiers selon chaque thème.
- [x] Logo Démarrer adapté à chaque thème.
- [x] Logo centré dans toutes les variantes.
- [x] Lumina OS adouci avec fond gris-bleuté.
- [x] Textes Lumina OS renforcés pour une meilleure lisibilité.
- [x] Icône de fichier dédiée au CV.
- [x] Logo BryanOS personnalisé dans le bouton Démarrer.
- [x] Hover, focus et état actif sur les raccourcis.
- [x] Hover et état ouvert sur le bouton Démarrer.
- [x] Fermeture du menu Démarrer lors d'un clic sur le bureau.
- [x] Respect de la préférence de réduction des animations.
- [x] Sélecteur de thèmes dans le menu Démarrer.
- [x] Thème Lumina OS clair, premium et glassmorphism.
- [x] Thème RetroDOS old school avec bordures outset et fond turquoise.
- [x] Thème Nightmare OS avec scanlines, vignette, rouge et dossier secret.
- [x] Mémorisation locale du thème sélectionné.
- [x] Adaptation du démarrage au thème choisi.

Le mode sombre est une option ultérieure : commencer par un thème rétro cohérent. Éviter de placer des technologies dans la corbeille si cela peut laisser penser qu'elles sont dévalorisées ; préférer des brouillons ou des bugs fictifs.

### Terminal simulé

Le terminal interprète uniquement une liste définie de commandes. Il n'exécute ni commandes système ni code saisi par le visiteur.

| Commande             | Résultat attendu                                        |
| -------------------- | ------------------------------------------------------- |
| `help`               | Afficher les commandes disponibles                      |
| `about`              | Ouvrir la présentation                                  |
| `projects`           | Lister les vrais projets du portfolio                   |
| `open <identifiant>` | Ouvrir la fiche du projet correspondant                 |
| `skills`             | Ouvrir les compétences                                  |
| `contact`            | Ouvrir les coordonnées                                  |
| `resume`             | Afficher le lien de téléchargement du CV                |
| `clear`              | Effacer l'historique visible du terminal                |
| `whoami`             | Afficher une courte présentation                        |
| `coffee`             | Afficher « Énergie restaurée ☕ »                       |
| `sudo hire bryan`    | Afficher un message humoristique et un accès au contact |

Une commande inconnue affiche une aide courte. Les commandes et les icônes utilisent les mêmes données et les mêmes actions d'ouverture.

## 6. Mobile et accessibilité

- Sur téléphone, afficher les fenêtres dans l'espace disponible, sans imposer leur déplacement.
- Autoriser le défilement dans les contenus longs, notamment le CV et les projets.
- Utiliser de vrais boutons et liens avec des noms explicites.
- Prévoir un focus visible, un ordre de navigation logique et des contrastes lisibles.
- À l'ouverture d'une fenêtre, diriger le focus vers son contenu ou son titre ; à la fermeture, le restituer au déclencheur lorsque possible.
- Ne pas bloquer le clavier dans une fenêtre non modale.
- Fournir des libellés accessibles aux boutons fermer, réduire et agrandir.
- Ne pas rendre le son, les animations, le survol ou le déplacement indispensables.
- Garder les zones de clic suffisamment grandes malgré le style rétro.

## 7. Architecture proposée

### Technologies

- **React et TypeScript** : composants et types partagés.
- **Vite** : développement et génération du site.
- **Zustand** : état partagé des fenêtres.
- **CSS classique** : thème Windows 95/98 et mise en page initiale.

Une bibliothèque de déplacement pourra être intégrée à l'étape correspondante, après vérification de sa compatibilité. Tailwind, une bibliothèque d'animation et un kit d'interface ne sont pas nécessaires pour commencer. Éviter d'empiler plusieurs bibliothèques qui remplissent le même rôle.

Aucun serveur applicatif ni base de données n'est nécessaire pour la première version : les projets sont décrits dans des fichiers de données et le contact passe par des liens.

### Organisation cible

Cette arborescence est une proposition à construire progressivement, pas une liste de fichiers déjà présents.

```text
Portfolio/
├── public/
│   ├── icons/
│   ├── images/
│   ├── sounds/
│   └── cv.pdf
├── src/
│   ├── components/
│   │   ├── Desktop.tsx
│   │   ├── DesktopIcon.tsx
│   │   ├── Window.tsx
│   │   ├── WindowManager.tsx
│   │   ├── Taskbar.tsx
│   │   └── StartMenu.tsx
│   ├── apps/
│   │   ├── Projects.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Resume.tsx
│   │   └── Contact.tsx
│   ├── data/
│   │   ├── apps.ts
│   │   └── projects.ts
│   ├── store/
│   │   └── useOSStore.ts
│   ├── styles/
│   │   ├── global.css
│   │   └── theme.css
│   ├── types/
│   │   └── os.ts
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── README.md
└── Fonctionnalité.md
```

Les configurations TypeScript, ESLint et le fichier `.gitignore` existants restent nécessaires ; ils sont omis du schéma pour le rendre lisible.

### Responsabilités

- `Desktop` affiche le bureau et les raccourcis.
- `DesktopIcon` représente un raccourci accessible.
- `Window` fournit le cadre commun : titre, commandes et zone de contenu.
- `WindowManager` associe les fenêtres ouvertes aux contenus à afficher.
- `Taskbar` affiche les applications ouvertes et permet leur restauration.
- `StartMenu` donne un autre accès aux applications.
- `apps/` contient les écrans du portfolio, indépendamment du cadre des fenêtres.
- `data/apps.ts` centralise les identifiants, noms et icônes des applications.
- `data/projects.ts` centralise les informations des projets.
- `types/os.ts` contient les types communs aux composants, aux données et au store.
- `theme.css` définit les couleurs, bordures et polices communes au thème rétro.

### État des fenêtres

Conserver dans Zustand les fenêtres ouvertes, leur identifiant, leur état réduit et l'identifiant de la fenêtre active. Ajouter la position et l'ordre d'affichage lorsque le déplacement et la superposition sont développés.

Garder les noms et icônes dans le catalogue des applications plutôt que de les dupliquer dans chaque état de fenêtre. Ne pas stocker de composants React dans le store.

Pour la première version, prévoir une seule fenêtre par application. Si les fiches de projets deviennent des fenêtres indépendantes, leur donner des identifiants stables, par exemple `project:identifiant-du-projet`.

## 8. Ajustements du projet existant

- Regrouper l'application dans une seule racine : actuellement, le projet Vite est dans `Portfolio/Portfolio`, avec un autre `package.json` au-dessus.
- Conserver un seul manifeste et un seul fichier de verrouillage pour cette application, après rapprochement des dépendances réellement nécessaires.
- Ne pas déplacer ou supprimer les dossiers avant d'avoir choisi la racine et vérifié les fichiers à conserver.
- Terminer `Desktop.tsx` et `Window.tsx`, actuellement incomplets.
- Harmoniser les types : le nom et l'icône d'une application doivent être obligatoires si l'interface en dépend.
- Décider explicitement du sort de Tailwind : la configuration actuelle ne suffit pas à l'activer ; la proposition initiale utilise du CSS classique.
- Éviter un `overflow: hidden` global sans prévoir le défilement des fenêtres et le comportement mobile.
- Personnaliser le titre de la page, sa description et la langue HTML pour le contenu français.
- Vérifier le suivi Git de la racine retenue et exclure `node_modules` et les fichiers générés.

## 9. Ordre de réalisation

1. Clarifier la racine du projet et ses dépendances.
2. Afficher un bureau minimal fonctionnel.
3. Créer le thème Windows 95/98 en CSS.
4. Afficher les icônes et ouvrir une première fenêtre.
5. Fermer les fenêtres et gérer le premier plan.
6. Ajouter les contenus réels du portfolio.
7. Ajouter la barre des tâches, la réduction et la restauration.
8. Ajouter le menu Démarrer et l'horloge.
9. Ajouter le déplacement sur ordinateur.
10. Vérifier l'ensemble sur mobile et au clavier, en complétant les adaptations prévues dès le départ.
11. Vérifier les liens, le CV, TypeScript, ESLint et la génération de production.
12. Ajouter progressivement le terminal et les détails facultatifs.

## 10. Critères de validation

- Le site compile et les vérifications TypeScript et ESLint passent.
- Chaque application peut être ouverte, fermée, réduite et restaurée.
- Une application déjà ouverte revient au premier plan sans doublon.
- Les fenêtres et leurs commandes restent accessibles sur les tailles d'écran prévues.
- Les contenus longs restent consultables et les actions principales fonctionnent au clavier.
- Les projets, le CV et les coordonnées sont accessibles sans utiliser le terminal.
- Les liens et le téléchargement du CV fonctionnent.
- Les animations et le son ne gênent pas l'accès au contenu.
- Les textes reflètent les réalisations et contributions réelles de Bryan.

## Prochaine amélioration

1. Design des icônes de dossiers

C'est probablement le point qui apportera le plus gros gain visuel.

Aujourd'hui, si tu crées tes propres dossiers Canva avec la charte :

Dark Futuriste
Glassmorphism
Bleu #4F8CFF
Violet #7C5CFF

ton portfolio paraîtra immédiatement beaucoup plus premium.

2. Écran de démarrage

Avant l'arrivée sur le bureau :

BryanOS
v1.0.0

Initializing...
Loading modules...
Starting desktop...

Animation de 2 secondes maximum.

Ça crée un effet "wow" dès l'ouverture.

3. Barre des tâches

Ajouter en bas :

🏠 BryanOS
📁 Explorer
💼 Projects
📧 Contact
🕒 22:34

Même si elle est purement décorative.

4. Fenêtres flottantes

Au clic sur un dossier :

Au lieu d'une transition classique :

📁 Projects

➡️

┌──────────────────────┐
│ Projects ✕ │
├──────────────────────┤
│ │
│ Mon contenu │
│ │
└──────────────────────┘

Tu renforces énormément l'illusion OS.

5. Thèmes

Je pense que c'est ce qui pourrait te différencier le plus des autres portfolios.

Bouton :

⚙️ Settings

Puis :

Dark BryanOS
Lumina OS
RetroDOS
Nightmare OS

Très peu de développeurs proposent plusieurs univers visuels complets dans leur portfolio.

Note :
Ma note actuelle : 8/10. Avec des icônes personnalisées, une barre des tâches et de vraies fenêtres OS, tu peux facilement atteindre un rendu qui donne l'impression d'une application desktop professionnelle plutôt qu'un simple site web
