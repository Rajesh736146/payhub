"use client";

import { useState } from "react";
import { Spinner } from "@/components/Loading";

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface Payment {
  id: string;
  amount: number;
  currency: string;
  razorpay_order_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  product_name?: string;
  application_name?: string;
  failure_url?: string;
}

interface Props {
  payment: Payment;
}

export default function PayButton({ payment }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const displayAmount = `₹${(payment.amount / 100).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
  })}`;

  const handlePayment = async () => {
    setLoading(true);
    setError(null);

    try {
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        // amount is intentionally omitted here — when order_id is provided,
        // Razorpay derives the amount from the order. Passing it separately
        // caused a double-display bug.
        currency: payment.currency ?? "INR",
        name: payment.application_name ?? "PayHub",
        description: payment.product_name ?? "Secure checkout",
        order_id: payment.razorpay_order_id,
        prefill: {
          name: payment.customer_name,
          email: payment.customer_email,
          contact: payment.customer_phone,
        },
        notes: {
          payment_id: payment.id,
        },
        theme: {
          color: "#8b5cf6",
          hide_topbar: false,
        },
        handler: async function (response: {
          razorpay_payment_id: string;
          razorpay_order_id: string;
          razorpay_signature: string;
        }) {
          try {
            const res = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                payment_id: payment.id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const result = await res.json();

            if (result.success) {
              window.location.href = result.redirect_url;
            } else {
              setError(result.message ?? "Payment verification failed.");
            }
          } catch {
            setError("Failed to verify payment. Please contact support.");
          }
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
            // Redirect to failure URL if the user dismisses the modal
            if (payment.failure_url) {
              window.location.href = `${payment.failure_url}?payment_id=${payment.id}&reason=dismissed`;
            }
          },
          escape: true,
          backdropclose: false,
          animation: true,
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response: any) {
        setLoading(false);
        const reason =
          response?.error?.description ?? "Payment could not be processed.";
        setError(reason);
        // Redirect to the failure URL with context
        if (payment.failure_url) {
          const params = new URLSearchParams({
            payment_id: payment.id,
            reason,
            error_code: response?.error?.code ?? "",
          });
          window.location.href = `${payment.failure_url}?${params.toString()}`;
        }
      });

      razorpay.open();
    } catch (err) {
      setError("Could not open checkout. Please refresh and try again.");
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      {error && (
        <div className="rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-300">
          <p className="font-semibold">Payment error</p>
          <p className="mt-1 text-rose-400">{error}</p>
        </div>
      )}

      <button
        onClick={handlePayment}
        disabled={loading}
        className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500 px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:shadow-xl hover:shadow-violet-500/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-500 disabled:cursor-not-allowed disabled:opacity-75"
      >
        {loading ? (
          <>
            <Spinner size="sm" />
            <span>Preparing checkout…</span>
          </>
        ) : (
          <span>Pay {displayAmount}</span>
        )}
      </button>

      <p className="text-center text-xs text-slate-500">
        Secured by{" "}
        <span className="font-medium text-slate-400">Razorpay</span> · PCI-DSS
        compliant · 256-bit TLS
      </p>
    </div>
  );
}
