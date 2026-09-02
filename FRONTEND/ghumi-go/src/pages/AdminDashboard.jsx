import { useState } from "react";
import { LayoutDashboard, Users, Bike, IndianRupee } from "lucide-react";
import DashboardStat from "../components/DashboardStat";
import AdminUserCard from "../components/AdminUserCard";
import AdminBikeCard from "../components/AdminBikeCard";

function AdminDashboard() {
  const [tab, setTab] = useState("users");

  return (
    <div className="min-h-screen bg-gray-100 pt-20">

      {/* ADMIN HEADER */}
      <section className="bg-gray-950 px-5 py-10 text-white sm:px-8">

        <div className="mx-auto max-w-7xl">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600">
              <LayoutDashboard size={22} />
            </div>

            <div>

              <p className="text-xs font-bold uppercase text-indigo-400">
                Secret Panel
              </p>

              <h1 className="text-2xl font-black">
                Admin Dashboard
              </h1>

            </div>

          </div>

        </div>

      </section>

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">

        {/* STATS */}
        <div className="grid gap-4 sm:grid-cols-3">

          <DashboardStat
            title="Pending Users"
            value="12"
            icon={<Users size={21} />}
          />

          <DashboardStat
            title="Pending Listings"
            value="7"
            icon={<Bike size={21} />}
          />

          <DashboardStat
            title="Platform Revenue"
            value="₹12,450"
            icon={<IndianRupee size={21} />}
          />

        </div>

        {/* TABS */}
        <div className="mt-10 flex gap-2 rounded-2xl bg-white p-2 shadow-sm">

          <button
            onClick={() => setTab("users")}
            className={`flex-1 rounded-xl px-4 py-3 text-sm font-bold ${
              tab === "users"
                ? "bg-indigo-600 text-white"
                : "text-gray-500"
            }`}
          >
            User Verification
          </button>

          <button
            onClick={() => setTab("bikes")}
            className={`flex-1 rounded-xl px-4 py-3 text-sm font-bold ${
              tab === "bikes"
                ? "bg-indigo-600 text-white"
                : "text-gray-500"
            }`}
          >
            Vehicle Approvals
          </button>

        </div>

        {/* USERS */}
        {tab === "users" && (
          <div className="mt-6 space-y-4">

            <AdminUserCard name="Aman Verma" />

            <AdminUserCard name="Priya Sharma" />

            <AdminUserCard name="Rohan Gupta" />

          </div>
        )}

        {/* BIKES */}
        {tab === "bikes" && (
          <div className="mt-6 space-y-4">

            <AdminBikeCard
              bike="Honda Activa 6G"
            />

            <AdminBikeCard
              bike="TVS Ntorq 125"
            />

          </div>
        )}

      </main>
    </div>
  );
}

export default AdminDashboard;
