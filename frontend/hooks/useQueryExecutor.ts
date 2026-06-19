"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { executeQuery } from "@/services/queryExecutor.service";

export function useQueryExecutor() {
  const [database, setDatabase] =
    useState("DBAPKT");

  const [query, setQuery] =
    useState("");

  const [columns, setColumns] =
    useState<string[]>([]);

  const [rows, setRows] =
    useState<any[]>([]);

  const [affectedRows, setAffectedRows] =
    useState(0);

  const [loading, setLoading] =
    useState(false);

  const [showConfirm, setShowConfirm] =
    useState(false);

  // ==================================
  // EKSEKUSI QUERY SEBENARNYA
  // ==================================
  const executeQueryProcess =
    async () => {

      const user =
        JSON.parse(
          localStorage.getItem("user") ||
            "{}"
        );

      const userid =
        user.userid || user.id;

      const username =
        user.username || "";

      if (!userid) {
        toast.error(
          "User belum login"
        );
        return;
      }

      try {
        setLoading(true);

        const result =
          await executeQuery({
            database,
            query,
            userid,
            username,
          });

        //--------------------------------
        // SELECT
        //--------------------------------

        if (
          result.query_type ===
          "SELECT"
        ) {
          setColumns(
            result.columns || []
          );

          setRows(
            result.rows || []
          );

          setAffectedRows(0);

          toast.success(
            `${result.total} data ditemukan`
          );
        } else {

          //--------------------------------
          // INSERT UPDATE DELETE
          //--------------------------------

          setColumns([]);
          setRows([]);

          setAffectedRows(
            result.affected_rows || 0
          );

          toast.success(
            `${result.query_type} berhasil (${result.affected_rows} row)`
          );
        }

      } catch (err: any) {

        toast.error(
          err.message ||
            "Terjadi kesalahan"
        );

      } finally {

        setLoading(false);

      }
    };

  // ==================================
  // VALIDASI SEBELUM EXECUTE
  // ==================================
  const runQuery = async () => {

    if (!query.trim()) {

      toast.error(
        "Query tidak boleh kosong"
      );

      return;
    }

    const queryType =
      query
        .trim()
        .split(" ")[0]
        .toUpperCase();

    //--------------------------------
    // UPDATE DELETE WAJIB WHERE
    //--------------------------------

    if (
      (queryType === "UPDATE" ||
        queryType === "DELETE") &&
      !query
        .toUpperCase()
        .includes("WHERE")
    ) {

      toast.error(
        "UPDATE / DELETE wajib menggunakan WHERE"
      );

      return;
    }

    //--------------------------------
    // SELECT LANGSUNG JALAN
    //--------------------------------

    if (
      queryType === "SELECT"
    ) {

      executeQueryProcess();

      return;
    }

    //--------------------------------
    // INSERT UPDATE DELETE
    //--------------------------------

    setShowConfirm(true);
  };

  // ==================================
  // KONFIRMASI EXECUTE
  // ==================================
  const confirmExecute =
    async () => {

      setShowConfirm(false);

      await executeQueryProcess();
    };

  // ==================================
  // RESET
  // ==================================
  const resetQuery = () => {

    setQuery("");

    setColumns([]);

    setRows([]);

    setAffectedRows(0);
  };

  return {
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
  };
}