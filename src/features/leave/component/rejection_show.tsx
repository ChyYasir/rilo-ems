"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from "next/navigation";

interface RejectionShowProps {
  leaveData: {
    reason?: string;
    message?: string;
    checkedOn?: Date;
    status: string;
  };
}

export default function RejectionShow({ leaveData }: RejectionShowProps) {
  const router = useRouter();

  const handleClose = () => {
    router.back();
  };

  if (leaveData.status !== "Rejected") {
    return null;
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Rejection Details</CardTitle>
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

        {/* Rejected On Section */}
        <div>
          <Label className="font-semibold">Rejected On</Label>
          <div className="mt-2 text-gray-700">
            {leaveData.checkedOn
              ? new Date(leaveData.checkedOn).toLocaleDateString()
              : "N/A"}
          </div>
        </div>

        {/* Rejection Message Section */}
        <div>
          <Label className="font-semibold">Rejection Message</Label>
          <Textarea
            readOnly
            className="min-h-[100px] bg-gray-200 text-black resize-none"
            value={leaveData.message || "No rejection message provided"}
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
