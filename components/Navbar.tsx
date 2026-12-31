"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const links = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Browse Listings" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/orders", label: "My Orders" },
  { href: "/dashboard", label: "Dashboard" },
];

export default function Navbar() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  async function logout() {
    await authClient.signOut();
    router.push("/");
  }

  return (
    <header className="navbar bg-base-200 px-4">
      <div className="navbar-start gap-1">
        <div className="dropdown md:hidden">
          <button className="btn btn-ghost" aria-label="Menu">&#9776;</button>
          <ul className="dropdown-content menu bg-base-100 rounded-box z-10 w-52 shadow">
            {links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
          </ul>
        </div>
        <Link href="/" className="text-xl font-bold text-primary">Bechedaw.com</Link>
      </div>
      <nav className="navbar-center hidden md:flex">
        <ul className="menu menu-horizontal">
          {links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
        </ul>
      </nav>
      <div className="navbar-end gap-2">
        {isPending ? (
          <span className="loading loading-spinner" />
        ) : session ? (
          <>
            <span className="hidden text-sm sm:inline">{session.user.name}</span>
            <button onClick={logout} className="btn btn-sm">Logout</button>
          </>
        ) : (
          <>
            <Link href="/login" className="btn btn-sm">Login</Link>
            <Link href="/register" className="btn btn-sm btn-primary">Register</Link>
          </>
        )}
      </div>
    </header>
  );
}