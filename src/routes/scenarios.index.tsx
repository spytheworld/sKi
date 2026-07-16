import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { scenarios, getCategories, type Scenario } from "@/lib/scenarios";
import { Search, Filter, ChevronRight, Zap } from "lucide-react";

export const Route = createFileRoute("/scenarios/")({
  head: () => ({
    meta: [
      { title: "Scenarios — 100 Real-World Situations | sKi" },
      {
        name: "description",
        content:
          "Pick from 100 immersive real-world scenarios — negotiations, conflicts, pitches, and more — then choose a personality and intensity to practice.",
      },
    ],
  }),
  component: ScenariosPage,
});

const difficultyLabel = (d: number) =>
  ["", "Beginner", "Easy", "Medium", "Hard", "Expert"][d] ?? "?";
const difficultyColor = (d: number) =>
  [
    "",
    "bg-emerald-500/15 text-emerald-400",
    "bg-sky-500/15 text-sky-400",
    "bg-amber-500/15 text-amber-400",
    "bg-orange-500/15 text-orange-400",
    "bg-rose-500/15 text-rose-400",
  ][d] ?? "";

function ScenariosPage() {
  const categories = useMemo(() => ["All", ...getCategories()], []);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [diffFilter, setDiffFilter] = useState<number | null>(null);

  const filtered = useMemo(() => {
    let list: Scenario[] = scenarios;
    if (activeCategory !== "All") {
      list = list.filter((s) => s.category === activeCategory);
    }
    if (diffFilter !== null) {
      list = list.filter((s) => s.difficulty === diffFilter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.briefing.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          s.setting.toLowerCase().includes(q),
      );
    }
    return list;
  }, [activeCategory, search, diffFilter]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 md:py-16">
      {/* Hero */}
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          <Zap className="h-3 w-3" /> 100 scenarios
        </span>
        <h1 className="mt-4 font-display text-4xl md:text-5xl leading-[1.1]">
          Real-World Scenarios
        </h1>
        <p className="mt-3 text-muted-foreground text-base leading-relaxed max-w-lg">
          Step into hyper-realistic situations — from salary negotiations to crisis management. Pick
          a scenario, choose who you're facing, dial the intensity, and start sparring.
        </p>
      </div>

      {/* Filters row */}
      <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition border ${
                activeCategory === cat
                  ? "bg-primary border-primary text-primary-foreground font-semibold shadow-sm"
                  : "bg-card border-border hover:border-primary/50 text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search + difficulty filter */}
        <div className="flex items-center gap-3">
          {/* Difficulty dropdown */}
          <div className="relative">
            <button
              onClick={() => setDiffFilter(diffFilter === null ? 1 : null)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs transition ${
                diffFilter !== null
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              <Filter className="h-3.5 w-3.5" />
              {diffFilter !== null ? difficultyLabel(diffFilter) : "Difficulty"}
            </button>
            {diffFilter !== null && (
              <div className="absolute top-full right-0 z-10 mt-1.5 flex flex-col rounded-xl border border-border bg-card p-1.5 shadow-xl">
                {[1, 2, 3, 4, 5].map((d) => (
                  <button
                    key={d}
                    onClick={() => setDiffFilter(d === diffFilter ? null : d)}
                    className={`rounded-lg px-3 py-1.5 text-left text-xs transition ${
                      d === diffFilter
                        ? "bg-primary/15 text-primary font-medium"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {difficultyLabel(d)} ({d}/5)
                  </button>
                ))}
              </div>
            )}
          </div>
          {/* Search */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search scenarios…"
              className="h-9 w-56 rounded-full border border-border bg-background pl-9 pr-4 text-xs outline-none focus:border-primary transition"
            />
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="mt-6 text-xs text-muted-foreground">
        Showing {filtered.length} of {scenarios.length} scenarios
        {activeCategory !== "All" && (
          <span>
            {" "}
            in <strong className="text-foreground">{activeCategory}</strong>
          </span>
        )}
      </div>

      {/* Scenario Grid */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((scenario) => (
          <Link
            key={scenario.id}
            to="/scenarios/$id"
            params={{ id: scenario.id }}
            className="group relative flex flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5"
          >
            {/* Top bar */}
            <div className="flex items-start justify-between gap-2">
              <div
                className="grid h-9 w-9 shrink-0 place-items-center rounded-xl font-display text-sm font-bold"
                style={{
                  backgroundColor: scenario.color,
                  color: "oklch(0.16 0.008 60)",
                }}
              >
                {String(scenario.number).padStart(2, "0")}
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${difficultyColor(scenario.difficulty)}`}
              >
                {difficultyLabel(scenario.difficulty)}
              </span>
            </div>

            {/* Title */}
            <h3 className="mt-3 font-display text-lg leading-snug group-hover:text-primary transition-colors">
              {scenario.title}
            </h3>

            {/* Category + setting */}
            <div className="mt-1.5 flex items-center gap-2 text-[11px] text-muted-foreground">
              <span className="rounded-full border border-border px-2 py-0.5">
                {scenario.category}
              </span>
              <span className="truncate">{scenario.setting}</span>
            </div>

            {/* Briefing preview */}
            <p className="mt-3 flex-1 text-xs text-muted-foreground leading-relaxed line-clamp-3">
              {scenario.briefing}
            </p>

            {/* Skills */}
            <div className="mt-4 flex flex-wrap gap-1">
              {scenario.skillsTrained.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-secondary px-2 py-0.5 text-[10px] text-secondary-foreground"
                >
                  {s}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-4 flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition group-hover:opacity-100">
              Enter scenario{" "}
              <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-20 text-center">
          <p className="font-display text-2xl text-muted-foreground">
            No scenarios match your filters
          </p>
          <button
            onClick={() => {
              setActiveCategory("All");
              setSearch("");
              setDiffFilter(null);
            }}
            className="mt-4 rounded-full bg-secondary px-4 py-2 text-sm text-foreground"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
