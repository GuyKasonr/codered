"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const auth_service_1 = require("../services/auth.service");
exports.router = (0, express_1.Router)();
exports.router.post("/login", (req, res) => {
    const { userId } = req.body;
    if (!userId)
        return res.status(400).json({ error: "Missing userId" });
    const token = (0, auth_service_1.generateToken)(userId);
    res.json({ token });
});
