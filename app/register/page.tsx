"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function Register() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setLoading(true);
    setError("");
    const { error } = await authClient.signUp.email({
      name: String(form.get("name")),
      email: String(form.get("email")),
      password: String(form.get("password")),
      image: String(form.get("image")),
      accountType: String(form.get("accountType")),
    });
    setLoading(false);
    if (error) return setError(error.message || "Registration failed");
    router.push("/");
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-sm space-y-3 py-8">
      <h1 className="text-2xl font-bold">Create your account</h1>
      {error && <div role="alert" className="alert alert-error">{error}</div>}
      <input name="name" required placeholder="Full name" className="input w-full" />
      <input name="email" type="email" required placeholder="Email" className="input w-full" />
      <input name="password" type="password" required minLength={6} placeholder="Password" className="input w-full" />
      <input name="image" type="url" required placeholder="Profile image link" className="input w-full" />
      <select name="accountType" className="select w-full">
        <option value="buy">I want to Buy</option>
        <option value="sell">I want to Sell</option>
      </select>
      <button disabled={loading} className="btn btn-primary w-full">{loading ? "Please wait..." : "Register"}</button>
      <p className="text-sm">Already have an account? <Link href="/login" className="link">Login</Link></p>
    </form>
  );
}