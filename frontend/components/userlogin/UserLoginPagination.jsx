"use client";

export default function UserLoginPagination({

  currentPage,
  totalPages,
  setCurrentPage,

}) {

  if (totalPages <= 1)
    return null;

  return (

    <div
      className="
      px-6
      py-4
      border-t
      border-slate-200
      flex
      justify-between
      items-center
      "
    >

      <div
        className="
        text-sm
        text-slate-500
        "
      >
        Page {currentPage} of {totalPages}
      </div>

      <div
        className="
        flex
        gap-2
        "
      >

        <button
          disabled={currentPage === 1}
          onClick={() =>
            setCurrentPage(
              currentPage - 1
            )
          }
          className="
          px-4
          py-2
          border
          rounded-lg
          disabled:opacity-50
          "
        >
          Previous
        </button>

        <button
          disabled={
            currentPage === totalPages
          }
          onClick={() =>
            setCurrentPage(
              currentPage + 1
            )
          }
          className="
          px-4
          py-2
          border
          rounded-lg
          disabled:opacity-50
          "
        >
          Next
        </button>

      </div>

    </div>

  );

}