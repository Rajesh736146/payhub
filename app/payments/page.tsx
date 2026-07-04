import Link from "next/link";
import { getPayments } from "@/lib/payment";
import PaymentCard from "@/components/PaymentCard";
import { PaymentCardSkeleton } from "@/components/Loading";
import { Suspense } from "react";

async function PaymentsList() {
  let payments: Awaited<ReturnType<typeof getPayments>> = [];

  try {
    payments = await getPayments(50);
  } catch {
    return (
      <div className="rounded-2xl border border-rose-400/20 bg-rose-500/10 p-6 text-sm text-rose-300">
        Could not load payments. Check your database connection and try again.
      </div>
    );
  }

  if (payments.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-10 text-center">
        <p className="text-slate-400">No payments yet.</p>
        <p className="mt-2 text-sm text-slate-500">
          Payments created via the API will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {payments.map((payment) => (
        <PaymentCard key={payment.id} payment={payment} />
      ))}
    </div>
  );
}

function SkeletonList() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <PaymentCardSkeleton key={i} />
      ))}
    </div>
  );
}

export default async function PaymentsPage() {
  // These stats require actual DB queries; we fetch them in parallel with the list
  let stats = { success: 0, pending: 0 };

  try {
    const payments = await getPayments(500);
    stats.success = payments.filter((p) => p.status === "SUCCESS").length;
    stats.pending = payments.filter((p) => p.status === "PENDING").length;
  } catch {
    // Non-critical, leave at zero
  }

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="soft-card rounded-[32px] border border-white/10 p-8 sm:p-10">
          {/* Header */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                Payments hub
              </p>
              <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                All transactions
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                A live view of every payment created through the API — track
                status, customer details, and amounts in one place.
              </p>
            </div>
            <Link
              href="/"
              className="shrink-0 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Back home
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                label: "Successful payments",
                value: stats.success.toString(),
                color: "text-emerald-300",
              },
              {
                label: "Pending payments",
                value: stats.pending.toString(),
                color: "text-amber-300",
              },
              {
                label: "Avg. checkout time",
                value: "< 30s",
                color: "text-sky-300",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-slate-950/40 p-5"
              >
                <p className="text-sm text-slate-400">{stat.label}</p>
                <p className={`mt-3 text-2xl font-semibold ${stat.color}`}>
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Transaction list */}
          <div className="mt-10">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                Recent transactions
              </h2>
            </div>
            <Suspense fallback={<SkeletonList />}>
              <PaymentsList />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
