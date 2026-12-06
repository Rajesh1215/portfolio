import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { profile } from "@/data/site";

const items = [
  { href: "/#experience", label: "Experience" },
  { href: "/#work", label: "Projects" },
  { href: "/#services", label: "What I do" },
  { href: "/#skills", label: "Skills" },
  { href: "/#about", label: "About" },
];

export default function Nav() {
  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("");
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-[1800px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="font-serif text-2xl leading-none text-accent">{initials}</span>
          <span className="text-xs font-semibold uppercase tracking-[0.2em]">{profile.name}</span>
        </Link>
        <div className="flex items-center gap-1 text-sm">
          {items.map((i) => (
            <Link key={i.href} href={i.href} className="hidden px-3 py-1.5 text-muted transition hover:text-text lg:inline">
              {i.label}
            </Link>
          ))}
          <a
            href="/#contact"
            className="ml-2 hidden rounded-md bg-text px-4 py-2 text-xs font-semibold text-bg transition hover:opacity-85 sm:inline"
          >
            Let's talk ↗
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
