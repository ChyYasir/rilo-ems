"use client";

import { useState } from "react";
import { UserGroupIcon } from "@heroicons/react/24/outline";
import { SettingsCard } from "@/components/settings/settings-card";

interface EmployeeInfo {
  name: string;
  email: string;
  emergencyContact: string;
  dob: string;
  gender: string;
  bloodGroup: string;
  id: string;
  phone: {
    countryCode: string;
    number: string;
  };
}

export default function EmployeeInfo() {
  const [formData] = useState<EmployeeInfo>({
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

  return (
    <SettingsCard
      title="Employee Information"
      description="View your employee details and personal information"
      icon={<UserGroupIcon className="h-5 w-5" />}
    >
      <div className="grid gap-6">
        {Object.entries(formData).map(([key, value]) => {
          if (key === 'phone') {
            return (
              <div key={key} className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-500">
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </label>
                <div className="p-2 bg-gray-50 rounded-md text-gray-900 w-2/3">
                  {`${value.countryCode} ${value.number}`}
                </div>
              </div>
            );
          }
          return (
            <div key={key} className="flex justify-between items-center">
              <label className="text-sm font-medium text-gray-500">
                {key === 'dob' ? 'Date of Birth' : key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
              </label>
              <div className="p-2 bg-gray-50 rounded-md text-gray-900 w-2/3">
                {value || 'Not set'}
              </div>
            </div>
          );
        })}
      </div>
    </SettingsCard>
  );
}
