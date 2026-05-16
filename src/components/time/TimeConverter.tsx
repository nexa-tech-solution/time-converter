import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEventHandler,
  type TouchEventHandler,
} from "react";
import { createPortal } from "react-dom";
import { CalendarClock, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useCurrentTime } from "@/hooks/useCurrentTime";
import { getIntlLocale, type Locale, type I18nMessages } from "@/lib/i18n";
import { findTimezone } from "@/lib/timezone-data";
import { formatTime, getOffsetString } from "@/lib/time-utils";
import { cn } from "@/lib/utils";
import { useTimeStore } from "@/store/useTimeStore";
import { CountryRow } from "./CountryRow";
import { DateTimePicker } from "./DateTimePicker";
import { TimezoneCombobox } from "./TimezoneCombobox";

type DragState = {
  id: string;
  interaction: "pointer" | "touch";
  pointerId?: number;
  touchId?: number;
  pointerX: number;
  pointerY: number;
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
  rowStride: number;
  startIndex: number;
  nextIndex: number;
};

function moveItem(ids: string[], fromId: string, toIndex: number) {
  const withoutDragged = ids.filter((id) => id !== fromId);
  const next = [...withoutDragged];
  next.splice(Math.max(0, Math.min(toIndex, next.length)), 0, fromId);
  return next;
}

type TimeConverterProps = {
  locale: Locale;
  t: I18nMessages;
};

export function TimeConverter({ locale, t }: TimeConverterProps) {
  const {
    sourceTz,
    setSourceTz,
    targetTzs,
    addTargetTz,
    removeTargetTz,
    setTargetTzs,
    isCustom,
    setIsCustom,
    setCustomTime,
    timeFormat,
  } = useTimeStore();

  const now = useCurrentTime();
  const listRef = useRef<HTMLDivElement>(null);
  const dragHandleRef = useRef<HTMLButtonElement | null>(null);
  const dragStateRef = useRef<DragState | null>(null);
  const targetTzsRef = useRef(targetTzs);
  const [dragState, setDragState] = useState<DragState | null>(null);

  const beginRowDrag = useCallback(
    ({
      id,
      handle,
      clientX,
      clientY,
      interaction,
      pointerId,
      touchId,
    }: {
      id: string;
      handle: HTMLButtonElement;
      clientX: number;
      clientY: number;
      interaction: "pointer" | "touch";
      pointerId?: number;
      touchId?: number;
    }) => {
      const row = handle.closest<HTMLElement>("[data-country-row-id]");
      if (!row) return;

      const rowRect = row.getBoundingClientRect();
      const nextRow = row.nextElementSibling as HTMLElement | null;
      const nextRowTop = nextRow?.getBoundingClientRect().top;
      const rowStride = nextRowTop !== undefined ? nextRowTop - rowRect.top : rowRect.height + 8;
      const startIndex = targetTzs.indexOf(id);
      if (startIndex < 0) return;

      dragHandleRef.current = handle;
      setDragState({
        id,
        interaction,
        pointerId,
        touchId,
        pointerX: clientX,
        pointerY: clientY,
        offsetX: clientX - rowRect.left,
        offsetY: clientY - rowRect.top,
        width: rowRect.width,
        height: rowRect.height,
        rowStride,
        startIndex,
        nextIndex: startIndex,
      });
    },
    [targetTzs],
  );

  const startRowDrag = useCallback<PointerEventHandler<HTMLButtonElement>>(
    (event) => {
      if (event.pointerType === "touch") return;
      if (event.button !== 0) return;

      const id = event.currentTarget.dataset.dragHandleId;
      if (!id) return;

      event.preventDefault();
      event.currentTarget.setPointerCapture?.(event.pointerId);
      beginRowDrag({
        id,
        handle: event.currentTarget,
        clientX: event.clientX,
        clientY: event.clientY,
        interaction: "pointer",
        pointerId: event.pointerId,
      });
    },
    [beginRowDrag],
  );

  const startRowTouchDrag = useCallback<TouchEventHandler<HTMLButtonElement>>(
    (event) => {
      const id = event.currentTarget.dataset.dragHandleId;
      if (!id) return;

      const touch = Array.from(event.changedTouches)[0];
      if (!touch) return;

      event.preventDefault();
      beginRowDrag({
        id,
        handle: event.currentTarget,
        clientX: touch.clientX,
        clientY: touch.clientY,
        interaction: "touch",
        touchId: touch.identifier,
      });
    },
    [beginRowDrag],
  );

  const getNextDragIndex = useCallback((pointerPageY: number, draggedId: string) => {
    const rows = Array.from(
      listRef.current?.querySelectorAll<HTMLElement>("[data-country-row-id]") ?? [],
    ).filter((row) => row.dataset.countryRowId !== draggedId);

    return rows.reduce((index, row) => {
      const rect = row.getBoundingClientRect();
      const centerY = rect.top + window.scrollY + rect.height / 2;
      return pointerPageY > centerY ? index + 1 : index;
    }, 0);
  }, []);

  const moveRowDrag = useCallback(
    (pointerClientX: number, pointerClientY: number) => {
      const currentDrag = dragStateRef.current;
      if (!currentDrag) return;

      const viewportEdge = 72;
      if (pointerClientY < viewportEdge) {
        window.scrollBy({ top: -14, behavior: "instant" });
      } else if (window.innerHeight - pointerClientY < viewportEdge) {
        window.scrollBy({ top: 14, behavior: "instant" });
      }

      const pointerPageY = pointerClientY + window.scrollY;
      const nextIndex = getNextDragIndex(pointerPageY, currentDrag.id);

      setDragState((current) =>
        current
          ? {
              ...current,
              pointerX: pointerClientX,
              pointerY: pointerClientY,
              nextIndex,
            }
          : current,
      );
    },
    [getNextDragIndex],
  );

  const endRowDrag = useCallback(() => {
    const currentDrag = dragStateRef.current;
    if (!currentDrag) return;

    if (currentDrag.interaction === "pointer" && typeof currentDrag.pointerId === "number") {
      dragHandleRef.current?.releasePointerCapture?.(currentDrag.pointerId);
    }
    dragHandleRef.current = null;
    setTargetTzs(moveItem(targetTzsRef.current, currentDrag.id, currentDrag.nextIndex));
    setDragState(null);
  }, [setTargetTzs]);

  useEffect(() => {
    dragStateRef.current = dragState;
  }, [dragState]);

  useEffect(() => {
    targetTzsRef.current = targetTzs;
  }, [targetTzs]);

  useEffect(
    () => () => {
      const currentDrag = dragStateRef.current;
      if (currentDrag?.interaction === "pointer" && typeof currentDrag.pointerId === "number") {
        dragHandleRef.current?.releasePointerCapture?.(currentDrag.pointerId);
      }
      dragHandleRef.current = null;
    },
    [],
  );

  useEffect(() => {
    if (!dragState) return;

    if (dragState.interaction === "pointer" && typeof dragState.pointerId === "number") {
      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerId !== dragState.pointerId) return;
        event.preventDefault();
        moveRowDrag(event.clientX, event.clientY);
      };

      const handlePointerEnd = (event: PointerEvent) => {
        if (event.pointerId !== dragState.pointerId) return;
        endRowDrag();
      };

      window.addEventListener("pointermove", handlePointerMove, { passive: false });
      window.addEventListener("pointerup", handlePointerEnd);
      window.addEventListener("pointercancel", handlePointerEnd);

      return () => {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerup", handlePointerEnd);
        window.removeEventListener("pointercancel", handlePointerEnd);
      };
    }

    if (dragState.interaction === "touch" && typeof dragState.touchId === "number") {
      const readTouch = (touches: TouchList) =>
        Array.from(touches).find((touch) => touch.identifier === dragState.touchId);

      const handleTouchMove = (event: TouchEvent) => {
        const touch = readTouch(event.touches);
        if (!touch) return;
        event.preventDefault();
        moveRowDrag(touch.clientX, touch.clientY);
      };

      const handleTouchEnd = (event: TouchEvent) => {
        const touch = readTouch(event.changedTouches);
        if (!touch) return;
        endRowDrag();
      };

      window.addEventListener("touchmove", handleTouchMove, { passive: false });
      window.addEventListener("touchend", handleTouchEnd);
      window.addEventListener("touchcancel", handleTouchEnd);

      return () => {
        window.removeEventListener("touchmove", handleTouchMove);
        window.removeEventListener("touchend", handleTouchEnd);
        window.removeEventListener("touchcancel", handleTouchEnd);
      };
    }

    return undefined;
  }, [dragState, endRowDrag, moveRowDrag]);

  const getRowDragOffset = useCallback(
    (id: string) => {
      if (!dragState) return 0;

      const index = targetTzs.indexOf(id);
      if (index < 0 || id === dragState.id) return 0;

      if (
        dragState.startIndex < dragState.nextIndex &&
        index > dragState.startIndex &&
        index <= dragState.nextIndex
      ) {
        return -dragState.rowStride;
      }

      if (
        dragState.startIndex > dragState.nextIndex &&
        index >= dragState.nextIndex &&
        index < dragState.startIndex
      ) {
        return dragState.rowStride;
      }

      return 0;
    },
    [dragState, targetTzs],
  );

  const source = findTimezone(sourceTz);
  const sourceTime = formatTime(now, sourceTz, timeFormat);
  const [clock, period] = sourceTime.split(" ");
  const sourceDateLabel = new Intl.DateTimeFormat(getIntlLocale(locale), {
    timeZone: sourceTz,
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(now);

  useEffect(() => {
    setIsCustom(false);
  }, [setIsCustom]);

  return (
    <section className="mx-auto w-full space-y-8 overflow-x-hidden rounded-[2rem] border border-[#d8e5ef] bg-white/78 p-4 backdrop-blur-sm md:space-y-10 md:p-6 dark:border-[#2e4f66] dark:bg-[#0f2438]/70">
      <div className="grid min-w-0 gap-8 xl:min-h-[520px] xl:grid-cols-[360px_minmax(0,1fr)_250px] xl:items-center">
        <div className="order-2 w-full min-w-0 space-y-4 xl:order-1">
          <div className="space-y-1">
            <div className="flex items-start justify-between gap-3">
              <h1 className="min-w-0 flex-1 text-3xl font-medium tracking-tight text-[#10324a] dark:text-[#ecf9fd] md:text-2xl">
                {t.timeConverter.title}
              </h1>
              <span className="hidden shrink-0 whitespace-nowrap rounded-full bg-[#e8f7f5] px-3 py-1 text-xs font-medium text-[#0f766e] sm:inline-flex dark:bg-[#14374d] dark:text-[#5eead4]">
                {t.timeConverter.zones(targetTzs.length + 1)}
              </span>
            </div>
            <div className="space-y-2 sm:block">
              <p className="min-w-0 text-sm text-[#668197] dark:text-[#9ec1d2]">
                {t.timeConverter.subtitle}
              </p>
              <span className="inline-flex w-fit shrink-0 whitespace-nowrap rounded-full bg-[#e8f7f5] px-3 py-1 text-xs font-medium text-[#0f766e] sm:hidden dark:bg-[#14374d] dark:text-[#5eead4]">
                {t.timeConverter.zones(targetTzs.length + 1)}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-medium uppercase tracking-wide text-[#7b98aa] dark:text-[#7f9fb2]">
              {t.timeConverter.homeCountry}
            </Label>
            <TimezoneCombobox
              value={sourceTz}
              onSelect={(tz) => setSourceTz(tz.id)}
              searchPlaceholder={t.combobox.searchPlaceholder}
              emptyText={t.combobox.noTimezoneFound}
              className="h-12 rounded-xl border-[#dbe7ef] bg-white px-4 shadow-none dark:border-[#2e4f66] dark:bg-[#0f2438] dark:text-[#d8edf4]"
            />
          </div>

          <div
            ref={listRef}
            className="w-full min-w-0 space-y-2 overflow-x-hidden rounded-[18px] border border-[#d8e5ef] bg-[#fbfcff] p-2 dark:border-[#2e4f66] dark:bg-[#0a1b2b]"
          >
            <CountryRow
              id={sourceTz}
              date={now}
              sourceTz={sourceTz}
              locale={locale}
              t={t.countryRow}
              active
              locked
            />
            {targetTzs.map((id) => (
              <CountryRow
                key={id}
                id={id}
                date={now}
                sourceTz={sourceTz}
                locale={locale}
                t={t.countryRow}
                placeholder={dragState?.id === id}
                dragOffset={getRowDragOffset(id)}
                onRemove={() => removeTargetTz(id)}
                onDragPointerDown={startRowDrag}
                onDragTouchStart={startRowTouchDrag}
              />
            ))}
          </div>

          {dragState &&
            typeof document !== "undefined" &&
            createPortal(
              <div
                className="pointer-events-none fixed z-[999]"
                style={{
                  left: dragState.pointerX - dragState.offsetX,
                  top: dragState.pointerY - dragState.offsetY,
                  width: dragState.width,
                  height: dragState.height,
                }}
              >
                <CountryRow
                  id={dragState.id}
                  date={now}
                  sourceTz={sourceTz}
                  locale={locale}
                  t={t.countryRow}
                  dragging
                  overlay
                />
              </div>,
              document.body,
            )}

          <div className="space-y-2">
            <Label className="text-xs font-medium uppercase tracking-wide text-[#7b98aa] dark:text-[#7f9fb2]">
              {t.timeConverter.addCountry}
            </Label>
            <TimezoneCombobox
              onSelect={(tz) => addTargetTz(tz.id)}
              placeholder={t.timeConverter.addCountryPlaceholder}
              searchPlaceholder={t.combobox.searchPlaceholder}
              emptyText={t.combobox.noTimezoneFound}
              exclude={[sourceTz, ...targetTzs]}
              className="h-12 rounded-xl border-[#dbe7ef] bg-white px-4 shadow-none dark:border-[#2e4f66] dark:bg-[#0f2438] dark:text-[#d8edf4]"
            />
          </div>
        </div>

        <div className="order-1 min-w-0 text-center xl:order-2">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#dbe7ef] px-4 py-2 text-sm font-medium text-[#668197] xl:hidden dark:border-[#2e4f66] dark:text-[#9ec1d2]">
            <CalendarClock className="h-4 w-4" />
            {sourceDateLabel}
          </div>
          <div className="mt-7 font-sans text-[clamp(2.6rem,13vw,6rem)] font-medium leading-none tracking-tight text-[#10324a] dark:text-[#ecf9fd] md:mt-8">
            {clock}
            {period && (
              <span className="ml-2 inline-block text-[clamp(1.5rem,3.5vw,2.5rem)] font-medium text-[#898fa4] dark:text-[#7f9fb2] md:ml-3">
                {period}
              </span>
            )}
          </div>
          <div className="mt-5 text-lg font-medium text-[#10324a] dark:text-[#ecf9fd]">
            {source ? `${source.flag} ${source.city}, ${source.country}` : sourceTz}
          </div>
          <div className="mt-2 break-words text-sm text-[#6f889c] dark:text-[#9ec1d2]">
            {t.timeConverter.baseTime(getOffsetString(sourceTz, now))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 max-[420px]:grid max-[420px]:w-full max-[420px]:grid-cols-1 md:mt-10 xl:hidden">
            <Button
              variant="outline"
              className={cn(
                "h-12 rounded-full border-[#d4e3ec] bg-white px-6 text-[#10324a] shadow-none transition hover:border-[#b3ddd6] hover:bg-[#f4fbfa] max-[420px]:w-full max-[420px]:justify-center dark:border-[#355d76] dark:bg-[#14374d] dark:text-[#d8edf4] dark:hover:border-[#3e6883]",
                !isCustom &&
                  "border-[#bfe6df] bg-[#e8f7f5] text-[#0f766e] dark:border-[#3e6883] dark:bg-[#14374d] dark:text-[#5eead4]",
              )}
              onClick={() => setIsCustom(false)}
              aria-pressed={!isCustom}
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              {t.timeConverter.now}
            </Button>
            <DateTimePicker
              value={now}
              sourceTz={sourceTz}
              locale={locale}
              t={t.dateTimePicker}
              buttonClassName="max-[420px]:w-full max-[420px]:justify-center"
              active={isCustom}
              onChange={(timestamp) => {
                setIsCustom(true);
                setCustomTime(timestamp);
              }}
            />
          </div>

          <div className="mt-5 text-xs font-medium uppercase tracking-wide text-[#7b98aa] dark:text-[#7f9fb2]">
            {isCustom ? t.timeConverter.calendarTime : t.timeConverter.realtimeClock}
          </div>
        </div>

        <div className="order-3 hidden min-w-0 w-full max-w-[250px] justify-self-end gap-3 xl:grid">
          <div className="flex h-12 min-w-0 items-center gap-2.5 rounded-2xl border border-[#d4e3ec] bg-white px-4 text-sm font-medium text-[#668197] dark:border-[#2e4f66] dark:bg-[#0f2438] dark:text-[#9ec1d2]">
            <CalendarClock className="h-4 w-4 shrink-0" />
            <span className="min-w-0 truncate">{sourceDateLabel}</span>
          </div>
          <Button
            variant="outline"
            className={cn(
              "h-12 min-w-0 w-full justify-start gap-2.5 rounded-2xl border-[#d4e3ec] bg-white px-4 text-sm font-medium text-[#10324a] shadow-none transition hover:border-[#b3ddd6] hover:bg-[#f4fbfa] dark:border-[#2e4f66] dark:bg-[#0f2438] dark:text-[#d8edf4] dark:hover:bg-[#14374d]",
              !isCustom &&
                "border-[#bfe6df] bg-[#e8f7f5] text-[#0f766e] dark:border-[#3e6883] dark:bg-[#14374d] dark:text-[#5eead4]",
            )}
            onClick={() => setIsCustom(false)}
            aria-pressed={!isCustom}
          >
            <RotateCcw className="h-4 w-4 shrink-0" />
            <span className="min-w-0 truncate">{t.timeConverter.now}</span>
          </Button>
          <DateTimePicker
            value={now}
            sourceTz={sourceTz}
            locale={locale}
            t={t.dateTimePicker}
            active={isCustom}
            onChange={(timestamp) => {
              setIsCustom(true);
              setCustomTime(timestamp);
            }}
            buttonClassName="h-12 min-w-0 w-full justify-start gap-2.5 rounded-2xl px-4"
          />
        </div>
      </div>

      <div className="grid gap-8 border-t border-[#d8e5ef] pt-8 text-sm dark:border-[#2e4f66] md:grid-cols-4">
        {t.timeConverter.infoCards.map(({ title, body }) => (
          <div key={title}>
            <h3 className="font-medium text-[#10324a] dark:text-[#ecf9fd]">{title}</h3>
            <p className="mt-2 leading-relaxed text-[#557287] dark:text-[#9ec1d2]">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
