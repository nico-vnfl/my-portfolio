// "/blog/new" : formulaire de création (formulaire partagé ArticleForm)
import { connection } from "next/server";
import ArticleForm from "@/app/components/ArticleForm";
import { createArticle } from "@/app/lib/blog";
import { requireUser } from "@/app/lib/auth";

export const instant = false;

export default async function NewArticlePage() {
  await connection();
  await requireUser();

  return (
    <section className="mx-auto w-full max-w-2xl p-4">
      <h1 className="mb-6 text-3xl font-bold">Nouvel article</h1>
      <ArticleForm action={createArticle} submitLabel="Publier" />
    </section>
  );
}
