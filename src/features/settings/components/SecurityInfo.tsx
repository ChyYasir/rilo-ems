"use client";
import { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SecurityInfo() {
  // State variables for the input fields
  const [currentPassword, setCurrentPassword] = useState('••••••••'); // This value is read-only
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  return (
    <>
      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200">
        {/* Personal Information */}
        <div className="text-lg font-semibold">Security Information</div>
      </div>

      <div className="p-4">
        {/* Current Password */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
          <Input
            type="password"
            value={currentPassword}
            disabled
          />
        </div>

        {/* New Password */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
          <Input
            type="password"
            placeholder="Enter new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>

        {/* Confirm New Password */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
          <Input
            type="password"
            placeholder="Confirm new password"
            value={confirmNewPassword}
            onChange={(e) => setConfirmNewPassword(e.target.value)}
          />
        </div>

        {/* Save and Cancel Buttons */}
        <div className="flex space-x-4">
          <Button className="bg-primary text-white">Save</Button>
          <Button className="bg-gray-300 text-gray-700">Cancel</Button>
        </div>
      </div>
    </>
  );
}