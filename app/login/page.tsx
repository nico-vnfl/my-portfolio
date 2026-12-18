// page de connexion "/login" -> appelle login() de app/lib/auth.ts
import Link from "next/link";
import Field from "@/app/components/Field";
import Button from "@/app/components/Button";
import { login } from "@/app/lib/auth";

export const instant = false;

export default async function LoginPage(props: PageProps<"/login">) {
  const { error } = await props.searchParams;

  return (
    <section className="mx-auto w-full max-w-md p-4">
      <h1 className="mb-6 text-3xl font-bold">Connexion</h1>

      {error === "invalid" && (
        <p role="alert" className="mb-4 text-red-600">
          Email ou mot de passe incorrect.
        </p>
      )}

      {/* action={login} : à l'envoi, la fonction serveur reçoit le FormData */}
      <form action={login} className="flex flex-col gap-4">
        <Field
          label="Email"
          type="email"
          name="login"
          autoComplete="username"
          required
        />
        <Field
          label="Mot de passe"
          type="password"
          name="password"
          autoComplete="current-password"
          required
        />
        <Button type="submit">Se connecter</Button>
      </form>

      <Link href="/register" className="mt-4 inline-block underline">
        Pas encore de compte ? S’inscrire
      </Link>
    </section>
  );
}
