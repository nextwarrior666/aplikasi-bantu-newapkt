export default function AppuserPagination({
  currentPage,
  totalPages,
  setCurrentPage,
  startIndex,
  endIndex,
  users,
}) {

  return (
    <div className="px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-gray-500">

      <span>
        Showing
        {" "}
        {startIndex + 1}
        {" "}to{" "}
        {Math.min(endIndex, users.length)}
        {" "}of{" "}
        {users.length}
        {" "}users
      </span>

      <div className="flex items-center gap-2">

        <button
          disabled={currentPage === 1}
          onClick={() =>
            setCurrentPage(currentPage - 1)
          }
          className="border border-gray-300 px-4 py-1 rounded hover:bg-gray-100 disabled:opacity-50"
        >
          Prev
        </button>

        <span className="bg-blue-600 text-white px-4 py-1 rounded">
          {currentPage}
        </span>

        <button
          disabled={
            currentPage === totalPages
          }
          onClick={() =>
            setCurrentPage(currentPage + 1)
          }
          className="border border-gray-300 px-4 py-1 rounded hover:bg-gray-100 disabled:opacity-50"
        >
          Next
        </button>

      </div>
    </div>
  );
}