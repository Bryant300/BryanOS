function About() {
  return (
    <article className="profile-content">
      <p className="profile-content__eyebrow">À propos</p>
      <h3>Bryan Benois</h3>
      <p className="profile-content__lead">
        Développeur web full stack en formation à Bruxelles.
      </p>
      <p>
        Je combine des compétences techniques en HTML, CSS, JavaScript, PHP
        et React avec une expérience client acquise chez Colruyt. Je suis
        habitué à travailler en équipe, à respecter les délais et à m’adapter
        à des missions différentes.
      </p>
      <p>
        Aujourd’hui, je suis en formation de développeur web full stack au
        Centre de Formation 2 Mille. Mon objectif est de mettre mes
        connaissances au service de projets web concrets et de continuer à
        progresser dans ce domaine.
      </p>
      <div className="profile-content__facts">
        <span>Bruxelles</span>
        <span>Français — langue maternelle</span>
        <span>Espagnol — courant</span>
        <span>Anglais — aisance à l’oral</span>
      </div>
    </article>
  );
}

export default About;
