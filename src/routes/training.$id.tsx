import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { getPersonality, type Personality } from "@/lib/personalities";
import { generateChatReply, generateSessionReview } from "@/lib/chat-api";
import { toast } from "sonner";
import { Clock, Loader2, RotateCcw, Timer } from "lucide-react";

import { z } from "zod";

const chatSearchSchema = z.object({
  challenge: z.string().optional(),
});

export const Route = createFileRoute("/training/$id")({
  validateSearch: chatSearchSchema,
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

/* ---------- Timer + Session ---------- */

const TIMER_OPTIONS = [
  { label: "3 min", seconds: 180 },
  { label: "5 min", seconds: 300 },
  { label: "10 min", seconds: 600 },
  { label: "15 min", seconds: 900 },
];

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function TrainingSession() {
  const { personality } = Route.useLoaderData();
  const { challenge } = Route.useSearch();

  // Phase: "setup" → pick timer | "active" → sparring | "review" → AI coaching
  const [phase, setPhase] = useState<"setup" | "active" | "review">("setup");
  const [timerDuration, setTimerDuration] = useState<number>(300); // default 5 min

  // Chat state
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [coaching, setCoaching] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState<number>(personality.difficulty);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Timer state
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [sessionEnded, setSessionEnded] = useState(false);

  // Review state
  const [reviewText, setReviewText] = useState<string>("");
  const [reviewLoading, setReviewLoading] = useState(false);

  // Keep a ref to messages for the timer callback
  const messagesRef = useRef<Msg[]>(messages);
  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const requestReview = useCallback(
    async (finalMessages: Msg[]) => {
      setReviewLoading(true);
      setPhase("review");
      try {
        const response = await generateSessionReview({
          data: {
            personalityPrompt: `Name: ${personality.name}\nArchetype: ${personality.archetype}\nBehavior: ${personality.behavior.join(", ")}`,
            scenarioContext: challenge
              ? `Challenge objective: ${challenge}`
              : `Free sparring session with ${personality.name}. The user is practicing conversational skills against the "${personality.archetype}" archetype.`,
            intensity: difficulty,
            messageHistory: finalMessages as { role: "user" | "ai"; text: string }[],
            timerDuration,
          },
        });
        setReviewText(response.review);
      } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : "Failed to generate review.";
        toast.error(errorMessage);
        setReviewText(
          "Unable to generate a review at this time. Please check your API key and try again.",
        );
      } finally {
        setReviewLoading(false);
      }
    },
    [personality, difficulty, timerDuration, challenge],
  );

  const startSession = () => {
    const opener = personality.opener;
    setMessages([{ role: "ai", text: opener }]);
    setCoaching(["Waiting for your first move…"]);
    setSecondsLeft(timerDuration);
    setSessionEnded(false);
    setPhase("active");

    // Start countdown
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          timerRef.current = null;
          setSessionEnded(true);
          requestReview(messagesRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const send = async () => {
    const text = input.trim();
    if (!text || sessionEnded) return;

    const currentMessages = [...messages, { role: "user" as const, text }];
    setMessages(currentMessages);
    setInput("");
    setCoaching(generateCoaching(text));
    setThinking(true);

    try {
      const response = await generateChatReply({
        data: {
          userMessage: text,
          personalityPrompt: `Name: ${personality.name}\nArchetype: ${personality.archetype}\nBehavior: ${personality.behavior.join(", ")}`,
          scenarioContext: challenge || "General free-form sparring.",
          intensity: difficulty,
          messageHistory: messages as { role: "user" | "ai"; text: string }[],
        },
      });

      setMessages([...currentMessages, { role: "ai", text: response.reply }]);
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to connect to AI. Check backend.";
      toast.error(errorMessage);
    } finally {
      setThinking(false);
    }
  };

  const reset = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    setPhase("setup");
    setMessages([]);
    setCoaching([]);
    setInput("");
    setThinking(false);
    setSecondsLeft(0);
    setSessionEnded(false);
    setReviewText("");
    setReviewLoading(false);
  };

  const userTurns = messages.filter((m) => m.role === "user").length;

  /* ========= SETUP PHASE ========= */
  if (phase === "setup") {
    return (
      <div className="mx-auto max-w-3xl px-6 py-10 md:py-14">
        <Link
          to="/training"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition mb-6"
        >
          ← Back to Training
        </Link>

        {/* Challenge prompt block if arriving from daily challenge */}
        {challenge && (
          <div className="mb-6 rounded-3xl border border-primary/40 bg-primary/5 p-6 md:p-8">
            <div className="text-[10px] uppercase tracking-widest text-primary font-semibold font-mono mb-2">
              Active Challenge Scenario
            </div>
            <p className="font-display text-2xl leading-snug text-foreground">{challenge}</p>
          </div>
        )}

        {/* Personality card */}
        <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
          <div className="flex items-center gap-4">
            <div
              className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl font-display text-2xl font-bold"
              style={{ backgroundColor: personality.color, color: "oklch(0.16 0.008 60)" }}
            >
              {personality.name.replace("The ", "").charAt(0)}
            </div>
            <div>
              <div className="font-mono text-xs text-muted-foreground">
                #{String(personality.number).padStart(2, "0")} · Free Spar
              </div>
              <h1 className="font-display text-3xl">{personality.name}</h1>
              <p className="text-xs italic text-muted-foreground">"{personality.archetype}"</p>
            </div>
          </div>

          {/* Personality description */}
          <div className="mt-5 rounded-2xl border border-border/50 bg-background/50 p-5">
            <div className="text-[10px] uppercase tracking-widest text-primary font-semibold font-mono mb-2">
              Who you're facing
            </div>
            <p className="text-sm text-foreground/90 leading-relaxed">
              {personality.name} is a <strong>{personality.archetype.toLowerCase()}</strong>.{" "}
              {personality.emotion}. Difficulty level: {personality.difficulty}/5.
            </p>
            <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
              {personality.behavior.map((b: string, i: number) => (
                <li key={i} className="flex gap-1.5">
                  <span className="text-primary">—</span> {b}
                </li>
              ))}
            </ul>
          </div>

          {/* Skills */}
          <div className="mt-4 flex flex-wrap gap-1.5">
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

        {/* Timer selection */}
        <div className="mt-8">
          <h2 className="font-display text-2xl">Set the session timer</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            How long do you want to spar? When time runs out, the AI coach reviews your performance.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {TIMER_OPTIONS.map((opt) => (
              <button
                key={opt.seconds}
                onClick={() => setTimerDuration(opt.seconds)}
                className={`inline-flex items-center gap-2 rounded-2xl border px-5 py-3 text-sm font-medium transition-all ${
                  timerDuration === opt.seconds
                    ? "border-primary bg-primary/10 text-primary shadow-sm shadow-primary/10"
                    : "border-border bg-card hover:border-primary/40 text-muted-foreground"
                }`}
              >
                <Timer className="h-4 w-4" />
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Intensity */}
        <div className="mt-8">
          <h2 className="font-display text-2xl">Set the intensity</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Higher intensity means shorter patience, colder responses, and harder pushback.
          </p>
          <div className="mt-4 flex items-center gap-4">
            <input
              type="range"
              min={1}
              max={5}
              value={difficulty}
              onChange={(e) => setDifficulty(Number(e.target.value))}
              className="w-64 accent-[oklch(0.72_0.19_42)]"
            />
            <span className="font-display text-3xl">{difficulty}</span>
            <span className="text-xs text-muted-foreground">/5</span>
          </div>
        </div>

        {/* Start */}
        <div className="mt-10">
          <button
            onClick={startSession}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-px"
          >
            Start Sparring · {TIMER_OPTIONS.find((o) => o.seconds === timerDuration)?.label}
          </button>
        </div>
      </div>
    );
  }

  /* ========= REVIEW PHASE ========= */
  if (phase === "review") {
    return (
      <div className="mx-auto max-w-4xl px-6 py-10 md:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div
              className="grid h-14 w-14 place-items-center rounded-2xl font-display text-2xl font-bold"
              style={{ backgroundColor: personality.color, color: "oklch(0.16 0.008 60)" }}
            >
              {personality.name.replace("The ", "").charAt(0)}
            </div>
            <div>
              <div className="font-mono text-xs text-muted-foreground">
                Session Complete · {personality.name}
              </div>
              <h1 className="font-display text-2xl md:text-3xl">AI Coaching Review</h1>
              <p className="text-xs text-muted-foreground">
                Intensity {difficulty}/5 ·{" "}
                {TIMER_OPTIONS.find((o) => o.seconds === timerDuration)?.label}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-px"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Try Again
            </button>
            <Link
              to="/training"
              className="rounded-full border border-border px-4 py-2.5 text-sm hover:bg-secondary transition"
            >
              ← All personalities
            </Link>
          </div>
        </div>

        {reviewLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <div className="text-center">
              <p className="font-display text-xl">Analyzing your performance…</p>
              <p className="mt-1 text-sm text-muted-foreground">
                The AI coach is reviewing your conversation transcript
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
              <div className="prose prose-invert max-w-none text-sm leading-relaxed">
                {reviewText.split("\n").map((line, i) => {
                  if (line.startsWith("## ")) {
                    return (
                      <h2
                        key={i}
                        className="font-display text-xl mt-6 mb-3 text-primary first:mt-0"
                      >
                        {line.replace("## ", "")}
                      </h2>
                    );
                  }
                  if (
                    line.startsWith("- **Instead of:**") ||
                    line.startsWith("- **Try:**") ||
                    line.startsWith("- **Why:**")
                  ) {
                    return (
                      <p
                        key={i}
                        className="ml-4 text-foreground/90"
                        dangerouslySetInnerHTML={{
                          __html: line
                            .replace(/\*\*(.*?)\*\*/g, '<strong class="text-primary">$1</strong>')
                            .replace(/^- /, ""),
                        }}
                      />
                    );
                  }
                  if (line.startsWith("- ")) {
                    return (
                      <div key={i} className="flex gap-2 ml-2 my-1 text-foreground/85">
                        <span className="text-primary shrink-0">▸</span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: line
                              .replace(/^- /, "")
                              .replace(
                                /\*\*(.*?)\*\*/g,
                                '<strong class="text-foreground">$1</strong>',
                              )
                              .replace(/"(.*?)"/g, '<em class="text-primary/80">"$1"</em>'),
                          }}
                        />
                      </div>
                    );
                  }
                  if (line.trim() === "") return <div key={i} className="h-2" />;
                  return (
                    <p key={i} className="text-foreground/85 my-1">
                      {line}
                    </p>
                  );
                })}
              </div>
            </div>

            {/* Transcript collapsible */}
            <details className="rounded-2xl border border-border bg-card">
              <summary className="cursor-pointer px-6 py-4 text-sm font-medium text-muted-foreground hover:text-foreground transition">
                View full conversation transcript ({messages.length} messages)
              </summary>
              <div className="border-t border-border px-6 py-4 space-y-3 max-h-80 overflow-y-auto">
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-line ${
                        m.role === "user"
                          ? "bg-primary/20 text-foreground rounded-br-sm"
                          : "bg-secondary text-secondary-foreground rounded-bl-sm"
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>
            </details>
          </div>
        )}
      </div>
    );
  }

  /* ========= ACTIVE SPARRING PHASE ========= */
  const timerPercent = timerDuration > 0 ? (secondsLeft / timerDuration) * 100 : 100;
  const timerUrgent = secondsLeft <= 30;
  const timerWarning = secondsLeft <= 60 && secondsLeft > 30;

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
          {/* LIVE TIMER */}
          <div
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-sm font-bold transition-colors ${
              timerUrgent
                ? "bg-rose-500/15 text-rose-400 animate-pulse"
                : timerWarning
                  ? "bg-amber-500/15 text-amber-400"
                  : "bg-primary/10 text-primary"
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            {formatTime(secondsLeft)}
          </div>
          <Link to="/training" className="rounded-full border border-border px-4 py-2 text-xs">
            ← All personalities
          </Link>
          <button onClick={reset} className="rounded-full bg-secondary px-4 py-2 text-xs">
            Reset round
          </button>
        </div>
      </div>

      {/* Timer progress bar */}
      <div className="mt-4 h-1 w-full rounded-full bg-border overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-linear ${
            timerUrgent ? "bg-rose-500" : timerWarning ? "bg-amber-500" : "bg-primary"
          }`}
          style={{ width: `${timerPercent}%` }}
        />
      </div>

      {/* Personality briefing banner */}
      <div className="mt-6 rounded-2xl border border-border/50 bg-card/50 px-5 py-4 flex items-start gap-4">
        <div
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl font-display text-sm font-bold mt-0.5"
          style={{ backgroundColor: personality.color, color: "oklch(0.16 0.008 60)" }}
        >
          {personality.name.replace("The ", "").charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[10px] uppercase tracking-widest text-primary font-semibold font-mono mb-1">
            {challenge ? "Challenge Objective" : `Sparring with ${personality.name}`}
          </div>
          {challenge ? (
            <p className="text-sm text-foreground font-medium leading-relaxed">{challenge}</p>
          ) : (
            <p className="text-sm text-foreground/80 leading-relaxed">
              <strong className="text-foreground">{personality.archetype}</strong> ·{" "}
              {personality.emotion} · Intensity {difficulty}/5
            </p>
          )}
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="rounded-full border border-border bg-background/50 px-2 py-0.5 text-[10px] text-muted-foreground">
              Opponent: {personality.name} ({personality.archetype})
            </span>
            <span className="rounded-full border border-border bg-background/50 px-2 py-0.5 text-[10px] text-muted-foreground">
              Intensity: {difficulty}/5
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* CHAT */}
        <div className="flex h-[65vh] min-h-[480px] flex-col overflow-hidden rounded-3xl border border-border bg-card">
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

          {/* Chat input — disabled when session ended */}
          <div className="border-t border-border bg-background/40 p-4">
            {sessionEnded ? (
              <div className="text-center py-3 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 inline-block mr-1.5 text-rose-400" />
                Time's up! Generating your coaching review…
              </div>
            ) : (
              <>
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
              </>
            )}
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
                <div className="text-xs text-muted-foreground">Intensity</div>
                <div className="font-display text-2xl">
                  {difficulty}
                  <span className="text-muted-foreground text-base">/5</span>
                </div>
              </div>
              <div className="col-span-2">
                <div className="text-xs text-muted-foreground">Time left</div>
                <div
                  className={`font-display text-2xl ${
                    timerUrgent ? "text-rose-400" : timerWarning ? "text-amber-400" : ""
                  }`}
                >
                  {formatTime(secondsLeft)}
                </div>
              </div>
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
