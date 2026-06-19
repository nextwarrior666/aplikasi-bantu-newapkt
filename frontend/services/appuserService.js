import API_URL from "@/utils/api";

/*
|--------------------------------------------------------------------------
| GET ALL USERS
|--------------------------------------------------------------------------
*/
export async function getUsers() {

  try {

    const response =
      await fetch(
        `${API_URL}/appuser`
      );

    if (!response.ok) {

      throw new Error(
        "Gagal mengambil data user"
      );

    }

    const data =
      await response.json();

    return Array.isArray(data)
      ? data
      : [];

  } catch (error) {

    console.error(
      "GET USERS ERROR :",
      error
    );

    return [];

  }

}

/*
|--------------------------------------------------------------------------
| GET USER BY ID
|--------------------------------------------------------------------------
*/
export async function getUserById(
  id
) {

  try {

    const response =
      await fetch(
        `${API_URL}/appuser/${id}`
      );

    if (!response.ok) {

      throw new Error(
        "Gagal mengambil detail user"
      );

    }

    return await response.json();

  } catch (error) {

    console.error(
      "GET USER ERROR :",
      error
    );

    throw error;

  }

}

/*
|--------------------------------------------------------------------------
| CREATE USER
|--------------------------------------------------------------------------
*/
export async function createUser(
  payload
) {

  try {

    const response =
      await fetch(
        `${API_URL}/appuser`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(
            payload
          ),
        }
      );

    const data =
      await response.json();

    if (!response.ok) {

      throw new Error(
        data.message ||
        "Gagal menambah user"
      );

    }

    return data;

  } catch (error) {

    console.error(
      "CREATE USER ERROR :",
      error
    );

    throw error;

  }

}

/*
|--------------------------------------------------------------------------
| UPDATE USER
|--------------------------------------------------------------------------
*/
export async function updateUser(
  id,
  payload
) {

  try {

    const response =
      await fetch(
        `${API_URL}/appuser/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(
            payload
          ),
        }
      );

    const data =
      await response.json();

    console.log(
      "UPDATE RESPONSE",
      data
    );

    if (!response.ok) {

      throw new Error(
        data.message ||
        "Gagal update user"
      );

    }

    return data;

  } catch (error) {

    console.error(
      "UPDATE USER ERROR :",
      error
    );

    throw error;

  }

}

/*
|--------------------------------------------------------------------------
| DELETE USER
|--------------------------------------------------------------------------
*/
export async function deleteUser(
  id
) {

  try {

    const response =
      await fetch(
        `${API_URL}/appuser/${id}`,
        {
          method: "DELETE",
        }
      );

    const data =
      await response.json();

    if (!response.ok) {

      throw new Error(
        data.message ||
        "Gagal hapus user"
      );

    }

    return data;

  } catch (error) {

    console.error(
      "DELETE USER ERROR :",
      error
    );

    throw error;

  }

}