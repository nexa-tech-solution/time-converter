import { type ReactNode } from "react";

type TimeOptionColumnProps = {
  label: string;
  value: string;
  children: ReactNode;
};

export function TimeOptionColumn({ label, value, children }: TimeOptionColumnProps) {
  return (
    <div className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden rounded-lg border border-[#d9e8f2] bg-transparent p-1.5 dark:border-[#23304c]">
      <p className="px-1 pb-0.5 text-[9px] font-medium uppercase tracking-[0.14em] text-[#7b98aa] dark:text-[#7f9fb2]">
        {label}
      </p>
      <p className="px-1 pb-1 font-sans text-base font-medium tabular-nums text-[#10324a] dark:text-[#ecf9fd]">
        {value}
      </p>
      <div className="grid auto-rows-min content-start min-h-0 flex-1 gap-0.5 overflow-y-auto px-0.5 pb-0.5 [scrollbar-width:thin] [scrollbar-color:#b5cad8_transparent] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#b5cad8] dark:[scrollbar-color:#3e6883_transparent] dark:[&::-webkit-scrollbar-thumb]:bg-[#3e6883]">
        {children}
      </div>
    </div>
  );
}
