import {
  X,
  MapPin,
  Star,
  Gauge,
  Fuel,
  Settings,
  Phone,
  MessageCircle,
} from "lucide-react";
import { formatCurrency } from "../utils/formatters";
import { openWhatsApp } from "../utils/whatsapp";

export default function BikeDetailsModal({
  bike,
  onClose,
  onBook,
  onChat,
}) {
  if (!bike) return null;

  return (
    <div className="fixed inset-0 z-[90] overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">
      <div className="mx-auto my-6 max-w-4xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-950">
        <div className="relative">
          <img
            src={bike.image_urls?.[0]}
            alt={bike.make_model}
            className="h-64 w-full object-cover sm:h-80"
          />

          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full bg-black/60 p-2 text-white backdrop-blur"
          >
            <X />
          </button>
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-400">
                  Available
                </span>

                <span className="flex items-center gap-1 text-sm text-slate-400">
                  <Star
                    size={14}
                    className="fill-yellow-400 text-yellow-400"
                  />
                  {bike.owner?.rating}
                </span>
              </div>

              <h2 className="text-2xl font-black text-white sm:text-3xl">
                {bike.make_model}
              </h2>

              <div className="mt-2 flex items-center gap-2 text-sm text-slate-400">
                <MapPin size={16} className="text-cyan-400" />
                {bike.pickup_location}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() =>
                  openWhatsApp(
                    bike.owner?.phone,
                    `Hi ${bike.owner?.name}, I am interested in renting your ${bike.make_model} on GHUMI.`
                  )
                }
                className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-bold text-emerald-400"
              >
                <Phone size={17} />
                WhatsApp
              </button>

              <button
                onClick={onChat}
                className="flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-3 text-sm font-bold text-white"
              >
                <MessageCircle size={17} />
                Chat
              </button>
            </div>
          </div>

          <p className="mt-6 leading-7 text-slate-400">
            {bike.description}
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Specification
              icon={<Gauge size={18} />}
              label="Engine"
              value={bike.specifications?.engine}
            />

            <Specification
              icon={<Gauge size={18} />}
              label="Mileage"
              value={bike.specifications?.mileage}
            />

            <Specification
              icon={<Settings size={18} />}
              label="Transmission"
              value={bike.specifications?.transmission}
            />

            <Specification
              icon={<Fuel size={18} />}
              label="Fuel"
              value={bike.specifications?.fuel}
            />
          </div>

          <div className="mt-7 rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500">
                  Bike Owner
                </p>

                <p className="mt-1 font-bold text-white">
                  {bike.owner?.name}
                </p>
              </div>

              <div className="text-right">
                <p className="text-xs text-slate-500">
                  Starting from
                </p>

                <p className="mt-1 text-xl font-black text-cyan-400">
                  {formatCurrency(bike.hourly_rate)}
                  <span className="text-xs font-normal text-slate-500">
                    /hr
                  </span>
                </p>
              </div>
            </div>

            <button
              onClick={onBook}
              className="mt-5 w-full rounded-xl bg-cyan-400 py-3.5 font-black text-slate-950 transition hover:bg-cyan-300"
            >
              Request to Book
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Specification({ icon, label, value }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
      <div className="text-cyan-400">{icon}</div>

      <p className="mt-3 text-xs text-slate-500">
        {label}
      </p>

      <p className="mt-1 text-sm font-bold text-white">
        {value || "N/A"}
      </p>
    </div>
  );
}