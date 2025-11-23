import { Server, Socket } from "socket.io";

interface ConnectedUser {
  userId: string;
  socketId: string;
}

const users: ConnectedUser[] = [];

export const initSockets = (io: Server) => {
  io.on("connection", (socket: Socket) => {
    console.log(`Socket connected: ${socket.id}`);

    socket.on("register", (userId: string) => {
      users.push({ userId, socketId: socket.id });
      console.log(`User registered for socket: ${userId}`);
    });

    socket.on("sendSOS", (data) => {
      // broadcast to responders, implement radius logic
      io.emit("sosReceived", data);
    });

    socket.on("disconnect", () => {
      const index = users.findIndex(u => u.socketId === socket.id);
      if (index !== -1) users.splice(index, 1);
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });
};

