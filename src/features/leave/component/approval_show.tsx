"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import "../styles/approval.css";

export default function ApprovalShow() {
  const router = useRouter();

  const handleClose = () => {
    router.back();
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Approval Details</CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {/* Request Message Section */}
        <div>
          <Label className="font-semibold">Request Message</Label>
          <Textarea
            readOnly
            className="min-h-[100px] bg-gray-200 text-black resize-none"
            value="Request message content here..."
          />
        </div>

        {/* Approved On Section */}
        <div>
          <Label className="font-semibold">Approved On</Label>
          <div className="mt-2 text-gray-700">2025-01-01</div>
        </div>

        {/* Approval Message Section */}
        <div>
          <Label className="font-semibold">Approval Message</Label>
          <Textarea
            readOnly
            className="min-h-[100px] bg-gray-200 text-black resize-none"
            value="Approval message content here..."
          />
        </div>

        {/* Close Button */}
        <div className="flex justify-end">
          <button onClick={handleClose} className="approval-button">
            Close
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
