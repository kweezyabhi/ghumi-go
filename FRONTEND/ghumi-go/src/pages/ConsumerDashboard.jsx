import { useState } from "react";
import { Search, Star, MapPin } from "lucide-react";
import bikes from "../data/mockData";
import BookingModal from "../components/BookingModal";

function ConsumerDashboard() {
  const [search, setSearch] = useState("");
  const [selectedBike, setSelectedBike] = useState(null);

  const filteredBikes = bikes.filter((bike) =>
    bike.make_model
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 pt-20">

      {/* HEADER */}
      <section className="bg-gray-950 px-5 py-10 text-white sm:px-8">

        <div className="mx-auto max-w-7xl">

          <p className="text-sm font-semibold text-indigo-400">
            RENTER DASHBOARD
          </p>

          <h1 className="mt-2 text-3xl font-black">
            Find your next ride
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Browse verified bikes available around campus.
          </p>

          {/* SEARCH */}
          <div className="mt-7 flex max-w-2xl items-center gap-3 rounded-2xl bg-white p-2">

            <Search
              size={20}
              className="ml-3 text-gray-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search bike model..."
              className="w-full bg-transparent py-3 text-sm text-gray-900 outline-none"
            />

          </div>

        </div>

      </section>

      {/* CONTENT */}
      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">

        <div className="mb-6 flex items-center justify-between">

          <div>
            <h2 className="text-xl font-black text-gray-900">
              Available Bikes
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {filteredBikes.length} bikes found
            </p>
          </div>

          <button className="hidden rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold sm:block">
            Filter
          </button>

        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {filteredBikes.map((bike) => (
            <div
              key={bike.id}
              className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm"
            >

              <img
                src={bike.image}
                alt={bike.make_model}
                className="h-52 w-full object-cover"
              />

              <div className="p-5">

                <div className="flex justify-between gap-2">

                  <h3 className="font-bold">
                    {bike.make_model}
                  </h3>

                  <span className="flex items-center gap-1 text-xs font-bold text-yellow-600">
                    <Star
                      size={13}
                      fill="currentColor"
                    />
                    {bike.owner_rating}
                  </span>

                </div>

                <p className="mt-2 flex items-center gap-1 text-sm text-gray-500">
                  <MapPin size={15} />
                  {bike.pickup_location}
                </p>

                <div className="mt-4 flex justify-between">

                  <div>
                    <span className="font-black">
                      ₹{bike.daily_rate}
                    </span>

                    <span className="text-xs text-gray-400">
                      /day
                    </span>
                  </div>

                  <span className="text-sm text-gray-500">
                    ₹{bike.hourly_rate}/hr
                  </span>

                </div>

                <button
                  onClick={() => setSelectedBike(bike)}
                  className="mt-5 w-full rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white hover:bg-indigo-700"
                >
                  Request to Book
                </button>

              </div>
            </div>
          ))}

        </div>

      </main>

      {/* BOOKING MODAL */}
      {selectedBike && (
        <BookingModal
          bike={selectedBike}
          onClose={() => setSelectedBike(null)}
        />
      )}

    </div>
  );
}

export default ConsumerDashboard;
