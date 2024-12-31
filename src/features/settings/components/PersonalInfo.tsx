"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/datepicker";
import { CountryCodeInput } from "@/components/ui/countrycodeinput";
import { FileUpload } from "@/components/ui/fileupload";
import EditIcon from '@mui/icons-material/Edit';

export default function PersonalInfo() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    Name: "John Doe",
    Email: "john.doe@example.com",
    EmergencyContact: "+1 (123) 456-7890",
    PresentAddress: "123 Suite, Road ABC, Area XYZ, PO 123, PS DEF, District, Country",
    PermanentAddress: "456 Suite, Road LMN, Area PQR, PO 456, PS GHI, District, Country",
    DOB: "1990-01-01",
    ID: "ID123456789",
    phone: {
      countryCode: "+1",
      number: "5551234567",
    },
    gender: "Male",
    bloodGroup: "O+"
  });
  const [avatar, setAvatar] = useState("https://example.com/avatar.jpg");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handlePhoneChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, phone: { ...formData.phone, [name]: value } });
  };

  const handleSave = () => setIsEditing(false);

  const handleCancel = () => setIsEditing(false);

  const handleRadioChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Helper function to format labels
  const formatLabel = (key) => {
    if (key === "ID" || key === "DOB") {
      return key;
    }
    return key.replace(/([A-Z])/g, ' $1').trim();
  };

  return (
    <div className="p-6 bg-gray-50">
      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200 rounded-t-lg">
        <div className="text-lg font-semibold">Personal Information</div>
        <Button
          className="bg-primary text-white flex items-center space-x-2"
          onClick={() => setIsEditing(true)}
        >
          <span>Edit</span>
          <EditIcon />
        </Button>
      </div>
      <div className="p-4 bg-white border border-gray-300 rounded-b-lg space-y-6">
        <div className="flex justify-between items-center mb-6">
          <span className="text-md font-semibold text-gray-600">Profile Image</span>
          {isEditing ? (
            <FileUpload
              value={avatar}
              onChange={(file) => setAvatar(URL.createObjectURL(file))}
            />
          ) : (
            <img className="w-16 h-16 rounded-full" src={avatar} alt="Avatar" />
          )}
        </div>
        {Object.entries(formData).map(([key, value]) => (
          key !== "phone" &&
          key !== "gender" &&
          key !== "bloodGroup" &&
          (key === "DOB" ? (
            <div className="flex justify-between items-center mb-4" key={key}>
              <label className="font-bold text-gray-600 w-1/4 text-left">
                {formatLabel(key)}
              </label>
              {isEditing ? (
                <DatePicker
                  className="w-3/4"
                  value={value}
                  onChange={(date) =>
                    setFormData({ ...formData, DOB: date })
                  }
                />
              ) : (
                <span className="w-3/4 text-right">{value}</span>
              )}
            </div>
          ) : (
            <div className="flex justify-between items-center mb-4" key={key}>
              <label className="font-bold text-gray-600 w-1/4 text-left">
                {formatLabel(key)}
              </label>
              {isEditing ? (
                <Input
                  className="w-3/4"
                  name={key}
                  value={value}
                  onChange={handleInputChange}
                  disabled={key === "ID"}
                />
              ) : (
                <span className="w-3/4 text-right">{value}</span>
              )}
            </div>
          ))
        ))}
        <div className="flex justify-between items-center mb-4">
          <label className="font-bold text-gray-600 w-1/4 text-left">Phone</label>
          {isEditing ? (
            <div className="w-3/4 flex space-x-2 justify-end">
              <CountryCodeInput
                className="w-1/4"
                name="countryCode"
                value={formData.phone.countryCode}
                onChange={handlePhoneChange}
              />
              <Input
                className="w-3/4"
                name="number"
                value={formData.phone.number}
                onChange={handlePhoneChange}
              />
            </div>
          ) : (
            <span className="w-3/4 text-right">
              {formData.phone.countryCode} {formData.phone.number}
            </span>
          )}
        </div>
        <div className="flex justify-between items-center mb-4">
          <label className="font-bold text-gray-600 w-1/4 text-left">Gender</label>
          <div className="w-3/4 flex justify-end space-x-4">
            {["Male", "Female", "Other"].map((option) => (
              <label key={option} className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="gender"
                  value={option}
                  checked={formData.gender === option}
                  onChange={handleRadioChange}
                  disabled={!isEditing}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="flex justify-between items-center mb-4">
          <label className="font-bold text-gray-600 w-1/4 text-left">Blood Group</label>
          <div className="w-3/4 flex justify-end space-x-4">
            {["O+", "A+", "B+", "AB+", "O-", "A-", "B-", "AB-"].map((group) => (
              <label key={group} className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="bloodGroup"
                  value={group}
                  checked={formData.bloodGroup === group}
                  onChange={handleRadioChange}
                  disabled={!isEditing}
                />
                <span>{group}</span>
              </label>
            ))}
          </div>
        </div>
        {isEditing && (
          <div className="flex justify-end space-x-4 mt-6">
            <Button className="bg-primary text-white" onClick={handleSave}>
              Save
            </Button>
            <Button className="bg-gray-300 text-gray-700" onClick={handleCancel}>
              Cancel
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}