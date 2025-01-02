"use client";
import * as React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format, differenceInDays } from "date-fns";
import { Textarea } from "@/components/ui/textarea";
import { CalendarIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { createLeave } from "../server/actions/createLeave";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Toast } from "@/components/ui/toast";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

interface CreateLeaveProps {
  reportingManagerId: string;
  department: string;
}

export default function CreateLeave({
  reportingManagerId,
  department,
}: CreateLeaveProps) {
  const router = useRouter();
  const { toast } = useToast();
  const { data: session } = useSession();
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = React.useState({
    durationType: "Full Day",
    leaveType: "Paid",
    startDate: undefined as Date | undefined,
    endDate: undefined as Date | undefined,
    duration: 0,
    reason: "",
    submittedTo: reportingManagerId,
    requestedOn: new Date(),
  });

  React.useEffect(() => {
    if (
      reportingManagerId === "default_manager" ||
      department === "default_department"
    ) {
      toast({
        description:
          "Warning: Using default values. Please update your profile.",
        variant: "default",
      });
    }
  }, [reportingManagerId, department, toast]);

  // Calculate duration in days based on the selected start and end dates
  React.useEffect(() => {
    if (formData.startDate && formData.endDate) {
      const durationInDays =
        differenceInDays(formData.endDate, formData.startDate) + 1;
      setFormData((prevData) => ({
        ...prevData,
        duration: durationInDays,
      }));
    }
  }, [formData.startDate, formData.endDate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!session?.user?.id) return;
      if (!formData.startDate || !formData.endDate) {
        toast({
          description: "Please select both start and end dates",
          variant: "destructive",
        });
        return;
      }

      const response = await createLeave({
        employeeId: session.user.id,
        leaveType: formData.leaveType,
        durationType: formData.durationType,
        startDate: formData.startDate,
        endDate: formData.endDate,
        duration: formData.duration,
        reason: formData.reason,
        submittedTo: reportingManagerId.toString(),
        department,
        requestMessage: formData.reason,
      });

      if (response.success) {
        toast({
          description: "Leave request created successfully",
          variant: "success",
        });
        router.push("/dashboard/leave/approve");
        router.refresh();
      } else {
        setError(response.error || "Failed to create leave request");
        toast({
          description: response.error || "Failed to create leave request",
          variant: "destructive",
        });
      }
    } catch (error) {
      setError("Failed to create leave request");
      toast({
        description: "Failed to create leave request",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="w-full max-w-[809px] p-6 mx-auto">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Leave Request</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Duration Type */}
          <div className="space-y-4 mb-4">
            <label className="block text-sm font-semibold mb-2">
              Select Duration Type
            </label>
            <Select
              value={formData.durationType}
              onValueChange={(value) =>
                setFormData({ ...formData, durationType: value })
              }
            >
              <SelectTrigger className="w-full">
                {formData.durationType}
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Half Day">Half Day</SelectItem>
                <SelectItem value="Full Day">Full Day</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Leave Type */}
          <div className="space-y-4 mb-4">
            <label className="block text-sm font-semibold mb-2">
              Select Leave Type
            </label>
            <Select
              value={formData.leaveType}
              onValueChange={(value) =>
                setFormData({ ...formData, leaveType: value })
              }
            >
              <SelectTrigger className="w-full">
                {formData.leaveType}
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Paid">Paid Leave</SelectItem>
                <SelectItem value="Sick">Sick Leave</SelectItem>
                <SelectItem value="Unpaid">Unpaid Leave</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Date Pickers */}
          <div className="flex flex-col sm:flex-row sm:space-x-4 items-center space-y-4 sm:space-y-0 mb-4">
            <div className="flex-1 space-y-4">
              <label className="block text-sm font-semibold mb-2">
                Starting Date
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left flex items-center space-x-2"
                  >
                    <CalendarIcon className="h-4 w-4" />
                    <span>
                      {formData.startDate
                        ? format(formData.startDate, "PPP") // Format date nicely
                        : "Select Starting Date"}
                    </span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="start">
                  <Calendar
                    mode="single"
                    selected={formData.startDate}
                    onSelect={(date: Date | undefined) =>
                      setFormData({ ...formData, startDate: date })
                    }
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="flex-1 space-y-4">
              <label className="block text-sm font-semibold mb-2">
                Ending Date
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left flex items-center space-x-2"
                  >
                    <CalendarIcon className="h-4 w-4" />
                    <span>
                      {formData.endDate
                        ? format(formData.endDate, "PPP")
                        : "Select Ending Date"}
                    </span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="start">
                  <Calendar
                    mode="single"
                    selected={formData.endDate}
                    onSelect={(date: Date | undefined) =>
                      setFormData({ ...formData, endDate: date })
                    }
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Duration */}
          <div className="space-y-4 mb-4">
            <label className="block text-sm font-semibold mb-2">Duration</label>
            <Input
              type="text"
              value={formData.duration} // Show the duration in days
              readOnly
              className="w-1/2" // Make duration field half the width of the other fields
            />
          </div>

          {/* Submitted To and Requested On */}
          <div className="flex space-x-4 space-y-4 sm:space-y-0 mb-4">
            <div className="flex-1 space-y-4">
              <label className="block text-sm font-semibold mb-2">
                Submitted To
              </label>
              <Input
                type="text"
                value={formData.submittedTo}
                readOnly
                className="w-full"
              />
            </div>

            <div className="flex-1 space-y-4">
              <label className="block text-sm font-semibold mb-2">
                Requested On
              </label>
              <Input
                type="text"
                value={format(formData.requestedOn, "PPP")} // Display current date in formatted style
                readOnly
                className="w-full"
              />
            </div>
          </div>

          {/* Reason for Leave */}
          <div className="space-y-4 mb-4">
            <label className="block text-sm font-semibold mb-2">
              Reason for Leave
            </label>
            <Textarea
              placeholder="Write your reason here..."
              value={formData.reason}
              onChange={(e) =>
                setFormData({ ...formData, reason: e.target.value })
              }
              className="resize-none h-40 w-full bg-gray-300" // Stronger grey background for the text area
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-6">
            <Button
              variant="outline"
              onClick={() =>
                setFormData({
                  durationType: "Full Day",
                  leaveType: "Paid",
                  startDate: undefined,
                  endDate: undefined,
                  duration: 0,
                  reason: "",
                  submittedTo: reportingManagerId,
                  requestedOn: new Date(),
                })
              }
            >
              Cancel
            </Button>
            <Button type="submit" className="w-32">
              Send
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
