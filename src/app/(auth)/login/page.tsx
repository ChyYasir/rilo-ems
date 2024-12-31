"use client";

import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage() {
  const { status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") || "/dashboard";

  useEffect(() => {
    if (status === "authenticated") {
      router.replace(from);
    }
  }, [status, router, from]);

  if (status === "loading") {
    return null; // Or a loading spinner
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <LoginForm callbackUrl={from} />
    </div>
  );
}
