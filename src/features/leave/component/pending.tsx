"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useRouter, useSearchParams } from "next/navigation";
import { updateLeaveStatus } from "../server/actions/updateLeave";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";

export default function Pending() {
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const leaveId = searchParams.get("id");

  const [leaveType, setLeaveType] = useState("Paid");
  const [approvalMessage, setApprovalMessage] = useState("");
  const [activeButton, setActiveButton] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAction = async (status: "Approved" | "Rejected") => {
    try {
      if (!leaveId) {
        setError("Leave ID not found");
        return;
      }

      if (!approvalMessage.trim()) {
        setError("Please enter an approval/rejection message");
        return;
      }

      setLoading(true);
      const response = await updateLeaveStatus(
        leaveId,
        status,
        approvalMessage,
        leaveType
      );

      if (response.success) {
        toast({
          variant: "success",
          description: `Leave request ${status.toLowerCase()} successfully.`,
        });
        router.push("/dashboard/leave/approve");
        router.refresh();
      } else {
        setError(response.error || "Failed to update leave status");
        toast({
          variant: "destructive",
          description: response.error || "Failed to update leave status",
        });
      }
    } catch (error) {
      setError("Failed to process request");
      toast({
        variant: "destructive",
        description: "Failed to process request",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <>
      <Card className="w-full max-w-4xl mx-auto">
        <CardContent className="p-6">
          <form className="space-y-6">
            {/* Leave Type Section */}
            <div className="space-y-4">
              <Label className="font-semibold">Leave Type</Label>
              <RadioGroup
                value={leaveType}
                onValueChange={setLeaveType}
                className="flex flex-col space-y-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Paid" id="paid" />
                  <Label htmlFor="paid" className="font-normal">
                    Paid Leave
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Sick" id="sick" />
                  <Label htmlFor="sick" className="font-normal">
                    Sick Leave
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Non-Paid" id="non-paid" />
                  <Label htmlFor="non-paid" className="font-normal">
                    Non-Paid Leave
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Approval/Rejection Message Section */}
            <div className="space-y-2">
              <Label className="font-semibold" htmlFor="approval-message">
                Approval/Rejection Message
              </Label>
              <Textarea
                id="approval-message"
                placeholder="Enter approval or rejection message"
                className="min-h-[100px] resize-none"
                value={approvalMessage}
                onChange={(e) => setApprovalMessage(e.target.value)}
                disabled={loading}
              />
              {error && (
                <div className="text-red-500 text-sm mt-2">{error}</div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-4 mt-6">
              <Button
                className={cn(
                  "border-2 border-black font-semibold transition-colors",
                  activeButton === "back"
                    ? "bg-black text-white"
                    : "bg-white text-black"
                )}
                onClick={() => {
                  setActiveButton("back");
                  handleBack();
                }}
                disabled={loading}
              >
                Back
              </Button>
              <Button
                type="button"
                className={cn(
                  "border-2 border-black font-semibold transition-colors",
                  activeButton === "approve"
                    ? "bg-black text-white"
                    : "bg-white text-black"
                )}
                onClick={async () => {
                  setActiveButton("approve");
                  await handleAction("Approved");
                }}
                disabled={loading}
              >
                Approve
              </Button>
              <Button
                type="button"
                className={cn(
                  "border-2 border-black font-semibold transition-colors",
                  activeButton === "reject"
                    ? "bg-black text-white"
                    : "bg-white text-black"
                )}
                onClick={async () => {
                  setActiveButton("reject");
                  await handleAction("Rejected");
                }}
                disabled={loading}
              >
                Reject
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
      <Toaster />
    </>
  );
}
