import { useEffect, useRef } from "react";
import { useEditorStore } from "@/store/editorStore";

export const useCodeSync = (roomId) => {
  const { code, setCode } = useEditorStore();
  const isRemoteUpdate = useRef(false);
  const channelRef = useRef(null);

  useEffect(() => {
    const channel = new BroadcastChannel(`room-${roomId}`);
    channelRef.current = channel;

    channel.onmessage = (event) => {
      if (event.data.type === "CODE_UPDATE") {
        isRemoteUpdate.current = true;
        setCode(event.data.code);
      }
    };

    return () => channel.close();
  }, [roomId, setCode]);

  useEffect(() => {
    if (isRemoteUpdate.current) {
      isRemoteUpdate.current = false;
      return;
    }

    const timeout = setTimeout(() => {
      channelRef.current?.postMessage({
        type: "CODE_UPDATE",
        code,
      });
    }, 300);

    return () => clearTimeout(timeout);
  }, [code]);
};