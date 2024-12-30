"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Settings() {
  const [activeButton, setActiveButton] = useState<string>("Profile");

  const handleButtonClick = (buttonName: string) => {
    setActiveButton(buttonName);
  };

  return (
    <>
      {/* Navbar */}
      <div className="relative flex items-center justify-between w-full h-16 px-4 bg-white border-b border-gray-200">
        {/* Logo */}
        <div className="text-4xl font-bold">Settings</div>

        {/* Hamburger Menu (Mobile View) */}
        <button
          onClick={() => setActiveButton("")}
          className="lg:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
          aria-label="Toggle Menu"
        >
          <svg
            className="w-6 h-6"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {activeButton === "" ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Navbar Items */}
        <div
          className={`absolute top-16 left-0 z-50 w-full bg-white shadow-md lg:static lg:flex lg:items-center lg:justify-end lg:shadow-none lg:top-0 lg:w-auto ${activeButton === "" ? "block" : "hidden"
            }`}
        >
          <div className="flex flex-col items-start p-4 space-y-2 lg:flex-row lg:space-y-0 lg:space-x-4 lg:p-0">
            {["Profile", "Company", "Security", "SMTP", "Notification"].map((btn) => (
              <Button
                key={btn}
                onClick={() => handleButtonClick(btn)}
                className={`${activeButton === btn ? "bg-black text-white" : "bg-white text-black"
                  }`}
              >
                {btn}
              </Button>
            ))}
          </div>
        </div>
      </div>
      <h1 className="text-2xl font-medium px-4">My Profile</h1>
      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200">
        {/* Personal Information */}
        <div className="text-md font-semibold">Personal Information</div>

        {/* Edit with Icon */}
        <Button className="bg-primary text-white flex items-center space-x-2">
          <span>Edit</span>
          <svg
            className="w-4 h-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 4v16m8-8H4"
            />
          </svg>
        </Button>
      </div>
      <div className="border border-gray-300 rounded-lg p-4">
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Name</span>
          <span className="text-md text-gray-800">John Doe</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Email</span>
          <span className="text-md text-gray-800">john.doe@example.com</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Emergency Contact</span>
          <span className="text-md text-gray-800">+1 (123) 456-7890</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Present Address</span>
          <span className="text-md text-gray-800">123 Main St, City, Country</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">DOB</span>
          <span className="text-md text-gray-800">January 1, 1990</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Blood Group</span>
          <span className="text-md text-gray-800">O+</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">ID</span>
          <span className="text-md text-gray-800">ID123456789</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Phone</span>
          <span className="text-md text-gray-800">+1 (555) 123-4567</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Permanent Address</span>
          <span className="text-md text-gray-800">456 Permanent Rd, City, Country</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Gender</span>
          <span className="text-md text-gray-800">Male</span>
        </div>
      </div>

      {/*  Employee Information */}
      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200">
        {/* Personal Information */}
        <div className="text-md font-semibold">Employee Information</div>

        {/* Edit with Icon */}
        <Button className="bg-primary text-white flex items-center space-x-2">
          <span>Edit</span>
          <svg
            className="w-4 h-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 4v16m8-8H4"
            />
          </svg>
        </Button>
      </div>
      <div className="border border-gray-300 rounded-lg p-4">
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Employee ID</span>
          <span className="text-md text-gray-800">John Doe</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Job Title</span>
          <span className="text-md text-gray-800">john.doe@example.com</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Date of Joining</span>
          <span className="text-md text-gray-800">+1 (123) 456-7890</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Salary</span>
          <span className="text-md text-gray-800">123 Main St, City, Country</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Department</span>
          <span className="text-md text-gray-800">January 1, 1990</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Employment Status</span>
          <span className="text-md text-gray-800">O+</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Reporting Manager</span>
          <span className="text-md text-gray-800">ID123456789</span>
        </div>
      </div>

      {/*  Payment Information */}
      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200">
        {/* Personal Information */}
        <div className="text-md font-semibold">Payment Information</div>

        {/* Edit with Icon */}
        <Button className="bg-primary text-white flex items-center space-x-2">
          <span>Edit</span>
          <svg
            className="w-4 h-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 4v16m8-8H4"
            />
          </svg>
        </Button>
      </div>
      <div className="border border-gray-300 rounded-lg p-4">
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Bank Name</span>
          <span className="text-md text-gray-800">John Doe</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Account No.</span>
          <span className="text-md text-gray-800">john.doe@example.com</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Branch</span>
          <span className="text-md text-gray-800">+1 (123) 456-7890</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">TIN</span>
          <span className="text-md text-gray-800">123 Main St, City, Country</span>
        </div>
      </div>
    </>
  );
}
