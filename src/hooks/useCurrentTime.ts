import { useEffect, useState } from "react";
import { useTimeStore } from "@/store/useTimeStore";

export function useCurrentTime(): Date {
  const { isCustom, customTime } = useTimeStore();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    if (isCustom) return;
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, [isCustom]);

  if (isCustom && customTime != null) return new Date(customTime);
  return now ?? new Date(0);
}
