"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

const IDLE_TIME = 10 * 60 * 1000; // 10 menit

export default function AutoLogoutProvider({ children }) {
  const router = useRouter();

  const timerRef = useRef(null);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    router.push("/login");
  };

  const resetTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      logout();
    }, IDLE_TIME);
  };

  useEffect(() => {
    const events = ["mousemove", "keydown", "click", "scroll"];

    const handleActivity = () => {
      resetTimer();
    };

    events.forEach((event) =>
      window.addEventListener(event, handleActivity)
    );

    resetTimer(); // start pertama kali

    return () => {
      events.forEach((event) =>
        window.removeEventListener(event, handleActivity)
      );

      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return children;
}