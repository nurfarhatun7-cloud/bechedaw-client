"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { authClient } from "@/lib/auth-client";

export default function Guard({ role, children }: { role: string; children: React.ReactNode }) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (!isPending && !session) router.replace("/login");
  }, [isPending, session, router]);

  if (isPending || !session) return <span className="loading loading-spinner" />;
  if (session.user.role !== role) {
    return <div role="alert" className="alert alert-error">Unauthorized: you cannot open this page.</div>;
  }
  if (role === "seller" && session.user.sellerStatus !== "approved") {
    return <div className="alert">Your seller account is {session.user.sellerStatus}. Please wait for the admin.</div>;
  }
  return <>{children}</>;
}