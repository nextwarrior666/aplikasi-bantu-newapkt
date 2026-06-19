import API_URL from "@/utils/api";

export async function executeQuery(
  payload: {
    database: string;
    query: string;
    userid: number;
    username: string;
  }
) {
  const res = await fetch(
    `${API_URL}/query-executor`,
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify(payload),
    }
  );

  const data =
    await res.json();

  if (!res.ok) {
    throw new Error(
      data.message ||
        "Query gagal dijalankan"
    );
  }

  return data;
}