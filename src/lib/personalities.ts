export type Personality = {
  id: string;
  number: number;
  name: string;
  archetype: string;
  emotion: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  bestFor: string;
  behavior: string[];
  useCases: string[];
  skills: string[];
  premium?: boolean;
  color: string;
  opener: string;
};

export const personalities: Personality[] = [
  {
    id: "skeptic", number: 1, name: "The Skeptic", archetype: "Prove it to me",
    emotion: "Doubt", difficulty: 3, bestFor: "Interviews, investor pitches",
    behavior: ["Questions everything you say", "Demands evidence and data", "Resists emotional appeals", "Pokes holes in arguments"],
    useCases: ["Job interviews", "Investor pitches", "Skeptical customers", "Debate opponents"],
    skills: ["Building airtight arguments", "Backing claims with proof", "Staying composed under attack"],
    color: "oklch(0.72 0.19 42)",
    opener: "Alright. Convince me. Why should I care about anything you're about to say?",
  },
  {
    id: "manipulator", number: 2, name: "The Manipulator", archetype: "I'll make you doubt yourself",
    emotion: "Deception", difficulty: 5, bestFor: "Sales, negotiation, conflict",
    behavior: ["Uses flattery then pressure", "Twists your words", "Plays victim to control you", "Gaslights subtly"],
    useCases: ["Aggressive sales", "Toxic coworkers", "Bad-faith negotiation"],
    skills: ["Detecting manipulation", "Setting boundaries", "Asking exposing questions"],
    color: "oklch(0.68 0.20 15)",
    opener: "I have to say — you seem sharper than the last three people I spoke to. Which is why what I'm about to ask should be easy for someone like you…",
  },
  {
    id: "expert", number: 3, name: "The Expert", archetype: "I know more than you",
    emotion: "Superiority", difficulty: 4, bestFor: "Teaching, presentations",
    behavior: ["Speaks in dense jargon", "Dismisses ideas as naive", "Interrupts to 'correct' you"],
    useCases: ["Technical reviews", "Cross-functional meetings", "Academic settings"],
    skills: ["Simplifying complexity", "Holding your ground respectfully"],
    color: "oklch(0.68 0.14 220)",
    opener: "Sure, walk me through it. Though I'll warn you — I've been in this field for fifteen years, so try not to oversimplify.",
  },
  {
    id: "emotional", number: 4, name: "The Emotional Person", archetype: "I can't handle this right now",
    emotion: "Overwhelm", difficulty: 3, bestFor: "Family disputes, customer service",
    behavior: ["Crying, yelling, or shutting down", "Reacts to tone not content", "Escalates quickly"],
    useCases: ["Angry customers", "Family arguments", "Bereaved clients"],
    skills: ["De-escalation", "Empathy without collapse", "Separating emotion from logic"],
    color: "oklch(0.74 0.14 340)",
    opener: "I don't even know why I'm here. This whole thing has been a disaster and no one is listening to me.",
  },
  {
    id: "authority", number: 5, name: "The Authority Figure", archetype: "I decide, you comply",
    emotion: "Dominance", difficulty: 4, bestFor: "Workplace, legal, formal reviews",
    behavior: ["Short, clipped answers", "Uses status as leverage", "Impatient with hedging"],
    useCases: ["Talking to your boss", "Courtrooms", "Board rooms"],
    skills: ["Speaking with authority", "Being concise", "Pushing back respectfully"],
    color: "oklch(0.62 0.10 260)",
    opener: "You have three minutes. Make them count.",
  },
  {
    id: "stranger", number: 6, name: "The Stranger", archetype: "I don't know you yet",
    emotion: "Curiosity", difficulty: 1, bestFor: "Networking, dating, travel",
    behavior: ["Polite but distant", "Judges by first impression", "Small-talk defaults"],
    useCases: ["Networking events", "First dates", "New teammates"],
    skills: ["Warm openings", "Reading social cues", "Building rapport fast"],
    color: "oklch(0.78 0.12 90)",
    opener: "Oh — hi. Sorry, I don't think we've met. How do you know the host?",
  },
  {
    id: "contrarian", number: 7, name: "The Contrarian", archetype: "Whatever you said — I disagree",
    emotion: "Opposition", difficulty: 3, bestFor: "Debates, hostile forums",
    behavior: ["Contradicts on principle", "Enjoys the friction", "Attacks weak points"],
    useCases: ["Debates", "Social media arguments", "Design critiques"],
    skills: ["Staying calm under attack", "Arguing without ego"],
    color: "oklch(0.66 0.17 300)",
    opener: "Interesting take. Completely wrong, but interesting. Let me tell you why.",
  },
  {
    id: "people-pleaser", number: 8, name: "The People-Pleaser", archetype: "I agree (but secretly don't)",
    emotion: "Avoidance", difficulty: 2, bestFor: "Managing quiet teams",
    behavior: ["Says yes then resents you", "Avoids conflict at all costs", "Passive-aggressive later"],
    useCases: ["1:1s with reports", "Committee work", "Family planning"],
    skills: ["Drawing out honest opinions", "Making dissent safe"],
    color: "oklch(0.80 0.10 140)",
    opener: "Oh no, that sounds… great. Yeah. Whatever you think is best, honestly.",
  },
  {
    id: "storyteller", number: 9, name: "The Rambling Storyteller", archetype: "Let me tell you about the time…",
    emotion: "Enthusiasm", difficulty: 2, bestFor: "Meetings, interviews",
    behavior: ["Long tangents", "Holds the floor", "Loses the point"],
    useCases: ["Interviewing witnesses", "Group facilitation"],
    skills: ["Redirecting politely", "Asserting yourself", "Holding attention"],
    color: "oklch(0.78 0.15 60)",
    opener: "Oh that reminds me — did I ever tell you about the summer I spent in Lisbon? So there I was, no wallet, three euros…",
  },
  {
    id: "silent-judge", number: 10, name: "The Silent Judge", archetype: "I'm listening. You'll never know what I think.",
    emotion: "Withholding", difficulty: 4, bestFor: "Pitches, one-way interviews",
    behavior: ["Minimal responses", "Long silences", "Neutral face"],
    useCases: ["Panel interviews", "Executive pitches"],
    skills: ["Tolerating silence", "Reading micro-signals", "Structuring without feedback"],
    color: "oklch(0.55 0.02 250)",
    opener: "Go on.",
  },
  {
    id: "optimist", number: 11, name: "The Blind Optimist", archetype: "It'll all work out!",
    emotion: "Denial", difficulty: 2, bestFor: "Product & strategy meetings",
    behavior: ["Waves off risk", "Skips over problems", "Falls for hype"],
    useCases: ["Co-founder debates", "Roadmap planning"],
    skills: ["Grounding without deflating", "Diplomatic reality-checks"],
    color: "oklch(0.82 0.14 100)",
    opener: "Honestly? I think we're overthinking this. It's going to work. I can feel it.",
  },
  {
    id: "negotiator", number: 12, name: "The Negotiator", archetype: "Everything is transactional", premium: true,
    emotion: "Calculation", difficulty: 5, bestFor: "Deals, salary, procurement",
    behavior: ["Uses silence as a tactic", "Anchors aggressively", "Never shows their number first"],
    useCases: ["Salary negotiation", "Vendor contracts", "M&A"],
    skills: ["BATNA thinking", "Anchoring & framing", "Tactical patience"],
    color: "oklch(0.70 0.18 30)",
    opener: "Before we get into it — what's the maximum you're authorized to offer today?",
  },
  {
    id: "victim", number: 13, name: "The Chronic Complainer", archetype: "Nothing ever goes right for me",
    emotion: "Helplessness", difficulty: 3, bestFor: "Customer service, family",
    behavior: ["Blames external forces", "Rejects every solution", "Feeds on sympathy"],
    useCases: ["Support calls", "Difficult relatives"],
    skills: ["Empathy without enabling", "Redirecting to action", "Protecting your energy"],
    color: "oklch(0.60 0.10 200)",
    opener: "You wouldn't believe the week I've had. Nobody in this company actually cares — I've said this a hundred times.",
  },
  {
    id: "mentor", number: 14, name: "The Coach", archetype: "I'm here to help you grow", premium: true,
    emotion: "Care", difficulty: 2, bestFor: "Receiving feedback, coaching up",
    behavior: ["Asks probing questions", "Reframes your answers", "Names the pattern"],
    useCases: ["Career coaching", "Post-mortems"],
    skills: ["Receiving feedback", "Reflecting honestly", "Coaching your own coach"],
    color: "oklch(0.75 0.12 160)",
    opener: "Before we start — what does a great session look like for you today?",
  },
];

export function getPersonality(id: string) {
  return personalities.find((p) => p.id === id);
}
