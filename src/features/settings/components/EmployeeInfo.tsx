"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DatePicker } from "@/components/ui/datepicker";
import { CountryCodeInput } from "@/components/ui/countrycodeinput";
import { FileUpload } from "@/components/ui/fileupload";

export default function PersonalInfo() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    emergencyContact: "+1 (123) 456-7890",
    dob: "1990-01-01",
    gender: "Male",
    bloodGroup: "O+",
    id: "ID123456789",
    phone: {
      countryCode: "+1",
      number: "5551234567",
    },
  });
  const [avatar, setAvatar] = useState("https://example.com/avatar.jpg");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleRadioChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = () => setIsEditing(false);
  const handleCancel = () => setIsEditing(false);

  return (
    <div className="p-6 bg-gray-50">
      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200 rounded-t-lg">
        <div className="text-lg font-semibold">Employee Information</div>
      </div>
      <div className="border border-gray-300 rounded-lg p-4 space-y-6 bg-white">
        <div className="flex justify-between items-center mb-6">
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Name</span>
          {isEditing ? (
            <Input name="name" value={formData.name} onChange={handleInputChange} />
          ) : (
            <span className="text-md text-gray-800">{formData.name}</span>
          )}
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Email</span>
          {isEditing ? (
            <Input name="email" value={formData.email} onChange={handleInputChange} />
          ) : (
            <span className="text-md text-gray-800">{formData.email}</span>
          )}
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">DOB</span>
          {isEditing ? (
            <DatePicker
              value={formData.dob}
              onChange={(date) => handleInputChange({ target: { name: "dob", value: date } })}
            />
          ) : (
            <span className="text-md text-gray-800">{formData.dob}</span>
          )}
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Gender</span>
          {isEditing ? (
            <div className="space-x-4">
              {["Male", "Female", "Other"].map((gender) => (
                <label key={gender} className="inline-flex items-center">
                  <input
                    type="radio"
                    name="gender"
                    value={gender}
                    checked={formData.gender === gender}
                    onChange={handleRadioChange}
                    className="mr-2"
                  />
                  {gender}
                </label>
              ))}
            </div>
          ) : (
            <span className="text-md text-gray-800">{formData.gender}</span>
          )}
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Blood Group</span>
          {isEditing ? (
            <div className="space-x-4">
              {["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"].map((group) => (
                <label key={group} className="inline-flex items-center">
                  <input
                    type="radio"
                    name="bloodGroup"
                    value={group}
                    checked={formData.bloodGroup === group}
                    onChange={handleRadioChange}
                    className="mr-2"
                  />
                  {group}
                </label>
              ))}
            </div>
          ) : (
            <span className="text-md text-gray-800">{formData.bloodGroup}</span>
          )}
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Phone</span>
          {isEditing ? (
            <div className="flex space-x-2">
              <CountryCodeInput
                name="countryCode"
                value={formData.phone.countryCode}
                onChange={(e) =>
                  handleInputChange({
                    target: { name: "phone", value: { ...formData.phone, countryCode: e.target.value } },
                  })
                }
              />
              <Input
                name="number"
                value={formData.phone.number}
                onChange={(e) =>
                  handleInputChange({
                    target: { name: "phone", value: { ...formData.phone, number: e.target.value } },
                  })
                }
              />
            </div>
          ) : (
            <span className="text-md text-gray-800">
              {formData.phone.countryCode} {formData.phone.number}
            </span>
          )}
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
