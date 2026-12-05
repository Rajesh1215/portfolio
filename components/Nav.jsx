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
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="font-semibold tracking-tight">
          {profile.name}
        </Link>
        <div className="flex items-center gap-1 text-sm sm:gap-4">
          {items.map((i) => (
            <Link key={i.href} href={i.href} className="hidden text-muted hover:text-text sm:inline">
              {i.label}
            </Link>
          ))}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
