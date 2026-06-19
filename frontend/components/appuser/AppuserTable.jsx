"use client";

export default function AppuserTable({
  currentUsers,
  handleDetail,
  handleEdit,
  handleDelete,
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

            <th className="px-4 py-4 text-left">
              No
            </th>

            <th className="px-4 py-4 text-center">
              Action
            </th>

            <th className="px-4 py-4 text-left">
              Username
            </th>

            <th className="px-4 py-4 text-left">
              IAM Username
            </th>

            <th className="px-4 py-4 text-left">
              Email
            </th>

            <th className="px-4 py-4 text-left">
              Employee Name
            </th>

            <th className="px-4 py-4 text-left">
              NIP
            </th>

            <th className="px-4 py-4 text-left">
              Phone
            </th>

            <th className="px-4 py-4 text-center">
              Position
            </th>

            <th className="px-4 py-4 text-center">
              Unit
            </th>

            <th className="px-4 py-4 text-center">
              Active
            </th>

            <th className="px-4 py-4 text-center">
              Login
            </th>

          </tr>

        </thead>

        <tbody>

          {currentUsers.length === 0 ? (

            <tr>

              <td
                colSpan={12}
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
                  key={
                    user.userid
                  }
                  className={`
                    border-b
                    border-slate-200
                    hover:bg-slate-50
                    transition
                    ${
                      index % 2 === 0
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
                      items-center
                      justify-center
                      gap-2
                      "
                    >

                      <button
                        onClick={() =>
                          handleDetail(
                            user
                          )
                        }
                        className="
                        bg-slate-600
                        hover:bg-slate-700
                        text-white
                        px-3
                        py-1
                        rounded-md
                        text-xs
                        transition
                        "
                      >
                        Detail
                      </button>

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
                        transition
                        "
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(
                            user.userid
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
                        transition
                        "
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                  <td className="px-4 py-3">
                    {user.username}
                  </td>

                  <td className="px-4 py-3">
                    {user.iam_username}
                  </td>

                  <td className="px-4 py-3">
                    {user.email}
                  </td>

                  <td className="px-4 py-3">
                    {user.employeename}
                  </td>

                  <td className="px-4 py-3">
                    {user.nip}
                  </td>

                  <td className="px-4 py-3">
                    {user.phone}
                  </td>

                  <td className="px-4 py-3 text-center">
                    {user.positionid}
                  </td>

                  <td className="px-4 py-3 text-center">
                    {user.unitid}
                  </td>

                  <td className="px-4 py-3 text-center">

                    {user.isactive ? (

                      <span
                        className="
                        inline-flex
                        px-3
                        py-1
                        rounded-full
                        text-xs
                        bg-green-100
                        text-green-700
                        "
                      >
                        Active
                      </span>

                    ) : (

                      <span
                        className="
                        inline-flex
                        px-3
                        py-1
                        rounded-full
                        text-xs
                        bg-red-100
                        text-red-700
                        "
                      >
                        Inactive
                      </span>

                    )}

                  </td>

                  <td className="px-4 py-3 text-center">

                    {user.islogin ? (

                      <span
                        className="
                        inline-flex
                        px-3
                        py-1
                        rounded-full
                        text-xs
                        bg-blue-100
                        text-blue-700
                        "
                      >
                        Online
                      </span>

                    ) : (

                      <span
                        className="
                        inline-flex
                        px-3
                        py-1
                        rounded-full
                        text-xs
                        bg-slate-100
                        text-slate-700
                        "
                      >
                        Offline
                      </span>

                    )}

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