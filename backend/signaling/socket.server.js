import {
  joinRoom,
  leaveRoom,
  getOtherPeer
} from "./room.manager.js";

export function registerSocketHandlers(io, socket) {

  /* user joins call room */
  socket.on("join-room", (roomId) => {
    console.log(` ${socket.id} joining ${roomId}`);

    const res = joinRoom(roomId, socket.id);

    if (!res.ok) {
      socket.emit("room-full");
      return;
    }

    socket.join(roomId);

    /* if second peer joined → notify first */
    if (res.size === 2) {
      socket.to(roomId).emit("peer-ready");
    }
  });


  /* OFFER relay */
  socket.on("offer", ({ roomId, offer }) => {
    console.log(" Forwarding offer");
    socket.to(roomId).emit("offer", offer);
  });


  /* ANSWER relay */
  socket.on("answer", ({ roomId, answer }) => {
    console.log("📡 Forwarding answer");
    socket.to(roomId).emit("answer", answer);
  });


  /* ICE candidate relay */
  socket.on("ice-candidate", ({ roomId, candidate }) => {
    socket.to(roomId).emit("ice-candidate", candidate);
  });


  /* disconnect handling */
  socket.on("disconnecting", () => {
    for (const roomId of socket.rooms) {
      if (roomId === socket.id) continue;

      console.log(` ${socket.id} leaving ${roomId}`);

      leaveRoom(roomId, socket.id);
      socket.to(roomId).emit("peer-left");
    }
  });


  socket.on("disconnect", () => {
    console.log(" Disconnected:", socket.id);
  });
}
