import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    key: process.env.RAZORPAY_KEY_ID,
    secretLoaded: !!process.env.RAZORPAY_KEY_SECRET,
  });
}