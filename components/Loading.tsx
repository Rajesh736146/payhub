export function Spinner({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dims =
    size === "sm" ? "h-4 w-4" : size === "lg" ? "h-10 w-10" : "h-6 w-6";

  return (
    <svg
      className={`${dims} animate-spin text-violet-400`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

export function PaymentCardSkeleton() {
  return (
    <div className="soft-card animate-pulse rounded-2xl border border-white/10 p-5">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-3 w-28 rounded-full bg-white/10" />
          <div className="h-4 w-40 rounded-full bg-white/15" />
        </div>
        <div className="h-7 w-20 rounded-full bg-white/10" />
      </div>
      <div className="mt-4 flex gap-4">
        <div className="h-3 w-24 rounded-full bg-white/10" />
        <div className="h-3 w-24 rounded-full bg-white/10" />
      </div>
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Spinner size="lg" />
        <p className="text-sm text-slate-400">Loading…</p>
      </div>
    </div>
  );
}
