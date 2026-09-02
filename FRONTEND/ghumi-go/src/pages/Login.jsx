import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bike,
  User,
  ShieldCheck,
} from "lucide-react";
import Navbar from "../components/Navbar";
import KYCModal from "../components/KYCModal";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [showKYC, setShowKYC] = useState(false);

  const demoLogin = (role) => {
    const users = {
      renter: {
        id: "demo-renter",
        full_name: "Demo Renter",
        phone: "9999999999",
        role: "renter",
        is_verified: true,
      },

      host: {
        id: "demo-host",
        full_name: "Demo Host",
        phone: "8888888888",
        role: "host",
        is_verified: true,
      },

      admin: {
        id: "admin-1",
        full_name: "GHUMI Admin",
        phone: "7777777777",
        role: "admin",
        is_verified: true,
      },
    };

    login(users[role]);

    if (role === "renter") navigate("/dashboard");
    if (role === "host") navigate("/host");
    if (role === "admin") navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <div className="flex min-h-[calc(100vh-73px)] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400 text-slate-950">
              <Bike size={30} />
            </div>

            <h1 className="mt-5 text-3xl font-black">
              Welcome to GHUMI
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Choose how you want to continue
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => setShowKYC(true)}
              className="flex w-full items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-5 text-left transition hover:border-cyan-400/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                <User />
              </div>

              <div>
                <p className="font-bold">
                  Continue as Renter
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Find and rent campus bikes
                </p>
              </div>
            </button>

            <button
              onClick={() => demoLogin("host")}
              className="flex w-full items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-5 text-left transition hover:border-cyan-400/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                <Bike />
              </div>

              <div>
                <p className="font-bold">
                  Continue as Host
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  List your bike and earn
                </p>
              </div>
            </button>

            <button
              onClick={() => demoLogin("admin")}
              className="flex w-full items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-5 text-left transition hover:border-purple-400/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-400/10 text-purple-400">
                <ShieldCheck />
              </div>

              <div>
                <p className="font-bold">
                  Admin Demo
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Preview the verification dashboard
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {showKYC && (
        <KYCModal
          onClose={() => {
            setShowKYC(false);
            navigate("/dashboard");
          }}
        />
      )}
    </div>
  );
}