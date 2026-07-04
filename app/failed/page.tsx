import Link from "next/link";
import { getPayment } from "@/lib/payment";

interface Props {
  searchParams: Promise<{
    payment_id?: string;
    reason?: string;
    error_code?: string;
  }>;
}

export default async function FailedPage({ searchParams }: Props) {
  const params = await searchParams;
  const paymentId = params.payment_id;
  const reason = params.reason;
  const errorCode = params.error_code;

  // Try to fetch original payment for a retry link
  let payment = null;
  if (paymentId) {
    try {
      payment = await getPayment(paymentId);
    } catch {
      // Non-critical, ignore
    }
  }

  const retryHref = payment?.id ? `/pay/${payment.id}` : "/";

  return (
    <main className="flex-1">
      <section className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="soft-card w-full rounded-[32px] border border-rose-400/20 p-8 text-center sm:p-10">
          {/* Icon */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-500/15 ring-1 ring-rose-400/20">
            <svg
              className="h-8 w-8 text-rose-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>

          <h1 className="mt-6 text-3xl font-semibold text-white sm:text-4xl">
            Payment could not be completed
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            {reason
              ? reason
              : "Something interrupted the transaction. Please try again or reach out for support."}
          </p>

          {/* Error details */}
          {(paymentId || errorCode) && (
            <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/40 p-5 text-left text-sm">
              <p className="font-semibold uppercase tracking-[0.15em] text-slate-400 text-xs">
                Error details
              </p>
              <dl className="mt-4 space-y-3 text-slate-300">
                {errorCode && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-500">Error code</dt>
                    <dd className="font-mono text-xs text-rose-300">{errorCode}</dd>
                  </div>
                )}
                {paymentId && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-500">Payment ID</dt>
                    <dd className="font-mono text-xs text-white break-all text-right">
                      {paymentId}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href={retryHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:shadow-xl"
            >
              {payment ? "Try again" : "Return home"}
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Go home
            </Link>
          </div>

          <p className="mt-6 text-xs text-slate-500">
            Need help?{" "}
            <a
              href="mailto:support@payhub.dev"
              className="text-violet-400 hover:underline"
            >
              Contact support
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
