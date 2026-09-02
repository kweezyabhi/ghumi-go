import { useState } from "react";
import {
  X,
  Calendar,
  Clock,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useBikes } from "../context/BikeContext";
import { formatCurrency } from "../utils/formatters";

export default function BookingModal({
  bike,
  onClose,
}) {
  const { user } = useAuth();
  const { createBooking } = useBikes();

  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const [submitted, setSubmitted] = useState(false);

  const calculatePrice = () => {
    if (!startTime || !endTime) return 0;

    const start = new Date(startTime);
    const end = new Date(endTime);

    const hours = Math.ceil(
      (end - start) / (1000 * 60 * 60)
    );

    if (hours <= 0) return 0;

    if (hours >= 24) {
      const days = Math.ceil(hours / 24);
      return days * bike.daily_rate;
    }

    return hours * bike.hourly_rate;
  };

  const totalPrice = calculatePrice();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!startTime || !endTime || totalPrice <= 0) {
      return;
    }

    createBooking({
      bike_id: bike.id,
      renter_id: user?.id || "guest",
      start_time: startTime,
      end_time: endTime,
      total_price: totalPrice,
    });

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
        <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-950 p-7 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-400">
            ✓
          </div>

          <h2 className="mt-5 text-2xl font-black text-white">
            Booking Requested!
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-400">
            Your booking request has been sent to{" "}
            {bike.owner?.name}. You will be notified when
            they approve it.
          </p>

          <button
            onClick={onClose}
            className="mt-6 w-full rounded-xl bg-cyan-400 py-3 font-bold text-slate-950"
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-950">
        <div className="flex items-center justify-between border-b border-slate-800 p-5">
          <div>
            <h2 className="font-black text-white">
              Request Booking
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              {bike.make_model}
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-900"
          >
            <X />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 p-5"
        >
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-300">
              <Calendar size={16} />
              Start
            </label>

            <input
              type="datetime-local"
              value={startTime}
              onChange={(e) =>
                setStartTime(e.target.value)
              }
              className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-300">
              <Clock size={16} />
              End
            </label>

            <input
              type="datetime-local"
              value={endTime}
              onChange={(e) =>
                setEndTime(e.target.value)
              }
              className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

          <div className="rounded-2xl bg-slate-900 p-4">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">
                Estimated total
              </span>

              <span className="font-black text-cyan-400">
                {formatCurrency(totalPrice)}
              </span>
            </div>

            <p className="mt-2 text-xs text-slate-600">
              Final amount may be confirmed by the owner.
            </p>
          </div>

          <button
            disabled={!startTime || !endTime || totalPrice <= 0}
            className="w-full rounded-xl bg-cyan-400 py-3.5 font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Send Booking Request
          </button>
        </form>
      </div>
    </div>
  );
}