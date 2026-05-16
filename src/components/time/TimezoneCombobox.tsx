import { useMemo, useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { TIMEZONES, findTimezone, type Timezone } from "@/lib/timezone-data";
import { getOffsetString } from "@/lib/time-utils";

type Props = {
  value?: string;
  onSelect: (tz: Timezone) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  exclude?: string[];
  className?: string;
};

export function TimezoneCombobox({
  value,
  onSelect,
  placeholder = "Select timezone…",
  searchPlaceholder = "Search city or country…",
  emptyText = "No timezone found.",
  exclude = [],
  className,
}: Props) {
  const [open, setOpen] = useState(false);
  const selected = value ? findTimezone(value) : undefined;
  const items = useMemo(() => TIMEZONES.filter((t) => !exclude.includes(t.id)), [exclude]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn(
            "w-full justify-between font-medium text-[#10324a] dark:text-[#d8edf4]",
            className,
          )}
        >
          {selected ? (
            <span className="flex items-center gap-2 truncate">
              <span className="text-base">{selected.flag}</span>
              <span className="truncate">{selected.city}</span>
              <span className="text-muted-foreground text-xs">
                ({getOffsetString(selected.id)})
              </span>
            </span>
          ) : (
            <span className="text-muted-foreground">{placeholder}</span>
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[--radix-popover-trigger-width] rounded-2xl border-[#d4e3ec] p-0 shadow-[0_14px_32px_rgba(16,50,74,0.1)] dark:border-[#2e4f66] dark:bg-[#0f2438]"
        align="start"
      >
        <Command
          filter={(v, search) => {
            const tz = findTimezone(v);
            if (!tz) return 0;
            const hay = `${tz.city} ${tz.country} ${tz.id}`.toLowerCase();
            return hay.includes(search.toLowerCase()) ? 1 : 0;
          }}
        >
          <CommandInput
            placeholder={searchPlaceholder}
            className="border-b border-[#e1ebf2] dark:border-[#2e4f66]"
          />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {items.map((tz) => (
                <CommandItem
                  key={tz.id}
                  value={tz.id}
                  onSelect={() => {
                    onSelect(tz);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={cn("mr-2 h-4 w-4", value === tz.id ? "opacity-100" : "opacity-0")}
                  />
                  <span className="mr-2 text-base">{tz.flag}</span>
                  <span className="flex-1 truncate">
                    {tz.city}
                    <span className="text-muted-foreground"> · {tz.country}</span>
                  </span>
                  <span className="text-xs text-muted-foreground">{getOffsetString(tz.id)}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
