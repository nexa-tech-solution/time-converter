import * as React from "react";

import { cn } from "@/lib/utils";

type TimePickerProps = Omit<React.ComponentProps<"input">, "type">;

const TimePicker = React.forwardRef<HTMLInputElement, TimePickerProps>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        type="text"
        inputMode="text"
        autoComplete="off"
        maxLength={8}
        placeholder="10:55 PM"
        className={cn(
          "flex h-14 w-full rounded-2xl border border-input bg-background px-5 text-base font-semibold text-foreground shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    );
  },
);
TimePicker.displayName = "TimePicker";

export { TimePicker };
