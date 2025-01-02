"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AddEmployeeForm } from "./add-employee-form";
import { Employee } from "../types/employee";
import { FormData as EmployeeFormData } from "./add-employee-form";
import { addEmployee } from "../server/actions/addEmployee";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";

interface AddEmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (employee: Employee) => void;
}

export function AddEmployeeModal({
  isOpen,
  onClose,
  onAdd,
}: AddEmployeeModalProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [password, setPassword] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (data: EmployeeFormData) => {
    try {
      const result = await addEmployee(data);
      if (result.success && result.data && result.password) {
        onAdd(result.data);
        setPassword(result.password);
        setIsSubmitted(true);
      }
    } catch (error) {
      console.error("Failed to add employee:", error);
    }
  };

  const copyPassword = async () => {
    if (password) {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setPassword(null);
    setCopied(false);
    onClose();
  };

  if (isSubmitted && password) {
    return (
      <Dialog open={true} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-xl text-green-600">
              Employee Added Successfully!
            </DialogTitle>
          </DialogHeader>
          <div className="bg-green-50 p-6 rounded-lg space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Generated Password:</h3>
              <div className="bg-white p-4 rounded-md border border-green-200 flex justify-between items-center">
                <code className="text-lg font-mono">{password}</code>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={copyPassword}
                  className="ml-4"
                >
                  {copied ? (
                    <span className="text-green-600 flex items-center gap-2">
                      <Check className="h-4 w-4" />
                      Copied!
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Copy className="h-4 w-4" />
                      Copy
                    </span>
                  )}
                </Button>
              </div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-md border border-yellow-200">
              <p className="text-sm text-yellow-800">
                <strong>Important:</strong> Please save this password and share
                it with the employee. They will need it to log in to their
                account.
              </p>
            </div>
            <div className="flex justify-end">
              <Button onClick={handleClose}>Close</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-[500px] w-[95vw] max-h-[80vh] p-0">
        <DialogHeader className="px-4 py-2 border-b bg-white sticky top-0 z-10">
          <DialogTitle>Add Employee</DialogTitle>
        </DialogHeader>
        <div className="overflow-y-auto px-4 py-4">
          <AddEmployeeForm onSubmit={handleSubmit} onCancel={handleClose} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
