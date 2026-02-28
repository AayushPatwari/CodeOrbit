import { useEffect, useRef } from "react";
import { useChatStore } from "@/store/chatStore";

export const useChatSync = (roomId) => {
  const { messages, addMessage } = useChatStore();
  const isRemote = useRef(false);
  const channelRef = useRef(null);

  useEffect(() => {
    const channel = new BroadcastChannel(`chat-${roomId}`);
    channelRef.current = channel;

    channel.onmessage = (event) => {
      if (event.data.type === "NEW_MESSAGE") {
        isRemote.current = true;
        addMessage(event.data.message);
      }
    };

    return () => channel.close();
  }, [roomId, addMessage]);

  useEffect(() => {
    if (messages.length === 0) return;

    if (isRemote.current) {
      isRemote.current = false;
      return;
    }

    const lastMessage = messages[messages.length - 1];

    channelRef.current?.postMessage({
      type: "NEW_MESSAGE",
      message: lastMessage,
    });
  }, [messages]);
};