function CV() {
  return (
    <article className="notepad">
      <div className="notepad__toolbar" aria-label="Informations du fichier">
        <span>CV_BRYAN_BENOIS.txt</span>
        <a href="/cv-bryan-benois.docx" download>
          Télécharger DOCX
        </a>
      </div>
      <div className="notepad__file">
        <p className="notepad__line notepad__line--title">
          BRYAN BENOIS
        </p>
        <p className="notepad__line notepad__line--subtitle">
          Développeur web full stack en formation
        </p>
        <p>Bruxelles · 0484 63 30 03 · bryanbn@outlook.be</p>

        <p className="notepad__section">[ RÉSUMÉ ]</p>
        <p>
          Développeur web full stack en formation, je combine des compétences
          techniques en HTML, CSS, JavaScript, PHP et React avec une expérience
          client acquise chez Colruyt. À l’aise en équipe et attentif aux
          délais, je souhaite contribuer à des projets web concrets.
        </p>

        <p className="notepad__section">[ EXPÉRIENCE PROFESSIONNELLE ]</p>
        <p>
          Vendeur-magasinier · Colruyt · 02/2022 – 2024
          <br />- Préparation des commandes pour Collect & Go.
          <br />- Suivi des stocks et mise en rayon.
          <br />- Caisse, assistance client et collaboration sur plusieurs
          postes.
        </p>
        <p>
          Placeur du public · Bivouac · 2021
          <br />- Accueil et orientation du public lors d’événements.
        </p>
        <p>
          Enquêteur téléphonique · Phonecom · 06/2017
          <br />- Enquêtes de satisfaction en français et en espagnol auprès de
          particuliers et d’entreprises.
        </p>

        <p className="notepad__section">[ FORMATION ]</p>
        <p>
          Développeur web full stack · Centre de Formation 2 Mille · 2026 –
          Présent
          <br />- Stage prévu du 4 janvier au 12 février 2027.
        </p>
        <p>
          CESS, sciences économiques
          <br />- Enseignement général spécialisé en sciences économiques.
        </p>

        <p className="notepad__section">[ COMPÉTENCES TECHNIQUES ]</p>
        <p>
          HTML, CSS, JavaScript, Tailwind, PHP, Symfony, MySQL, Git, GitHub,
          VS Code, WSL (Ubuntu), Git Bash, PowerShell, WordPress, Node.js,
          TypeScript, React
        </p>

        <p className="notepad__section">[ LANGUES ]</p>
        <p>
          Français — langue maternelle
          <br />Espagnol — courant
          <br />Anglais — aisance à l’oral et compréhension écrite
          <br />Néerlandais — niveau scolaire
        </p>
      </div>
    </article>
  );
}

export default CV;
