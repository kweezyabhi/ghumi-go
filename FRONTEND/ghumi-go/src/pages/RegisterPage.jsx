import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Phone, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import AuthPage from "../components/AuthPage";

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

export default RegisterPage;
