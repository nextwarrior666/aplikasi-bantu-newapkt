"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AppUserModal({
  isOpen,
  onClose,
  onSave,
  editData = null,
}) {

  const initialForm = {
    username: "",
    employeename: "",
    nip: "",
    email: "",
    phone: "",
    mobile: "",
    address: "",
    positionid: "",
    unitid: "",
    isactive: true,
  };

  const [form, setForm] =
    useState(initialForm);

  useEffect(() => {

    if (editData) {

      setForm(editData);

    } else {

      setForm(initialForm);

    }

  }, [editData]);

  const handleChange = (
    e
  ) => {

    const {
      name,
      value,
      type,
      checked,
    } = e.target;

    setForm({
      ...form,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    });

  };

  const handleSubmit = (
    e
  ) => {

    e.preventDefault();

    onSave(form);

  };

  if (!isOpen) return null;

  const inputClass = `
w-full
h-10
px-3
text-sm
border
border-slate-300
rounded-md
bg-white
text-slate-700
outline-none
transition
focus:border-slate-700
focus:ring-1
focus:ring-slate-700
`;

  const labelClass = `
block
mb-2
text-sm
font-medium
text-slate-700
`;

  return (

    <div
      className="
fixed
inset-0
bg-slate-900/50
backdrop-blur-sm
flex
items-center
justify-center
z-50
p-4
"
    >

      <div
        className="
bg-white
w-full
max-w-[1100px]
rounded-xl
shadow-xl
border
border-slate-200
overflow-hidden
"
      >

        {/* HEADER */}
        <div
          className="
bg-gradient-to-r
from-slate-800
to-slate-700
border-b
border-slate-700
px-6
py-5
text-white
"
        >

          <h2
            className="
text-2xl
font-semibold
tracking-wide
"
          >
            {editData
              ? "Edit User"
              : "Tambah User"}
          </h2>

          <p
            className="
text-sm
text-slate-300
mt-1
"
          >
            Kelola data user aplikasi
          </p>

        </div>

        {/* FORM */}
        <form
          onSubmit={
            handleSubmit
          }
        >

          <div
            className="
p-6
space-y-6
max-h-[75vh]
overflow-y-auto
bg-slate-100
"
          >

            {/* INFORMASI USER */}
            <div
              className="
bg-white
border
border-slate-200
rounded-xl
p-5
shadow-sm
"
            >

              <h3
                className="
text-sm
font-semibold
uppercase
tracking-wider
text-slate-600
border-b
border-slate-200
pb-2
mb-5
"
              >
                Informasi User
              </h3>

              <div
                className="
grid
grid-cols-12
gap-4
"
              >

                <div
                  className="
col-span-12
lg:col-span-6
"
                >
                  <label className={labelClass}>
                    Username
                  </label>

                  <input
                    type="text"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div
                  className="
col-span-12
lg:col-span-6
"
                >
                  <label className={labelClass}>
                    Nama Karyawan
                  </label>

                  <input
                    type="text"
                    name="employeename"
                    value={form.employeename}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div
                  className="
col-span-12
lg:col-span-6
"
                >
                  <label className={labelClass}>
                    NIP
                  </label>

                  <input
                    type="text"
                    name="nip"
                    value={form.nip}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div
                  className="
col-span-12
lg:col-span-6
"
                >
                  <label className={labelClass}>
                    Email
                  </label>

                  <input
                    type="text"
                    name="email"
                    value={form.email || ""}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div
                  className="
col-span-12
lg:col-span-6
"
                >
                  <label className={labelClass}>
                    Phone
                  </label>

                  <input
                    type="text"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div
                  className="
col-span-12
lg:col-span-6
"
                >
                  <label className={labelClass}>
                    Mobile
                  </label>

                  <input
                    type="text"
                    name="mobile"
                    value={form.mobile}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

              </div>

            </div>

            {/* ORGANISASI */}
            <div
              className="
bg-white
border
border-slate-200
rounded-xl
p-5
shadow-sm
"
            >

              <h3
                className="
text-sm
font-semibold
uppercase
tracking-wider
text-slate-600
border-b
border-slate-200
pb-2
mb-5
"
              >
                Organisasi
              </h3>

              <div
                className="
grid
grid-cols-12
gap-4
"
              >

                <div
                  className="
col-span-12
lg:col-span-6
"
                >
                  <label className={labelClass}>
                    Position ID
                  </label>

                  <input
                    type="text"
                    name="positionid"
                    value={form.positionid}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div
                  className="
col-span-12
lg:col-span-6
"
                >
                  <label className={labelClass}>
                    Unit ID
                  </label>

                  <input
                    type="text"
                    name="unitid"
                    value={form.unitid}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

              </div>

            </div>

            {/* ALAMAT */}
            <div
              className="
bg-white
border
border-slate-200
rounded-xl
p-5
shadow-sm
"
            >

              <label
                className={labelClass}
              >
                Alamat
              </label>

              <textarea
                rows={4}
                name="address"
                value={form.address}
                onChange={handleChange}
                className="
w-full
px-3
py-2
text-sm
border
border-slate-300
rounded-md
bg-white
outline-none
focus:border-slate-700
focus:ring-1
focus:ring-slate-700
"
              />

            </div>

            {/* STATUS */}
            <div
              className="
bg-white
border
border-slate-200
rounded-xl
p-5
shadow-sm
"
            >

              <label
                className="
flex
items-center
gap-3
cursor-pointer
"
              >

                <input
                  type="checkbox"
                  name="isactive"
                  checked={form.isactive}
                  onChange={handleChange}
                  className="
w-4
h-4
accent-slate-700
"
                />

                <span
                  className="
text-sm
font-medium
text-slate-700
"
                >
                  User Aktif
                </span>

              </label>

            </div>

          </div>

          {/* FOOTER */}
          <div
            className="
border-t
border-slate-200
bg-white
px-6
py-4
flex
justify-end
gap-3
"
          >

            <button
              type="button"
              onClick={onClose}
              className="
px-5
py-2
rounded-md
border
border-slate-300
bg-white
text-slate-700
font-medium
hover:bg-slate-100
transition
"
            >
              Batal
            </button>

            <button
              type="submit"
              className="
px-6
py-2
rounded-md
bg-slate-800
text-white
font-medium
hover:bg-slate-900
transition
"
            >
              {editData
                ? "Update User"
                : "Simpan User"}
            </button>

          </div>

        </form>

      </div>

    </div>

  );

}