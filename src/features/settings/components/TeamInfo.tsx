"use client";

import React, { useState, useEffect } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import { toast } from 'sonner';
import { getTeams, addTeam, updateTeam, deleteTeam, Team } from '../server/actions/teamActions';

export default function TeamInfo() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [editedTeam, setEditedTeam] = useState<Team | null>(null);
  const [newTeam, setNewTeam] = useState({
    name: "",
    teamId: "",
    departmentId: "",
    employees: ""
  });

  useEffect(() => {
    loadTeams();
  }, []);

  const loadTeams = async () => {
    try {
      const data = await getTeams();
      setTeams(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load teams");
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewTeam({ ...newTeam, [name]: value });
  };

  const handleEditInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (editedTeam) {
      setEditedTeam({
        ...editedTeam,
        [name]: name === 'teamId' || name === 'name' || name === 'departmentId'
          ? value
          : parseInt(value) || 0
      });
    }
  };

  const handleAddRow = () => {
    setIsAdding(true);
  };

  const handleEdit = (team: Team) => {
    setEditedTeam(team);
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      if (!newTeam.name || !newTeam.teamId || !newTeam.departmentId) {
        toast.error("Name, Team ID, and Department ID are required");
        return;
      }

      const teamData = {
        name: newTeam.name,
        teamId: newTeam.teamId,
        departmentId: newTeam.departmentId,
        employees: parseInt(newTeam.employees) || 0
      };

      await addTeam(teamData);
      await loadTeams();
      setIsAdding(false);
      setNewTeam({ name: "", teamId: "", departmentId: "", employees: "" });
      toast.success("Team added successfully");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to add team");
    }
  };

  const handleUpdate = async () => {
    if (!editedTeam) return;

    try {
      if (!editedTeam.name) {
        toast.error("Name is required");
        return;
      }

      await updateTeam(editedTeam.teamId, {
        name: editedTeam.name,
        departmentId: editedTeam.departmentId,
        employees: editedTeam.employees
      });
      await loadTeams();
      setIsEditing(false);
      setEditedTeam(null);
      toast.success("Team updated successfully");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update team");
    }
  };

  const handleDelete = async (team: Team) => {
    setSelectedTeam(team);
    setIsDeleting(true);
  };

  const confirmDelete = async () => {
    if (!selectedTeam) return;

    try {
      await deleteTeam(selectedTeam.teamId);
      await loadTeams();
      setIsDeleting(false);
      setSelectedTeam(null);
      toast.success("Team deleted successfully");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to delete team");
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    setNewTeam({ name: "", teamId: "", departmentId: "", employees: "" });
  };

  return (
    <>
      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200">
        <div className="text-lg font-semibold">Teams</div>
      </div>

      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200">
        <div className="text-sm font-semibold">Total Teams: {teams.length}</div>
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

      {teams.length === 0 && !isAdding ? (
        <div className="flex flex-col items-center justify-center p-8 text-center">
          <div className="text-gray-500 mb-4">No teams found</div>
          <Button onClick={handleAddRow}>Add Team</Button>
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px] font-bold px-4">Name</TableHead>
              <TableHead className="font-bold">Team ID</TableHead>
              <TableHead className="font-bold">Department ID</TableHead>
              <TableHead className="font-bold">No.of Employees</TableHead>
              <TableHead className="font-bold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {teams.map((team) => (
              <TableRow key={team.id}>
                <TableCell className="font-medium px-4">{team.name}</TableCell>
                <TableCell>{team.teamId}</TableCell>
                <TableCell>{team.departmentId}</TableCell>
                <TableCell>{team.employees}</TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(team)}
                    >
                      <PencilIcon className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(team)}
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
            <DialogTitle>Add New Team</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div>
              <label className="text-sm font-medium">Name</label>
              <Input
                name="name"
                value={newTeam.name}
                onChange={handleInputChange}
                placeholder="Team Name"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Team ID</label>
              <Input
                name="teamId"
                value={newTeam.teamId}
                onChange={handleInputChange}
                placeholder="e.g., T001"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Department ID</label>
              <Input
                name="departmentId"
                value={newTeam.departmentId}
                onChange={handleInputChange}
                placeholder="e.g., D001"
              />
            </div>
            <div>
              <label className="text-sm font-medium">No.of Employees</label>
              <Input
                name="employees"
                type="number"
                value={newTeam.employees}
                onChange={handleInputChange}
                placeholder="Number of Employees"
              />
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <Button onClick={handleSave}>Add Team</Button>
            <Button variant="outline" onClick={handleCancel}>Cancel</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Team</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div>
              <label className="text-sm font-medium">Name</label>
              <Input
                name="name"
                value={editedTeam?.name || ""}
                onChange={handleEditInputChange}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Department ID</label>
              <Input
                name="departmentId"
                value={editedTeam?.departmentId || ""}
                onChange={handleEditInputChange}
              />
            </div>
            <div>
              <label className="text-sm font-medium">No.of Employees</label>
              <Input
                name="employees"
                type="number"
                value={editedTeam?.employees || ""}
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
            <DialogTitle>Delete Team</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p>Are you sure you want to delete this team?</p>
            <p className="font-medium">{selectedTeam?.name}</p>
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