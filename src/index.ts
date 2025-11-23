import express from "express";
import http from "http";
import cors from "cors";
import { Server as SocketServer } from "socket.io";
import { config } from "./config/env";
import { initSockets } from "./sockets";
import { router as authRoutes } from "./api/auth.routes";
import { router as sosRoutes } from "./api/sos.routes";
import { router as userRoutes } from "./api/user.routes";
import { router as evidenceRoutes } from "./api/evidence.routes";

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API ROUTES
app.use("/auth", authRoutes);
app.use("/sos", sosRoutes);
app.use("/user", userRoutes);
app.use("/evidence", evidenceRoutes);

// SOCKET SERVER
const io = new SocketServer(server, {
  cors: { origin: "*" }
});
initSockets(io);

// SERVER START
server.listen(config.PORT, () => {
  console.log(`Code Red backend running on port ${config.PORT}`);
});

