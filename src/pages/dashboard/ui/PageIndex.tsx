import { Banner } from "@/shared/components/Banner"
import type { Workday } from "@/shared/models/workday"
import type { PeriodOfTime } from "../feature/PageIndexFeature"
import { PeriodSelector } from "@/shared/components/PeriodSelector"
import { Trans, useTranslation } from "react-i18next"
import type { UseFormReturn } from "react-hook-form"
import type z from "zod"
import type { endWorkdayRestSchema } from "@/shared/zod/end-workday-rest"
import { EndWorkdayRestDialog } from "../../../shared/components/EndWorkdayRestDialog"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/Dialog"
import { StatWorkedDays } from "@/shared/components/statistics/StatWorkedDays"
import { StatTotalWorkedHours } from "@/shared/components/statistics/StatTotalWorkedHour"
import { Skeleton } from "@/shared/components/ui/Skeleton"
import { ActionButton } from "@/shared/components/ActionButton"
import { WorkdayRecap } from "@/shared/components/WorkdayRecap"
import { WorkdayTable } from "@/shared/components/WorkdayTable"
import { Button } from "@/shared/components/ui/Button"
import { Link } from "@tanstack/react-router"
import { CircleAlertIcon, CoffeeIcon, LockIcon, RefreshCwIcon, X } from "lucide-react"
import { StatOvernightRest } from "@/shared/components/statistics/StatOvernightRest"
import { InstallBanner, InstallDrawer } from "@/shared/components/InstallBanner"

interface PageDashboardIndexProps {
  workdays: Workday[]
  todayWorkday: Workday | null
  period: PeriodOfTime
  isPeriodWorkdaysLoading: boolean
  isMonthWorkdaysLoading: boolean
  isTodayWorkdayLoading: boolean
  showRestPeriodSuggestion: boolean
  onDismissRestPeriodSuggestion: () => void
  isCreatingWorkday: boolean
  isUpdatingWorkday: boolean
  isDeletingWorkday: boolean
  error: Error | null
  onRetry: () => void
  isRetrying: boolean
  totalWorkingTime: string
  onPreviousPeriod: () => void
  onNextPeriod: () => void
  canEndWorkday: boolean
  onStartWorkday: () => void
  onEndWorkday: () => void
  onDeleteWorkday: () => void
  isEndWorkdayRestDialogOpen: boolean
  hasAutomatedBreak: boolean
  endWorkdayRestForm: UseFormReturn<z.infer<typeof endWorkdayRestSchema>>
  onEndWorkdayRestDialogClose: () => void
  onConfirmEndWorkday: (values: z.infer<typeof endWorkdayRestSchema>) => void
  onDontShowEndWorkdayRestDialogAgain: () => void
  isEndWorkdayRestDialogDismissedInfoOpen: boolean
  onCloseEndWorkdayRestDialogDismissedInfo: () => void
  showDocumentGeneratedError: boolean
  onDismissDocumentGeneratedError: () => void
  isCreationLimitReached: boolean
  showInstallBanner: boolean
  onDismissInstallBanner: () => void
  isInstallDrawerOpen: boolean
  onCloseInstallDrawer: () => void
}

export default function PageDashboardIndex({
  workdays,
  todayWorkday,
  period,
  isPeriodWorkdaysLoading,
  isMonthWorkdaysLoading,
  isTodayWorkdayLoading,
  showRestPeriodSuggestion,
  onDismissRestPeriodSuggestion,
  isCreatingWorkday,
  isUpdatingWorkday,
  isDeletingWorkday,
  error,
  onRetry,
  isRetrying,
  totalWorkingTime,
  onPreviousPeriod,
  onNextPeriod,
  canEndWorkday,
  onStartWorkday,
  onEndWorkday,
  onDeleteWorkday,
  isEndWorkdayRestDialogOpen,
  hasAutomatedBreak,
  endWorkdayRestForm,
  onEndWorkdayRestDialogClose,
  onConfirmEndWorkday,
  onDontShowEndWorkdayRestDialogAgain,
  isEndWorkdayRestDialogDismissedInfoOpen,
  onCloseEndWorkdayRestDialogDismissedInfo,
  showDocumentGeneratedError,
  onDismissDocumentGeneratedError,
  isCreationLimitReached,
  showInstallBanner,
  onDismissInstallBanner,
  isInstallDrawerOpen,
  onCloseInstallDrawer,
}: PageDashboardIndexProps) {
  const { t, i18n } = useTranslation()

  if (error) {
    return (
      <div
        role="alert"
        className="flex flex-1 flex-col items-center justify-center gap-4 py-16 text-center"
      >
        <CircleAlertIcon className="text-destructive size-10" />
        <div className="flex flex-col gap-1">
          <h1 className="text-lg font-semibold">{t("pages.dashboard.load-error-title")}</h1>
          <p className="text-muted-foreground text-sm">
            {t("pages.dashboard.load-error-description")}
          </p>
        </div>
        <Button onClick={onRetry} disabled={isRetrying}>
          <RefreshCwIcon className={isRetrying ? "size-4 animate-spin" : "size-4"} />
          {t("common.retry")}
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 sm:gap-5">
      {showInstallBanner && <InstallBanner variant="compact" onDismiss={onDismissInstallBanner} />}
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center sm:gap-0">
        <div className="flex flex-col">
          <h1 className="text-2xl font-semibold">{t("pages.dashboard.page-title")}</h1>
          <p className="text-muted-foreground hidden text-sm sm:block">
            {t("pages.dashboard.week-period", {
              from: period.from.toLocaleDateString(i18n.language, {
                day: "numeric",
                month: "long",
              }),
              to: period.to.toLocaleDateString(i18n.language, {
                day: "numeric",
                month: "long",
                year: "numeric",
              }),
            })}
          </p>
        </div>
        <PeriodSelector
          label={
            period.from.toLocaleDateString(i18n.language, { day: "numeric", month: "short" }) +
            " - " +
            period.to.toLocaleDateString(i18n.language, { day: "numeric", month: "short" })
          }
          onPrevious={onPreviousPeriod}
          onNext={onNextPeriod}
        />
      </div>
      {isTodayWorkdayLoading ? (
        <Skeleton className="h-18 w-full" />
      ) : todayWorkday ? (
        todayWorkday.end_time ? (
          <div className="flex flex-col items-end gap-2 sm:gap-0">
            <WorkdayRecap workday={todayWorkday} />
            <div className="flex flex-row items-center gap-1">
              <X className="text-muted-foreground/80" size={14} />
              <Button
                variant="link"
                className="text-muted-foreground p-0 text-xs"
                onClick={onDeleteWorkday}
              >
                {t("pages.dashboard.delete-workday")}
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-end gap-2 sm:gap-0">
            <ActionButton
              todayWorkday={todayWorkday}
              isLoading={isUpdatingWorkday}
              isDisabled={!canEndWorkday}
              onClick={onEndWorkday}
            />
            <div className="flex flex-row items-center gap-1">
              <X className="text-muted-foreground/80" size={14} />
              <Button
                variant="link"
                className="text-muted-foreground p-0 text-xs"
                disabled={isDeletingWorkday}
                onClick={onDeleteWorkday}
              >
                {t("pages.dashboard.cancel-workday")}
              </Button>
            </div>
          </div>
        )
      ) : (
        <ActionButton
          isLoading={isCreatingWorkday}
          isDisabled={isCreationLimitReached}
          onClick={onStartWorkday}
        />
      )}
      {showDocumentGeneratedError && (
        <Banner variant="error" icon={<LockIcon />} onDismiss={onDismissDocumentGeneratedError}>
          {t("pages.dashboard.workday-document-already-generated")}
        </Banner>
      )}
      <div className="flex w-full flex-col gap-3">
        <p className="text-muted-foreground block font-mono text-sm uppercase sm:hidden">
          {t("pages.dashboard.summary")}
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4">
          <StatWorkedDays
            statType="week"
            workedDays={workdays.length}
            maxWorkedDays={7}
            isLoading={isPeriodWorkdaysLoading}
          />
          <StatTotalWorkedHours
            totalString={totalWorkingTime}
            month={period.from}
            isLoading={isMonthWorkdaysLoading}
          />
          <StatOvernightRest
            workdays={workdays}
            isLoading={isPeriodWorkdaysLoading}
            className="hidden sm:flex"
          />
        </div>
      </div>
      {showRestPeriodSuggestion && (
        <Banner
          variant="info"
          icon={<CoffeeIcon />}
          title={t("pages.dashboard.suggest-configure-rest-title")}
          onDismiss={onDismissRestPeriodSuggestion}
          action={
            <Button size="sm" asChild>
              <Link to="/settings/rest-preferences">
                {t("pages.dashboard.suggest-configure-rest-action")}
              </Link>
            </Button>
          }
        >
          {t("pages.dashboard.suggest-configure-rest-description")}
        </Banner>
      )}
      <WorkdayTable
        workdays={workdays}
        isLoading={isPeriodWorkdaysLoading}
        periodType="week"
        period={period}
      />
      <InstallDrawer open={isInstallDrawerOpen} onClose={onCloseInstallDrawer} />
      <EndWorkdayRestDialog
        isOpen={isEndWorkdayRestDialogOpen}
        hasAutomatedBreak={hasAutomatedBreak}
        form={endWorkdayRestForm}
        onClose={onEndWorkdayRestDialogClose}
        onSubmit={onConfirmEndWorkday}
        onDontShowAgain={onDontShowEndWorkdayRestDialogAgain}
      />
      <Dialog
        open={isEndWorkdayRestDialogDismissedInfoOpen}
        onOpenChange={(open) => !open && onCloseEndWorkdayRestDialogDismissedInfo()}
      >
        <DialogContent className="sm:max-w-[380px]">
          <DialogHeader>
            <DialogTitle>
              {t("components.end-workday-rest-dialog.dont-show-again-info-title")}
            </DialogTitle>
            <DialogDescription>
              <Trans
                i18nKey="components.end-workday-rest-dialog.dont-show-again-info-description"
                components={{ accountSettingsLink: <span className="text-primary underline" /> }}
              />
              {/* {t("components.end-workday-rest-dialog.dont-show-again-info-description")} */}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={onCloseEndWorkdayRestDialogDismissedInfo}>
              {t("components.end-workday-rest-dialog.dont-show-again-info-confirm")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
