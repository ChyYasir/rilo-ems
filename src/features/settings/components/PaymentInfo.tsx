"use client";

import { useEffect, useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { PencilSquareIcon, BanknotesIcon } from "@heroicons/react/24/outline";
import { toast } from 'sonner';
import { getPaymentInfo, updatePaymentInfo } from '../server/actions/paymentActions';
import { SettingsCard } from "@/components/settings/settings-card";

interface PaymentInfo {
  bankName: string;
  accountNo: string;
  branch: string;
  tin: string;
}

export default function PaymentInfo() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
    bankName: '',
    accountNo: '',
    branch: '',
    tin: '',
  });
  const [editedInfo, setEditedInfo] = useState<PaymentInfo>(paymentInfo);

  useEffect(() => {
    const loadPaymentInfo = async () => {
      try {
        const data = await getPaymentInfo();
        if (data) {
          setPaymentInfo(data);
          setEditedInfo(data);
        }
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Failed to load payment information");
      }
    };

    loadPaymentInfo();
  }, []);

  const handleSave = async () => {
    setIsLoading(true);
    try {
      const updatedInfo = await updatePaymentInfo(editedInfo);
      if (updatedInfo) {
        setPaymentInfo(updatedInfo);
        setIsOpen(false);
        toast.success("Payment information updated successfully");
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update payment information");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setEditedInfo(paymentInfo);
    setIsOpen(false);
  };

  return (
    <SettingsCard
      title="Payment Information"
      description="Manage your payment and banking details"
      icon={<BanknotesIcon className="h-5 w-5" />}
      headerAction={
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button
              variant="default"
              size="sm"
              className="flex items-center gap-2 text-xs"
            >
              <PencilSquareIcon className="h-4 w-4" />
              Edit
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Payment Information</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <label className="text-sm font-medium">Bank Name</label>
                <Input
                  value={editedInfo.bankName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setEditedInfo(prev => ({ ...prev, bankName: e.target.value }))}
                  placeholder="Enter bank name"
                  required
                />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Account Number</label>
                <Input
                  value={editedInfo.accountNo}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setEditedInfo(prev => ({ ...prev, accountNo: e.target.value }))}
                  placeholder="Enter account number"
                  required
                />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Branch</label>
                <Input
                  value={editedInfo.branch}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setEditedInfo(prev => ({ ...prev, branch: e.target.value }))}
                  placeholder="Enter branch name"
                  required
                />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">TIN</label>
                <Input
                  value={editedInfo.tin}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setEditedInfo(prev => ({ ...prev, tin: e.target.value }))}
                  placeholder="Enter TIN"
                  required
                />
              </div>
            </div>
            <div className="flex justify-end gap-4">
              <Button onClick={handleSave} disabled={isLoading}>
                {isLoading ? 'Saving...' : 'Save Changes'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
              >
                Cancel
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      }
    >
      <div className="grid gap-6">
        {Object.entries(paymentInfo).map(([key, value]) => (
          <div key={key} className="flex justify-between items-center">
            <label className="text-sm font-medium text-gray-500">
              {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
            </label>
            <div className="p-2 bg-gray-50 rounded-md text-gray-900 w-2/3">
              {value || 'Not set'}
            </div>
          </div>
        ))}
      </div>
    </SettingsCard>
  );
}