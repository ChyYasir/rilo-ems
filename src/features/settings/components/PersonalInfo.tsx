"use client";
import { useState, useEffect } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import { User } from "lucide-react";
import { toast } from 'sonner';
import { getUserInfo, updatePersonalInfo } from '../server/actions/personalActions';
import { useSession } from "next-auth/react";
import { SettingsCard } from "@/components/settings/settings-card";

interface UserInfo {
  _id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  department: string;
  position: string;
  joinDate: string;
  role: string;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
}

export default function PersonalInfo() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userInfo, setUserInfo] = useState<UserInfo>({
    _id: '',
    name: '',
    email: session?.user?.email || '',
    phone: '',
    address: '',
    department: '',
    position: '',
    joinDate: '',
    role: session?.user?.role || 'employee',
    emergencyContact: {
      name: '',
      relationship: '',
      phone: '',
    },
  });
  const [editedInfo, setEditedInfo] = useState<UserInfo>(userInfo);

  useEffect(() => {
    const loadUserInfo = async () => {
      try {
        const data = await getUserInfo();
        if (data) {
          const formattedData = {
            ...data,
            joinDate: data.joinDate ? new Date(data.joinDate).toISOString().split('T')[0] : '',
            email: session?.user?.email || data.email || '',
            role: session?.user?.role || data.role || 'employee',
          };
          setUserInfo(formattedData);
          setEditedInfo(formattedData);
        }
      } catch (error) {
        console.error('Load error:', error);
        toast.error('Failed to load user information');
      }
    };

    if (session?.user?.email) {
      loadUserInfo();
    }
  }, [session]);

  const handleSave = async () => {
    setIsLoading(true);
    try {
      const updatedUser = await updatePersonalInfo({
        ...editedInfo,
        joinDate: editedInfo.joinDate ? new Date(editedInfo.joinDate) : undefined,
      });

      if (updatedUser) {
        setUserInfo(prev => ({
          ...prev,
          ...updatedUser,
          joinDate: updatedUser.joinDate ? new Date(updatedUser.joinDate).toISOString().split('T')[0] : '',
        }));
      }
      setIsOpen(false);
      toast.success('Personal information updated successfully');
    } catch (error) {
      console.error('Update error:', error);
      toast.error('Failed to update personal information');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setEditedInfo(userInfo);
    setIsOpen(false);
  };

  return (
    <SettingsCard
      title="Personal Information"
      description="Manage your personal details and emergency contacts"
      icon={<User className="h-5 w-5" />}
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
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Edit Personal Information</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Name</label>
                  <Input
                    value={editedInfo.name}
                    onChange={(e) => setEditedInfo(prev => ({ ...prev, name: e.target.value }))}
                    required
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
                  <label className="text-sm font-medium">Phone</label>
                  <Input
                    value={editedInfo.phone}
                    onChange={(e) => setEditedInfo(prev => ({ ...prev, phone: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Address</label>
                  <Input
                    value={editedInfo.address}
                    onChange={(e) => setEditedInfo(prev => ({ ...prev, address: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Department</label>
                  <Input
                    value={editedInfo.department}
                    onChange={(e) => setEditedInfo(prev => ({ ...prev, department: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Position</label>
                  <Input
                    value={editedInfo.position}
                    onChange={(e) => setEditedInfo(prev => ({ ...prev, position: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Join Date</label>
                  <Input
                    type="date"
                    value={editedInfo.joinDate}
                    onChange={(e) => setEditedInfo(prev => ({ ...prev, joinDate: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium">Emergency Contact</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium">Name</label>
                    <Input
                      value={editedInfo.emergencyContact.name}
                      onChange={(e) => setEditedInfo(prev => ({
                        ...prev,
                        emergencyContact: { ...prev.emergencyContact, name: e.target.value }
                      }))}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Relationship</label>
                    <Input
                      value={editedInfo.emergencyContact.relationship}
                      onChange={(e) => setEditedInfo(prev => ({
                        ...prev,
                        emergencyContact: { ...prev.emergencyContact, relationship: e.target.value }
                      }))}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Phone</label>
                    <Input
                      value={editedInfo.emergencyContact.phone}
                      onChange={(e) => setEditedInfo(prev => ({
                        ...prev,
                        emergencyContact: { ...prev.emergencyContact, phone: e.target.value }
                      }))}
                    />
                  </div>
                </div>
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
        {Object.entries(userInfo).map(([key, value]) => {
          if (key === '_id' || key === 'role') return null;
          if (key === 'emergencyContact' && typeof value === 'object' && value !== null) {
            return (
              <div key={key} className="space-y-4">
                <h3 className="font-medium text-gray-500">Emergency Contact</h3>
                <div className="grid gap-4">
                  {Object.entries(value as Record<string, string>).map(([contactKey, contactValue]) => (
                    <div key={contactKey} className="flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-500">
                        {contactKey.charAt(0).toUpperCase() + contactKey.slice(1)}
                      </label>
                      <div className="p-2 bg-gray-50 rounded-md text-gray-900 w-2/3">
                        {String(contactValue) || 'Not set'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          }
          return (
            <div key={key} className="flex justify-between items-center">
              <label className="text-sm font-medium text-gray-500">
                {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
              </label>
              <div className="p-2 bg-gray-50 rounded-md text-gray-900 w-2/3">
                {String(value) || 'Not set'}
              </div>
            </div>
          );
        })}
      </div>
    </SettingsCard>
  );
}