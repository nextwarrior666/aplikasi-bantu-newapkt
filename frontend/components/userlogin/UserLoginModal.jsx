"use client";

import {
  useEffect,
  useState,
} from "react";

export default function UserLoginModal({
  isOpen,
  onClose,
  onSave,
  editData,
}) {

  const [form, setForm] =
    useState({
      userid: "",
      username: "",
      password: "",
      role: "",
      nama: "",
    });

  useEffect(() => {

    if (editData) {

      setForm({
        userid:
          editData.userid || "",
        username:
          editData.username || "",
        password: "",
        role:
          editData.role || "",
        nama:
          editData.nama || "",
      });

    } else {

      setForm({
        userid: "",
        username: "",
        password: "",
        role: "",
        nama: "",
      });

    }

  }, [editData]);

  if (!isOpen)
    return null;

  function handleChange(e) {

    const {
      name,
      value,
    } = e.target;

    setForm({
      ...form,
      [name]:
        name === "userid"
          ? Number(value)
          : value,
    });

  }

  function handleSubmit(e) {

    e.preventDefault();

    const payload = {
      ...form,
      userid: parseInt(
        form.userid || 0
      ),
    };

    onSave(payload);

  }

  return (

    <div
      className="
      fixed
      inset-0
      bg-black/50
      backdrop-blur-sm
      flex
      items-center
      justify-center
      z-50
      "
    >

      <div
        className="
        bg-white
        rounded-2xl
        shadow-2xl
        w-[700px]
        overflow-hidden
        "
      >

        <form
          onSubmit={
            handleSubmit
          }
        >

          {/* HEADER */}
          <div
            className="
            px-6
            py-5
            border-b
            bg-slate-50
            "
          >

            <h2
              className="
              text-xl
              font-semibold
              text-slate-800
              "
            >

              {editData
                ? "✏️ Edit User Login"
                : "➕ Tambah User Login"}

            </h2>

            <p
              className="
              text-sm
              text-slate-500
              mt-1
              "
            >
              Lengkapi informasi user login aplikasi
            </p>

          </div>

          {/* FORM */}
          <div
            className="
            p-6
            "
          >

            <div
              className="
              grid
              grid-cols-2
              gap-5
              "
            >

              {/* USER ID */}
              <div>

                <label
                  className="
                  block
                  text-sm
                  font-medium
                  text-slate-700
                  mb-2
                  "
                >
                  User ID
                </label>

                <input
                  type="number"
                  name="userid"
                  value={
                    form.userid
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Masukkan User ID"
                  className="
                  w-full
                  h-11
                  border
                  border-slate-300
                  rounded-lg
                  px-3
                  focus:ring-2
                  focus:ring-slate-400
                  focus:outline-none
                  "
                />

              </div>

              {/* ROLE */}
              <div>

                <label
                  className="
                  block
                  text-sm
                  font-medium
                  text-slate-700
                  mb-2
                  "
                >
                  Role
                </label>

                <select
                  name="role"
                  value={
                    form.role
                  }
                  onChange={
                    handleChange
                  }
                  className="
                  w-full
                  h-11
                  border
                  border-slate-300
                  rounded-lg
                  px-3
                  focus:ring-2
                  focus:ring-slate-400
                  focus:outline-none
                  "
                >

                  <option value="">
                    Pilih Role
                  </option>

                  <option value="admin">
                    Administrator
                  </option>

                  <option value="user">
                    User
                  </option>

                </select>

              </div>

              {/* USERNAME */}
              <div>

                <label
                  className="
                  block
                  text-sm
                  font-medium
                  text-slate-700
                  mb-2
                  "
                >
                  Username
                </label>

                <input
                  name="username"
                  value={
                    form.username
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Masukkan Username"
                  className="
                  w-full
                  h-11
                  border
                  border-slate-300
                  rounded-lg
                  px-3
                  focus:ring-2
                  focus:ring-slate-400
                  focus:outline-none
                  "
                />

              </div>

              {/* PASSWORD */}
              {!editData && (

                <div>

                  <label
                    className="
                    block
                    text-sm
                    font-medium
                    text-slate-700
                    mb-2
                    "
                  >
                    Password Awal
                  </label>

                  <input
                    type="password"
                    name="password"
                    value={
                      form.password
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="Masukkan Password"
                    className="
                    w-full
                    h-11
                    border
                    border-slate-300
                    rounded-lg
                    px-3
                    focus:ring-2
                    focus:ring-slate-400
                    focus:outline-none
                    "
                  />

                </div>

              )}

              {/* NAMA */}
              <div
                className="
                col-span-2
                "
              >

                <label
                  className="
                  block
                  text-sm
                  font-medium
                  text-slate-700
                  mb-2
                  "
                >
                  Nama Lengkap
                </label>

                <input
                  name="nama"
                  value={
                    form.nama
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Masukkan Nama Lengkap"
                  className="
                  w-full
                  h-11
                  border
                  border-slate-300
                  rounded-lg
                  px-3
                  focus:ring-2
                  focus:ring-slate-400
                  focus:outline-none
                  "
                />

              </div>

            </div>

          </div>

          {/* FOOTER */}
          <div
            className="
            px-6
            py-4
            border-t
            bg-slate-50
            flex
            justify-end
            gap-3
            "
          >

            <button
              type="button"
              onClick={
                onClose
              }
              className="
              px-5
              py-2
              border
              border-slate-300
              rounded-lg
              hover:bg-slate-100
              transition
              "
            >
              Cancel
            </button>

            <button
              type="submit"
              className="
              px-5
              py-2
              bg-slate-800
              hover:bg-slate-900
              text-white
              rounded-lg
              transition
              "
            >
              {editData
                ? "Update User"
                : "Save User"}
            </button>

          </div>

        </form>

      </div>

    </div>

  );

}