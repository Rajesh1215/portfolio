import "./globals.css";
import { Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import Nav from "@/components/Nav";
import { profile } from "@/data/site";
import { asset } from "@/components/Media";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-jb", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif-is", display: "swap" });

export const metadata = {
  title: `${profile.name} · ML Engineer`,
  description: profile.tagline,
};

// Sets the theme before the page paints, so there is no light/dark flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t='light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${mono.variable} ${serif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen font-sans">
        <Nav />
        <main className="mx-auto max-w-[1800px] px-4 sm:px-6 lg:px-12">{children}</main>
        <footer className="mt-10 bg-[#1d1b18] text-[#d9d2c5]">
          <div className="mx-auto flex max-w-[1800px] flex-wrap items-center justify-between gap-4 px-4 py-10 sm:px-6 lg:px-8">
            <div>
              <p className="text-xl font-semibold tracking-tight text-white">{profile.name}</p>
              <p className="mt-1 text-sm text-[#a8a196]">{profile.role}</p>
            </div>
            <div className="flex flex-wrap gap-6 text-sm">
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn</a>
              {profile.links.resume && (
                <a href={asset(profile.links.resume)} target="_blank" rel="noreferrer" className="hover:text-white">Resume</a>
              )}
              <a href="/#contact" className="hover:text-white">Contact</a>
            </div>
          </div>
          <div className="border-t border-white/10">
            <p className="mx-auto max-w-[1800px] px-4 py-5 text-xs text-[#8f887c] sm:px-6 lg:px-8">
              © {new Date().getFullYear()} {profile.name}. Built with Next.js.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
