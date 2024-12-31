"use client";

import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import EditIcon from '@mui/icons-material/Edit';

export default function PaymentInfo() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    bankName: 'John Doe',
    accountNo: 'john.doe@example.com',
    branch: '+1 (123) 456-7890',
    tin: '123 Main St, City, Country',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSave = () => {
    setIsEditing(false);
    // Here you can handle the save logic such as sending data to the server
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Optionally, you can reset the form data to initial values here
  };

  return (
    <div className="p-6 bg-gray-50">
      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200 rounded-t-lg">
        <div className="text-lg font-semibold">Payment Information</div>
        <Button
          className="bg-primary text-white flex items-center space-x-2"
          onClick={() => setIsEditing(true)}
        >
          <span>Edit</span>
          <EditIcon />
        </Button>
      </div>
      <div className="p-4 bg-white border border-gray-300 rounded-b-lg space-y-6">
        <div className="flex justify-between items-center mb-4">
          <label className="font-bold text-gray-600 w-1/4 text-left">Bank Name</label>
          {isEditing ? (
            <Input
              className="w-3/4"
              name="bankName"
              value={formData.bankName}
              onChange={handleInputChange}
            />
          ) : (
            <span className="w-3/4 text-right">{formData.bankName}</span>
          )}
        </div>
        <div className="flex justify-between items-center mb-4">
          <label className="font-bold text-gray-600 w-1/4 text-left">Account No.</label>
          {isEditing ? (
            <Input
              className="w-3/4"
              name="accountNo"
              value={formData.accountNo}
              onChange={handleInputChange}
            />
          ) : (
            <span className="w-3/4 text-right">{formData.accountNo}</span>
          )}
        </div>
        <div className="flex justify-between items-center mb-4">
          <label className="font-bold text-gray-600 w-1/4 text-left">Branch</label>
          {isEditing ? (
            <Input
              className="w-3/4"
              name="branch"
              value={formData.branch}
              onChange={handleInputChange}
            />
          ) : (
            <span className="w-3/4 text-right">{formData.branch}</span>
          )}
        </div>
        <div className="flex justify-between items-center mb-4">
          <label className="font-bold text-gray-600 w-1/4 text-left">TIN</label>
          {isEditing ? (
            <Input
              className="w-3/4"
              name="tin"
              value={formData.tin}
              onChange={handleInputChange}
            />
          ) : (
            <span className="w-3/4 text-right">{formData.tin}</span>
          )}
        </div>
        {isEditing && (
          <div className="flex justify-end space-x-4 mt-6">
            <Button className="bg-primary text-white" onClick={handleSave}>Save</Button>
            <Button className="bg-gray-300 text-gray-700" onClick={handleCancel}>Cancel</Button>
          </div>
        )}
      </div>
    </div>
  );
}