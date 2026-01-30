import { useEffect } from "react";
import { socket } from "../socket/socket.client";

export default function CallPage() {

  useEffect(() => {
    console.log("Frontend socket id:", socket.id);

    socket.on("connect", () => {
      console.log("✅ Connected to signaling server:", socket.id);
    });

    return () => {
      socket.off("connect");
    };
  }, []);

  return (
    <div>
      <h1>WebRTC Call Page</h1>
      <p>Socket connection test</p>
    </div>
  );
}
