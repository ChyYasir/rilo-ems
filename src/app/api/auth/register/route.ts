import { NextResponse } from "next/server";
import { registerEmployee } from "@/features/auth/server/actions/auth.actions";
import { ApiResponse } from "@/lib/api/api-response";
import { errorHandler } from "@/middleware/error-handler";

export async function POST(request: Request) {
  try {
    const userData = await request.json();
    const authHeader = request.headers.get("Authorization");

    if (!authHeader?.startsWith("Bearer ")) {
      throw new Error("No token provided");
    }

    const token = authHeader.split(" ")[1];
    const result = await registerEmployee(userData, token);

    return NextResponse.json(
      ApiResponse.success(result, "Employee registered successfully")
    );
  } catch (error) {
    return errorHandler(error as Error);
  }
}
