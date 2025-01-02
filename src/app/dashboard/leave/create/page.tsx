import { getServerSession } from "next-auth";
import CreateLeave from "@/features/leave/component/create";
import { redirect } from "next/navigation";
import { connectToDatabase } from "@/features/leave/server/utils/db";
import User from "@/models/modelUser";
import mongoose from "mongoose";

interface UserWithManager {
  _id: string;
  reportingManagerId?: string;
  department?: string;
}

export default async function CreateLeavePage() {
  const session = await getServerSession();

  if (!session?.user) {
    redirect("/auth/signin");
  }

  await connectToDatabase();
  const userEmail = (session.user as any).email;

  if (!userEmail) {
    throw new Error("User email not found in session");
  }

  const user = (await User.findOne({ email: userEmail })
    .select("_id department reportingManagerId")
    .lean()) as UserWithManager;

  if (!user) {
    throw new Error("User not found");
  }

  const reportingManagerId = user.reportingManagerId || "default_manager";
  const department = user.department || "default_department";

  return (
    <div className="p-6">
      <CreateLeave
        reportingManagerId={reportingManagerId}
        department={department}
      />
    </div>
  );
}
