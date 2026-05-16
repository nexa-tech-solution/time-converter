import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { getUserTimezone } from "@/lib/time-utils";

export type TimeFormat = "12h" | "24h";
export type Theme = "light" | "dark";

type State = {
  sourceTz: string;
  targetTzs: string[];
  customTime: number | null; // ms epoch when in custom mode
  isCustom: boolean;
  timeFormat: TimeFormat;
  favorites: string[];
  theme: Theme;
};

type Actions = {
  setSourceTz: (id: string) => void;
  addTargetTz: (id: string) => void;
  removeTargetTz: (id: string) => void;
  reorderTargetTz: (fromId: string, toId: string) => void;
  setTargetTzs: (ids: string[]) => void;
  setCustomTime: (ts: number | null) => void;
  setIsCustom: (b: boolean) => void;
  toggleFormat: () => void;
  setTheme: (t: Theme) => void;
  toggleFavorite: (id: string) => void;
};

const defaultTargets = ["America/New_York", "Europe/London", "Asia/Tokyo"];

export const useTimeStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      sourceTz: getUserTimezone(),
      targetTzs: defaultTargets,
      customTime: null,
      isCustom: false,
      timeFormat: "24h",
      favorites: ["Asia/Singapore", "Europe/Paris"],
      theme: "light",
      setSourceTz: (id) => set({ sourceTz: id }),
      addTargetTz: (id) => {
        const cur = get().targetTzs;
        if (cur.includes(id)) return;
        set({ targetTzs: [...cur, id] });
      },
      removeTargetTz: (id) => set({ targetTzs: get().targetTzs.filter((x) => x !== id) }),
      setTargetTzs: (ids) => set({ targetTzs: ids }),
      reorderTargetTz: (fromId, toId) => {
        const cur = get().targetTzs;
        const fromIndex = cur.indexOf(fromId);
        const toIndex = cur.indexOf(toId);
        if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex) return;

        const next = [...cur];
        const [moved] = next.splice(fromIndex, 1);
        next.splice(toIndex, 0, moved);
        set({ targetTzs: next });
      },
      setCustomTime: (ts) => set({ customTime: ts }),
      setIsCustom: (b) => set({ isCustom: b, customTime: b ? Date.now() : null }),
      toggleFormat: () => set({ timeFormat: get().timeFormat === "12h" ? "24h" : "12h" }),
      setTheme: (t) => set({ theme: t }),
      toggleFavorite: (id) => {
        const f = get().favorites;
        set({ favorites: f.includes(id) ? f.filter((x) => x !== id) : [...f, id] });
      },
    }),
    {
      name: "world-time-store",
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? localStorage : (undefined as never),
      ),
      partialize: (s) => ({
        favorites: s.favorites,
        theme: s.theme,
        timeFormat: s.timeFormat,
        targetTzs: s.targetTzs,
      }),
    },
  ),
);
