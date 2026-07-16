import { createFileRoute, Link } from "@tanstack/react-router";
import { personalities } from "@/lib/personalities";

export const Route = createFileRoute("/personalities")({
  head: () => ({
    meta: [
      { title: "The Roster — 14 personalities to train against | sKi" },
      {
        name: "description",
        content:
          "Meet the 14 AI personalities you'll spar against — from the Skeptic to the Silent Judge to the Negotiator.",
      },
      { property: "og:title", content: "The Roster — sKi" },
      {
        property: "og:description",
        content:
          "14 AI personalities. From skeptic to manipulator to negotiator. Pick your sparring partner.",
      },
    ],
  }),
  component: PersonalitiesPage,
});

function PersonalitiesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="max-w-3xl">
        <div className="text-xs uppercase tracking-[0.25em] text-primary">Personality roster</div>
        <h1 className="mt-4 font-display text-6xl md:text-8xl leading-[0.95]">
          Fourteen people. <em className="text-primary">Every</em> hard conversation.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          Each personality is built from real research on communication, negotiation, and behavioral
          psychology. Pick one, take the punch, throw one back.
        </p>
      </div>

      <div className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2">
        {personalities.map((p) => (
          <Link
            key={p.id}
            to="/training/$id"
            params={{ id: p.id }}
            className="group relative bg-background p-8 transition hover:bg-card"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="font-mono text-xs text-muted-foreground">
                  #{String(p.number).padStart(2, "0")} · {p.emotion}
                </div>
                <h2 className="mt-3 font-display text-4xl">
                  {p.name}
                  {p.premium && (
                    <span className="ml-2 inline-flex items-center rounded-full border border-primary/50 px-2 py-0.5 align-middle text-[10px] uppercase tracking-widest text-primary">
                      Pro
                    </span>
                  )}
                </h2>
                <p className="mt-1 text-sm italic text-muted-foreground">"{p.archetype}"</p>
              </div>
              <div className="flex gap-0.5" aria-label={`difficulty ${p.difficulty} of 5`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 w-4 rounded-full ${i < p.difficulty ? "bg-primary" : "bg-border"}`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-4 text-sm md:grid-cols-2">
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                  Behavior
                </div>
                <ul className="space-y-1 text-foreground/85">
                  {p.behavior.slice(0, 3).map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="text-primary">—</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                  Trains you for
                </div>
                <ul className="space-y-1 text-foreground/85">
                  {p.useCases.slice(0, 3).map((u) => (
                    <li key={u} className="flex gap-2">
                      <span className="text-primary">—</span>
                      {u}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-border pt-4 text-xs uppercase tracking-widest text-muted-foreground">
              <span>Best for: {p.bestFor}</span>
              <span className="text-primary opacity-60 transition group-hover:opacity-100">
                Spar →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
