"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { getGangguan } from "@/services/gangguan.service";
import { processCleansing } from "@/services/cleansing.service";

type GangguanType = {
  no_laporan: string;
  nama_pelapor: string;
  status_akhir: string;
  rating: number | null;
};

export function useCleansingNegatif() {
  const [no, setNo] = useState("");
  const [data, setData] = useState<GangguanType[]>([]);
  const [selected, setSelected] = useState<GangguanType[]>([]);
  const [loading, setLoading] = useState(false);
  const [noTiket, setNoTiket] = useState("");

  // =========================
  // SEARCH
  // =========================
  const search = async () => {
    if (!no.trim()) {
      toast.error("No Laporan harus diisi");
      return;
    }

    setLoading(true);

    try {
      const res = await getGangguan(no);
      const raw = Array.isArray(res) ? res : [res];

      const newData: GangguanType[] = raw.map((item: any) => ({
        no_laporan: item.NoLaporan,
        nama_pelapor: item.NamaPelapor,
        status_akhir: item.StatusAkhir,
        rating: item.Rating,
      }));

      const valid = newData.filter((item) => item.no_laporan);

      setData((prev) => {
        const merged = [...prev, ...valid];

        return merged.filter(
          (v, i, self) =>
            i === self.findIndex((t) => t.no_laporan === v.no_laporan)
        );
      });

      toast.success(`${valid.length} data ditambahkan`);
    } catch (err) {
      toast.error("Data tidak ditemukan");
    } finally {
      setLoading(false);
      setNo("");
    }
  };

  // =========================
  // TOGGLE SELECT
  // =========================
  const toggleSelect = (item: GangguanType) => {
    setSelected((prev) => {
      const exists = prev.find((x) => x.no_laporan === item.no_laporan);

      if (exists) {
        return prev.filter((x) => x.no_laporan !== item.no_laporan);
      }

      return [...prev, item];
    });
  };

  // =========================
  // CLEANSING
  // =========================
  const cleansing = async (tiket: string) => {
    if (!tiket) {
      toast.error("No Tiket wajib diisi");
      return;
    }

    if (selected.length === 0) {
      toast.error("Tidak ada data dipilih");
      return;
    }

    // =========================
    // 🔥 FILE: CLEANSING FIX FINAL
    // =========================
    const rawUser = localStorage.getItem("user");
    const user = rawUser ? JSON.parse(rawUser) : null;

    const userId =
      user?.userid ||
      user?.userId ||
      user?.id;

    // console.log("USER FROM STORAGE:", user);
    // console.log("USERID FINAL:", userId);

    if (!userId) {
      toast.error("User tidak valid / belum login");
      return;
    }

    try {
      setLoading(true);

      let success = 0;
      let failed = 0;

      for (const item of selected) {
        try {
          await processCleansing({
            no_laporan: item.no_laporan,
            userid: userId,
            no_tiket: tiket,
          });

          toast.success(`✔ ${item.no_laporan} sukses`);
          success++;
        } catch (err: any) {
          toast.error(`✖ ${item.no_laporan} gagal`);
          failed++;
        }
      }

      toast.success(`Selesai: ${success} sukses, ${failed} gagal`);

      // RESET UI
      setSelected([]);
      setNoTiket("");
      setNo("");
      setData([]);

    } finally {
      setLoading(false);
    }
  };

  return {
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
  };
}