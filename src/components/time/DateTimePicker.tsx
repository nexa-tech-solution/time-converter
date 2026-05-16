import { useEffect, useId, useMemo, useState } from "react";
import { CalendarDays, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { type Locale, type I18nMessages } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { TimeOptionButton } from "./TimeOptionButton";
import { TimeOptionColumn } from "./TimeOptionColumn";
import {
  HOUR_OPTIONS,
  PERIOD_OPTIONS,
  type Period,
  fromLocalInputValue,
  getLocalDateTimeParts,
  getMinuteOptions,
  pad2,
  parseTimeInput,
  to12Hour,
  to24Hour,
  toDateButtonLabel,
  toLocalDate,
  toLocalInputValueFromParts,
  toTimeInputLabel,
} from "./timePickerUtils";

type DateTimePickerProps = {
  value: Date;
  sourceTz: string;
  active?: boolean;
  onChange: (timestamp: number) => void;
  buttonClassName?: string;
  locale: Locale;
  t: I18nMessages["dateTimePicker"];
};

export function DateTimePicker({
  value,
  sourceTz,
  active,
  onChange,
  buttonClassName,
  locale,
  t,
}: DateTimePickerProps) {
  const timeInputId = useId();
  const parts = useMemo(() => getLocalDateTimeParts(value, sourceTz), [sourceTz, value]);
  const selectedDate = useMemo(() => toLocalDate(parts), [parts]);
  const dateLabel = useMemo(() => toDateButtonLabel(parts, locale), [locale, parts]);
  const timeLabel = useMemo(() => toTimeInputLabel(parts), [parts]);
  const minuteLabel = useMemo(() => pad2(parts.minute), [parts.minute]);
  const period: Period = parts.hour >= 12 ? "PM" : "AM";
  const hour12 = to12Hour(parts.hour);
  const minuteOptions = useMemo(() => getMinuteOptions(parts.minute), [parts.minute]);
  const [open, setOpen] = useState(false);
  const [timeDraft, setTimeDraft] = useState(timeLabel);
  const [timeError, setTimeError] = useState("");

  useEffect(() => {
    setTimeDraft(timeLabel);
    setTimeError("");
  }, [timeLabel]);

  const commitParts = (next: ReturnType<typeof getLocalDateTimeParts>) => {
    onChange(fromLocalInputValue(toLocalInputValueFromParts(next), sourceTz));
  };

  const setDate = (date?: Date) => {
    if (!date) return;
    commitParts({
      ...parts,
      year: date.getFullYear(),
      month: date.getMonth() + 1,
      day: date.getDate(),
    });
  };

  const commitTimeDraft = () => {
    const parsed = parseTimeInput(timeDraft);
    if (!parsed) {
      setTimeError(t.timeFormatError);
      return;
    }

    setTimeError("");
    commitParts({ ...parts, ...parsed });
  };

  const getTimeBaseParts = () => {
    const parsed = parseTimeInput(timeDraft);
    return parsed ? { ...parts, ...parsed } : parts;
  };

  const setHour = (nextHour12: number) => {
    const baseParts = getTimeBaseParts();
    const basePeriod: Period = baseParts.hour >= 12 ? "PM" : "AM";
    setTimeError("");
    commitParts({ ...baseParts, hour: to24Hour(nextHour12, basePeriod) });
  };

  const setMinute = (minute: number) => {
    const baseParts = getTimeBaseParts();
    setTimeError("");
    commitParts({ ...baseParts, minute });
  };

  const setPeriod = (nextPeriod: Period) => {
    const baseParts = getTimeBaseParts();
    setTimeError("");
    commitParts({ ...baseParts, hour: to24Hour(to12Hour(baseParts.hour), nextPeriod) });
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen && !active) onChange(value.getTime() || Date.now());
    setOpen(nextOpen);
  };

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className={cn(
            "h-12 rounded-full border-[#d4e3ec] bg-white px-6 text-[#10324a] shadow-none transition hover:border-[#b3ddd6] hover:bg-[#f4fbfa] dark:border-[#355d76] dark:bg-[#14374d] dark:text-[#d8edf4] dark:hover:border-[#3e6883]",
            active &&
              "border-[#bfe6df] bg-[#e8f7f5] text-[#0f766e] dark:border-[#3e6883] dark:bg-[#14374d] dark:text-[#5eead4]",
            buttonClassName,
          )}
          aria-label={t.openCalendarAria(dateLabel, timeLabel)}
          aria-expanded={open}
          aria-pressed={active}
        >
          <CalendarDays className="mr-2 h-4 w-4" />
          {t.calendar}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="center"
        collisionPadding={12}
        data-calendar-popover-content
        sideOffset={8}
        className="max-sm:!fixed max-sm:!inset-x-3 max-sm:!top-3 max-sm:!z-[80] max-sm:!w-auto max-sm:!max-w-none max-sm:!translate-x-0 max-sm:!translate-y-0 max-sm:![transform:none] max-sm:overflow-y-auto max-sm:max-h-[calc(100dvh-1.5rem)] w-[calc(100vw-2rem)] max-w-[38rem] overflow-visible rounded-2xl border-[#dbe7ef] bg-white p-2 text-[#10324a] shadow-[0_10px_28px_rgba(16,50,74,0.1)] sm:w-[min(94vw,38rem)] sm:p-2.5 dark:border-[#2e4f66] dark:bg-[#0a1b2b] dark:text-[#d8edf4]"
      >
        <div className="mb-2 rounded-xl border border-[#d8e5ef] bg-[#f7fcfd] p-2 dark:border-[#2e4f66] dark:bg-[#0f2438] sm:mb-2.5 sm:p-2.5">
          <div className="grid grid-cols-2 items-end gap-2">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#7692a6] dark:text-[#9ec1d2]">
                {t.date}
              </p>
              <p className="mt-1 truncate rounded-lg border border-[#d3e3ee] bg-white px-2.5 py-2 text-sm font-medium text-[#10324a] dark:border-[#355d76] dark:bg-[#0a1b2b] dark:text-[#d8edf4] sm:px-3">
                {dateLabel}
              </p>
            </div>

            <div>
              <Label
                htmlFor={timeInputId}
                className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#7692a6] dark:text-[#9ec1d2]"
              >
                {t.time12h}
              </Label>
              <div className="relative mt-1">
                <Clock className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7b98aa] dark:text-[#7f9fb2] sm:left-3.5" />
                <input
                  type="text"
                  id={timeInputId}
                  name="meeting-time"
                  value={timeDraft}
                  onChange={(event) => {
                    setTimeDraft(event.target.value);
                    if (timeError) setTimeError("");
                  }}
                  onBlur={commitTimeDraft}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      commitTimeDraft();
                    }
                  }}
                  placeholder={t.timePlaceholder}
                  className="flex h-10 w-full rounded-lg border border-[#d3e3ee] bg-white pl-8 pr-2.5 font-sans text-base font-normal tabular-nums text-[#10324a] shadow-none transition-colors selection:bg-[#c7f4ec] focus-visible:border-[#72d9ca] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5eead4]/30 dark:border-[#355d76] dark:bg-[#0a1b2b] dark:text-[#d8edf4] sm:pl-10 sm:pr-3"
                  aria-label={t.timeInputAria}
                  aria-invalid={Boolean(timeError)}
                  aria-describedby={timeError ? `${timeInputId}-error` : undefined}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-2 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setDate}
            defaultMonth={selectedDate}
            className="w-full max-w-[14rem] bg-transparent p-0 [&_*]:box-border [&_*]:max-w-full [&_*]:overflow-hidden [&_table]:w-full"
            classNames={{
              root: "relative h-[12.9rem] w-full rounded-xl border border-[#d8e5ef] bg-white p-2 sm:h-[16.6rem] sm:p-2.5 dark:border-[#2e4f66] dark:bg-[#0f2438]",
              month: "flex w-full flex-col gap-1 sm:gap-1.5",
              months: "relative flex w-full flex-col",
              month_caption: "flex h-7 items-center justify-center px-10 sm:mt-1 sm:h-8",
              month_grid: "w-full border-separate border-spacing-y-0.5 sm:border-spacing-y-1",
              nav: "absolute inset-x-0 top-0 grid h-7 grid-cols-[2rem_1fr_2rem] items-center px-1.5 sm:top-1 sm:h-8",
              caption_label:
                "text-sm font-medium leading-none text-[#10324a] sm:text-base dark:text-[#ecf9fd]",
              button_previous:
                "col-start-1 flex h-7 w-7 items-center justify-center justify-self-start rounded-full p-0 text-[#10324a] hover:bg-[#e8f7f5] sm:h-8 sm:w-8 [&>svg]:mx-auto [&>svg]:h-4 [&>svg]:w-4 dark:text-[#d8edf4] dark:hover:bg-[#14374d]",
              button_next:
                "col-start-3 flex h-7 w-7 items-center justify-center justify-self-end rounded-full p-0 text-[#10324a] hover:bg-[#e8f7f5] sm:h-8 sm:w-8 [&>svg]:mx-auto [&>svg]:h-4 [&>svg]:w-4 dark:text-[#d8edf4] dark:hover:bg-[#14374d]",
              weekdays: "grid grid-cols-7",
              weekday:
                "flex h-5 items-center justify-center text-center text-[10px] font-medium uppercase tracking-wide text-[#7b98aa] sm:h-6 dark:text-[#9ec1d2]",
              week: "grid grid-cols-7 gap-0.5",
              day: "flex h-6 items-center justify-center p-0 sm:h-7",
              today: "",
              outside: "",
            }}
            components={{
              DayButton: ({ className, day: _day, modifiers, children, ...props }) => (
                <button
                  {...props}
                  type="button"
                  className={cn(
                    "relative flex h-6 w-6 items-center justify-center rounded-md text-xs font-normal text-[#10324a] transition hover:bg-[#e8f7f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5eead4]/50 sm:h-7 sm:w-7 sm:text-sm dark:text-[#d8edf4] dark:hover:bg-[#14374d]",
                    modifiers.outside && "text-[#9ab1c1] dark:text-[#6c8798]",
                    modifiers.today &&
                      !modifiers.selected &&
                      "bg-[#eaf7f5] text-[#0f766e] dark:bg-[#14374d] dark:text-[#5eead4]",
                    modifiers.selected &&
                      "bg-[#10324a] text-white shadow-none hover:bg-[#10324a] dark:bg-[#5eead4] dark:text-[#081024] dark:hover:bg-[#5eead4]",
                    className,
                  )}
                >
                  {children}
                  {modifiers.today && (
                    <span
                      className={cn(
                        "absolute bottom-1 h-1 w-1 rounded-full",
                        modifiers.selected ? "bg-white/80 dark:bg-[#081024]/80" : "bg-[#0f766e]",
                      )}
                    />
                  )}
                </button>
              ),
            }}
          />

          <div className="grid h-[7.6rem] min-w-0 grid-cols-[repeat(3,minmax(0,1fr))] gap-1.5 rounded-xl bg-transparent p-1 sm:h-[10.5rem] lg:h-[16.6rem] dark:border-[#2e4f66]">
            <TimeOptionColumn label={t.hour} value={pad2(hour12)}>
              {HOUR_OPTIONS.map((hour) => (
                <TimeOptionButton
                  key={hour}
                  selected={hour === hour12}
                  onClick={() => setHour(hour)}
                >
                  {pad2(hour)}
                </TimeOptionButton>
              ))}
            </TimeOptionColumn>

            <TimeOptionColumn label={t.minute} value={minuteLabel}>
              {minuteOptions.map((minute) => (
                <TimeOptionButton
                  key={minute}
                  selected={minute === parts.minute}
                  onClick={() => setMinute(minute)}
                >
                  {pad2(minute)}
                </TimeOptionButton>
              ))}
            </TimeOptionColumn>

            <TimeOptionColumn label={t.mode} value={period}>
              {PERIOD_OPTIONS.map((option) => (
                <TimeOptionButton
                  key={option}
                  selected={option === period}
                  onClick={() => setPeriod(option)}
                >
                  {option}
                </TimeOptionButton>
              ))}
            </TimeOptionColumn>
          </div>
        </div>

        {timeError && (
          <p
            id={`${timeInputId}-error`}
            role="alert"
            className="mt-3 rounded-xl bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
          >
            {timeError}
          </p>
        )}
      </PopoverContent>
    </Popover>
  );
}
