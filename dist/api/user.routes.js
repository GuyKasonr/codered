"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const user_service_1 = require("../services/user.service");
exports.router = (0, express_1.Router)();
exports.router.post("/", async (req, res) => {
    const user = await (0, user_service_1.createUser)(req.body);
    res.json(user);
});
exports.router.get("/:id", async (req, res) => {
    const user = await (0, user_service_1.getUserById)(req.params.id);
    res.json(user);
});
exports.router.put("/:id", async (req, res) => {
    const user = await (0, user_service_1.updateUser)(req.params.id, req.body);
    res.json(user);
});
