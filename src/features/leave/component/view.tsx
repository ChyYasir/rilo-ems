import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface RequestDetails {
  name: string;
  id: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  team: string;
  durationType: string;
  leaveType: string;
  startingDate: string;
  endingDate: string;
  duration: string;
  submittedTo: string;
  requestedOn: string;
}

export default function ViewRequest({
  request = {
    name: "John Smith",
    id: "EMP123",
    email: "john.smith@company.com",
    phone: "+1 234 567 8900",
    role: "Software Engineer",
    department: "Engineering",
    team: "Frontend",
    durationType: "Full Day",
    leaveType: "Annual Leave",
    startingDate: "2024-01-15",
    endingDate: "2024-01-20",
    duration: "5 days",
    submittedTo: "Jane Doe",
    requestedOn: "2024-01-10",
  },
}: {
  request?: RequestDetails;
}) {
  return (
    <div className="h-[50vh] overflow-auto">
      <Card className="w-full h-full">
        <CardHeader className="sticky top-0 bg-background z-10">
          <CardTitle>View Request</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Name</p>
              <p className="font-medium">{request.name}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">ID</p>
              <p className="font-medium">{request.id}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{request.email}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-medium">{request.phone}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Role</p>
              <p className="font-medium">{request.role}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Department</p>
              <p className="font-medium">{request.department}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Team</p>
              <p className="font-medium">{request.team}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Duration Type</p>
              <p className="font-medium">{request.durationType}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Leave Type</p>
              <p className="font-medium">{request.leaveType}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Starting Date</p>
              <p className="font-medium">{request.startingDate}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Ending Date</p>
              <p className="font-medium">{request.endingDate}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Duration</p>
              <p className="font-medium">{request.duration}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Submitted to</p>
              <p className="font-medium">{request.submittedTo}</p>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Requested on</p>
            <p className="font-medium">{request.requestedOn}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
