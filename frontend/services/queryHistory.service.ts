import API_URL from "@/utils/api";

export async function getQueryHistory(
  startDate?: string,
  endDate?: string,
  username?: string
) {
  const params = new URLSearchParams();

  if (
    startDate &&
    typeof startDate === "string"
  ) {
    params.append(
      "start_date",
      startDate
    );
  }

  if (
    endDate &&
    typeof endDate === "string"
  ) {
    params.append(
      "end_date",
      endDate
    );
  }

  if (
    username &&
    typeof username === "string"
  ) {
    params.append(
      "username",
      username
    );
  }

  const url =
    `${API_URL}/query-history?${params.toString()}`;

  // console.log(url);

  const res = await fetch(url);

  const data = await res.json();

  if (!res.ok) {
    throw new Error(
      data.message ||
      "Gagal mengambil history"
    );
  }

  return data;
}