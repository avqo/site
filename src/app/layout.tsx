import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import "./globals.css";

const title = `${site.name}: ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  icons: { icon: "/brand/icon.svg", apple: "/brand/icon.png" },
  openGraph: { type: "website", siteName: site.name, title, description: site.description },
  twitter: { card: "summary_large_image" },
};

const wrap = "mx-auto max-w-6xl px-6";

// Shared shell for every route (home now; /pricing and /account later).
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-bg text-fg antialiased">
        <a
          href="#main"
          className="sr-only rounded-md bg-fg px-3 py-2 text-bg focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <header className={`${wrap} flex h-16 items-center justify-between`}>
          <Link href="/" className="flex items-center gap-2.5 font-semibold">
            <Image src="/brand/icon.svg" alt="" width={28} height={28} />
            {site.name}
          </Link>
          <nav aria-label="Main">
            <ul className="flex items-center gap-6 text-sm">
              {site.nav.map((item) => (
                <li key={item.href} className="hidden sm:block">
                  <Link href={item.href} className="text-muted hover:text-fg">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#download" className="rounded-md bg-fg px-3 py-1.5 font-medium text-bg">
                  Download
                </Link>
              </li>
            </ul>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="border-t border-border">
          <div className={`${wrap} flex flex-col gap-4 py-10 text-sm text-muted sm:flex-row sm:justify-between`}>
            <p>
              © {new Date().getFullYear()} {site.name}
            </p>
            <ul className="flex gap-6">
              <li>
                <a href={site.links.releases} className="hover:text-fg">Releases</a>
              </li>
              <li>
                <a href={site.links.reportProblem} className="hover:text-fg">Report a problem</a>
              </li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
