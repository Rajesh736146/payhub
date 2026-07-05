export async function sendCallback(
  callbackUrl: string,
  payment: any
): Promise<boolean> {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(callbackUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      signal: controller.signal,
      body: JSON.stringify({
        event: "payment.success",

        payment_id: payment.id,

        application_name: payment.application_name,

        reference_id: payment.reference_id,

        product_name: payment.product_name,

        amount: payment.amount,

        currency: payment.currency,

        status: payment.status,

        customer_name: payment.customer_name,

        customer_email: payment.customer_email,

        customer_phone: payment.customer_phone,

        razorpay_order_id: payment.razorpay_order_id,

        razorpay_payment_id: payment.razorpay_payment_id,

        metadata: payment.metadata,

        created_at: payment.created_at,

        updated_at: payment.updated_at,
      }),
    });

    clearTimeout(timeout);

    if (!response.ok) {
      console.error(
        `[Callback] Failed (${response.status}) -> ${callbackUrl}`
      );
      return false;
    }

    console.log(
      `[Callback] Success -> ${callbackUrl}`
    );

    return true;
  } catch (error: any) {
    clearTimeout(timeout);

    if (error.name === "AbortError") {
      console.error(
        `[Callback] Timeout (5s) -> ${callbackUrl}`
      );
    } else {
      console.error(
        "[Callback] Error:",
        error
      );
    }

    return false;
  }
}