import { useEffect } from "react";
import { Clock, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SUPPORTED_LOCALES, isLocale, type Locale, type I18nMessages } from "@/lib/i18n";
import { useTimeStore } from "@/store/useTimeStore";
import logoPng from "@/assets/logo.png";

type HeaderProps = {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  t: I18nMessages["header"];
};

export function Header({ locale, onLocaleChange, t }: HeaderProps) {
  const { theme, setTheme, timeFormat, toggleFormat } = useTimeStore();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    root.lang = locale;
  }, [locale, theme]);

  return (
    <header className="px-4 pt-5 md:px-10 md:pt-8">
      <div className="flex flex-col gap-3 rounded-3xl border border-[#d8e5ef] bg-white/78 px-3 py-3 backdrop-blur-sm dark:border-[#32506a] dark:bg-[#0f2438]/78 sm:flex-row sm:items-center sm:justify-between md:px-4">
        <div className="flex min-w-0 items-center gap-2.5 md:gap-4">
          <img
            src={logoPng}
            alt="Time Converter logo"
            className="h-9 w-9 shrink-0 rounded-xl object-cover md:h-10 md:w-10"
          />
          <div className="min-w-0">
            <div className="truncate text-base font-medium tracking-tight text-[#10324a] dark:text-[#e8f7fb] sm:text-lg md:text-xl">
              Time Converter
            </div>
            <div className="hidden border-l border-[#c9dbe6] pl-4 text-sm text-[#668197] dark:border-[#2e4f66] dark:text-[#9ec1d2] md:block">
              {t.compareByCountry}
            </div>
          </div>
        </div>
        <div className="grid w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 sm:flex sm:w-auto sm:shrink-0">
          <Select
            value={locale}
            onValueChange={(next) => {
              if (isLocale(next)) onLocaleChange(next);
            }}
          >
            <SelectTrigger
              aria-label={t.languageLabel}
              title={t.languageLabel}
              className="h-11 w-full min-w-0 rounded-full border-[#d4e3ec] bg-white/90 px-3 text-xs font-medium text-[#10324a] shadow-none hover:bg-[#eff9f8] dark:border-[#2e4f66] dark:bg-[#123347] dark:text-[#d8edf4] sm:min-w-[10rem]"
            >
              <SelectValue placeholder={t.languageLabel} />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-[#d4e3ec] bg-white text-[#10324a] dark:border-[#2e4f66] dark:bg-[#123347] dark:text-[#d8edf4]">
              {SUPPORTED_LOCALES.map((lang) => (
                <SelectItem
                  key={lang}
                  value={lang}
                  className="text-sm focus:bg-[#eff9f8] dark:focus:bg-[#15405a]"
                >
                  {t.languageNames[lang]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="sm"
            onClick={toggleFormat}
            className="h-11 gap-1.5 rounded-full border-[#d4e3ec] bg-white/90 px-3 text-[#10324a] shadow-none hover:bg-[#eff9f8] dark:border-[#2e4f66] dark:bg-[#123347] dark:text-[#d8edf4] dark:hover:bg-[#15405a] sm:px-4"
          >
            <Clock className="h-3.5 w-3.5" />
            {timeFormat === "12h" ? "12h" : "24h"}
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="size-11 shrink-0 rounded-full border-[#d4e3ec] bg-white/90 text-[#10324a] shadow-none hover:bg-[#eff9f8] dark:border-[#2e4f66] dark:bg-[#123347] dark:text-[#d8edf4] dark:hover:bg-[#15405a]"
            aria-label={t.toggleTheme}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </div>
      </div>
    </header>
  );
}
