import Field from "../components/Field";
import Button from "../components/Button";
import {login} from "../lib/auth";


export default function LoginPage() {
  return (
    <main className="mx-auto w-full max-w-md p-4">
      <h1 className="mb-6 text-3xl font-bold">Connexion</h1>

      <form action={login} className="flex flex-col gap-4">
        <Field label="Email" type="email" name="login"  autoComplete="username" required></Field>
        <Field
          label="Mot de passe"
          type="password"
          name="password"
          autoComplete="current-password"
          required
        ></Field>
        <Button type="submit">Se connecter</Button>
      </form>
    </main>
  );
}
