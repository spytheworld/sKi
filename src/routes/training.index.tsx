import { createFileRoute, Link } from "@tanstack/react-router";
import { scenarios } from "@/lib/scenarios";
import { Mic, Zap, BookOpen, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/training/")({
  head: () => ({
    meta: [
      { title: "Training Dashboard | sKi" },
      {
        name: "description",
        content:
          "Your daily sparring dashboard. Complete challenges, browse scenarios, and warm up your voice.",
      },
    ],
  }),
  component: TrainingHub,
});

function TrainingHub() {
  // Grab a few curated scenarios for the dashboard
  const featuredScenarios = scenarios.slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-primary">Training hub</div>
          <h1 className="mt-3 font-display text-6xl md:text-7xl">Ready to spar?</h1>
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
            <div className="text-xs uppercase tracking-widest text-primary">
              Daily challenge · 5 minutes
            </div>
            <h2 className="mt-2 font-display text-3xl md:text-4xl">
              Convince the Skeptic that your idea isn't a rerun of something they've already
              dismissed.
            </h2>
          </div>
          <Link
            to="/training/$id"
            params={{ id: "skeptic" }}
            search={{
              challenge:
                "Convince the Skeptic that your idea isn't a rerun of something they've already dismissed.",
            }}
            className="inline-flex h-12 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition hover:-translate-y-0.5"
          >
            Take the challenge →
          </Link>
        </div>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-3">
        {/* Recommended Scenarios */}
        <div className="lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-display text-3xl">Recommended Scenarios</h3>
            <Link to="/scenarios" className="text-sm text-primary hover:underline">
              View all 100
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {featuredScenarios.map((scenario) => (
              <Link
                key={scenario.id}
                to="/scenarios/$id"
                params={{ id: scenario.id }}
                className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
              >
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                    {scenario.category}
                  </div>
                  <h4 className="mt-2 font-display text-2xl group-hover:text-primary transition-colors">
                    {scenario.title}
                  </h4>
                  <p className="mt-2 text-xs text-muted-foreground line-clamp-3">
                    {scenario.briefing}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition group-hover:opacity-100">
                  Enter scenario{" "}
                  <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="font-display text-3xl mb-6">Training Regimen</h3>
          <div className="grid gap-3">
            <Link
              to="/vocal-coach"
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition hover:-translate-y-1 hover:border-primary/50"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <Mic className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                  Vocal Warm-up
                </h4>
                <p className="text-xs text-muted-foreground">Prepare your voice before sparring</p>
              </div>
            </Link>

            <Link
              to="/personalities"
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition hover:-translate-y-1 hover:border-primary/50"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                  Free Sparring
                </h4>
                <p className="text-xs text-muted-foreground">Pick any personality to chat with</p>
              </div>
            </Link>

            <Link
              to="/scenarios"
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition hover:-translate-y-1 hover:border-primary/50"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                  Browse Scenarios
                </h4>
                <p className="text-xs text-muted-foreground">
                  Find specific situations to practice
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
