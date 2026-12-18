import Link from "next/link";
import { connection } from "next/server";
import ArticleEntry from "@/app/components/ArticleEntry";
import ProfileCard from "@/app/components/ProfileCard";
import { getArticles } from "@/app/lib/blog";

export const instant = false; // page qui attend la DB => autorisée à bloquer

export default async function HomePage() {
  await connection();
  const articles = (await getArticles()).slice(0, 3);

  return (
    <section className="mx-auto w-full max-w-4xl space-y-8 p-4">
      <h1 className="text-3xl font-bold">Bienvenue sur mon portfolio</h1>

      <ProfileCard
        prenom="Nicolas"
        nom="Vannuffel"
        domaine="Étudiant ingénieur industriel en électronique — ECAM"
      >
        <p className="mt-2 text-slate-700 dark:text-slate-300">
          Je découvre le développement web avec React, Next.js, PostgreSQL et
          Docker. Vous trouverez ici mon parcours et les articles de mon blog.
        </p>
      </ProfileCard>

      <div className="flex flex-wrap gap-4">
        <Link
          href="/cv"
          className="inline-block rounded border bg-blue-900 px-4 py-2 text-white hover:bg-gray-800"
        >
          Voir mon CV
        </Link>
        <Link
          href="/blog"
          className="inline-block rounded border border-blue-900 px-4 py-2 text-blue-900 hover:bg-slate-100 dark:border-blue-300 dark:text-blue-300 dark:hover:bg-slate-800"
        >
          Lire le blog
        </Link>
      </div>

      <div>
        <h2 className="mb-4 text-2xl font-bold">Derniers articles</h2>

        {articles.length === 0 && <p>Aucun article pour le moment.</p>}

        <ul className="grid list-none grid-cols-1 gap-4 md:grid-cols-3">
          {articles.map((article) => (
            <li key={article.id}>
              <ArticleEntry title={article.title}>
                <p className="text-sm text-slate-500">
                  {article.createdAt.toLocaleDateString("fr-BE")}
                </p>
                <Link
                  href={"/blog/" + article.id}
                  className="mt-2 inline-block underline"
                >
                  Lire l’article
                </Link>
              </ArticleEntry>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
