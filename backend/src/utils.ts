import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

const ACCESS_SECRET = process.env.JWT_ACCESS_TOKEN_SECRET || "dev_access_secret";

export function authRequired(req: Request & { userId?: number }, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: "Missing auth" });
  const token = auth.split(" ")[1];
  try {
    const payload = jwt.verify(token, ACCESS_SECRET) as any;
    req.userId = payload.id;
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
}
