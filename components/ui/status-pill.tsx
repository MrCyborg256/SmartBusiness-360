export function StatusPill({ status }: { status: string }) {
  const className = status === "Active" || status === "Paid" || status === "Healthy" || status === "Resolved" ? "pill-green"
    : status === "Pending" || status === "On leave" || status === "Lead" || status === "Review" ? "pill-yellow"
    : status === "Overdue" || status === "High" || status === "Action needed" ? "pill-red"
    : status === "Draft" || status === "Info" ? "pill-gray" : "pill-blue";
  return <span className={`pill ${className}`}>{status}</span>;
}
