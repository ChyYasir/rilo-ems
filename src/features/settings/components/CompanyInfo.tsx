"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { PencilSquareIcon, BuildingOffice2Icon } from "@heroicons/react/24/outline";
import { toast } from 'sonner';
import { getCompanyInfo, updateCompanyInfo } from '../server/actions/companyActions';
import { SettingsCard } from "@/components/settings/settings-card";

interface CompanyInfo {
  name: string;
  email: string;
  faxNo: string;
  bin: string;
  tin: string;
}

export default function CompanyInfo() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>({
    name: "RILO IT&SOFTWARE LTD",
    email: "it@rilogroup.com",
    faxNo: "",
    bin: "",
    tin: "",
  });
  const [editedInfo, setEditedInfo] = useState<CompanyInfo>(companyInfo);

  useEffect(() => {
    const loadCompanyInfo = async () => {
      try {
        const data = await getCompanyInfo();
        if (data) {
          setCompanyInfo(data);
          setEditedInfo(data);
        }
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Failed to load company information");
      }
    };

    loadCompanyInfo();
  }, []);

  const handleSave = async () => {
    setIsLoading(true);
    try {
      const updatedInfo = await updateCompanyInfo({
        faxNo: editedInfo.faxNo,
        bin: editedInfo.bin,
        tin: editedInfo.tin,
      });
      if (updatedInfo) {
        setCompanyInfo(updatedInfo);
        setIsOpen(false);
        toast.success("Company information updated successfully");
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update company information");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setEditedInfo(companyInfo);
    setIsOpen(false);
  };

  return (
    <SettingsCard
      title="Company Information"
      description="Manage your company details and information"
      icon={<BuildingOffice2Icon className="h-5 w-5" />}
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
              <DialogTitle>Edit Company Information</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div>
                <label className="text-sm font-medium">Company Name</label>
                <Input
                  value={editedInfo.name}
                  disabled
                  className="bg-gray-100"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <Input
                  value={editedInfo.email}
                  disabled
                  className="bg-gray-100"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Fax Number</label>
                <Input
                  value={editedInfo.faxNo}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setEditedInfo(prev => ({ ...prev, faxNo: e.target.value }))}
                  placeholder="Enter fax number"
                />
              </div>
              <div>
                <label className="text-sm font-medium">BIN</label>
                <Input
                  value={editedInfo.bin}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setEditedInfo(prev => ({ ...prev, bin: e.target.value }))}
                  placeholder="Enter BIN"
                />
              </div>
              <div>
                <label className="text-sm font-medium">TIN</label>
                <Input
                  value={editedInfo.tin}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setEditedInfo(prev => ({ ...prev, tin: e.target.value }))}
                  placeholder="Enter TIN"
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
        {Object.entries(companyInfo).map(([key, value]) => (
          <div key={key} className="flex justify-between items-center">
            <label className="text-sm font-medium text-gray-500">
              {key === 'bin' || key === 'tin'
                ? key.toUpperCase()
                : key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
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