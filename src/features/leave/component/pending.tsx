"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function Pending() {
  const [leaveType, setLeaveType] = useState<string>("");
  const [activeButton, setActiveButton] = useState<string | null>(null);

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardContent className="p-6">
        <form className="space-y-6">
          {/* Message Section */}
          <div className="space-y-2">
            <Label htmlFor="message" className="font-semibold">
              Message
            </Label>
            <Textarea
              id="message"
              placeholder="Enter your message"
              className="min-h-[100px] resize-none"
            />
          </div>

          {/* Leave Type Section */}
          <div className="space-y-4">
            <Label className="font-semibold">Leave Type</Label>
            <RadioGroup
              value={leaveType}
              onValueChange={setLeaveType}
              className="flex flex-col space-y-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="paid" id="paid" />
                <Label htmlFor="paid" className="font-normal">
                  Paid Leave
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="sick" id="sick" />
                <Label htmlFor="sick" className="font-normal">
                  Sick Leave
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="non-paid" id="non-paid" />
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
            />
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
              onClick={() => setActiveButton("back")}
            >
              Back
            </Button>
            <Button
              className={cn(
                "border-2 border-black font-semibold transition-colors",
                activeButton === "approve"
                  ? "bg-black text-white"
                  : "bg-white text-black"
              )}
              onClick={() => setActiveButton("approve")}
            >
              Approve
            </Button>
            <Button
              className={cn(
                "border-2 border-black font-semibold transition-colors",
                activeButton === "reject"
                  ? "bg-black text-white"
                  : "bg-white text-black"
              )}
              onClick={() => setActiveButton("reject")}
            >
              Reject
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
