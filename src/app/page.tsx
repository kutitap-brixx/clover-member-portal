// Owner: Kisshe (homepage). Placeholder created by the starter.
import Link from "next/link";

const pages = [
  { href: "/about", label: "About" },
  { href: "/login", label: "Log in" },
  { href: "/register", label: "Register" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/profile", label: "Profile" },
  { href: "/admin", label: "Admin" },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <h1 className="text-3xl font-semibold">CLOVER Member Portal</h1>
      <p className="mt-4 text-zinc-600">
        Development starter. Fictional data only. Not deployed.
      </p>
      <ul className="mt-8 grid gap-2 sm:grid-cols-3">
        {pages.map((p) => (
          <li key={p.href}>
            <Link className="block rounded border px-4 py-3 hover:bg-zinc-100" href={p.href}>
              {p.label}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
