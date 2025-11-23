import { Router } from "express";
import { createUser, getUserById, updateUser } from "../services/user.service";

export const router = Router();

router.post("/", async (req, res) => {
  const user = await createUser(req.body);
  res.json(user);
});

router.get("/:id", async (req, res) => {
  const user = await getUserById(req.params.id);
  res.json(user);
});

router.put("/:id", async (req, res) => {
  const user = await updateUser(req.params.id, req.body);
  res.json(user);
});

