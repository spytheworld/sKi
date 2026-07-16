import { relations } from "drizzle-orm";
import { integer, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const messageRoleEnum = pgEnum("message_role", ["user", "ai"]);
export const sessionStatusEnum = pgEnum("session_status", ["active", "completed"]);

export const users = pgTable("users", {
  id: uuid("id").primaryKey(),
  email: text("email").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const personalities = pgTable("personalities", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  systemPrompt: text("system_prompt").notNull(),
  difficulty: integer("difficulty").notNull(),
});

export const scenarios = pgTable("scenarios", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  personalityId: text("personality_id")
    .notNull()
    .references(() => personalities.id),
});

export const trainingSessions = pgTable("training_sessions", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id),
  scenarioId: text("scenario_id")
    .notNull()
    .references(() => scenarios.id),
  personalityId: text("personality_id")
    .notNull()
    .references(() => personalities.id),
  status: sessionStatusEnum("status").notNull().default("active"),
  score: integer("score"),
  startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
  completedAt: timestamp("completed_at", { withTimezone: true }),
});

export const sessionMessages = pgTable("session_messages", {
  id: uuid("id").primaryKey().defaultRandom(),
  sessionId: uuid("session_id")
    .notNull()
    .references(() => trainingSessions.id),
  role: messageRoleEnum("role").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const personalitiesRelations = relations(personalities, ({ many }) => ({
  scenarios: many(scenarios),
  trainingSessions: many(trainingSessions),
}));

export const scenariosRelations = relations(scenarios, ({ one, many }) => ({
  personality: one(personalities, {
    fields: [scenarios.personalityId],
    references: [personalities.id],
  }),
  trainingSessions: many(trainingSessions),
}));

export const trainingSessionsRelations = relations(trainingSessions, ({ one, many }) => ({
  user: one(users, {
    fields: [trainingSessions.userId],
    references: [users.id],
  }),
  scenario: one(scenarios, {
    fields: [trainingSessions.scenarioId],
    references: [scenarios.id],
  }),
  personality: one(personalities, {
    fields: [trainingSessions.personalityId],
    references: [personalities.id],
  }),
  messages: many(sessionMessages),
}));

export const sessionMessagesRelations = relations(sessionMessages, ({ one }) => ({
  session: one(trainingSessions, {
    fields: [sessionMessages.sessionId],
    references: [trainingSessions.id],
  }),
}));
