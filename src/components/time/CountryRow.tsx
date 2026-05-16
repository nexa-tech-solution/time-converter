import { type PointerEventHandler } from "react";
import { GripVertical, Moon, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getIntlLocale, type Locale, type I18nMessages } from "@/lib/i18n";
import { findTimezone } from "@/lib/timezone-data";
import { formatTime, getOffsetString } from "@/lib/time-utils";
import { cn } from "@/lib/utils";
import { useTimeStore } from "@/store/useTimeStore";

export type CountryRowProps = {
  id: string;
  date: Date;
  sourceTz: string;
  locale: Locale;
  t: I18nMessages["countryRow"];
  active?: boolean;
  locked?: boolean;
  dragging?: boolean;
  placeholder?: boolean;
  overlay?: boolean;
  dragOffset?: number;
  onRemove?: () => void;
  onDragPointerDown?: PointerEventHandler<HTMLButtonElement>;
};

function formatRowDate(date: Date, tz: string, locale: Locale): string {
  return new Intl.DateTimeFormat(getIntlLocale(locale), {
    timeZone: tz,
    month: "short",
    day: "numeric",
  }).format(date);
}

function getLocalHour(date: Date, tz: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const hourPart = parts.find((part) => part.type === "hour");
  return Number(hourPart?.value ?? "0");
}

export function CountryRow({
  id,
  date,
  sourceTz,
  locale,
  t,
  active,
  locked,
  dragging,
  placeholder,
  overlay,
  dragOffset = 0,
  onRemove,
  onDragPointerDown,
}: CountryRowProps) {
  const { timeFormat } = useTimeStore();
  const tz = findTimezone(id);
  if (!tz) return null;

  const localHour = getLocalHour(date, id);
  const isNight = localHour >= 18 || localHour < 5;
  const localDate = formatRowDate(date, id, locale);

  return (
    <div
      data-country-row-id={locked ? undefined : id}
      style={dragOffset ? { transform: `translateY(${dragOffset}px)` } : undefined}
      className={cn(
        "group grid min-w-0 items-center gap-x-2 gap-y-1.5 rounded-2xl border border-transparent bg-white px-2.5 py-2.5 shadow-[0_1px_0_rgba(16,50,74,0.06)] transition-[border-color,box-shadow,background-color,opacity,transform] duration-150 dark:bg-[#0f2438] dark:shadow-none sm:gap-y-2 sm:px-3 sm:py-2.5 sm:flex sm:gap-3 sm:rounded-xl",
        locked
          ? "grid-cols-[minmax(0,1fr)_auto]"
          : "grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[auto_minmax(0,1fr)_auto]",
        active && "border-[#bfe6df] bg-[#eef8f7] dark:border-[#3e6883] dark:bg-[#14374d]",
        placeholder && "opacity-20 shadow-none",
        dragging &&
          "z-10 scale-[0.985] border-[#a2d7cf] bg-[#f4fbfa] opacity-80 shadow-[0_14px_32px_rgba(16,50,74,0.12)] dark:border-[#3b647c] dark:bg-[#14374d]",
        overlay && "h-full scale-100 opacity-95 shadow-[0_18px_42px_rgba(16,50,74,0.16)]",
        !locked &&
          "hover:border-[#bfe6df] hover:shadow-[0_10px_24px_rgba(16,50,74,0.08)] dark:hover:border-[#3e6883] dark:hover:bg-[#14374d] dark:hover:shadow-none",
      )}
    >
      <button
        type="button"
        data-drag-handle-id={locked ? undefined : id}
        onPointerDown={locked ? undefined : onDragPointerDown}
        className={cn(
          "hidden h-8 w-5 shrink-0 items-center justify-center self-center rounded-md text-[#9ab1c1] transition-colors touch-none select-none dark:text-[#7396aa] sm:flex sm:h-7",
          !locked &&
            "cursor-grab hover:bg-[#e8f7f5] hover:text-[#7e8bac] active:cursor-grabbing dark:hover:bg-[#14374d] dark:hover:text-[#9ec1d2]",
          locked && "sm:opacity-0 sm:pointer-events-none",
        )}
        aria-label={t.dragCountry}
      >
        <GripVertical className="h-4 w-4" />
      </button>

      <div className="flex min-w-0 items-center gap-2 sm:flex-1 sm:gap-3">
        <span className="text-lg sm:text-xl">{tz.flag}</span>
        <div className="min-w-0">
          <div className="truncate text-sm font-medium text-[#10324a] dark:text-[#ecf9fd] sm:text-sm">
            {tz.city}
          </div>
          <div className="truncate text-xs text-[#6f889c] dark:text-[#9ec1d2] sm:text-xs">
            {tz.country}
          </div>
        </div>
      </div>

      <div className="min-w-0 text-right">
        <div className="max-w-[7.25rem] truncate whitespace-nowrap font-sans text-sm font-medium tabular-nums text-[#10324a] dark:text-[#d8edf4] max-[380px]:max-w-[6.35rem] sm:max-w-none sm:text-sm">
          {formatTime(date, id, timeFormat)}
        </div>
        <div className="max-w-[7.25rem] truncate whitespace-nowrap text-[10px] font-medium text-[#7692a6] dark:text-[#8fb7ca] max-[380px]:max-w-[6.35rem] sm:max-w-none sm:text-[11px]">
          {localDate} · {getOffsetString(id, date)}
        </div>
      </div>

      <div className="col-start-3 flex items-center justify-end gap-1.5 sm:hidden">
        <span
          className={cn(
            "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
            isNight
              ? "bg-[#eaf1f9] text-[#557287] dark:bg-[#17324a] dark:text-[#9ec1d2]"
              : "bg-[#e8f9f0] text-[#14985a] dark:bg-[#103727] dark:text-[#67e8a8]",
          )}
          aria-label={isNight ? t.nighttimeHours : t.daytimeHours}
          title={isNight ? t.nighttimeHours : t.daytimeHours}
        >
          {isNight ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
        </span>
        {!locked && (
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 shrink-0 rounded-full p-0 text-[#7b98aa] dark:text-[#9ec1d2]"
            onClick={onRemove}
            aria-label={t.removeCountry}
          >
            <X className="h-3.5 w-3.5" />
          </Button>
        )}
      </div>

      <span
        className={cn(
          "hidden h-6 w-6 shrink-0 items-center justify-center rounded-full sm:inline-flex",
          isNight
            ? "bg-[#eaf1f9] text-[#557287] dark:bg-[#17324a] dark:text-[#9ec1d2]"
            : "bg-[#e8f9f0] text-[#14985a] dark:bg-[#103727] dark:text-[#67e8a8]",
        )}
        aria-label={isNight ? t.nighttimeHours : t.daytimeHours}
        title={isNight ? t.nighttimeHours : t.daytimeHours}
      >
        {isNight ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
      </span>

      {!locked && (
        <div className="hidden shrink-0 items-center justify-end gap-1 opacity-100 sm:flex md:opacity-0 md:transition-opacity md:group-hover:opacity-100">
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 rounded-full p-0 text-[#7b98aa] dark:text-[#9ec1d2] sm:h-7 sm:w-7"
            onClick={onRemove}
            aria-label={t.removeCountry}
          >
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>
      )}
    </div>
  );
}
