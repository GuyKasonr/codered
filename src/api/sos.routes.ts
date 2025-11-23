import { Router } from "express";
import { createSOS, endSOS, getActiveSOS } from "../services/sos.service";

export const router = Router();

router.post("/start", async (req, res) => {
  const sos = await createSOS(req.body);
  res.json(sos);
});

router.post("/end/:id", async (req, res) => {
  const sos = await endSOS(req.params.id);
  res.json({ message: "SOS ended" });
});

router.get("/active/:userId", async (req, res) => {
  const sos = await getActiveSOS(req.params.userId);
  res.json(sos);
});

