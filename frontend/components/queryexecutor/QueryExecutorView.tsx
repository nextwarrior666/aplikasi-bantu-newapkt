"use client";

import {
  Database,
  Play,
  RotateCcw,
  AlertTriangle,
} from "lucide-react";

import { useQueryExecutor } from "@/hooks/useQueryExecutor";

export default function QueryExecutorView() {
  const {
    database,
    setDatabase,

    query,
    setQuery,

    columns,
    rows,

    affectedRows,

    loading,

    runQuery,

    resetQuery,

    showConfirm,
    setShowConfirm,

    confirmExecute,
  } = useQueryExecutor();

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

        <h1 className="text-3xl font-bold text-slate-800">
          Query Executor
        </h1>

        <p className="text-slate-500 mt-2">
          Jalankan Query SQL ke Database APKT / DBBANTU
        </p>

      </div>

      {/* QUERY PANEL */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Database
            </label>

            <select
              value={database}
              onChange={(e) =>
                setDatabase(e.target.value)
              }
              className="
                w-full
                border
                border-slate-300
                rounded-xl
                p-3
                focus:outline-none
                focus:ring-2
                focus:ring-slate-500
              "
            >
              <option value="DBAPKT">
                DBAPKT
              </option>

              <option value="DBBANTU">
                DBBANTU
              </option>

            </select>
          </div>

        </div>

        <div>

          <label className="block text-sm font-medium text-slate-700 mb-2">
            SQL Query
          </label>

          <textarea
            value={query}
            onChange={(e) =>
              setQuery(e.target.value)
            }
            rows={10}
            placeholder={`SELECT *
FROM gangguan
LIMIT 100`}
            className="
              w-full
              border
              border-slate-300
              rounded-xl
              p-4
              font-mono
              text-sm
              focus:outline-none
              focus:ring-2
              focus:ring-slate-500
            "
          />

        </div>

        {/* BUTTON */}
        <div className="flex justify-end gap-3 mt-5">

          <button
            onClick={resetQuery}
            className="
              flex items-center gap-2
              px-5 py-3
              border
              border-slate-300
              rounded-xl
              hover:bg-slate-100
              transition
            "
          >
            <RotateCcw size={18} />
            Reset
          </button>

          <button
            onClick={runQuery}
            disabled={loading}
            className="
              flex items-center gap-2
              bg-slate-700
              hover:bg-slate-800
              disabled:bg-slate-400
              text-white
              px-6 py-3
              rounded-xl
              transition
            "
          >
            <Play size={18} />

            {loading
              ? "Processing..."
              : "Execute Query"}
          </button>

        </div>

      </div>

      {/* AFFECTED ROWS */}
      {affectedRows > 0 && (

        <div
          className="
            bg-green-50
            border
            border-green-200
            rounded-2xl
            p-5
          "
        >

          <h3
            className="
              text-green-700
              font-semibold
            "
          >
            Query Berhasil
          </h3>

          <p
            className="
              text-green-600
              mt-1
            "
          >
            Affected Rows :
            <strong>
              {" "}
              {affectedRows}
            </strong>
          </p>

        </div>

      )}

      {/* RESULT TABLE */}
      {rows.length > 0 && (

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

          <div className="px-6 py-4 border-b border-slate-200 flex items-center gap-2">

            <Database size={18} />

            <h2 className="font-semibold text-slate-700">
              Query Result
            </h2>

          </div>

          <div className="overflow-auto max-h-[600px]">

            <table className="w-full">

              <thead className="bg-slate-700 text-white sticky top-0">

                <tr>

                  {columns.map((col) => (

                    <th
                      key={col}
                      className="
                        px-4
                        py-3
                        text-left
                        whitespace-nowrap
                      "
                    >
                      {col}
                    </th>

                  ))}

                </tr>

              </thead>

              <tbody>

                {rows.map(
                  (row, index) => (

                    <tr
                      key={index}
                      className="
                        border-t
                        border-slate-200
                        hover:bg-slate-50
                      "
                    >

                      {columns.map((col) => (

                        <td
                          key={col}
                          className="
                            px-4
                            py-3
                            whitespace-nowrap
                          "
                        >
                          {row[col] !== null
                            ? String(
                                row[col]
                              )
                            : "-"}
                        </td>

                      ))}

                    </tr>

                  )
                )}

              </tbody>

            </table>

          </div>

        </div>

      )}

      {/* MODAL CONFIRM */}
      {showConfirm && (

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
              p-6
              w-[650px]
              max-w-[95%]
            "
          >

            <div className="flex items-center gap-3">

              <AlertTriangle
                className="text-red-500"
                size={28}
              />

              <h2
                className="
                  text-xl
                  font-bold
                  text-red-600
                "
              >
                Konfirmasi Query
              </h2>

            </div>

            <div className="mt-5">

              <p className="text-slate-600">
                Database:
                <strong>
                  {" "}
                  {database}
                </strong>
              </p>

              <p className="text-slate-600 mt-2">
                Query berikut akan dijalankan:
              </p>

              <div
                className="
                  mt-3
                  bg-slate-100
                  rounded-xl
                  p-4
                  font-mono
                  text-sm
                  max-h-[250px]
                  overflow-auto
                "
              >
                <pre className="whitespace-pre-wrap">
                  {query}
                </pre>
              </div>

            </div>

            <div className="flex justify-end gap-3 mt-6">

              <button
                onClick={() =>
                  setShowConfirm(false)
                }
                className="
                  px-5 py-2
                  border
                  rounded-xl
                "
              >
                Batal
              </button>

              <button
                onClick={confirmExecute}
                className="
                  px-5 py-2
                  bg-red-600
                  hover:bg-red-700
                  text-white
                  rounded-xl
                "
              >
                Ya, Jalankan Query
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}