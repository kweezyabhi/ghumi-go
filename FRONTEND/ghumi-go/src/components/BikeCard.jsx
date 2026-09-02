import { Link } from "react-router-dom";
import { Star, MapPin, ArrowRight } from "lucide-react";

function BikeCard({ bike }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">

      <div className="relative">

        <img
          src={bike.image}
          alt={bike.make_model}
          className="h-52 w-full object-cover"
        />

        <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-green-600 shadow">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          Available
        </div>

      </div>

      <div className="p-5">

        <div className="flex items-start justify-between gap-2">

          <div>
            <h3 className="font-bold text-gray-900">
              {bike.make_model}
            </h3>

            <p className="mt-1 text-xs text-gray-400">
              {bike.license_plate}
            </p>
          </div>

          <div className="flex items-center gap-1 text-xs font-bold text-yellow-600">
            <Star
              size={13}
              fill="currentColor"
            />

            {bike.owner_rating}
          </div>

        </div>

        <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
          <MapPin
            size={16}
            className="text-indigo-500"
          />

          {bike.pickup_location}
        </div>

        <div className="mt-4 flex items-center justify-between">

          <div>
            <span className="text-lg font-black text-gray-900">
              ₹{bike.daily_rate}
            </span>

            <span className="text-xs text-gray-400">
              /day
            </span>
          </div>

          <span className="text-xs text-gray-500">
            ₹{bike.hourly_rate}/hr
          </span>

        </div>

        <Link
          to="/consumer"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 py-3 text-sm font-bold text-white transition hover:bg-indigo-600"
        >
          View Bike
          <ArrowRight size={16} />
        </Link>

      </div>
    </div>
  );
}

export default BikeCard;
