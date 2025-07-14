"use client"

import { useState } from 'react';
import { createCheckOutRequest } from '../../server/actions/attendanceActions';
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const CheckOut = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleCheckOut = async () => {
    try {
      setIsLoading(true);
      const result = await createCheckOutRequest();
      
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
        description: "Failed to submit check-out request",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Check Out</h2>
      <Button 
        onClick={handleCheckOut} 
        disabled={isLoading}
      >
        {isLoading ? "Submitting..." : "Request Check Out"}
      </Button>
    </div>
  );
};

export default CheckOut; 