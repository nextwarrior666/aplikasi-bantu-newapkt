"use client";

import { useEffect, useState } from "react";

import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";
import AutoLogoutProvider from "@/components/AutoLogoutProvider";

export default function DashboardLayout({
  children,
}) {
  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const token =
      localStorage.getItem(
        "token"
      );

    if (!token) {
      window.location.href =
        "/login";
      return;
    }

    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div
        className="
          h-screen
          flex
          items-center
          justify-center
          bg-slate-100
        "
      >
        <div
          className="
            w-12
            h-12
            border-4
            border-cyan-500
            border-t-transparent
            rounded-full
            animate-spin
          "
        />
      </div>
    );
  }

  return (
    <AutoLogoutProvider>

      <div
        className="
          h-screen
          flex
          bg-slate-100
        "
      >

        {/* SIDEBAR */}
        <div
          className="
            shrink-0
            relative
            z-[999]
          "
        >
          <Sidebar />
        </div>

        {/* MAIN CONTENT */}
        <div
          className="
            flex
            flex-col
            flex-1
            min-w-0
          "
        >

          {/* HEADER */}
          <Header />

          {/* CONTENT */}
          <main
            className="
    flex-1
    overflow-y-auto
    overflow-x-visible
    p-5
  "
          >
            {children}
          </main>

          {/* FOOTER */}
          <Footer />

        </div>

      </div>

    </AutoLogoutProvider>
  );
}