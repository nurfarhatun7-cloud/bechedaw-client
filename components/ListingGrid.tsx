"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { API, type Listing } from "@/lib/api";

export default function ListingGrid({ query }: { query: string }) {
  const [items, setItems] = useState<Listing[] | null>(null);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => setPage(1), [query]);

  useEffect(() => {
    setItems(null);
    setError("");
    fetch(`${API}/listings?${query}&page=${page}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((json) => {
        setItems(json.data);
        setPages(json.totalPages);
      })
      .catch(() => setError("Could not load listings. Please try again."));
  }, [query, page]);

  if (error) return <div role="alert" className="alert alert-error">{error}</div>;
  if (!items) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((n) => <div key={n} className="skeleton h-80" />)}
      </div>
    );
  }
  if (!items.length) return <p className="py-10 text-center">No listings found yet.</p>;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <article key={item._id} className="card bg-base-100 border border-base-300 transition hover:shadow-lg">
            <img src={item.images[0]} alt={item.title} className="h-44 w-full rounded-t-box object-cover" />
            <div className="card-body p-4">
              <h3 className="card-title line-clamp-1 text-base">{item.title}</h3>
              <p className="line-clamp-2 text-sm">{item.description}</p>
              <p className="font-bold text-primary">BDT {item.price}</p>
              <div className="flex flex-wrap gap-1">
                <span className="badge badge-secondary">{item.condition}</span>
                <span className="badge">{item.category?.name}</span>
              </div>
              <p className="text-sm">{item.location}</p>
              <Link href={`/listings/${item._id}`} className="btn btn-primary btn-sm mt-auto">View Details</Link>
            </div>
          </article>
        ))}
      </div>
      {pages > 1 && (
        <div className="join mt-6 flex justify-center">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button key={n} onClick={() => setPage(n)} className={`btn join-item ${n === page ? "btn-primary" : ""}`}>{n}</button>
          ))}
        </div>
      )}
    </>
  );
}