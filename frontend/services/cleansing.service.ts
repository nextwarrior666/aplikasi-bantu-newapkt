import API_URL from "@/utils/api";

export const processCleansing = async (payload: {
  no_laporan: string;
  userid: number;
  no_tiket: string;
}) => {
  const res = await fetch(`${API_URL}/cleansing`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const text = await res.text();

  let result;
  try {
    result = JSON.parse(text);
  } catch {
    throw new Error("Response server tidak valid JSON");
  }

  if (!res.ok) {
    throw new Error(result.message || "Gagal cleansing");
  }

  return result;
};