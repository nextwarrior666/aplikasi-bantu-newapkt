"use client";

import {
  useState,
} from "react";

export default function UserLoginResetPasswordModal({

  isOpen,
  onClose,
  onSave,
  user,

}) {

  const [password, setPassword] =
    useState("");

  if (!isOpen)
    return null;

  function handleSubmit(e) {

    e.preventDefault();

    onSave(password);

    setPassword("");

  }

  return (

    <div
      className="
      fixed
      inset-0
      bg-black/40
      flex
      items-center
      justify-center
      z-50
      "
    >

      <div
        className="
        bg-white
        rounded-xl
        w-[400px]
        shadow-xl
        "
      >

        <form
          onSubmit={
            handleSubmit
          }
        >

          <div className="p-5 border-b">

            <h2 className="text-lg font-semibold">
              Reset Password User
            </h2>

            <p className="text-sm text-slate-500">
              Username : {user?.username}
            </p>

            <p className="text-sm text-slate-500">
              Nama : {user?.nama}
            </p>

          </div>

          <div
            className="
            p-5
            "
          >

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              placeholder="Password Baru"
              className="
              w-full
              border
              rounded-lg
              px-3
              py-2
              "
            />

          </div>

          <div
            className="
            p-5
            border-t
            flex
            justify-end
            gap-2
            "
          >

            <button
              type="button"
              onClick={onClose}
              className="
              border
              px-4
              py-2
              rounded-lg
              "
            >
              Cancel
            </button>

            <button
              type="submit"
              className="
              bg-blue-600
              text-white
              px-4
              py-2
              rounded-lg
              "
            >
              Reset
            </button>

          </div>

        </form>

      </div>

    </div>

  );

}