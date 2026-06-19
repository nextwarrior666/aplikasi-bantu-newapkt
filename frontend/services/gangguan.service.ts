import API_URL from "@/utils/api";

export async function getGangguan(no: string) {
  const res = await fetch(`${API_URL}/gangguan/${no}`);

  if (!res.ok) {
    throw new Error("Data tidak ditemukan");
  }

  return await res.json();
}