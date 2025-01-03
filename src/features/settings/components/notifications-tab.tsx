"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";

interface NotificationSetting {
  id: string;
  title: string;
  description: string;
  emailEnabled: boolean;
  pushEnabled: boolean;
}

export function NotificationsTab() {
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState<NotificationSetting[]>([
    {
      id: "leave",
      title: "Leave Requests",
      description: "Notifications for leave requests and approvals",
      emailEnabled: true,
      pushEnabled: true,
    },
    {
      id: "attendance",
      title: "Attendance Updates",
      description: "Daily attendance check-in/out notifications",
      emailEnabled: true,
      pushEnabled: false,
    },
    {
      id: "payroll",
      title: "Payroll",
      description: "Monthly salary and payroll notifications",
      emailEnabled: true,
      pushEnabled: true,
    },
    {
      id: "bills",
      title: "Bills & Expenses",
      description: "Bill submission and approval notifications",
      emailEnabled: true,
      pushEnabled: false,
    },
    {
      id: "announcements",
      title: "Company Announcements",
      description: "Important company-wide announcements",
      emailEnabled: true,
      pushEnabled: true,
    },
  ]);

  const handleToggle = (id: string, type: "email" | "push") => {
    setSettings(settings.map(setting => {
      if (setting.id === id) {
        return {
          ...setting,
          [type === "email" ? "emailEnabled" : "pushEnabled"]: !setting[type === "email" ? "emailEnabled" : "pushEnabled"],
        };
      }
      return setting;
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO: Implement notification settings update logic
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-6">
        {settings.map((setting) => (
          <div
            key={setting.id}
            className="flex flex-col space-y-4 rounded-lg border p-4"
          >
            <div>
              <h4 className="font-medium">{setting.title}</h4>
              <p className="text-sm text-muted-foreground">
                {setting.description}
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center space-x-2">
                  <Switch
                    id={`${setting.id}-email`}
                    checked={setting.emailEnabled}
                    onCheckedChange={() => handleToggle(setting.id, "email")}
                  />
                  <Label htmlFor={`${setting.id}-email`}>Email</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id={`${setting.id}-push`}
                    checked={setting.pushEnabled}
                    onCheckedChange={() => handleToggle(setting.id, "push")}
                  />
                  <Label htmlFor={`${setting.id}-push`}>Push</Label>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </form>
  );
} 