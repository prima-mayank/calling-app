/* 
  Room Manager
  Keeps in-memory mapping of:
  roomId → Set(socketId)
*/

const rooms = new Map();

/* join room */
export function joinRoom(roomId, socketId) {
  if (!rooms.has(roomId)) {
    rooms.set(roomId, new Set());
  }

  const users = rooms.get(roomId);

  if (users.size >= 2) {
    return { ok: false, reason: "ROOM_FULL" };
  }

  users.add(socketId);

  return { ok: true, size: users.size };
}

/* leave room */
export function leaveRoom(roomId, socketId) {
  if (!rooms.has(roomId)) return;

  const users = rooms.get(roomId);
  users.delete(socketId);

  if (users.size === 0) {
    rooms.delete(roomId);
  }
}

/* get other peer */
export function getOtherPeer(roomId, socketId) {
  const users = rooms.get(roomId);
  if (!users) return null;

  for (const id of users) {
    if (id !== socketId) return id;
  }

  return null;
}

/* get room size */
export function getRoomSize(roomId) {
  if (!rooms.has(roomId)) return 0;
  return rooms.get(roomId).size;
}

/* debug helper (optional) */
export function listRooms() {
  return rooms;
}
