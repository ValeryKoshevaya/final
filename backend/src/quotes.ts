import { Router } from "express";
import { getDb } from "./db";
import { authRequired } from "./utils";

export const quotes = Router();

quotes.get("/", async (_req, res) => {
  const db = getDb();
  const rows = await db.all("SELECT q.*, b.title as bookTitle, u.name as authorName FROM quotes q LEFT JOIN books b ON b.id = q.bookId LEFT JOIN users u ON u.id = q.userId ORDER BY q.id DESC");
  res.json(rows);
});

quotes.post("/", authRequired, async (req, res) => {
  const db = getDb();
  const { text, bookId } = req.body;
  const createdAt = new Date().toISOString();
  const result = await db.run("INSERT INTO quotes (text, bookId, userId, createdAt) VALUES (?, ?, ?, ?)", [text, bookId, (req as any).userId, createdAt]);
  res.json({ id: result.lastID, text, bookId, createdAt });
});
