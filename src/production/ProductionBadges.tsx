/**
 * Status badges and the modal shell used by the production sections.
 */
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

export function MonthPill({
  status,
}: {
  status: "submitted" | "due" | "upcoming";
}) {
  const { t } = useTranslation();
  const cls =
    status === "submitted"
      ? "bg-[#E4F6EB] text-[#1B8F45]"
      : status === "due"
        ? "bg-[#FDE7E7] text-[#B65151]"
        : "bg-[#EEF2EC] text-asm-muted";
  const label =
    status === "submitted"
      ? t("submitted", "Submitted")
      : status === "due"
        ? t("due", "Due")
        : t("upcoming", "Upcoming");
  return (
    <span
      className={`inline-flex items-center px-2 sm:px-2.5 lg:px-3.5 py-0.5 sm:py-1 rounded-full text-xs sm:text-sm lg:text-base font-medium whitespace-nowrap ${cls}`}
    >
      {label}
    </span>
  );
}

export function AnnualStatusBadge({
  calculated,
  className = "",
}: {
  calculated: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${calculated ? "bg-asm-tint text-[#147A3A]" : "bg-[#FFF4E6] text-[#A35F00]"} ${className}`}
    >
      {calculated ? "Calculated" : "Pending"}
    </span>
  );
}

/** Full-screen overlay dialog with the teal header used by the stage and annual detail views. */
export function DetailModal({
  titleId,
  eyebrow,
  title,
  onClose,
  children,
}: {
  titleId: string;
  eyebrow: string;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl bg-[#F5FAF7] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#00A08A] text-white px-6 py-5 flex items-start justify-between gap-3">
          <div className="flex flex-col">
            <p className="text-base">{eyebrow}</p>
            <h2 id={titleId} className="text-3xl font-semibold leading-tight">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1 rounded hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
          >
            <X size={24} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
