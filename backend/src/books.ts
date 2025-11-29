import { Router } from "express";
import { getDb } from "./db";
import { authRequired } from "./utils";

export const books = Router();

books.get("/", async (_req, res) => {
  const db = getDb();
  res.json(await db.all("SELECT * FROM books ORDER BY id DESC"));
});

books.post("/", authRequired, async (req, res) => {
  const db = getDb();
  const { title, author, cover } = req.body;
  const result = await db.run("INSERT INTO books (title, author, cover) VALUES (?, ?, ?)", [title, author, cover]);
  res.json({ id: result.lastID, title, author, cover });
});
