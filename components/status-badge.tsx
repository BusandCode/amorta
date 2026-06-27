const STATUS_STYLES: Record<string, string> = {
  NOT_STARTED: "bg-slate/10 text-slate",
  SUBMITTED: "bg-amber-100 text-amber-700",
  APPROVED: "bg-mint text-forest",
  REJECTED: "bg-rust/10 text-rust",
  PENDING: "bg-amber-100 text-amber-700",
  UNDER_REVIEW: "bg-amber-100 text-amber-700",
  CANCELLED: "bg-slate/10 text-slate",
  PENDING_DISBURSEMENT: "bg-amber-100 text-amber-700",
  ACTIVE: "bg-mint text-forest",
  CLOSED: "bg-slate/10 text-slate",
  DEFAULTED: "bg-rust/10 text-rust",
  PARTIAL: "bg-amber-100 text-amber-700",
  PAID: "bg-mint text-forest",
  OVERDUE: "bg-rust/10 text-rust",
};

const STATUS_LABELS: Record<string, string> = {
  NOT_STARTED: "Not started",
  SUBMITTED: "Under review",
  UNDER_REVIEW: "Under review",
  PENDING_DISBURSEMENT: "Pending disbursement",
};

export function StatusBadge({ status }: { status: string }) {
  const style = STATUS_STYLES[status] ?? "bg-slate/10 text-slate";
  const label = STATUS_LABELS[status] ?? status.replace(/_/g, " ").toLowerCase();

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium capitalize ${style}`}>
      {label}
    </span>
  );
}