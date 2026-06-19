"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  getQueryHistory,
} from "@/services/queryHistory.service";

export function useQueryHistory() {

  const [loading, setLoading] =
    useState(false);

  const [data, setData] =
    useState<any[]>([]);

  const [startDate, setStartDate] =
    useState("");

  const [endDate, setEndDate] =
    useState("");

  const [username, setUsername] =
    useState("");

  const loadData = async (
    sDate = startDate,
    eDate = endDate,
    user = username
  ) => {

    try {

      setLoading(true);

      const res =
        await getQueryHistory(
          sDate,
          eDate,
          user
        );

      setData(
        res.data || []
      );

    } catch (err) {

      console.error(err);

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return {

    loading,
    data,

    loadData,

    startDate,
    setStartDate,

    endDate,
    setEndDate,

    username,
    setUsername,
  };
}