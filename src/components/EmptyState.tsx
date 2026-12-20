import Link from "next/link";

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  icon,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="surface-card flex flex-col items-start gap-3 p-6 md:p-8">
      {icon && (
        <div className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#E5E7EB] bg-[#F7F8FA] text-[#475467]">
          {icon}
        </div>
      )}
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-[#101828]">{title}</h3>
        <p className="max-w-xl text-sm leading-relaxed text-[#667085]">
          {description}
        </p>
      </div>
      {actionLabel && actionHref && (
        <Link href={actionHref} className="btn-secondary mt-1">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
