import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { getScenario, type Scenario } from "@/lib/scenarios";
import { personalities, getPersonality, type Personality } from "@/lib/personalities";
import { ArrowLeft, ChevronRight, Mic, RotateCcw, Send, Sparkles } from "lucide-react";

export const Route = createFileRoute("/scenarios/$id")({
  loader: ({ params }) => {
    const s = getScenario(params.id);
    if (!s) throw notFound();
    return { scenario: s };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.scenario.title} — Scenario | sKi` },
          {
            name: "description",
            content: loaderData.scenario.briefing,
          },
        ]
      : [{ title: "Scenario | sKi" }, { name: "robots", content: "noindex" }],
  }),
  component: ScenarioSession,
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-6 py-32 text-center">
      <h1 className="font-display text-5xl">Unknown Scenario</h1>
      <p className="mt-3 text-muted-foreground">This scenario doesn't exist in the library.</p>
      <Link
        to="/scenarios"
        className="mt-6 inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm text-primary-foreground"
      >
        Browse scenarios
      </Link>
    </div>
  ),
});

/* ---------- Client-side reply engine ---------- */

type Msg = { role: "ai" | "user"; text: string };

function generateScenarioReply(
  p: Personality,
  scenario: Scenario,
  _userText: string,
  turn: number,
  difficulty: number,
): string {
  const t = _userText.toLowerCase();

  // Context-aware banks per personality, influenced by scenario + difficulty
  const banks: Record<string, string[]> = {
    skeptic: [
      `Interesting claim. But in a situation like this — ${scenario.setting.toLowerCase()} — I'd need hard evidence before I believe a word.`,
      "That's just an assertion. What data do you actually have to back that up?",
      "I've heard this pitch before. What's genuinely different about your position?",
      "If it's so obvious, why hasn't anyone done it?",
      "You're confident. Good. Now prove it.",
    ],
    manipulator: [
      `Look, I respect that you're trying, I really do. Most people in ${scenario.setting.toLowerCase()} just fold. Which is why I'm sure you'll see my side...`,
      "I wasn't going to bring this up, but since you're being difficult — a lot is riding on this.",
      "You're making this personal. I'm just trying to find a fair outcome. For both of us.",
      "Fine. You win this point. But you owe me the next three.",
    ],
    expert: [
      "Right, but you're conflating two very different dynamics here. Let me unpack.",
      `In ${scenario.setting.toLowerCase()}, that kind of thinking went out years ago.`,
      "Have you actually dealt with this before? Because that's a textbook mistake.",
      "Interesting theory. In practice, it falls apart under any real pressure.",
    ],
    emotional: [
      "I just — I can't do this right now. This whole thing has been so stressful.",
      "You're saying I should calm down? Really? After everything that's happened?",
      "…okay. Okay. I hear you. But do you actually hear me?",
      "It's not about the thing. It's never been about the thing.",
    ],
    authority: [
      "Get to the point. I have limited patience for this.",
      "That's not what I asked. Try again.",
      "I've heard enough context. What do you actually want?",
      "Fine. What do you need from me? Be specific.",
    ],
    stranger: [
      "Oh, that's interesting. Tell me more about that.",
      "Huh, I've never thought about it that way before.",
      "You know, you're easier to talk to than I expected for this kind of thing.",
      "I appreciate you explaining. This makes more sense now.",
    ],
    contrarian: [
      "That's exactly the sort of thing people say when they haven't thought it through.",
      "Sure. Except every example you gave actually undermines your own argument.",
      "Wrong. But I'll let you try again.",
      "I'll grant you that one. It still doesn't change the outcome though.",
    ],
    "people-pleaser": [
      "Oh, yeah, no, I think that sounds… fine. Really.",
      "I mean, I don't want to be difficult about this…",
      "It's okay, honestly. Whatever you think is best.",
      "Well… since you asked directly… I do have one small concern, actually.",
    ],
    storyteller: [
      "Oh! That reminds me of something that happened last year — no wait, maybe 2022 —",
      "Speaking of which, did I ever tell you about the time I was in a similar situation?",
      "Right, right, but here's what's funny about that…",
      "Sorry, where were we? Oh right — anyway, so what I was saying…",
    ],
    "silent-judge": ["…", "Mm.", "Go on.", "I see.", "Continue."],
    optimist: [
      "Honestly, I think we're way overthinking this. It'll work itself out.",
      `In ${scenario.setting.toLowerCase()}, these things always resolve. Trust the process.`,
      "Risk? What risk? Let's focus on the upside.",
      "You worry too much. When has playing it safe ever led to anything great?",
    ],
    negotiator: [
      "Interesting number. But what's the second number you'd accept?",
      "I can work with that — if you give me three concessions in return.",
      "Let's cut the positioning. What's the real floor here?",
      "…",
      "Before I respond, I want to understand your walkaway point.",
    ],
    victim: [
      "You say that, but you have no idea what I've been dealing with.",
      "I've tried everything. Nothing works. Nobody listens.",
      "See? This is exactly what always happens to me in situations like these.",
      "It's easy for you to say that. You're not the one suffering.",
    ],
    mentor: [
      "That's an interesting approach. Now tell me — what's underneath it?",
      "Let me reflect that back: you're feeling pressured by the situation. Am I reading that right?",
      "What would you advise a colleague in this exact position?",
      "You already know the answer. Say it out loud.",
    ],
  };

  const bank = banks[p.id] ?? ["Interesting. Tell me more."];

  // Difficulty scaling: harder = shorter, colder, more aggressive
  if (difficulty >= 4 && t.includes("sorry"))
    return "Don't apologize. That's a weakness move. Argue.";
  if (difficulty >= 4 && t.length < 15) return "You're going to have to give me more than that.";
  if (difficulty <= 2 && t.includes("sorry"))
    return "No need to apologize. Let's keep working through this.";
  if (t.length < 8) return bank[0];
  return bank[turn % bank.length];
}

function generateCoaching(userText: string, scenario: Scenario): string[] {
  const tips: string[] = [];
  const filler = (userText.match(/\b(um|uh|like|basically|honestly|literally)\b/gi) || []).length;
  if (filler >= 2)
    tips.push(
      `${filler} filler words detected — pause instead of hedging in ${scenario.category.toLowerCase()} situations.`,
    );
  if (userText.length < 30)
    tips.push("Very short reply — you're ceding control. Take more conversational space.");
  if (userText.length > 320)
    tips.push("Over-explaining — trim to the sharpest sentence. Brevity signals confidence.");
  if (/^(i think|i feel|maybe|kind of|sort of|i guess)/i.test(userText.trim()))
    tips.push("Hedging opener — lead with the claim, not the qualifier.");
  if (/\?/.test(userText)) tips.push("Nice — you asked a question. You're controlling the frame.");
  if (/\b(because|reason|data|evidence|numbers|proof|research|study)\b/i.test(userText))
    tips.push("Good — backing claims with reasoning. Keep building the case.");
  if (/\b(understand|hear you|appreciate|respect)\b/i.test(userText))
    tips.push("Active listening language detected. This builds rapport and trust.");
  if (tips.length === 0) tips.push("Clean rep. Tone reads confident.");
  return tips;
}

/* ---------- Components ---------- */

const difficultyLabel = (d: number) =>
  ["", "Beginner", "Easy", "Medium", "Hard", "Expert"][d] ?? "?";

function ScenarioSession() {
  const { scenario } = Route.useLoaderData();

  // Phase: "setup" → picking personality + intensity | "active" → sparring
  const [phase, setPhase] = useState<"setup" | "active">("setup");
  const [selectedPersonalityId, setSelectedPersonalityId] = useState<string | null>(
    scenario.suggestedPersonalities[0] ?? null,
  );
  const [difficulty, setDifficulty] = useState<number>(scenario.difficulty);

  // Chat state
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [coaching, setCoaching] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const personality = selectedPersonalityId ? getPersonality(selectedPersonalityId) : null;

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, thinking]);

  const startSession = () => {
    if (!personality) return;
    const opener = `*${personality.name} looks at you. The scene: ${scenario.setting}.*\n\n${personality.opener}`;
    setMessages([{ role: "ai", text: opener }]);
    setCoaching([
      `Scenario: ${scenario.title}`,
      `Objective: ${scenario.objective}`,
      "Take a breath. Make your opening move.",
    ]);
    setPhase("active");
  };

  const send = () => {
    const text = input.trim();
    if (!text || !personality) return;
    const nextTurn = messages.filter((m) => m.role === "user").length;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setCoaching(generateCoaching(text, scenario));
    setThinking(true);
    const delay = 600 + Math.random() * 900;
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          role: "ai",
          text: generateScenarioReply(personality, scenario, text, nextTurn, difficulty),
        },
      ]);
      setThinking(false);
    }, delay);
  };

  const reset = () => {
    setPhase("setup");
    setMessages([]);
    setCoaching([]);
    setInput("");
    setThinking(false);
  };

  const userTurns = messages.filter((m) => m.role === "user").length;

  /* ========= SETUP PHASE ========= */
  if (phase === "setup") {
    return (
      <div className="mx-auto max-w-5xl px-6 py-10 md:py-14">
        {/* Back */}
        <Link
          to="/scenarios"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition mb-6"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All scenarios
        </Link>

        {/* Scenario briefing card */}
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 md:p-8">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full blur-3xl opacity-20"
            style={{ backgroundColor: scenario.color }}
          />
          <div className="flex items-start gap-4">
            <div
              className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl font-display text-xl font-bold"
              style={{
                backgroundColor: scenario.color,
                color: "oklch(0.16 0.008 60)",
              }}
            >
              {String(scenario.number).padStart(2, "0")}
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="rounded-full border border-border px-2 py-0.5">
                  {scenario.category}
                </span>
                <span>{scenario.setting}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    [
                      "",
                      "bg-emerald-500/15 text-emerald-400",
                      "bg-sky-500/15 text-sky-400",
                      "bg-amber-500/15 text-amber-400",
                      "bg-orange-500/15 text-orange-400",
                      "bg-rose-500/15 text-rose-400",
                    ][scenario.difficulty] ?? ""
                  }`}
                >
                  {difficultyLabel(scenario.difficulty)}
                </span>
              </div>
              <h1 className="mt-1 font-display text-3xl md:text-4xl leading-tight">
                {scenario.title}
              </h1>
            </div>
          </div>

          {/* Briefing */}
          <div className="mt-6 rounded-2xl border border-border/50 bg-background/50 p-5">
            <div className="text-[10px] uppercase tracking-widest text-primary font-semibold font-mono mb-2">
              Situation Briefing
            </div>
            <p className="text-sm text-foreground/90 leading-relaxed">{scenario.briefing}</p>
          </div>

          {/* Objective */}
          <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 px-5 py-3">
            <div className="text-[10px] uppercase tracking-widest text-primary font-semibold font-mono mb-1">
              Your Objective
            </div>
            <p className="text-sm text-foreground font-medium">{scenario.objective}</p>
          </div>

          {/* Skills */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {scenario.skillsTrained.map((s) => (
              <span
                key={s}
                className="rounded-full border border-border bg-background px-2.5 py-1 text-xs"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Step 2: Pick personality */}
        <div className="mt-8">
          <h2 className="font-display text-2xl">Step 1 — Choose who you're facing</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Pick a personality archetype for this scenario. Suggested ones are highlighted.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {personalities.map((p) => {
              const isSuggested = scenario.suggestedPersonalities.includes(p.id);
              const isSelected = selectedPersonalityId === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedPersonalityId(p.id)}
                  className={`relative flex items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                    isSelected
                      ? "border-primary bg-primary/5 shadow-sm shadow-primary/10"
                      : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  {isSuggested && (
                    <span className="absolute -top-2 right-3 rounded-full bg-primary px-2 py-0.5 text-[9px] font-bold text-primary-foreground">
                      Suggested
                    </span>
                  )}
                  <div
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl font-display text-sm font-bold"
                    style={{
                      backgroundColor: p.color,
                      color: "oklch(0.16 0.008 60)",
                    }}
                  >
                    {p.name.replace("The ", "").charAt(0)}
                  </div>
                  <div>
                    <div className="font-display text-sm">{p.name}</div>
                    <div className="text-[11px] text-muted-foreground italic">"{p.archetype}"</div>
                    <div className="mt-1 text-[10px] text-muted-foreground">
                      {p.emotion} · Difficulty {p.difficulty}/5
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Intensity */}
        <div className="mt-8">
          <h2 className="font-display text-2xl">Step 2 — Set the intensity</h2>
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
            <div className="flex flex-col">
              <span className="font-display text-3xl">{difficulty}</span>
              <span className="text-xs text-muted-foreground">{difficultyLabel(difficulty)}</span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 flex items-center gap-4">
          <button
            onClick={startSession}
            disabled={!selectedPersonalityId}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-px disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Sparkles className="h-4 w-4" /> Start Scenario
            <ChevronRight className="h-4 w-4" />
          </button>
          {personality && (
            <span className="text-xs text-muted-foreground">
              Facing <strong className="text-foreground">{personality.name}</strong> at intensity{" "}
              {difficulty}/5
            </span>
          )}
        </div>
      </div>
    );
  }

  /* ========= ACTIVE SPARRING PHASE ========= */
  return (
    <div className="mx-auto max-w-7xl px-6 py-10 md:py-14">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div
            className="grid h-14 w-14 place-items-center rounded-2xl font-display text-xl font-bold"
            style={{
              backgroundColor: scenario.color,
              color: "oklch(0.16 0.008 60)",
            }}
          >
            {String(scenario.number).padStart(2, "0")}
          </div>
          <div>
            <div className="font-mono text-xs text-muted-foreground">
              Scenario #{String(scenario.number).padStart(2, "0")} · {personality?.name}
            </div>
            <h1 className="font-display text-2xl md:text-3xl">{scenario.title}</h1>
            <p className="text-xs text-muted-foreground">
              {scenario.category} · {scenario.setting} · Intensity {difficulty}
              /5
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs hover:bg-secondary transition"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
          <Link
            to="/scenarios"
            className="rounded-full border border-border px-4 py-2 text-xs hover:bg-secondary transition"
          >
            ← All scenarios
          </Link>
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
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-[15px] leading-relaxed whitespace-pre-line ${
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
                placeholder={`Your move in this ${scenario.category.toLowerCase()} scenario…`}
                rows={2}
                className="flex-1 resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
              />
              <button
                onClick={send}
                disabled={!input.trim() || thinking}
                className="rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-2 text-[11px] text-muted-foreground">
              Enter to send · Shift+Enter for newline
            </div>
          </div>
        </div>

        {/* SIDEBAR */}
        <aside className="space-y-4">
          {/* Live coaching */}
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

          {/* Session stats */}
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
            </div>
          </div>

          {/* Scenario objective reminder */}
          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">
            <div className="text-xs uppercase tracking-widest text-primary mb-2">Objective</div>
            <p className="text-sm text-foreground/90">{scenario.objective}</p>
          </div>

          {/* Skills being trained */}
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
              Skills in play
            </div>
            <div className="flex flex-wrap gap-1.5">
              {scenario.skillsTrained.map((s: string) => (
                <span
                  key={s}
                  className="rounded-full border border-border bg-background px-2.5 py-1 text-xs"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Personality info */}
          {personality && (
            <div className="rounded-2xl border border-border bg-card p-5">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                You're facing
              </div>
              <div className="flex items-center gap-3">
                <div
                  className="grid h-10 w-10 place-items-center rounded-xl font-display text-sm font-bold"
                  style={{
                    backgroundColor: personality.color,
                    color: "oklch(0.16 0.008 60)",
                  }}
                >
                  {personality.name.replace("The ", "").charAt(0)}
                </div>
                <div>
                  <div className="font-display text-sm">{personality.name}</div>
                  <div className="text-[11px] text-muted-foreground italic">
                    "{personality.archetype}"
                  </div>
                </div>
              </div>
              <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
                {personality.behavior.map((b: string, i: number) => (
                  <li key={i} className="flex gap-1.5">
                    <span className="text-primary">—</span> {b}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
