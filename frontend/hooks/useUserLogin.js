"use client";

import {
  useEffect,
  useState,
} from "react";

import {

  getUsers,
  createUser,
  updateUser,
  deleteUser,
  resetPassword,

} from "@/services/userLoginService";

import toast from "react-hot-toast";

export default function useUserLogin() {

  const [users, setUsers] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const [rowsPerPage, setRowsPerPage] =
    useState(10);

  const [openModal, setOpenModal] =
    useState(false);

  const [openResetModal, setOpenResetModal] =
    useState(false);

  const [selectedUser, setSelectedUser] =
    useState(null);

  async function loadUsers() {

    try {

      setLoading(true);

      const result =
        await getUsers();

      setUsers(
        result.data || []
      );

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }

  }

  useEffect(() => {

    loadUsers();

  }, []);

  const filteredUsers =
    users.filter((user) =>
      (
        user.username +
        user.nama +
        user.role +
        user.userid
      )
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  const totalPages =
    Math.ceil(
      filteredUsers.length /
      rowsPerPage
    ) || 1;

  const currentUsers =
    filteredUsers.slice(
      (currentPage - 1) *
      rowsPerPage,

      currentPage *
      rowsPerPage
    );

  function handleAddUser() {

    setSelectedUser(null);

    setOpenModal(true);

  }

  function handleEdit(user) {

    setSelectedUser(user);

    setOpenModal(true);

  }

  async function handleSave(form) {

    try {

      if (selectedUser) {

        const result =
          await updateUser(
            selectedUser.id,
            form
          );

        toast.success(
          result.message ||
          "User berhasil diupdate"
        );

      } else {

        const result =
          await createUser(
            form
          );

        toast.success(
          result.message ||
          "User berhasil ditambahkan"
        );

      }

      setOpenModal(false);

      await loadUsers();

    } catch (error) {

      console.error(error);

      toast.error(
        error.message ||
        "Gagal menyimpan data"
      );

    }

  }

  async function handleDelete(id) {

    if (
      !confirm(
        "Hapus user ini?"
      )
    )
      return;

    try {

      const result =
        await deleteUser(id);

      toast.success(
        result.message ||
        "User berhasil dihapus"
      );

      await loadUsers();

    } catch (err) {

      toast.error(
        err.message ||
        "Gagal menghapus user"
      );

    }

  }

  function handleResetPassword(
    user
  ) {

    setSelectedUser(user);

    setOpenResetModal(true);

  }

  async function handleSubmitResetPassword(
    password
  ) {

    try {

      const result =
        await resetPassword(
          selectedUser.id,
          password
        );

      toast.success(
        result.message ||
        "Password berhasil direset"
      );

      setOpenResetModal(false);

    } catch (err) {

      toast.error(
        err.message ||
        "Gagal reset password"
      );

    }

  }

  return {

    users,
    loading,

    search,
    setSearch,

    currentPage,
    setCurrentPage,

    rowsPerPage,
    setRowsPerPage,

    totalPages,
    currentUsers,

    openModal,
    setOpenModal,

    openResetModal,
    setOpenResetModal,

    selectedUser,
    setSelectedUser,

    handleAddUser,
    handleEdit,
    handleDelete,
    handleSave,

    handleResetPassword,
    handleSubmitResetPassword,

    loadUsers,

  };

}