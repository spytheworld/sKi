/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-refresh/only-export-components */
import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState } from "react";
import { getRandomParagraph, getTopics } from "@/lib/paragraph-bank";
import {
  Play,
  Square,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Flame,
  Lock,
  Unlock,
  Activity,
  Award,
  Eye,
  EyeOff,
  BookOpen,
  FileText,
  Clock,
  CheckCircle,
  HelpCircle,
  AlertCircle,
  Settings,
} from "lucide-react";

// Server function to securely call Nvidia's API
export const callNvidiaAI = createServerFn({ method: "POST" })
  .validator((data: { systemPrompt: string; userPrompt: string; apiKey?: string }) => data)
  .handler(async ({ data }) => {
    void data;
    throw new Error("Vocal coach AI is not part of the Phase 1 backend.");
    return "";
  });

export const Route = createFileRoute("/vocal-coach")({
  head: () => ({
    meta: [
      { title: "Vocal Coach — 7-Day Speech Training | sKi" },
      {
        name: "description",
        content:
          "Master diaphragmatic breathing, find chest resonance, crisp enunciation, and optimal pacing.",
      },
    ],
  }),
  component: VocalCoach,
});

// Definitions and Task Data
interface TaskData {
  task: number;
  title: string;
  objective: string;
  exercise: string;
}

const routineData: TaskData[] = [
  {
    task: 1,
    title: "Diaphragmatic Breathing",
    objective: "Stabilize your pitch and ensure you don't run out of breath mid-sentence.",
    exercise:
      'Sit straight, place a hand on your stomach, and inhale deeply through your nose for 4 seconds, ensuring your stomach expands (not your chest). Hold for 4 seconds, then exhale smoothly making a "hissing" sound for 8 seconds.',
  },
  {
    task: 2,
    title: "Finding Resonance",
    objective: "Avoid a flat, monotone delivery by exploring your voice's natural range.",
    exercise:
      'Perform the "Humming Siren." Start humming at your lowest comfortable pitch, then slowly glide the pitch up to your highest, and back down. To find your chest resonance, hum while gently touching your chest; you should feel a distinct vibration.',
  },
  {
    task: 3,
    title: "Enunciation & Clarity",
    objective: "Sharpen your pronunciation of key technical or instructional words.",
    exercise:
      'Practice tongue twisters with exaggerated lip and jaw movements. Focus on phrases like "Peter Piper picked a peck of pickled peppers" or "Red leather, yellow leather." Speak slowly at first, prioritizing crisp sounds over speed.',
  },
  {
    task: 4,
    title: "Pacing & Pausing",
    objective: "Control your speaking speed to keep listeners tracking your thoughts.",
    exercise:
      "Take a short paragraph or article. Read it aloud, and strictly force yourself to pause for 1 full second at every comma, and 2 full seconds at every period.",
  },
  {
    task: 5,
    title: "Injecting Energy",
    objective: "Build a welcoming, high-impact introductory tone.",
    exercise:
      'Stand up, smile, and practice delivering an opening line multiple times. For example: "Hello everyone, and welcome back to my update!" Try varying the energy level each time until it feels naturally enthusiastic.',
  },
  {
    task: 6,
    title: "Script Recording",
    objective: "Combine breathing, pitch, clarity, and pacing into a cohesive delivery.",
    exercise:
      "Write a brief 30-to-45-second script documenting a concept. Record yourself speaking it out loud, applying all the techniques practiced earlier in the week.",
  },
  {
    task: 7,
    title: "Review & Refine",
    objective: "Identify areas of improvement and build self-awareness.",
    exercise:
      "Listen to your Task 6 recording directly. Note where your voice sounded confident and where your words might have rushed. Re-record the weaker parts with transcription analysis feedback.",
  },
];

const STORAGE_KEY = "vocalHelperProgress.v1";
const API_KEY_STORAGE_KEY = "vocalHelper.nvidiaApiKey";

interface UnlockableFeature {
  id: string;
  name: string;
  cost: number;
  description: string;
}

const unlockableFeatures: UnlockableFeature[] = [
  {
    id: "focus-mode",
    name: "Focus Mode",
    cost: 15,
    description: "Hide the exercise cards to keep only the active practice tool visible.",
  },
  {
    id: "practice-vault",
    name: "Practice Vault",
    cost: 25,
    description: "Unlock bonus local prompts for enunciation, hooks, and pacing practice.",
  },
  {
    id: "coach-report",
    name: "Coach Report",
    cost: 40,
    description: "Show a more detailed daily coaching report highlighting your strengths.",
  },
];

interface TaskProgress {
  score: number;
  credits: number;
  title: string;
  feedback: string;
  improvementTip: string;
  metrics: {
    secondsSpent: number;
    signals: Record<string, any>;
  };
  completedAt: string;
}

interface ProgressState {
  credits: number;
  days: Record<
    string,
    {
      tasks: Record<number, TaskProgress>;
      metrics: Record<
        number,
        {
          secondsSpent: number;
          signals: Record<string, any>;
        }
      >;
    }
  >;
  unlocked: string[];
  preferences: {
    focusMode: boolean;
  };
}

const fallbackState: ProgressState = {
  credits: 0,
  days: {},
  unlocked: [],
  preferences: {
    focusMode: false,
  },
};

function VocalCoach() {
  const [currentTask, setCurrentTask] = useState<number>(1);
  const [progressState, setProgressState] = useState<ProgressState>(fallbackState);
  const [apiKey, setApiKey] = useState<string>("");
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [apiStatus, setApiStatus] = useState<{
    message: string;
    type: "success" | "error" | "info" | "";
  }>({ message: "", type: "" });

  // Scoring status messages
  const [scoreStatus, setScoreStatus] = useState<string>("");
  const [scoringInProgress, setScoringInProgress] = useState<boolean>(false);

  // Active task timing
  const timerIntervalRef = useRef<any>(null);
  const activeTaskStartedAtRef = useRef<number | null>(null);
  const [liveDuration, setLiveDuration] = useState<number>(0);

  // Initialize and load state
  useEffect(() => {
    // API key loading
    try {
      const storedKey = localStorage.getItem(API_KEY_STORAGE_KEY) || "";
      setApiKey(storedKey);
    } catch (e) {
      console.error(e);
    }

    // Progress state loading
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setProgressState(normalizeProgressState(parsed));
      } else {
        setProgressState(normalizeProgressState(null));
      }
    } catch (e) {
      setProgressState(normalizeProgressState(null));
    }
  }, []);

  // Sync state to local storage on update
  const saveState = (newState: ProgressState) => {
    setProgressState(newState);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
  };

  const getTodayKey = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const ensureTodayProgress = (state: ProgressState) => {
    const today = getTodayKey();
    const updated = { ...state };
    updated.days ||= {};
    if (!updated.days[today]) {
      updated.days[today] = {
        tasks: {},
        metrics: {},
      };
    }
    return updated;
  };

  const normalizeProgressState = (parsed: any): ProgressState => {
    const base = { ...fallbackState, ...parsed };
    base.unlocked = parsed?.unlocked || [];
    base.preferences = { ...fallbackState.preferences, ...(parsed?.preferences || {}) };
    base.days = parsed?.days || {};

    // Ensure all days have normal sub-objects
    Object.keys(base.days).forEach((k) => {
      base.days[k] = {
        tasks: base.days[k]?.tasks || {},
        metrics: base.days[k]?.metrics || {},
      };
    });

    return base;
  };

  // Timing functions
  const startTaskTimer = (taskNumber: number) => {
    stopTaskTimer();
    activeTaskStartedAtRef.current = Date.now();
    setLiveDuration(getLiveTaskSeconds(taskNumber));

    timerIntervalRef.current = setInterval(() => {
      setLiveDuration(getLiveTaskSeconds(taskNumber));
    }, 1000);
  };

  const stopTaskTimer = () => {
    syncLiveTaskTime();
    activeTaskStartedAtRef.current = null;
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  };

  const syncLiveTaskTime = () => {
    const started = activeTaskStartedAtRef.current;
    if (!started) return;

    const elapsed = Math.max(0, Math.floor((Date.now() - started) / 1000));
    if (elapsed > 0) {
      const today = getTodayKey();
      setProgressState((prev) => {
        const updated = ensureTodayProgress(prev);
        const dayMetrics = updated.days[today].metrics;
        dayMetrics[currentTask] ||= { secondsSpent: 0, signals: {} };
        dayMetrics[currentTask].secondsSpent =
          (dayMetrics[currentTask].secondsSpent || 0) + elapsed;

        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        return updated;
      });
      activeTaskStartedAtRef.current = Date.now();
    }
  };

  const getLiveTaskSeconds = (taskNumber: number) => {
    const today = getTodayKey();
    const dayMetrics = progressState.days[today]?.metrics?.[taskNumber];
    const saved = dayMetrics?.secondsSpent || 0;

    const live =
      activeTaskStartedAtRef.current && currentTask === taskNumber
        ? Math.floor((Date.now() - activeTaskStartedAtRef.current) / 1000)
        : 0;

    return saved + live;
  };

  const recordSignal = (taskNumber: number, signals: Record<string, any>) => {
    const today = getTodayKey();
    setProgressState((prev) => {
      const updated = ensureTodayProgress(prev);
      const dayMetrics = updated.days[today].metrics;
      dayMetrics[taskNumber] ||= { secondsSpent: 0, signals: {} };
      dayMetrics[taskNumber].signals ||= {};

      Object.entries(signals).forEach(([key, value]) => {
        if (typeof value === "boolean") {
          dayMetrics[taskNumber].signals[key] = value;
        } else if (typeof value === "number") {
          const current = Number(dayMetrics[taskNumber].signals[key] || 0);
          dayMetrics[taskNumber].signals[key] = key.toLowerCase().includes("length")
            ? Math.max(current, value)
            : current + value;
        } else {
          dayMetrics[taskNumber].signals[key] = value;
        }
      });

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  // Navigation handlers
  useEffect(() => {
    startTaskTimer(currentTask);
    setScoreStatus("");
    return () => stopTaskTimer();
  }, [currentTask]);

  const handleTaskChange = (taskNumber: number) => {
    stopTaskTimer();
    setCurrentTask(taskNumber);
  };

  const saveApiKey = (key: string) => {
    const trimmed = key.trim();
    if (!trimmed) {
      setApiStatus({ message: "Paste your NVIDIA API key first.", type: "error" });
      return;
    }
    localStorage.setItem(API_KEY_STORAGE_KEY, trimmed);
    setApiKey(trimmed);
    setApiStatus({ message: "NVIDIA API key saved securely in browser storage.", type: "success" });
  };

  const clearApiKey = () => {
    localStorage.removeItem(API_KEY_STORAGE_KEY);
    setApiKey("");
    setApiStatus({ message: "API key cleared.", type: "info" });
  };

  const isUnlocked = (featureId: string) => {
    return progressState.unlocked.includes(featureId);
  };

  // Timing and Evidence counts
  const todayProgress = progressState.days[getTodayKey()];
  const currentTaskMetrics = todayProgress?.metrics?.[currentTask];
  const currentTaskSavedScore = todayProgress?.tasks?.[currentTask];

  const getEvidenceCount = (signals: Record<string, any> = {}) => {
    return Object.values(signals).filter((value) => {
      if (typeof value === "number") return value > 0;
      return Boolean(value);
    }).length;
  };

  const formatDuration = (totalSeconds: number) => {
    const seconds = Math.max(0, Math.round(Number(totalSeconds || 0)));
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    if (minutes < 60) return `${minutes}m ${remainingSeconds}s`;

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  };

  const getTodayTotalPracticeSeconds = () => {
    if (!todayProgress?.metrics) return 0;
    return Object.values(todayProgress.metrics).reduce((sum, taskMetrics) => {
      return sum + Number(taskMetrics.secondsSpent || 0);
    }, 0);
  };

  const getAverageScore = (tasks: Record<number, TaskProgress> = {}) => {
    const values = Object.values(tasks);
    if (!values.length) return 0;
    return Number((values.reduce((sum, task) => sum + task.score, 0) / values.length).toFixed(1));
  };

  // Fallback Scoring
  const getLocalScore = (secondsSpent: number, signals: Record<string, any> = {}) => {
    let score = Math.min(6, Math.floor(secondsSpent / 45) + 1);
    if (signals.started) score += 1;
    if (signals.formattedText || signals.recordings || signals.twisterChanges || signals.localHooks)
      score += 1;
    if (signals.transcriptLength > 30) score += 2;
    if (signals.aiFeedbackReceived) score += 1;
    return Math.max(1, Math.min(10, Math.round(score)));
  };

  const triggerEvaluation = async () => {
    syncLiveTaskTime();
    const today = getTodayKey();
    const taskMetrics = progressState.days[today]?.metrics?.[currentTask] || {
      secondsSpent: 0,
      signals: {},
    };
    const seconds = taskMetrics.secondsSpent;
    const signals = taskMetrics.signals || {};

    if (seconds < 10 && getEvidenceCount(signals) === 0) {
      setScoreStatus(
        "Practice a little first. AI needs at least some time or task evidence to score you.",
      );
      return;
    }

    setScoringInProgress(true);
    setScoreStatus("AI is reviewing your tracked practice evidence...");

    // Get previous scores
    const previousScores = Object.entries(progressState.days)
      .filter(([date]) => date !== today)
      .map(([date, day]) => ({ date, score: day.tasks?.[currentTask]?.score }))
      .filter((entry) => entry.score)
      .slice(-8);

    const taskContext = {
      taskNumber: currentTask,
      title: routineData.find((item) => item.task === currentTask)?.title || "",
      objective: routineData.find((item) => item.task === currentTask)?.objective || "",
      exercise: routineData.find((item) => item.task === currentTask)?.exercise || "",
      metrics: {
        secondsSpent: seconds,
        signals: signals,
      },
      previousScores,
    };

    try {
      const systemPrompt =
        "You are a strict but encouraging vocal coach. Score the practice task from 1 to 10 using only the provided evidence. Consider time spent, task completion signals, consistency, transcript quality if available, and whether the user actually used the tool. Return only compact JSON with keys score, credits, feedback, improvementTip. credits must equal score.";
      const userPrompt = JSON.stringify(taskContext);

      const aiResponse = await callNvidiaAI({
        data: {
          systemPrompt,
          userPrompt,
          apiKey: apiKey || undefined,
        },
      });

      const cleanJson = aiResponse
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/```$/i, "")
        .trim();

      const parsed = JSON.parse(cleanJson);
      const score = Math.max(1, Math.min(10, Math.round(Number(parsed.score || 1))));
      const credits = score;

      saveAiScore(
        score,
        credits,
        parsed.feedback || "Practice evaluated successfully.",
        parsed.improvementTip || "Continue practicing for a steadier rhythm.",
      );
    } catch (e: any) {
      console.warn("AI scoring failed, using fallback:", e);
      const score = getLocalScore(seconds, signals);
      saveAiScore(
        score,
        score,
        "AI scoring is currently offline. The app scored your practice from your tracked time and effort.",
        "Practice consistently and check your microphone access to enable full AI reports next time.",
      );
    } finally {
      setScoringInProgress(false);
    }
  };

  const saveAiScore = (score: number, credits: number, feedback: string, tip: string) => {
    const today = getTodayKey();
    const previous = progressState.days[today]?.tasks?.[currentTask];
    const previousCredits = previous?.credits || 0;
    const delta = credits - previousCredits;

    const taskInfo = routineData.find((t) => t.task === currentTask)!;

    setProgressState((prev) => {
      const updated = ensureTodayProgress(prev);
      updated.days[today].tasks[currentTask] = {
        score,
        credits,
        title: taskInfo.title,
        feedback,
        improvementTip: tip,
        metrics: JSON.parse(JSON.stringify(updated.days[today].metrics[currentTask])),
        completedAt: new Date().toISOString(),
      };
      updated.credits = Math.max(0, updated.credits + delta);

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });

    setScoreStatus(feedback);
  };

  const buyUnlock = (featureId: string, cost: number) => {
    if (progressState.credits < cost) return;
    setProgressState((prev) => {
      const updated = { ...prev };
      updated.credits -= cost;
      updated.unlocked = [...updated.unlocked, featureId];

      if (featureId === "focus-mode") {
        updated.preferences = { ...updated.preferences, focusMode: true };
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const toggleFocusMode = (checked: boolean) => {
    setProgressState((prev) => {
      const updated = { ...prev };
      updated.preferences = { ...updated.preferences, focusMode: checked };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  // Coaching Insights (Coach Report)
  const getCoachReportMarkup = () => {
    const todayTasks = todayProgress?.tasks || {};
    const entries = Object.entries(todayTasks);
    if (!entries.length) return "Begin practicing your tasks to reveal custom voice coach reports.";

    const strongest = entries.reduce((best, cur) => (cur[1].score > best[1].score ? cur : best));
    const weakest = entries.reduce((low, cur) => (cur[1].score < low[1].score ? cur : low));

    return `Your strongest session is Task ${strongest[0]} (${strongest[1].title}) at ${strongest[1].score}/10. Your coach recommends focusing on Task ${weakest[0]} (${weakest[1].title}) next, which rated ${weakest[1].score}/10.`;
  };

  // Pacing History Calculations
  const getPeriodStats = (daysBack: number) => {
    const days = [];
    for (let index = daysBack - 1; index >= 0; index -= 1) {
      const date = new Date();
      date.setDate(date.getDate() - index);

      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      const key = `${year}-${month}-${day}`;

      const dayData = progressState.days[key];
      days.push({
        key,
        tasks: dayData?.tasks || {},
        metrics: dayData?.metrics || {},
      });
    }

    const completed = days.reduce((sum, d) => sum + Object.keys(d.tasks).length, 0);
    const seconds = days.reduce((sum, d) => {
      return (
        sum +
        Object.values(d.metrics).reduce(
          (subSum: number, tm: any) => subSum + (tm?.secondsSpent || 0),
          0,
        )
      );
    }, 0);

    const scores = days.flatMap((d) =>
      Object.values(d.tasks)
        .map((t: any) => t.score)
        .filter(Boolean),
    );
    const average = scores.length
      ? (scores.reduce((sum, s) => sum + s, 0) / scores.length).toFixed(1)
      : "0.0";

    return { completed, seconds, average };
  };

  const getWeekStats = getPeriodStats(7);
  const getMonthStats = getPeriodStats(30);

  const activeTask = routineData.find((item) => item.task === currentTask)!;

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
      {/* HEADER SECTION */}
      <div className="flex flex-wrap items-start justify-between gap-6 border-b border-border/60 pb-8">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Vocal Coach Hub
          </div>
          <h1 className="mt-3 font-display text-5xl md:text-6xl">Strategic Voice Training</h1>
          <p className="mt-2 text-sm text-muted-foreground max-w-2xl">
            A structured 7-day routine designed to build diaphragm support, vocal range, crisp
            enunciation, and measured delivery.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="rounded-2xl border border-border bg-card px-5 py-3 text-sm">
            <div className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-1">
              <Award className="h-3.5 w-3.5 text-primary" /> Credits Earned
            </div>
            <div className="font-display text-3xl text-primary font-bold">
              {progressState.credits}
            </div>
          </div>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/60 hover:bg-card hover:border-primary/50 transition-colors text-muted-foreground hover:text-foreground"
            title="AI Configuration Settings"
          >
            <Settings className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* SETTINGS DRAWER */}
      {showSettings && (
        <div className="mt-6 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card/85 to-card/60 p-6 animate-in fade-in slide-in-from-top-4 duration-300">
          <h3 className="font-display text-2xl mb-1 text-foreground flex items-center gap-2">
            <Settings className="h-5 w-5 text-primary" /> AI Integrations Configuration
          </h3>
          <p className="text-xs text-muted-foreground max-w-xl mb-4">
            Provide your NVIDIA API Key (running Llama-3.1-8B) to generate specialized tongue
            twisters, dynamic intro hooks, and automated speech reviews. If left blank, local
            scoring rules will be used.
          </p>
          <div className="max-w-md">
            <input
              type="password"
              placeholder={apiKey ? "••••••••••••••••" : "Paste your nvapi-... NVIDIA key"}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary/60"
              id="settings-api-key"
              onChange={(e) => {
                setApiStatus({ message: "", type: "" });
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  const input = document.getElementById("settings-api-key") as HTMLInputElement;
                  saveApiKey(input.value);
                }
              }}
            />
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => {
                  const input = document.getElementById("settings-api-key") as HTMLInputElement;
                  saveApiKey(input.value);
                }}
                className="rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90 transition"
              >
                Save Key
              </button>
              <button
                onClick={() => {
                  clearApiKey();
                  const input = document.getElementById("settings-api-key") as HTMLInputElement;
                  if (input) input.value = "";
                }}
                disabled={!apiKey}
                className="rounded-full border border-border px-5 py-2 text-xs font-semibold hover:bg-muted/30 transition disabled:opacity-40"
              >
                Clear Key
              </button>
            </div>
            {apiStatus.message && (
              <p
                className={`mt-3 text-xs flex items-center gap-1.5 ${
                  apiStatus.type === "success"
                    ? "text-emerald-500"
                    : apiStatus.type === "error"
                      ? "text-destructive"
                      : "text-muted-foreground"
                }`}
              >
                {apiStatus.type === "error" ? (
                  <AlertCircle className="h-3.5 w-3.5" />
                ) : (
                  <CheckCircle className="h-3.5 w-3.5" />
                )}
                {apiStatus.message}
              </p>
            )}
          </div>
        </div>
      )}

      {/* MAIN WORKSPACE GRID */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* SIDEBAR NAVIGATION - Task selection */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <div className="rounded-2xl border border-border bg-card p-5">
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
              7-Task Routine
            </h3>
            <nav className="flex flex-col gap-2">
              {routineData.map((t) => {
                const dayKey = getTodayKey();
                const taskCompleted = !!progressState.days[dayKey]?.tasks?.[t.task];
                const isActive = t.task === currentTask;
                return (
                  <button
                    key={t.task}
                    onClick={() => handleTaskChange(t.task)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition-all border ${
                      isActive
                        ? "bg-primary border-primary text-primary-foreground font-semibold shadow-md"
                        : "bg-card/40 border-border/40 hover:bg-card/85 hover:border-primary/40 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span className="truncate">
                      Task {t.task}: {t.title}
                    </span>
                    {taskCompleted && (
                      <span
                        className={`text-[10px] uppercase tracking-wider font-semibold rounded-full px-2 py-0.5 ${
                          isActive
                            ? "bg-primary-foreground/20 text-primary-foreground"
                            : "bg-primary/20 text-primary"
                        }`}
                      >
                        Done
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Quick Stats Widget */}
          <div className="rounded-2xl border border-border bg-card p-5">
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
              Today's Effort
            </h3>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-primary" /> Active Time
              </span>
              <span className="font-mono text-foreground font-semibold">
                {formatDuration(getTodayTotalPracticeSeconds())}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-primary" /> Done Tasks
              </span>
              <span className="font-mono text-foreground font-semibold">
                {todayProgress?.tasks ? Object.keys(todayProgress.tasks).length : 0} / 7
              </span>
            </div>
          </div>
        </div>

        {/* WORKSPACE & PRACTICE TOOLS */}
        <div className="lg:col-span-9 flex flex-col gap-6">
          {/* TASK DETAILS CARD */}
          {(!isUnlocked("focus-mode") || !progressState.preferences.focusMode) && (
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8 relative overflow-hidden grain">
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
              <div className="relative">
                <div className="text-xs uppercase tracking-wider text-primary font-semibold mb-2">
                  Active Task Objectives
                </div>
                <h2 className="font-display text-3xl md:text-4xl text-foreground">
                  Task {activeTask.task}: {activeTask.title}
                </h2>
                <p className="mt-3 text-muted-foreground text-sm italic font-sans">
                  "Objective: {activeTask.objective}"
                </p>
                <div className="mt-6 border-t border-border/40 pt-4">
                  <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5" /> Instructions
                  </h4>
                  <p className="text-foreground text-sm leading-relaxed">{activeTask.exercise}</p>
                </div>
              </div>
            </div>
          )}

          {/* ACTIVE PRACTICE TOOL CONTAINER */}
          <div className="rounded-2xl border border-border bg-card p-6 md:p-8 flex flex-col items-center min-h-[350px] justify-center">
            {currentTask === 1 && <BreathingTool recordSignal={recordSignal} />}
            {currentTask === 2 && <SirenRecorder recordSignal={recordSignal} />}
            {currentTask === 3 && (
              <TongueTwisters
                recordSignal={recordSignal}
                isUnlockedVault={isUnlocked("practice-vault")}
                apiKey={apiKey}
              />
            )}
            {currentTask === 4 && <PacingTeleprompter recordSignal={recordSignal} />}
            {currentTask === 5 && (
              <HookGenerator
                recordSignal={recordSignal}
                isUnlockedVault={isUnlocked("practice-vault")}
                apiKey={apiKey}
              />
            )}
            {currentTask === 6 && <RecordingStudio taskNumber={6} recordSignal={recordSignal} />}
            {currentTask === 7 && (
              <SpeechReviewStudio recordSignal={recordSignal} apiKey={apiKey} />
            )}
          </div>

          {/* AI SCORE TRACKER */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-display text-2xl text-foreground mb-4 flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary animate-pulse" /> AI Performance Evaluator
            </h3>
            <div className="grid gap-6 md:grid-cols-3 items-start">
              {/* Score Readout */}
              <div className="md:col-span-1 border border-border bg-card/40 rounded-xl p-5 flex flex-col items-center justify-center text-center">
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                  AI Rating
                </div>
                <div className="font-display text-6xl text-primary font-bold my-2">
                  {currentTaskSavedScore?.score || "-"}
                </div>
                <div className="text-xs font-semibold uppercase tracking-widest text-primary/80">
                  {currentTaskSavedScore?.score ? "AI Scored" : "Pending"}
                </div>
                <div className="mt-4 flex flex-col gap-1 w-full border-t border-border/40 pt-3 text-xs text-muted-foreground text-left">
                  <div className="flex justify-between">
                    <span>Practice Duration:</span>
                    <span className="font-mono text-foreground font-semibold">
                      {formatDuration(liveDuration)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Evidence Signals:</span>
                    <span className="font-mono text-foreground font-semibold">
                      {getEvidenceCount(currentTaskMetrics?.signals)} tracked
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Credits Awarded:</span>
                    <span className="font-mono text-foreground font-semibold">
                      {currentTaskSavedScore?.credits || 0}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action and feedback */}
              <div className="md:col-span-2 flex flex-col gap-4">
                <p className="text-xs text-muted-foreground">
                  The voice coach rates your performance (1 to 10) by inspecting evidence metrics
                  such as recorded speech files, active timer logs, generated hooks, and formatting
                  actions. Scoring awards you valuable practice credits.
                </p>
                <button
                  onClick={triggerEvaluation}
                  disabled={scoringInProgress}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:opacity-90 transition disabled:opacity-50"
                >
                  {scoringInProgress
                    ? "Analyzing Performance..."
                    : currentTaskSavedScore
                      ? "Re-score with AI"
                      : "Submit & Get AI Score"}
                </button>
                <div className="rounded-xl border border-border bg-background p-4 min-h-[90px] text-xs">
                  <strong className="text-foreground block mb-1">AI Report feedback:</strong>
                  <p className="text-muted-foreground leading-relaxed">
                    {scoreStatus ||
                      currentTaskSavedScore?.feedback ||
                      "No score submitted yet. Perform voice exercise activities, click the submit button, and get coaching insights."}
                  </p>
                  {currentTaskSavedScore?.improvementTip && (
                    <div className="mt-3 border-t border-border/40 pt-2 text-primary">
                      <strong>Coach Tip:</strong> {currentTaskSavedScore.improvementTip}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* REPORTS & UNLOCKS GRID */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* UNLOCK PANEL */}
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-2xl mb-4 text-foreground flex items-center gap-1.5">
                <Lock className="h-5 w-5 text-primary" /> Unlocks & Feature Upgrades
              </h3>
              <div className="flex flex-col gap-3">
                {unlockableFeatures.map((feat) => {
                  const unlocked = isUnlocked(feat.id);
                  const canAfford = progressState.credits >= feat.cost;
                  return (
                    <div
                      key={feat.id}
                      className={`flex items-center justify-between border rounded-xl p-3.5 transition ${
                        unlocked ? "border-primary/40 bg-primary/5" : "border-border bg-card/40"
                      }`}
                    >
                      <div>
                        <strong className="text-sm text-foreground flex items-center gap-1.5">
                          {unlocked ? (
                            <Unlock className="h-3.5 w-3.5 text-primary" />
                          ) : (
                            <Lock className="h-3.5 w-3.5 text-muted-foreground" />
                          )}
                          {feat.name}
                        </strong>
                        <p className="text-xs text-muted-foreground mt-0.5">{feat.description}</p>
                      </div>
                      <button
                        onClick={() => buyUnlock(feat.id, feat.cost)}
                        disabled={unlocked || !canAfford}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                          unlocked
                            ? "bg-muted text-muted-foreground cursor-default"
                            : canAfford
                              ? "bg-primary text-primary-foreground hover:opacity-90"
                              : "border border-border text-muted-foreground"
                        }`}
                      >
                        {unlocked ? "Active" : `${feat.cost} Credits`}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Focus mode toggle */}
              {isUnlocked("focus-mode") && (
                <div className="mt-4 border-t border-border/40 pt-4 flex items-center justify-between text-sm text-foreground">
                  <span className="flex items-center gap-1.5">
                    {progressState.preferences.focusMode ? (
                      <EyeOff className="h-4 w-4 text-primary" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                    Focus Mode Enabled (Hides exercise detail cards)
                  </span>
                  <input
                    type="checkbox"
                    checked={progressState.preferences.focusMode}
                    onChange={(e) => toggleFocusMode(e.target.checked)}
                    className="h-4 w-4 rounded border-border bg-background text-primary accent-primary"
                  />
                </div>
              )}
            </div>

            {/* PERFORMANCE REPORTS CARDS */}
            <div className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-5">
              <h3 className="font-display text-2xl text-foreground flex items-center gap-1.5">
                <Activity className="h-5 w-5 text-primary" /> Daily Coaching Reports
              </h3>

              {/* Progress summaries */}
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-border/60 rounded-xl p-3.5 text-center bg-card/25">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    7-Day Period
                  </div>
                  <div className="font-display text-2xl text-foreground my-1 font-bold">
                    {getWeekStats.completed} tasks
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {formatDuration(getWeekStats.seconds)} effort
                  </div>
                  <div className="mt-1 text-[10px] font-semibold text-primary">
                    Avg Rating: {getWeekStats.average}/10
                  </div>
                </div>

                <div className="border border-border/60 rounded-xl p-3.5 text-center bg-card/25">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    30-Day Period
                  </div>
                  <div className="font-display text-2xl text-foreground my-1 font-bold">
                    {getMonthStats.completed} tasks
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {formatDuration(getMonthStats.seconds)} effort
                  </div>
                  <div className="mt-1 text-[10px] font-semibold text-primary">
                    Avg Rating: {getMonthStats.average}/10
                  </div>
                </div>
              </div>

              {/* Coach Insights (unlocked) */}
              <div className="border border-border bg-background/50 rounded-xl p-4 text-xs leading-relaxed">
                <strong className="text-foreground block mb-1">Weekly Coach Report Summary:</strong>
                {isUnlocked("coach-report") ? (
                  <p className="text-muted-foreground">{getCoachReportMarkup()}</p>
                ) : (
                  <p className="text-muted-foreground italic flex items-center gap-1">
                    <Lock className="h-3 w-3" /> Unlock the "Coach Report" upgrade to show
                    strongest/weakest details here.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------------
// PRACTICE TOOL COMPONENTS
// ----------------------------------------------------------------------------------

// Task 1: Breathing Guide
function BreathingTool({ recordSignal }: { recordSignal: (t: number, s: any) => void }) {
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState<"idle" | "inhale" | "hold" | "exhale">("idle");
  const [secondsSpent, setSecondsSpent] = useState(0);

  const durationRef = useRef(0);
  const timerRef = useRef<any>(null);
  const cycleTimeoutRef = useRef<any>(null);

  const handleToggle = () => {
    if (active) {
      setActive(false);
      setPhase("idle");
      if (timerRef.current) clearInterval(timerRef.current);
      if (cycleTimeoutRef.current) clearTimeout(cycleTimeoutRef.current);
      return;
    }

    setActive(true);
    setSecondsSpent(0);
    durationRef.current = 0;
    recordSignal(1, { started: true, breathStarts: 1 });

    timerRef.current = setInterval(() => {
      durationRef.current += 1;
      setSecondsSpent(durationRef.current);
    }, 1000);

    runBreathingCycle("inhale");
  };

  const runBreathingCycle = (nextPhase: "inhale" | "hold" | "exhale") => {
    setPhase(nextPhase);

    let ms = 4000;
    let fallbackPhase: "inhale" | "hold" | "exhale" = "hold";

    if (nextPhase === "hold") {
      ms = 4000;
      fallbackPhase = "exhale";
    } else if (nextPhase === "exhale") {
      ms = 8000;
      fallbackPhase = "inhale";
    }

    cycleTimeoutRef.current = setTimeout(() => {
      runBreathingCycle(fallbackPhase);
    }, ms);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (cycleTimeoutRef.current) clearTimeout(cycleTimeoutRef.current);
    };
  }, []);

  const formatTimer = (total: number) => {
    const min = String(Math.floor(total / 60)).padStart(2, "0");
    const sec = String(total % 60).padStart(2, "0");
    return `${min}:${sec}`;
  };

  return (
    <div className="flex flex-col items-center text-center max-w-sm">
      <h3 className="font-display text-2xl mb-1">Breathing Visualizer</h3>
      <p className="text-xs text-muted-foreground mb-6">
        Match your breathing cycle with the expanding circle guide.
      </p>

      <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-1">
        Active Duration
      </div>
      <strong className="text-3xl font-display text-foreground font-mono mb-6">
        {formatTimer(secondsSpent)}
      </strong>

      <div className="relative h-44 w-44 flex items-center justify-center">
        <div
          className={`absolute rounded-full border border-primary/20 bg-primary/10 transition-all duration-[4000ms] ${
            phase === "inhale"
              ? "scale-100 opacity-90 animate-pulse"
              : phase === "hold"
                ? "scale-100 opacity-60"
                : phase === "exhale"
                  ? "scale-50 opacity-20 duration-[8000ms]"
                  : "scale-50 opacity-30"
          }`}
          style={{ width: "100%", height: "100%" }}
        />

        <strong className="text-xl font-display text-foreground uppercase tracking-wider relative z-10">
          {phase === "idle" && "Ready"}
          {phase === "inhale" && "Inhale"}
          {phase === "hold" && "Hold"}
          {phase === "exhale" && "Exhale"}
        </strong>
      </div>

      <button
        onClick={handleToggle}
        className={`mt-8 inline-flex h-11 items-center justify-center rounded-full px-8 text-sm font-semibold transition ${
          active
            ? "bg-destructive text-destructive-foreground"
            : "bg-primary text-primary-foreground hover:opacity-90"
        }`}
      >
        {active ? "Stop Exercise" : "Start breathing guide"}
      </button>
    </div>
  );
}

// Task 2: Humming Siren Recorder
interface VocalExercise {
  id: string;
  name: string;
  desc: string;
  instructions: string;
}

const vocalExercises: VocalExercise[] = [
  {
    id: "humming-siren",
    name: "Humming Siren",
    desc: "Bridges vocal registers and warms up vocal cords.",
    instructions:
      "Start humming at your lowest pitch, slowly glide the pitch up to your highest comfortable note, and glide back down. Feel the buzz on your lips.",
  },
  {
    id: "oooo-glides",
    name: "Resonant 'Oooo...' Glides",
    desc: "Develops diaphragmatic control and open throat resonance.",
    instructions:
      "Sing a sustained 'Oooo...' sound. Engage your diaphragm (feel your abdomen engage), and glide the pitch up and down. Keep your jaw relaxed.",
  },
  {
    id: "nee-nah",
    name: "Nasal 'Nee-Nah' Scale",
    desc: "Enhances facial mask resonance and clarity.",
    instructions:
      "Sing 'Nee-Nah-Nee-Nah' ascending and descending in comfortable pitch steps. Focus the sound behind your nose and teeth.",
  },
  {
    id: "lip-trills",
    name: "Lip Trill Sirens",
    desc: "Eases vocal tension and balances airflow.",
    instructions:
      "Blow air through loose, relaxed lips to make a steady 'brrrrr' sound (like a toy motor). Glide the pitch up and down across your range.",
  },
  {
    id: "ahhh-projection",
    name: "Open 'Ahhh...' Projection",
    desc: "Builds power, volume stability, and grounded tone.",
    instructions:
      "Inhale deep into your diaphragm, open your mouth wide, and hold a clear, steady 'Ahhh...' sound at a comfortable volume for 8-10 seconds.",
  },
  {
    id: "mmm-hmm-collarbone",
    name: "Chest Voice 'Mmm-Hmm'",
    desc: "Finds your natural speaking pitch and authoritative ground.",
    instructions:
      "Say 'Mmm-Hmm' (as if agreeing warmly) at a low pitch. Place your palm on your chest/collarbone; you should feel a distinct warm vibration.",
  },
];

function SirenRecorder({ recordSignal }: { recordSignal: (t: number, s: any) => void }) {
  const [selectedId, setSelectedId] = useState<string>("humming-siren");
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string>("");
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecord = async () => {
    setAudioUrl("");
    audioChunksRef.current = [];
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setRecording(true);
      recordSignal(2, {
        started: true,
        recordingsStarted: 1,
        activeExercise: selectedId,
      });
    } catch (e) {
      console.error(e);
      alert("Microphone capture denied or unavailable.");
    }
  };

  const stopRecord = () => {
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      recorder.stop();
      setRecording(false);
      recordSignal(2, {
        recordings: 1,
        [`exercise_${selectedId}_completed`]: 1,
      });
    }
  };

  const currentExercise = vocalExercises.find((ex) => ex.id === selectedId) || vocalExercises[0];

  return (
    <div className="flex flex-col items-center text-center max-w-lg w-full">
      <h3 className="font-display text-2xl mb-1">Resonance & Placement Gym</h3>
      <p className="text-xs text-muted-foreground mb-6">
        Select a placement exercise to practice vocal resonance, then record your performance to
        inspect clarity and stability.
      </p>

      {/* Exercise Selector */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-6 max-w-md">
        {vocalExercises.map((ex) => (
          <button
            key={ex.id}
            onClick={() => {
              if (recording) return;
              setSelectedId(ex.id);
              setAudioUrl("");
            }}
            disabled={recording}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition border ${
              selectedId === ex.id
                ? "bg-primary border-primary text-primary-foreground font-semibold shadow-sm"
                : "bg-card border-border hover:border-primary/50 text-muted-foreground hover:text-foreground disabled:opacity-50"
            }`}
          >
            {ex.name}
          </button>
        ))}
      </div>

      {/* Selected Exercise Detail */}
      <div className="w-full border border-border/55 bg-background/50 rounded-2xl p-5 mb-6 text-left relative overflow-hidden">
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/5 blur-2xl" />
        <span className="text-[10px] uppercase tracking-widest text-primary font-semibold font-mono">
          Focus: {currentExercise.desc}
        </span>
        <h4 className="font-display text-xl text-foreground mt-1 mb-2">{currentExercise.name}</h4>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {currentExercise.instructions}
        </p>
      </div>

      {/* Recording Actions */}
      <div className="flex justify-center gap-4 w-full">
        {!recording ? (
          <button
            onClick={startRecord}
            className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:opacity-90 transition gap-2"
          >
            <Mic className="h-4 w-4" /> Start Exercise Recording
          </button>
        ) : (
          <button
            onClick={stopRecord}
            className="inline-flex h-11 items-center justify-center rounded-full bg-destructive px-6 text-sm font-semibold text-destructive-foreground hover:opacity-90 transition gap-2 animate-pulse"
          >
            <Square className="h-4 w-4" /> Stop Recording
          </button>
        )}
      </div>

      {audioUrl && (
        <div className="mt-8 border border-border bg-card/30 rounded-xl p-4 w-full text-left">
          <strong className="text-xs text-foreground flex items-center gap-1.5 mb-2">
            <Volume2 className="h-3.5 w-3.5 text-primary" /> Review Exercise Recording (
            {currentExercise.name}):
          </strong>
          <audio src={audioUrl} controls className="w-full mt-2 outline-none" />
        </div>
      )}
    </div>
  );
}

// Task 3: Tongue Twister Prompter + AI
function TongueTwisters({
  recordSignal,
  isUnlockedVault,
  apiKey,
}: {
  recordSignal: (t: number, s: any) => void;
  isUnlockedVault: boolean;
  apiKey: string;
}) {
  const baseTwisters = [
    "Peter Piper picked a peck of pickled peppers.",
    "Red leather, yellow leather.",
    "She sells seashells by the seashore.",
    "Unique New York, unique New York.",
    "How much wood would a woodchuck chuck if a woodchuck could chuck wood?",
    "Fuzzy Wuzzy was a bear. Fuzzy Wuzzy had no hair.",
  ];

  const vaultTwisters = [
    "Bold baristas brewed bright batches before breakfast.",
    "Clear creators calmly craft crisp classroom clips.",
    "Rapid reviewers rewrite rough reports with remarkable rhythm.",
  ];

  const [list, setList] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [soundInput, setSoundInput] = useState("");
  const [generating, setGenerating] = useState(false);
  const [statusText, setStatusText] = useState("");

  useEffect(() => {
    const merged = isUnlockedVault ? [...baseTwisters, ...vaultTwisters] : baseTwisters;
    setList(merged);
    setIndex(0);
  }, [isUnlockedVault]);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % list.length);
    recordSignal(3, { twisterChanges: 1 });
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + list.length) % list.length);
    recordSignal(3, { twisterChanges: 1 });
  };

  const handleGenerate = async () => {
    setGenerating(true);
    setStatusText("");
    try {
      const focus = soundInput.trim() || "general";
      const systemPrompt =
        "You are a vocal coach. Generate a single, challenging, but fun tongue twister. It should be exactly one or two sentences long. Do not include any intro, outro, or quotes. Just the twister.";
      const userPrompt =
        focus === "general"
          ? "Generate a random tongue twister."
          : `Generate a tongue twister focusing specifically on the '${focus}' sound.`;

      const res = await callNvidiaAI({
        data: {
          systemPrompt,
          userPrompt,
          apiKey: apiKey || undefined,
        },
      });

      const newTwister = res.replace(/["']/g, "").trim();
      setList((prev) => [...prev, newTwister]);
      setIndex(list.length); // go to new
      recordSignal(3, { aiGenerations: 1, twisterChanges: 1 });
    } catch (e: any) {
      console.error(e);
      setStatusText(e.message || "Failed to generate AI twister.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="flex flex-col items-center text-center max-w-lg w-full">
      <h3 className="font-display text-2xl mb-1">Enunciation Prompter</h3>
      <p className="text-xs text-muted-foreground mb-6">
        Exaggerate lip and jaw movements. Speak slowly, prioritizing crisp consonants.
      </p>

      {list.length > 0 && (
        <div className="border border-border/60 bg-background/55 rounded-2xl p-6 min-h-[100px] flex items-center justify-center text-lg md:text-xl font-display mb-6 leading-relaxed w-full italic">
          "{list[index]}"
        </div>
      )}

      <div className="flex gap-3">
        <button
          onClick={handlePrev}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/60 hover:bg-card hover:border-primary/50 transition-colors text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={handleNext}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/60 hover:bg-card hover:border-primary/50 transition-colors text-muted-foreground hover:text-foreground"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-8 border-t border-border/40 pt-6 w-full max-w-sm">
        <strong className="text-xs text-primary flex items-center justify-center gap-1 mb-2">
          <Sparkles className="h-3.5 w-3.5" /> AI Custom Twister Generator
        </strong>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Focus sound (e.g. 'S', 'P')"
            className="flex-1 rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground outline-none focus:border-primary/60"
            value={soundInput}
            onChange={(e) => setSoundInput(e.target.value)}
          />
          <button
            onClick={handleGenerate}
            disabled={generating}
            className="rounded-xl bg-primary/20 border border-primary/50 px-4 text-xs font-semibold text-primary hover:bg-primary/30 transition disabled:opacity-40"
          >
            {generating ? "Generating..." : "Generate"}
          </button>
        </div>
        {statusText && (
          <p className="mt-2 text-xs text-destructive flex items-center justify-center gap-1">
            <AlertCircle className="h-3.5 w-3.5" /> {statusText}
          </p>
        )}
      </div>
    </div>
  );
}

// Task 4: Pacing Teleprompter Text Formatter
function PacingTeleprompter({ recordSignal }: { recordSignal: (t: number, s: any) => void }) {
  const topics = getTopics();
  const [topic, setTopic] = useState("Psychology");
  const [text, setText] = useState("");
  const [formatted, setFormatted] = useState<any[]>([]);

  useEffect(() => {
    handleLoadRandom(topic);
  }, []);

  const handleLoadRandom = (selTopic: string) => {
    const res = getRandomParagraph(selTopic);
    setText(res.paragraph);
    setFormatted([]);
    recordSignal(4, { paragraphLoads: 1 });
  };

  const handleSurprise = () => {
    const res = getRandomParagraph();
    setTopic(res.topic);
    setText(res.paragraph);
    setFormatted([]);
    recordSignal(4, { paragraphLoads: 1 });
  };

  const handleFormat = () => {
    const clean = text.trim();
    if (!clean) return;

    // Build format arrays
    const formattedChars = Array.from(clean).map((char, idx) => {
      if (char === ",") {
        return (
          <span
            key={idx}
            className="bg-yellow-500/20 text-yellow-300 px-1 py-0.5 rounded text-xs font-bold border border-yellow-500/40 inline-flex items-center gap-0.5 mx-0.5"
            title="Pause 1 second"
          >
            , <span className="text-[9px] opacity-80">(1s pause)</span>
          </span>
        );
      }
      if (char === ".") {
        return (
          <span
            key={idx}
            className="bg-red-500/20 text-red-300 px-1 py-0.5 rounded text-xs font-bold border border-red-500/40 inline-flex items-center gap-0.5 mx-0.5"
            title="Pause 2 seconds"
          >
            . <span className="text-[9px] opacity-80">(2s pause)</span>
          </span>
        );
      }
      return <span key={idx}>{char}</span>;
    });

    setFormatted(formattedChars);

    recordSignal(4, {
      formattedText: 1,
      textLength: clean.length,
      paragraphTopic: topic,
      commaCount: (clean.match(/,/g) || []).length,
      periodCount: (clean.match(/\./g) || []).length,
    });
  };

  return (
    <div className="flex flex-col items-center text-center max-w-xl w-full">
      <h3 className="font-display text-2xl mb-1">Pacing Teleprompter</h3>
      <p className="text-xs text-muted-foreground mb-6">
        Practicing pausing controls speeds. Pause for 1 second at commas, and 2 seconds at periods.
      </p>

      <div className="flex items-center gap-2 mb-4">
        <label className="text-xs text-muted-foreground uppercase font-semibold">
          Select Topic:
        </label>
        <select
          className="rounded-xl border border-border bg-background px-3 py-1.5 text-xs text-foreground outline-none"
          value={topic}
          onChange={(e) => {
            setTopic(e.target.value);
            handleLoadRandom(e.target.value);
          }}
        >
          {topics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <textarea
        className="w-full h-24 rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground outline-none focus:border-primary/60 mb-4"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setFormatted([]);
        }}
      />

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => handleLoadRandom(topic)}
          className="rounded-full border border-border px-4 py-2 text-xs font-semibold hover:bg-muted/30 transition text-muted-foreground hover:text-foreground"
        >
          Random Topic Text
        </button>
        <button
          onClick={handleSurprise}
          className="rounded-full border border-border px-4 py-2 text-xs font-semibold hover:bg-muted/30 transition text-muted-foreground hover:text-foreground"
        >
          Surprise Topic
        </button>
        <button
          onClick={handleFormat}
          className="rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90 transition"
        >
          Format Punctuation Marks
        </button>
      </div>

      {formatted.length > 0 && (
        <div className="border border-border/60 bg-background/50 rounded-2xl p-6 text-sm text-left leading-loose font-sans w-full">
          <strong className="text-xs text-primary block mb-3 border-b border-border/40 pb-2">
            Pacing Guide View:
          </strong>
          <p className="text-foreground">{formatted}</p>
        </div>
      )}
    </div>
  );
}

// Task 5: Energy Hook Generator + AI
function HookGenerator({
  recordSignal,
  isUnlockedVault,
  apiKey,
}: {
  recordSignal: (t: number, s: any) => void;
  isUnlockedVault: boolean;
  apiKey: string;
}) {
  const baseHooks = [
    "Hello everyone, and welcome back to my update!",
    "Hey team, I've got some exciting progress to share today.",
    "Welcome! Let's dive straight into the latest engineering insights.",
    "Good morning! Today, we're tackling a really interesting challenge.",
    "Hey there! Thanks for tuning in. Let me show you what I've been working on.",
  ];

  const vaultHooks = [
    "Here is the one thing I learned that changed how I think about this problem.",
    "I tested this so you do not have to guess what works.",
    "Let me show you the simplest version first, then we will build from there.",
  ];

  const [hooks, setHooks] = useState<string[]>([]);
  const [displayHook, setDisplayHook] = useState("");
  const [topic, setTopic] = useState("");
  const [generating, setGenerating] = useState(false);
  const [statusText, setStatusText] = useState("");

  useEffect(() => {
    const merged = isUnlockedVault ? [...baseHooks, ...vaultHooks] : baseHooks;
    setHooks(merged);
    setDisplayHook(merged[0]);
  }, [isUnlockedVault]);

  const handleRandomLocal = () => {
    const rand = hooks[Math.floor(Math.random() * hooks.length)];
    setDisplayHook(rand);
    recordSignal(5, { localHooks: 1 });
  };

  const handleGenerateHooks = async () => {
    const cleanTopic = topic.trim();
    if (!cleanTopic) {
      setStatusText("Please enter a topic first.");
      return;
    }

    setGenerating(true);
    setStatusText("");

    try {
      const systemPrompt =
        "You are an expert YouTube and video presentation coach. Generate 3 short, energetic, and engaging opening hooks for a video presentation. Format as a JSON array of strings.";
      const userPrompt = `The topic of the video is: ${cleanTopic}. Give me 3 high-energy opening hooks. Output only the raw JSON array.`;

      const res = await callNvidiaAI({
        data: {
          systemPrompt,
          userPrompt,
          apiKey: apiKey || undefined,
        },
      });

      const jsonStr = res
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/```$/i, "")
        .trim();

      const parsed = JSON.parse(jsonStr);
      if (Array.isArray(parsed) && parsed.length > 0) {
        setHooks(parsed);
        setDisplayHook(parsed[0]);
        recordSignal(5, { aiGenerations: 1, hookTopicLength: cleanTopic.length });
      } else {
        throw new Error("Invalid output format.");
      }
    } catch (e: any) {
      console.error(e);
      setStatusText(e.message || "Failed to generate dynamic hooks.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="flex flex-col items-center text-center max-w-lg w-full">
      <h3 className="font-display text-2xl mb-1">Energy Hook Prompter</h3>
      <p className="text-xs text-muted-foreground mb-6">
        Stand up, smile, and practice delivering this line with high enthusiastic energy.
      </p>

      {displayHook && (
        <div className="border border-border/60 bg-background/55 rounded-2xl p-6 min-h-[100px] flex items-center justify-center text-lg md:text-xl font-display mb-6 leading-relaxed w-full italic">
          "{displayHook}"
        </div>
      )}

      <button
        onClick={handleRandomLocal}
        className="rounded-full border border-border px-5 py-2 text-xs font-semibold hover:bg-muted/30 transition text-muted-foreground hover:text-foreground"
      >
        Random Practice Hook
      </button>

      <div className="mt-8 border-t border-border/40 pt-6 w-full max-w-sm">
        <strong className="text-xs text-primary flex items-center justify-center gap-1 mb-2">
          <Sparkles className="h-3.5 w-3.5" /> AI Custom Hooks Generator
        </strong>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Opener Topic (e.g. 'A new app')"
            className="flex-1 rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground outline-none focus:border-primary/60"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
          <button
            onClick={handleGenerateHooks}
            disabled={generating}
            className="rounded-xl bg-primary/20 border border-primary/50 px-4 text-xs font-semibold text-primary hover:bg-primary/30 transition disabled:opacity-40"
          >
            {generating ? "Generating..." : "Generate"}
          </button>
        </div>
        {statusText && (
          <p className="mt-2 text-xs text-destructive flex items-center justify-center gap-1">
            {statusText.includes("topic") ? (
              <AlertCircle className="h-3.5 w-3.5" />
            ) : (
              <CheckCircle className="h-3.5 w-3.5" />
            )}
            {statusText}
          </p>
        )}
      </div>
    </div>
  );
}

// Task 6 & 7: Voice recording components
function RecordingStudio({
  taskNumber,
  recordSignal,
}: {
  taskNumber: number;
  recordSignal: (t: number, s: any) => void;
}) {
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string>("");
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordingStartedAtRef = useRef<number>(0);

  const startRecord = async () => {
    setAudioUrl("");
    audioChunksRef.current = [];
    recordingStartedAtRef.current = Date.now();

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);

        const duration = Math.max(
          1,
          Math.round((Date.now() - recordingStartedAtRef.current) / 1000),
        );
        recordSignal(taskNumber, {
          recordings: 1,
          recordingSeconds: duration,
        });

        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setRecording(true);
      recordSignal(taskNumber, { started: true, recordingsStarted: 1 });
    } catch (e) {
      console.error(e);
      alert("Microphone capture denied or unavailable.");
    }
  };

  const stopRecord = () => {
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      recorder.stop();
      setRecording(false);
    }
  };

  return (
    <div className="flex flex-col items-center text-center max-w-md w-full">
      <h3 className="font-display text-2xl mb-1">Recording Studio</h3>
      <p className="text-xs text-muted-foreground mb-8">
        Record your script take. Review breathing, enunciation, resonance, and pacing.
      </p>

      <div className="flex justify-center gap-4 w-full">
        {!recording ? (
          <button
            onClick={startRecord}
            className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:opacity-90 transition gap-2"
          >
            <Mic className="h-4 w-4" /> Start Take Recording
          </button>
        ) : (
          <button
            onClick={stopRecord}
            className="inline-flex h-11 items-center justify-center rounded-full bg-destructive px-6 text-sm font-semibold text-destructive-foreground hover:opacity-90 transition gap-2 animate-pulse"
          >
            <Square className="h-4 w-4" /> Stop Recording
          </button>
        )}
      </div>

      {audioUrl && (
        <div className="mt-8 border border-border bg-card/30 rounded-xl p-5 w-full text-left">
          <strong className="text-xs text-foreground flex items-center gap-1.5 mb-2">
            <Volume2 className="h-3.5 w-3.5 text-primary" /> Review Take:
          </strong>
          <audio src={audioUrl} controls className="w-full mt-2 outline-none" />
          <div className="mt-4 border-t border-border/40 pt-3 text-[11px] text-muted-foreground leading-relaxed">
            <strong>Self-Assessment Check:</strong> Did you inhale fully before speaking? Did you
            articulate consonants? Were your comma pauses steady?
          </div>
        </div>
      )}
    </div>
  );
}

// Task 7: Review & Refine with browser SpeechRecognition and AI feedback
function SpeechReviewStudio({
  recordSignal,
  apiKey,
}: {
  recordSignal: (t: number, s: any) => void;
  apiKey: string;
}) {
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string>("");
  const [transcript, setTranscript] = useState("");
  const [aiFeedbackText, setAiFeedbackText] = useState("");
  const [reviewInProgress, setReviewInProgress] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordingStartedAtRef = useRef<number>(0);
  const recognitionRef = useRef<any>(null);

  // Setup speech recognition
  useEffect(() => {
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRec) {
      const rec = new SpeechRec();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = "en-US";

      rec.onresult = (event: any) => {
        const text = Array.from(event.results)
          .map((r: any) => r[0].transcript)
          .join(" ");
        setTranscript(text);
      };

      recognitionRef.current = rec;
    }
  }, []);

  const startRecord = async () => {
    setAudioUrl("");
    setTranscript("");
    setAiFeedbackText("");
    audioChunksRef.current = [];
    recordingStartedAtRef.current = Date.now();

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);

        const duration = Math.max(
          1,
          Math.round((Date.now() - recordingStartedAtRef.current) / 1000),
        );
        recordSignal(7, {
          recordings: 1,
          recordingSeconds: duration,
        });

        if (recognitionRef.current) {
          recognitionRef.current.stop();
        }

        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      if (recognitionRef.current) {
        recognitionRef.current.start();
      }

      setRecording(true);
      recordSignal(7, { started: true, recordingsStarted: 1 });
    } catch (e) {
      console.error(e);
      alert("Microphone capture denied or unavailable.");
    }
  };

  const stopRecord = () => {
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      recorder.stop();
      setRecording(false);
    }
  };

  const requestAiAnalysis = async () => {
    const cleanTrans = transcript.trim();
    if (cleanTrans.length <= 10) {
      setAiFeedbackText(
        "Speech transcript too short. Speak clearly and close to your microphone to transcribe.",
      );
      return;
    }

    setReviewInProgress(true);
    setAiFeedbackText("Analyzing speech structure, filler words, and pacing patterns...");

    try {
      const systemPrompt =
        "You are a speech coach. Review the provided transcript of a user's speech. Give exactly 2 concise sentences: one on pacing or filler words, and one on clarity. Do not rewrite the whole speech.";
      const userPrompt = `Transcript: "${cleanTrans}"`;

      const res = await callNvidiaAI({
        data: {
          systemPrompt,
          userPrompt,
          apiKey: apiKey || undefined,
        },
      });

      setAiFeedbackText(res.trim());
      recordSignal(7, { aiFeedbackReceived: true, transcriptLength: cleanTrans.length });
    } catch (e: any) {
      console.error(e);
      setAiFeedbackText("AI Speech reviewer failed. " + (e.message || "Failed to reach AI."));
    } finally {
      setReviewInProgress(false);
    }
  };

  useEffect(() => {
    if (!recording && transcript.trim().length > 10) {
      requestAiAnalysis();
    }
  }, [recording]);

  const speechSupport = !!(
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
  );

  return (
    <div className="flex flex-col items-center text-center max-w-md w-full">
      <h3 className="font-display text-2xl mb-1">Review & Refine Studio</h3>
      <p className="text-xs text-muted-foreground mb-8">
        Record your take. The app will transcribe your words and review enunciation, filler sounds,
        and pacing.
      </p>

      {!speechSupport && (
        <div className="mb-4 text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 p-2.5 rounded-xl">
          Note: Real-time speech-to-text transcription is not supported in this browser (Use Google
          Chrome or Safari for full compatibility).
        </div>
      )}

      <div className="flex justify-center gap-4 w-full">
        {!recording ? (
          <button
            onClick={startRecord}
            className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:opacity-90 transition gap-2"
          >
            <Mic className="h-4 w-4" /> Start Review Record
          </button>
        ) : (
          <button
            onClick={stopRecord}
            className="inline-flex h-11 items-center justify-center rounded-full bg-destructive px-6 text-sm font-semibold text-destructive-foreground hover:opacity-90 transition gap-2 animate-pulse"
          >
            <Square className="h-4 w-4" /> Stop Recording
          </button>
        )}
      </div>

      {audioUrl && (
        <div className="mt-8 border border-border bg-card/30 rounded-xl p-5 w-full text-left">
          <strong className="text-xs text-foreground flex items-center gap-1.5 mb-2">
            <Volume2 className="h-3.5 w-3.5 text-primary" /> Playback:
          </strong>
          <audio src={audioUrl} controls className="w-full mt-2 outline-none" />

          {transcript && (
            <div className="mt-4 border-t border-border/40 pt-3">
              <strong className="text-xs text-foreground block mb-1">Speech Transcription:</strong>
              <p className="text-xs text-muted-foreground leading-relaxed italic bg-background/45 p-2 rounded-lg">
                "{transcript}"
              </p>
            </div>
          )}

          {aiFeedbackText && (
            <div className="mt-4 border-t border-border/40 pt-3 text-xs">
              <strong className="text-foreground flex items-center gap-1 mb-1 text-primary">
                <Sparkles className="h-3.5 w-3.5" /> AI Speech Analysis:
              </strong>
              <p className="text-muted-foreground leading-relaxed">{aiFeedbackText}</p>
            </div>
          )}

          {!transcript && !aiFeedbackText && (
            <div className="mt-4 border-t border-border/40 pt-3 text-xs text-muted-foreground italic">
              AI speech coach analysis is pending. Speak clearly for feedback.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
