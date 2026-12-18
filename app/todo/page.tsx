import { connection } from "next/server";
import Button from "@/app/components/Button";
import Field from "@/app/components/Field";
import { createTask, deleteTask, getTasks, toggleTask } from "@/app/lib/tasks";

export const instant = false; // page qui attend la DB => autorisée à bloquer

export default async function TodoPage() {
  await connection();
  const tasks = await getTasks();

  return (
    <section className="mx-auto w-full max-w-2xl p-4">
      <h1 className="mb-6 text-3xl font-bold">Mes tâches</h1>

      <form action={createTask} className="mb-6 flex flex-col gap-4">
        <Field label="Nouvelle tâche" type="text" name="title" required />
        <Button type="submit">Ajouter</Button>
      </form>

      {tasks.length === 0 && <p>Aucune tâche.</p>}

      <ul className="flex list-none flex-col gap-2">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center justify-between gap-4 rounded-lg border border-slate-300 bg-slate-100 p-3 dark:border-slate-700 dark:bg-slate-800"
          >
            <span
              className={
                task.done ? "text-slate-500 line-through" : "wrap-break-word"
              }
            >
              {task.title}
            </span>
            <div className="flex shrink-0 gap-2">
              <form action={toggleTask.bind(null, task.id, !task.done)}>
                <Button type="submit">{task.done ? "Rouvrir" : "Fait"}</Button>
              </form>
              <form action={deleteTask.bind(null, task.id)}>
                <Button type="submit">Supprimer</Button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
