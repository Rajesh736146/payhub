import { NextResponse } from "next/server";
import Razorpay from "razorpay";

export async function GET() {
  try {
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });

    const orders = await razorpay.orders.all({
      count: 1,
    });

    return NextResponse.json(orders);
  } catch (error) {
    console.error(error);
    return NextResponse.json(error, { status: 500 });
  }
}