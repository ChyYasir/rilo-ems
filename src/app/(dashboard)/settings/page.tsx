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
      {/* Navbar */}
    </>
  );
}
