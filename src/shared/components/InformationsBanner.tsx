import { Banner } from "@/shared/components/Banner"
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

        return (
          <Banner
            key={`${information.start_at}-${index}`}
            variant={isWarning ? "warning" : "info"}
            icon={isWarning ? <TriangleAlertIcon /> : <InfoIcon />}
            title={t(
              isWarning
                ? "pages.account.informations.warning-label"
                : "pages.account.informations.info-label"
            )}
          >
            {period != null && <p className="text-muted-foreground text-xs leading-5">{period}</p>}
            <p className="whitespace-pre-line">{message}</p>
          </Banner>
        )
      })}
    </div>
  )
}
