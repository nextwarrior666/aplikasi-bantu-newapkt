import API_URL from "@/utils/api";

// ======================
// GET ALL USER
// ======================

export async function getUsers() {
  const response = await fetch(
    `${API_URL}/user-login`
  );

  if (!response.ok) {
    throw new Error(
      "Gagal mengambil data user"
    );
  }

  return await response.json();
}

// ======================
// GET USER BY ID
// ======================

export async function getUserById(id) {
  const response = await fetch(
    `${API_URL}/user-login/${id}`
  );

  if (!response.ok) {
    throw new Error(
      "Gagal mengambil detail user"
    );
  }

  return await response.json();
}

// ======================
// CREATE USER
// ======================

export async function createUser(
  data
) {
  const response = await fetch(
    `${API_URL}/user-login`,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify(
        data
      ),
    }
  );

  if (!response.ok) {
    const error =
      await response.json();

    throw new Error(
      error.message ||
        "Gagal menambah user"
    );
  }

  return await response.json();
}

// ======================
// UPDATE USER
// ======================

export async function updateUser(
  id,
  data
) {
  const response = await fetch(
    `${API_URL}/user-login/${id}`,
    {
      method: "PUT",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify(
        data
      ),
    }
  );

  if (!response.ok) {
    const error =
      await response.json();

    throw new Error(
      error.message ||
        "Gagal mengubah user"
    );
  }

  return await response.json();
}

// ======================
// DELETE USER
// ======================

export async function deleteUser(
  id
) {
  const response = await fetch(
    `${API_URL}/user-login/${id}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    const error =
      await response.json();

    throw new Error(
      error.message ||
        "Gagal menghapus user"
    );
  }

  return await response.json();
}

// ======================
// RESET PASSWORD
// ======================

export async function resetPassword(
  id,
  password
) {
  const response = await fetch(
    `${API_URL}/user-login/reset-password/${id}`,
    {
      method: "PUT",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        password,
      }),
    }
  );

  if (!response.ok) {
    const error =
      await response.json();

    throw new Error(
      error.message ||
        "Gagal reset password"
    );
  }

  return await response.json();
}