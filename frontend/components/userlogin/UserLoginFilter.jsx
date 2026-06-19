"use client";

export default function UserLoginFilter({

  search,
  setSearch,

  rowsPerPage,
  setRowsPerPage,

  setCurrentPage,

}) {

  return (

    <div
      className="
      px-6
      py-4
      border-b
      border-slate-200
      flex
      flex-col
      lg:flex-row
      lg:justify-between
      gap-4
      "
    >

      <div>

        <h2
          className="
          text-lg
          font-semibold
          text-slate-700
          "
        >
          User Login
        </h2>

        <p
          className="
          text-sm
          text-slate-500
          "
        >
          Daftar user login aplikasi
        </p>

      </div>

      <div
        className="
        flex
        gap-3
        "
      >

        <input
          type="text"
          value={search}
          placeholder="Search..."
          onChange={(e) => {

            setSearch(
              e.target.value
            );

            setCurrentPage(1);

          }}
          className="
          border
          border-slate-300
          rounded-xl
          px-4
          py-2
          "
        />

        <select
          value={rowsPerPage}
          onChange={(e) => {

            setRowsPerPage(
              Number(
                e.target.value
              )
            );

            setCurrentPage(1);

          }}
          className="
          border
          border-slate-300
          rounded-xl
          px-4
          py-2
          "
        >

          <option value={10}>
            10
          </option>

          <option value={20}>
            20
          </option>

          <option value={50}>
            50
          </option>

          <option value={100}>
            100
          </option>

        </select>

      </div>

    </div>

  );

}