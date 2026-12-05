import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { profile } from "@/data/site";

const items = [
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#about", label: "About" },
];

export default function Nav() {
  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("");
  return (
    <header className="sticky top-0 z-30 px-4 pt-3 sm:px-6 lg:px-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-border bg-bg/70 py-1.5 pl-1.5 pr-2 shadow-[var(--shadow)] backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span
            className="grid h-8 w-8 place-items-center rounded-full text-xs font-bold text-white"
            style={{ background: "linear-gradient(135deg,#4f46e5,#7c3aed 50%,#0891b2)" }}
          >
            {initials}
          </span>
          <span className="text-sm">{profile.name}</span>
        </Link>
        <div className="flex items-center gap-1 text-sm">
          {items.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className="hidden rounded-full px-3 py-1.5 text-muted transition hover:bg-accent-soft hover:text-text sm:inline"
            >
              {i.label}
            </Link>
          ))}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
