import { notFound } from "next/navigation";
import Link from "next/link";
import { getPayment } from "@/lib/payment";
import PayButton from "@/components/PayButton";
import PaymentSummary from "@/components/PaymentSummary";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PayPage({ params }: PageProps) {
  const { id } = await params;

  const payment = await getPayment(id);

  if (!payment) {
    notFound();
  }

  // If already paid, show a friendly message instead of the checkout form
  if (payment.status === "SUCCESS") {
    return (
      <main className="flex-1">
        <section className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="soft-card w-full rounded-[32px] border border-emerald-400/20 p-8 text-center sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 ring-1 ring-emerald-400/20">
              <svg
                className="h-8 w-8 text-emerald-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="mt-6 text-2xl font-semibold text-white">
              This payment has already been completed
            </h1>
            <p className="mt-3 text-slate-300">
              {payment.product_name} · {payment.application_name}
            </p>
            <Link
              href="/"
              className="mt-8 inline-flex rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25"
            >
              Return home
            </Link>
          </div>
        </section>
      </main>
    );
  }

  // If previously failed, show a retry prompt
  if (payment.status === "FAILED") {
    return (
      <main className="flex-1">
        <section className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="soft-card w-full rounded-[32px] border border-rose-400/20 p-8 text-center sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-500/15 ring-1 ring-rose-400/20">
              <svg
                className="h-8 w-8 text-rose-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h1 className="mt-6 text-2xl font-semibold text-white">
              This payment has already failed
            </h1>
            <p className="mt-3 text-slate-300">
              Please contact {payment.application_name} to request a new checkout link.
            </p>
            <Link
              href="/"
              className="mt-8 inline-flex rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Return home
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="flex-1">
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
        {/* Left: context */}
        <div className="space-y-6">
          <div className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-sm font-medium text-sky-200">
            Secure hosted checkout
          </div>
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Finish your purchase with confidence.
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-300">
              A refined payment experience designed to feel premium on any
              device, with clear details and a fast path to confirmation.
            </p>
          </div>
          <div className="grid gap-3 rounded-[24px] border border-white/10 bg-slate-950/35 p-5 text-sm text-slate-300 sm:grid-cols-2">
            <div>
              <p className="font-semibold text-white">Protected by Razorpay</p>
              <p className="mt-1 text-slate-400">
                PCI-safe flows and instant confirmation.
              </p>
            </div>
            <div>
              <p className="font-semibold text-white">Mobile ready</p>
              <p className="mt-1 text-slate-400">
                Responsive by design for every screen size.
              </p>
            </div>
            <div>
              <p className="font-semibold text-white">256-bit TLS</p>
              <p className="mt-1 text-slate-400">
                End-to-end encryption on every transaction.
              </p>
            </div>
            <div>
              <p className="font-semibold text-white">Instant receipt</p>
              <p className="mt-1 text-slate-400">
                Confirmation sent straight to your inbox.
              </p>
            </div>
          </div>
        </div>

        {/* Right: checkout card */}
        <div className="space-y-4">
          <PaymentSummary payment={payment} />
          <PayButton payment={payment} />
        </div>
      </section>
    </main>
  );
}
