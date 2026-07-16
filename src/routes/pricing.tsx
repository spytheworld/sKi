import { createFileRoute, Link } from "@tanstack/react-router";

type PricingTier = {
  name: string;
  price: string;
  cadence: string;
  tag: string;
  features: string[];
  cta: string;
  to: string;
  featured?: boolean;
};

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — sKi" },
      {
        name: "description",
        content: "Free forever plan, Pro for daily training, Teams for companies.",
      },
      { property: "og:title", content: "sKi Pricing" },
      {
        property: "og:description",
        content: "Free forever, Pro at $14/mo, Teams for enterprises.",
      },
    ],
  }),
  component: Pricing,
});

const tiers: PricingTier[] = [
  {
    name: "Rookie",
    price: "$0",
    cadence: "forever",
    tag: "For the curious",
    features: [
      "3 sparring sessions / week",
      "4 core personalities",
      "Post-session summary",
      "Text-only mode",
    ],
    cta: "Start free",
    to: "/training",
  },
  {
    name: "Pro",
    price: "$14",
    cadence: "per month",
    featured: true,
    tag: "For the serious",
    features: [
      "Unlimited sessions",
      "All 14 personalities",
      "Live voice coaching",
      "Progress dashboard & Mastery graphs",
      "Daily 3-min challenge",
      "Scenario library",
    ],
    cta: "Start 7-day trial",
    to: "/training",
  },
  {
    name: "Teams",
    price: "Custom",
    cadence: "per seat",
    tag: "For companies",
    features: [
      "Everything in Pro",
      "Team dashboard & benchmarks",
      "Custom scenarios",
      "SSO & SAML",
      "Manager reporting",
      "Dedicated CSM",
    ],
    cta: "Talk to sales",
    to: "/about",
  },
];

function Pricing() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="max-w-2xl">
        <div className="text-xs uppercase tracking-[0.25em] text-primary">Pricing</div>
        <h1 className="mt-4 font-display text-6xl md:text-7xl leading-[0.95]">
          Cheaper than one bad conversation.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          Start free. Upgrade when you notice the reps working.
        </p>
      </div>

      <div className="mt-16 grid gap-6 lg:grid-cols-3">
        {tiers.map((t) => (
          <div
            key={t.name}
            className={`relative flex flex-col rounded-3xl border p-8 ${
              t.featured
                ? "border-primary bg-gradient-to-br from-primary/10 to-card shadow-[0_20px_80px_-30px] shadow-primary/50"
                : "border-border bg-card"
            }`}
          >
            {t.featured && (
              <div className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-primary-foreground">
                Most chosen
              </div>
            )}
            <div className="text-xs uppercase tracking-widest text-muted-foreground">{t.tag}</div>
            <div className="mt-2 font-display text-4xl">{t.name}</div>
            <div className="mt-6 flex items-baseline gap-2">
              <div className="font-display text-6xl">{t.price}</div>
              <div className="text-sm text-muted-foreground">{t.cadence}</div>
            </div>
            <ul className="mt-8 space-y-3 text-sm">
              {t.features.map((f) => (
                <li key={f} className="flex gap-2 text-foreground/85">
                  <span className="text-primary">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <Link
                to={t.to}
                className={`block rounded-full px-5 py-3 text-center text-sm font-medium ${
                  t.featured
                    ? "bg-primary text-primary-foreground"
                    : "border border-border hover:border-primary"
                }`}
              >
                {t.cta}
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="mt-24">
        <h2 className="font-display text-4xl mb-8">Small print, plain English</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["Can I cancel anytime?", "Yes. One click, no calls, no forms. Your progress stays."],
            [
              "Do you really use AI?",
              "Yes — every personality is powered by a fine-tuned model with guardrails so the roleplay stays useful, not cruel.",
            ],
            [
              "Is my data private?",
              "Sessions are yours. We don't train shared models on your conversations.",
            ],
            [
              "What about voice?",
              "Pro includes voice mode with tone, tempo, and filler-word analysis.",
            ],
          ].map(([q, a]) => (
            <div key={q} className="rounded-2xl border border-border bg-card p-6">
              <div className="font-display text-xl">{q}</div>
              <p className="mt-2 text-sm text-muted-foreground">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
