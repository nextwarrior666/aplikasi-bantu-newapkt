"use client";

export default function UserLoginTable({

  currentUsers = [],

  handleEdit,
  handleDelete,
  handleResetPassword,

}) {

  return (

    <div
      className="
      overflow-x-auto
      "
    >

      <table
        className="
        w-full
        text-sm
        "
      >

        <thead>

          <tr
            className="
            bg-gradient-to-r
            from-slate-800
            to-slate-700
            text-white
            "
          >

            <th className="px-4 py-4">
              No
            </th>

            <th className="px-4 py-4">
              Action
            </th>

            <th className="px-4 py-4">
              User ID
            </th>

            <th className="px-4 py-4">
              Username
            </th>

            <th className="px-4 py-4">
              Nama
            </th>

            <th className="px-4 py-4">
              Role
            </th>

          </tr>

        </thead>

        <tbody>

          {currentUsers.length === 0 ? (

            <tr>

              <td
                colSpan={6}
                className="
                text-center
                py-10
                text-slate-500
                "
              >
                Data tidak ditemukan
              </td>

            </tr>

          ) : (

            currentUsers.map(
              (
                user,
                index
              ) => (

                <tr
                  key={user.id}
                  className={`
                    border-b
                    border-slate-200
                    hover:bg-slate-50
                    ${index % 2 === 0
                      ? "bg-white"
                      : "bg-slate-50"
                    }
                  `}
                >

                  <td className="px-4 py-3">
                    {index + 1}
                  </td>

                  <td className="px-4 py-3">

                    <div
                      className="
                      flex
                      gap-2
                      "
                    >

                      <button
                        onClick={() =>
                          handleEdit(
                            user
                          )
                        }
                        className="
                        bg-amber-500
                        hover:bg-amber-600
                        text-white
                        px-3
                        py-1
                        rounded-md
                        text-xs
                        "
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleResetPassword(
                            user
                          )
                        }
                        className="
                        bg-blue-600
                        hover:bg-blue-700
                        text-white
                        px-3
                        py-1
                        rounded-md
                        text-xs
                        "
                      >
                        Reset
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(
                            user.id
                          )
                        }
                        className="
                        bg-red-500
                        hover:bg-red-600
                        text-white
                        px-3
                        py-1
                        rounded-md
                        text-xs
                        "
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                  <td className="px-4 py-3">
                    {user.userid}
                  </td>

                  <td className="px-4 py-3">
                    {user.username}
                  </td>

                  <td className="px-4 py-3">
                    {user.nama}
                  </td>

                  <td className="px-4 py-3">

                    <span
                      className={`
    px-3 py-1
    rounded-full
    text-xs
    font-medium
    ${user.role === "admin"
                          ? "bg-red-100 text-red-700"
                          : user.role === "user"
                            ? "bg-blue-100 text-blue-700"
                            : user.role === "manager"
                              ? "bg-green-100 text-green-700"
                              : "bg-slate-200 text-slate-700"
                        }
  `}
                    >
                      {user.role}
                    </span>

                  </td>

                </tr>

              )
            )

          )}

        </tbody>

      </table>

    </div>

  );

}