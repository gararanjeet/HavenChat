import express from "express";
import { Server } from "socket.io";
import http from "http";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

let waitingQueue = [];

const pairs = {};

io.on("connection", (socket) => {
  socket.on("new_connection", () => {
    if (waitingQueue.length > 0) {
      const partnerId = waitingQueue.shift();
      pairs[socket.id] = partnerId;
      pairs[partnerId] = socket.id;
      io.to(socket.id).emit("paired", { partnerId });
      io.to(partnerId).emit("paired", { partnerId: socket.id });
    } else {
      waitingQueue.push(socket.id);
      setInterval(() => {
        if (waitingQueue.includes(socket.id)) {
          waitingQueue = waitingQueue.filter((id) => id !== socket.id);
          socket.emit("no_partner", "No partner found.");
        }
      }, 5000);
    }
  });

  socket.on("send_message", (data) => {
    const partnerId = pairs[socket.id];
    const userId = socket.id;
    if (!partnerId) {
      socket.emit("no_partner", "No partner found.");
      return;
    }
    io.to(partnerId).emit("receive_message", data);
    io.to(userId).emit("message_sent", data);
  });

  socket.on("typing", (typing) => {
    const partnerId = pairs[socket.id];
    if (partnerId) {
      io.to(partnerId).emit("partner_typing", typing);
    }
  });

  socket.on("toggle_status", (status) => {
    const partnerId = pairs[socket.id];
    if (partnerId) {
      io.to(partnerId).emit("partner_status_changed", {status, message: "Your partner is now " + status});
    }
  });


  socket.on("leave_chat", () => {
    const partnerId = pairs[socket.id];
    if (partnerId) {
      io.to(partnerId).emit(
        "partner_disconnected",
        "Your partner has disconnected.",
      );
      delete pairs[partnerId];
      delete pairs[socket.id];
    }
  });

  socket.on("disconnect", () => {
    const partnerId = pairs[socket.id];
    if (partnerId) {
      io.to(partnerId).emit(
        "partner_disconnected",
        "Your partner has disconnected.",
      );
      delete pairs[partnerId];
      delete pairs[socket.id];
    }
    waitingQueue = waitingQueue.filter((id) => id !== socket.id);
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
