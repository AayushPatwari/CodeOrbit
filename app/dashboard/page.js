// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useRouter } from "next/navigation";
// import { useState } from "react";

// export default function Dashboard() {
//   const router = useRouter();
//   const [joinRoomId, setJoinRoomId] = useState("");

//   const createRoom = () => {
//     const roomId = Math.random().toString(36).substring(2, 8);
//     router.push(`/room/${roomId}`);
//   };

//   const joinRoom = () => {
//     if (!joinRoomId.trim()) return;
//     router.push(`/room/${joinRoomId}`);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-10">

//       {/* Header */}
//       <div className="mb-10">
//         <h1 className="text-4xl font-bold mb-2">
//           🚀 DevCollab Dashboard
//         </h1>
//         <p className="text-gray-400">
//           Create or join coding rooms and collaborate in real-time.
//         </p>
//       </div>

//       {/* Cards Container */}
//       <div className="grid md:grid-cols-2 gap-8">

//         {/* Create Room Card */}
//         <div className="bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-800 hover:scale-105 transition">
//           <h2 className="text-2xl font-semibold mb-4">
//             Create New Room
//           </h2>
//           <p className="text-gray-400 mb-6">
//             Start a fresh coding session and invite your teammates.
//           </p>
//           <button
//             onClick={createRoom}
//             className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-lg font-semibold transition"
//           >
//             ➕ Create Room
//           </button>
//         </div>

//         {/* Join Room Card */}
//         <div className="bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-800 hover:scale-105 transition">
//           <h2 className="text-2xl font-semibold mb-4">
//             Join Existing Room
//           </h2>
//           <p className="text-gray-400 mb-6">
//             Enter a Room ID shared by your friend.
//           </p>

//           <div className="flex gap-3">
//             <input
//               value={joinRoomId}
//               onChange={(e) => setJoinRoomId(e.target.value)}
//               placeholder="Enter Room ID"
//               className="flex-1 bg-gray-800 p-3 rounded-lg outline-none"
//             />
//             <button
//               onClick={joinRoom}
//               className="bg-blue-600 hover:bg-blue-700 px-6 rounded-lg transition"
//             >
//               Join
//             </button>
//           </div>
//         </div>

//       </div>

//       {/* Stats Section */}
//       <div className="grid md:grid-cols-3 gap-6 mt-14">

//         <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 text-center">
//           <h3 className="text-3xl font-bold text-green-500">12</h3>
//           <p className="text-gray-400">Rooms Created</p>
//         </div>

//         <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 text-center">
//           <h3 className="text-3xl font-bold text-blue-500">5</h3>
//           <p className="text-gray-400">Active Sessions</p>
//         </div>

//         <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 text-center">
//           <h3 className="text-3xl font-bold text-purple-500">28</h3>
//           <p className="text-gray-400">Messages Sent</p>
//         </div>

//       </div>

//     </div>
//   );
// }





/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useAuthStore } from "@/store/authStore";

export default function Dashboard() {
  const router = useRouter();
  const [joinRoomId, setJoinRoomId] = useState("");

  const { user, logout, hasHydrated } = useAuthStore();

  /* 🔐 Protect Route After Hydration */
  useEffect(() => {
    if (hasHydrated && !user) {
      router.push("/");
    }
  }, [hasHydrated, user, router]);

  if (!hasHydrated) return null;

  const createRoom = () => {
    const roomId = Math.random().toString(36).substring(2, 8);
    router.push(`/room/${roomId}`);
  };

  const joinRoom = () => {
    if (!joinRoomId.trim()) return;
    router.push(`/room/${joinRoomId}`);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden text-white">

      {/* ================= BACKGROUND ================= */}

      {/* Base Black */}
      <div className="absolute inset-0 bg-black" />

      {/* Purple Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(168,85,247,0.35),transparent_50%)]" />

      {/* Blue Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.35),transparent_50%)]" />

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 p-10">

        {/* USER INFO */}
        <div className="absolute top-8 right-10 flex items-center gap-4">

          <div className="text-sm text-gray-400">
            Welcome,{" "}
            <span className="text-white font-medium">
              {user?.username}
            </span>
          </div>

          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center font-semibold shadow-lg">
            {user?.username?.charAt(0).toUpperCase()}
          </div>

          <button
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="text-xs bg-red-600 hover:bg-red-700 px-3 py-1 rounded-md transition cursor-pointer"
          >
            Logout
          </button>
        </div>

        {/* HEADER */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">
            🚀 CodeOrbit Dashboard
          </h1>
          <p className="text-gray-400">
            Create or join coding rooms and collaborate in real-time.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Create Room */}
          <div className="bg-black/40 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-xl">
            <h2 className="text-2xl font-semibold mb-4">
              Create New Room
            </h2>
            <p className="text-gray-400 mb-6">
              Start a fresh coding session and invite your teammates.
            </p>
            <button
              onClick={createRoom}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90 py-3 rounded-lg font-semibold transition cursor-pointer"
            >
              ➕ Create Room
            </button>
          </div>

          {/* Join Room */}
          <div className="bg-black/40 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-xl">
            <h2 className="text-2xl font-semibold mb-4">
              Join Existing Room
            </h2>
            <p className="text-gray-400 mb-6">
              Enter a Room ID shared by your friend.
            </p>

            <div className="flex gap-3">
              <input
                value={joinRoomId}
                onChange={(e) => setJoinRoomId(e.target.value)}
                placeholder="Enter Room ID"
                className="flex-1 bg-black/50 border border-white/10 p-3 rounded-lg outline-none focus:border-purple-500 transition"
              />
              <button
                onClick={joinRoom}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90 px-6 rounded-lg transition cursor-pointer"
              >
                Join
              </button>
            </div>
          </div>

        </div>

        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">

          <div className="bg-black/40 backdrop-blur-xl p-6 rounded-xl border border-white/10 text-center">
            <h3 className="text-3xl font-bold text-purple-400">12</h3>
            <p className="text-gray-400">Rooms Created</p>
          </div>

          <div className="bg-black/40 backdrop-blur-xl p-6 rounded-xl border border-white/10 text-center">
            <h3 className="text-3xl font-bold text-blue-400">5</h3>
            <p className="text-gray-400">Active Sessions</p>
          </div>

          <div className="bg-black/40 backdrop-blur-xl p-6 rounded-xl border border-white/10 text-center">
            <h3 className="text-3xl font-bold text-indigo-400">28</h3>
            <p className="text-gray-400">Messages Sent</p>
          </div>

        </div>

      </div>
    </div>
  );
}