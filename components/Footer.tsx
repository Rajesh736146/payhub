export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/70">
      <div className="mx-auto flex flex-col gap-3 px-4 py-6 text-sm text-slate-400 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>© 2026 PayHub. Crafted for high-converting payments.</p>
        <div className="flex items-center gap-4">
          <span>Secure</span>
          <span>Fast</span>
          <span>Responsive</span>
        </div>
      </div>
    </footer>
  );
}
