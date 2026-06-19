"use client";

export default function UserLoginDetailModal({
  isOpen,
  onClose,
  user,
}) {

  if (!isOpen) return null;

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
        w-[500px]
        shadow-xl
        "
      >

        <div
          className="
          px-6
          py-4
          border-b
          "
        >

          <h2
            className="
            text-xl
            font-semibold
            "
          >
            Detail User Login
          </h2>

        </div>

        <div
          className="
          p-6
          space-y-4
          "
        >

          <div>

            <label
              className="
              text-sm
              text-slate-500
              "
            >
              User ID
            </label>

            <div
              className="
              font-medium
              "
            >
              {user?.userid}
            </div>

          </div>

          <div>

            <label
              className="
              text-sm
              text-slate-500
              "
            >
              Username
            </label>

            <div
              className="
              font-medium
              "
            >
              {user?.username}
            </div>

          </div>

          <div>

            <label
              className="
              text-sm
              text-slate-500
              "
            >
              Nama
            </label>

            <div
              className="
              font-medium
              "
            >
              {user?.nama}
            </div>

          </div>

          <div>

            <label
              className="
              text-sm
              text-slate-500
              "
            >
              Role
            </label>

            <div
              className="
              font-medium
              "
            >
              {user?.role}
            </div>

          </div>

        </div>

        <div
          className="
          border-t
          px-6
          py-4
          flex
          justify-end
          "
        >

          <button
            onClick={onClose}
            className="
            bg-slate-700
            hover:bg-slate-800
            text-white
            px-4
            py-2
            rounded-lg
            "
          >
            Close
          </button>

        </div>

      </div>

    </div>

  );

}