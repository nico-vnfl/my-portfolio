import Field from "../components/Field";
import Button from "../components/Button";
import { register } from "../lib/auth";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  const messages: Record<string, string> = {
    invalid: "Saisis un email et un mot de passe d’au moins 8 caractères.",
    long: "Le mot de passe est trop long (limite de 72 octets de bcrypt).",
    taken: "Cet email est déjà utilisé.",
  };

  return (
    <main className="mx-auto w-full max-w-md p-4">
      <h1 className="mb-6 text-3xl font-bold">Inscription</h1>

      {error && messages[error] && (
        <p role="alert" className="mb-4 text-red-600">
          {messages[error]}
        </p>
      )}

      <form action={register} className="flex flex-col gap-4">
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
          autoComplete="new-password"
          minLength={8}
          required
        />

        <Button type="submit">Créer mon compte</Button>
      </form>

      <a href="/login" className="mt-4 inline-block underline">
        Déjà inscrit ? Se connecter
      </a>
    </main>
  );
}