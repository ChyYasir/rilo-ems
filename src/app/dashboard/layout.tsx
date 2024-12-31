"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/dashboard/navbar";
import { Sidebar } from "@/components/dashboard/sidebar";

interface UserData {
  name: string;
  email: string;
  role: "hr" | "employee";
  image?: string;
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [userRole, setUserRole] = useState<"hr" | "employee" | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    const payload = JSON.parse(atob(token.split(".")[1]));
    setUserRole(payload.role);
    setUserData({
      name: payload.name,
      email: payload.email,
      role: payload.role,
      image: payload.image,
    });
  }, [router]);

  if (!userRole || !userData) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={userData} />
      <Sidebar role={userRole} />
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
