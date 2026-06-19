"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

import admin from "@/public/images/admin.jpg";
import { LogOut, KeyRound } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import API_URL from "@/utils/api";

const Header = () => {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [openResetModal, setOpenResetModal] = useState(false);

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  const dropdownRef = useRef(null);

  // USER
  useEffect(() => {
    const userStorage = localStorage.getItem("user");
    if (userStorage) setUser(JSON.parse(userStorage));
  }, []);

  // CLOCK
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();

      const timeFormatter = new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

      const dateFormatter = new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Jakarta",
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "2-digit",
      });

      setTime(timeFormatter.format(now));
      setDate(dateFormatter.format(now));
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  // CLOSE DROPDOWN OUTSIDE CLICK
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpenDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  }

  // 🔥 RESET PASSWORD FIXED (CONNECT BACKEND)
  async function handleResetPassword() {
    if (!oldPassword || !newPassword || !confirmPassword) {
      toast.error("Semua field wajib diisi!");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Konfirmasi password tidak sama!");
      return;
    }

    try {
      const userData = JSON.parse(localStorage.getItem("user"));

      const res = await fetch(
        `${API_URL}/user-login/reset-password/${userData.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            password: newPassword,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok || !data.success) {
        toast.error(data.message || "Gagal reset password");
        return;
      }

      toast.success("Password berhasil direset");

      setOpenResetModal(false);
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");

    } catch (error) {
      console.log(error);
      toast.error("Server error");
    }
  }

  return (
    <>
      {/* HEADER */}
      <header
  className="
    h-16
    sticky
    top-0
    z-10
    bg-gradient-to-r
    from-slate-800
    to-slate-700
    border-b
    border-slate-700
    px-6
    flex
    items-center
    justify-between
    shadow-sm
  "
>
        <h1 className="text-white text-sm sm:text-lg font-semibold">
          {date} • {time} WIB
        </h1>

        {/* USER */}
        <div className="relative" ref={dropdownRef}>
          <div
            onClick={() => setOpenDropdown(!openDropdown)}
            className="flex items-center gap-3 cursor-pointer hover:bg-white/10 px-3 py-2 rounded-lg transition"
          >
            <Image
              src={admin}
              alt="admin"
              width={38}
              height={38}
              className="rounded-full border border-white"
            />

            <div className="hidden sm:flex flex-col text-gray-100">
              <span className="font-medium leading-none">
                {user?.username || "Guest"}
              </span>
              <span className="text-xs text-gray-200">
                {user?.role || "-"}
              </span>
            </div>
          </div>

          {/* DROPDOWN */}
          {openDropdown && (
            <div className="absolute right-0 mt-3 w-52 bg-white rounded-lg shadow-xl py-2 z-40">
              <div
                onClick={() => {
                  setOpenResetModal(true);
                  setOpenDropdown(false);
                }}
                className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-gray-100 cursor-pointer"
              >
                <KeyRound size={16} />
                Reset Password
              </div>

              <div
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-gray-100 text-red-600 cursor-pointer"
              >
                <LogOut size={16} />
                Logout
              </div>
            </div>
          )}
        </div>
      </header>

      {/* MODAL RESET PASSWORD */}
      {openResetModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-96 rounded-xl shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-5">
              Reset Password
            </h2>

            <input
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              placeholder="Password Lama"
              className="w-full mb-3 border rounded-lg px-3 py-2 text-sm"
            />

            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Password Baru"
              className="w-full mb-3 border rounded-lg px-3 py-2 text-sm"
            />

            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Konfirmasi Password"
              className="w-full mb-5 border rounded-lg px-3 py-2 text-sm"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setOpenResetModal(false)}
                className="px-4 py-2 border rounded-lg text-sm"
              >
                Cancel
              </button>

              <button
                onClick={handleResetPassword}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;