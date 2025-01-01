"use client";
import { useState, useEffect } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from 'sonner';
import { getUserInfo, updatePersonalInfo } from '../server/actions/personalActions';
import { useSession } from "next-auth/react";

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

  useEffect(() => {
    const loadUserInfo = async () => {
      try {
        const data = await getUserInfo();
        if (data) {
          setUserInfo({
            ...data,
            joinDate: data.joinDate ? new Date(data.joinDate).toISOString().split('T')[0] : '',
            email: session?.user?.email || data.email || '',
            role: session?.user?.role || data.role || 'employee',
          });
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const updatedUser = await updatePersonalInfo({
        ...userInfo,
        joinDate: userInfo.joinDate ? new Date(userInfo.joinDate) : undefined,
      });

      if (updatedUser) {
        setUserInfo(prev => ({
          ...prev,
          ...updatedUser,
          joinDate: updatedUser.joinDate ? new Date(updatedUser.joinDate).toISOString().split('T')[0] : '',
        }));
      }
      toast.success('Personal information updated successfully');
    } catch (error) {
      console.error('Update error:', error);
      toast.error('Failed to update personal information');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200">
        <div className="text-lg font-semibold">Personal Information</div>
      </div>

      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
          <Input
            value={userInfo.name}
            onChange={(e) => setUserInfo(prev => ({ ...prev, name: e.target.value }))}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <Input
            value={userInfo.email}
            disabled
            className="bg-gray-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
          <Input
            value={userInfo.phone}
            onChange={(e) => setUserInfo(prev => ({ ...prev, phone: e.target.value }))}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
          <Input
            value={userInfo.address}
            onChange={(e) => setUserInfo(prev => ({ ...prev, address: e.target.value }))}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
          <Input
            value={userInfo.department}
            onChange={(e) => setUserInfo(prev => ({ ...prev, department: e.target.value }))}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Position</label>
          <Input
            value={userInfo.position}
            onChange={(e) => setUserInfo(prev => ({ ...prev, position: e.target.value }))}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Join Date</label>
          <Input
            type="date"
            value={userInfo.joinDate}
            onChange={(e) => setUserInfo(prev => ({ ...prev, joinDate: e.target.value }))}
          />
        </div>

        <div className="col-span-2">
          <h3 className="font-medium mb-4">Emergency Contact</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <Input
                value={userInfo.emergencyContact.name}
                onChange={(e) => setUserInfo(prev => ({
                  ...prev,
                  emergencyContact: { ...prev.emergencyContact, name: e.target.value }
                }))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Relationship</label>
              <Input
                value={userInfo.emergencyContact.relationship}
                onChange={(e) => setUserInfo(prev => ({
                  ...prev,
                  emergencyContact: { ...prev.emergencyContact, relationship: e.target.value }
                }))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
              <Input
                value={userInfo.emergencyContact.phone}
                onChange={(e) => setUserInfo(prev => ({
                  ...prev,
                  emergencyContact: { ...prev.emergencyContact, phone: e.target.value }
                }))}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 flex space-x-4">
        <Button
          type="submit"
          className="bg-primary text-white"
          disabled={isLoading}
        >
          {isLoading ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </form>
  );
}