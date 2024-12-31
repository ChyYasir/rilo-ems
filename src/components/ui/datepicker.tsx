"use client";

import React, { useState } from "react";
import ReactDatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export function DatePicker() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  return (
    <div className="flex flex-col">
      <label htmlFor="date-picker" className="text-sm font-medium text-gray-700">
        Select a Date
      </label>
      <ReactDatePicker
        selected={selectedDate}
        onChange={(date) => setSelectedDate(date)}
        dateFormat="yyyy/MM/dd"
        className="mt-1 block w-full border rounded p-2 text-sm shadow-sm focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
        id="date-picker"
      />
    </div>
  );
}
