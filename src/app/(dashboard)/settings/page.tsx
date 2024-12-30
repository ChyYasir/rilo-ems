"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";  // Import Link for routing

export default function Settings() {
  const [activeButton, setActiveButton] = useState<string>("Profile");

  const handleButtonClick = (buttonName: string) => {
    setActiveButton(buttonName);
  };

  return (
    <>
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
              <Link href={`/settings/${btn.toLowerCase()}`} key={btn}>
                <Button
                  onClick={() => handleButtonClick(btn)}
                  className={`${activeButton === btn ? "bg-black text-white" : "bg-white text-black"
                    }`}
                >
                  {btn}
                </Button>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <h1 className="text-2xl font-medium px-4">My Profile</h1>

      {/* Navbar */}
    </>
  );
}
