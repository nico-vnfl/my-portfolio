"use server";

import { db } from "@/db";
import { articlesTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { cacheTag, revalidateTag, updateTag } from "next/cache";
import { Content } from "next/font/google";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function getArticles() {
  "use cache"; // stop le résultat pour pas calcul a nouveau
  cacheTag("articles_publiés"); //des que je revalide c'est ca a reactualiser
  const results = await db.select().from(articlesTable);
  return results;
}

export async function createArticle(form: FormData) {
  const title = form.get("titre")?.toString();
  const content = form.get("contenu")?.toString();
  if (!title || !content) throw new Error("Erreur");
  await db.insert(articlesTable).values({ title, content });

  updateTag("articles_publiés");
  redirect("/blog");
}

export async function getArticle(id: string) {
  const results = await db
    .select()
    .from(articlesTable)
    .where(eq(articlesTable.id, id))
    .limit(1);
  return results[0];
}

export async function deleteArticle(id: string) {
  await db.delete(articlesTable).where(eq(articlesTable.id, id));

  updateTag("articles_publiés");
  redirect("/blog");
}

export async function editArticle(form: FormData) {
  await db
    .update(articlesTable)
    .set({
      title: String(form.get("title")),
      content: String(form.get("content")),
      done: form.get("done") === "on",
    })
    .where(eq(articlesTable.id, String(form.get("id"))));
  updateTag("articles_publiés");
  redirect((await headers()).get("referer") ?? "/");

  //if (!String.isInteger(id) || !articles_publiés[id]) return;

  // articles_publiés[id] = { titre, contenu };

  updateTag("articles_publiés");
  redirect("/blog/");
}
