import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Gimme6 — Before your big moment", template: "%s · Gimme6" },
  description: "A mobile app for managing stress and anxiety before interviews, speeches, and other high-pressure events.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

function Mark() {
  return <Image className="brand-icon" src="/favicon.svg" alt="" width={32} height={32} unoptimized />;
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="shell nav-wrap">
            <Link className="brand" href="/" aria-label="Gimme6 home"><Mark/><span>Gimme6</span></Link>
            <nav aria-label="Main navigation"><Link href="/#how-it-works">Explore Gimme6</Link><Link href="/blog">Journal</Link><Link href="/#early-access">Updates</Link></nav>
            <Link className="nav-cta" href="/#early-access">Join the list</Link>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="shell footer-top"><Link className="brand inverse" href="/"><Mark/><span>Gimme6</span></Link><p>Support before your big moment.</p></div>
          <div className="shell footer-bottom">
            <p>© 2026 Gimme6.</p>
            <nav aria-label="Legal">
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms of Use</a>
              <Link href="/data-deletion">Data deletion</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
