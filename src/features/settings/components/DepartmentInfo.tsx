"use client";

import React, { useState, useEffect } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import { toast } from 'sonner';
import { getDepartments, addDepartment, updateDepartment, deleteDepartment, Department } from '../server/actions/departmentActions';

export default function DepartmentInfo() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);
  const [editedDepartment, setEditedDepartment] = useState<Department | null>(null);
  const [newDepartment, setNewDepartment] = useState({
    name: "",
    departmentId: "",
    employees: ""
  });

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = async () => {
    try {
      const data = await getDepartments();
      setDepartments(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load departments");
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewDepartment({ ...newDepartment, [name]: value });
  };

  const handleEditInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (editedDepartment) {
      setEditedDepartment({
        ...editedDepartment,
        [name]: name === 'departmentId' || name === 'name'
          ? value
          : parseInt(value) || 0
      });
    }
  };

  const handleAddRow = () => {
    setIsAdding(true);
  };

  const handleEdit = (department: Department) => {
    setEditedDepartment(department);
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      if (!newDepartment.name || !newDepartment.departmentId) {
        toast.error("Name and Department ID are required");
        return;
      }

      const departmentData = {
        name: newDepartment.name,
        departmentId: newDepartment.departmentId,
        employees: parseInt(newDepartment.employees) || 0
      };

      await addDepartment(departmentData);
      await loadDepartments();
      setIsAdding(false);
      setNewDepartment({ name: "", departmentId: "", employees: "" });
      toast.success("Department added successfully");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to add department");
    }
  };

  const handleUpdate = async () => {
    if (!editedDepartment) return;

    try {
      if (!editedDepartment.name) {
        toast.error("Name is required");
        return;
      }

      await updateDepartment(editedDepartment.departmentId, {
        name: editedDepartment.name,
        employees: editedDepartment.employees
      });
      await loadDepartments();
      setIsEditing(false);
      setEditedDepartment(null);
      toast.success("Department updated successfully");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update department");
    }
  };

  const handleDelete = async (department: Department) => {
    setSelectedDepartment(department);
    setIsDeleting(true);
  };

  const confirmDelete = async () => {
    if (!selectedDepartment) return;

    try {
      await deleteDepartment(selectedDepartment.departmentId);
      await loadDepartments();
      setIsDeleting(false);
      setSelectedDepartment(null);
      toast.success("Department deleted successfully");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to delete department");
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    setNewDepartment({ name: "", departmentId: "", employees: "" });
  };

  return (
    <>
      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200">
        <div className="text-lg font-semibold">Departments</div>
      </div>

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

      {departments.length === 0 && !isAdding ? (
        <div className="flex flex-col items-center justify-center p-8 text-center">
          <div className="text-gray-500 mb-4">No departments found</div>
          <Button onClick={handleAddRow}>Add Department</Button>
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px] font-bold px-4">Name</TableHead>
              <TableHead className="font-bold">Department ID</TableHead>
              <TableHead className="font-bold">No.of Employees</TableHead>
              <TableHead className="font-bold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {departments.map((department) => (
              <TableRow key={department.id}>
                <TableCell className="font-medium px-4">{department.name}</TableCell>
                <TableCell>{department.departmentId}</TableCell>
                <TableCell>{department.employees}</TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(department)}
                    >
                      <PencilIcon className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(department)}
                    >
                      <TrashIcon className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {/* Add Modal */}
      <Dialog open={isAdding} onOpenChange={setIsAdding}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Department</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div>
              <label className="text-sm font-medium">Name</label>
              <Input
                name="name"
                value={newDepartment.name}
                onChange={handleInputChange}
                placeholder="Department Name"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Department ID</label>
              <Input
                name="departmentId"
                value={newDepartment.departmentId}
                onChange={handleInputChange}
                placeholder="e.g., D001"
              />
            </div>
            <div>
              <label className="text-sm font-medium">No.of Employees</label>
              <Input
                name="employees"
                type="number"
                value={newDepartment.employees}
                onChange={handleInputChange}
                placeholder="Number of Employees"
              />
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <Button onClick={handleSave}>Add Department</Button>
            <Button variant="outline" onClick={handleCancel}>Cancel</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Department</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div>
              <label className="text-sm font-medium">Name</label>
              <Input
                name="name"
                value={editedDepartment?.name || ""}
                onChange={handleEditInputChange}
              />
            </div>
            <div>
              <label className="text-sm font-medium">No.of Employees</label>
              <Input
                name="employees"
                type="number"
                value={editedDepartment?.employees || ""}
                onChange={handleEditInputChange}
              />
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <Button onClick={handleUpdate}>Save Changes</Button>
            <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={isDeleting} onOpenChange={setIsDeleting}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Department</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p>Are you sure you want to delete this department?</p>
            <p className="font-medium">{selectedDepartment?.name}</p>
          </div>
          <div className="flex justify-end space-x-2">
            <Button onClick={confirmDelete} variant="destructive">Delete</Button>
            <Button onClick={() => setIsDeleting(false)} variant="outline">Cancel</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}