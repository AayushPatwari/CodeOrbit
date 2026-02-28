"use client";

import { usePresence } from "@/hooks/usePresence";
import { useTypingSync } from "@/hooks/useTypingSync";
import { useConsoleSync } from "@/hooks/useConsoleSync";
import { useChatSync } from "@/hooks/useChatSync";
import { useCodeSync } from "@/hooks/useCodeSync";
import { requestAI } from "@/services/ai.service";
import { useParams } from "next/navigation";
import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import { useChatStore } from "@/store/chatStore";
import { useEditorStore } from "@/store/editorStore";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
});

export default function RoomPage() {
  const params = useParams();
  const roomId = params?.roomId;

  const { messages, addMessage } = useChatStore();
  const { code, setCode, language, setLanguage } = useEditorStore();

  useCodeSync(roomId);
  useChatSync(roomId);

  const users = usePresence(roomId);
  const { isTyping, sendTyping } = useTypingSync(roomId);

  const [input, setInput] = useState("");
  const [aiInput, setAiInput] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [pendingFix, setPendingFix] = useState("");
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [lastError, setLastError] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLastError("");
  }, [language]);

  useConsoleSync(roomId, output, setOutput);

  if (!roomId) return null;

  const sendMessage = () => {
    if (!input.trim()) return;

    addMessage({
      text: input,
      username: "You",
      time: new Date().toLocaleTimeString(),
    });

    setInput("");
  };

  const askAI = async () => {
    if (!aiInput.trim()) return;

    setLoading(true);
    setAiResponse("");
    setPendingFix("");

    try {
      const res = await requestAI({
        query: aiInput,
        code,
        language,
      });

      setAiResponse(res.answer);

      if (res.fixedCode) {
        setPendingFix(res.fixedCode);
      }

      setAiInput("");
    } catch {
      setAiResponse("⚠ Something went wrong.");
    }

    setLoading(false);
  };

  // const runCode = () => {
  //   if (lastError) return;
  //   setOutput("Running code...\n\nExecution successful!");
  // };

  const runCode = () => {
  if (lastError) return;

  let logs = [];
  const originalLog = console.log;

  try {
    console.log = (...args) => {
      logs.push(args.map(String).join(" "));
    };

    /* ================= JAVASCRIPT ================= */
    if (language === "javascript") {
      if (code.includes("print(")) {
        throw new Error("Invalid JavaScript syntax: print() is not defined");
      }

      new Function(code)();
    }

    /* ================= TYPESCRIPT ================= */
    else if (language === "typescript") {
      // Remove basic TS syntax
      const cleanedCode = code
        .replace(/:\s*\w+/g, "") // remove :type
        .replace(/interface\s+\w+\s+{[^}]+}/g, "") // remove interfaces
        .replace(/<\w+>/g, ""); // remove generics

      if (cleanedCode.includes("print(")) {
        throw new Error("Invalid TypeScript syntax: print() is not defined");
      }

      new Function(cleanedCode)();
    }

    /* ================= PYTHON ================= */
    else if (language === "python") {
      if (code.includes("console.log")) {
        throw new Error("Invalid Python syntax: console.log is not defined");
      }

      const printMatches = [...code.matchAll(/print\((.*?)\)/g)];

      if (printMatches.length === 0) {
        logs.push("Execution successful.");
      } else {
        printMatches.forEach(match => {
          let value = match[1].trim();
          value = value.replace(/^["']|["']$/g, "");
          logs.push(value);
        });
      }
    }

    else {
      logs.push("Execution successful.");
    }

    setOutput(logs.length ? logs.join("\n") : "Execution successful.");
  } catch (err) {
    setOutput("Runtime Error:\n" + err.message);
  } finally {
    console.log = originalLog;
  }
};

//   const runCode = async () => {

//   // ================= BASIC PYTHON VALIDATION =================
//   if (language === "python") {

//     if (code.includes("console.log")) {
//       setOutput("❌ Invalid Python syntax: 'console.log' is JavaScript, not Python.");
//       return;
//     }

//     if (code.includes("{") || code.includes("}")) {
//       setOutput("❌ Python does not use curly braces {}.");
//       return;
//     }
//   }

//   // ================= BASIC JS VALIDATION =================
//   if (language === "javascript") {
//     if (code.includes("print(")) {
//       setOutput("❌ Invalid JavaScript syntax: 'print()' is Python, not JavaScript.");
//       return;
//     }
//   }

//   // ================= CALL PISTON EXECUTION =================
//   setOutput("Running code...");

//   try {
//     const response = await fetch(
//       "https://emkc.org/api/v2/piston/execute",
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           language: language,
//           version: "*",
//           files: [
//             {
//               name: language === "java" ? "Main.java" : "main",
//               content: code,
//             },
//           ],
//         }),
//       }
//     );

//     const data = await response.json();

//     if (data.run.stderr) {
//       setOutput("❌ Error:\n" + data.run.stderr);
//     } else {
//       setOutput(data.run.stdout || "Execution successful.");
//     }

//   } catch (error) {
//     setOutput("Execution failed:\n" + error.message);
//   }
// };

  return (
    <div className="h-screen flex bg-gradient-to-br from-[#0f172a] to-[#020617] text-white">
      {/* LEFT PANEL */}
      <div className="w-2/3 border-r border-gray-800 flex flex-col">
        {/* HEADER */}
        <div className="px-6 py-3 bg-[#111827] border-b border-gray-800 flex justify-between items-center">
          <h1 className="text-sm text-gray-400">
            Room ID: <span className="text-white">{roomId}</span>
          </h1>

          <div className="flex items-center gap-4">
            <span className="text-xs text-green-400">
              ● {users.length} online
            </span>

            <button
              onClick={() => navigator.clipboard.writeText(roomId)}
              className="text-xs bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded transition cursor-pointer"
            >
              Copy ID
            </button>
          </div>
        </div>

        {/* LANGUAGE SELECT */}
        <div className="flex items-center gap-3 px-4 py-2 bg-gray-800 border-b border-gray-700">
          <span className="text-sm text-gray-300">Language:</span>

          <select
            value={language || "javascript"}
            onChange={(e) => {
              setLanguage(e.target.value);
              setLastError("");
            }}
            className="bg-gray-700 text-white px-3 py-1 rounded text-sm"
          >
            <option value="javascript">JavaScript</option>
            <option value="typescript">TypeScript</option>
            <option value="python">Python</option>
          </select>
        </div>

        {/* EDITOR */}
        <div className="flex-1">
          <MonacoEditor
            height="100%"
            theme="vs-dark"
            language={language || "javascript"}
            value={code}
            onChange={(value) => setCode(value || "")}
            onValidate={(markers) => {
              setLastError(markers.length > 0 ? markers[0].message : "");
            }}
            options={{
              fontSize: 14,
              minimap: { enabled: false },
            }}
          />
        </div>

        {/* CONSOLE */}
        <div className="h-48 bg-black border-t border-gray-800 flex flex-col">
          <div className="flex justify-between px-4 py-2 bg-[#111827] border-b border-gray-800">
            <span className="text-sm text-gray-400">Console</span>
            <button
              onClick={() => {
                setOutput("");
                setLastError("");
              }}
              className="text-xs text-gray-500 hover:text-white cursor-pointer"
            >
              Clear
            </button>
          </div>

          <div className="flex-1 p-4 text-sm font-mono whitespace-pre-wrap">
            {lastError ? (
              <span className="text-red-400">❌ {lastError}</span>
            ) : (
              <span className="text-green-400">
                {output || "Console output will appear here..."}
              </span>
            )}
          </div>
        </div>

        {/* RUN BUTTON */}
        <div className="px-6 py-3 bg-[#111827] border-t border-gray-800 flex justify-end">
          <button
            onClick={runCode}
            disabled={!!lastError}
            className={`px-6 py-2 rounded-lg transition cursor-pointer ${
              lastError
                ? "bg-red-600 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            ▶ Run Code
          </button>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-1/3 flex flex-col bg-[#0f172a]">
        {/* CHAT */}
        <div className="flex-1 flex flex-col border-b border-gray-800">
          <div className="px-6 py-3 border-b border-gray-800">
            <h2 className="font-semibold">💬 Chat</h2>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && (
              <p className="text-gray-500 text-sm">No messages yet...</p>
            )}

            {messages.map((msg, index) => (
              <div key={index} className="bg-[#1e293b] p-3 rounded-lg">
                <p className="text-xs text-gray-400 mb-1">
                  {msg.username} • {msg.time}
                </p>
                <p className="text-sm">{msg.text}</p>
              </div>
            ))}
          </div>

          {isTyping && (
            <p className="px-6 pb-2 text-xs text-gray-400 italic animate-pulse">
              Someone is typing...
            </p>
          )}

          <div className="p-4 flex gap-2">
            <input
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                sendTyping();
              }}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type message..."
              className="flex-1 bg-[#1e293b] p-2 rounded outline-none text-sm"
            />
            <button
              onClick={sendMessage}
              className="bg-blue-600 hover:bg-blue-700 px-4 rounded transition text-sm cursor-pointer"
            >
              Send
            </button>
          </div>
        </div>

        {/* AI ASSISTANT */}
        <div className="flex-1 flex flex-col">
          <div className="px-6 py-3 border-b border-gray-800">
            <h2 className="font-semibold">🤖 AI Assistant</h2>
          </div>

          <div className="flex-1 overflow-y-auto p-4 text-sm space-y-3">
            {loading && (
              <p className="text-purple-400 animate-pulse">
                🤖 AI is thinking...
              </p>
            )}

            {aiResponse && (
              <div className="space-y-3">
                <pre className="whitespace-pre-wrap text-gray-300 bg-[#1e293b] p-3 rounded-lg">
                  {aiResponse}
                </pre>

                {pendingFix && (
                  <button
                    onClick={() => {
                      setCode(pendingFix);
                      setPendingFix("");
                    }}
                    className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded text-xs cursor-pointer"
                  >
                    ✅ Apply AI Suggestion
                  </button>
                )}
              </div>
            )}
          </div>

          {lastError && (
            <div className="px-4 pb-2">
              <button
                onClick={() => setAiInput("Explain this error: " + lastError)}
                className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-xs cursor-pointer"
              >
                ❌ Explain This Error
              </button>
            </div>
          )}

          <div className="px-4 pb-2">
            <button
              onClick={() =>
                setAiInput("Summarize this room discussion and current code")
              }
              className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-xs cursor-pointer"
            >
              📋 Summarize Room
            </button>
          </div>

          <div className="p-4 flex gap-2">
            <input
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && askAI()}
              placeholder="Ask AI about this code..."
              className="flex-1 bg-[#1e293b] p-2 rounded outline-none text-sm"
            />
            <button
              onClick={askAI}
              className="bg-purple-600 hover:bg-purple-700 px-4 rounded transition text-sm cursor-pointer"
            >
              Ask
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

