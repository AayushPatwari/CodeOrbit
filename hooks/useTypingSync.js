import { useEffect, useRef, useState } from "react";

export const useTypingSync = (roomId) => {
  const [isTyping, setIsTyping] = useState(false);
  const channelRef = useRef(null);
  // eslint-disable-next-line react-hooks/purity
  const userId = useRef(Math.random().toString(36).substring(7));

  useEffect(() => {
    const channel = new BroadcastChannel(`typing-${roomId}`);
    channelRef.current = channel;

    channel.onmessage = (event) => {
      if (
        event.data.type === "TYPING" &&
        event.data.userId !== userId.current
      ) {
        setIsTyping(true);

        setTimeout(() => {
          setIsTyping(false);
        }, 1000);
      }
    };

    return () => channel.close();
  }, [roomId]);

  const sendTyping = () => {
    channelRef.current?.postMessage({
      type: "TYPING",
      userId: userId.current,
    });
  };

  return { isTyping, sendTyping };
};