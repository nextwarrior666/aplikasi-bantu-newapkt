"use client";

import UserLoginFilter from "./UserLoginFilter";
import UserLoginTable from "./UserLoginTable";
import UserLoginPagination from "./UserLoginPagination";

export default function UserLoginCard(props) {

  return (

    <div
      className="
      bg-white
      rounded-2xl
      shadow-sm
      border
      border-slate-200
      overflow-hidden
      "
    >

      <UserLoginFilter
        search={props.search}
        setSearch={
          props.setSearch
        }
        rowsPerPage={
          props.rowsPerPage
        }
        setRowsPerPage={
          props.setRowsPerPage
        }
        setCurrentPage={
          props.setCurrentPage
        }
      />

      <UserLoginTable
        currentUsers={
          props.currentUsers
        }
        handleEdit={
          props.handleEdit
        }
        handleDelete={
          props.handleDelete
        }
        handleResetPassword={
          props.handleResetPassword
        }
      />

      <UserLoginPagination
        currentPage={
          props.currentPage
        }
        totalPages={
          props.totalPages
        }
        setCurrentPage={
          props.setCurrentPage
        }
      />

    </div>

  );

}