import React, { useState } from "react";
import {
  Search,
  MapPin,
  Clock,
  Calendar,
  Bike,
  ShieldCheck,
  Star,
  ArrowRight,
  X,
  MessageCircle,
  Phone,
  CheckCircle2,
} from "lucide-react";

const bikes = [
  {
    id: 1,
    make_model: "Honda Activa 6G",
    license_plate: "MP04 AB 1234",
    hourly_rate: 40,
    daily_rate: 300,
    pickup_location: "MANIT Hostel Block A",
    owner_name: "Rahul Sharma",
    owner_rating: 4.8,
    owner_reviews: 32,
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80",
    available: true,
    fuel_type: "Petrol",
    transmission: "Automatic",
    engine: "109.5cc",
    description:
      "Well maintained Activa available for students around MANIT campus.",
  },
  {
    id: 2,
    make_model: "TVS Ntorq 125",
    license_plate: "MP04 CD 5678",
    hourly_rate: 50,
    daily_rate: 350,
    pickup_location: "MANIT Hostel Block C",
    owner_name: "Aditya Verma",
    owner_rating: 4.9,
    owner_reviews: 47,
    image:
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1000&q=80",
    available: true,
    fuel_type: "Petrol",
    transmission: "Automatic",
    engine: "124.8cc",
    description:
      "Sporty and comfortable scooter, perfect for city rides.",
  },
  {
    id: 3,
    make_model: "Royal Enfield Classic 350",
    license_plate: "MP04 EF 9012",
    hourly_rate: 100,
    daily_rate: 750,
    pickup_location: "MANIT Main Gate",
    owner_name: "Karan Singh",
    owner_rating: 4.7,
    owner_reviews: 19,
    image:
      "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=1000&q=80",
    available: true,
    fuel_type: "Petrol",
    transmission: "Manual",
    engine: "349cc",
    description:
      "Classic 350 in excellent condition for weekend trips.",
  },
  {
    id: 4,
    make_model: "Honda Shine 125",
    license_plate: "MP04 GH 3456",
    hourly_rate: 35,
    daily_rate: 280,
    pickup_location: "MANIT Hostel Block B",
    owner_name: "Rohit Patel",
    owner_rating: 4.6,
    owner_reviews: 24,
    image:
      "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=1000&q=80",
    available: true,
    fuel_type: "Petrol",
    transmission: "Manual",
    engine: "123.94cc",
    description:
      "Reliable and economical bike for daily campus commuting.",
  },
];

function BookingModal({ bike, onClose, onConfirm }) {
  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");
  const [bookingType, setBookingType] = useState("hourly");

  if (!bike) {
    return null;
  }

  const calculatePrice = () => {
    if (!startDate || !endDate) {
      return bookingType === "hourly"
        ? bike.hourly_rate
        : bike.daily_rate;
    }

    const start = new Date(
      `${startDate}T${startTime || "00:00"}`
    );

    const end = new Date(
      `${endDate}T${endTime || "23:59"}`
    );

    const difference = end - start;

    if (difference <= 0) {
      return bookingType === "hourly"
        ? bike.hourly_rate
        : bike.daily_rate;
    }

    const hours = Math.ceil(difference / (1000 * 60 * 60));

    if (bookingType === "hourly") {
      return hours * bike.hourly_rate;
    }

    const days = Math.ceil(hours / 24);

    return days * bike.daily_rate;
  };

  const totalPrice = calculatePrice();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!startDate || !endDate) {
      alert("Please select start and end dates.");
      return;
    }

    onConfirm({
      bike,
      startDate,
      startTime,
      endDate,
      endTime,
      bookingType,
      totalPrice,
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl">
        
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Booking Request
            </p>

            <h2 className="text-xl font-bold text-gray-900">
              {bike.make_model}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-full bg-gray-100 p-2 text-gray-600 hover:bg-gray-200"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          
          {/* Bike preview */}
          <div className="flex gap-4 rounded-2xl bg-gray-50 p-3">
            <img
              src={bike.image}
              alt={bike.make_model}
              className="h-20 w-24 rounded-xl object-cover"
            />

            <div>
              <h3 className="font-bold text-gray-900">
                {bike.make_model}
              </h3>

              <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                <MapPin size={14} />
                {bike.pickup_location}
              </p>

              <p className="mt-1 text-sm font-semibold text-indigo-600">
                ₹{bike.hourly_rate}/hr · ₹{bike.daily_rate}/day
              </p>
            </div>
          </div>

          {/* Booking type */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Rental Type
            </label>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setBookingType("hourly")}
                className={`rounded-xl border p-3 text-sm font-semibold transition ${
                  bookingType === "hourly"
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-gray-200 text-gray-600"
                }`}
              >
                <Clock className="mx-auto mb-1" size={20} />
                Hourly
              </button>

              <button
                type="button"
                onClick={() => setBookingType("daily")}
                className={`rounded-xl border p-3 text-sm font-semibold transition ${
                  bookingType === "daily"
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-gray-200 text-gray-600"
                }`}
              >
                <Calendar className="mx-auto mb-1" size={20} />
                Daily
              </button>
            </div>
          </div>

          {/* Start */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Start
            </label>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-indigo-500"
                required
              />

              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* End */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              End
            </label>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-indigo-500"
                required
              />

              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Price */}
          <div className="rounded-2xl bg-indigo-50 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">
                Estimated total
              </span>

              <span className="text-2xl font-black text-indigo-700">
                ₹{totalPrice}
              </span>
            </div>

            <p className="mt-1 text-xs text-gray-500">
              Final amount may vary based on actual rental duration.
            </p>
          </div>

          {/* Confirm */}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-4 font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
          >
            <CheckCircle2 size={20} />
            Send Booking Request
          </button>

        </form>
      </div>
    </div>
  );
}

function BikeCard({ bike, onBook }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      
      <div className="relative">
        <img
          src={bike.image}
          alt={bike.make_model}
          className="h-52 w-full object-cover"
        />

        <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-green-600 shadow">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          Available
        </div>

        <div className="absolute bottom-3 right-3 rounded-xl bg-black/70 px-3 py-2 text-sm font-bold text-white backdrop-blur">
          ₹{bike.daily_rate}/day
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              {bike.make_model}
            </h3>

            <p className="mt-1 text-xs text-gray-400">
              {bike.license_plate}
            </p>
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-yellow-50 px-2 py-1 text-xs font-bold text-yellow-700">
            <Star size={13} fill="currentColor" />
            {bike.owner_rating}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
          <MapPin size={16} className="text-indigo-500" />
          <span>{bike.pickup_location}</span>
        </div>

        <div className="mt-3 flex gap-2">
          <span className="rounded-lg bg-gray-100 px-2.5 py-1 text-xs text-gray-600">
            {bike.engine}
          </span>

          <span className="rounded-lg bg-gray-100 px-2.5 py-1 text-xs text-gray-600">
            {bike.transmission}
          </span>

          <span className="rounded-lg bg-gray-100 px-2.5 py-1 text-xs text-gray-600">
            {bike.fuel_type}
          </span>
        </div>

        <button
          onClick={() => onBook(bike)}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-600"
        >
          Request to Book
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const [search, setSearch] = useState("");
  const [selectedBike, setSelectedBike] = useState(null);

  const [showChat, setShowChat] = useState(false);

  const filteredBikes = bikes.filter((bike) =>
    bike.make_model
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleBooking = (bike) => {
    setSelectedBike(bike);
  };

  const handleConfirmBooking = (booking) => {
    console.log("Booking created:", booking);

    alert(
      `Booking request sent for ${booking.bike.make_model}!\nEstimated amount: ₹${booking.totalPrice}`
    );

    setSelectedBike(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900">

      {/* HERO */}
      <section className="relative overflow-hidden bg-gray-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.35),transparent_40%)]" />

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-20 sm:px-8 lg:px-10">
          
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-indigo-300">
              <ShieldCheck size={15} />
              Trusted Campus Bike Rentals
            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-6xl">
              Your campus.
              <br />
              <span className="text-indigo-400">
                Your ride.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-gray-400 sm:text-lg">
              Rent bikes directly from fellow students. Affordable,
              verified and made specifically for campus life.
            </p>
          </div>

          {/* SEARCH */}
          <div className="mt-8 max-w-3xl rounded-2xl bg-white p-2 shadow-2xl">
            <div className="flex items-center gap-3 px-3">
              <Search
                size={21}
                className="shrink-0 text-gray-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search bikes, scooters..."
                className="w-full bg-transparent py-3 text-sm outline-none"
              />

              <button className="hidden rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white sm:block">
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-b bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-gray-100 sm:grid-cols-4">
          
          <div className="p-5 text-center">
            <ShieldCheck className="mx-auto mb-2 text-indigo-600" size={22} />
            <p className="text-xs font-bold text-gray-800">
              Verified Users
            </p>
          </div>

          <div className="p-5 text-center">
            <Bike className="mx-auto mb-2 text-indigo-600" size={22} />
            <p className="text-xs font-bold text-gray-800">
              Quality Bikes
            </p>
          </div>

          <div className="p-5 text-center">
            <Clock className="mx-auto mb-2 text-indigo-600" size={22} />
            <p className="text-xs font-bold text-gray-800">
              Flexible Rentals
            </p>
          </div>

          <div className="p-5 text-center">
            <MessageCircle
              className="mx-auto mb-2 text-indigo-600"
              size={22}
            />

            <p className="text-xs font-bold text-gray-800">
              Direct Chat
            </p>
          </div>

        </div>
      </section>

      {/* BIKES */}
      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        
        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="text-sm font-bold text-indigo-600">
              AVAILABLE NOW
            </p>

            <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
              Find your ride
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              {filteredBikes.length} bikes available around campus
            </p>
          </div>
        </div>

        {filteredBikes.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-12 text-center">
            <Bike
              className="mx-auto mb-4 text-gray-300"
              size={48}
            />

            <h3 className="font-bold text-gray-800">
              No bikes found
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Try searching for another model.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredBikes.map((bike) => (
              <BikeCard
                key={bike.id}
                bike={bike}
                onBook={handleBooking}
              />
            ))}
          </div>
        )}
      </main>

      {/* CHAT BUTTON */}
      <button
        onClick={() => setShowChat(true)}
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-white shadow-xl transition hover:scale-105 hover:bg-indigo-700"
      >
        <MessageCircle size={24} />
      </button>

      {/* CHAT MODAL */}
      {showChat && (
        <div className="fixed bottom-5 right-5 z-50 w-[calc(100%-40px)] max-w-sm overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/10">
          
          <div className="flex items-center justify-between bg-gray-950 px-5 py-4 text-white">
            <div>
              <p className="font-bold">
                Campus Support
              </p>

              <p className="text-xs text-gray-400">
                Usually replies instantly
              </p>
            </div>

            <button
              onClick={() => setShowChat(false)}
              className="rounded-full p-2 hover:bg-white/10"
            >
              <X size={18} />
            </button>
          </div>

          <div className="h-56 bg-gray-50 p-5">
            <div className="max-w-[85%] rounded-2xl rounded-tl-none bg-white p-3 text-sm text-gray-600 shadow-sm">
              Hi! 👋 How can we help you today?
            </div>
          </div>

          <div className="flex gap-2 border-t p-3">
            <input
              placeholder="Type a message..."
              className="min-w-0 flex-1 rounded-xl bg-gray-100 px-4 py-3 text-sm outline-none"
            />

            <button className="rounded-xl bg-indigo-600 px-4 text-white">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* BOOKING MODAL */}
      <BookingModal
        bike={selectedBike}
        onClose={() => setSelectedBike(null)}
        onConfirm={handleConfirmBooking}
      />
    </div>
  );
}