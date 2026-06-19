"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock, User } from "lucide-react";
import { login } from "@/services/authService";
import toast from "react-hot-toast";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e) {
  e.preventDefault();
  setLoading(true);

  try {
    const result = await login(username, password);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    localStorage.setItem("token", result.token);
    localStorage.setItem("user", JSON.stringify(result.user));

    toast.success("Login berhasil");

    setTimeout(() => {
      window.location.href = "/dashboard";
    }, 800);

  } catch (err) {
    toast.error("Server error");
  } finally {
    setLoading(false);
  }
}

  return (
    <div className="min-h-screen flex bg-slate-100">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 items-center justify-center relative overflow-hidden p-10">
        <div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
        <div className="relative z-10 max-w-lg">
          <h1 className="text-5xl font-bold text-white leading-tight">
            Aplikasi Support NewAPKT
          </h1>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 flex items-center justify-center p-6">

        <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-xl p-8">

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-800">
              Welcome Back
            </h2>
            <p className="text-slate-500 mt-2">
              Login untuk masuk ke Aplikasi
            </p>
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="mb-4 text-red-500 text-sm bg-red-50 p-2 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">

            {/* USERNAME */}
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-2">
                Username
              </label>

              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-2">
                Password
              </label>

              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-12 py-3 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-cyan-500 hover:bg-cyan-600 disabled:bg-cyan-300 text-white py-3 rounded-2xl font-semibold"
            >
              {loading ? "Loading..." : "Sign In"}
            </button>

          </form>

          <div className="mt-8 text-center text-sm text-slate-400">
            © 2026 Aplikasi Support NewAPKT
          </div>

        </div>

      </div>

    </div>
  );
}