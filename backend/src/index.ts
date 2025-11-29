import express from "express";
import cors from "cors";
import authRouter from "./auth";
import { books } from "./books";
import { quotes } from "./quotes";
import { initDb } from "./db";
import { seedDatabase } from "./seed";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/auth", authRouter);
app.use("/books", books);
app.use("/quotes", quotes);

const PORT = process.env.PORT || 3000;

async function start() {
  await initDb();
  await seedDatabase();
  app.listen(PORT, () => console.log("Backend running on http://localhost:" + PORT));
}

start().catch(err => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
