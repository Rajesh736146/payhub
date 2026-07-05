import { NextRequest, NextResponse } from "next/server";
import razorpay from "@/lib/razorpay";
import { createPayment } from "@/lib/payment";
import { getApplication } from "@/lib/application";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      application_name,
      product_name,
      reference_id,
      amount,
      currency = "INR",
      customer_name,
      customer_email,
      customer_phone,
      metadata = {},
    } = body;

    const application = await getApplication(application_name);

    if (!application) {
      return NextResponse.json(
        {
          success: false,
          message: "Application not found",
        },
        {
          status: 404,
        }
      );
    }

    if (!application_name || !product_name || !amount) {
      return NextResponse.json(
        { success: false, message: "Missing required fields: application_name, product_name, amount" },
        { status: 400 }
      );
    }

    if (typeof amount !== "number" || amount <= 0) {
      return NextResponse.json(
        { success: false, message: "amount must be a positive number (in paise)" },
        { status: 400 }
      );
    }

    // amount is expected in paise (e.g. ₹4 = 400 paise)
    const amountInPaise = Math.round(amount);

    // Create Razorpay order — amount must be in paise
    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: currency.toUpperCase(),
      receipt: reference_id
        ? String(reference_id).slice(0, 40)
        : undefined,
      notes: {
        application_name,
        product_name,
        customer_email: customer_email ?? "",
      },
    });

    const payment = await createPayment({
      application_name,
      product_name,
      reference_id: reference_id ?? null,
      amount: amountInPaise, // stored in paise, consistent with Razorpay
      currency: currency.toUpperCase(),
      customer_name: customer_name ?? null,
      customer_email: customer_email ?? null,
      customer_phone: customer_phone ?? null,
      success_url: application.success_url,
      failure_url: application.failure_url,
      metadata,
      razorpay_order_id: order.id,
    });

    return NextResponse.json({
      success: true,
      payment_id: payment.id,
      checkout_url: `${process.env.NEXT_PUBLIC_APP_URL}/pay/${payment.id}`,
    });
  } catch (err: any) {
    console.error("[create-payment]", err?.message ?? err);

    return NextResponse.json(
      { success: false, message: "Internal Server Error", error: err?.message },
      { status: 500 }
    );
  }
}
