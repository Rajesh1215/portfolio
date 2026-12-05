import "./globals.css";
import Nav from "@/components/Nav";
import { profile } from "@/data/site";

export const metadata = {
  title: `${profile.name} · ML Engineer`,
  description: profile.tagline,
};

// Sets the theme before the page paints, so there is no light/dark flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen font-sans">
        <Nav />
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</main>
        <footer className="mx-auto max-w-7xl px-4 py-10 text-sm text-muted sm:px-6 lg:px-8">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </body>
    </html>
  );
}
