import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
  Navigate,
} from "react-router-dom";

import {
  Bike,
  Menu,
  X,
  LogIn,
  UserPlus,
  Search,
  MapPin,
  Clock,
  ShieldCheck,
  Star,
  ArrowRight,
  User,
  Phone,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Home,
  Heart,
  CalendarDays,
  MessageCircle,
  Settings,
  LogOut,
  Plus,
  CheckCircle2,
  XCircle,
  FileCheck,
  Users,
  LayoutDashboard,
  IndianRupee,
} from "lucide-react";

import "./App.css";

/* =========================================================
   MOCK BIKE DATA
========================================================= */

const bikes = [
  {
    id: 1,
    make_model: "Honda Activa 6G",
    license_plate: "MP04 AB 1234",
    hourly_rate: 40,
    daily_rate: 300,
    pickup_location: "Hostel Block A",
    owner_name: "Rahul Sharma",
    owner_rating: 4.8,
    owner_reviews: 32,
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80",
    engine: "109.5cc",
    transmission: "Automatic",
    fuel_type: "Petrol",
    available: true,
  },
  {
    id: 2,
    make_model: "TVS Ntorq 125",
    license_plate: "MP04 CD 5678",
    hourly_rate: 50,
    daily_rate: 350,
    pickup_location: "Hostel Block C",
    owner_name: "Aditya Verma",
    owner_rating: 4.9,
    owner_reviews: 47,
    image:
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1000&q=80",
    engine: "124.8cc",
    transmission: "Automatic",
    fuel_type: "Petrol",
    available: true,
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
    engine: "349cc",
    transmission: "Manual",
    fuel_type: "Petrol",
    available: true,
  },
  {
    id: 4,
    make_model: "Honda Shine 125",
    license_plate: "MP04 GH 3456",
    hourly_rate: 35,
    daily_rate: 280,
    pickup_location: "Hostel Block B",
    owner_name: "Rohit Patel",
    owner_rating: 4.6,
    owner_reviews: 24,
    image:
      "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=1000&q=80",
    engine: "123.94cc",
    transmission: "Manual",
    fuel_type: "Petrol",
    available: true,
  },
];

/* =========================================================
   NAVBAR
========================================================= */

function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const location = useLocation();

  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/register";

  if (isAuthPage) {
    return null;
  }

  return (
    <nav className="absolute left-0 right-0 top-0 z-50 border-b border-white/10 bg-gray-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">

        {/* LOGO */}
        <Link
          to="/"
          onClick={() => setMobileMenu(false)}
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 shadow-lg shadow-indigo-600/30">
            <Bike size={23} className="text-white" />
          </div>

          <div>
            <h1 className="text-xl font-black tracking-tight text-white">
              Ghumi
            </h1>

            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-indigo-300">
              Campus Rides
            </p>
          </div>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden items-center gap-3 sm:flex">

          <Link
            to="/consumer"
            className="px-3 py-2 text-sm font-semibold text-gray-300 transition hover:text-white"
          >
            Find a Bike
          </Link>

          <Link
            to="/host"
            className="px-3 py-2 text-sm font-semibold text-gray-300 transition hover:text-white"
          >
            List Your Bike
          </Link>

          {/* LOGIN */}
          <Link
            to="/login"
            className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-indigo-400 hover:bg-white/10"
          >
            <LogIn size={17} />
            Login
          </Link>

          {/* REGISTER */}
          <Link
            to="/register"
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500"
          >
            <UserPlus size={17} />
            Register
          </Link>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="rounded-xl border border-white/10 bg-white/5 p-2 text-white sm:hidden"
        >
          {mobileMenu ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {mobileMenu && (
        <div className="mx-4 mb-4 rounded-2xl border border-white/10 bg-gray-900 p-4 shadow-2xl sm:hidden">

          <div className="flex flex-col gap-2">

            <Link
              to="/consumer"
              onClick={() => setMobileMenu(false)}
              className="rounded-xl px-4 py-3 text-sm font-semibold text-white hover:bg-white/5"
            >
              Find a Bike
            </Link>

            <Link
              to="/host"
              onClick={() => setMobileMenu(false)}
              className="rounded-xl px-4 py-3 text-sm font-semibold text-white hover:bg-white/5"
            >
              List Your Bike
            </Link>

            <Link
              to="/login"
              onClick={() => setMobileMenu(false)}
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold text-white"
            >
              <LogIn size={17} />
              Login
            </Link>

            <Link
              to="/register"
              onClick={() => setMobileMenu(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white"
            >
              <UserPlus size={17} />
              Register
            </Link>

          </div>
        </div>
      )}
    </nav>
  );
}

/* =========================================================
   FOOTER
========================================================= */

function Footer() {
  const location = useLocation();

  if (
    location.pathname === "/login" ||
    location.pathname === "/register"
  ) {
    return null;
  }

  return (
    <footer className="bg-gray-950 px-5 py-12 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-10 md:grid-cols-4">

          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600">
                <Bike size={22} />
              </div>

              <div>
                <h2 className="font-black text-xl">
                  Ghumi
                </h2>

                <p className="text-xs text-indigo-300">
                  Campus Rides
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-6 text-gray-400">
              A trusted peer-to-peer bike rental platform built
              specifically for college students.
            </p>
          </div>

          <div>
            <h3 className="font-bold">
              Platform
            </h3>

            <div className="mt-4 space-y-3 text-sm text-gray-400">
              <Link
                to="/consumer"
                className="block hover:text-white"
              >
                Find Bikes
              </Link>

              <Link
                to="/host"
                className="block hover:text-white"
              >
                List Your Bike
              </Link>

              <Link
                to="/register"
                className="block hover:text-white"
              >
                Create Account
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold">
              Support
            </h3>

            <div className="mt-4 space-y-3 text-sm text-gray-400">
              <p>Terms & Conditions</p>
              <p>Safety Guidelines</p>
              <p>Contact Support</p>
            </div>
          </div>

        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-gray-500">
          © 2026 Ghumi Campus Rides. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

/* =========================================================
   LANDING PAGE
========================================================= */

function LandingPage() {
  const [search, setSearch] = useState("");

  const filteredBikes = bikes.filter((bike) =>
    bike.make_model
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50">

      {/* HERO */}
      <section className="relative overflow-hidden bg-gray-950">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.35),transparent_40%)]" />

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pt-36 lg:px-10 lg:pb-24">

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
              Rent bikes directly from fellow students.
              Affordable, verified and made specifically for
              campus life.
            </p>

            {/* SEARCH */}
            <div className="mt-8 max-w-3xl rounded-2xl bg-white p-2 shadow-2xl">

              <div className="flex items-center gap-3">

                <Search
                  size={21}
                  className="ml-3 shrink-0 text-gray-400"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search bikes, scooters..."
                  className="w-full bg-transparent py-3 text-sm text-gray-800 outline-none"
                />

                <Link
                  to="/consumer"
                  className="hidden rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white sm:block"
                >
                  Search
                </Link>

              </div>

            </div>

            {/* CTA */}
            <div className="mt-5 flex flex-wrap gap-3">

              <Link
                to="/consumer"
                className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-500"
              >
                Explore Bikes
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/host"
                className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                List Your Bike
              </Link>

            </div>

          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-b bg-white">

        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-gray-100 sm:grid-cols-4">

          <div className="p-5 text-center">
            <ShieldCheck
              className="mx-auto mb-2 text-indigo-600"
              size={23}
            />

            <p className="text-xs font-bold text-gray-800">
              Verified Users
            </p>
          </div>

          <div className="p-5 text-center">
            <Bike
              className="mx-auto mb-2 text-indigo-600"
              size={23}
            />

            <p className="text-xs font-bold text-gray-800">
              Quality Bikes
            </p>
          </div>

          <div className="p-5 text-center">
            <Clock
              className="mx-auto mb-2 text-indigo-600"
              size={23}
            />

            <p className="text-xs font-bold text-gray-800">
              Flexible Rentals
            </p>
          </div>

          <div className="p-5 text-center">
            <MessageCircle
              className="mx-auto mb-2 text-indigo-600"
              size={23}
            />

            <p className="text-xs font-bold text-gray-800">
              Direct Chat
            </p>
          </div>

        </div>
      </section>

      {/* FEATURED BIKES */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">

        <div className="mb-8">

          <p className="text-sm font-bold text-indigo-600">
            AVAILABLE NOW
          </p>

          <h2 className="mt-1 text-3xl font-black text-gray-900">
            Find your ride
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Popular bikes available around campus
          </p>

        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {filteredBikes.map((bike) => (
            <BikeCard
              key={bike.id}
              bike={bike}
            />
          ))}

        </div>

      </section>

    </div>
  );
}

/* =========================================================
   BIKE CARD
========================================================= */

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

/* =========================================================
   LOGIN PAGE
========================================================= */

function LoginPage() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Please enter email and password.");
      return;
    }

    localStorage.setItem(
      "ghumi_user",
      JSON.stringify({
        email: form.email,
        role: "renter",
      })
    );

    navigate("/consumer");
  };

  return (
    <AuthPage>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        {/* EMAIL */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Email
          </label>

          <div className="relative">

            <Mail
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              placeholder="yourname@college.edu"
              className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />

          </div>
        </div>

        {/* PASSWORD */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Password
          </label>

          <div className="relative">

            <Lock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
              placeholder="Enter your password"
              className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-12 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>

          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() =>
              alert("Password reset will be connected with backend.")
            }
            className="text-sm font-semibold text-indigo-600"
          >
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-4 font-bold text-white transition hover:bg-indigo-700"
        >
          Login
          <ArrowRight size={18} />
        </button>

      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="font-bold text-indigo-600"
        >
          Create account
        </Link>
      </p>

    </AuthPage>
  );
}

/* =========================================================
   AUTH PAGE WRAPPER
========================================================= */

function AuthPage({ children }) {
  return (
    <div className="min-h-screen bg-gray-950 px-5 py-10">

      <div className="mx-auto flex min-h-[90vh] max-w-md items-center justify-center">

        <div className="w-full">

          {/* LOGO */}
          <Link
            to="/"
            className="mb-8 flex items-center justify-center gap-3"
          >

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600">
              <Bike
                size={27}
                className="text-white"
              />
            </div>

            <div>
              <h1 className="text-2xl font-black text-white">
                Ghumi
              </h1>

              <p className="text-[10px] uppercase tracking-[0.2em] text-indigo-300">
                Campus Rides
              </p>
            </div>

          </Link>

          {/* CARD */}
          <div className="rounded-3xl bg-white p-6 shadow-2xl sm:p-8">

            {children}

          </div>

          <Link
            to="/"
            className="mt-6 block text-center text-sm text-gray-500 hover:text-white"
          >
            ← Back to home
          </Link>

        </div>
      </div>
    </div>
  );
}

/* =========================================================
   REGISTER PAGE
========================================================= */

function RegisterPage() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    role: "renter",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.phone ||
      !form.email ||
      !form.password
    ) {
      alert("Please fill all the required fields.");
      return;
    }

    localStorage.setItem(
      "ghumi_user",
      JSON.stringify(form)
    );

    if (form.role === "host") {
      navigate("/host");
    } else {
      navigate("/consumer");
    }
  };

  return (
    <AuthPage>

      <div className="mb-7">

        <h2 className="text-2xl font-black text-gray-900">
          Create account
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Join the Ghumi campus community.
        </p>

      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        {/* NAME */}
        <div>

          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Full Name
          </label>

          <div className="relative">

            <User
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
              placeholder="Enter your full name"
              className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm outline-none focus:border-indigo-500"
            />

          </div>

        </div>

        {/* PHONE */}
        <div>

          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Phone Number
          </label>

          <div className="relative">

            <Phone
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="tel"
              value={form.phone}
              onChange={(e) =>
                setForm({
                  ...form,
                  phone: e.target.value,
                })
              }
              placeholder="10 digit mobile number"
              className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm outline-none focus:border-indigo-500"
            />

          </div>

        </div>

        {/* EMAIL */}
        <div>

          <label className="mb-2 block text-sm font-semibold text-gray-700">
            College Email
          </label>

          <div className="relative">

            <Mail
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              placeholder="yourname@college.edu"
              className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm outline-none focus:border-indigo-500"
            />

          </div>

        </div>

        {/* PASSWORD */}
        <div>

          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Password
          </label>

          <div className="relative">

            <Lock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
              placeholder="Create password"
              className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-12 text-sm outline-none focus:border-indigo-500"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>

          </div>

        </div>

        {/* ROLE */}
        <div>

          <label className="mb-2 block text-sm font-semibold text-gray-700">
            I want to
          </label>

          <div className="grid grid-cols-2 gap-3">

            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  role: "renter",
                })
              }
              className={`rounded-xl border p-3 text-sm font-bold transition ${
                form.role === "renter"
                  ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                  : "border-gray-200 text-gray-600"
              }`}
            >
              Rent a Bike
            </button>

            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  role: "host",
                })
              }
              className={`rounded-xl border p-3 text-sm font-bold transition ${
                form.role === "host"
                  ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                  : "border-gray-200 text-gray-600"
              }`}
            >
              List My Bike
            </button>

          </div>

        </div>

        {/* TERMS */}
        <div className="rounded-xl bg-gray-50 p-3">

          <p className="text-xs leading-5 text-gray-500">
            By creating an account, you agree to our
            Terms & Conditions, damage liability rules,
            fuel policy, traffic fine policy and late fee
            policy.
          </p>

        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-4 font-bold text-white transition hover:bg-indigo-700"
        >
          Create Account
          <ArrowRight size={18} />
        </button>

      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-bold text-indigo-600"
        >
          Login
        </Link>
      </p>

    </AuthPage>
  );
}

/* =========================================================
   CONSUMER DASHBOARD
========================================================= */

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

/* =========================================================
   BOOKING MODAL
========================================================= */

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

/* =========================================================
   HOST DASHBOARD
========================================================= */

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

/* =========================================================
   DASHBOARD STAT
========================================================= */

function DashboardStat({ title, value, icon }) {
  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">

      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
        {icon}
      </div>

      <p className="mt-4 text-sm text-gray-500">
        {title}
      </p>

      <p className="mt-1 text-2xl font-black">
        {value}
      </p>

    </div>
  );
}

/* =========================================================
   ADD BIKE MODAL
========================================================= */

function AddBikeModal({ onClose }) {
  const [step, setStep] = useState(1);

  const [bikeName, setBikeName] = useState("");
  const [plate, setPlate] = useState("");
  const [hourly, setHourly] = useState("");
  const [daily, setDaily] = useState("");

  const nextStep = () => {
    if (step === 1 && (!bikeName || !plate)) {
      alert("Please enter bike model and registration number.");
      return;
    }

    if (step < 4) {
      setStep(step + 1);
    } else {
      alert("Bike submitted for admin approval.");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">

      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6">

        <div className="flex items-center justify-between">

          <div>
            <p className="text-xs font-bold uppercase text-indigo-600">
              Step {step} of 4
            </p>

            <h2 className="text-2xl font-black">
              Add Your Bike
            </h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-full bg-gray-100 p-2"
          >
            <X size={18} />
          </button>

        </div>

        {/* PROGRESS */}
        <div className="mt-6 flex gap-2">

          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className={`h-1.5 flex-1 rounded-full ${
                item <= step
                  ? "bg-indigo-600"
                  : "bg-gray-200"
              }`}
            />
          ))}

        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <div className="mt-7 space-y-5">

            <h3 className="font-bold">
              Vehicle Details & Documents
            </h3>

            <input
              value={bikeName}
              onChange={(e) =>
                setBikeName(e.target.value)
              }
              placeholder="Bike Model e.g. Honda Activa 6G"
              className="w-full rounded-xl border border-gray-200 p-3.5 outline-none focus:border-indigo-500"
            />

            <input
              value={plate}
              onChange={(e) =>
                setPlate(e.target.value)
              }
              placeholder="Registration Number"
              className="w-full rounded-xl border border-gray-200 p-3.5 outline-none focus:border-indigo-500"
            />

            <FileInput label="Upload RC" />

            <FileInput label="Upload NOC" />

          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="mt-7 space-y-5">

            <h3 className="font-bold">
              Owner Identity Verification
            </h3>

            <p className="text-sm text-gray-500">
              Upload your Aadhaar card for verification.
            </p>

            <FileInput label="Upload Aadhaar Card" />

          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="mt-7 space-y-5">

            <h3 className="font-bold">
              Vehicle Photos
            </h3>

            <p className="text-sm text-gray-500">
              Upload up to 4 clear photos of your bike.
            </p>

            <FileInput label="Vehicle Photo 1" />

            <FileInput label="Vehicle Photo 2" />

            <FileInput label="Vehicle Photo 3" />

            <FileInput label="Vehicle Photo 4" />

          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div className="mt-7 space-y-5">

            <h3 className="font-bold">
              Platform Service Fee
            </h3>

            <div className="rounded-3xl bg-indigo-50 p-6 text-center">

              <p className="text-sm text-gray-500">
                One-time listing fee
              </p>

              <p className="mt-2 text-4xl font-black text-indigo-700">
                ₹50
              </p>

              <div className="mx-auto mt-5 flex h-44 w-44 items-center justify-center rounded-2xl bg-white shadow-sm">

                <div className="text-center">

                  <div className="mx-auto grid h-24 w-24 grid-cols-6 gap-1 rounded-lg bg-gray-900 p-2">
                    {Array.from({ length: 36 }).map(
                      (_, index) => (
                        <span
                          key={index}
                          className={
                            index % 3 === 0 ||
                            index % 5 === 0
                              ? "bg-white"
                              : "bg-gray-900"
                          }
                        />
                      )
                    )}
                  </div>

                  <p className="mt-2 text-xs font-bold">
                    UPI QR
                  </p>

                </div>

              </div>

            </div>

            <FileInput label="Upload Payment Screenshot" />

          </div>
        )}

        {/* BUTTONS */}
        <div className="mt-7 flex gap-3">

          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="flex-1 rounded-xl border border-gray-200 py-3 font-semibold"
            >
              Back
            </button>
          )}

          <button
            onClick={nextStep}
            className="flex-1 rounded-xl bg-indigo-600 py-3 font-bold text-white"
          >
            {step === 4
              ? "Submit for Approval"
              : "Continue"}
          </button>

        </div>

      </div>
    </div>
  );
}

/* =========================================================
   FILE INPUT
========================================================= */

function FileInput({ label }) {
  return (
    <label className="block cursor-pointer rounded-2xl border-2 border-dashed border-gray-200 p-5 text-center transition hover:border-indigo-400">

      <FileCheck
        className="mx-auto text-gray-400"
        size={26}
      />

      <p className="mt-2 text-sm font-semibold text-gray-700">
        {label}
      </p>

      <p className="mt-1 text-xs text-gray-400">
        Click to upload
      </p>

      <input
        type="file"
        className="hidden"
        accept="image/*,.pdf"
      />

    </label>
  );
}

/* =========================================================
   ADMIN DASHBOARD
========================================================= */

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

/* =========================================================
   ADMIN USER CARD
========================================================= */

function AdminUserCard({ name }) {
  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div className="flex items-center gap-4">

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 font-black text-indigo-600">
            {name.charAt(0)}
          </div>

          <div>

            <h3 className="font-bold">
              {name}
            </h3>

            <p className="text-sm text-gray-500">
              Renter verification pending
            </p>

          </div>

        </div>

        <div className="flex gap-3">

          <button className="rounded-xl border px-4 py-2 text-sm font-semibold">
            View Aadhaar
          </button>

          <button className="rounded-xl border px-4 py-2 text-sm font-semibold">
            View License
          </button>

          <button className="rounded-xl bg-green-600 px-4 py-2 text-sm font-bold text-white">
            Approve
          </button>

          <button className="rounded-xl bg-red-50 px-4 py-2 text-sm font-bold text-red-600">
            Reject
          </button>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   ADMIN BIKE CARD
========================================================= */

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

/* =========================================================
   NOT FOUND
========================================================= */

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-950 px-5">

      <div className="text-center">

        <p className="text-8xl font-black text-indigo-500">
          404
        </p>

        <h1 className="mt-4 text-3xl font-black text-white">
          Page Not Found
        </h1>

        <p className="mt-2 text-gray-400">
          The page you are looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="mt-7 inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white"
        >
          Go Home
        </Link>

      </div>

    </div>
  );
}

/* =========================================================
   MAIN APP
========================================================= */

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={<LandingPage />}
        />

        {/* AUTH */}
        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/register"
          element={<RegisterPage />}
        />

        {/* RENTER */}
        <Route
          path="/consumer"
          element={<ConsumerDashboard />}
        />

        <Route
          path="/dashboard"
          element={
            <Navigate
              to="/consumer"
              replace
            />
          }
        />

        {/* HOST */}
        <Route
          path="/host"
          element={<HostDashboard />}
        />

        <Route
          path="/owner"
          element={
            <Navigate
              to="/host"
              replace
            />
          }
        />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        {/* 404 */}
        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;