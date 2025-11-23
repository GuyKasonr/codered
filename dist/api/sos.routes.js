"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const sos_service_1 = require("../services/sos.service");
exports.router = (0, express_1.Router)();
exports.router.post("/start", async (req, res) => {
    const sos = await (0, sos_service_1.createSOS)(req.body);
    res.json(sos);
});
exports.router.post("/end/:id", async (req, res) => {
    const sos = await (0, sos_service_1.endSOS)(req.params.id);
    res.json({ message: "SOS ended" });
});
exports.router.get("/active/:userId", async (req, res) => {
    const sos = await (0, sos_service_1.getActiveSOS)(req.params.userId);
    res.json(sos);
});
