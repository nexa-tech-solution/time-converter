import { useCurrentTime } from "@/hooks/useCurrentTime";
import { useTimeStore } from "@/store/useTimeStore";
import { findTimezone } from "@/lib/timezone-data";
import { formatTime, formatDate, getOffsetString } from "@/lib/time-utils";

export function ClockCard() {
  const now = useCurrentTime();
  const { sourceTz, timeFormat } = useTimeStore();
  const tz = findTimezone(sourceTz);
  const label = tz ? `${tz.flag} ${tz.city}, ${tz.country}` : sourceTz;

  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Your local time
        </span>
        <span className="rounded-full border border-border px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
          {getOffsetString(sourceTz, now)}
        </span>
      </div>
      <div className="mt-4 font-mono text-5xl font-semibold tabular-nums tracking-tight text-foreground md:text-6xl">
        {formatTime(now, sourceTz, timeFormat)}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
        <span>{formatDate(now, sourceTz)}</span>
        <span>·</span>
        <span>{label}</span>
      </div>
    </div>
  );
}
