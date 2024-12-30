import { NextResponse } from "next/server";
import { ApiError } from "@/lib/exceptions/api-error";
import { ApiResponse } from "@/lib/api/api-response";

export function errorHandler(error: Error | ApiError) {
  console.error(error);

  if (error instanceof ApiError) {
    return NextResponse.json(ApiResponse.error(error.message, error.errors), {
      status: error.statusCode,
    });
  }

  return NextResponse.json(ApiResponse.error("Internal server error"), {
    status: 500,
  });
}
