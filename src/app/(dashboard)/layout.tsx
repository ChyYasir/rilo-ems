"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Navbar } from "@/components/dashboard/navbar";
import { Sidebar } from "@/components/dashboard/sidebar";
import Link from "next/link";
import { Button } from "@/components/ui/button";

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
  const [activeButton, setActiveButton] = useState<string>("Profile");
  const router = useRouter();
  const pathname = usePathname();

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

  useEffect(() => {
    // Update active button based on the current route
    const currentRoute = pathname.split("/").pop();
    if (currentRoute) setActiveButton(currentRoute.charAt(0).toUpperCase() + currentRoute.slice(1));
  }, [pathname]);

  if (!userRole || !userData) return null;

  const isSettingsRoute = pathname.startsWith("/settings");

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={userData} />
      <Sidebar role={userRole} />
      <main className={`pl-64 pt-16 min-h-screen ${isSettingsRoute ? "pt-28" : ""}`}>
        {/* Conditional Navbar for Settings */}
        {isSettingsRoute && (
          <div className="relative flex items-center justify-between w-full h-16 px-4 bg-white border-b border-gray-200">
            <div className="text-4xl font-bold">Settings</div>
            <div className="flex space-x-4">
              {["Profile", "Company", "Security", "SMTP", "Notification"].map((btn) => (
                <Link href={`/settings/${btn.toLowerCase()}`} key={btn}>
                  <Button
                    onClick={() => setActiveButton(btn)}
                    className={`${activeButton === btn ? "bg-black text-white" : "bg-white text-black"
                      }`}
                  >
                    {btn}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
