import { createFileRoute, Link } from "@tanstack/react-router";
import { personalities } from "@/lib/personalities";

export const Route = createFileRoute("/training/")({
  head: () => ({
    meta: [
      { title: "Training Hub — Pick your sparring partner | sKi" },
      { name: "description", content: "Choose a personality, set difficulty, and start a live sparring session." },
    ],
  }),
  component: TrainingHub,
});

function TrainingHub() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-primary">Training hub</div>
          <h1 className="mt-3 font-display text-6xl md:text-7xl">Who are you sparring today?</h1>
        </div>
        <div className="rounded-2xl border border-border bg-card px-5 py-3 text-sm">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Streak</div>
          <div className="font-display text-3xl text-primary">7 days</div>
        </div>
      </div>

      {/* daily challenge */}
      <div className="mt-12 grain relative overflow-hidden rounded-3xl border border-primary/40 bg-gradient-to-br from-primary/15 via-card to-card p-8 md:p-12">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="text-xs uppercase tracking-widest text-primary">Daily challenge · 3 min</div>
            <h2 className="mt-2 font-display text-3xl md:text-4xl">
              Convince the Skeptic that your idea isn't a rerun of something they've already dismissed.
            </h2>
          </div>
          <Link to="/training/$id" params={{ id: "skeptic" }} className="inline-flex h-12 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground">
            Take the challenge →
          </Link>
        </div>
      </div>

      {/* grid */}
      <div className="mt-16">
        <h3 className="font-display text-3xl mb-6">All personalities</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {personalities.map((p) => (
            <Link
              key={p.id}
              to="/training/$id"
              params={{ id: p.id }}
              className="group relative rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/60"
            >
              <div className="flex items-start justify-between">
                <div className="font-mono text-xs text-muted-foreground">#{String(p.number).padStart(2, "0")}</div>
                {p.premium && <span className="rounded-full border border-primary/50 px-2 py-0.5 text-[10px] uppercase tracking-widest text-primary">Pro</span>}
              </div>
              <h4 className="mt-4 font-display text-2xl">{p.name}</h4>
              <p className="mt-1 text-xs italic text-muted-foreground">"{p.archetype}"</p>
              <div className="mt-6 flex items-center justify-between">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className={`h-1 w-3 rounded-full ${i < p.difficulty ? "bg-primary" : "bg-border"}`} />
                  ))}
                </div>
                <span className="text-xs uppercase tracking-widest text-primary opacity-0 transition group-hover:opacity-100">Spar →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
