"use client";

import { useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const setAuth = useAuthStore((s) => s.setAuth);
  const router = useRouter();

  const handleLogin = () => {
    if (!username.trim() || !password.trim()) return;

    const fakeToken = "123456";
    setAuth({ username }, fakeToken);
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex bg-black text-white relative overflow-hidden">

      {/* Soft Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600/20 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/20 blur-3xl rounded-full" />

      {/* ================= LEFT SIDE ================= */}
      <div className="hidden lg:flex w-1/2 items-center justify-center p-16 relative">
        <div className="max-w-md">
          <h2 className="text-4xl font-semibold mb-6 leading-tight">
            AI-Powered. <br /> Real-Time Collaborative. <br /> Coding Platform.
          </h2>

          <p className="text-neutral-400 text-sm leading-relaxed mb-8">
            {/* DevCollab helps developers work together in real-time.
            Share ideas, fix bugs, and build amazing products. */}
            Unifying coding, collaboration, execution, and AI assistance into one intelligent development workspace.
          </p>

          <div className="border border-white/10 rounded-xl p-6 bg-white/5 backdrop-blur-sm">
            <p className="text-sm text-neutral-300">
              “Not just generic “AI workspace.”
            </p>
            <span className="block mt-4 text-xs text-neutral-500">
              — Team Jagannath
            </span>
          </div>
        </div>
      </div>

      {/* ================= RIGHT SIDE ================= */}
      <div className="flex w-full lg:w-1/2 items-center justify-center px-6 relative z-10">
        <div className="w-full max-w-sm bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-2xl">

          {/* Logo */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold">CodeOrbit</h1>
            <p className="text-sm text-neutral-400 mt-2">
              Login to your account
            </p>
          </div>

          {/* Form */}
          <div className="space-y-5">

            <div>
              <label className="block text-sm text-neutral-400 mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="yourname"
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-purple-500 transition"
              />
            </div>

            <div>
              <label className="block text-sm text-neutral-400 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-purple-500 transition"
              />
            </div>

            <div className="flex items-center justify-between text-sm text-neutral-400">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-purple-500" />
                Remember me
              </label>

              <button className="hover:text-white transition cursor-pointer">
                Forgot Password?
              </button>
            </div>

            <button
              onClick={handleLogin}
              className="w-full bg-purple-600 hover:bg-purple-700 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer"
            >
              Login
            </button>

          </div>

          <p className="text-xs text-neutral-500 mt-8 text-center">
            Not registered?{" "}
            <span className="text-white cursor-pointer hover:underline">
              Create account
            </span>
          </p>

        </div>
      </div>

    </div>
  );
}