

function AdminUserCard({ name }) {
  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div className="flex items-center gap-4">

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 font-black text-indigo-600">
            {name.charAt(0)}
          </div>

          <div>

            <h3 className="font-bold">
              {name}
            </h3>

            <p className="text-sm text-gray-500">
              Renter verification pending
            </p>

          </div>

        </div>

        <div className="flex gap-3">

          <button className="rounded-xl border px-4 py-2 text-sm font-semibold">
            View Aadhaar
          </button>

          <button className="rounded-xl border px-4 py-2 text-sm font-semibold">
            View License
          </button>

          <button className="rounded-xl bg-green-600 px-4 py-2 text-sm font-bold text-white">
            Approve
          </button>

          <button className="rounded-xl bg-red-50 px-4 py-2 text-sm font-bold text-red-600">
            Reject
          </button>

        </div>

      </div>

    </div>
  );
}

export default AdminUserCard;
