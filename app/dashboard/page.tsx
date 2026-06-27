import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { StatusBadge } from "../components/status-badge"
import { formatNaira, formatDate } from "@/lib/format";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const borrower = await prisma.borrower.findUnique({
    where: { userId: session.user.id },
    include: {
      kyc: true,
      loanApplications: {
        orderBy: { createdAt: "desc" },
        include: {
          loanProduct: true,
          loan: {
            include: {
              schedule: { orderBy: { installmentNumber: "asc" } },
            },
          },
        },
      },
    },
  });

  const kycStatus = borrower?.kyc?.status ?? "NOT_STARTED";
  const isKycApproved = kycStatus === "APPROVED";
  const applications = borrower?.loanApplications ?? [];
  const activeLoans = applications
    .map((a) => a.loan)
    .filter((loan): loan is NonNullable<typeof loan> => !!loan && loan.status === "ACTIVE");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink">
          Welcome back, {session.user.name?.split(" ")[0]}
        </h1>
        <p className="mt-1 text-sm text-slate">Here&rsquo;s where things stand with your loans.</p>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-slate/15 bg-white p-5">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate">Identity verification</p>
          <div className="mt-1.5 flex items-center gap-2">
            <StatusBadge status={kycStatus} />
            {kycStatus === "REJECTED" && borrower?.kyc?.rejectionReason && (
              <span className="text-xs text-rust">{borrower.kyc.rejectionReason}</span>
            )}
          </div>
        </div>

        {isKycApproved ? (
          <Link
            href="/loans/apply"
            className="rounded-lg bg-leaf px-4 py-2 text-sm font-semibold text-white transition hover:bg-forest"
          >
            Apply for a loan
          </Link>
        ) : (
          <Link
            href="/kyc"
            className="rounded-lg bg-forest px-4 py-2 text-sm font-semibold text-white transition hover:bg-forest/90"
          >
            {kycStatus === "NOT_STARTED" ? "Complete KYC" : kycStatus === "REJECTED" ? "Resubmit KYC" : "View KYC"}
          </Link>
        )}
      </div>

      <section>
        <h2 className="font-display text-lg font-semibold text-ink">Active loans</h2>

        {activeLoans.length === 0 ? (
          <p className="mt-3 rounded-xl border border-dashed border-slate/20 bg-white p-6 text-sm text-slate">
            You don&rsquo;t have any active loans yet.
          </p>
        ) : (
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {activeLoans.map((loan) => {
              const nextInstallment = loan.schedule.find((s) => s.status !== "PAID");
              const outstanding = loan.schedule.reduce(
                (sum, s) => sum + Number(s.totalDue) - Number(s.amountPaid),
                0
              );

              return (
                <Link
                  key={loan.id}
                  href={`/loans/${loan.id}`}
                  className="block rounded-xl border border-slate/15 bg-white p-5 transition hover:border-leaf/40"
                >
                  <div className="flex items-baseline justify-between">
                    <p className="font-mono text-lg font-semibold text-ink">{formatNaira(loan.principal)}</p>
                    <StatusBadge status={loan.status} />
                  </div>
                  <p className="mt-1 text-xs text-slate">Outstanding: {formatNaira(outstanding)}</p>
                  {nextInstallment && (
                    <p className="mt-3 text-sm text-ink">
                      Next payment{" "}
                      <span className="font-mono font-medium">{formatNaira(nextInstallment.totalDue)}</span> due{" "}
                      {formatDate(nextInstallment.dueDate)}
                    </p>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold text-ink">Applications</h2>

        {applications.length === 0 ? (
          <p className="mt-3 rounded-xl border border-dashed border-slate/20 bg-white p-6 text-sm text-slate">
            You haven&rsquo;t applied for a loan yet.
          </p>
        ) : (
          <div className="mt-3 overflow-hidden rounded-xl border border-slate/15 bg-white">
            <table className="w-full text-sm">
              <thead className="border-b border-slate/10 bg-mint/40 text-left text-xs uppercase tracking-wide text-slate">
                <tr>
                  <th className="px-5 py-3 font-medium">Product</th>
                  <th className="px-5 py-3 font-medium">Amount</th>
                  <th className="px-5 py-3 font-medium">Term</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Applied</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate/10">
                {applications.map((app) => (
                  <tr key={app.id}>
                    <td className="px-5 py-3 text-ink">{app.loanProduct.name}</td>
                    <td className="px-5 py-3 font-mono text-ink">{formatNaira(app.amountRequested)}</td>
                    <td className="px-5 py-3 text-ink">{app.termMonths} months</td>
                    <td className="px-5 py-3">
                      <StatusBadge status={app.status} />
                    </td>
                    <td className="px-5 py-3 text-slate">{formatDate(app.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}