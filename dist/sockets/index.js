"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initSockets = void 0;
const users = [];
const initSockets = (io) => {
    io.on("connection", (socket) => {
        console.log(`Socket connected: ${socket.id}`);
        socket.on("register", (userId) => {
            users.push({ userId, socketId: socket.id });
            console.log(`User registered for socket: ${userId}`);
        });
        socket.on("sendSOS", (data) => {
            // broadcast to responders, implement radius logic
            io.emit("sosReceived", data);
        });
        socket.on("disconnect", () => {
            const index = users.findIndex(u => u.socketId === socket.id);
            if (index !== -1)
                users.splice(index, 1);
            console.log(`Socket disconnected: ${socket.id}`);
        });
    });
};
exports.initSockets = initSockets;
