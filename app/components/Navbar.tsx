// barre de navigation (dans le <header> de layout.tsx)
import Link from "next/link";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/cv", label: "CV" },
  { href: "/blog", label: "Blog" },
  { href: "/todo", label: "Tâches" },
  { href: "/login", label: "Connexion" },
  { href: "/register", label: "Inscription" },
];

export default function Navbar() {
  return (
    <nav className="bg-gray-800 py-4 text-white">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-4 px-4 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="text-lg font-bold">
          Nicolas Vannuffel
        </Link>
        <ul className="flex flex-wrap gap-4">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-gray-400">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
