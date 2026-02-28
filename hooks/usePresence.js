import { useEffect, useState } from "react";

export const usePresence = (roomId) => {
  const [userId] = useState(() =>
    Math.random().toString(36).substring(2, 8)
  );

  // Initialize with self immediately
  const [users, setUsers] = useState([userId]);

  useEffect(() => {
    if (!roomId) return;

    const channel = new BroadcastChannel(`presence-${roomId}`);

    // Notify others
    channel.postMessage({
      type: "JOIN",
      userId,
    });

    channel.onmessage = (event) => {
      const { type, userId: incomingId } = event.data;

      if (incomingId === userId) return;

      if (type === "JOIN") {
        setUsers((prev) =>
          prev.includes(incomingId)
            ? prev
            : [...prev, incomingId]
        );
      }

      if (type === "LEAVE") {
        setUsers((prev) =>
          prev.filter((id) => id !== incomingId)
        );
      }
    };

    return () => {
      channel.postMessage({
        type: "LEAVE",
        userId,
      });
      channel.close();
    };
  }, [roomId, userId]);

  return users;
};