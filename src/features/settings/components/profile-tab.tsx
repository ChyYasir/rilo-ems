"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getUserProfile, updatePersonalInfo, updateEmployeeInfo, updatePaymentInfo } from "../server/actions/profileActions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Pencil } from "lucide-react";
import { Gender, BloodGroup, Team, EmployeeStatus } from "@/models/modelUser";

interface PersonalInfo {
  name: string;
  phone: string;
  emergencyContact: string;
  presentAddress: string;
  permanentAddress: string;
  dateOfBirth: string;
  gender: Gender;
  bloodGroup: BloodGroup;
}

interface EmployeeInfo {
  jobTitle: string;
  department: string;
  team: Team;
  employeeStatus: EmployeeStatus;
  reportingManagerId: string;
}

interface PaymentInfo {
  bankDetails: {
    bankName: string;
    branchName: string;
    accountNumber: string;
  };
  tin: string;
}

interface UserData {
  _id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  emergencyContact: string;
  presentAddress: string;
  permanentAddress: string;
  dateOfBirth: string;
  gender: Gender;
  bloodGroup: BloodGroup;
  image?: string;
  role: string;
  jobTitle: string;
  department?: string;
  team?: Team;
  joiningDate: string;
  baseSalary: number;
  benefits: number;
  totalSalary: number;
  currency: string;
  employeeStatus: EmployeeStatus;
  reportingManagerId?: string;
  bankDetails?: {
    bankName: string;
    branchName: string;
    accountNumber: string;
  };
  tin?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export function ProfileTab() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [editMode, setEditMode] = useState<"personal" | "employee" | "payment" | null>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await getUserProfile();
        if (response.success && response.data) {
          const data: UserData = {
            ...response.data,
            dateOfBirth: response.data.dateOfBirth || '',
            joiningDate: response.data.joiningDate || '',
            createdAt: response.data.createdAt || '',
            updatedAt: response.data.updatedAt || '',
          };
          setUserData(data);
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      }
    };

    fetchUserData();
  }, []);

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return '';
      return date.toLocaleDateString();
    } catch {
      return '';
    }
  };

  const handleSubmit = async (
    type: "personal" | "employee" | "payment",
    data: PersonalInfo | EmployeeInfo | PaymentInfo
  ) => {
    setLoading(true);
    try {
      let response;
      switch (type) {
        case "personal":
          response = await updatePersonalInfo(data as PersonalInfo);
          break;
        case "employee": {
          const employeeData: EmployeeInfo = {
            jobTitle: (data as EmployeeInfo).jobTitle,
            department: (data as EmployeeInfo).department,
            team: (data as EmployeeInfo).team,
            employeeStatus: (data as EmployeeInfo).employeeStatus,
            reportingManagerId: (data as EmployeeInfo).reportingManagerId,
          };
          response = await updateEmployeeInfo(employeeData);
          break;
        }
        case "payment":
          response = await updatePaymentInfo(data as PaymentInfo);
          break;
      }
      if (response?.success && response.data) {
        const updatedData: UserData = {
          ...response.data,
          dateOfBirth: response.data.dateOfBirth || '',
          joiningDate: response.data.joiningDate || '',
          createdAt: response.data.createdAt || '',
          updatedAt: response.data.updatedAt || '',
        };
        setUserData(updatedData);
        setEditMode(null);
      }
    } catch (error) {
      console.error(`Failed to update ${type} information:`, error);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      {/* Personal Information Section */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Personal Information</CardTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setEditMode("personal")}
          >
            <Pencil className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label className="font-semibold">Full Name</Label>
            <p className="text-sm text-muted-foreground">{userData?.name}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Phone Number</Label>
            <p className="text-sm text-muted-foreground">{userData?.phone}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Emergency Contact</Label>
            <p className="text-sm text-muted-foreground">{userData?.emergencyContact}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Present Address</Label>
            <p className="text-sm text-muted-foreground">{userData?.presentAddress}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Permanent Address</Label>
            <p className="text-sm text-muted-foreground">{userData?.permanentAddress}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Date of Birth</Label>
            <p className="text-sm text-muted-foreground">
              {formatDate(userData?.dateOfBirth || '')}
            </p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Gender</Label>
            <p className="text-sm text-muted-foreground">{userData?.gender}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Blood Group</Label>
            <p className="text-sm text-muted-foreground">{userData?.bloodGroup}</p>
          </div>
        </CardContent>
      </Card>

      {/* Employee Information Section */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Employee Information</CardTitle>
          {session?.user?.role === "hr" && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setEditMode("employee")}
            >
              <Pencil className="h-4 w-4" />
            </Button>
          )}
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label className="font-semibold">Employee ID</Label>
            <p className="text-sm text-muted-foreground">{userData?.employeeId}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Job Title</Label>
            <p className="text-sm text-muted-foreground">{userData?.jobTitle}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Department</Label>
            <p className="text-sm text-muted-foreground">{userData?.department}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Team</Label>
            <p className="text-sm text-muted-foreground">{userData?.team}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Employment Status</Label>
            <p className="text-sm text-muted-foreground">{userData?.employeeStatus}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Reporting Manager</Label>
            <p className="text-sm text-muted-foreground">{userData?.reportingManagerId}</p>
          </div>
        </CardContent>
      </Card>

      {/* Payment Information Section */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Payment Information</CardTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setEditMode("payment")}
          >
            <Pencil className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label className="font-semibold">Bank Name</Label>
            <p className="text-sm text-muted-foreground">{userData?.bankDetails?.bankName}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Branch Name</Label>
            <p className="text-sm text-muted-foreground">{userData?.bankDetails?.branchName}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Account Number</Label>
            <p className="text-sm text-muted-foreground">{userData?.bankDetails?.accountNumber}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">TIN</Label>
            <p className="text-sm text-muted-foreground">{userData?.tin}</p>
          </div>
        </CardContent>
      </Card>

      {/* Edit Modals */}
      <Dialog open={editMode !== null} onOpenChange={() => setEditMode(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Edit {editMode === "personal" ? "Personal" : editMode === "employee" ? "Employee" : "Payment"} Information
            </DialogTitle>
          </DialogHeader>
          {editMode === "personal" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const name = formData.get("name")?.toString();
                const phone = formData.get("phone")?.toString();
                const emergencyContact = formData.get("emergencyContact")?.toString();
                const presentAddress = formData.get("presentAddress")?.toString();
                const permanentAddress = formData.get("permanentAddress")?.toString();
                const dateOfBirth = formData.get("dateOfBirth")?.toString();
                const gender = formData.get("gender")?.toString();
                const bloodGroup = formData.get("bloodGroup")?.toString();

                // Validate required fields
                if (!name || !phone || !dateOfBirth || !gender || !bloodGroup) {
                  console.error('Missing required fields');
                  return;
                }

                // Ensure date is in YYYY-MM-DD format
                const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
                if (!dateRegex.test(dateOfBirth)) {
                  console.error('Invalid date format');
                  return;
                }

                const personalInfo: PersonalInfo = {
                  name,
                  phone,
                  emergencyContact: emergencyContact || '',
                  presentAddress: presentAddress || '',
                  permanentAddress: permanentAddress || '',
                  dateOfBirth,
                  gender: gender as Gender,
                  bloodGroup: bloodGroup as BloodGroup,
                };

                console.log('Submitting personal info:', personalInfo);
                handleSubmit("personal", personalInfo);
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name" className="font-semibold">Full Name <span className="text-red-500">*</span></Label>
                  <Input
                    id="name"
                    name="name"
                    defaultValue={userData?.name}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="font-semibold">Phone Number <span className="text-red-500">*</span></Label>
                  <Input
                    id="phone"
                    name="phone"
                    defaultValue={userData?.phone}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emergencyContact" className="font-semibold">Emergency Contact</Label>
                  <Input
                    id="emergencyContact"
                    name="emergencyContact"
                    defaultValue={userData?.emergencyContact}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="presentAddress" className="font-semibold">Present Address</Label>
                  <Input
                    id="presentAddress"
                    name="presentAddress"
                    defaultValue={userData?.presentAddress}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="permanentAddress" className="font-semibold">Permanent Address</Label>
                  <Input
                    id="permanentAddress"
                    name="permanentAddress"
                    defaultValue={userData?.permanentAddress}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth" className="font-semibold">Date of Birth <span className="text-red-500">*</span></Label>
                  <Input
                    id="dateOfBirth"
                    name="dateOfBirth"
                    type="date"
                    defaultValue={userData?.dateOfBirth || ''}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender" className="font-semibold">Gender <span className="text-red-500">*</span></Label>
                  <Select name="gender" defaultValue={userData?.gender || "Male"} required>
                    <SelectTrigger id="gender">
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bloodGroup" className="font-semibold">Blood Group <span className="text-red-500">*</span></Label>
                  <Select name="bloodGroup" defaultValue={userData?.bloodGroup || "A+"} required>
                    <SelectTrigger id="bloodGroup">
                      <SelectValue placeholder="Select blood group" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A+">A+</SelectItem>
                      <SelectItem value="A-">A-</SelectItem>
                      <SelectItem value="B+">B+</SelectItem>
                      <SelectItem value="B-">B-</SelectItem>
                      <SelectItem value="AB+">AB+</SelectItem>
                      <SelectItem value="AB-">AB-</SelectItem>
                      <SelectItem value="O+">O+</SelectItem>
                      <SelectItem value="O-">O-</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => setEditMode(null)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          )}

          {editMode === "employee" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const jobTitle = formData.get("jobTitle")?.toString();
                const department = formData.get("department")?.toString();
                const team = formData.get("team")?.toString();
                const employeeStatus = formData.get("employeeStatus")?.toString();
                const reportingManagerId = formData.get("reportingManagerId")?.toString();

                // Validate required fields
                if (!jobTitle || !department || !team || !employeeStatus || !reportingManagerId) {
                  console.error('Missing required fields');
                  return;
                }

                const employeeData: EmployeeInfo = {
                  jobTitle,
                  department,
                  team: team as Team,
                  employeeStatus: employeeStatus as EmployeeStatus,
                  reportingManagerId,
                };

                console.log('Submitting employee info:', employeeData);
                handleSubmit("employee", employeeData);
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="jobTitle" className="font-semibold">Job Title <span className="text-red-500">*</span></Label>
                  <Input
                    id="jobTitle"
                    name="jobTitle"
                    defaultValue={userData?.jobTitle}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department" className="font-semibold">Department <span className="text-red-500">*</span></Label>
                  <Input
                    id="department"
                    name="department"
                    defaultValue={userData?.department}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="team" className="font-semibold">Team <span className="text-red-500">*</span></Label>
                  <Select name="team" defaultValue={userData?.team} required>
                    <SelectTrigger id="team">
                      <SelectValue placeholder="Select team" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Frontend">Frontend</SelectItem>
                      <SelectItem value="Backend">Backend</SelectItem>
                      <SelectItem value="DevOps">DevOps</SelectItem>
                      <SelectItem value="Design">Design</SelectItem>
                      <SelectItem value="Product">Product</SelectItem>
                      <SelectItem value="Management">Management</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="employeeStatus" className="font-semibold">Employment Status <span className="text-red-500">*</span></Label>
                  <Select name="employeeStatus" defaultValue={userData?.employeeStatus} required>
                    <SelectTrigger id="employeeStatus">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Full-Time">Full Time</SelectItem>
                      <SelectItem value="Part-Time">Part Time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reportingManagerId" className="font-semibold">Reporting Manager ID <span className="text-red-500">*</span></Label>
                  <Input
                    id="reportingManagerId"
                    name="reportingManagerId"
                    defaultValue={userData?.reportingManagerId}
                    required
                  />
                </div>
              </div>
              <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => setEditMode(null)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          )}

          {editMode === "payment" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                handleSubmit("payment", {
                  bankDetails: {
                    bankName: formData.get("bankName") as string,
                    branchName: formData.get("branchName") as string,
                    accountNumber: formData.get("accountNumber") as string,
                  },
                  tin: formData.get("tin") as string,
                });
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="bankName" className="font-semibold">Bank Name <span className="text-red-500">*</span></Label>
                  <Input
                    id="bankName"
                    name="bankName"
                    defaultValue={userData?.bankDetails?.bankName}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="branchName" className="font-semibold">Branch Name <span className="text-red-500">*</span></Label>
                  <Input
                    id="branchName"
                    name="branchName"
                    defaultValue={userData?.bankDetails?.branchName}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accountNumber" className="font-semibold">Account Number <span className="text-red-500">*</span></Label>
                  <Input
                    id="accountNumber"
                    name="accountNumber"
                    defaultValue={userData?.bankDetails?.accountNumber}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tin" className="font-semibold">TIN <span className="text-red-500">*</span></Label>
                  <Input
                    id="tin"
                    name="tin"
                    defaultValue={userData?.tin}
                    required
                  />
                </div>
              </div>
              <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => setEditMode(null)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
} 