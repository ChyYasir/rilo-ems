"use client"

import { useState } from 'react';
import { createCheckInRequest } from '../../server/actions/attendanceActions';
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const CheckIn = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleCheckIn = async () => {
    try {
      setIsLoading(true);
      const result = await createCheckInRequest();
      
      if (result.success) {
        toast({
          title: "Success",
          description: result.message,
        });
      } else {
        toast({
          title: "Error",
          description: result.error,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit check-in request",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Check In</h2>
      <Button 
        onClick={handleCheckIn} 
        disabled={isLoading}
      >
        {isLoading ? "Submitting..." : "Request Check In"}
      </Button>
    </div>
  );
};

export default CheckIn; 