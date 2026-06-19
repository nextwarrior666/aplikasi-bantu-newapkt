export const metadata = {
  title: "Dashboard",
};

import {
  LayoutDashboard,
  FileSearch,
  Database,
  Users,
  Activity,
} from "lucide-react";

export default function DashboardView() {
  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center gap-3">
          <LayoutDashboard
            size={32}
            className="text-slate-700"
          />

          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Dashboard
            </h1>

            <p className="text-slate-500 mt-1">
              Monitoring dan Manajemen Aplikasi Bantu
            </p>
          </div>
        </div>
      </div>

      {/* SUMMARY CARD */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-slate-500 text-sm">
                Total Gangguan
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                0
              </h2>
            </div>

            <Database
              size={40}
              className="text-blue-500"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-slate-500 text-sm">
                Cleansing Hari Ini
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                0
              </h2>
            </div>

            <FileSearch
              size={40}
              className="text-green-500"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-slate-500 text-sm">
                Total User
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                0
              </h2>
            </div>

            <Users
              size={40}
              className="text-orange-500"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-slate-500 text-sm">
                Aktivitas Hari Ini
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                0
              </h2>
            </div>

            <Activity
              size={40}
              className="text-purple-500"
            />
          </div>
        </div>

      </div>

      {/* CONTENT */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* AKTIVITAS */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">

          <div className="px-6 py-4 border-b border-slate-200">
            <h2 className="font-semibold text-slate-700">
              Aktivitas Terbaru
            </h2>
          </div>

          <div className="p-6">

            <div className="text-slate-500 text-center py-10">
              Belum ada aktivitas
            </div>

          </div>

        </div>

        {/* INFORMASI */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">

          <div className="px-6 py-4 border-b border-slate-200">
            <h2 className="font-semibold text-slate-700">
              Informasi Sistem
            </h2>
          </div>

          <div className="p-6 space-y-4">

            <div className="flex justify-between">
              <span className="text-slate-500">
                Versi Aplikasi
              </span>

              <span className="font-medium text-slate-700">
                v1.0.0
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">
                Database
              </span>

              <span className="font-medium text-green-600">
                Connected
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">
                Environment
              </span>

              <span className="font-medium text-slate-700">
                Production
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}