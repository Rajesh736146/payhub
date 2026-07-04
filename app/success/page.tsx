import Link from "next/link";

interface Props {
  searchParams: Promise<{
    payment_id?: string;
    order_id?: string;
    reference?: string;
  }>;
}

export default async function SuccessPage({ searchParams }: Props) {
  const params = await searchParams;
  const paymentId = params.payment_id;
  const orderId = params.order_id;
  const reference = params.reference;

  return (
    <main className="flex-1">
      <section className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="soft-card w-full rounded-[32px] border border-emerald-400/20 p-8 text-center sm:p-10">
          {/* Icon */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 ring-1 ring-emerald-400/20">
            <svg
              className="h-8 w-8 text-emerald-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h1 className="mt-6 text-3xl font-semibold text-white sm:text-4xl">
            Payment successful
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            Thank you! Your payment was received and a confirmation is on its
            way to your inbox.
          </p>

          {/* Details */}
          {(paymentId || orderId || reference) && (
            <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/40 p-5 text-left text-sm">
              <p className="font-semibold uppercase tracking-[0.15em] text-slate-400 text-xs">
                Transaction details
              </p>
              <dl className="mt-4 space-y-3 text-slate-300">
                {paymentId && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-500">Payment ID</dt>
                    <dd className="font-mono text-xs text-white break-all text-right">
                      {paymentId}
                    </dd>
                  </div>
                )}
                {orderId && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-500">Order ID</dt>
                    <dd className="font-mono text-xs text-white break-all text-right">
                      {orderId}
                    </dd>
                  </div>
                )}
                {reference && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-500">Reference</dt>
                    <dd className="font-mono text-xs text-white break-all text-right">
                      {reference}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:shadow-xl"
            >
              Return home
            </Link>
            <Link
              href="/payments"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              View payments
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
