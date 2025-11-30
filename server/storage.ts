import { eq, desc } from "drizzle-orm";
import { db } from "./db";
import {
  type User,
  type InsertUser,
  type Vision,
  type InsertVision,
  type LifeWheelScore,
  type InsertLifeWheel,
  type ChatSession,
  type InsertChatSession,
  type RetroPlan,
  type InsertRetroPlan,
  type BookRedemption,
  type InsertBookRedemption,
  users,
  visions,
  lifeWheelScores,
  chatSessions,
  retroPlans,
  bookRedemptions,
} from "@shared/schema";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserCredits(id: string, credits: number): Promise<User | undefined>;
  updateUserPremium(id: string, isPremium: boolean): Promise<User | undefined>;

  createVision(vision: InsertVision): Promise<Vision>;
  getVisionsByUser(userId: string): Promise<Vision[]>;
  getVision(id: string): Promise<Vision | undefined>;

  createLifeWheel(score: InsertLifeWheel): Promise<LifeWheelScore>;
  getLifeWheelsByUser(userId: string): Promise<LifeWheelScore[]>;
  getLatestLifeWheel(userId: string): Promise<LifeWheelScore | undefined>;

  createChatSession(session: InsertChatSession): Promise<ChatSession>;
  getChatSession(id: string): Promise<ChatSession | undefined>;
  getChatSessionsByUser(userId: string): Promise<ChatSession[]>;
  updateChatSession(id: string, messages: Array<{ role: string; content: string }>): Promise<ChatSession | undefined>;

  createRetroPlan(plan: InsertRetroPlan): Promise<RetroPlan>;
  getRetroPlansByUser(userId: string): Promise<RetroPlan[]>;
  getRetroPlan(id: string): Promise<RetroPlan | undefined>;
  updateRetroPlanMilestones(id: string, milestones: RetroPlan["milestones"]): Promise<RetroPlan | undefined>;

  createBookRedemption(redemption: InsertBookRedemption): Promise<BookRedemption>;
  getBookRedemptionByOrderId(orderId: string): Promise<BookRedemption | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUserCredits(id: string, credits: number): Promise<User | undefined> {
    const [user] = await db.update(users).set({ credits }).where(eq(users.id, id)).returning();
    return user;
  }

  async updateUserPremium(id: string, isPremium: boolean): Promise<User | undefined> {
    const [user] = await db.update(users).set({ isPremium }).where(eq(users.id, id)).returning();
    return user;
  }

  async createVision(vision: InsertVision): Promise<Vision> {
    const [created] = await db.insert(visions).values(vision).returning();
    return created;
  }

  async getVisionsByUser(userId: string): Promise<Vision[]> {
    return db.select().from(visions).where(eq(visions.userId, userId)).orderBy(desc(visions.createdAt));
  }

  async getVision(id: string): Promise<Vision | undefined> {
    const [vision] = await db.select().from(visions).where(eq(visions.id, id));
    return vision;
  }

  async createLifeWheel(score: InsertLifeWheel): Promise<LifeWheelScore> {
    const [created] = await db.insert(lifeWheelScores).values(score).returning();
    return created;
  }

  async getLifeWheelsByUser(userId: string): Promise<LifeWheelScore[]> {
    return db.select().from(lifeWheelScores).where(eq(lifeWheelScores.userId, userId)).orderBy(desc(lifeWheelScores.createdAt));
  }

  async getLatestLifeWheel(userId: string): Promise<LifeWheelScore | undefined> {
    const [score] = await db.select().from(lifeWheelScores).where(eq(lifeWheelScores.userId, userId)).orderBy(desc(lifeWheelScores.createdAt)).limit(1);
    return score;
  }

  async createChatSession(session: InsertChatSession): Promise<ChatSession> {
    const [created] = await db.insert(chatSessions).values({
      ...session,
      messages: session.messages as any,
    }).returning();
    return created;
  }

  async getChatSession(id: string): Promise<ChatSession | undefined> {
    const [session] = await db.select().from(chatSessions).where(eq(chatSessions.id, id));
    return session;
  }

  async getChatSessionsByUser(userId: string): Promise<ChatSession[]> {
    return db.select().from(chatSessions).where(eq(chatSessions.userId, userId)).orderBy(desc(chatSessions.createdAt));
  }

  async updateChatSession(id: string, messages: Array<{ role: string; content: string }>): Promise<ChatSession | undefined> {
    const [session] = await db.update(chatSessions).set({ messages, updatedAt: new Date() }).where(eq(chatSessions.id, id)).returning();
    return session;
  }

  async createRetroPlan(plan: InsertRetroPlan): Promise<RetroPlan> {
    const [created] = await db.insert(retroPlans).values({
      ...plan,
      milestones: plan.milestones as any,
    }).returning();
    return created;
  }

  async getRetroPlansByUser(userId: string): Promise<RetroPlan[]> {
    return db.select().from(retroPlans).where(eq(retroPlans.userId, userId)).orderBy(desc(retroPlans.createdAt));
  }

  async getRetroPlan(id: string): Promise<RetroPlan | undefined> {
    const [plan] = await db.select().from(retroPlans).where(eq(retroPlans.id, id));
    return plan;
  }

  async updateRetroPlanMilestones(id: string, milestones: RetroPlan["milestones"]): Promise<RetroPlan | undefined> {
    const [plan] = await db.update(retroPlans).set({ milestones }).where(eq(retroPlans.id, id)).returning();
    return plan;
  }

  async createBookRedemption(redemption: InsertBookRedemption): Promise<BookRedemption> {
    const [created] = await db.insert(bookRedemptions).values(redemption).returning();
    return created;
  }

  async getBookRedemptionByOrderId(orderId: string): Promise<BookRedemption | undefined> {
    const [redemption] = await db.select().from(bookRedemptions).where(eq(bookRedemptions.amazonOrderId, orderId));
    return redemption;
  }
}

export const storage = new DatabaseStorage();
