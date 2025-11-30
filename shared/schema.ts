import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  password: text("password").notNull(),
  isPremium: boolean("is_premium").default(false).notNull(),
  credits: integer("credits").default(3).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  name: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const visions = pgTable("visions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  goalText: text("goal_text").notNull(),
  imageUrl: text("image_url").notNull(),
  category: text("category"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertVisionSchema = createInsertSchema(visions).pick({
  userId: true,
  goalText: true,
  imageUrl: true,
  category: true,
});

export type InsertVision = z.infer<typeof insertVisionSchema>;
export type Vision = typeof visions.$inferSelect;

export const lifeWheelScores = pgTable("life_wheel_scores", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  scores: jsonb("scores").notNull().$type<Record<string, number>>(),
  analysis: text("analysis"),
  weakestArea: text("weakest_area"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertLifeWheelSchema = createInsertSchema(lifeWheelScores).pick({
  userId: true,
  scores: true,
  analysis: true,
  weakestArea: true,
});

export type InsertLifeWheel = z.infer<typeof insertLifeWheelSchema>;
export type LifeWheelScore = typeof lifeWheelScores.$inferSelect;

export const chatSessions = pgTable("chat_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  mode: text("mode").notNull().default("socratico"),
  messages: jsonb("messages").notNull().$type<Array<{ role: string; content: string }>>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertChatSessionSchema = createInsertSchema(chatSessions).pick({
  userId: true,
  mode: true,
  messages: true,
});

export type InsertChatSession = z.infer<typeof insertChatSessionSchema>;
export type ChatSession = typeof chatSessions.$inferSelect;

export const retroPlans = pgTable("retro_plans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  goalTitle: text("goal_title").notNull(),
  goalDescription: text("goal_description"),
  goalDate: text("goal_date").notNull(),
  milestones: jsonb("milestones").notNull().$type<Array<{
    id: string;
    date: string;
    title: string;
    description: string;
    completed: boolean;
  }>>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertRetroPlanSchema = createInsertSchema(retroPlans).pick({
  userId: true,
  goalTitle: true,
  goalDescription: true,
  goalDate: true,
  milestones: true,
});

export type InsertRetroPlan = z.infer<typeof insertRetroPlanSchema>;
export type RetroPlan = typeof retroPlans.$inferSelect;

export const bookRedemptions = pgTable("book_redemptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  amazonOrderId: text("amazon_order_id").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertBookRedemptionSchema = createInsertSchema(bookRedemptions).pick({
  userId: true,
  amazonOrderId: true,
});

export type InsertBookRedemption = z.infer<typeof insertBookRedemptionSchema>;
export type BookRedemption = typeof bookRedemptions.$inferSelect;
