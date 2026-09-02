import { useState } from "react";
import { Bike, CalendarDays, IndianRupee, Plus, User, CheckCircle2, XCircle } from "lucide-react";
import bikes from "../data/mockData";
import DashboardStat from "../components/DashboardStat";
import AddBikeModal from "../components/AddBikeModal";

function HostDashboard() {
  const [showAddBike, setShowAddBike] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 pt-20">

      <section className="bg-gray-950 px-5 py-10 text-white sm:px-8">

        <div className="mx-auto max-w-7xl">

          <p className="text-sm font-bold text-indigo-400">
            HOST DASHBOARD
          </p>

          <h1 className="mt-2 text-3xl font-black">
            Manage your bikes
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            List your bike and earn by renting it to students.
          </p>

        </div>

      </section>

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">

        {/* STATS */}
        <div className="grid gap-4 sm:grid-cols-3">

          <DashboardStat
            title="Listed Bikes"
            value="2"
            icon={<Bike size={21} />}
          />

          <DashboardStat
            title="Active Rentals"
            value="1"
            icon={<CalendarDays size={21} />}
          />

          <DashboardStat
            title="Total Earnings"
            value="₹4,850"
            icon={<IndianRupee size={21} />}
          />

        </div>

        {/* HEADER */}
        <div className="mt-10 flex items-center justify-between">

          <div>
            <h2 className="text-xl font-black">
              My Listings
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Manage your listed vehicles.
            </p>
          </div>

          <button
            onClick={() => setShowAddBike(true)}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white"
          >
            <Plus size={17} />
            Add Bike
          </button>

        </div>

        {/* LISTINGS */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">

          {bikes.slice(0, 2).map((bike) => (
            <div
              key={bike.id}
              className="flex gap-4 rounded-3xl border border-gray-100 bg-white p-4 shadow-sm"
            >

              <img
                src={bike.image}
                alt={bike.make_model}
                className="h-32 w-32 rounded-2xl object-cover"
              />

              <div className="flex-1">

                <div className="flex justify-between">

                  <h3 className="font-bold">
                    {bike.make_model}
                  </h3>

                  <span className="rounded-full bg-green-50 px-2 py-1 text-xs font-bold text-green-600">
                    Active
                  </span>

                </div>

                <p className="mt-2 text-sm text-gray-500">
                  ₹{bike.daily_rate}/day
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  {bike.pickup_location}
                </p>

                <div className="mt-4 flex gap-2">

                  <button className="rounded-lg border px-3 py-2 text-xs font-semibold">
                    Edit
                  </button>

                  <button className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold">
                    Inactive
                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>

        {/* REQUESTS */}
        <div className="mt-10">

          <h2 className="text-xl font-black">
            Incoming Requests
          </h2>

          <div className="mt-5 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                  <User size={20} />
                </div>

                <div>
                  <p className="font-bold">
                    Sarthak Jain
                  </p>

                  <p className="text-xs text-gray-500">
                    Honda Activa · Tomorrow · 10:00 AM
                  </p>
                </div>

              </div>

              <div className="flex gap-2">

                <button className="flex items-center gap-1 rounded-xl bg-green-600 px-4 py-2.5 text-xs font-bold text-white">
                  <CheckCircle2 size={15} />
                  Approve
                </button>

                <button className="flex items-center gap-1 rounded-xl bg-red-50 px-4 py-2.5 text-xs font-bold text-red-600">
                  <XCircle size={15} />
                  Decline
                </button>

              </div>

            </div>

          </div>

        </div>

      </main>

      {showAddBike && (
        <AddBikeModal
          onClose={() => setShowAddBike(false)}
        />
      )}

    </div>
  );
}

export default HostDashboard;
