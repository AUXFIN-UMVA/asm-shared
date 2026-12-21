// ── Widget ────────────────────────────────────────────────────────────────────

export function Widget({
  title,
  subtitle,
  children,
  headerAction,
}: {
  title: string
  subtitle?: string
  children: React.ReactNode
  interactionsEnabled?: boolean
  headerAction?: React.ReactNode
}) {
  return (
    <div
      role="region"
      aria-label={title}
      className="bg-white rounded-xl shadow-elevation-1 h-full flex flex-col overflow-hidden"
    >
      <div className="drag-handle flex items-center justify-between px-4 py-3 border-b border-gray-100 select-none cursor-default shrink-0 gap-2 flex-wrap">
        <div className="flex items-baseline gap-2 min-w-0">
          <h3 className="text-b3 font-semibold text-black shrink-0">{title}</h3>
          {subtitle && (
            <p className="text-[11px] text-grey whitespace-nowrap shrink-0">{subtitle}</p>
          )}
        </div>
        {headerAction && <div className="flex flex-wrap gap-2 shrink-0">{headerAction}</div>}
      </div>
      <div className="flex-1 p-4 flex flex-col min-h-0">{children}</div>
    </div>
  )
}
