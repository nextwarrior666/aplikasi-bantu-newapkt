import AppuserFilter from "./AppuserFilter";
import AppuserTable from "./AppuserTable";
import AppuserPagination from "./AppuserPagination";

export default function AppuserCard(props) {

  return (

    <div
      className="
      bg-white
      rounded-2xl
      border
      border-slate-200
      shadow-sm
      overflow-hidden
      "
    >

      <AppuserFilter
        search={props.search}
        setSearch={props.setSearch}
        rowsPerPage={props.rowsPerPage}
        setRowsPerPage={props.setRowsPerPage}
        setCurrentPage={props.setCurrentPage}
      />

      {props.loading ? (

        <div
          className="
          p-10
          text-center
          text-slate-500
          "
        >
          Loading...
        </div>

      ) : (

        <AppuserTable
          currentUsers={
            props.currentUsers
          }
          handleDetail={
            props.handleDetail
          }
          handleEdit={
            props.handleEdit
          }
          handleDelete={
            props.handleDelete
          }
        />

      )}

      {!props.loading && (

        <AppuserPagination
          currentPage={
            props.currentPage
          }
          totalPages={
            props.totalPages
          }
          setCurrentPage={
            props.setCurrentPage
          }
          startIndex={
            props.startIndex
          }
          endIndex={Math.min(
            props.endIndex,
            props.filteredUsers.length
          )}
          users={
            props.filteredUsers
          }
        />

      )}

    </div>

  );

}