import { Router } from "express";
import { getDb } from "./db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = Router();
const ACCESS_SECRET = process.env.JWT_ACCESS_TOKEN_SECRET || "dev_access_secret";

router.post("/register", async (req, res) => {
  const db = getDb();
  const { email, password, name } = req.body;
  if (!email || !password) return res.status(400).json({ error: "email and password required" });
  const exists = await db.get("SELECT * FROM users WHERE email = ?", [email]);
  if (exists) return res.status(400).json({ error: "user exists" });
  const hash = await bcrypt.hash(password, 10);
  const result = await db.run("INSERT INTO users (email,password,name) VALUES (?,?,?)", [email, hash, name]);
  const userId = result.lastID;
  const access = jwt.sign({ id: userId }, ACCESS_SECRET, { expiresIn: "30d" });
  res.json({ user: { id: userId, email, name }, token: access });
});

router.post("/login", async (req, res) => {
  const db = getDb();
  const { email, password } = req.body;
  const user = await db.get("SELECT * FROM users WHERE email = ?", [email]);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });
  const access = jwt.sign({ id: user.id }, ACCESS_SECRET, { expiresIn: "30d" });
  res.json({ user: { id: user.id, email: user.name }, token: access });
});

export default router;
