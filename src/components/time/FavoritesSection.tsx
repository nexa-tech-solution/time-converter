import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTimeStore } from "@/store/useTimeStore";
import { useCurrentTime } from "@/hooks/useCurrentTime";
import { TimezoneCard } from "./TimezoneCard";
import { TimezoneCombobox } from "./TimezoneCombobox";

export function FavoritesSection() {
  const { favorites, sourceTz, addTargetTz, toggleFavorite } = useTimeStore();
  const now = useCurrentTime();

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Favorites</h2>
          <p className="text-sm text-muted-foreground">Your starred cities, always at hand.</p>
        </div>
        <div className="w-56 max-w-full">
          <TimezoneCombobox
            onSelect={(tz) => toggleFavorite(tz.id)}
            placeholder="Star a city…"
            exclude={favorites}
          />
        </div>
      </div>

      {favorites.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border/80 bg-card/50 p-8 text-center">
          <p className="text-sm text-muted-foreground">Tap the star on any city to save it here.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((id) => (
            <div key={id} className="relative">
              <TimezoneCard tzId={id} date={now} sourceTz={sourceTz} compact />
              <Button
                variant="secondary"
                size="sm"
                className="mt-2 w-full gap-1.5"
                onClick={() => addTargetTz(id)}
              >
                <Plus className="h-3.5 w-3.5" />
                Add to comparison
              </Button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
