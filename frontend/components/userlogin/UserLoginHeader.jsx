"use client";

export default function UserLoginHeader({
  onAdd,
}) {

  return (

    <div
      className="
      flex
      items-center
      justify-between
      "
    >

      <div>

        <h1
          className="
          text-2xl
          font-bold
          text-slate-800
          "
        >
          User Login Management
        </h1>

        <p
          className="
          text-sm
          text-slate-500
          mt-1
          "
        >
          Manage user login application
        </p>

      </div>

      <button
        onClick={onAdd}
        className="
        bg-slate-800
        hover:bg-slate-900
        text-white
        px-5
        py-2.5
        rounded-lg
        shadow-sm
        transition
        "
      >
        + Tambah User
      </button>

    </div>

  );

}