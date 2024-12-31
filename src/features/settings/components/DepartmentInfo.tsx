"use client";

import React, { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import EditIcon from '@mui/icons-material/Edit';

export default function DepartmentInfo() {
  const [departments, setDepartments] = useState([
    { name: "Design", id: 23, teams: 2, employees: 2 },
    { name: "Marketing", id: 24, teams: 3, employees: 10 },
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [newDepartment, setNewDepartment] = useState({
    name: "",
    id: "",
    teams: "",
    employees: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewDepartment({ ...newDepartment, [name]: value });
  };

  const handleAddRow = () => {
    setIsAdding(true);
  };

  const handleSave = () => {
    setDepartments([...departments, newDepartment]);
    setIsAdding(false);
    setNewDepartment({ name: "", id: "", teams: "", employees: "" });
  };

  const handleCancel = () => {
    setIsAdding(false);
    setNewDepartment({ name: "", id: "", teams: "", employees: "" });
  };

  return (
    <>
      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200">
        {/* Department Information */}
        <div className="text-lg font-semibold">Department</div>
      </div>

      {/* Total Departments and Add Button */}
      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200">
        <div className="text-sm font-semibold">Total Departments: {departments.length}</div>
        <Button className="bg-primary text-white flex items-center space-x-2" onClick={handleAddRow}>
          <span>Add</span>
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

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px] font-bold px-4">Name</TableHead>
            <TableHead className="font-bold">ID</TableHead>
            <TableHead className="font-bold">No.of Teams</TableHead>
            <TableHead className="font-bold">No.of Employees</TableHead>
            <TableHead className="font-bold">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {departments.map((department, index) => (
            <TableRow key={index}>
              <TableCell className="font-medium px-4">{department.name}</TableCell>
              <TableCell>{department.id}</TableCell>
              <TableCell>{department.teams}</TableCell>
              <TableCell className="text-right">{department.employees}</TableCell>
              <TableCell className="text-right"><EditIcon /></TableCell>
            </TableRow>
          ))}
          {isAdding && (
            <TableRow>
              <TableCell className="font-medium px-4">
                <Input
                  name="name"
                  value={newDepartment.name}
                  onChange={handleInputChange}
                  placeholder="Name"
                />
              </TableCell>
              <TableCell>
                <Input
                  name="id"
                  value={newDepartment.id}
                  onChange={handleInputChange}
                  placeholder="ID"
                />
              </TableCell>
              <TableCell>
                <Input
                  name="teams"
                  value={newDepartment.teams}
                  onChange={handleInputChange}
                  placeholder="No.of Teams"
                />
              </TableCell>
              <TableCell className="text-right">
                <Input
                  name="employees"
                  value={newDepartment.employees}
                  onChange={handleInputChange}
                  placeholder="No.of Employees"
                />
              </TableCell>
              <TableCell className="text-right">
                <div className="flex space-x-2">
                  <Button className="bg-primary text-white" onClick={handleSave}>Save</Button>
                  <Button className="bg-gray-300 text-gray-700" onClick={handleCancel}>Cancel</Button>
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </>
  );
}