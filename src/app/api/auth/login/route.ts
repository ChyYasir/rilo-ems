import { NextResponse } from "next/server";
import { login } from "@/features/auth/server/actions/auth.actions";
import { ApiResponse } from "@/lib/api/api-response";
import { errorHandler } from "@/middleware/error-handler";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    const result = await login(email, password);
    return NextResponse.json(ApiResponse.success(result, "Login Successful"));
  } catch (error) {
    return errorHandler(error as Error);
  }
}
