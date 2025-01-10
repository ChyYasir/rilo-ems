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
import {
  PersonalInfoFormData,
  EmployeeInfoFormData,
  PaymentInfoFormData,
  ProfileFormData,
  Gender,
  BloodGroup,
  Team,
  EmployeeStatus
} from "../types/profile";
import { Loader } from "@/components/ui/loader";

interface UserFormData extends ProfileFormData {
  _id: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export function ProfileTab() {
  const { data: session } = useSession();
  const [initialLoading, setInitialLoading] = useState(true);
  const [operationLoading, setOperationLoading] = useState(false);
  const [userData, setUserData] = useState<UserFormData | null>(null);
  const [editMode, setEditMode] = useState<"personal" | "employee" | "payment" | null>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setInitialLoading(true);
        const response = await getUserProfile();
        console.log('User Profile Response:', response);

        if (response?.success && response?.data) {
          console.log('Raw User Data:', response.data);

          // Safely access nested objects
          const personalInfo = response.data.personalInfo || {};
          const employeeInfo = response.data.employeeInfo || {};
          const paymentInfo = response.data.paymentInfo || { bankDetails: { bankName: '', branchName: '', accountNumber: '' }, tin: '' };
          const bankDetails = paymentInfo?.bankDetails || { bankName: '', branchName: '', accountNumber: '' };
          console.log('Payment Info:', paymentInfo);
          console.log('Bank Details:', bankDetails);

          // Log each part of the data for debugging
          console.log('Personal Info:', personalInfo);
          console.log('Employee Info:', employeeInfo);
          console.log('Payment Info:', paymentInfo);
          console.log('Bank Details:', bankDetails);

          const data: UserFormData = {
            _id: response.data._id || '',
            email: response.data.email || '',
            role: response.data.role || '',
            isActive: response.data.isActive || false,
            personalInfo: {
              name: personalInfo?.name || '',
              phone: personalInfo?.phone || '',
              emergencyContact: personalInfo?.emergencyContact || '',
              presentAddress: personalInfo?.presentAddress || '',
              permanentAddress: personalInfo?.permanentAddress || '',
              dateOfBirth: personalInfo?.dateOfBirth ? new Date(personalInfo.dateOfBirth).toISOString().split('T')[0] : '',
              gender: personalInfo?.gender || 'Male',
              bloodGroup: personalInfo?.bloodGroup || 'A+',
              image: personalInfo?.image || ''
            },
            employeeInfo: {
              employeeId: employeeInfo?.employeeId || '',
              jobTitle: employeeInfo?.jobTitle || '',
              department: employeeInfo?.department || '',
              team: employeeInfo?.team || 'Frontend',
              employeeStatus: employeeInfo?.employeeStatus || 'Full-Time',
              reportingManagerId: employeeInfo?.reportingManagerId || '',
              joiningDate: employeeInfo?.joiningDate ? new Date(employeeInfo.joiningDate).toISOString().split('T')[0] : ''
            },
            paymentInfo: {
              bankDetails: {
                bankName: bankDetails?.bankName || '',
                branchName: bankDetails?.branchName || '',
                accountNumber: bankDetails?.accountNumber || ''
              },
              tin: paymentInfo?.tin || ''
            },
            createdAt: response.data.createdAt || '',
            updatedAt: response.data.updatedAt || ''
          };

          // Log the constructed data for debugging
          console.log('Constructed User Data:', data);

          // Ensure userData is set only if all required fields are present
          if (data.personalInfo.dateOfBirth && data.employeeInfo.joiningDate) {
            setUserData(data);
          } else {
            console.warn('Some user data fields are missing, but setting available data:', data);
            setUserData(data);
          }
        } else {
          console.error('Failed to get user data:', response);
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      } finally {
        setInitialLoading(false);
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
    data: PersonalInfoFormData | EmployeeInfoFormData | PaymentInfoFormData
  ) => {
    setOperationLoading(true);
    try {
      let response;
      switch (type) {
        case "personal":
          response = await updatePersonalInfo(data as PersonalInfoFormData);
          break;
        case "employee":
          response = await updateEmployeeInfo(data as EmployeeInfoFormData);
          break;
        case "payment":
          response = await updatePaymentInfo(data as PaymentInfoFormData);
          break;
      }
      if (response?.success && response.data) {
        console.log('Updated User Data:', response.data);
        const updatedData: UserFormData = {
          ...userData!,
          personalInfo: {
            ...response.data.personalInfo,
            dateOfBirth: response.data.personalInfo?.dateOfBirth ? response.data.personalInfo.dateOfBirth.toString().split('T')[0] : ''
          },
          employeeInfo: {
            ...response.data.employeeInfo,
            joiningDate: response.data.employeeInfo?.joiningDate ? response.data.employeeInfo.joiningDate.toString().split('T')[0] : ''
          },
          paymentInfo: {
            bankDetails: {
              bankName: response.data.paymentInfo?.bankDetails?.bankName || '',
              branchName: response.data.paymentInfo?.bankDetails?.branchName || '',
              accountNumber: response.data.paymentInfo?.bankDetails?.accountNumber || ''
            },
            tin: response.data.paymentInfo?.tin || ''
          }
        };
        console.log('Constructed Updated Data:', updatedData);
        setUserData(updatedData);
        setEditMode(null);
      } else {
        console.error('Failed to update user data:', response);
      }
    } catch (error) {
      console.error(`Failed to update ${type} information:`, error);
    } finally {
      setOperationLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader />
      </div>
    );
  }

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
            <p className="text-sm text-muted-foreground">{userData?.personalInfo.name}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Phone Number</Label>
            <p className="text-sm text-muted-foreground">{userData?.personalInfo.phone}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Emergency Contact</Label>
            <p className="text-sm text-muted-foreground">{userData?.personalInfo.emergencyContact}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Present Address</Label>
            <p className="text-sm text-muted-foreground">{userData?.personalInfo.presentAddress}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Permanent Address</Label>
            <p className="text-sm text-muted-foreground">{userData?.personalInfo.permanentAddress}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Date of Birth</Label>
            <p className="text-sm text-muted-foreground">
              {formatDate(userData?.personalInfo.dateOfBirth || '')}
            </p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Gender</Label>
            <p className="text-sm text-muted-foreground">{userData?.personalInfo.gender}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Blood Group</Label>
            <p className="text-sm text-muted-foreground">{userData?.personalInfo.bloodGroup}</p>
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
            <p className="text-sm text-muted-foreground">{userData?.employeeInfo.employeeId}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Job Title</Label>
            <p className="text-sm text-muted-foreground">{userData?.employeeInfo.jobTitle}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Department</Label>
            <p className="text-sm text-muted-foreground">{userData?.employeeInfo.department}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Team</Label>
            <p className="text-sm text-muted-foreground">{userData?.employeeInfo.team}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Employment Status</Label>
            <p className="text-sm text-muted-foreground">{userData?.employeeInfo.employeeStatus}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Reporting Manager</Label>
            <p className="text-sm text-muted-foreground">{userData?.employeeInfo.reportingManagerId}</p>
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
            <p className="text-sm text-muted-foreground">{userData?.paymentInfo.bankDetails.bankName}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Branch Name</Label>
            <p className="text-sm text-muted-foreground">{userData?.paymentInfo.bankDetails.branchName}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Account Number</Label>
            <p className="text-sm text-muted-foreground">{userData?.paymentInfo.bankDetails.accountNumber}</p>
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">TIN</Label>
            <p className="text-sm text-muted-foreground">{userData?.paymentInfo.tin}</p>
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
                const personalInfo: PersonalInfoFormData = {
                  name: formData.get("name")?.toString() || "",
                  phone: formData.get("phone")?.toString() || "",
                  emergencyContact: formData.get("emergencyContact")?.toString() || "",
                  presentAddress: formData.get("presentAddress")?.toString() || "",
                  permanentAddress: formData.get("permanentAddress")?.toString() || "",
                  dateOfBirth: formData.get("dateOfBirth")?.toString() || "",
                  gender: formData.get("gender")?.toString() as Gender,
                  bloodGroup: formData.get("bloodGroup")?.toString() as BloodGroup,
                };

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
                    defaultValue={userData?.personalInfo.name}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="font-semibold">Phone Number <span className="text-red-500">*</span></Label>
                  <Input
                    id="phone"
                    name="phone"
                    defaultValue={userData?.personalInfo.phone}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emergencyContact" className="font-semibold">Emergency Contact</Label>
                  <Input
                    id="emergencyContact"
                    name="emergencyContact"
                    defaultValue={userData?.personalInfo.emergencyContact}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="presentAddress" className="font-semibold">Present Address</Label>
                  <Input
                    id="presentAddress"
                    name="presentAddress"
                    defaultValue={userData?.personalInfo.presentAddress}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="permanentAddress" className="font-semibold">Permanent Address</Label>
                  <Input
                    id="permanentAddress"
                    name="permanentAddress"
                    defaultValue={userData?.personalInfo.permanentAddress}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth" className="font-semibold">Date of Birth <span className="text-red-500">*</span></Label>
                  <Input
                    id="dateOfBirth"
                    name="dateOfBirth"
                    type="date"
                    defaultValue={userData?.personalInfo.dateOfBirth}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender" className="font-semibold">Gender <span className="text-red-500">*</span></Label>
                  <Select name="gender" defaultValue={userData?.personalInfo.gender} required>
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
                  <Select name="bloodGroup" defaultValue={userData?.personalInfo.bloodGroup} required>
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
                <Button type="submit" disabled={operationLoading}>
                  {operationLoading ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          )}

          {editMode === "employee" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const employeeInfo: EmployeeInfoFormData = {
                  employeeId: userData?.employeeInfo.employeeId || '',
                  jobTitle: formData.get("jobTitle")?.toString() || "",
                  department: formData.get("department")?.toString() || "",
                  team: formData.get("team")?.toString() as Team,
                  employeeStatus: formData.get("employeeStatus")?.toString() as EmployeeStatus,
                  reportingManagerId: formData.get("reportingManagerId")?.toString() || "",
                  joiningDate: userData?.employeeInfo.joiningDate || ''
                };

                handleSubmit("employee", employeeInfo);
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="jobTitle" className="font-semibold">Job Title <span className="text-red-500">*</span></Label>
                  <Input
                    id="jobTitle"
                    name="jobTitle"
                    defaultValue={userData?.employeeInfo.jobTitle}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department" className="font-semibold">Department <span className="text-red-500">*</span></Label>
                  <Input
                    id="department"
                    name="department"
                    defaultValue={userData?.employeeInfo.department}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="team" className="font-semibold">Team <span className="text-red-500">*</span></Label>
                  <Select name="team" defaultValue={userData?.employeeInfo.team} required>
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
                  <Select name="employeeStatus" defaultValue={userData?.employeeInfo.employeeStatus} required>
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
                    defaultValue={userData?.employeeInfo.reportingManagerId}
                    required
                  />
                </div>
              </div>
              <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => setEditMode(null)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={operationLoading}>
                  {operationLoading ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          )}

          {editMode === "payment" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const paymentInfo: PaymentInfoFormData = {
                  bankDetails: {
                    bankName: formData.get("bankName")?.toString() || "",
                    branchName: formData.get("branchName")?.toString() || "",
                    accountNumber: formData.get("accountNumber")?.toString() || "",
                  },
                  tin: formData.get("tin")?.toString() || "",
                };

                handleSubmit("payment", paymentInfo);
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="bankName" className="font-semibold">Bank Name <span className="text-red-500">*</span></Label>
                  <Input
                    id="bankName"
                    name="bankName"
                    defaultValue={userData?.paymentInfo.bankDetails.bankName}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="branchName" className="font-semibold">Branch Name <span className="text-red-500">*</span></Label>
                  <Input
                    id="branchName"
                    name="branchName"
                    defaultValue={userData?.paymentInfo.bankDetails.branchName}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accountNumber" className="font-semibold">Account Number <span className="text-red-500">*</span></Label>
                  <Input
                    id="accountNumber"
                    name="accountNumber"
                    defaultValue={userData?.paymentInfo.bankDetails.accountNumber}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tin" className="font-semibold">TIN <span className="text-red-500">*</span></Label>
                  <Input
                    id="tin"
                    name="tin"
                    defaultValue={userData?.paymentInfo.tin}
                    required
                  />
                </div>
              </div>
              <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => setEditMode(null)}>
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
    </div>
  );
} 