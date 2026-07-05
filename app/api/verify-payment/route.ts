import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

import { getPaymentByOrderId, updatePaymentStatus } from "@/lib/payment";
import { getApplication } from "@/lib/application";

import { sendCallback } from "@/lib/callback";

export async function POST(req: NextRequest) {
  try {
    const {
      payment_id,
      razorpay_payment_id,
      razorpay_order_id,
      razorpay_signature,
    } = await req.json();

    if (
      !payment_id ||
      !razorpay_payment_id ||
      !razorpay_order_id ||
      !razorpay_signature
    ) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Validate HMAC signature per Razorpay spec:
    // signature = HMAC-SHA256(razorpay_order_id + "|" + razorpay_payment_id, key_secret)
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (
      !crypto.timingSafeEqual(
        Buffer.from(generatedSignature, "hex"),
        Buffer.from(razorpay_signature, "hex")
      )
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid payment signature" },
        { status: 400 }
      );
    }

    const payment = await getPaymentByOrderId(razorpay_order_id);

    if (!payment) {
      return NextResponse.json(
        { success: false, message: "Payment not found" },
        { status: 404 }
      );
    }

    // Idempotency: if already marked SUCCESS, just return the redirect
    if (payment.status === "SUCCESS") {

        const application =
            await getApplication(payment.application_name);

        if (!application) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Application not found",
                },
                {
                    status: 500,
                }
            );
        }

        return NextResponse.json({
            success: true,
            redirect_url: application.success_url,
        });

    }
    const updatedPayment =
    await updatePaymentStatus(
        payment.id,
        "SUCCESS",
        razorpay_payment_id
    );

    const application = await getApplication(payment.application_name);

    if (!application) {
      return NextResponse.json(
        {
          success: false,
          message: "Application configuration not found",
        },
        {
          status: 500,
        }
      );
    }

    if (application) {
        const callbackSent = await sendCallback(
          application.callback_url,
          updatedPayment
        );

        if (!callbackSent) {
          console.error(
            `Callback failed for ${payment.application_name}`
          );
        }    
      }

    const successUrl = application.success_url;

    return NextResponse.json({ success: true, redirect_url: successUrl });
  } catch (error) {
    console.error("[verify-payment]", error);

    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}

function buildSuccessUrl(
  base: string,
  params: Record<string, string | undefined>
) {
  try {
    const url = new URL(base);
    for (const [key, value] of Object.entries(params)) {
      if (value) url.searchParams.set(key, value);
    }
    return url.toString();
  } catch {
    // base was not an absolute URL — append as query string manually
    const qs = new URLSearchParams(
      Object.fromEntries(
        Object.entries(params).filter(([, v]) => Boolean(v)) as [string, string][]
      )
    ).toString();
    return qs ? `${base}?${qs}` : base;
  }
}
