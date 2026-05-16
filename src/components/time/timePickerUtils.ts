import { getIntlLocale, type Locale } from "@/lib/i18n";
import { getOffsetMinutes } from "@/lib/time-utils";

export type LocalDateTimeParts = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
};

export const HOUR_OPTIONS = Array.from({ length: 12 }, (_, index) => index + 1);
const BASE_MINUTE_OPTIONS = Array.from({ length: 12 }, (_, index) => index * 5);
export const PERIOD_OPTIONS = ["AM", "PM"] as const;
export type Period = (typeof PERIOD_OPTIONS)[number];

export function getLocalDateTimeParts(date: Date, tz: string): LocalDateTimeParts {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const values: Record<string, string> = {};
  parts.forEach((part) => {
    if (part.type !== "literal") values[part.type] = part.value;
  });

  return {
    year: Number(values.year),
    month: Number(values.month),
    day: Number(values.day),
    hour: Number(values.hour),
    minute: Number(values.minute),
  };
}

export function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

export function getMinuteOptions(selectedMinute: number): number[] {
  if (BASE_MINUTE_OPTIONS.includes(selectedMinute)) return BASE_MINUTE_OPTIONS;
  return [...BASE_MINUTE_OPTIONS, selectedMinute].sort((a, b) => a - b);
}

export function to12Hour(hour: number): number {
  return hour % 12 || 12;
}

export function to24Hour(hour12: number, period: Period): number {
  return period === "PM" ? (hour12 % 12) + 12 : hour12 % 12;
}

export function toLocalDate(parts: LocalDateTimeParts): Date {
  return new Date(parts.year, parts.month - 1, parts.day);
}

function getOrdinal(value: number): string {
  const mod100 = value % 100;
  if (mod100 >= 11 && mod100 <= 13) return "th";

  const mod10 = value % 10;
  if (mod10 === 1) return "st";
  if (mod10 === 2) return "nd";
  if (mod10 === 3) return "rd";
  return "th";
}

export function toDateButtonLabel(parts: LocalDateTimeParts, locale: Locale): string {
  const date = new Date(parts.year, parts.month - 1, parts.day);
  if (locale !== "en" && locale !== "vi") {
    return new Intl.DateTimeFormat(getIntlLocale(locale), {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  }

  if (locale === "vi") {
    return new Intl.DateTimeFormat("vi-VN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  }

  const month = date.toLocaleString(getIntlLocale(locale), { month: "long" });
  return `${month} ${parts.day}${getOrdinal(parts.day)}, ${parts.year}`;
}

export function toTimeInputLabel(parts: LocalDateTimeParts): string {
  const period = parts.hour >= 12 ? "PM" : "AM";
  const hour12 = to12Hour(parts.hour);
  return `${pad2(hour12)}:${pad2(parts.minute)} ${period}`;
}

export function parseTimeInput(value: string): { hour: number; minute: number } | null {
  const match = value.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;

  const hour12 = Number(match[1]);
  const minute = Number(match[2]);
  const period = match[3].toUpperCase() as Period;

  if (hour12 < 1 || hour12 > 12 || minute < 0 || minute > 59) return null;

  return {
    hour: to24Hour(hour12, period),
    minute,
  };
}

export function toLocalInputValueFromParts(parts: LocalDateTimeParts): string {
  return `${parts.year}-${pad2(parts.month)}-${pad2(parts.day)}T${pad2(parts.hour)}:${pad2(parts.minute)}`;
}

export function fromLocalInputValue(value: string, tz: string): number {
  const [datePart, timePart] = value.split("T");
  const [year, month, day] = datePart.split("-").map(Number);
  const [hour, minute] = timePart.split(":").map(Number);
  const utcGuess = Date.UTC(year, month - 1, day, hour, minute);
  const offset = getOffsetMinutes(tz, new Date(utcGuess));
  return utcGuess - offset * 60000;
}
