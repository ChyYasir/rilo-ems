"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useEffect, useState } from "react";
import { NotificationSettingsState } from "../types/notification";
import { fetchNotificationSettings, updateNotificationSettings } from "../server/actions/notificationActions";
import { useToast } from "@/hooks/use-toast";
import { ApiError } from "@/lib/exceptions/api-error";
import { Loader } from "@/components/ui/loader";

export function NotificationsTab() {
  const [state, setState] = useState<NotificationSettingsState>({
    settings: [],
    loading: false,
  });
  const { toast } = useToast();

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setState(prev => ({ ...prev, loading: true }));
    try {
      const response = await fetchNotificationSettings();
      if (response.success && response.data) {
        setState(prev => ({
          ...prev,
          settings: response.data || [],
          error: undefined
        }));
      } else {
        setState(prev => ({
          ...prev,
          error: response.message || "Failed to load notification settings"
        }));
        toast({
          title: "Error",
          description: response.message || "Failed to load notification settings",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error loading settings:", error);
      const message = error instanceof ApiError
        ? error.message
        : "An unexpected error occurred while loading settings";

      setState(prev => ({ ...prev, error: message }));
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    } finally {
      setState(prev => ({ ...prev, loading: false }));
    }
  };

  const handleToggle = (id: string, type: "email" | "push") => {
    setState(prev => ({
      ...prev,
      settings: prev.settings.map(setting => {
        if (setting.id === id) {
          return {
            ...setting,
            [type === "email" ? "emailEnabled" : "pushEnabled"]: !setting[type === "email" ? "emailEnabled" : "pushEnabled"],
          };
        }
        return setting;
      })
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState(prev => ({ ...prev, loading: true }));
    try {
      const response = await updateNotificationSettings(state.settings);
      if (response.success) {
        setState(prev => ({ ...prev, error: undefined }));
        toast({
          title: "Success",
          description: "Notification settings updated successfully",
        });
      } else {
        setState(prev => ({ ...prev, error: response.message }));
        toast({
          title: "Error",
          description: response.message || "Failed to update notification settings",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error updating settings:", error);
      const message = error instanceof ApiError
        ? error.message
        : "An unexpected error occurred while updating settings";

      setState(prev => ({ ...prev, error: message }));
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    } finally {
      setState(prev => ({ ...prev, loading: false }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-6">
        {state.settings.map((setting) => (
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
        <Button type="submit" disabled={state.loading}>
          {state.loading ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      {state.loading && <Loader />}
    </form>
  );
} 