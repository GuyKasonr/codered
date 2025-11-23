import jwt from "jsonwebtoken";
import { config } from "../config/env";

export const generateToken = (userId: string) => {
  return jwt.sign({ userId }, config.JWT_SECRET, { expiresIn: "30d" });
};

export const verifyToken = (token: string) => {
  try {
    return jwt.verify(token, config.JWT_SECRET) as { userId: string };
  } catch (err) {
    return null;
  }
};

