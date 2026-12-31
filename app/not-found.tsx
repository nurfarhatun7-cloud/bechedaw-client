import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="my-3">This page does not exist.</p>
      <Link href="/" className="btn btn-primary">Back to Home</Link>
    </div>
  );
}