import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { getPersonality, type Personality } from "@/lib/personalities";

export const Route = createFileRoute("/training/$id")({
  loader: ({ params }) => {
    const p = getPersonality(params.id);
    if (!p) throw notFound();
    return { personality: p };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `Spar with ${loaderData.personality.name} | sKi` },
          {
            name: "description",
            content: `Live sparring session with ${loaderData.personality.name}. ${loaderData.personality.archetype}.`,
          },
        ]
      : [{ title: "Spar | sKi" }, { name: "robots", content: "noindex" }],
  }),
  component: TrainingSession,
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-6 py-32 text-center">
      <h1 className="font-display text-5xl">Unknown personality</h1>
      <p className="mt-3 text-muted-foreground">This sparring partner isn't in the roster.</p>
      <Link
        to="/personalities"
        className="mt-6 inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm text-primary-foreground"
      >
        See the roster
      </Link>
    </div>
  ),
});

type Msg = { role: "ai" | "user"; text: string };

/* Simple client-side "AI" — pattern-matched replies per personality */
function generateReply(p: Personality, userText: string, turn: number): string {
  const t = userText.toLowerCase();
  const banks: Record<string, string[]> = {
    skeptic: [
      "That's a claim, not an answer. What evidence do you have?",
      "I've heard that pitch before. What makes yours different, specifically?",
      "Numbers. Give me numbers, not adjectives.",
      "Interesting. Now — what would prove you wrong?",
      "If it's that obvious, why hasn't anyone done it already?",
    ],
    manipulator: [
      "You know what, I really respect that you're pushing back. Most people just cave. Which is why I know you'll understand my position…",
      "I wasn't going to bring this up, but since you're being difficult — a lot of people are counting on this.",
      "Look, I'm just trying to help you here. It's honestly a bit hurtful that you'd assume otherwise.",
      "Okay, forget everything I said. Just tell me — what would it take?",
    ],
    expert: [
      "Right, but you're conflating two very different concepts. Let me unpack that.",
      "That's a common misconception among people newer to the field.",
      "Sure, in theory. In practice, that model broke down years ago.",
      "Have you actually read the underlying research, or just the summaries?",
    ],
    emotional: [
      "I just — I can't do this right now. Nobody understands.",
      "You're saying I should just calm down? Really? After everything?",
      "…okay. Okay. I'm listening. But you have to actually hear me.",
      "It's not about the thing. It's never been about the thing.",
    ],
    authority: [
      "Get to the point.",
      "That's not what I asked. Try again.",
      "I have another meeting in two minutes. Land it.",
      "Fine. What do you need from me?",
    ],
    stranger: [
      "Oh nice! And what brings you here?",
      "Ha, that's actually really interesting. I've never met anyone who does that.",
      "So — where are you from originally?",
      "You know what, we should stay in touch. Are you on LinkedIn?",
    ],
    contrarian: [
      "That's precisely the sort of thing people say when they haven't thought it through.",
      "Sure. Except every single example you just gave actually proves my point.",
      "Wrong. Next.",
      "Fine — I'll grant you that. But it doesn't change the conclusion.",
    ],
    "people-pleaser": [
      "Oh, yeah, no, totally, whatever you think is best.",
      "I mean, I don't want to make a fuss…",
      "It's fine, honestly. It's fine.",
      "Well… if you're asking me directly… I guess maybe I did have one small concern.",
    ],
    storyteller: [
      "Oh that reminds me of the time in 2014 — no wait, 2015 — when my cousin and I were driving through Nevada…",
      "Speaking of which — did I ever tell you about my dog? So he's got this thing where…",
      "Right, right, sure, but here's what's funny…",
      "Anyway, where were we?",
    ],
    "silent-judge": ["…", "Mm.", "Go on.", "I see."],
    optimist: [
      "Honestly? I think we're way overthinking this. It's going to work out.",
      "Sure, sure, but focus on the upside for a second — imagine if it does hit.",
      "Risk? What risk? Life's short. Ship it.",
      "You worry too much. Have I ever steered you wrong?",
    ],
    negotiator: [
      "Interesting number. What's the second number you'd accept?",
      "…",
      "I can do that — but I'll need three concessions in return.",
      "Let's be honest with each other. What's the real ceiling?",
    ],
    victim: [
      "Nobody in this company has ever listened to me. Not once.",
      "You say that but you don't know what I've been dealing with.",
      "I've tried everything. Everything. It never works.",
      "See? This is exactly what always happens to me.",
    ],
    mentor: [
      "That's a good instinct. Now — what's underneath it?",
      "Let me reflect that back: you're saying you feel stuck because of X. Is that right?",
      "What would you tell a friend in the same situation?",
      "You already know the answer. Say it out loud.",
    ],
  };

  const bank = banks[p.id] ?? ["Interesting. Tell me more."];
  // Slight context awareness
  if (t.includes("sorry")) return "Don't apologize. Argue.";
  if (t.length < 8) return bank[0];
  return bank[turn % bank.length];
}

function generateCoaching(userText: string): string[] {
  const tips: string[] = [];
  const filler = (userText.match(/\b(um|uh|like|basically|honestly|literally)\b/gi) || []).length;
  if (filler >= 2)
    tips.push(
      `${filler} filler words — pause instead of "${(userText.match(/\b(um|uh|like)\b/i) || ["um"])[0]}".`,
    );
  if (userText.length < 30) tips.push("Short reply — you're letting them lead. Take more space.");
  if (userText.length > 320)
    tips.push("Long reply — you're over-explaining. Trim to the sharpest sentence.");
  if (/^(i think|i feel|maybe|kind of|sort of|i guess)/i.test(userText.trim()))
    tips.push("Hedging opener — start with the claim, not the qualifier.");
  if (/\?/.test(userText)) tips.push("Nice — you asked a question. Control the frame.");
  if (tips.length === 0) tips.push("Clean rep. Tone reads confident.");
  return tips;
}

function TrainingSession() {
  const { personality } = Route.useLoaderData();
  const [messages, setMessages] = useState<Msg[]>([{ role: "ai", text: personality.opener }]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [coaching, setCoaching] = useState<string[]>(["Waiting for your first move…"]);
  const [difficulty, setDifficulty] = useState<number>(personality.difficulty);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    const nextTurn = messages.filter((m) => m.role === "user").length;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setCoaching(generateCoaching(text));
    setThinking(true);
    const delay = 600 + Math.random() * 900;
    setTimeout(() => {
      setMessages((m) => [...m, { role: "ai", text: generateReply(personality, text, nextTurn) }]);
      setThinking(false);
    }, delay);
  };

  const reset = () => {
    setMessages([{ role: "ai", text: personality.opener }]);
    setCoaching(["Fresh round. Take a breath."]);
  };

  const userTurns = messages.filter((m) => m.role === "user").length;

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 md:py-14">
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div
            className="grid h-14 w-14 place-items-center rounded-2xl font-display text-2xl"
            style={{ backgroundColor: personality.color, color: "oklch(0.16 0.008 60)" }}
          >
            {personality.name.replace("The ", "").charAt(0)}
          </div>
          <div>
            <div className="font-mono text-xs text-muted-foreground">
              #{String(personality.number).padStart(2, "0")} · Live spar
            </div>
            <h1 className="font-display text-3xl md:text-4xl">{personality.name}</h1>
            <p className="text-xs italic text-muted-foreground">"{personality.archetype}"</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/training" className="rounded-full border border-border px-4 py-2 text-xs">
            ← All personalities
          </Link>
          <button onClick={reset} className="rounded-full bg-secondary px-4 py-2 text-xs">
            Reset round
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* CHAT */}
        <div className="flex h-[70vh] min-h-[540px] flex-col overflow-hidden rounded-3xl border border-border bg-card">
          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-6">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "bg-secondary text-secondary-foreground rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {thinking && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-secondary px-4 py-3">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" />
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="border-t border-border bg-background/40 p-4">
            <div className="flex gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
                placeholder={`Reply to ${personality.name}…`}
                rows={2}
                className="flex-1 resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
              />
              <button
                onClick={send}
                disabled={!input.trim() || thinking}
                className="rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground disabled:opacity-40"
              >
                Send
              </button>
            </div>
            <div className="mt-2 text-[11px] text-muted-foreground">
              Enter to send · Shift+Enter for newline
            </div>
          </div>
        </div>

        {/* SIDEBAR */}
        <aside className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="text-xs uppercase tracking-widest text-primary">Live coaching</div>
            <ul className="mt-3 space-y-2 text-sm">
              {coaching.map((c, i) => (
                <li key={i} className="flex gap-2 text-foreground/85">
                  <span className="text-primary">▸</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Session</div>
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <div>
                <div className="text-xs text-muted-foreground">Turns</div>
                <div className="font-display text-2xl">{userTurns}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Difficulty</div>
                <div className="font-display text-2xl">
                  {difficulty}
                  <span className="text-muted-foreground text-base">/5</span>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <label className="text-xs text-muted-foreground">Adjust intensity</label>
              <input
                type="range"
                min={1}
                max={5}
                value={difficulty}
                onChange={(e) => setDifficulty(Number(e.target.value))}
                className="mt-1 w-full accent-[oklch(0.72_0.19_42)]"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
              Trains you for
            </div>
            <ul className="space-y-1.5 text-sm">
              {personality.useCases.map((u: string) => (
                <li key={u} className="flex gap-2 text-foreground/85">
                  <span className="text-primary">—</span>
                  {u}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
              Skills developed
            </div>
            <div className="flex flex-wrap gap-1.5">
              {personality.skills.map((s: string) => (
                <span
                  key={s}
                  className="rounded-full border border-border bg-background px-2.5 py-1 text-xs"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
