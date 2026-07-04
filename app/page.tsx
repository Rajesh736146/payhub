import Link from "next/link";

const bullets = [
  "Fast, secure hosted checkout",
  "Modern card-based UX for every screen",
  "Built for SaaS, subscriptions, and digital goods",
];

const features = [
  {
    title: "Lightning checkout",
    text: "A refined, one-click experience that feels native on desktop and mobile.",
  },
  {
    title: "Flexible flows",
    text: "Support subscriptions, one-time purchases, and custom payment journeys.",
  },
  {
    title: "Production ready",
    text: "Razorpay-backed payments with instant verification and polished status screens.",
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      <section className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 text-sm font-medium text-violet-200">
              Modern hosted payments • polished and responsive
            </div>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Turn every payment into a premium experience.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
              PayHub brings a sleek, Vercel-inspired checkout to your product with multi-color gradients, thoughtful spacing, and a mobile-first feel.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/payments"
                className="rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-violet-500/25"
              >
                Explore payments
              </Link>
              <Link
                href="/payments"
                className="rounded-full border border-white/15 bg-white/10 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/20"
              >
                View sample checkout
              </Link>
            </div>
            <ul className="mt-8 space-y-3 text-sm text-slate-300">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-violet-400 to-sky-400" />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>

          <div className="soft-card rounded-[32px] border border-white/10 p-6 sm:p-8">
            <div className="rounded-[24px] border border-white/10 bg-slate-950/45 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Live preview</p>
                  <p className="mt-1 text-xl font-semibold text-white">Premium plan</p>
                </div>
                <div className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-sm text-emerald-300">
                  Secure
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/10 p-5">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Amount</span>
                  <span>₹2,499</span>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm text-slate-300">
                  <span>Processing</span>
                  <span>Instant</span>
                </div>
                <div className="mt-4 h-2 rounded-full bg-slate-800">
                  <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500" />
                </div>
              </div>

              <button className="mt-6 w-full rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25">
                Continue to checkout
              </button>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="soft-card rounded-[24px] border border-white/10 p-6">
              <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
