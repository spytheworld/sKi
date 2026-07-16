import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — sKi" },
      { name: "description", content: "Why we built a sparring gym for conversation." },
      { property: "og:title", content: "About sKi" },
      { property: "og:description", content: "Why we built a sparring gym for conversation." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
      <div className="text-xs uppercase tracking-[0.25em] text-primary">Our mission</div>
      <h1 className="mt-4 font-display text-6xl md:text-7xl leading-[0.95]">
        Every hard conversation deserves a warm-up.
      </h1>
      <div className="mt-12 space-y-8 text-lg text-foreground/85 leading-relaxed">
        <p>
          Athletes train. Musicians rehearse. Pilots simulate. And then the rest of us walk into the
          most consequential moments of our lives — a raise ask, a hostile investor meeting, a
          parent losing their temper — completely cold.
        </p>
        <p>
          <em className="text-primary">Project sKi</em> exists because talking to difficult people
          is a skill. Skills respond to reps. Reps require a partner who can play someone else, take
          a punch, and give it back. That partner has never existed at scale. Now it does.
        </p>
        <p className="font-display text-3xl leading-tight text-foreground">
          Duolingo doesn't teach grammar theory. It makes you speak. sKi doesn't teach communication
          theory. It makes you communicate — under pressure, until the pressure feels normal.
        </p>
      </div>

      <div className="mt-24 grid gap-6 md:grid-cols-3">
        {[
          [
            "FBI negotiation",
            "Chris Voss's tactical empathy, mirroring, and calibrated questions.",
          ],
          [
            "Behavioral science",
            "Kahneman on framing, Cialdini on influence, Grant on rethinking.",
          ],
          [
            "Deliberate practice",
            "Ericsson's model — narrow reps, immediate feedback, ratcheting difficulty.",
          ],
        ].map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-border bg-card p-6">
            <div className="font-display text-2xl">{t}</div>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>

      <div className="mt-24 rounded-3xl border border-primary/40 bg-gradient-to-br from-primary/15 to-card p-10 md:p-14">
        <h2 className="font-display text-4xl md:text-5xl">Ready for a round?</h2>
        <p className="mt-3 text-muted-foreground">
          Pick a personality. Three minutes. See how it feels.
        </p>
        <Link
          to="/training"
          className="mt-6 inline-flex h-12 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground"
        >
          Start sparring →
        </Link>
      </div>
    </div>
  );
}
