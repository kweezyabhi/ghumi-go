import { Link, useNavigate } from "react-router-dom";
import {
  Bike,
  Menu,
  X,
  User,
  LogOut,
  PlusCircle,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [mobileMenu, setMobileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 text-slate-950">
            <Bike size={23} />
          </div>

          <div>
            <h1 className="text-lg font-black tracking-tight text-white">
              GHUMI
            </h1>

            <p className="hidden text-[10px] font-medium text-slate-400 sm:block">
              Campus Mobility
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/dashboard"
            className="rounded-xl px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            Explore Bikes
          </Link>

          {user?.role === "host" && (
            <Link
              to="/host"
              className="rounded-xl px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              Host Dashboard
            </Link>
          )}

          {user?.role === "admin" && (
            <Link
              to="/admin"
              className="rounded-xl px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              Admin
            </Link>
          )}

          {user ? (
            <>
              <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2">
                <User size={16} className="text-cyan-400" />
                <span className="max-w-32 truncate text-sm text-white">
                  {user.full_name}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="rounded-xl p-2 text-slate-400 transition hover:bg-red-500/10 hover:text-red-400"
              >
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              Login
            </Link>
          )}
        </div>

        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="rounded-xl p-2 text-slate-300 md:hidden"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </div>

      {mobileMenu && (
        <div className="border-t border-slate-800 bg-slate-950 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            <Link
              onClick={() => setMobileMenu(false)}
              to="/dashboard"
              className="rounded-xl px-4 py-3 text-slate-300 hover:bg-slate-900"
            >
              Explore Bikes
            </Link>

            {user?.role === "host" && (
              <Link
                onClick={() => setMobileMenu(false)}
                to="/host"
                className="rounded-xl px-4 py-3 text-slate-300 hover:bg-slate-900"
              >
                Host Dashboard
              </Link>
            )}

            {user?.role === "admin" && (
              <Link
                onClick={() => setMobileMenu(false)}
                to="/admin"
                className="rounded-xl px-4 py-3 text-slate-300 hover:bg-slate-900"
              >
                Admin Dashboard
              </Link>
            )}

            {user ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-xl px-4 py-3 text-left text-red-400 hover:bg-red-500/10"
              >
                <LogOut size={18} />
                Logout
              </button>
            ) : (
              <Link
                onClick={() => setMobileMenu(false)}
                to="/login"
                className="rounded-xl bg-cyan-400 px-4 py-3 text-center font-bold text-slate-950"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}