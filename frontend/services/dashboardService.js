import API_URL from "@/utils/api";


export async function getDashboard() {

  const response =
    await fetch(
      `${BASE_URL}/dashboard`
    );

  return response.json();
}