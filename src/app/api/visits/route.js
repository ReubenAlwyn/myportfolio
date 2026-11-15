
import { Redis } from "@upstash/redis";
import { NextResponse } from "next/server";

const redis = Redis.fromEnv();

export async function POST() {
  try {
    const count = await redis.incr("portfolio:total-visits");

    return NextResponse.json(
      { count },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Visitor counter error:", error);

    return NextResponse.json(
      { error: "Could not update visitor count" },
      { status: 500 }
    );
  }
}
