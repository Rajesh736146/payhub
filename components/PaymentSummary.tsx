interface Payment {
  id?: string;
  amount: number;
  currency?: string;
  application_name?: string;
  product_name?: string;
  customer_name?: string;
  customer_email?: string;
  customer_phone?: string;
  reference_id?: string;
  status?: string;
}

interface Props {
  payment: Payment;
}

export default function PaymentSummary({ payment }: Props) {
  const currency = payment.currency?.toUpperCase() ?? "INR";
  const amount = (payment.amount / 100).toFixed(2);

  return (
    <div className="soft-card overflow-hidden rounded-[28px] border border-white/10 p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
            Checkout summary
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            {payment.application_name || "Secure payment"}
          </h2>
        </div>
        <div className="rounded-2xl border border-violet-400/30 bg-violet-500/15 px-3 py-2 text-sm font-medium text-violet-200">
          {currency}
        </div>
      </div>

      <div className="mt-8 grid gap-4 rounded-2xl border border-white/10 bg-slate-950/30 p-4 sm:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Product</p>
          <p className="mt-2 font-medium text-white">{payment.product_name || "Premium plan"}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Reference</p>
          <p className="mt-2 font-medium text-white">{payment.reference_id || payment.id || "N/A"}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Customer</p>
          <p className="mt-2 font-medium text-white">{payment.customer_name || "Guest"}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Status</p>
          <p className="mt-2 font-medium text-emerald-300">{payment.status || "Pending"}</p>
        </div>
      </div>

      <div className="mt-8 flex items-end justify-between gap-4 border-t border-white/10 pt-6">
        <div>
          <p className="text-sm text-slate-400">Total amount</p>
          <p className="text-3xl font-semibold text-white">₹{amount}</p>
        </div>
        <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-slate-300">
          Secure checkout via Razorpay
        </div>
      </div>
    </div>
  );
}
