import Link from "next/link";
import ListingGrid from "@/components/ListingGrid";

const steps = [
  "Create your account as buyer or seller",
  "List your product or browse listings",
  "Complete a secure transaction",
  "Receive your product and leave a review",
];

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="bg-primary text-primary-content rounded-box px-6 py-16 text-center">
        <h1 className="text-4xl font-bold">Good things deserve a second home</h1>
        <p className="mx-auto mt-3 max-w-xl">Buy and sell pre-owned goods with sellers and listings checked by our team.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/register" className="btn btn-secondary">Start Selling</Link>
          <Link href="/listings" className="btn">Explore Listings</Link>
        </div>
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-bold">Featured Listings</h2>
        <ListingGrid query="featured=true&limit=4" />
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-bold">How Bechedaw.com Works</h2>
        <ol className="grid gap-4 md:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step} className="card bg-base-200 p-4">
              <span className="text-3xl font-bold text-primary">{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}