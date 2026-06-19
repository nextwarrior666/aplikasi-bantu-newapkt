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
} from "@/services/appuserService";

import toast from "react-hot-toast";

export default function useAppuser() {

  const [users, setUsers] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const [rowsPerPage, setRowsPerPage] =
    useState(50);

  const [openModal, setOpenModal] =
    useState(false);

  const [openDetail, setOpenDetail] =
    useState(false);

  const [selectedUser,
    setSelectedUser] =
    useState(null);

  useEffect(() => {

    loadUsers();

  }, []);

  async function loadUsers() {

    try {

      setLoading(true);

      const data =
        await getUsers();

      setUsers(data);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  }

  function handleAddUser() {

    setSelectedUser(null);

    setOpenModal(true);

  }

  function handleEdit(user) {

    setSelectedUser(user);

    setOpenModal(true);

  }

  function handleDetail(user) {

    setSelectedUser(user);

    setOpenDetail(true);

  }

  async function handleDelete(id) {

    if (
      !confirm(
        "Yakin hapus data user ?"
      )
    ) {
      return;
    }

    try {

      const data =
        await deleteUser(id);

      toast.success(
        data.message ||
        "User berhasil dihapus"
      );

      loadUsers();

    } catch (error) {

      console.error(
        "DELETE ERROR",
        error
      );

      toast.error(
        error.message ||
        "Gagal menghapus user"
      );

    }

  }

  async function handleSave(form) {

    //CEK DATA YANG DIUDPATE

    //    console.log(
    //   "UPDATE PAYLOAD",
    //   JSON.stringify(form, null, 2)
    // );

    try {

      if (selectedUser?.userid) {

        const result =
          await updateUser(
            selectedUser.userid,
            form
          );

        console.log(
          "UPDATE RESULT",
          result
        );

        toast.success(
          "User berhasil diupdate"
        );

      } else {

        const result =
          await createUser(form);

        console.log(
          "CREATE RESULT",
          result
        );

        toast.success(
          "User berhasil disimpan"
        );

      }

      setOpenModal(false);

      await loadUsers();

    } catch (error) {

      console.error(
        "SAVE ERROR :",
        error
      );

      alert(
        error.message ||
        "Gagal menyimpan data"
      );

    }
  }

  const filteredUsers =
    users.filter(
      (item) =>
        item.username
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        item.employeename
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        item.email
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  const totalPages =
    Math.ceil(
      filteredUsers.length /
      rowsPerPage
    );

  const startIndex =
    (currentPage - 1) *
    rowsPerPage;

  const endIndex =
    startIndex +
    rowsPerPage;

  const currentUsers =
    filteredUsers.slice(
      startIndex,
      endIndex
    );

  return {

    loading,

    search,
    setSearch,

    currentPage,
    setCurrentPage,

    rowsPerPage,
    setRowsPerPage,

    openModal,
    setOpenModal,

    openDetail,
    setOpenDetail,

    selectedUser,

    currentUsers,
    filteredUsers,

    totalPages,
    startIndex,
    endIndex,

    handleAddUser,
    handleEdit,
    handleDetail,
    handleDelete,
    handleSave,

  };

}