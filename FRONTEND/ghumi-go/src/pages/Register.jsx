import {
  ArrowLeft,
  Bike,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Phone,
  UserPlus,
} from "lucide-react";

import { useState } from "react";

import { useAuth } from "../context/AuthContext";
import { ROLES } from "../types";

export default function Register({
  onNavigate,
  onRegisterSuccess,
}) {
  const { addUser } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const [role, setRole] = useState(ROLES.RENTER);

  const [showPassword, setShowPassword] = useState(false);

  const [accepted, setAccepted] = useState(false);

  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    setError("");

    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password.trim()
    ) {
      setError("Please fill all required fields.");
      return;
    }

    if (phone.replace(/\D/g, "").length !== 10) {
      setError("Please enter a valid 10 digit phone number.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (!accepted) {
      setError(
        "Please accept the Terms & Conditions."
      );
      return;
    }

    const newUser = {
      id: `u-${Date.now()}`,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: `+91 ${phone.trim()}`,
      role,
      aadhaarUrl: "",
      drivingLicenseUrl: "",
      isVerified: false,
    };

    addUser(newUser);

    onRegisterSuccess(role);
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8">

      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center">

        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl lg:grid-cols-2">

          {/* IMAGE */}
          <div
            className="relative hidden min-h-[720px] bg-cover bg-center lg:block"
            style={{
              backgroundImage:
                "linear-gradient(90deg, rgba(2,6,23,0.72), rgba(2,6,23,0.45)), url('/background.png')",
            }}
          >

            <div className="absolute inset-0 flex flex-col justify-end p-10">

              <div className="grid h-12 w-12 place-items-center rounded-xl bg-violet-600 text-white">
                <Bike size={23} />
              </div>

              <h2 className="mt-5 text-4xl font-black text-white">
                Join Ghumi.
                <span className="block text-violet-400">
                  Ride together.
                </span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">
                A trusted peer-to-peer mobility network
                designed for students.
              </p>

            </div>
          </div>

          {/* FORM */}
          <div className="p-7 sm:p-10">

            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="mb-7 inline-flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-white"
            >
              <ArrowLeft size={17} />
              Back to home
            </button>

            <div className="mb-7">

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
                Create Account
              </h1>

              <p className="mt-2 text-sm text-slate-400">
                Join the Ghumi campus community.
              </p>

            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              {/* NAME */}
              <Input
                icon={<UserPlus size={18} />}
                label="Full Name"
                value={fullName}
                onChange={setFullName}
                placeholder="Enter your full name"
              />

              {/* EMAIL */}
              <Input
                icon={<Mail size={18} />}
                label="College Email"
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="yourname@college.edu"
              />

              {/* PHONE */}
              <Input
                icon={<Phone size={18} />}
                label="Phone Number"
                value={phone}
                onChange={(value) =>
                  setPhone(
                    value.replace(/\D/g, "").slice(0, 10)
                  )
                }
                placeholder="10 digit mobile number"
              />

              {/* ROLE */}
              <div>

                <label className="mb-2 block text-sm font-bold text-slate-200">
                  I want to
                </label>

                <div className="grid grid-cols-2 gap-2">

                  <button
                    type="button"
                    onClick={() =>
                      setRole(ROLES.RENTER)
                    }
                    className={`rounded-xl border px-3 py-3 text-sm font-bold transition ${
                      role === ROLES.RENTER
                        ? "border-violet-500 bg-violet-600 text-white"
                        : "border-white/10 bg-slate-950 text-slate-400 hover:text-white"
                    }`}
                  >
                    Rent a Bike
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setRole(ROLES.HOST)
                    }
                    className={`rounded-xl border px-3 py-3 text-sm font-bold transition ${
                      role === ROLES.HOST
                        ? "border-violet-500 bg-violet-600 text-white"
                        : "border-white/10 bg-slate-950 text-slate-400 hover:text-white"
                    }`}
                  >
                    List My Bike
                  </button>

                </div>
              </div>

              {/* PASSWORD */}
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
                    placeholder="Create password"
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-11 py-3.5 pr-12 text-sm text-white outline-none placeholder:text-slate-600 focus:border-violet-500"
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

              {/* TERMS */}
              <label className="flex cursor-pointer gap-3 rounded-xl border border-white/10 bg-slate-950 p-4">

                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={(event) =>
                    setAccepted(event.target.checked)
                  }
                  className="mt-1 h-4 w-4 accent-violet-600"
                />

                <span className="text-xs leading-5 text-slate-400">
                  I agree to the{" "}
                  <span className="font-bold text-white">
                    Terms & Conditions
                  </span>{" "}
                  and understand the platform rules.
                </span>

              </label>

              {error && (
                <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs font-semibold text-red-300">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-violet-600 py-3.5 text-sm font-black text-white shadow-lg shadow-violet-600/20 transition hover:bg-violet-500"
              >
                Register
              </button>

            </form>

            <p className="mt-6 text-center text-sm text-slate-400">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => onNavigate("login")}
                className="font-black text-violet-400 hover:text-violet-300"
              >
                Login
              </button>
            </p>

          </div>
        </div>
      </div>
    </main>
  );
}

function Input({
  icon,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
}) {
  return (
    <div>

      <label className="mb-2 block text-sm font-bold text-slate-200">
        {label}
      </label>

      <div className="relative">

        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
          {icon}
        </span>

        <input
          type={type}
          value={value}
          onChange={(event) =>
            onChange(event.target.value)
          }
          placeholder={placeholder}
          className="w-full rounded-xl border border-white/10 bg-slate-950 px-11 py-3.5 text-sm text-white outline-none placeholder:text-slate-600 focus:border-violet-500"
        />

      </div>
    </div>
  );
}