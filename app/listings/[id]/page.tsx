"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import BuyForm from "@/components/BuyForm";
import { API, type Listing } from "@/lib/api";

export default function ListingDetails() {
  const { id } = useParams<{ id: string }>();
  const [item, setItem] = useState<Listing | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API}/listings/${id}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((json) => setItem(json.data))
      .catch(() => setError("Listing not found."));
  }, [id]);

  if (error) return <div role="alert" className="alert alert-error">{error}</div>;
  if (!item) return <div className="skeleton h-96" />;

  return (
    <article className="grid gap-6 md:grid-cols-2">
      <img src={item.images[0]} alt={item.title} className="rounded-box aspect-square w-full object-cover" />
      <div className="space-y-3">
        <h1 className="text-3xl font-bold">{item.title}</h1>
        <p className="text-2xl font-bold text-primary">BDT {item.price}</p>
        <span className="badge badge-secondary">{item.condition}</span>
        <p>{item.category?.name} - {item.location}</p>
        <p>{item.description}</p>
        <BuyForm listingId={item._id} />
      </div>
    </article>
  );
}