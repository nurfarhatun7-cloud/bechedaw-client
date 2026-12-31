"use client";
import { useState } from "react";
import ListingGrid from "@/components/ListingGrid";

export default function ListingsPage() {
  const [query, setQuery] = useState("");

  function apply(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const params = new URLSearchParams();
    form.forEach((value, key) => value && params.set(key, String(value)));
    setQuery(params.toString());
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Browse Listings</h1>
      <form onSubmit={apply} className="grid gap-2 sm:grid-cols-3 lg:grid-cols-7">
        <input name="search" placeholder="Search" className="input w-full" />
        <input name="location" placeholder="Location" className="input w-full" />
        <input name="minPrice" type="number" min="0" placeholder="Min price" className="input w-full" />
        <input name="maxPrice" type="number" min="0" placeholder="Max price" className="input w-full" />
        <select name="condition" className="select w-full">
          <option value="">Any condition</option>
          <option value="new">New</option>
          <option value="like-new">Like new</option>
          <option value="used">Used</option>
          <option value="refurbished">Refurbished</option>
        </select>
        <select name="sort" className="select w-full">
          <option value="newest">Newest</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
          <option value="popular">Most viewed</option>
        </select>
        <button className="btn btn-primary">Search</button>
      </form>
      <ListingGrid query={query} />
    </div>
  );
}