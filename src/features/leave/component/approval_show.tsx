"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from "next/navigation";
import { Leave } from "../types/leave";

interface ApprovalShowProps {
  leaveData: {
    reason?: string;
    message?: string;
    checkedOn?: Date;
    status: string;
  };
}

export default function ApprovalShow({ leaveData }: ApprovalShowProps) {
  const router = useRouter();

  const handleClose = () => {
    router.back();
  };

  if (leaveData.status !== "Approved") {
    return null;
  }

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
            value={leaveData.reason || "No message provided"}
          />
        </div>

        {/* Approved On Section */}
        <div>
          <Label className="font-semibold">Approved On</Label>
          <div className="mt-2 text-gray-700">
            {leaveData.checkedOn
              ? new Date(leaveData.checkedOn).toLocaleDateString()
              : "N/A"}
          </div>
        </div>

        {/* Approval Message Section */}
        <div>
          <Label className="font-semibold">Approval Message</Label>
          <Textarea
            readOnly
            className="min-h-[100px] bg-gray-200 text-black resize-none"
            value={leaveData.message || "No approval message provided"}
          />
        </div>

        {/* Close Button */}
        <div className="flex justify-end">
          <Button onClick={handleClose}>Close</Button>
        </div>
      </CardContent>
    </Card>
  );
}
