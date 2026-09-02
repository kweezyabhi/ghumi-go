import {
  ArrowLeft,
  Bike,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import { useState } from "react";

import { useAuth } from "../context/AuthContext";
import { ROLES } from "../types";

export default function Login({
  onNavigate,
  onLoginSuccess,
}) {
  const { users, loginAs } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    let matchedUser = users.find(
      (user) =>
        user.email?.toLowerCase() === normalizedEmail
    );

    if (!matchedUser) {
      if (normalizedEmail.includes("admin")) {
        matchedUser = users.find(
          (user) => user.role === ROLES.ADMIN
        );
      } else if (normalizedEmail.includes("host")) {
        matchedUser = users.find(
          (user) => user.role === ROLES.HOST
        );
      } else {
        matchedUser = users.find(
          (user) => user.role === ROLES.RENTER
        );
      }
    }

    if (!matchedUser) {
      setError("Account not found.");
      return;
    }

    loginAs(matchedUser.role);

    onLoginSuccess(matchedUser.role);
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8">

      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center">

        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl lg:grid-cols-2">

          {/* LEFT */}
          <div
            className="relative hidden min-h-[650px] bg-cover bg-center lg:block"
            style={{
              backgroundImage:
                "linear-gradient(90deg, rgba(2,6,23,0.72), rgba(2,6,23,0.45)), url('/background.png')",
            }}
          >

            <div className="absolute inset-0 flex flex-col justify-end p-10">

              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-violet-600 text-white">
                <Bike size={23} />
              </div>

              <h2 className="text-4xl font-black leading-tight text-white">
                Your campus.
                <span className="block text-violet-400">
                  Your ride.
                </span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">
                Rent verified bikes directly from students
                around your campus.
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="p-7 sm:p-10">

            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-slate-400 transition hover:text-white"
            >
              <ArrowLeft size={17} />
              Back to home
            </button>

            <div className="mb-8">

              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-600 text-white">
                  <Bike size={21} />
                </span>

                <div>
                  <p className="font-black text-white">
                    Ghumi
                  </p>

                  <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-violet-400">
                    Campus Rides
                  </p>
                </div>
              </div>

              <h1 className="text-3xl font-black text-white">
                Welcome Back!
              </h1>

              <p className="mt-2 text-sm text-slate-400">
                Login to your Ghumi account.
              </p>

            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-200">
                  College Email
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(event) =>
                      setEmail(event.target.value)
                    }
                    placeholder="yourname@college.edu"
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-11 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-200">
                  Password
                </label>

                <div className="relative">

                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-11 py-3.5 pr-12 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword((value) => !value)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>
              </div>

              {error && (
                <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs font-semibold text-red-300">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-violet-600 py-3.5 text-sm font-black text-white shadow-lg shadow-violet-600/20 transition hover:bg-violet-500"
              >
                Login
              </button>

            </form>

            <div className="mt-7 flex items-center justify-center gap-2 text-xs text-slate-500">
              <ShieldCheck size={15} />
              Secure student-first platform
            </div>

            <p className="mt-6 text-center text-sm text-slate-400">
              Don't have an account?{" "}
              <button
                type="button"
                onClick={() => onNavigate("register")}
                className="font-black text-violet-400 hover:text-violet-300"
              >
                Register
              </button>
            </p>

          </div>
        </div>
      </div>
    </main>
  );
}