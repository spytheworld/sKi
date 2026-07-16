import { createFileRoute, Link } from "@tanstack/react-router";
import { personalities } from "@/lib/personalities";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="grain relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" />
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-28 md:pt-32 md:pb-40">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Project sKi — v0.1 preview
          </div>
          <h1 className="mt-6 font-display text-6xl leading-[0.95] md:text-8xl lg:text-[9rem]">
            Difficult people,
            <br />
            <em className="text-primary not-italic">practiced</em> until they're
            <br />
            no longer difficult.
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground text-balance md:text-xl">
            sKi is a sparring gym for conversation. Spar against 14 AI personalities — the skeptic,
            the manipulator, the silent judge, the negotiator — with live coaching on tone, tempo,
            and persuasion. Duolingo, but for the hard talks.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/training"
              className="inline-flex h-12 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-[0_10px_40px_-10px] shadow-primary/60 transition-transform hover:-translate-y-0.5"
            >
              Start free spar →
            </Link>
            <Link
              to="/personalities"
              className="inline-flex h-12 items-center rounded-full border border-border px-6 text-sm"
            >
              Meet the 14 personalities
            </Link>
          </div>

          {/* stat strip */}
          <div className="mt-24 grid grid-cols-2 gap-8 border-t border-border pt-10 md:grid-cols-4">
            {[
              ["14", "Personalities"],
              ["5", "Difficulty tiers"],
              ["5 min", "Daily challenge"],
              ["Live", "Voice coaching"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-5xl">{n}</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BIG PULL QUOTE */}
      <section className="border-y border-border bg-card/40">
        <div className="mx-auto max-w-5xl px-6 py-24 md:py-32">
          <p className="font-display text-3xl leading-tight md:text-5xl text-balance">
            "You don't rise to the level of your ambition. You{" "}
            <em className="text-primary">fall</em> to the level of your training." So we built the
            gym.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="flex items-end justify-between gap-6 mb-14">
          <h2 className="font-display text-5xl md:text-6xl">The loop</h2>
          <div className="text-sm text-muted-foreground max-w-xs">
            Four minutes a day. That's the whole method.
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {[
            {
              n: "01",
              t: "Pick a personality",
              d: "Skeptic. Manipulator. Silent judge. Pick who you need to beat this week.",
            },
            {
              n: "02",
              t: "Get thrown in",
              d: "No warm-up. The AI opens with a real cold-line — you respond.",
            },
            {
              n: "03",
              t: "Live coaching",
              d: "Filler words, defensive tone, missed mirror opportunities — flagged in real time.",
            },
            {
              n: "04",
              t: "Ship the rep",
              d: "Every session logs to your Mastery graph. Watch the curve bend.",
            },
          ].map((s, i) => (
            <div
              key={s.n}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:-translate-y-1"
            >
              <div className="font-mono text-xs text-primary">{s.n}</div>
              <h3 className="mt-4 font-display text-2xl">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              <div className="absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition" />
            </div>
          ))}
        </div>
      </section>

      {/* PERSONALITY PREVIEW */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-primary mb-3">Roster</div>
            <h2 className="font-display text-5xl md:text-6xl">
              Fourteen people you'd rather avoid.
            </h2>
          </div>
          <Link
            to="/personalities"
            className="text-sm underline decoration-primary underline-offset-4 hover:text-primary"
          >
            See the full roster →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {personalities.slice(0, 6).map((p) => (
            <Link
              key={p.id}
              to="/training/$id"
              params={{ id: p.id }}
              className="group relative rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/60"
            >
              <div className="flex items-start justify-between">
                <div className="font-mono text-xs text-muted-foreground">
                  #{String(p.number).padStart(2, "0")}
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 w-3 rounded-full ${i < p.difficulty ? "bg-primary" : "bg-border"}`}
                    />
                  ))}
                </div>
              </div>
              <h3 className="mt-6 font-display text-3xl">{p.name}</h3>
              <p className="mt-1 text-sm italic text-muted-foreground">"{p.archetype}"</p>
              <p className="mt-4 text-sm text-foreground/80 line-clamp-2">{p.behavior[0]}</p>
              <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
                <span>{p.emotion}</span>
                <span className="text-primary opacity-0 transition group-hover:opacity-100">
                  Spar →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grain relative overflow-hidden rounded-3xl border border-primary/40 bg-gradient-to-br from-primary/20 via-card to-card p-10 md:p-20">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-5xl md:text-6xl">
              Your next hard conversation is coming.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Show up already sharp. First three sessions are free — no card, no drama.
            </p>
            <Link
              to="/training"
              className="mt-8 inline-flex h-12 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground"
            >
              Start sparring →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
