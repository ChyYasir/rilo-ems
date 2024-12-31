"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import EditIcon from '@mui/icons-material/Edit';

export default function CompanyInfo() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    Name: "John Doe",
    Email: "john.doe@example.com",
    PostalCode: "+1 (123) 456-7890",
    FaxNo: "123 Main St, City, Country",
    BIN: "TR12345677899",
    TIN: "12345677899",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = () => {
    setIsEditing(false);
    // Here you can handle the save logic such as sending data to the server
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Optionally, you can reset the form data to initial values here
  };

  const formatLabel = (key) => {
    if (key === "BIN" || key === "TIN") {
      return key;
    }
    return key.replace(/([A-Z])/g, ' $1');
  };

  return (
    <>
      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200">
        {/* General Details */}
        <div className="text-lg font-semibold">General Details</div>

        {/* Edit with Icon */}
        <Button
          className="bg-primary text-white flex items-center space-x-2"
          onClick={() => setIsEditing(true)}
        >
          <span>Edit</span>
          <EditIcon />
        </Button>
      </div>
      <div className="border border-gray-300 rounded-lg p-4">
        {Object.entries(formData).map(([key, value]) => (
          <div className="flex justify-between mb-4" key={key}>
            <span className="text-md font-semibold text-gray-600">{formatLabel(key)}</span>
            {isEditing ? (
              <Input
                className="text-md text-gray-800"
                name={key}
                value={value}
                onChange={handleInputChange}
              />
            ) : (
              <span className="text-md text-gray-800">{value}</span>
            )}
          </div>
        ))}
        {isEditing && (
          <div className="flex justify-end space-x-4">
            <Button className="bg-primary text-white" onClick={handleSave}>Save</Button>
            <Button className="bg-gray-300 text-gray-700" onClick={handleCancel}>Cancel</Button>
          </div>
        )}
      </div>
    </>
  );
}