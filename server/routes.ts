import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertVisionSchema, insertLifeWheelSchema, insertChatSessionSchema, insertRetroPlanSchema } from "@shared/schema";
import bcrypt from "bcryptjs";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

declare module "express-session" {
  interface SessionData {
    userId: string;
  }
}

function requireAuth(req: Request, res: Response, next: Function) {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Not authenticated" });
  }
  next();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.post("/api/auth/register", async (req, res) => {
    try {
      const result = insertUserSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: "Invalid input", details: result.error.issues });
      }

      const existingUser = await storage.getUserByEmail(result.data.email);
      if (existingUser) {
        return res.status(400).json({ error: "Email already registered" });
      }

      const hashedPassword = await bcrypt.hash(result.data.password, 10);
      const user = await storage.createUser({
        ...result.data,
        password: hashedPassword,
      });

      req.session.userId = user.id;
      
      const { password, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword });
    } catch (error) {
      console.error("Register error:", error);
      res.status(500).json({ error: "Registration failed" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ error: "Email and password required" });
      }

      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      req.session.userId = user.id;
      
      const { password: _, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Logout failed" });
      }
      res.json({ success: true });
    });
  });

  app.get("/api/auth/me", async (req, res) => {
    if (!req.session.userId) {
      return res.json({ user: null });
    }

    const user = await storage.getUser(req.session.userId);
    if (!user) {
      return res.json({ user: null });
    }

    const { password, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword });
  });

  app.post("/api/vision/generate", requireAuth, async (req, res) => {
    try {
      const userId = req.session.userId!;
      const user = await storage.getUser(userId);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      if (!user.isPremium && user.credits <= 0) {
        return res.status(403).json({ error: "No credits remaining. Upgrade to PRO for unlimited generations." });
      }

      const { goalText, category, selfieBase64 } = req.body;
      if (!goalText) {
        return res.status(400).json({ error: "Goal text is required" });
      }

      const prompt = `Create a hyper-realistic, inspiring photograph of a person who has achieved their goal: "${goalText}". The image should look like a real photograph capturing a triumphant moment. The person should look confident, successful, and genuinely happy. High quality, professional photography style, natural lighting, cinematic composition.`;

      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt,
        n: 1,
        size: "1024x1024",
        quality: "standard",
      });

      const imageUrl = response.data?.[0]?.url;
      if (!imageUrl) {
        return res.status(500).json({ error: "Failed to generate image" });
      }

      const vision = await storage.createVision({
        userId,
        goalText,
        imageUrl,
        category: category || null,
      });

      if (!user.isPremium) {
        await storage.updateUserCredits(userId, user.credits - 1);
      }

      res.json({ vision, creditsRemaining: user.isPremium ? null : user.credits - 1 });
    } catch (error) {
      console.error("Vision generation error:", error);
      res.status(500).json({ error: "Failed to generate vision" });
    }
  });

  app.get("/api/visions", requireAuth, async (req, res) => {
    try {
      const visions = await storage.getVisionsByUser(req.session.userId!);
      res.json({ visions });
    } catch (error) {
      console.error("Get visions error:", error);
      res.status(500).json({ error: "Failed to get visions" });
    }
  });

  app.post("/api/life-wheel", requireAuth, async (req, res) => {
    try {
      const userId = req.session.userId!;
      const { scores } = req.body;
      
      if (!scores || typeof scores !== "object") {
        return res.status(400).json({ error: "Scores are required" });
      }

      const weakestEntry = Object.entries(scores).reduce((a, b) => 
        (a[1] as number) < (b[1] as number) ? a : b
      );
      const weakestArea = weakestEntry[0];

      const areaLabels: Record<string, string> = {
        salud: "Salud",
        finanzas: "Finanzas",
        carrera: "Carrera",
        relaciones: "Relaciones",
        familia: "Familia",
        diversion: "Diversión",
        crecimiento: "Crecimiento",
        entorno: "Entorno",
      };

      const analysis = `Tu área de ${areaLabels[weakestArea] || weakestArea} tiene oportunidad de mejora. Considera dedicar 20 minutos diarios a desarrollar hábitos que fortalezcan esta área.`;

      const lifeWheel = await storage.createLifeWheel({
        userId,
        scores,
        analysis,
        weakestArea: areaLabels[weakestArea] || weakestArea,
      });

      res.json({ lifeWheel });
    } catch (error) {
      console.error("Life wheel save error:", error);
      res.status(500).json({ error: "Failed to save life wheel" });
    }
  });

  app.get("/api/life-wheel/latest", requireAuth, async (req, res) => {
    try {
      const lifeWheel = await storage.getLatestLifeWheel(req.session.userId!);
      res.json({ lifeWheel: lifeWheel || null });
    } catch (error) {
      console.error("Get life wheel error:", error);
      res.status(500).json({ error: "Failed to get life wheel" });
    }
  });

  app.post("/api/chat/session", requireAuth, async (req, res) => {
    try {
      const userId = req.session.userId!;
      const { mode = "socratico" } = req.body;

      const initialMessage = {
        role: "assistant",
        content: "Bienvenido. Soy Sócrates AI, tu coach de claridad mental. Estoy aquí para ayudarte a descubrir lo que realmente quieres. ¿Qué meta o situación te gustaría explorar hoy?",
      };

      const session = await storage.createChatSession({
        userId,
        mode,
        messages: [initialMessage],
      });

      res.json({ session });
    } catch (error) {
      console.error("Create chat session error:", error);
      res.status(500).json({ error: "Failed to create chat session" });
    }
  });

  app.post("/api/chat/:sessionId/message", requireAuth, async (req, res) => {
    try {
      const { sessionId } = req.params;
      const { message, mode } = req.body;

      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const session = await storage.getChatSession(sessionId);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }

      if (session.userId !== req.session.userId) {
        return res.status(403).json({ error: "Not authorized" });
      }

      const currentMode = mode || session.mode;
      
      const systemPrompts: Record<string, string> = {
        empatico: "Eres Sócrates AI en modo empático. Responde con comprensión, validación emocional y apoyo. Haz preguntas suaves que ayuden al usuario a explorar sus sentimientos. Sé cálido y reconfortante.",
        socratico: "Eres Sócrates AI en modo socrático. Usa el método de los '5 Por Qué' para profundizar en las motivaciones del usuario. Haz preguntas que desafíen suposiciones y lleven a insights profundos. Sé filosófico pero accesible.",
        estratega: "Eres Sócrates AI en modo estratega. Enfócate en la planificación práctica y la ejecución. Ayuda al usuario a definir pasos concretos, identificar obstáculos y crear planes de acción. Sé directo y orientado a resultados.",
      };

      const messages = session.messages as Array<{ role: string; content: string }>;
      messages.push({ role: "user", content: message });

      const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: systemPrompts[currentMode] || systemPrompts.socratico },
          ...messages.map((m) => ({ role: m.role as "user" | "assistant", content: m.content })),
        ],
        max_tokens: 500,
        temperature: 0.7,
      });

      const assistantMessage = completion.choices[0]?.message?.content || "Lo siento, no pude generar una respuesta.";
      messages.push({ role: "assistant", content: assistantMessage });

      await storage.updateChatSession(sessionId, messages);

      res.json({ message: assistantMessage });
    } catch (error) {
      console.error("Chat message error:", error);
      res.status(500).json({ error: "Failed to send message" });
    }
  });

  app.get("/api/chat/sessions", requireAuth, async (req, res) => {
    try {
      const sessions = await storage.getChatSessionsByUser(req.session.userId!);
      res.json({ sessions });
    } catch (error) {
      console.error("Get chat sessions error:", error);
      res.status(500).json({ error: "Failed to get chat sessions" });
    }
  });

  app.post("/api/retro-plan/generate", requireAuth, async (req, res) => {
    try {
      const userId = req.session.userId!;
      const { goalTitle, goalDescription, goalDate } = req.body;

      if (!goalTitle || !goalDate) {
        return res.status(400).json({ error: "Goal title and date are required" });
      }

      const prompt = `Create a reverse-engineered action plan for achieving this goal: "${goalTitle}".
${goalDescription ? `Additional details: ${goalDescription}` : ""}
Target date: ${goalDate}

Generate 5 milestones working backwards from the goal date to today. Each milestone should have:
- A clear date (working backwards in roughly equal intervals)
- A title (short, actionable)
- A description (what needs to be accomplished)

Return ONLY a JSON array with this exact structure:
[
  {"id": "1", "date": "${goalDate}", "title": "META LOGRADA", "description": "${goalTitle}", "completed": false},
  {"id": "2", "date": "YYYY-MM-DD", "title": "Milestone title", "description": "Description", "completed": false},
  ...
]`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: "You are a strategic planning assistant. Always respond with valid JSON only, no markdown or explanation." },
          { role: "user", content: prompt },
        ],
        max_tokens: 1000,
        temperature: 0.7,
      });

      let milestones;
      try {
        const content = completion.choices[0]?.message?.content || "[]";
        const cleanedContent = content.replace(/```json\n?|```\n?/g, "").trim();
        milestones = JSON.parse(cleanedContent);
      } catch {
        milestones = [
          { id: "1", date: goalDate, title: "META LOGRADA", description: goalTitle, completed: false },
          { id: "2", date: goalDate, title: "Preparación final", description: "Últimos ajustes antes del objetivo", completed: false },
          { id: "3", date: goalDate, title: "Punto medio", description: "Evaluación de progreso", completed: false },
          { id: "4", date: goalDate, title: "Primeros pasos", description: "Establecer fundamentos", completed: false },
          { id: "5", date: new Date().toISOString().split("T")[0], title: "Inicio", description: "Comenzar el camino", completed: true },
        ];
      }

      const plan = await storage.createRetroPlan({
        userId,
        goalTitle,
        goalDescription: goalDescription || null,
        goalDate,
        milestones,
      });

      res.json({ plan });
    } catch (error) {
      console.error("Retro plan generation error:", error);
      res.status(500).json({ error: "Failed to generate retro plan" });
    }
  });

  app.get("/api/retro-plans", requireAuth, async (req, res) => {
    try {
      const plans = await storage.getRetroPlansByUser(req.session.userId!);
      res.json({ plans });
    } catch (error) {
      console.error("Get retro plans error:", error);
      res.status(500).json({ error: "Failed to get retro plans" });
    }
  });

  app.patch("/api/retro-plan/:id/milestones", requireAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const { milestones } = req.body;

      const plan = await storage.getRetroPlan(id);
      if (!plan) {
        return res.status(404).json({ error: "Plan not found" });
      }

      if (plan.userId !== req.session.userId) {
        return res.status(403).json({ error: "Not authorized" });
      }

      const updated = await storage.updateRetroPlanMilestones(id, milestones);
      res.json({ plan: updated });
    } catch (error) {
      console.error("Update milestones error:", error);
      res.status(500).json({ error: "Failed to update milestones" });
    }
  });

  app.post("/api/book/redeem", requireAuth, async (req, res) => {
    try {
      const userId = req.session.userId!;
      const { orderId } = req.body;

      if (!orderId) {
        return res.status(400).json({ error: "Order ID is required" });
      }

      const existing = await storage.getBookRedemptionByOrderId(orderId);
      if (existing) {
        return res.status(400).json({ error: "This order has already been redeemed" });
      }

      const redemption = await storage.createBookRedemption({
        userId,
        amazonOrderId: orderId,
      });

      await storage.updateUserCredits(userId, 10);

      res.json({ redemption, message: "Bonus desbloqueado! Has recibido 10 créditos adicionales." });
    } catch (error) {
      console.error("Book redemption error:", error);
      res.status(500).json({ error: "Failed to redeem book" });
    }
  });

  return httpServer;
}
