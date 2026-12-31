import "./globals.css";
import Link from "next/link";
import Chat from "@/components/Chat";
import Navbar from "@/components/Navbar";

export const metadata = { title: "Bechedaw.com", description: "Community buy and sell marketplace" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="bechedaw">
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 p-4">{children}</main>
        <footer className="space-y-3 bg-primary p-6 text-center text-sm text-primary-content">
          <p className="text-lg font-bold">Bechedaw.com</p>
          <p>Buy and sell pre-owned goods in your community.</p>
          <nav className="flex flex-wrap justify-center gap-4">
            <Link href="/listings">Browse</Link>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/terms">Terms</Link>
            <a href="https://facebook.com">Facebook</a>
            <a href="https://x.com" aria-label="X">&#120143;</a>
          </nav>
          <div className="join">
            <input type="email" placeholder="Your email" className="input input-sm join-item text-base-content" />
            <button className="btn btn-sm btn-secondary join-item">Subscribe</button>
          </div>
          <p>Copyright 2026 Bechedaw.com</p>
        </footer>
        <Chat />
      </body>
    </html>
  );
}