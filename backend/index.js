import express from "express";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";

import { registerSocketHandlers } from "./signaling/socket.server.js";

/* create express app */
const app = express();
app.use(cors());
app.use(express.json());

/* health check route */
app.get("/", (req, res) => {
  res.send("WebRTC signaling server running");
});

/* create HTTP server */
const httpServer = http.createServer(app);

/* attach socket.io */
const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

/* socket connection entry */
io.on("connection", (socket) => {
  console.log("✅ Socket connected:", socket.id);
  registerSocketHandlers(io, socket);
});

/* start server */
const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, () => {
  console.log(`🚀 Signaling server running on port ${PORT}`);
});
