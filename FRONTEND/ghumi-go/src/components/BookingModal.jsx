import { useState } from "react";
import { X } from "lucide-react";

function BookingModal({ bike, onClose }) {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  const submitBooking = (e) => {
    e.preventDefault();

    if (!start || !end) {
      alert("Please select rental dates.");
      return;
    }

    alert(
      `Booking request sent for ${bike.make_model}.`
    );

    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">

      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">

        <div className="flex items-center justify-between">

          <div>
            <p className="text-xs font-bold uppercase text-indigo-600">
              Booking
            </p>

            <h2 className="text-xl font-black">
              {bike.make_model}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-full bg-gray-100 p-2"
          >
            <X size={18} />
          </button>

        </div>

        <div className="mt-5 flex gap-3 rounded-2xl bg-gray-50 p-3">

          <img
            src={bike.image}
            alt={bike.make_model}
            className="h-20 w-24 rounded-xl object-cover"
          />

          <div>
            <p className="font-bold">
              {bike.make_model}
            </p>

            <p className="mt-1 text-xs text-gray-500">
              {bike.pickup_location}
            </p>

            <p className="mt-1 text-sm font-bold text-indigo-600">
              ₹{bike.daily_rate}/day
            </p>
          </div>

        </div>

        <form
          onSubmit={submitBooking}
          className="mt-5 space-y-4"
        >

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Start Date & Time
            </label>

            <input
              type="datetime-local"
              value={start}
              onChange={(e) => setStart(e.target.value)}
              className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              End Date & Time
            </label>

            <input
              type="datetime-local"
              value={end}
              onChange={(e) => setEnd(e.target.value)}
              className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 py-4 font-bold text-white hover:bg-indigo-700"
          >
            Send Booking Request
          </button>

        </form>

      </div>
    </div>
  );
}

export default BookingModal;
