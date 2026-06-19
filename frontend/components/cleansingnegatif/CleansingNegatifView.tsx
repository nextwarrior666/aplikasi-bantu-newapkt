"use client";

import { Search, Database } from "lucide-react";
import { useCleansingNegatif } from "@/hooks/useCleansingNegatif";

export default function CleansingNegatifView() {
  const {
    no,
    setNo,
    data,
    setData,
    selected,
    setSelected,   
    search,
    toggleSelect,
    cleansing,
    loading,
    noTiket,
    setNoTiket,
  } = useCleansingNegatif();

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h1 className="text-3xl font-bold text-slate-800">
          Cleansing Rating Negatif
        </h1>
        <p className="text-slate-500 mt-1">
          Manajemen Perbaikan Data Rating Gangguan
        </p>
      </div>

      {/* SEARCH */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

        <div className="flex items-center gap-2 mb-4">
          <Search size={18} />
          <h2 className="font-semibold text-slate-700">
            Pencarian No Laporan
          </h2>
        </div>

        <div className="flex items-center gap-3">

          <input
            type="text"
            value={no}
            onChange={(e) => setNo(e.target.value)}
            placeholder="No Laporan..."
            className="w-[450px] border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-500"
          />

          <button
            onClick={search}
            disabled={loading}
            className="h-[50px] bg-slate-700 hover:bg-slate-800 disabled:bg-slate-400 text-white px-8 rounded-xl font-medium transition"
          >
            {loading ? "Loading..." : "Cari"}
          </button>

        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

        <div className="px-6 py-4 border-b border-slate-200 flex items-center gap-2">
          <Database size={18} />
          <h2 className="font-semibold text-slate-700">
            Data Cleansing Rating
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">

            <thead className="bg-slate-700 text-white">
              <tr>
                <th className="px-4 py-3 text-center w-20">Select</th>
                <th className="px-4 py-3 text-center">No Laporan</th>
                <th className="px-4 py-3 text-center">Nama Pelapor</th>
                <th className="px-4 py-3 text-center">Status</th>
                <th className="px-4 py-3 text-center">Rating</th>
              </tr>
            </thead>

            <tbody>

              {data.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-10 text-slate-500">
                    Belum ada data.
                    <br />
                    Silakan cari No Laporan terlebih dahulu.
                  </td>
                </tr>
              ) : (
                data.map((item, index) => (
                  <tr
                    key={item.no_laporan ?? index}
                    className="border-t border-slate-200 hover:bg-slate-50 transition"
                  >

                    <td className="text-center py-3">
                      <input
                        type="checkbox"
                        checked={selected.some(
                          (x) => x.no_laporan === item.no_laporan
                        )}
                        onChange={() => toggleSelect(item)}
                        className="w-4 h-4"
                      />
                    </td>

                    <td className="text-center py-3 font-medium text-slate-700">
                      {item.no_laporan}
                    </td>

                    <td className="text-center py-3">
                      {item.nama_pelapor}
                    </td>

                    <td className="text-center py-3">
                      <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm">
                        {item.status_akhir}
                      </span>
                    </td>

                    <td className="text-center py-3">
                      <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
                        {item.rating ?? "NULL"}
                      </span>
                    </td>

                  </tr>
                ))
              )}

            </tbody>

          </table>
        </div>
      </div>

      {/* ACTION */}
      {selected.length > 0 && (
        <div className="space-y-3">

          {/* INPUT NO TIKET */}
          <div className="flex justify-end">
            <input
              type="text"
              value={noTiket}
              onChange={(e) => setNoTiket(e.target.value)}
              placeholder="No Tiket"
              className="w-[300px] border border-slate-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
            />
          </div>

          {/* BUTTONS */}
          <div className="flex justify-end gap-3">

            {/* RESET */}
            <button
              onClick={() => {
                setSelected([]);
                setNoTiket("");
                setNo("");
                setData([]);
              }}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              Reset
            </button>

            {/* PROSES */}
            <button
              onClick={() => cleansing(noTiket)}
              disabled={loading || !noTiket || selected.length === 0}
              className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              {loading
                ? "Processing..."
                : `Proses Cleansing (${selected.length})`
              }
            </button>

          </div>

        </div>
      )}

    </div>
  );
}