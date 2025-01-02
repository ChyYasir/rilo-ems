"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  Clock,
  Calendar,
  FileText,
  Receipt,
  CreditCard,
  ChevronDown,
} from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useState } from "react";

const routes = {
  hr: [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Employees",
      href: "/dashboard/employees",
      icon: Users,
    },
    {
      title: "Attendance",
      icon: Clock,
      children: [
        { title: "My Attendance", href: "/dashboard/attendance/my" },
        { title: "Today's Attendance", href: "/dashboard/attendance/today" },
      ],
    },
    {
      title: "Calendar",
      href: "/dashboard/calendar",
      icon: Calendar,
    },
    {
      title: "Leave",
      icon: FileText,
      children: [
        { title: "Create", href: "/dashboard/leave/create" },
        { title: "Approve", href: "/dashboard/leave/approve" },
        { title: "My Applications", href: "/dashboard/leave/my" },
      ],
    },
    {
      title: "Bills",
      icon: Receipt,
      children: [
        { title: "Create", href: "/dashboard/bills/create" },
        { title: "Approve", href: "/dashboard/bills/approve" },
        { title: "My Bills", href: "/dashboard/bills/my" },
      ],
    },
    {
      title: "Payroll",
      icon: CreditCard,
      children: [
        { title: "My Payroll", href: "/dashboard/payroll/mypayroll" },
        { title: "Employee Payroll", href: "/dashboard/payroll/employeepayroll" },
      ]
    },
  ],
  employee: [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Attendance",
      icon: Clock,
      children: [
        { title: "Request Attendance", href: "/dashboard/attendance/request" },
        { title: "History", href: "/dashboard/attendance/history" },
      ],
    },
    {
      title: "Calendar",
      href: "/dashboard/calendar",
      icon: Calendar,
    },
    {
      title: "Leave",
      icon: FileText,
      children: [
        { title: "Request Leave", href: "/dashboard/leave/request" },
        { title: "History", href: "/dashboard/leave/history" },
      ],
    },
    {
      title: "Bills",
      icon: Receipt,
      children: [
        { title: "Submit Bills", href: "/dashboard/bills/submit" },
        { title: "History", href: "/dashboard/bills/history" },
      ],
    },
    {
      title: "Payroll",
      icon: CreditCard,
      children: [
        { title: "My Payroll", href: "/dashboard/payroll/mypayroll" },
        { title: "Employee Payroll", href: "/dashboard/payroll/employeepayroll" },
      ]
    },
  ],
};

export function Sidebar({ role }: { role: "hr" | "employee" }) {
  const pathname = usePathname();
  const [openSections, setOpenSections] = useState<string[]>([]);

  const toggleSection = (title: string) => {
    setOpenSections((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };
  console.log({ role });
  const currentRoutes = routes[role];

  return (
    <div className="w-64 fixed left-0 top-16 bottom-0 border-r bg-background overflow-y-auto">
      <nav className="space-y-2 p-4">
        {currentRoutes?.map((route) => {
          if (route.children) {
            return (
              <Collapsible
                key={route.title}
                open={openSections.includes(route.title)}
                onOpenChange={() => toggleSection(route.title)}
              >
                <CollapsibleTrigger className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted">
                  <route.icon className="h-4 w-4" />
                  {route.title}
                  <ChevronDown className="ml-auto h-4 w-4" />
                </CollapsibleTrigger>
                <CollapsibleContent className="pl-6 space-y-1">
                  {route.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                        pathname === child.href
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-muted"
                      )}
                    >
                      {child.title}
                    </Link>
                  ))}
                </CollapsibleContent>
              </Collapsible>
            );
          }

          return (
            <Link
              key={route.href}
              href={route.href!}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                pathname === route.href
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              )}
            >
              <route.icon className="h-4 w-4" />
              {route.title}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
