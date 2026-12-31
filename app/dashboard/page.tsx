"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { authClient } from "@/lib/auth-client";

export default function Dashboard() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (isPending) return;
    router.replace(session ? `/dashboard/${session.user.role}` : "/login");
  }, [isPending, session, router]);

  return <span className="loading loading-spinner" />;
}