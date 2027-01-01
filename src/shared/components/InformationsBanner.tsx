import { cn } from "@/lib/utils"
import { getInformationMessage } from "@/shared/functions/getInformationMessage"
import { getInformationPeriod } from "@/shared/functions/getInformationPeriod"
import { getVisibleInformations } from "@/shared/functions/getVisibleInformations"
import { replaceInformationVariables } from "@/shared/functions/replaceInformationVariables"
import type { Driver } from "@/shared/models/driver"
import type { Information } from "@/shared/queries/informations/informations.types"
import { InfoIcon, TriangleAlertIcon } from "lucide-react"
import { useMemo } from "react"
import { useTranslation } from "react-i18next"

interface InformationsBannerProps {
  informations: Information[]
  driver: Driver
}

export function InformationsBanner({ informations, driver }: InformationsBannerProps) {
  const { t, i18n } = useTranslation()

  const now = useMemo(() => new Date(), [])
  const visibleInformations = getVisibleInformations(informations, now)

  if (visibleInformations.length === 0) return null

  return (
    <div className="flex flex-col gap-3">
      {visibleInformations.map((information, index) => {
        const rawMessage = getInformationMessage(information, i18n.language)
        if (!rawMessage) return null

        const message = replaceInformationVariables(rawMessage, driver)

        const isWarning = information.type === "WARNING"
        const period = information.show_dates
          ? getInformationPeriod(information, i18n.language, t)
          : null

        const Icon = isWarning ? TriangleAlertIcon : InfoIcon

        return (
          <div
            key={`${information.start_at}-${index}`}
            className={cn(
              "flex flex-col gap-1 p-4",
              isWarning ? "bg-[#c1570b]/10 text-[#c1570b]" : "bg-primary/10 text-primary"
            )}
          >
            <div className="flex gap-2">
              <Icon className="size-6 shrink-0" aria-hidden />
              <p className="text-base leading-6 font-bold">
                {t(
                  isWarning
                    ? "pages.account.informations.warning-label"
                    : "pages.account.informations.info-label"
                )}
              </p>
            </div>
            {period != null && (
              <p className="text-muted-foreground text-xs leading-5 sm:pl-8">{period}</p>
            )}
            <p className="text-foreground text-base leading-6 break-words whitespace-pre-line sm:pl-8">
              {message}
            </p>
          </div>
        )
      })}
    </div>
  )
}
