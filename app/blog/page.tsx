import Link from "next/link";
import { connection } from "next/server";
import ArticleEntry from "@/app/components/ArticleEntry";
import Button from "@/app/components/Button";
import { getArticles } from "@/app/lib/blog";
import { getCurrentUser, logout } from "@/app/lib/auth";

export const instant = false; // page qui attend la DB => autorisée à bloquer

export default async function BlogPage() {
  await connection();
  const articles = await getArticles();
  const user = await getCurrentUser();

  return (
    <section className="mx-auto w-full max-w-4xl p-4">
      <h1 className="mb-4 text-3xl font-bold">Articles publiés</h1>

      {user ? (
        <div className="mb-6 flex flex-wrap items-center gap-4">
          <Link
            href="/blog/new"
            className="inline-block rounded border bg-blue-900 px-4 py-2 text-white hover:bg-gray-800"
          >
            Ajouter un article
          </Link>
          <p className="text-sm text-slate-500">Connecté : {user}</p>
          <form action={logout}>
            <Button type="submit">Déconnexion</Button>
          </form>
        </div>
      ) : (
        <p className="mb-6 text-sm text-slate-500">
          <Link href="/login" className="underline">
            Connectez-vous
          </Link>{" "}
          pour écrire, modifier ou supprimer un article.
        </p>
      )}

      {articles.length === 0 && <p>Aucun article.</p>}

      <ul className="flex list-none flex-col gap-4">
        {/* .map : une <li> par élément, key = id unique obligatoire */}
        {articles.map((article) => (
          <li key={article.id}>
            <ArticleEntry title={article.title}>
              <p className="text-sm text-slate-500">
                Publié le {article.createdAt.toLocaleDateString("fr-BE")}
              </p>
              {/* extrait : 100 premiers caractères */}
              <p className="mt-2 wrap-break-word">
                {article.content.length > 100
                  ? article.content.slice(0, 100) + "…"
                  : article.content}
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
    </section>
  );
}
