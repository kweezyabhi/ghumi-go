import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Bike, Menu, X, LogIn, UserPlus } from "lucide-react";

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

export default Navbar;
