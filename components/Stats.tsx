"use client";
import { useEffect, useState } from "react";
import { authFetch } from "@/lib/api";

type Row = { _id: string; count: number; total?: number };

export default function Stats() {
  const [data, setData] = useState<Record<string, Row[]> | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    authFetch("/stats").then((r) => setData(r.data)).catch((e) => setError(e.message));
  }, []);

  if (error) return <div className="alert alert-error">{error}</div>;
  if (!data) return <div className="skeleton h-32" />;

  return (
    <div className="my-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {Object.entries(data).map(([name, rows]) => {
        const money = name === "monthlyRevenue";
        const value = (r: Row) => (money ? r.total ?? 0 : r.count);
        const max = Math.max(1, ...rows.map(value));
        return (
          <div key={name} className="card border border-base-300 p-3">
            <h3 className="font-bold capitalize">{name.replace(/([A-Z])/g, " $1")}</h3>
            {!rows.length && <p className="text-sm">No data yet</p>}
            {rows.map((r) => (
              <div key={String(r._id)} className="text-sm">
                <span>{r._id}: {money ? `BDT ${value(r)}` : value(r)}</span>
                <progress className="progress progress-primary w-full" value={value(r)} max={max} />
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}