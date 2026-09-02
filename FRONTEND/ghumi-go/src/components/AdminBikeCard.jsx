import { Bike } from "lucide-react";

function AdminBikeCard({ bike }) {
  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Bike size={21} />
            </div>

            <div>
              <h3 className="font-bold">
                {bike}
              </h3>

              <p className="text-sm text-gray-500">
                Listing approval pending
              </p>
            </div>

          </div>

          <div className="mt-4 flex flex-wrap gap-2">

            <button className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold">
              View RC
            </button>

            <button className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold">
              View NOC
            </button>

            <button className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold">
              View Photos
            </button>

            <button className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold">
              View Payment
            </button>

          </div>

        </div>

        <div className="flex gap-3">

          <button className="rounded-xl bg-green-600 px-4 py-3 text-sm font-bold text-white">
            Approve Listing
          </button>

          <button className="rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-600">
            Reject
          </button>

        </div>

      </div>

    </div>
  );
}

export default AdminBikeCard;
