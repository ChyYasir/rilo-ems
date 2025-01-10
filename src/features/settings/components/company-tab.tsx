"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Pencil, Plus, Trash2 } from "lucide-react";
import {
  getCompanyInfo,
  updateCompanyInfo,
  getDepartments,
  getTeams,
  addDepartment,
  addTeam,
  updateDepartment,
  updateTeam,
  deleteDepartment,
  deleteTeam,
} from "../server/actions/companyActions";
import { useToast } from "@/hooks/use-toast";
import { Loader } from "@/components/ui/loader";

interface CompanyInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  taxId: string;
  description?: string;
  totalDepartments: number;
  totalTeams: number;
}

interface SerializedDepartment {
  _id: string;
  name: string;
  departmentId: string;
  numberOfTeams: number;
  numberOfEmployees: number;
}

interface SerializedTeam {
  _id: string;
  name: string;
  teamId: string;
  departmentId: string;
  numberOfEmployees: number;
}

interface DeleteDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  itemType: "department" | "team";
  itemName: string;
}

interface ApiError {
  message: string;
}

function DeleteConfirmationDialog({
  isOpen,
  onClose,
  onConfirm,
  itemType,
  itemName,
}: DeleteDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete {itemType}</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete {itemType} &ldquo;{itemName}&rdquo;? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={onConfirm}>
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function CompanyTab() {
  const { data: session } = useSession();
  const [initialLoading, setInitialLoading] = useState(true);
  const [operationLoading, setOperationLoading] = useState(false);
  const [companyData, setCompanyData] = useState<CompanyInfo | null>(null);
  const [departments, setDepartments] = useState<SerializedDepartment[]>([]);
  const [teams, setTeams] = useState<SerializedTeam[]>([]);
  const [editMode, setEditMode] = useState<"department" | "team" | null>(null);
  const [selectedItem, setSelectedItem] = useState<SerializedDepartment | SerializedTeam | null>(null);
  const [showAddDialog, setShowAddDialog] = useState<"department" | "team" | null>(null);
  const [showCompanyEditDialog, setShowCompanyEditDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState<{
    isOpen: boolean;
    itemType: "department" | "team";
    itemId: string;
    itemName: string;
  }>({
    isOpen: false,
    itemType: "department",
    itemId: "",
    itemName: "",
  });
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setInitialLoading(true);
        const [companyResponse, departmentsResponse, teamsResponse] = await Promise.all([
          getCompanyInfo(),
          getDepartments(),
          getTeams(),
        ]);

        if (companyResponse.success && companyResponse.data) {
          const companyDataWithEmail = {
            ...companyResponse.data,
            email: 'it@rilogroup.com'
          };
          setCompanyData(companyDataWithEmail);
        }
        if (departmentsResponse.success && departmentsResponse.data) {
          console.log('Departments data:', departmentsResponse.data);
          setDepartments(departmentsResponse.data);
        }
        if (teamsResponse.success && teamsResponse.data) {
          console.log('Teams data:', teamsResponse.data);
          setTeams(teamsResponse.data);
        }
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setInitialLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    console.log('Session:', session);
    console.log('User role:', session?.user?.role);
  }, [session]);

  const handleCompanyEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOperationLoading(true);
    try {
      if (!companyData) {
        throw new Error("Company data is required");
      }

      const formData = new FormData(e.target as HTMLFormElement);
      const updatedCompanyData: CompanyInfo = {
        ...companyData,
        name: companyData.name,
        taxId: companyData.taxId,
        address: formData.get('address') as string,
        phone: formData.get('phone') as string,
        email: 'it@rilogroup.com',
        website: formData.get('website') as string || undefined,
        description: formData.get('description') as string || undefined,
        totalDepartments: companyData.totalDepartments,
        totalTeams: companyData.totalTeams
      };

      const response = await updateCompanyInfo(updatedCompanyData);
      if (response.success) {
        toast({
          title: "Success",
          description: "Company information updated successfully",
        });
        setCompanyData(updatedCompanyData);
        setShowCompanyEditDialog(false);
        fetchData();
      } else {
        toast({
          title: "Error",
          description: response.message || "Failed to update company information",
          variant: "destructive",
        });
      }
    } catch (error: unknown) {
      const err = error as ApiError;
      toast({
        title: "Error",
        description: err?.message || "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setOperationLoading(false);
    }
  };

  const handleAddDepartment = async (e: React.FormEvent) => {
    e.preventDefault();
    setOperationLoading(true);
    try {
      const formData = new FormData(e.target as HTMLFormElement);
      const name = formData.get('name') as string;

      const response = await addDepartment({ name });
      if (response.success) {
        toast({
          title: "Success",
          description: "Department added successfully",
        });
        setShowAddDialog(null);
        fetchData();
      } else {
        toast({
          title: "Error",
          description: response.message || "Failed to add department",
          variant: "destructive",
        });
      }
    } catch (error: unknown) {
      const err = error as ApiError;
      toast({
        title: "Error",
        description: err?.message || "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setOperationLoading(false);
    }
  };

  const handleAddTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    setOperationLoading(true);
    try {
      const formData = new FormData(e.target as HTMLFormElement);
      const name = formData.get('name') as string;
      const departmentId = formData.get('departmentId') as string;

      if (!name || !departmentId) {
        throw new Error("Team name and department are required");
      }

      const response = await addTeam({ name, departmentId });
      if (response.success) {
        toast({
          title: "Success",
          description: "Team added successfully",
        });
        setShowAddDialog(null);
        fetchData();
      } else {
        toast({
          title: "Error",
          description: response.message || "Failed to add team",
          variant: "destructive",
        });
      }
    } catch (error: unknown) {
      const err = error as ApiError;
      toast({
        title: "Error",
        description: err?.message || "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setOperationLoading(false);
    }
  };

  const handleUpdateDepartment = async (e: React.FormEvent) => {
    e.preventDefault();
    setOperationLoading(true);
    try {
      const response = await updateDepartment((selectedItem as SerializedDepartment)._id, selectedItem as SerializedDepartment);
      if (response.success) {
        toast({
          title: "Success",
          description: "Department updated successfully",
        });
        setEditMode(null);
        fetchData();
      } else {
        toast({
          title: "Error",
          description: response.message || "Failed to update department",
          variant: "destructive",
        });
      }
    } catch (error: unknown) {
      const err = error as ApiError;
      toast({
        title: "Error",
        description: err?.message || "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setOperationLoading(false);
    }
  };

  const handleUpdateTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    setOperationLoading(true);
    try {
      const response = await updateTeam((selectedItem as SerializedTeam)._id, selectedItem as SerializedTeam);
      if (response.success) {
        toast({
          title: "Success",
          description: "Team updated successfully",
        });
        setEditMode(null);
        fetchData();
      } else {
        toast({
          title: "Error",
          description: response.message || "Failed to update team",
          variant: "destructive",
        });
      }
    } catch (error: unknown) {
      const err = error as ApiError;
      toast({
        title: "Error",
        description: err?.message || "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setOperationLoading(false);
    }
  };

  const handleDeleteDepartment = async (departmentId: string, name: string) => {
    setDeleteDialog({
      isOpen: true,
      itemType: "department",
      itemId: departmentId,
      itemName: name,
    });
  };

  const handleDeleteTeam = async (teamId: string, name: string) => {
    setDeleteDialog({
      isOpen: true,
      itemType: "team",
      itemId: teamId,
      itemName: name,
    });
  };

  const handleConfirmDelete = async () => {
    setOperationLoading(true);
    try {
      const response = deleteDialog.itemType === "department"
        ? await deleteDepartment(deleteDialog.itemId)
        : await deleteTeam(deleteDialog.itemId);

      if (response.success) {
        toast({
          title: "Success",
          description: `${deleteDialog.itemType} deleted successfully`,
        });
        setDeleteDialog(prev => ({ ...prev, isOpen: false }));
        fetchData();
      } else {
        toast({
          title: "Error",
          description: response.message || `Failed to delete ${deleteDialog.itemType}`,
          variant: "destructive",
        });
      }
    } catch (error: unknown) {
      const err = error as ApiError;
      toast({
        title: "Error",
        description: err?.message || "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setOperationLoading(false);
    }
  };

  const isAdminOrHR = session?.user?.role?.toUpperCase() === "ADMIN" || session?.user?.role?.toUpperCase() === "HR";

  if (initialLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Debug information */}
      {/* <div className="text-sm text-muted-foreground">
        <p>Current role: {session?.user?.role}</p>
        <p>Is Admin or HR: {isAdminOrHR ? 'Yes' : 'No'}</p>
        <p>Departments count: {departments.length}</p>
        <p>Teams count: {teams.length}</p>
      </div> */}

      {/* Company Information */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Company Information</h2>
        {isAdminOrHR && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowCompanyEditDialog(true)}
          >
            <Pencil className="h-4 w-4" />
          </Button>
        )}
      </div>

      <div className="grid gap-4">
        <div className="space-y-2">
          <Label htmlFor="companyName" className="font-semibold">Company Name <span className="text-red-500">*</span></Label>
          <Input
            id="companyName"
            name="companyName"
            value={companyData?.name || ""}
            disabled
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="address" className="font-semibold">Company Address <span className="text-red-500">*</span></Label>
          <Textarea
            id="address"
            name="address"
            className="min-h-[100px]"
            value={companyData?.address || ""}
            disabled={!showCompanyEditDialog}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="phone" className="font-semibold">Phone Number <span className="text-red-500">*</span></Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={companyData?.phone || ""}
              disabled={!showCompanyEditDialog}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="font-semibold">Email <span className="text-red-500">*</span></Label>
            <Input
              id="email"
              name="email"
              type="email"
              value="it@rilogroup.com"
              disabled
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="website" className="font-semibold">Website</Label>
            <Input
              id="website"
              name="website"
              type="url"
              value={companyData?.website || ""}
              disabled={!showCompanyEditDialog}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="taxId" className="font-semibold">Tax ID/Registration Number <span className="text-red-500">*</span></Label>
            <Input
              id="taxId"
              name="taxId"
              value={companyData?.taxId || ""}
              disabled
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description" className="font-semibold">Company Description</Label>
          <Textarea
            id="description"
            name="description"
            className="min-h-[100px]"
            value={companyData?.description || ""}
            disabled={!showCompanyEditDialog}
          />
        </div>
      </div>

      {/* Company Edit Dialog */}
      <Dialog open={showCompanyEditDialog} onOpenChange={setShowCompanyEditDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Company Information</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCompanyEdit} className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit-companyName" className="font-semibold">Company Name</Label>
                <Input
                  id="edit-companyName"
                  value={companyData?.name || ""}
                  disabled
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-taxId" className="font-semibold">Tax ID/Registration Number</Label>
                <Input
                  id="edit-taxId"
                  value={companyData?.taxId || ""}
                  disabled
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address" className="font-semibold">Company Address <span className="text-red-500">*</span></Label>
                <Textarea
                  id="address"
                  name="address"
                  className="min-h-[100px]"
                  defaultValue={companyData?.address}
                  required
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="font-semibold">Phone Number <span className="text-red-500">*</span></Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    defaultValue={companyData?.phone}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-semibold">Email <span className="text-red-500">*</span></Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value="it@rilogroup.com"
                    disabled
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="website" className="font-semibold">Website</Label>
                <Input
                  id="website"
                  name="website"
                  type="url"
                  defaultValue={companyData?.website}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="font-semibold">Company Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  className="min-h-[100px]"
                  defaultValue={companyData?.description}
                />
              </div>
            </div>

            <div className="flex justify-end gap-4">
              <Button type="button" variant="outline" onClick={() => setShowCompanyEditDialog(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={operationLoading}>
                {operationLoading ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Departments Section */}
      {isAdminOrHR && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Total Departments</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                {companyData?.totalDepartments || 0} departments
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAddDialog("department")}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Department
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Department ID</TableHead>
                  <TableHead>No. of Teams</TableHead>
                  <TableHead>No. of Employees</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {departments.map((department) => (
                  <TableRow key={department._id}>
                    <TableCell>{department.name}</TableCell>
                    <TableCell>{department.departmentId}</TableCell>
                    <TableCell>{department.numberOfTeams}</TableCell>
                    <TableCell>{department.numberOfEmployees}</TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setSelectedItem(department);
                          setEditMode("department");
                        }}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteDepartment(department._id, department.name)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Teams Section */}
      {isAdminOrHR && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Total Teams</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                {companyData?.totalTeams || 0} teams
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAddDialog("team")}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Team
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Team Name</TableHead>
                  <TableHead>Team ID</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>No. of Employees</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {teams.map((team) => (
                  <TableRow key={team._id}>
                    <TableCell>{team.name}</TableCell>
                    <TableCell>{team.teamId}</TableCell>
                    <TableCell>
                      {departments.find(d => d.departmentId === team.departmentId)?.name}
                    </TableCell>
                    <TableCell>{team.numberOfEmployees}</TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setSelectedItem(team);
                          setEditMode("team");
                        }}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteTeam(team._id, team.name)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Add/Edit Dialogs */}
      <Dialog open={showAddDialog !== null} onOpenChange={() => setShowAddDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Add {showAddDialog === "department" ? "Department" : "Team"}
            </DialogTitle>
          </DialogHeader>
          {showAddDialog === "department" && (
            <form onSubmit={handleAddDepartment} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="font-semibold">Department Name <span className="text-red-500">*</span></Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Enter department name"
                  required
                />
              </div>
              <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => setShowAddDialog(null)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={operationLoading}>
                  {operationLoading ? "Adding..." : "Add Department"}
                </Button>
              </div>
            </form>
          )}

          {showAddDialog === "team" && (
            <form onSubmit={handleAddTeam} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="font-semibold">Team Name <span className="text-red-500">*</span></Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Enter team name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="departmentId" className="font-semibold">Department <span className="text-red-500">*</span></Label>
                <select
                  id="departmentId"
                  name="departmentId"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  required
                >
                  <option value="">Select department</option>
                  {departments.map((department) => (
                    <option key={department._id} value={department.departmentId}>
                      {department.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => setShowAddDialog(null)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={operationLoading}>
                  {operationLoading ? "Adding..." : "Add Team"}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={editMode !== null} onOpenChange={() => {
        setEditMode(null);
        setSelectedItem(null);
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Edit {editMode === "department" ? "Department" : "Team"}
            </DialogTitle>
          </DialogHeader>
          {editMode === "department" && selectedItem && (
            <form onSubmit={handleUpdateDepartment} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="departmentId" className="font-semibold">Department ID</Label>
                <Input
                  id="departmentId"
                  value={(selectedItem as SerializedDepartment).departmentId}
                  disabled
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name" className="font-semibold">Department Name <span className="text-red-500">*</span></Label>
                <Input
                  id="name"
                  name="name"
                  defaultValue={(selectedItem as SerializedDepartment).name}
                  required
                />
              </div>
              <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => {
                  setEditMode(null);
                  setSelectedItem(null);
                }}>
                  Cancel
                </Button>
                <Button type="submit" disabled={operationLoading}>
                  {operationLoading ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          )}

          {editMode === "team" && selectedItem && (
            <form onSubmit={handleUpdateTeam} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="teamId" className="font-semibold">Team ID</Label>
                <Input
                  id="teamId"
                  value={(selectedItem as SerializedTeam).teamId}
                  disabled
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name" className="font-semibold">Team Name <span className="text-red-500">*</span></Label>
                <Input
                  id="name"
                  name="name"
                  defaultValue={(selectedItem as SerializedTeam).name}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="departmentId" className="font-semibold">Department <span className="text-red-500">*</span></Label>
                <select
                  id="departmentId"
                  name="departmentId"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  defaultValue={(selectedItem as SerializedTeam).departmentId}
                  required
                >
                  <option value="">Select department</option>
                  {departments.map((department) => (
                    <option key={department._id} value={department.departmentId}>
                      {department.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => {
                  setEditMode(null);
                  setSelectedItem(null);
                }}>
                  Cancel
                </Button>
                <Button type="submit" disabled={operationLoading}>
                  {operationLoading ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <DeleteConfirmationDialog
        isOpen={deleteDialog.isOpen}
        onClose={() => setDeleteDialog((prev) => ({ ...prev, isOpen: false }))}
        onConfirm={handleConfirmDelete}
        itemType={deleteDialog.itemType}
        itemName={deleteDialog.itemName}
      />
    </div>
  );
} 