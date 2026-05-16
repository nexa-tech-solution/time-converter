import { Star, X, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { findTimezone } from "@/lib/timezone-data";
import {
  formatDate,
  formatTime,
  getDayDifference,
  getDayLabel,
  getOffsetString,
  isWorkingHours,
} from "@/lib/time-utils";
import { useTimeStore } from "@/store/useTimeStore";
import { cn } from "@/lib/utils";

type Props = {
  tzId: string;
  date: Date;
  sourceTz: string;
  onRemove?: () => void;
  compact?: boolean;
};

export function TimezoneCard({ tzId, date, sourceTz, onRemove, compact }: Props) {
  const { timeFormat, favorites, toggleFavorite } = useTimeStore();
  const tz = findTimezone(tzId);
  if (!tz) return null;

  const diff = getDayDifference(date, sourceTz, tzId);
  const isFav = favorites.includes(tzId);
  const working = isWorkingHours(date, tzId);

  const dayBadge =
    diff === 0
      ? "bg-muted text-muted-foreground"
      : diff > 0
        ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
        : "bg-amber-500/15 text-amber-600 dark:text-amber-500";

  return (
    <div
      className={cn(
        "group relative flex flex-col gap-3 rounded-2xl border border-border/60 bg-card p-5 shadow-soft transition-all hover:shadow-elegant",
        compact && "p-4",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xl">{tz.flag}</span>
            <div className="min-w-0">
              <div className="truncate font-semibold leading-tight">{tz.city}</div>
              <div className="truncate text-xs text-muted-foreground">{tz.country}</div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => toggleFavorite(tzId)}
            aria-label="Toggle favorite"
          >
            <Star className={cn("h-4 w-4", isFav && "fill-amber-400 text-amber-400")} />
          </Button>
          {onRemove && (
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 opacity-60 hover:opacity-100"
              onClick={onRemove}
              aria-label="Remove"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <div className="font-mono text-3xl font-semibold tabular-nums tracking-tight md:text-4xl">
        {formatTime(date, tzId, timeFormat)}
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-muted-foreground">{formatDate(date, tzId)}</span>
        <span className={cn("rounded-full px-2 py-0.5 font-medium", dayBadge)}>
          {getDayLabel(diff)}
        </span>
        <span className="rounded-full bg-secondary px-2 py-0.5 font-medium text-secondary-foreground">
          {getOffsetString(tzId, date)}
        </span>
        {working && (
          <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-medium text-emerald-600 dark:text-emerald-400">
            <Sun className="h-3 w-3" />
            Working
          </span>
        )}
      </div>
    </div>
  );
}
