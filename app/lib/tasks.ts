"use server";

import { db } from "@/db";
import { tasksTable } from "@/db/schema";
import { asc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function getTasks() {
  return await db.select().from(tasksTable).orderBy(asc(tasksTable.id));
}

export async function createTask(form: FormData) {
  const title = String(form.get("title")).trim();
  if (title) {
    await db.insert(tasksTable).values({ title });
  }
  revalidatePath("/todo");
}

export async function toggleTask(id: number, done: boolean) {
  await db.update(tasksTable).set({ done }).where(eq(tasksTable.id, id));
  revalidatePath("/todo");
}

export async function deleteTask(id: number) {
  await db.delete(tasksTable).where(eq(tasksTable.id, id));
  revalidatePath("/todo");
}
