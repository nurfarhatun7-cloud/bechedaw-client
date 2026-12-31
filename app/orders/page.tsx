"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { authFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

type Order = { _id: string; title: string; amount: number; status: string; paymentStatus: string; buyerName: string };

export default function Orders() {
  const { data: session, isPending } = authClient.useSession();
  const [bought, setBought] = useState<Order[]>([]);
  const [sold, setSold] = useState<Order[]>([]);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    try {
      setBought((await authFetch("/orders/mine")).data);
      setSold((await authFetch("/orders/sales")).data);
    } catch (e) {
      setMessage((e as Error).message);
    }
  }, []);

  useEffect(() => {
    const payment = new URLSearchParams(window.location.search).get("payment");
    if (payment) setMessage(`Payment ${payment}`);
  }, []);

  useEffect(() => { if (session) load(); }, [session, load]);

  async function change(id: string, status: string) {
    if (status === "cancelled" && !confirm("Cancel this order?")) return;
    try {
      await authFetch(`/orders/${id}/status`, "PATCH", { status });
      await load();
    } catch (e) {
      setMessage((e as Error).message);
    }
  }

  async function pay(id: string) {
    try {
      window.location.href = (await authFetch("/payments/init", "POST", { orderId: id })).url;
    } catch (e) {
      setMessage((e as Error).message);
    }
  }

  async function review(e: React.FormEvent<HTMLFormElement>, orderId: string) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      await authFetch("/reviews", "POST", { ...data, orderId });
      setMessage("Thank you for your review");
    } catch (err) {
      setMessage((err as Error).message);
    }
  }

  if (isPending) return <span className="loading loading-spinner" />;
  if (!session) return <p>Please <Link href="/login" className="link">log in</Link>.</p>;

  const info = (o: Order) => `${o.title} - BDT ${o.amount} - ${o.status} - ${o.paymentStatus}`;

  return (
    <div className="space-y-6">
      {message && <div role="status" className="alert">{message}</div>}
      <section>
        <h1 className="text-2xl font-bold">My Orders</h1>
        {!bought.length && <p>No orders yet.</p>}
        {bought.map((o) => (
          <div key={o._id} className="space-y-2 border-b border-base-300 py-3">
            <p>{info(o)}</p>
            {o.status === "pending" && (
              <div className="flex gap-2">
                <button onClick={() => pay(o._id)} className="btn btn-sm btn-primary">Pay now</button>
                <button onClick={() => change(o._id, "cancelled")} className="btn btn-sm">Cancel</button>
              </div>
            )}
            {o.status === "shipped" && <button onClick={() => change(o._id, "delivered")} className="btn btn-sm">Mark as Delivered</button>}
            {o.status === "delivered" && (
              <form onSubmit={(e) => review(e, o._id)} className="flex flex-wrap gap-2">
                <input name="rating" type="number" min="1" max="5" required placeholder="1-5" className="input input-sm w-20" />
                <input name="comment" required placeholder="Your review" className="input input-sm" />
                <button className="btn btn-sm">Leave a Review</button>
              </form>
            )}
          </div>
        ))}
      </section>
      {session.user.role === "seller" && (
        <section>
          <h2 className="text-2xl font-bold">My Sales</h2>
          {!sold.length && <p>No sales yet.</p>}
          {sold.map((o) => (
            <div key={o._id} className="border-b border-base-300 py-3">
              <p>{info(o)} - {o.buyerName}</p>
              {o.status === "confirmed" && <button onClick={() => change(o._id, "shipped")} className="btn btn-sm">Mark as Shipped</button>}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}