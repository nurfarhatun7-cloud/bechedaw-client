"use client";
import { useEffect, useState } from "react";
import ListingGrid from "@/components/ListingGrid";
import { API } from "@/lib/api";

type Category = { _id: string; name: string };

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selected, setSelected] = useState("");

  useEffect(() => {
    fetch(`${API}/categories`).then((r) => r.json()).then((r) => setCategories(r.data)).catch(() => setCategories([]));
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Categories</h1>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {categories.map((c) => (
          <button key={c._id} onClick={() => setSelected(c._id)} className={`btn h-20 ${selected === c._id ? "btn-primary" : ""}`}>{c.name}</button>
        ))}
      </div>
      <ListingGrid query={selected ? `category=${selected}` : ""} />
    </div>
  );
}