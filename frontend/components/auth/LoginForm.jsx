"use client";

import { useState } from "react";
import { login } from "@/services/authService";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: any) {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await login(username, password);

      if (!result.success) {
        alert(result.message);
        return;
      }

      // =========================
      // 🔥 FILE: LOGIN FIX FINAL
      // =========================
      const user = result.user;

      console.log("USER FROM BACKEND:", user);

      const userId =
        user?.userid ||
        user?.userId ||
        user?.id;

      if (!userId) {
        alert("User ID tidak ditemukan dari backend");
        return;
      }

      // SIMPAN SEMUA
      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("userid", String(userId));

      console.log("SAVED USERID:", userId);

      alert("Login berhasil");

      window.location.href = "/dashboard";

    } catch (error) {
      console.error(error);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleLogin} className="space-y-4">
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="w-full border p-2 rounded"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full border p-2 rounded"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-500 text-white p-2 rounded"
      >
        {loading ? "Loading..." : "Login"}
      </button>
    </form>
  );
}