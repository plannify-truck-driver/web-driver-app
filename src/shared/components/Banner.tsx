import { cn } from "@/lib/utils"
import { XIcon } from "lucide-react"
import type { ReactNode } from "react"
import { useTranslation } from "react-i18next"

const VARIANTS = {
  info: "bg-primary/10 text-primary",
  warning: "bg-warning/10 text-warning",
  error: "bg-destructive/10 text-destructive",
  success: "bg-emerald-600/10 text-emerald-700 dark:text-emerald-400",
}

interface BannerProps {
  variant: keyof typeof VARIANTS
  icon: ReactNode
  title?: ReactNode
  /** Format réduit, pour une courte note d'aide sans titre */
  compact?: boolean
  children?: ReactNode
  action?: ReactNode
  onDismiss?: () => void
}

export function Banner({
  variant,
  icon,
  title,
  compact,
  children,
  action,
  onDismiss,
}: BannerProps) {
  const { t } = useTranslation()

  const content = children != null && (
    <div
      className={cn(
        "text-foreground min-w-0 break-words",
        compact ? "text-sm" : "text-base leading-6",
        title != null && "sm:pl-8"
      )}
    >
      {children}
    </div>
  )

  return (
    <div
      className={cn(
        "relative flex flex-col gap-1 rounded-lg border border-current/20",
        compact ? "px-3 py-2.5" : "p-4",
        VARIANTS[variant]
      )}
    >
      <div className={cn("flex gap-2", onDismiss && "pr-6")}>
        <span
          className={cn("shrink-0", compact ? "pt-0.5 [&_svg]:size-4" : "[&_svg]:size-6")}
          aria-hidden
        >
          {icon}
        </span>
        {title != null ? <p className="text-base leading-6 font-bold">{title}</p> : content}
      </div>
      {title != null && content}
      {action != null && <div className="mt-2 sm:pl-8">{action}</div>}
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="text-foreground/70 hover:text-foreground absolute top-3 right-3 cursor-pointer p-1 transition-colors"
          aria-label={t("common.close")}
        >
          <XIcon size={16} />
        </button>
      )}
    </div>
  )
}
