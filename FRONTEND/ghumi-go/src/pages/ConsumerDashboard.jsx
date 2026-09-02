import {
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Fuel,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  Star,
  UserRound,
  X,
  Zap
} from "lucide-react";

import {
  useMemo,
  useState
} from "react";

import { useAuth } from "../context/AuthContext";
import { useBikes } from "../context/BikeContext";
import { BIKE_STATUS } from "../types";
import KYCModal from "../components/KYCModal";

function BikeCard({
  bike,
  onOpen
}) {
  return (
    <button
      onClick={() => onOpen(bike)}
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">

        <img
          src={bike.imageUrls[0]}
          alt={bike.makeModel}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-black text-slate-800 shadow-sm">
          {bike.helmet
            ? "Helmet included"
            : "Helmet not included"}
        </div>

        <div className="absolute bottom-3 right-3 rounded-full bg-slate-950/90 px-3 py-1.5 text-xs font-black text-white">
          ₹{bike.dailyRate}/day
        </div>

      </div>

      <div className="p-4">

        <div className="flex items-start justify-between gap-3">

          <div>
            <h3 className="font-black text-slate-950">
              {bike.makeModel}
            </h3>

            <p className="mt-1 text-xs font-medium text-slate-400">
              {bike.licensePlate}
            </p>
          </div>

          <div className="flex items-center gap-1 text-xs font-black text-amber-500">
            <Star
              size={13}
              fill="currentColor"
            />
            4.8
          </div>

        </div>

        <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <MapPin size={14} />
          {bike.pickupLocation}
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">

          <span className="text-xs font-bold text-slate-400">
            ₹{bike.hourlyRate}/hour
          </span>

          <span className="text-xs font-black text-blue-600">
            View details →
          </span>

        </div>

      </div>
    </button>
  );
}

function ChatModal({
  bike,
  open,
  onClose
}) {
  const {
    messages,
    sendMessage
  } = useBikes();

  const [text, setText] = useState("");

  if (!open) return null;

  const chat =
    messages[bike.id] || [];

  const send = () => {
    if (!text.trim()) return;

    sendMessage(
      bike.id,
      text.trim()
    );

    setText("");
  };

  return (
    <div className="fixed inset-0 z-[90] bg-slate-950/60 p-3 backdrop-blur-sm">

      <div className="mx-auto mt-10 flex h-[75vh] max-w-md flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">

        <div className="flex items-center justify-between border-b border-slate-100 p-4">

          <div>
            <p className="text-sm font-black text-slate-950">
              {bike.makeModel}
            </p>

            <p className="text-xs text-emerald-600">
              Owner is online
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-100"
          >
            <X size={19} />
          </button>

        </div>

        <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4">

          {chat.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.senderId === "u1"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                  message.senderId === "u1"
                    ? "rounded-br-md bg-blue-600 text-white"
                    : "rounded-bl-md bg-white text-slate-700 shadow-sm"
                }`}
              >

                {message.text}

                <span
                  className={`mt-1 block text-[9px] ${
                    message.senderId === "u1"
                      ? "text-blue-100"
                      : "text-slate-400"
                  }`}
                >
                  {message.time}
                </span>

              </div>

            </div>
          ))}

        </div>

        <div className="flex gap-2 border-t border-slate-100 p-3">

          <input
            value={text}
            onChange={(e) =>
              setText(e.target.value)
            }
            onKeyDown={(e) =>
              e.key === "Enter" && send()
            }
            placeholder="Type a message..."
            className="min-w-0 flex-1 rounded-xl bg-slate-100 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100"
          />

          <button
            onClick={send}
            className="rounded-xl bg-blue-600 px-4 text-sm font-black text-white"
          >
            Send
          </button>

        </div>

      </div>
    </div>
  );
}

function BikeDetail({
  bike,
  onClose,
  onChat
}) {
  const { currentUser } = useAuth();

  const { createBooking } =
    useBikes();

  const [imageIndex, setImageIndex] =
    useState(0);

  const [start, setStart] =
    useState("");

  const [end, setEnd] =
    useState("");

  const [requested, setRequested] =
    useState(false);

  const request = () => {
    if (!start || !end) return;

    const hours = Math.max(
      1,
      Math.ceil(
        (new Date(end) -
          new Date(start)) /
          3600000
      )
    );

    const total = Math.min(
      Math.ceil(hours / 24) *
        bike.dailyRate,
      hours * bike.hourlyRate
    );

    createBooking({
      bikeId: bike.id,
      renterId: currentUser.id,
      startTime: start,
      endTime: end,
      totalPrice: total
    });

    setRequested(true);
  };

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm">

      <div className="mx-auto my-5 max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl">

        <div className="relative aspect-[16/9] bg-slate-100 sm:aspect-[2/1]">

          <img
            src={bike.imageUrls[imageIndex]}
            alt={bike.makeModel}
            className="h-full w-full object-cover"
          />

          <button
            onClick={onClose}
            className="absolute right-3 top-3 rounded-xl bg-white/90 p-2 text-slate-700 shadow"
          >
            <X size={19} />
          </button>

          {bike.imageUrls.length > 1 && (
            <>
              <button
                onClick={() =>
                  setImageIndex(
                    (imageIndex -
                      1 +
                      bike.imageUrls.length) %
                      bike.imageUrls.length
                  )
                }
                className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90"
              >
                <ChevronLeft size={19} />
              </button>

              <button
                onClick={() =>
                  setImageIndex(
                    (imageIndex + 1) %
                      bike.imageUrls.length
                  )
                }
                className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90"
              >
                <ChevronRight size={19} />
              </button>
            </>
          )}

        </div>

        <div className="grid gap-7 p-5 sm:p-7 lg:grid-cols-[1.3fr_.7fr]">

          <div>

            <div className="flex flex-wrap items-center gap-2">

              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700">
                <CheckCircle2
                  className="mr-1 inline"
                  size={13}
                />
                Verified listing
              </span>

              {bike.helmet && (
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-black text-blue-700">
                  Helmet included
                </span>
              )}

            </div>

            <h2 className="mt-3 text-2xl font-black text-slate-950">
              {bike.makeModel}
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              {bike.licensePlate}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">

              {[
                [Fuel, bike.fuel, "Fuel"],
                [Zap, bike.transmission, "Gearbox"],
                [MapPin, bike.pickupLocation, "Pickup"],
                [Clock3, `₹${bike.hourlyRate}`, "Per hour"]
              ].map(
                ([Icon, value, label]) => (
                  <div
                    key={label}
                    className="rounded-2xl bg-slate-50 p-3"
                  >
                    <Icon
                      size={17}
                      className="text-blue-600"
                    />

                    <p className="mt-2 text-xs font-black text-slate-800">
                      {value}
                    </p>

                    <p className="mt-0.5 text-[10px] font-semibold text-slate-400">
                      {label}
                    </p>
                  </div>
                )
              )}

            </div>

            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-slate-200 p-4">

              <div className="grid h-11 w-11 place-items-center rounded-full bg-slate-950 text-white">
                <UserRound size={19} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-black text-slate-900">
                  Aman Verma
                </p>

                <p className="text-xs text-slate-400">
                  Campus-verified owner • 4.9 rating
                </p>
              </div>

              <button
                onClick={onChat}
                className="rounded-xl bg-blue-50 p-2.5 text-blue-600"
              >
                <MessageCircle size={18} />
              </button>

            </div>

          </div>

          <div className="h-fit rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:p-5">

            <p className="text-xs font-black uppercase tracking-widest text-slate-400">
              Book this bike
            </p>

            <div className="mt-3 grid gap-3">

              <label className="rounded-2xl bg-white p-3 shadow-sm">

                <span className="block text-[10px] font-black uppercase text-slate-400">
                  Start
                </span>

                <input
                  type="datetime-local"
                  value={start}
                  onChange={(e) =>
                    setStart(e.target.value)
                  }
                  className="mt-1 w-full bg-transparent text-sm font-bold outline-none"
                />

              </label>

              <label className="rounded-2xl bg-white p-3 shadow-sm">

                <span className="block text-[10px] font-black uppercase text-slate-400">
                  End
                </span>

                <input
                  type="datetime-local"
                  value={end}
                  onChange={(e) =>
                    setEnd(e.target.value)
                  }
                  className="mt-1 w-full bg-transparent text-sm font-bold outline-none"
                />

              </label>

            </div>

            <div className="my-4 rounded-2xl bg-white p-4">

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">
                  Daily rate
                </span>

                <b>
                  ₹{bike.dailyRate}
                </b>
              </div>

              <div className="mt-2 flex justify-between text-sm">
                <span className="text-slate-500">
                  Security
                </span>

                <b className="text-emerald-600">
                  No platform charge
                </b>
              </div>

            </div>

            <button
              disabled={
                requested ||
                !start ||
                !end
              }
              onClick={request}
              className="w-full rounded-xl bg-blue-600 px-4 py-3.5 text-sm font-black text-white disabled:bg-slate-200 disabled:text-slate-400"
            >
              {requested
                ? "Request sent ✓"
                : "Request to Book"}
            </button>

            <button
              onClick={() =>
                window.open(
                  `https://wa.me/919123456789?text=${encodeURIComponent(
                    `Hi, I want to rent your ${bike.makeModel} on CampusRide.`
                  )}`,
                  "_blank"
                )
              }
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-black text-slate-700 hover:bg-slate-100"
            >
              Contact via WhatsApp
            </button>

            <p className="mt-3 text-center text-[10px] leading-4 text-slate-400">
              Booking becomes active only after
              the owner approves your request.
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}

export default function ConsumerDashboard() {
  const { currentUser } =
    useAuth();

  const { bikes } =
    useBikes();

  const [search, setSearch] =
    useState("");

  const [location, setLocation] =
    useState("All locations");

  const [selectedBike, setSelectedBike] =
    useState(null);

  const [chatBike, setChatBike] =
    useState(null);

  const [kycOpen, setKycOpen] =
    useState(false);

  const [date, setDate] =
    useState("");

  const locations = useMemo(
    () => [
      "All locations",
      ...new Set(
        bikes.map(
          (bike) => bike.pickupLocation
        )
      )
    ],
    [bikes]
  );

  const available = bikes.filter(
    (bike) =>
      bike.isApproved &&
      bike.status ===
        BIKE_STATUS.ACTIVE
  );

  const filtered =
    available.filter((bike) => {

      const matchesSearch =
        `${bike.makeModel} ${bike.licensePlate}`
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesLocation =
        location ===
          "All locations" ||
        bike.pickupLocation ===
          location;

      return (
        matchesSearch &&
        matchesLocation
      );
    });

  return (
    <>
      <main className="min-h-[calc(100vh-129px)] bg-slate-50">

        <section className="border-b border-slate-200 bg-white">

          <div className="mx-auto max-w-7xl px-4 pb-7 pt-8 sm:px-6 sm:pt-12">

            <div className="max-w-3xl">

              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-black text-emerald-700">
                <ShieldCheck size={14} />
                Verified campus rentals
              </div>

              <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Your ride is{" "}
                <span className="text-blue-600">
                  already on campus.
                </span>
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
                Rent bikes directly from fellow students
                and verified owners. Simple pricing,
                nearby pickup, no unnecessary paperwork.
              </p>

            </div>

            {!currentUser?.isVerified && (
              <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                  <p className="text-sm font-black text-amber-900">
                    Complete KYC to book a bike
                  </p>

                  <p className="mt-1 text-xs text-amber-700">
                    Aadhaar + Driving License verification
                    is required.
                  </p>
                </div>

                <button
                  onClick={() =>
                    setKycOpen(true)
                  }
                  className="rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-black text-white"
                >
                  Complete KYC
                </button>

              </div>
            )}

            <div className="mt-7 grid gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 md:grid-cols-[1fr_190px_190px]">

              <label className="flex items-center gap-2 rounded-xl bg-white px-4 py-3">
                <Search
                  size={18}
                  className="text-slate-400"
                />

                <input
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  placeholder="Search bike model..."
                  className="w-full text-sm outline-none"
                />
              </label>

              <label className="flex items-center gap-2 rounded-xl bg-white px-4 py-3">

                <MapPin
                  size={17}
                  className="text-slate-400"
                />

                <select
                  value={location}
                  onChange={(e) =>
                    setLocation(
                      e.target.value
                    )
                  }
                  className="w-full bg-transparent text-sm font-semibold outline-none"
                >
                  {locations.map(
                    (item) => (
                      <option
                        key={item}
                      >
                        {item}
                      </option>
                    )
                  )}
                </select>

              </label>

              <label className="flex items-center gap-2 rounded-xl bg-white px-4 py-3">

                <CalendarDays
                  size={17}
                  className="text-slate-400"
                />

                <input
                  type="date"
                  value={date}
                  onChange={(e) =>
                    setDate(
                      e.target.value
                    )
                  }
                  className="w-full bg-transparent text-sm font-semibold outline-none"
                />

              </label>

            </div>

          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10">

          <div className="mb-5 flex items-end justify-between">

            <div>

              <p className="text-xs font-black uppercase tracking-widest text-blue-600">
                Available nearby
              </p>

              <h2 className="mt-1 text-xl font-black text-slate-950 sm:text-2xl">
                {filtered.length} bikes ready to ride
              </h2>

            </div>

            <span className="hidden text-xs font-semibold text-slate-400 sm:block">
              Prices shown before booking confirmation
            </span>

          </div>

          {filtered.length ? (

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {filtered.map(
                (bike) => (
                  <BikeCard
                    key={bike.id}
                    bike={bike}
                    onOpen={
                      setSelectedBike
                    }
                  />
                )
              )}

            </div>

          ) : (

            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">

              <p className="font-black text-slate-800">
                No bikes match your filters.
              </p>

              <p className="mt-1 text-sm text-slate-400">
                Try another model or pickup location.
              </p>

            </div>
          )}

        </section>

      </main>

      <KYCModal
        open={kycOpen}
        onClose={() =>
          setKycOpen(false)
        }
      />

      {selectedBike && (
        <BikeDetail
          bike={selectedBike}
          onClose={() =>
            setSelectedBike(null)
          }
          onChat={() =>
            setChatBike(selectedBike)
          }
        />
      )}

      {chatBike && (
        <ChatModal
          bike={chatBike}
          open={Boolean(chatBike)}
          onClose={() =>
            setChatBike(null)
          }
        />
      )}
    </>
  );
}