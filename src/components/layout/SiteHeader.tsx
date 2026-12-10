// Owner: Ranier-Jay (navigation). Placeholder created by the starter.
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="border-b">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-semibold">CLOVER</Link>
        <div className="flex gap-4 text-sm">
          <Link href="/about">About</Link>
          <Link href="/login">Log in</Link>
        </div>
      </nav>
    </header>
  );
}
