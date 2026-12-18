import type { ReactNode } from "react";

type ProfileCardProps = {
  prenom: string;
  nom: string;
  domaine: string;
  children?: ReactNode;
};

export default function ProfileCard(props: ProfileCardProps) {
  const initiales = props.prenom[0] + props.nom[0];

  return (
    <article className="flex flex-col gap-4 rounded-lg border border-slate-300 bg-slate-100 p-6 text-slate-900 sm:flex-row sm:items-center dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
      <span
        aria-hidden="true"
        className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-blue-900 text-2xl font-bold text-white"
      >
        {initiales}
      </span>
      <div className="min-w-0">
        <h2 className="text-2xl font-bold">
          {props.prenom} {props.nom}
        </h2>
        <p className="font-medium text-blue-900 dark:text-blue-300">
          {props.domaine}
        </p>
        {props.children}
      </div>
    </article>
  );
}
