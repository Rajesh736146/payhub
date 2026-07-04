import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/payments", label: "Payments" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-sky-500 text-lg font-semibold shadow-lg shadow-violet-500/20">
            P
          </div>
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-slate-300 uppercase">
              PayHub
            </p>
            <p className="text-xs text-slate-400">Hosted checkout</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/payments"
          className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
        >
          Launch checkout
        </Link>
      </div>
    </header>
  );
}
