"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useState, useEffect } from "react";
import { changePassword } from "../server/actions/securityActions";
import { useToast } from "@/hooks/use-toast";
import { PasswordChangeResponse } from "../types/security";
import { Loader } from "@/components/ui/loader";

export function SecurityTab() {
  const [initialLoading, setInitialLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const { toast } = useToast();

  // Simulate initial data loading
  useEffect(() => {
    // Add any initial data fetching here
    const loadSecuritySettings = async () => {
      try {
        // Add your data fetching logic here
        // For now, just simulate a delay
        await new Promise(resolve => setTimeout(resolve, 1000));
      } catch (error) {
        console.error('Failed to load security settings:', error);
      } finally {
        setInitialLoading(false);
      }
    };

    loadSecuritySettings();
  }, []);

  if (initialLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader />
      </div>
    );
  }

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData(e.target as HTMLFormElement);
      const currentPassword = formData.get("currentPassword") as string;
      const newPassword = formData.get("newPassword") as string;
      const confirmPassword = formData.get("confirmPassword") as string;

      // Validate passwords
      if (!currentPassword || !newPassword || !confirmPassword) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "All password fields are required",
        });
        return;
      }

      if (newPassword !== confirmPassword) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "New passwords do not match",
        });
        return;
      }

      if (newPassword.length < 6) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "New password must be at least 6 characters long",
        });
        return;
      }

      const response: PasswordChangeResponse = await changePassword(currentPassword, newPassword);
      if (response.success) {
        toast({
          description: response.message,
        });
        // Reset form
        (e.target as HTMLFormElement).reset();
      }
    } catch (error) {
      console.error('Password change error:', error);
      if (error instanceof Error) {
        toast({
          variant: "destructive",
          title: "Error",
          description: error.message,
        });
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to change password",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleTwoFactorToggle = async (checked: boolean) => {
    // TODO: Implement 2FA toggle logic
    setTwoFactorEnabled(checked);
  };

  return (
    <div className="space-y-8">
      {/* Password Change Section */}
      <form onSubmit={handlePasswordChange} className="space-y-4">
        <h3 className="text-lg font-medium">Change Password</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="currentPassword">Current Password <span className="text-red-500">*</span></Label>
            <Input
              id="currentPassword"
              name="currentPassword"
              type="password"
              placeholder="Enter current password"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="newPassword">New Password <span className="text-red-500">*</span></Label>
            <Input
              id="newPassword"
              name="newPassword"
              type="password"
              placeholder="Enter new password"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm New Password <span className="text-red-500">*</span></Label>
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Confirm new password"
              required
            />
          </div>
          <Button type="submit" disabled={loading}>
            {loading ? "Updating..." : "Update Password"}
          </Button>
        </div>
      </form>

      {/* Two-Factor Authentication Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Two-Factor Authentication</h3>
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label>Two-Factor Authentication</Label>
            <p className="text-sm text-muted-foreground">
              Add an extra layer of security to your account
            </p>
          </div>
          <Switch
            checked={twoFactorEnabled}
            onCheckedChange={handleTwoFactorToggle}
          />
        </div>
      </div>

      {/* Session Management */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Active Sessions</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <p className="font-medium">Current Session</p>
              <p className="text-sm text-muted-foreground">
                Last active: Just now • Windows • Chrome
              </p>
            </div>
            <Button variant="outline" size="sm">
              Sign Out
            </Button>
          </div>
        </div>
      </div>

      {loading && <Loader />}
    </div>
  );
} 