function Secret() {
  return (
    <article className="secret-content">
      <p className="secret-content__warning">ACCÈS NON AUTORISÉ</p>
      <h3>DO_NOT_OPEN</h3>
      <p>
        Ce dossier ne devrait pas être visible. Sa présence semble liée à une
        ancienne version corrompue de BryanOS.
      </p>
      <p className="secret-content__corrupted">
        /system/hidden/archive_04
        <br />
        PR0JECTS.EXE // SIGNAL PERDU
      </p>
    </article>
  );
}

export default Secret;
