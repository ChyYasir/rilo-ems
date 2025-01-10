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
      console.log("Raw response:", response);
      console.log("Response data:", response.data);
      if (response.success && response.data) {
        setState(prev => ({
          ...prev,
          settings: response.data.settings || [],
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
    console.log(`Toggle ${type} for setting ${id} - Before update:`, state.settings);
    setState(prev => {
      const newSettings = prev.settings.map(setting => {
        if (setting.id === id) {
          const updatedSetting = {
            ...setting,
            [type === "email" ? "emailEnabled" : "pushEnabled"]: !setting[type === "email" ? "emailEnabled" : "pushEnabled"],
          };
          console.log('Updated setting:', updatedSetting);
          return updatedSetting;
        }
        return setting;
      });
      console.log('New settings state:', newSettings);
      return { ...prev, settings: newSettings };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submit started - Current state:', state);
    setState(prev => ({ ...prev, loading: true }));

    try {
      console.log("Submitting settings to server:", state.settings);
      const response = await updateNotificationSettings(state.settings);
      console.log("Server response:", response);

      if (response.success) {
        setState(prev => ({ ...prev, error: undefined }));
        toast({
          title: "Success",
          description: "Notification settings updated successfully",
        });
        console.log("Fetching fresh settings after update");
        await fetchSettings();
      } else {
        console.error("Update failed:", response.message);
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
      console.log('Final state after submit:', state);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-6">
        {state.loading ? (
          <div className="flex justify-center items-center min-h-[200px]">
            <Loader />
          </div>
        ) : (
          Array.isArray(state.settings) && state.settings.map((setting) => (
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
          ))
        )}
      </div>

      <div className="flex justify-end">
        <Button type="submit" disabled={state.loading}>
          {state.loading ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </form>
  );
} 