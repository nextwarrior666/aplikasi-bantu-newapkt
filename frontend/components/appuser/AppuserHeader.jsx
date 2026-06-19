export default function AppuserHeader({
  onAdd,
}) {
  return (
    <div className="flex items-center justify-between mb-6">

      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          User Profile Manager
        </h1>
      </div>

      {/* <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow"
       onClick={onAdd}>
       
        + Add User
      </button> */}

    </div>
  );
}