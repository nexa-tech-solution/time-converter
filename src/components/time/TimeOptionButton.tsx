import { type ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type TimeOptionButtonProps = {
  selected: boolean;
  children: ReactNode;
  onClick: () => void;
};

export function TimeOptionButton({ selected, children, onClick }: TimeOptionButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "flex h-7 min-w-0 items-center justify-between gap-1.5 rounded-md px-2 font-sans text-sm font-normal tabular-nums text-[#10324a] transition hover:bg-[#e8f7f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5eead4]/50 dark:text-[#d8edf4] dark:hover:bg-[#14374d]",
        selected &&
          "bg-[#10324a] text-white shadow-none hover:bg-[#10324a] dark:bg-[#5eead4] dark:text-[#081024] dark:hover:bg-[#5eead4]",
      )}
    >
      <span className="min-w-0 truncate">{children}</span>
      {selected && <Check className="h-3 w-3" />}
    </button>
  );
}
