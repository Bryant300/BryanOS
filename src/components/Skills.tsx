const technicalSkills = [
  "HTML",
  "CSS",
  "JavaScript",
  "Tailwind",
  "PHP",
  "Symfony",
  "MySQL",
  "Git",
  "GitHub",
  "VS Code",
  "WSL (Ubuntu)",
  "Git Bash",
  "PowerShell",
  "WordPress",
  "Node.js",
  "TypeScript",
  "React",
];

const relationalSkills = [
  "Travail en équipe",
  "Respect des délais",
  "Communication avec les clients",
  "Adaptation à des postes variés",
];

function Skills() {
  return (
    <article className="skills-content">
      <p className="profile-content__eyebrow">Compétences</p>
      <h3>Ce que je mets en pratique</h3>
      <section>
        <h4>Compétences techniques</h4>
        <ul className="skills-content__tags">
          {technicalSkills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>
      <section>
        <h4>Compétences relationnelles & organisation</h4>
        <ul className="skills-content__list">
          {relationalSkills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}

export default Skills;
