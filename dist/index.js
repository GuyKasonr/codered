"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = __importDefault(require("http"));
const cors_1 = __importDefault(require("cors"));
const socket_io_1 = require("socket.io");
const env_1 = require("./config/env");
const sockets_1 = require("./sockets");
const auth_routes_1 = require("./api/auth.routes");
const sos_routes_1 = require("./api/sos.routes");
const user_routes_1 = require("./api/user.routes");
const evidence_routes_1 = require("./api/evidence.routes");
const app = (0, express_1.default)();
const server = http_1.default.createServer(app);
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// API ROUTES
app.use("/auth", auth_routes_1.router);
app.use("/sos", sos_routes_1.router);
app.use("/user", user_routes_1.router);
app.use("/evidence", evidence_routes_1.router);
// SOCKET SERVER
const io = new socket_io_1.Server(server, {
    cors: { origin: "*" }
});
(0, sockets_1.initSockets)(io);
// SERVER START
server.listen(env_1.config.PORT, () => {
    console.log(`Code Red backend running on port ${env_1.config.PORT}`);
});
