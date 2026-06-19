"use client";

export default function AppUserDetailModal({
  isOpen,
  onClose,
  user,
}) {

  if (!isOpen || !user)
    return null;

  const DetailItem = ({
    label,
    value,
  }) => (

    <div
      className="
      grid
      grid-cols-12
      gap-3
      py-2
      border-b
      border-slate-100
      "
    >

      <div
        className="
        col-span-4
        text-slate-500
        font-medium
        "
      >
        {label}
      </div>

      <div
        className="
        col-span-8
        text-slate-800
        break-all
        "
      >
        {value || "-"}
      </div>

    </div>

  );

  return (

    <div
      className="
      fixed
      inset-0
      bg-black/50
      backdrop-blur-sm
      flex
      items-center
      justify-center
      z-50
      p-4
      "
    >

      <div
        className="
        bg-slate-50
        rounded-2xl
        shadow-2xl
        w-full
        max-w-6xl
        max-h-[95vh]
        overflow-hidden
        "
      >

        {/* HEADER */}

        <div
          className="
          bg-gradient-to-r
          from-slate-800
          to-slate-700
          border-b
          border-slate-700
          px-8
          py-5
          "
        >

          <h2
            className="
            text-2xl
            font-bold
            text-white
            "
          >
            Detail App User
          </h2>

          <p
            className="
            text-slate-300
            text-sm
            mt-1
            "
          >
            Informasi lengkap user aplikasi
          </p>

        </div>

        {/* BODY */}

        <div
          className="
          p-6
          overflow-y-auto
          max-h-[75vh]
          "
        >

          {/* PROFILE */}

          <div
            className="
            bg-white
            rounded-xl
            border
            border-slate-200
            p-6
            mb-6
            "
          >

            <div
              className="
              flex
              flex-col
              md:flex-row
              items-center
              gap-5
              "
            >

              <div
                className="
                w-20
                h-20
                rounded-full
                bg-slate-700
                text-white
                flex
                items-center
                justify-center
                text-3xl
                font-bold
                "
              >
                {user.username
                  ?.charAt(0)
                  ?.toUpperCase()}
              </div>

              <div
                className="
                flex-1
                "
              >

                <h3
                  className="
                  text-2xl
                  font-bold
                  text-slate-800
                  "
                >
                  {user.employeename}
                </h3>

                <p
                  className="
                  text-slate-500
                  "
                >
                  @{user.username}
                </p>

                <div
                  className="
                  flex
                  flex-wrap
                  gap-2
                  mt-3
                  "
                >

                  <span
                    className={`
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-medium
                    ${
                      user.isactive
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }
                    `}
                  >
                    {user.isactive
                      ? "ACTIVE"
                      : "INACTIVE"}
                  </span>

                  <span
                    className={`
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-medium
                    ${
                      user.islogin
                        ? "bg-blue-100 text-blue-700"
                        : "bg-slate-100 text-slate-700"
                    }
                    `}
                  >
                    {user.islogin
                      ? "ONLINE"
                      : "OFFLINE"}
                  </span>

                </div>

              </div>

            </div>

          </div>

          {/* GRID */}

          <div
            className="
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-6
            "
          >

            {/* USER INFO */}

            <div
              className="
              bg-white
              rounded-xl
              border
              border-slate-200
              p-5
              "
            >

              <h3
                className="
                text-lg
                font-semibold
                text-slate-700
                mb-4
                "
              >
                User Information
              </h3>

              <DetailItem
                label="Username"
                value={user.username}
              />

              <DetailItem
                label="IAM Username"
                value={user.iam_username}
              />

              <DetailItem
                label="Employee Name"
                value={user.employeename}
              />

              <DetailItem
                label="NIP"
                value={user.nip}
              />

              <DetailItem
                label="Email"
                value={user.email}
              />

              <DetailItem
                label="Phone"
                value={user.phone}
              />

              <DetailItem
                label="Mobile"
                value={user.mobile}
              />

              <DetailItem
                label="Address"
                value={user.address}
              />

            </div>

            {/* ORGANIZATION */}

            <div
              className="
              bg-white
              rounded-xl
              border
              border-slate-200
              p-5
              "
            >

              <h3
                className="
                text-lg
                font-semibold
                text-slate-700
                mb-4
                "
              >
                Organization
              </h3>

              <DetailItem
                label="Position ID"
                value={user.positionid}
              />

              <DetailItem
                label="Unit ID"
                value={user.unitid}
              />

              <DetailItem
                label="Unit Type ID"
                value={user.unittypeid}
              />

              <DetailItem
                label="Domain"
                value={user.domain}
              />

              <DetailItem
                label="Default Tab"
                value={user.defaulttab}
              />

            </div>

            {/* SYSTEM */}

            <div
              className="
              bg-white
              rounded-xl
              border
              border-slate-200
              p-5
              "
            >

              <h3
                className="
                text-lg
                font-semibold
                text-slate-700
                mb-4
                "
              >
                System Information
              </h3>

              <DetailItem
                label="User ID"
                value={user.userid}
              />

              <DetailItem
                label="IMEI"
                value={user.no_imei}
              />

              <DetailItem
                label="Created By"
                value={user.createby}
              />

              <DetailItem
                label="Updated By"
                value={user.updateby}
              />

              <DetailItem
                label="Create Date"
                value={user.createdate}
              />

              <DetailItem
                label="Update Date"
                value={user.updatedate}
              />

            </div>

            {/* LOGIN */}

            <div
              className="
              bg-white
              rounded-xl
              border
              border-slate-200
              p-5
              "
            >

              <h3
                className="
                text-lg
                font-semibold
                text-slate-700
                mb-4
                "
              >
                Login Information
              </h3>

              <DetailItem
                label="Last Login"
                value={user.waktu_login}
              />

              <DetailItem
                label="Last Logout"
                value={user.waktu_logout}
              />

              <DetailItem
                label="Password Change"
                value={user.passwordchangedate}
              />

            </div>

          </div>

        </div>

        {/* FOOTER */}

        <div
          className="
          bg-white
          border-t
          border-slate-200
          px-6
          py-4
          flex
          justify-end
          "
        >

          <button
            onClick={onClose}
            className="
            px-5
            py-2
            rounded-lg
            bg-slate-800
            hover:bg-slate-900
            text-white
            transition
            "
          >
            Tutup
          </button>

        </div>

      </div>

    </div>

  );

}