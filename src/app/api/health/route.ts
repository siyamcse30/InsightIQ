import { NextResponse } from "next/server";
import { ApiResponse } from "@/types/api";

export async function GET() {
  const healthData: ApiResponse<{
    status: string;
    version: string;
    environment: string;
    uptime: number;
  }> = {
    success: true,
    data: {
      status: "operational",
      version: "0.1.0",
      environment: process.env.NODE_ENV || "development",
      uptime: process.uptime(),
    },
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(healthData, {
    status: 200,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
