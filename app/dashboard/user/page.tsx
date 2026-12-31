"use client";
import Link from "next/link";
import Guard from "@/components/Guard";
import Stats from "@/components/Stats";
import { authClient } from "@/lib/auth-client";

export default function UserDashboard() {
  const { data: session } = authClient.useSession();
  return (
    <Guard role="user">
      <h1 className="text-2xl font-bold">Buyer Dashboard</h1>
      <p className="my-3">{session?.user.name} ({session?.user.email})</p>
      <Stats />
      <Link href="/listings" className="btn btn-primary">Browse Listings</Link>
    </Guard>
  );
}