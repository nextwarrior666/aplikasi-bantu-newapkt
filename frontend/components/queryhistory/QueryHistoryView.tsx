"use client";

import { useState } from "react";

import {
  History,
  RefreshCcw,
  Eye,
  X,
} from "lucide-react";

import { useQueryHistory } from "@/hooks/useQueryHistory";

export default function QueryHistoryView() {
  const {
    loading,
    data,
    loadData,

    startDate,
    setStartDate,

    endDate,
    setEndDate,

    username,
    setUsername,

  } = useQueryHistory();

  const [selectedLog, setSelectedLog] =
    useState<any>(null);

  const handleRefresh = () => {

    setStartDate("");
    setEndDate("");
    setUsername("");

    loadData("", "", "");
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div
        className="
          bg-white
          rounded-2xl
          border
          border-slate-200
          shadow-sm
          p-6
        "
      >
        <h1 className="text-3xl font-bold text-slate-800">
          History Query
        </h1>

        <p className="text-slate-500 mt-2">
          Riwayat aktivitas Query Executor
        </p>
      </div>

      {/* FILTER */}

      <div
        className="
    bg-white
    rounded-2xl
    border
    border-slate-200
    shadow-sm
    p-4
  "
      >

        <div
          className="
      grid
      grid-cols-1
      md:grid-cols-4
      gap-4
    "
        >

          <input
            type="date"
            value={startDate}
            onChange={(e) =>
              setStartDate(
                e.target.value
              )
            }
            className="
        border
        border-slate-300
        rounded-xl
        px-4
        py-3
      "
          />

          <input
            type="date"
            value={endDate}
            onChange={(e) =>
              setEndDate(
                e.target.value
              )
            }
            className="
        border
        border-slate-300
        rounded-xl
        px-4
        py-3
      "
          />

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(
                e.target.value
              )
            }
            className="
        border
        border-slate-300
        rounded-xl
        px-4
        py-3
      "
          />

          <button
            onClick={() => loadData()}
            className="
    bg-blue-600
    hover:bg-blue-700
    text-white
    rounded-xl
    px-4
    py-3
  "
          >
            Cari
          </button>
        </div>

      </div>



      {/* ACTION */}
      <div
        className="
          bg-white
          rounded-2xl
          border
          border-slate-200
          shadow-sm
          p-4
        "
      >
        <button
          onClick={handleRefresh}
          disabled={loading}
          className="
            flex
            items-center
            gap-2
            bg-slate-700
            hover:bg-slate-800
            disabled:bg-slate-400
            text-white
            px-5
            py-3
            rounded-xl
            transition
          "
        >
          <RefreshCcw size={18} />

          {loading
            ? "Loading..."
            : "Refresh"}
        </button>
      </div>

      {/* TABLE */}
      <div
        className="
          bg-white
          rounded-2xl
          border
          border-slate-200
          shadow-sm
          overflow-hidden
        "
      >
        <div
          className="
            px-6
            py-4
            border-b
            border-slate-200
            flex
            items-center
            gap-2
          "
        >
          <History size={18} />

          <h2 className="font-semibold text-slate-700">
            Query Logs
          </h2>
        </div>

        <div
          className="
            overflow-auto
            max-h-[700px]
          "
        >
          <table className="w-full">

            <thead
              className="
                bg-slate-700
                text-white
                sticky
                top-0
              "
            >
              <tr>

                <th className="px-4 py-3">
                  Action
                </th>

                <th className="px-4 py-3">
                  User
                </th>

                <th className="px-4 py-3">
                  Database
                </th>

                <th className="px-4 py-3">
                  Type
                </th>

                <th className="px-4 py-3">
                  Rows
                </th>

                <th className="px-4 py-3">
                  Time (ms)
                </th>

                <th className="px-4 py-3">
                  Status
                </th>

                <th className="px-4 py-3">
                  Query
                </th>

                <th className="px-4 py-3">
                  Created
                </th>

              </tr>
            </thead>

            <tbody>

              {data.length === 0 ? (

                <tr>
                  <td
                    colSpan={9}
                    className="
                      text-center
                      py-10
                      text-slate-500
                    "
                  >
                    Belum ada data history.
                  </td>
                </tr>

              ) : (

                data.map((row, idx) => (

                  <tr
                    key={idx}
                    className="
                      border-t
                      border-slate-200
                      hover:bg-slate-50
                    "
                  >

                    <td className="px-4 py-3 text-center">

                      <button
                        onClick={() =>
                          setSelectedLog(row)
                        }
                        className="
                          flex
                          items-center
                          gap-1
                          bg-blue-600
                          hover:bg-blue-700
                          text-white
                          px-3
                          py-1
                          rounded-lg
                          text-sm
                          mx-auto
                        "
                      >
                        <Eye size={14} />
                        Detail
                      </button>

                    </td>

                    <td className="px-4 py-3">
                      {row.username}
                    </td>

                    <td className="px-4 py-3">
                      {row.database_name}
                    </td>

                    <td className="px-4 py-3">
                      {row.query_type}
                    </td>

                    <td className="px-4 py-3">
                      {row.affected_rows}
                    </td>

                    <td className="px-4 py-3">
                      {row.execution_time_ms}
                    </td>

                    <td className="px-4 py-3">

                      <span
                        className={
                          row.status === "SUCCESS"
                            ? "px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold"
                            : "px-3 py-1 rounded-full bg-red-100 text-red-700 text-sm font-semibold"
                        }
                      >
                        {row.status}
                      </span>

                    </td>

                    <td
                      className="
                        px-4
                        py-3
                        max-w-[400px]
                      "
                    >
                      <div className="truncate">
                        {row.query_text}
                      </div>
                    </td>

                    <td className="px-4 py-3 whitespace-nowrap">
                      {row.created_at}
                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>
        </div>
      </div>

      {/* MODAL DETAIL */}
      {selectedLog && (

        <div
          className="
            fixed
            inset-0
            bg-black/50
            flex
            items-center
            justify-center
            z-50
          "
        >

          <div
            className="
              bg-white
              rounded-2xl
              shadow-xl
              w-[950px]
              max-w-[95%]
              p-6
            "
          >

            {/* HEADER */}
            <div className="flex justify-between items-center mb-5">

              <h2 className="text-xl font-bold text-slate-800">
                Detail Query
              </h2>

              <button
                onClick={() =>
                  setSelectedLog(null)
                }
                className="
                  text-slate-500
                  hover:text-red-500
                "
              >
                <X size={22} />
              </button>

            </div>

            {/* INFO */}
            <div className="grid grid-cols-2 gap-4 mb-5">

              <div>
                <strong>User :</strong>{" "}
                {selectedLog.username}
              </div>

              <div>
                <strong>Database :</strong>{" "}
                {selectedLog.database_name}
              </div>

              <div>
                <strong>Status :</strong>{" "}
                {selectedLog.status}
              </div>

              <div>
                <strong>Rows :</strong>{" "}
                {selectedLog.affected_rows}
              </div>

              <div>
                <strong>Execution :</strong>{" "}
                {selectedLog.execution_time_ms}
                ms
              </div>

              <div>
                <strong>Tanggal :</strong>{" "}
                {selectedLog.created_at}
              </div>

            </div>

            {/* QUERY */}
            <div>

              <label className="font-semibold text-slate-700">
                Query SQL
              </label>

              <pre
                className="
                  mt-2
                  bg-slate-900
                  text-green-400
                  rounded-xl
                  p-4
                  overflow-auto
                  max-h-[350px]
                  text-sm
                "
              >
                {selectedLog.query_text}
              </pre>

            </div>

            {/* ERROR */}
            {selectedLog.error_message && (

              <div className="mt-5">

                <label className="font-semibold text-red-600">
                  Error Message
                </label>

                <div
                  className="
                    mt-2
                    bg-red-50
                    border
                    border-red-200
                    text-red-700
                    p-4
                    rounded-xl
                  "
                >
                  {selectedLog.error_message}
                </div>

              </div>

            )}

            {/* FOOTER */}
            <div className="flex justify-end mt-6">

              <button
                onClick={() =>
                  setSelectedLog(null)
                }
                className="
                  bg-slate-700
                  hover:bg-slate-800
                  text-white
                  px-5
                  py-2
                  rounded-xl
                "
              >
                Tutup
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}