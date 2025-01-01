"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/dashboard/navbar";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Loader } from "@/components/ui/loader";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="h-8 w-8" />
      </div>
    );
  }

  console.log({ session });
  if (status === "unauthenticated") {
    router.push("/login");
    return null;
  }

  const userData = {
    name: session?.user?.name || "",
    email: session?.user?.email || "",
    role: session?.user?.role as "hr" | "employee",
    image: session?.user?.image,
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={userData} />
      <Sidebar role={userData.role} />
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
