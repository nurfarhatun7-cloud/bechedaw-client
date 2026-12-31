"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function Login() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setLoading(true);
    setError("");
    const { error } = await authClient.signIn.email({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
    setLoading(false);
    if (error) return setError(error.message || "Wrong email or password");
    router.push("/");
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-sm space-y-3 py-8">
      <h1 className="text-2xl font-bold">Login</h1>
      {error && <div role="alert" className="alert alert-error">{error}</div>}
      <input name="email" type="email" required placeholder="Email" className="input w-full" />
      <input name="password" type="password" required placeholder="Password" className="input w-full" />
      <button disabled={loading} className="btn btn-primary w-full">{loading ? "Please wait..." : "Login"}</button>
    </form>
  );
}