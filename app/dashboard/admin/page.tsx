"use client";
import { useCallback, useEffect, useState } from "react";
import Guard from "@/components/Guard";
import Stats from "@/components/Stats";
import { authFetch } from "@/lib/api";

type Seller = { _id: string; name: string; email: string; sellerStatus: string };
type Item = { _id: string; title: string; price: number; status: string };

const DEFAULTS = ["Electronics", "Furniture", "Vehicles", "Books", "Fashion", "Home Appliances"];

function AdminPanel() {
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    try {
      setSellers((await authFetch("/admin/sellers")).data);
      setItems((await authFetch("/listings/admin/all")).data);
    } catch (err) {
      setMessage((err as Error).message);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function run(action: () => Promise<unknown>) {
    try {
      await action();
      setMessage("Done");
      await load();
    } catch (err) {
      setMessage((err as Error).message);
    }
  }

  function addCategories() {
    run(async () => {
      const existing = (await authFetch("/categories")).data.map((c: { name: string }) => c.name);
      for (const name of DEFAULTS.filter((n) => !existing.includes(n))) {
        await authFetch("/categories", "POST", {
          name,
          description: `${name} for sale`,
          image: `https://placehold.co/400x300?text=${encodeURIComponent(name)}`,
        });
      }
    });
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <Stats />
      {message && <div role="status" className="alert">{message}</div>}
      <button onClick={addCategories} className="btn btn-secondary">Add default categories</button>

      <section>
        <h2 className="mb-2 text-xl font-bold">Sellers</h2>
        {sellers.map((s) => (
          <div key={s._id} className="flex flex-wrap items-center gap-2 border-b border-base-300 py-2">
            <span className="flex-1">{s.name} ({s.email}) - {s.sellerStatus}</span>
            <button onClick={() => run(() => authFetch(`/admin/sellers/${s._id}`, "PATCH", { status: "approved" }))} className="btn btn-sm btn-primary">Approve</button>
            <button onClick={() => run(() => authFetch(`/admin/sellers/${s._id}`, "PATCH", { status: "rejected" }))} className="btn btn-sm">Reject</button>
          </div>
        ))}
      </section>

      <section>
        <h2 className="mb-2 text-xl font-bold">Listings</h2>
        {items.map((i) => (
          <div key={i._id} className="flex flex-wrap items-center gap-2 border-b border-base-300 py-2">
            <span className="flex-1">{i.title} - BDT {i.price} - {i.status}</span>
            {i.status === "pending" && (
              <>
                <button onClick={() => run(() => authFetch(`/listings/${i._id}/review`, "PATCH", { status: "active" }))} className="btn btn-sm btn-primary">Approve</button>
                <button onClick={() => run(() => authFetch(`/listings/${i._id}/review`, "PATCH", { status: "rejected" }))} className="btn btn-sm">Reject</button>
              </>
            )}
            <button onClick={() => run(() => authFetch(`/listings/${i._id}/feature`, "PATCH", { isFeatured: true }))} className="btn btn-sm">Feature</button>
          </div>
        ))}
      </section>
    </div>
  );
}

export default function Page() {
  return <Guard role="admin"><AdminPanel /></Guard>;
}