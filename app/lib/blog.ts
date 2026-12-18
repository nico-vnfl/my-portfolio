// lire / créer / modifier / supprimer dans la table articles

"use server"; // tourne sur le serveur => les formulaires peuvent appeler ces fonctions

import { db } from "@/db";
import { articlesTable } from "@/db/schema";
import { requireUser } from "@/app/lib/auth";
import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function getArticles() {
  return await db
    .select()
    .from(articlesTable)
    .orderBy(desc(articlesTable.createdAt));
}

// LIRE un seul -> app/blog/[id] et app/blog/[id]/edit
export async function getArticle(id: number) {
  if (!Number.isInteger(id)) return undefined; // /blog/abc -> pas d'erreur 500
  const results = await db
    .select()
    .from(articlesTable)
    .where(eq(articlesTable.id, id))
    .limit(1);
  return results[0]; // undefined si pas trouvé
}

export async function createArticle(form: FormData) {
  await requireUser();
  const title = String(form.get("title"));
  const content = String(form.get("content"));

  await db.insert(articlesTable).values({ title, content }); // createdAt : rempli par la DB

  revalidatePath("/blog"); // sinon la liste n'affiche pas le nouvel élément
  redirect("/blog");
}

// MODIFIER -> formulaire de app/blog/[id]/edit (id dans l'input caché)
export async function editArticle(form: FormData) {
  await requireUser();
  const id = Number(form.get("id"));
  await db
    .update(articlesTable)
    .set({
      title: String(form.get("title")),
      content: String(form.get("content")),
    })
    .where(eq(articlesTable.id, id));

  revalidatePath("/blog");
  revalidatePath("/blog/" + id);
  redirect("/blog/" + id);
}

// SUPPRIMER -> bouton de app/blog/[id] (id passé avec .bind), dans un <form> donc POST
export async function deleteArticle(id: number) {
  await requireUser();
  await db.delete(articlesTable).where(eq(articlesTable.id, id));
  revalidatePath("/blog");
  redirect("/blog");
}
