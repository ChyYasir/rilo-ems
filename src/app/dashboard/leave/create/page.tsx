import { getServerSession } from "next-auth";
import CreateLeave from "@/features/leave/component/create";
import { redirect } from "next/navigation";

export default async function CreateLeavePage() {
  // Cast session to include the properties we need
  const session = (await getServerSession()) as {
    user?: {
      id?: string;
      role?: string;
      department?: string;
      reportingManagerId?: string;
    };
  };

  if (!session?.user) {
    redirect("/auth/signin");
  }

  // Use session data if available, otherwise fallback to dummy values
  const reportingManagerId =
    session.user.reportingManagerId || "65f29b86541221f3c4c0f2a1";
  const department = session.user.department || "Engineering";

  return (
    <div className="p-6">
      <CreateLeave
        reportingManagerId={reportingManagerId}
        department={department}
      />
    </div>
  );
}
