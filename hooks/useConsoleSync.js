import { useEffect, useRef } from "react";

export const useConsoleSync = (roomId, output, setOutput) => {
  const isRemote = useRef(false);
  const channelRef = useRef(null);

  useEffect(() => {
    const channel = new BroadcastChannel(`console-${roomId}`);
    channelRef.current = channel;

    channel.onmessage = (event) => {
      if (event.data.type === "CONSOLE_UPDATE") {
        isRemote.current = true;
        setOutput(event.data.output);
      }
    };

    return () => channel.close();
  }, [roomId, setOutput]);

  useEffect(() => {
    if (!output) return;

    if (isRemote.current) {
      isRemote.current = false;
      return;
    }

    channelRef.current?.postMessage({
      type: "CONSOLE_UPDATE",
      output,
    });
  }, [output]);
};