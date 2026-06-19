import {
  LayoutDashboard,
  Users,
  Settings,
  Info,
  FolderKanban,
  FileCheck,
  Database,
  Network,
  Globe,
  Share2,
  Zap,
  UserCheck,
  TriangleAlert,
  ShieldCheck,
  Activity,
  FileSearch,
  Ticket,
  History,
  ClipboardList,
  BarChart3,
  BadgeCheck,
  CircleCheckBig,
} from "lucide-react";

export const menus = [

  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },

  {
    name: "Koreksi & Cleansing",
    icon: FolderKanban,

    children: [
      {
        name: "Cleansing Rating Negatif",
        href: "/cleansingnegatif",
        icon: FileCheck,
      },

      {
        name: "Update Nyala J/P SCADA",
        href: "/koreksi/updatenyalascada",
        icon: Zap,
      },

       {
        name: "Update Nyala J/P Manual",
        href: "/koreksi/updatenyalamanual",
        icon: Zap,
      },

    ],
  },

  {
    name: "Master Jaringan",
    icon: Network,

    children: [
      {
        name: "Status Nyala",
        href: "/jaringan/data",
        icon: Globe,
      },

      {
        name: "Update jaringan",
        href: "/jaringan/topologi",
        icon: Share2,
      },
    ],
  },

  {
    name: "User Profile Manager",
    href: "/appuser",
    icon: Users,
  },

  {
    name: "User Login",
    href: "/userlogin",
    icon: UserCheck,
    roles: ["admin"],
  },

    {
    name: "Query Process",
    icon: TriangleAlert,
    roles: ["admin"],

    children: [
      {
        name: "Query Executor",
        href: "/query-executor",
        icon: Database,
        roles: ["admin"],
      },

       {
        name: "Query History",
        href: "/query-history",
        icon: Database,
        roles: ["admin"],
      },

    ],


  },

  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },

  {
    name: "Info",
    href: "/info",
    icon: Info,
  },

];