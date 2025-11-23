import { Router, Request, Response } from "express";
import { generateToken } from "../services/auth.service";

export const router = Router();

router.post("/login", (req: Request, res: Response) => {
  const { userId } = req.body;
  if (!userId) return res.status(400).json({ error: "Missing userId" });

  const token = generateToken(userId);
  res.json({ token });
});

