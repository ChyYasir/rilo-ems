"use client";

import React from "react";
import Select from "react-select";

const countryOptions = [
  { value: "+1", label: "🇺🇸 +1 (USA)" },
  { value: "+44", label: "🇬🇧 +44 (UK)" },
  { value: "+91", label: "🇮🇳 +91 (India)" },
  // Add more countries as needed
];

export function CountryCodeInput() {
  const handleChange = (selectedOption: any) => {
    console.log("Selected country code:", selectedOption);
  };

  return (
    <div className="flex flex-col">
      <label htmlFor="country-code" className="text-sm font-medium text-gray-700">
        Select Country Code
      </label>
      <Select
        options={countryOptions}
        onChange={handleChange}
        className="mt-1"
        id="country-code"
      />
    </div>
  );
}
