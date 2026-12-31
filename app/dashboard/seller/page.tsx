"use client";
import { useCallback, useEffect, useState } from "react";
import Guard from "@/components/Guard";
import Stats from "@/components/Stats";
import { API, authFetch } from "@/lib/api";

type Item = { _id: string; title: string; price: number; status: string; views: number };
type Category = { _id: string; name: string };

function SellerPanel() {
  const [items, setItems] = useState<Item[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [message, setMessage] = useState("");

  const load = useCallback(() => {
    authFetch("/listings/mine").then((r) => setItems(r.data)).catch((e) => setMessage(e.message));
  }, []);

  useEffect(() => {
    load();
    fetch(`${API}/categories`).then((r) => r.json()).then((r) => setCategories(r.data)).catch(() => setMessage("Could not load categories"));
  }, [load]);

  async function create(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      await authFetch("/listings", "POST", { ...data, images: [data.image] });
      setMessage("Listing sent for admin approval");
      form.reset();
      load();
    } catch (err) {
      setMessage((err as Error).message);
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this listing?")) return;
    try {
      await authFetch(`/listings/${id}`, "DELETE");
      load();
    } catch (err) {
      setMessage((err as Error).message);
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Seller Dashboard</h1>
      <Stats />
      {message && <div role="status" className="alert">{message}</div>}
      <form onSubmit={create} className="grid gap-2 sm:grid-cols-2">
        <input name="title" required placeholder="Title" className="input w-full" />
        <input name="price" type="number" min="1" required placeholder="Price (BDT)" className="input w-full" />
        <select name="categoryId" required className="select w-full">
          <option value="">Category</option>
          {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <select name="condition" className="select w-full">
          <option value="used">Used</option>
          <option value="like-new">Like new</option>
          <option value="new">New</option>
          <option value="refurbished">Refurbished</option>
        </select>
        <input name="location" required placeholder="Location" className="input w-full" />
        <input name="image" type="url" required placeholder="Image link (https://...)" className="input w-full" />
        <textarea name="description" required placeholder="Description" className="textarea w-full sm:col-span-2" />
        <button className="btn btn-primary sm:col-span-2">Create Listing</button>
      </form>
      <div className="overflow-x-auto">
        <table className="table">
          <thead><tr><th>Title</th><th>Price</th><th>Status</th><th>Views</th><th></th></tr></thead>
          <tbody>
            {items.map((i) => (
              <tr key={i._id}>
                <td>{i.title}</td><td>{i.price}</td><td>{i.status}</td><td>{i.views}</td>
                <td><button onClick={() => remove(i._id)} className="btn btn-sm">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {!items.length && <p className="p-4">No listings yet.</p>}
      </div>
    </div>
  );
}

export default function Page() {
  return <Guard role="seller"><SellerPanel /></Guard>;
}