"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useState, useEffect } from "react";
import { updateSmtpSettings, getSmtpSettings, testSmtpConnection } from "../server/actions/smtpActions";
import { useToast } from "@/hooks/use-toast";
import { useSession } from "next-auth/react";
import { SmtpResponse } from "../types/smtp";
import { Loader } from "@/components/ui/loader";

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
  const [initialLoading, setInitialLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [testLoading, setTestLoading] = useState(false);
  const [sslEnabled, setSslEnabled] = useState(true);
  const { toast } = useToast();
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
      } finally {
        setInitialLoading(false);
      }
    };

    if (session?.user?.role && ["admin", "hr"].includes(session.user.role)) {
      loadSettings();
    } else {
      setInitialLoading(false);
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
        toast({
          variant: "destructive",
          title: "Error",
          description: "All fields are required",
        });
        return;
      }

      // Validate port number
      const port = parseInt(formData.port);
      if (isNaN(port) || port < 1 || port > 65535) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Invalid port number",
        });
        return;
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.fromEmail)) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Invalid email format",
        });
        return;
      }

      const response: SmtpResponse = await updateSmtpSettings({
        ...formData,
        port,
        sslEnabled
      });

      if (response.success) {
        toast({
          description: response.message,
        });
      }
    } catch (error) {
      console.error('Save settings error:', error);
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
          description: "Failed to save SMTP settings",
        });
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
        toast({
          variant: "destructive",
          title: "Error",
          description: "Invalid port number",
        });
        return;
      }

      const response: SmtpResponse = await testSmtpConnection({
        ...formData,
        port,
        sslEnabled
      });

      if (response.success) {
        toast({
          description: response.message,
        });
      }
    } catch (error) {
      console.error('Test connection error:', error);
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
          description: "Failed to test SMTP connection",
        });
      }
    } finally {
      setTestLoading(false);
    }
  };

  // Show loading state while checking permissions and loading initial data
  if (initialLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader />
      </div>
    );
  }

  // Only show to admin and HR users
  if (!session?.user?.role || !["admin", "hr"].includes(session.user.role)) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        Only administrators and HR can access SMTP settings.
      </div>
    );
  }

  return (
    <>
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
      {(loading || testLoading) && <Loader />}
    </>
  );
} 