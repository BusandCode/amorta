import Link from "next/link";

const APP_NAME = "Loan Manager";

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-forest px-12 py-10 text-paper lg:flex">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight">
          {APP_NAME}
        </Link>

        <div className="space-y-6">
          <p className="font-display text-3xl font-medium leading-tight">
            Every repayment,
            <br />
            mapped before it&rsquo;s due.
          </p>
          <p className="max-w-sm text-sm text-paper/70">
            Apply once, see the full schedule up front — principal, interest, and every due date laid out before you sign.
          </p>
        </div>

        <svg viewBox="0 0 400 140" className="h-32 w-full max-w-sm text-leaf" fill="none">
          <path d="M0 120 C 80 110, 160 70, 400 10" stroke="currentColor" strokeWidth="2" opacity="0.9" />
          <path d="M0 30 C 80 50, 160 90, 400 130" stroke="currentColor" strokeWidth="2" opacity="0.4" />
          <text x="0" y="20" fontFamily="var(--font-mono)" fill="currentColor" fontSize="10" opacity="0.6">
            interest
          </text>
          <text x="338" y="125" fontFamily="var(--font-mono)" fill="currentColor" fontSize="10" opacity="0.9">
            principal
          </text>
        </svg>
      </aside>

      <main className="flex items-center justify-center px-6 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <p className="mb-8 font-display text-lg font-semibold text-forest lg:hidden">{APP_NAME}</p>
          <h1 className="font-display text-2xl font-semibold text-ink">{title}</h1>
          <p className="mt-2 text-sm text-slate">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </main>
    </div>
  );
}