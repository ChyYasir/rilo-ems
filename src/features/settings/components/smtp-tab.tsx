"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useState, useEffect } from "react";
import { updateSmtpSettings, getSmtpSettings, testSmtpConnection } from "../server/actions/smtpActions";
import { useToast } from "@/components/ui/toast-context";
import { useSession } from "next-auth/react";

type FormData = {
  host: string;
  port: string;
  username: string;
  password: string;
  fromEmail: string;
  fromName: string;
  [key: string]: string; // Index signature for dynamic access
};

export function SmtpTab() {
  const [loading, setLoading] = useState(false);
  const [testLoading, setTestLoading] = useState(false);
  const [sslEnabled, setSslEnabled] = useState(true);
  const { showToast } = useToast();
  const { data: session } = useSession();

  // Form state
  const [formData, setFormData] = useState<FormData>({
    host: "",
    port: "",
    username: "",
    password: "",
    fromEmail: "",
    fromName: "",
  });

  // Load existing settings
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const response = await getSmtpSettings();
        if (response.success && response.data) {
          const settings = response.data;
          setFormData({
            host: settings.host || "",
            port: settings.port?.toString() || "",
            username: settings.username || "",
            password: settings.password || "",
            fromEmail: settings.fromEmail || "",
            fromName: settings.fromName || "",
          });
          setSslEnabled(settings.sslEnabled);
        }
      } catch (error) {
        console.error('Load settings error:', error);
      }
    };

    if (session?.user?.role && ["admin", "hr"].includes(session.user.role)) {
      loadSettings();
    }
  }, [session]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate required fields
      const requiredFields = ['host', 'port', 'username', 'password', 'fromEmail', 'fromName'] as const;
      const missingFields = requiredFields.filter(field => !formData[field]);

      if (missingFields.length > 0) {
        showToast("All fields are required", "error");
        return;
      }

      // Validate port number
      const port = parseInt(formData.port);
      if (isNaN(port) || port < 1 || port > 65535) {
        showToast("Invalid port number", "error");
        return;
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.fromEmail)) {
        showToast("Invalid email format", "error");
        return;
      }

      const response = await updateSmtpSettings({
        ...formData,
        port,
        sslEnabled
      });

      if (response.success) {
        showToast(response.message, "success");
      }
    } catch (error) {
      console.error('Save settings error:', error);
      if (error instanceof Error) {
        showToast(error.message, "error");
      } else {
        showToast("Failed to save SMTP settings", "error");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleTestConnection = async () => {
    setTestLoading(true);
    try {
      const port = parseInt(formData.port);
      if (isNaN(port)) {
        showToast("Invalid port number", "error");
        return;
      }

      const response = await testSmtpConnection({
        ...formData,
        port,
        sslEnabled
      });

      if (response.success) {
        showToast(response.message, "success");
      }
    } catch (error) {
      console.error('Test connection error:', error);
      if (error instanceof Error) {
        showToast(error.message, "error");
      } else {
        showToast("Failed to test SMTP connection", "error");
      }
    } finally {
      setTestLoading(false);
    }
  };

  // Only show to admin and HR users
  if (!session?.user?.role || !["admin", "hr"].includes(session.user.role)) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        Only administrators and HR can access SMTP settings.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* SMTP Server Settings */}
      <div className="grid gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="host">SMTP Host <span className="text-red-500">*</span></Label>
            <Input
              id="host"
              placeholder="e.g., smtp.gmail.com"
              value={formData.host}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="port">SMTP Port <span className="text-red-500">*</span></Label>
            <Input
              id="port"
              type="number"
              placeholder="e.g., 587"
              value={formData.port}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="username">Username <span className="text-red-500">*</span></Label>
            <Input
              id="username"
              placeholder="Enter SMTP username"
              value={formData.username}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password <span className="text-red-500">*</span></Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter SMTP password"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="fromEmail">From Email <span className="text-red-500">*</span></Label>
          <Input
            id="fromEmail"
            type="email"
            placeholder="noreply@yourcompany.com"
            value={formData.fromEmail}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="fromName">From Name <span className="text-red-500">*</span></Label>
          <Input
            id="fromName"
            placeholder="Your Company Name"
            value={formData.fromName}
            onChange={handleInputChange}
            required
          />
        </div>

        {/* SSL/TLS Settings */}
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label>SSL/TLS Encryption</Label>
            <p className="text-sm text-muted-foreground">
              Enable secure email transmission
            </p>
          </div>
          <Switch
            checked={sslEnabled}
            onCheckedChange={setSslEnabled}
          />
        </div>
      </div>

      {/* Test Connection and Save Buttons */}
      <div className="flex justify-end gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={handleTestConnection}
          disabled={testLoading}
        >
          {testLoading ? "Testing..." : "Test Connection"}
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </form>
  );
} 