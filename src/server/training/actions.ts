import { createServerFn } from "@tanstack/react-start";
import { and, count, eq, gte } from "drizzle-orm";
import { generateAiReply } from "../ai/chat";
import { getUserFromAccessToken, requireAuthUser, type AuthUser } from "../auth/session";
import { db } from "../db/client";
import { scenarios, sessionMessages, trainingSessions, users } from "../db/schema";

const MAX_MESSAGES_PER_SESSION = 15;
const MAX_SESSIONS_PER_WEEK = 3;

async function getVerifiedUser(accessToken: string): Promise<AuthUser> {
  return requireAuthUser(await getUserFromAccessToken(accessToken));
}

async function ensureUser(user: AuthUser): Promise<void> {
  await db
    .insert(users)
    .values({
      id: user.id,
      email: user.email ?? "",
    })
    .onConflictDoUpdate({
      target: users.id,
      set: {
        email: user.email ?? "",
      },
    });
}

async function getSessionsThisWeek(userId: string): Promise<number> {
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const [row] = await db
    .select({ value: count() })
    .from(trainingSessions)
    .where(and(eq(trainingSessions.userId, userId), gte(trainingSessions.startedAt, sevenDaysAgo)));

  return row?.value ?? 0;
}

const startSessionServer = createServerFn({ method: "POST" })
  .validator((data: { scenarioId: string; accessToken: string }) => data)
  .handler(async ({ data }) => {
    const user = await getVerifiedUser(data.accessToken);
    await ensureUser(user);

    const sessionsThisWeek = await getSessionsThisWeek(user.id);
    if (sessionsThisWeek >= MAX_SESSIONS_PER_WEEK) {
      throw new Error("Free limit reached: 3 sessions per week.");
    }

    const scenario = await db.query.scenarios.findFirst({
      where: eq(scenarios.id, data.scenarioId),
    });

    if (!scenario) {
      throw new Error("Scenario not found.");
    }

    const [session] = await db
      .insert(trainingSessions)
      .values({
        userId: user.id,
        scenarioId: scenario.id,
        personalityId: scenario.personalityId,
      })
      .returning({ id: trainingSessions.id });

    if (!session) {
      throw new Error("Could not start session.");
    }

    return { sessionId: session.id };
  });

const sendMessageServer = createServerFn({ method: "POST" })
  .validator((data: { sessionId: string; userMessage: string; accessToken: string }) => data)
  .handler(async ({ data }) => {
    const user = await getVerifiedUser(data.accessToken);
    const cleanMessage = data.userMessage.trim();

    if (!cleanMessage) {
      throw new Error("Message cannot be empty.");
    }

    const sessionsThisWeek = await getSessionsThisWeek(user.id);
    if (sessionsThisWeek > MAX_SESSIONS_PER_WEEK) {
      throw new Error("Free limit reached: 3 sessions per week.");
    }

    const session = await db.query.trainingSessions.findFirst({
      where: and(eq(trainingSessions.id, data.sessionId), eq(trainingSessions.userId, user.id)),
      with: {
        scenario: true,
        personality: true,
      },
    });

    if (!session) {
      throw new Error("Session not found.");
    }

    const [messageCount] = await db
      .select({ value: count() })
      .from(sessionMessages)
      .where(eq(sessionMessages.sessionId, data.sessionId));

    if ((messageCount?.value ?? 0) >= MAX_MESSAGES_PER_SESSION) {
      throw new Error("Free limit reached: 15 messages per session.");
    }

    await db.insert(sessionMessages).values({
      sessionId: data.sessionId,
      role: "user",
      content: cleanMessage,
    });

    const history = await db.query.sessionMessages.findMany({
      where: eq(sessionMessages.sessionId, data.sessionId),
      orderBy: (messages, { asc }) => [asc(messages.createdAt)],
    });

    const aiReply = await generateAiReply(session.personality.systemPrompt, history);

    await db.insert(sessionMessages).values({
      sessionId: data.sessionId,
      role: "ai",
      content: aiReply,
    });

    return { reply: aiReply };
  });

export async function startSession(scenarioId: string): Promise<{ sessionId: string }> {
  const { getAccessToken } = await import("@/lib/supabase/client");
  const accessToken = await getAccessToken();
  return startSessionServer({ data: { scenarioId, accessToken } });
}

export async function sendMessage(
  sessionId: string,
  userMessage: string,
): Promise<{ reply: string }> {
  const { getAccessToken } = await import("@/lib/supabase/client");
  const accessToken = await getAccessToken();
  return sendMessageServer({ data: { sessionId, userMessage, accessToken } });
}
