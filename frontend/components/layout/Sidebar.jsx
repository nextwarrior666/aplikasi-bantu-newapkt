"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Menu,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

import { menus } from "@/config/menu";

import Image from "next/image";
import logo from "@/public/images/Logo_PLN.png";

const Sidebar = () => {
  const pathname = usePathname();

  const [isSidebarOpen, setIsSidebarOpen] =
    useState(true);

  const [user, setUser] =
    useState(null);

  const [openMenu, setOpenMenu] =
    useState(null);

  const [openFlyout, setOpenFlyout] =
    useState(null);

  // ==========================
  // GET USER
  // ==========================
  useEffect(() => {
    const userStorage =
      localStorage.getItem("user");

    if (userStorage) {
      setUser(
        JSON.parse(userStorage)
      );
    }
  }, []);

  // ==========================
  // AUTO OPEN ACTIVE MENU
  // ==========================
  useEffect(() => {
    const activeParent =
      menus.find((menu) =>
        menu.children?.some(
          (child) =>
            child.href === pathname
        )
      );

    if (activeParent) {
      setOpenMenu(
        activeParent.name
      );
    }
  }, [pathname]);

  // ==========================
  // AUTO CLOSE FLYOUT
  // ==========================
  useEffect(() => {
    setOpenFlyout(null);
  }, [pathname]);

  // ==========================
  // FILTER ROLE
  // ==========================
  const role =
    user?.role || "";

  const sidebarItems =
    menus.filter((menu) => {

      if (!menu.roles)
        return true;

      return menu.roles.includes(
        role
      );
    });

  return (
    <aside
      className={`
    relative
    z-[99999]

    h-screen
    bg-slate-900
    border-r border-slate-800
    shadow-xl

    flex flex-col

    transition-all
    duration-300

    shrink-0

    ${isSidebarOpen
          ? "w-64"
          : "w-20"
        }
  `}
    >
      {/* HEADER */}
      <div
        className="
          h-16
          flex
          items-center
          justify-between
          px-4
          border-b
          border-slate-800
        "
      >
        {isSidebarOpen && (
          <Image
            src={logo}
            alt="Logo PLN"
            width={120}
            height={40}
            className="w-24 h-auto"
          />
        )}

        <button
          onClick={() => {

            setOpenMenu(null);
            setOpenFlyout(null);

            setIsSidebarOpen(
              !isSidebarOpen
            );

          }}
          className="
            p-2
            text-white
            hover:bg-slate-800
            rounded-lg
          "
        >
          <Menu size={20} />
        </button>
      </div>

      {/* MENU */}
      <nav className="flex-1 overflow-visible p-2 space-y-1">

        {sidebarItems.map((item) => {

          const Icon =
            item.icon;

          const hasChildren =
            item.children &&
            item.children.length > 0;

          const isParentActive =
            item.children?.some(
              (child) =>
                child.href === pathname
            );

          return (

            <div
              key={item.name}
              className="relative"
            >

              {/* ================================= */}
              {/* MENU PARENT */}
              {/* ================================= */}

              {hasChildren ? (

                <>
                  <button
                    type="button"
                    onClick={() => {

                      if (
                        isSidebarOpen
                      ) {

                        setOpenMenu(
                          openMenu === item.name
                            ? null
                            : item.name
                        );

                      } else {

                        setOpenFlyout(
                          openFlyout === item.name
                            ? null
                            : item.name
                        );

                      }

                    }}
                    className={`
                      w-full
                      flex
                      items-center
                      justify-between
                      px-3 py-3
                      rounded-xl
                      transition

                      ${isParentActive
                        ? "bg-slate-800 text-white"
                        : "text-slate-300 hover:bg-slate-800"
                      }
                    `}
                  >

                    <div className="flex items-center gap-3">

                      <Icon size={20} />

                      {isSidebarOpen && (
                        <span className="text-sm font-medium">
                          {item.name}
                        </span>
                      )}

                    </div>

                    {isSidebarOpen && (

                      openMenu === item.name ? (

                        <ChevronDown size={16} />

                      ) : (

                        <ChevronRight size={16} />

                      )

                    )}

                  </button>

                  {/* ================================= */}
                  {/* SUBMENU EXPAND */}
                  {/* ================================= */}

                  {isSidebarOpen &&
                    openMenu === item.name && (

                      <div className="ml-6 mt-1 space-y-1">

                        {item.children.map(
                          (child) => {

                            const ChildIcon =
                              child.icon;

                            return (

                              <Link
                                key={child.name}
                                href={child.href}
                                onClick={() => {
                                  setOpenFlyout(null);
                                }}
                                className={`
                                flex
                                items-center
                                gap-2
                                px-3 py-2
                                rounded-lg
                                text-sm
                                transition

                                ${pathname === child.href
                                    ? "bg-cyan-600 text-white"
                                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                  }
                              `}
                              >
                                <ChildIcon size={16} />

                                <span>
                                  {child.name}
                                </span>

                              </Link>

                            );
                          }
                        )}

                      </div>

                    )}

                  {/* ================================= */}
                  {/* SUBMENU FLYOUT */}
                  {/* ================================= */}

                  {!isSidebarOpen &&
                    openFlyout === item.name && (

                      <div
                        className="
                        absolute
                        left-full
                        top-0
                        ml-2

                        w-64

                        bg-slate-800
                        border
                        border-slate-700

                        rounded-xl
                        shadow-2xl

                        overflow-hidden

                        z-[99999]
                      "
                      >

                        <div
                          className="
                          px-4
                          py-3

                          text-white
                          font-semibold

                          border-b
                          border-slate-700
                        "
                        >
                          {item.name}
                        </div>

                        {item.children.map((child) => {

                          const ChildIcon =
                            child.icon;

                          return (

                            <Link
                              key={child.name}
                              href={child.href}
                              onClick={() => {
                                setOpenFlyout(null);
                              }}
                            >
                              <div
                                className={`
          flex
          items-center
          gap-3

          px-4
          py-3

          text-sm

          transition

          ${pathname === child.href
                                    ? "bg-cyan-600 text-white"
                                    : "text-slate-300 hover:bg-slate-700"
                                  }
        `}
                              >
                                <ChildIcon size={16} />

                                <span>
                                  {child.name}
                                </span>

                              </div>
                            </Link>

                          );
                        })}

                      </div>

                    )}

                </>

              ) : (

                <Link href={item.href}>

                  <div
                    className={`
                      flex
                      items-center
                      gap-3

                      px-3 py-3

                      rounded-xl
                      transition

                      ${pathname === item.href
                        ? "bg-cyan-600 text-white"
                        : "text-slate-300 hover:bg-slate-800"
                      }
                    `}
                  >

                    <Icon size={20} />

                    {isSidebarOpen && (
                      <span className="text-sm font-medium">
                        {item.name}
                      </span>
                    )}

                  </div>

                </Link>

              )}

            </div>

          );
        })}

      </nav>

    </aside>
  );
};

export default Sidebar;