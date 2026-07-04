import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getPaymentByOrderId, updatePaymentStatus } from "@/lib/payment";

/**
 * Razorpay Webhook Handler
 *
 * Razorpay sends a POST with JSON body and an X-Razorpay-Signature header.
 * Signature = HMAC-SHA256(raw_body, RAZORPAY_WEBHOOK_SECRET)
 *
 * Configure RAZORPAY_WEBHOOK_SECRET in your Razorpay dashboard under:
 * Settings → Webhooks → Create Webhook → Secret
 */
export async function POST(req: NextRequest) {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

  if (!webhookSecret) {
    console.error("[webhook] RAZORPAY_WEBHOOK_SECRET not set");
    return NextResponse.json(
      { success: false, message: "Webhook secret not configured" },
      { status: 500 }
    );
  }

  // Read raw body for signature verification
  const rawBody = await req.text();
  const signature = req.headers.get("x-razorpay-signature");

  if (!signature) {
    return NextResponse.json(
      { success: false, message: "Missing signature header" },
      { status: 400 }
    );
  }

  // Verify webhook signature
  const expectedSignature = crypto
    .createHmac("sha256", webhookSecret)
    .update(rawBody)
    .digest("hex");

  const isValid = crypto.timingSafeEqual(
    Buffer.from(expectedSignature, "hex"),
    Buffer.from(signature, "hex")
  );

  if (!isValid) {
    console.warn("[webhook] Invalid signature received");
    return NextResponse.json(
      { success: false, message: "Invalid signature" },
      { status: 400 }
    );
  }

  let event: { event: string; payload: any };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const eventType: string = event.event;
  const payload = event.payload;

  try {
    switch (eventType) {
      case "payment.captured": {
        const paymentEntity = payload?.payment?.entity;
        const orderId = paymentEntity?.order_id;
        const razorpayPaymentId = paymentEntity?.id;

        if (orderId && razorpayPaymentId) {
          const payment = await getPaymentByOrderId(orderId);
          if (payment && payment.status !== "SUCCESS") {
            await updatePaymentStatus(payment.id, "SUCCESS", razorpayPaymentId);
            console.log(`[webhook] payment.captured → payment ${payment.id} marked SUCCESS`);
          }
        }
        break;
      }

      case "payment.failed": {
        const paymentEntity = payload?.payment?.entity;
        const orderId = paymentEntity?.order_id;
        const razorpayPaymentId = paymentEntity?.id;

        if (orderId) {
          const payment = await getPaymentByOrderId(orderId);
          if (payment && payment.status === "PENDING") {
            await updatePaymentStatus(payment.id, "FAILED", razorpayPaymentId ?? "");
            console.log(`[webhook] payment.failed → payment ${payment.id} marked FAILED`);
          }
        }
        break;
      }

      case "order.paid": {
        // Fired when full order amount is paid (useful for deferred capture flows)
        const orderEntity = payload?.order?.entity;
        const orderId = orderEntity?.id;
        const paymentEntity = payload?.payment?.entity;
        const razorpayPaymentId = paymentEntity?.id;

        if (orderId && razorpayPaymentId) {
          const payment = await getPaymentByOrderId(orderId);
          if (payment && payment.status !== "SUCCESS") {
            await updatePaymentStatus(payment.id, "SUCCESS", razorpayPaymentId);
            console.log(`[webhook] order.paid → payment ${payment.id} marked SUCCESS`);
          }
        }
        break;
      }

      default:
        // Acknowledge unhandled events without error so Razorpay stops retrying
        console.log(`[webhook] Unhandled event: ${eventType}`);
    }
  } catch (err) {
    console.error("[webhook] Error processing event:", eventType, err);
    // Return 500 so Razorpay retries delivery
    return NextResponse.json(
      { success: false, message: "Error processing webhook" },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true });
}
