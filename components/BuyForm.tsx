"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

export default function BuyForm({ listingId }: { listingId: string }) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [error, setError] = useState("");

  async function buy(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      await authFetch("/orders", "POST", { ...data, listingId });
      router.push("/orders");
    } catch (err) {
      setError((err as Error).message);
    }
  }

  if (!session) return <button onClick={() => router.push("/login")} className="btn btn-primary">Login to Buy</button>;
  return (
    <form onSubmit={buy} className="space-y-2">
      {error && <div className="alert alert-error">{error}</div>}
      <input name="address" required placeholder="Delivery address" className="input w-full" />
      <input name="phone" required pattern="01[0-9]{9}" placeholder="Phone (01XXXXXXXXX)" className="input w-full" />
      <button className="btn btn-primary">Buy Now</button>
    </form>
  );
}