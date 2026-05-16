import { ArrowRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Circuit grid backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.18] dark:opacity-[0.1]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 -z-0 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklab, var(--color-primary) 25%, transparent), transparent)",
        }}
      />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 py-16 text-center md:py-24">
        <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          Realtime · Free · No sign-up
        </span>
        <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
          Convert <span className="text-primary">world time</span>
          <br />
          across every city, instantly
        </h1>
        <p className="mt-5 max-w-xl text-balance text-base text-muted-foreground md:text-lg">
          A simple, live timezone converter for teams, travelers, and anyone working across borders.
          No setup, no backend — just time, everywhere.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg" className="gap-2">
            <a href="#converter">
              Open Converter <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="gap-2">
            <a href="#favorites">
              <Github className="h-4 w-4" /> View Favorites
            </a>
          </Button>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-2 text-xs">
          {["Live clock", "60+ cities", "12h / 24h", "Dark mode"].map((c) => (
            <span
              key={c}
              className="rounded-full border border-border bg-card px-3 py-1 text-muted-foreground"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
