import CVEntry from "../components/CVEntry";

export default function CVPage() {
  return (
    <main className="mx-auto w-full max-w-4xl p-4">
      <h1 className="mb-4 text-3xl font-bold">CV de Nicolas Vannuffel</h1>
      <div className="mb-4 grid grid-cols-1 items-start gap-4 sm:grid-cols-[auto_minmax(0,1fr)]">
        <img
          src="/Capture d'écran 2026-11-10 204019.png"
          alt="photo d'identité"
          className="mb-4 h-28 w-30 rounded-full object-cover"
        />
        <section
          aria-label="Coordonnées"
          className="min-w-0 rounded-lg border border-slate-300 bg-slate-100 p-4 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        >
          <h2 className="mb-2 text-xl font-bold">Coordonnées</h2>

          <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            <div className="min-w-0">
              <dt className="font-semibold">Téléphone</dt>
              <dd className="wrap-break-words text-slate-700 dark:text-slate-300">
                04**/**.**.**
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="font-semibold">Adresse</dt>
              <dd className="wrap-break-words text-slate-700 dark:text-slate-300">
                Rue *****, **
              </dd>
              <dd className="wrap-break-words text-slate-700 dark:text-slate-300">
                **** ******
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="font-semibold">E-mail professionnel</dt>
              <dd className="wrap-break-words text-slate-700 dark:text-slate-300">
                *******.*********@***.be
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="font-semibold">E-mail personnel</dt>
              <dd className="wrap-break-words text-slate-700 dark:text-slate-300">
                *******.*********@******.com
              </dd>
            </div>
          </dl>
        </section>
      </div>
      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <CVEntry
          titre="Etudiant en ingénierie industrielle (électronique)"
          employeur="ECAM Brussels Engineering School"
          durée="2024-..."
        >
          <div className="mt-4 space-y-5 text-sm leading-relaxed">
            <p className="text-slate-700 dark:text-slate-300">
              En troisième année de bachelier, après deux ans de formation
              commune aux sciences de l'ingénieur industriel, je développe des
              compétences en électronique et en informatique à travers les
              cours, les laboratoires et les projets.
            </p>

            <section>
              <h3 className="mb-2 font-semibold text-blue-900 dark:text-blue-300">
                Socle commun en sciences de l'ingénieur industriel — années 1 et
                2
              </h3>
              <p className="text-slate-700 dark:text-slate-300">
                Bases en mathématiques appliquées, physique, électricité et
                électronique, complétées par la mécanique, les matériaux et
                l’énergétique. Initiation à l’algorithmique, aux méthodes
                numériques et au dessin technique, avec mise en pratique lors
                des laboratoires et des projets.
              </p>
            </section>

            <section>
              <h3 className="mb-2 font-semibold text-blue-900 dark:text-blue-300">
                Compétences techniques
              </h3>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>Électronique :</strong> bases en analyse de circuits
                  analogiques et numériques, lecture de schémas et mise en
                  relation des résultats théoriques avec les essais en
                  laboratoire.
                </li>
                <li>
                  <strong>Conception électronique :</strong> initiation à la
                  conception de circuits imprimés et prise en compte des
                  contraintes de réalisation d’une carte ; utilisation du
                  logiciel Altium.
                </li>
                <li>
                  <strong>Développement logiciel :</strong> bases en
                  algorithmique, programmation orientée objet et structuration
                  du code en éléments réutilisables.
                </li>
                <li>
                  <strong>Développement web :</strong> bases en création
                  d’interfaces adaptatives avec HTML, CSS et TypeScript ;
                  utilisation de React, Next.js, Git et d’une base de données
                  PostgreSQL.
                </li>
              </ul>
            </section>

            <section className="border-t border-slate-300 pt-3 text-slate-700 dark:border-slate-700 dark:text-slate-300">
              <h3 className="mb-2 font-semibold text-blue-900 dark:text-blue-300">
                Expérience
              </h3>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>Euroweek 2026 (Pologne):</strong> Programme Erasmus+
                  durant lequel j'ai travaillé plusieurs semaines en
                  collaboration avec des étudiants internationaux. Ce programme
                  s'est terminé par la défense des différents projets durant une
                  semaine à l'Université de Katowice (PL).
                </li>
              </ul>
            </section>
          </div>
        </CVEntry>
        <aside
          className="flex min-w-0 flex-col gap-4"
          aria-label="Formation complémentaire, langues et centres d’intérêt"
        >
          <CVEntry
            titre="***"
            employeur="***"
            durée="2023-..."
          >
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <h3 className="mb-2 font-semibold text-blue-900 dark:text-blue-300">
                {" "}
                Formation en cours{" "}
              </h3>
              leadership, travail en équipe et acquisition de compétences
              techniques et ***.
            </p>
          </CVEntry>

          <article className="rounded-lg border border-slate-300 bg-slate-100 p-4 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
            <h2 className="mb-3 text-xl font-bold">Langues</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="font-medium">Anglais</dt>
                <dd className="rounded bg-blue-100 px-3 py-1 font-semibold text-blue-900 dark:bg-blue-950 dark:text-blue-200">
                  B2
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="font-medium">Néerlandais</dt>
                <dd className="rounded bg-blue-100 px-3 py-1 font-semibold text-blue-900 dark:bg-blue-950 dark:text-blue-200">
                  B1
                </dd>
              </div>
            </dl>
          </article>

          <article className="rounded-lg border border-slate-300 bg-slate-100 p-4 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
            <h2 className="mb-3 text-xl font-bold">Centres d’intérêt</h2>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <li>Géopolitique et renseignement</li>
              <li>Tir sportif</li>
              <li>Cinéma</li>
              <li>Sports : cyclisme, escalade, musculation et course à pied</li>
              <li>Voyages</li>
            </ul>
          </article>
        </aside>
      </div>
    </main>
  );
}
