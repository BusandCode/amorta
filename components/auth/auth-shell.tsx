import Link from "next/link";

const APP_NAME = "Amorta";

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
        <div>
          <Link href="/" className="font-display text-xl font-semibold tracking-tight">
            {APP_NAME}
          </Link>
          <p className="mt-1 text-xs text-paper/50 font-mono">Smart Lending</p>
        </div>

        <div className="space-y-8">
          <div className="space-y-6">
            <p className="font-display text-3xl font-medium leading-tight">
              Every repayment,
              <br />
              mapped before it&rsquo;s due.
            </p>
            <p className="max-w-sm text-sm text-paper/70 leading-relaxed">
              Apply once, see the full schedule up front — principal, interest, and every due date laid out before you sign. No surprises. No guesswork. Just clarity from day one.
            </p>
          </div>

          <div className="space-y-3 border-t border-paper/10 pt-6">
            <div className="flex items-start gap-3">
              <span className="text-leaf text-lg">✓</span>
              <div>
                <p className="text-sm font-medium">Full amortization preview</p>
                <p className="text-xs text-paper/50">See exactly what you owe, when</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-leaf text-lg">✓</span>
              <div>
                <p className="text-sm font-medium">Principal vs. interest breakdown</p>
                <p className="text-xs text-paper/50">Track how each payment reduces your balance</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-leaf text-lg">✓</span>
              <div>
                <p className="text-sm font-medium">Due date calendar view</p>
                <p className="text-xs text-paper/50">Never miss a payment with your full schedule</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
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
          <p className="text-xs text-paper/30 font-mono">
            Visualizing your loan journey — from first payment to final balance
          </p>
        </div>
      </aside>

      <main className="flex items-center justify-center px-6 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <p className="font-display text-lg font-semibold text-forest lg:hidden">{APP_NAME}</p>
            <p className="text-xs text-slate lg:hidden -mt-0.5">smart lending, simplified</p>
          </div>
          <h1 className="font-display text-2xl font-semibold text-ink">{title}</h1>
          <p className="mt-2 text-sm text-slate leading-relaxed">{subtitle}</p>
          <div className="mt-8">{children}</div>

          <div className="mt-8 border-t border-slate/10 pt-6">
            <p className="text-xs text-slate/50 text-center">
              By continuing, you agree to our{" "}
              <Link href="/terms" className="text-forest hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-forest hover:underline">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}