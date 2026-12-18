// "/blog/<id>/edit" : même formulaire que la création, prérempli (defaultValue)
import { connection } from "next/server";
import ArticleForm from "@/app/components/ArticleForm";
import { editArticle, getArticle } from "@/app/lib/blog";
import { requireUser } from "@/app/lib/auth";

export const instant = false;

export default async function EditArticlePage(
  props: PageProps<"/blog/[id]/edit">,
) {
  await connection();
  await requireUser();
  const id = Number((await props.params).id);
  const article = await getArticle(id);

  if (!article) {
    return <p className="p-4">Article introuvable.</p>;
  }

  return (
    <section className="mx-auto w-full max-w-2xl p-4">
      <h1 className="mb-6 text-3xl font-bold">Modifier l’article</h1>
      <ArticleForm
        action={editArticle}
        article={article}
        submitLabel="Enregistrer"
      />
    </section>
  );
}
