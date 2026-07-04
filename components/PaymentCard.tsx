import Link from "next/link";

interface Payment {
  id: string;
  application_name: string;
  product_name: string;
  reference_id: string;
  amount: number;
  currency: string;
  customer_name: string;
  customer_email: string;
  status: "PENDING" | "SUCCESS" | "FAILED" | string;
  created_at: string;
}

interface Props {
  payment: Payment;
}

const statusConfig: Record<string, { label: string; classes: string }> = {
  SUCCESS: {
    label: "Success",
    classes:
      "border-emerald-400/30 bg-emerald-500/15 text-emerald-300",
  },
  PENDING: {
    label: "Pending",
    classes:
      "border-amber-400/30 bg-amber-500/15 text-amber-300",
  },
  FAILED: {
    label: "Failed",
    classes:
      "border-rose-400/30 bg-rose-500/15 text-rose-300",
  },
};

function StatusBadge({ status }: { status: string }) {
  const cfg = statusConfig[status] ?? {
    label: status,
    classes: "border-white/20 bg-white/10 text-slate-300",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${cfg.classes}`}
    >
      {cfg.label}
    </span>
  );
}

function formatAmount(amount: number, currency: string) {
  const symbol = currency?.toUpperCase() === "INR" ? "₹" : currency + " ";
  return `${symbol}${(amount / 100).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
  })}`;
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export default function PaymentCard({ payment }: Props) {
  return (
    <div className="soft-card group rounded-2xl border border-white/10 p-5 transition hover:border-white/20">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">
            {payment.application_name}
          </p>
          <p className="mt-0.5 truncate text-xs text-slate-400">
            {payment.product_name}
          </p>
        </div>
        <StatusBadge status={payment.status} />
      </div>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1 text-xs text-slate-400">
          <p>
            <span className="text-slate-300">{payment.customer_name}</span>
            {payment.customer_email ? ` · ${payment.customer_email}` : ""}
          </p>
          <p>
            Ref:{" "}
            <span className="font-mono text-slate-300">
              {payment.reference_id || payment.id}
            </span>
          </p>
          <p>{formatDate(payment.created_at)}</p>
        </div>

        <div className="text-right">
          <p className="text-xl font-semibold text-white">
            {formatAmount(payment.amount, payment.currency)}
          </p>
          {payment.status === "PENDING" && (
            <Link
              href={`/pay/${payment.id}`}
              className="mt-1 inline-block text-xs text-violet-400 underline-offset-2 hover:underline"
            >
              Open checkout →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
